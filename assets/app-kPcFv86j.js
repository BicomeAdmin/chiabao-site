import{c as ye,e as pv,p as mt,S as sd,C as tc,m as _n,h as di,a as qa,i as zf,M as hr,b as mv,I as Ne,E as V0,d as io,f as ua,w as zo,s as gv,g as ec,j as Xs,k as mn,l as G0,D as ze,n as O,P as W0,o as Yu,q as qn,r as Il,t as Re,u as ct,v as as,W as Ya,x as od,y as Zu,z as X0,A as ms,B as mi,F as vv,G as xl,H as xv,J as Pn,K as Le,L as j0,N as ui,O as _v,Q as Pe,R as q0,T as Of,U as yv,V as ad,X as bv,Y as Y0,Z as Zo,_ as fs,$ as rd,a0 as Ff,a1 as Vo,a2 as Mv,a3 as ri,a4 as Sv,a5 as Ku,a6 as wv,a7 as ld,a8 as Ev,a9 as Tv,aa as Ac}from"./index-v0TEBKVU.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ju="170",$i={ROTATE:0,DOLLY:1,PAN:2},ls={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Av=0,cd=1,Cv=2,Z0=1,K0=2,ki=3,gs=0,gn=1,$n=2,us=0,Vs=1,Dn=2,fd=3,ud=4,Rv=5,Us=100,Pv=101,Lv=102,Dv=103,Iv=104,Uv=200,kv=201,Nv=202,zv=203,$f=204,Bf=205,Ov=206,Fv=207,$v=208,Bv=209,Hv=210,Vv=211,Gv=212,Wv=213,Xv=214,Hf=0,Vf=1,Gf=2,Ko=3,Wf=4,Xf=5,jf=6,qf=7,Qu=0,jv=1,qv=2,hs=0,Yv=1,Zv=2,Kv=3,Jv=4,Qv=5,tx=6,ex=7,J0=300,Jo=301,Qo=302,Yf=303,Zf=304,nc=306,Za=1e3,Ns=1001,Kf=1002,In=1003,nx=1004,Cr=1005,yi=1006,Cc=1007,zs=1008,Wi=1009,Q0=1010,tm=1011,Ka=1012,th=1013,js=1014,bi=1015,dr=1016,eh=1017,nh=1018,ta=1020,em=35902,nm=1021,im=1022,li=1023,sm=1024,om=1025,Go=1026,ea=1027,ih=1028,sh=1029,am=1030,oh=1031,ah=1033,_l=33776,yl=33777,bl=33778,Ml=33779,Jf=35840,Qf=35841,tu=35842,eu=35843,nu=36196,iu=37492,su=37496,ou=37808,au=37809,ru=37810,lu=37811,cu=37812,fu=37813,uu=37814,hu=37815,du=37816,pu=37817,mu=37818,gu=37819,vu=37820,xu=37821,Sl=36492,_u=36494,yu=36495,rm=36283,bu=36284,Mu=36285,Su=36286,ix=3200,sx=3201,rh=0,ox=1,rs="",an="srgb",ha="srgb-linear",ic="linear",be="srgb",fo=7680,hd=519,ax=512,rx=513,lx=514,lm=515,cx=516,fx=517,ux=518,hx=519,wu=35044,wn=35048,dd="300 es",Oi=2e3,Ul=2001;class so{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wl=Math.PI/180,Eu=180/Math.PI;function Bi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function nn(n,t,e){return Math.max(t,Math.min(e,n))}function dx(n,t){return(n%t+t)%t}function Rc(n,t,e){return(1-e)*n+e*t}function _i(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const px={DEG2RAD:wl};class Et{constructor(t=0,e=0){Et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(nn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*i-a*s+t.x,this.y=o*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ie{constructor(t,e,i,s,o,a,r,l,c){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,a,r,l,c)}set(t,e,i,s,o,a,r,l,c){const f=this.elements;return f[0]=t,f[1]=s,f[2]=r,f[3]=e,f[4]=o,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,a=i[0],r=i[3],l=i[6],c=i[1],f=i[4],u=i[7],h=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],b=s[1],_=s[4],x=s[7],P=s[2],T=s[5],A=s[8];return o[0]=a*v+r*b+l*P,o[3]=a*m+r*_+l*T,o[6]=a*p+r*x+l*A,o[1]=c*v+f*b+u*P,o[4]=c*m+f*_+u*T,o[7]=c*p+f*x+u*A,o[2]=h*v+d*b+g*P,o[5]=h*m+d*_+g*T,o[8]=h*p+d*x+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*r*c-i*o*f+i*r*l+s*o*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],f=t[8],u=f*a-r*c,h=r*l-f*o,d=c*o-a*l,g=e*u+i*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-f*i)*v,t[2]=(r*i-s*a)*v,t[3]=h*v,t[4]=(f*e-s*l)*v,t[5]=(s*o-r*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,a,r){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*a+c*r)+a+t,-s*c,s*l,-s*(-c*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Pc.makeScale(t,e)),this}rotate(t){return this.premultiply(Pc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Pc=new ie;function cm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function kl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mx(){const n=kl("canvas");return n.style.display="block",n}const pd={};function Fa(n){n in pd||(pd[n]=!0,console.warn(n))}function gx(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function vx(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xx(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ge={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===be&&(n.r=Hi(n.r),n.g=Hi(n.g),n.b=Hi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===be&&(n.r=Wo(n.r),n.g=Wo(n.g),n.b=Wo(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===rs?ic:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const md=[.64,.33,.3,.6,.15,.06],gd=[.2126,.7152,.0722],vd=[.3127,.329],xd=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ge.define({[ha]:{primaries:md,whitePoint:vd,transfer:ic,toXYZ:xd,fromXYZ:_d,luminanceCoefficients:gd,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:md,whitePoint:vd,transfer:be,toXYZ:xd,fromXYZ:_d,luminanceCoefficients:gd,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});let uo;class _x{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{uo===void 0&&(uo=kl("canvas")),uo.width=t.width,uo.height=t.height;const i=uo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=uo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=kl("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=Hi(o[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Hi(e[i]/255)*255):e[i]=Hi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yx=0;class fm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(Lc(s[a].image)):o.push(Lc(s[a]))}else o=Lc(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Lc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_x.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bx=0;class fn extends so{constructor(t=fn.DEFAULT_IMAGE,e=fn.DEFAULT_MAPPING,i=Ns,s=Ns,o=yi,a=zs,r=li,l=Wi,c=fn.DEFAULT_ANISOTROPY,f=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=Bi(),this.name="",this.source=new fm(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==J0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Za:t.x=t.x-Math.floor(t.x);break;case Ns:t.x=t.x<0?0:1;break;case Kf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Za:t.y=t.y-Math.floor(t.y);break;case Ns:t.y=t.y<0?0:1;break;case Kf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=J0;fn.DEFAULT_ANISOTROPY=1;class ke{constructor(t=0,e=0,i=0,s=1){ke.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(d+1)/2,P=(p+1)/2,T=(f+h)/4,A=(u+v)/4,C=(g+m)/4;return _>x&&_>P?_<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(_),s=T/i,o=A/i):x>P?x<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),i=T/s,o=C/s):P<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),i=A/o,s=C/o),this.set(i,s,o,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(h-f)*(h-f));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(h-f)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mx extends so{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new fm(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qs extends Mx{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class um extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sx extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,a,r){let l=i[s+0],c=i[s+1],f=i[s+2],u=i[s+3];const h=o[a+0],d=o[a+1],g=o[a+2],v=o[a+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u;return}if(r===1){t[e+0]=h,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==h||c!==d||f!==g){let m=1-r;const p=l*h+c*d+f*g+u*v,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const P=Math.sqrt(_),T=Math.atan2(P,p*b);m=Math.sin(m*T)/P,r=Math.sin(r*T)/P}const x=r*b;if(l=l*m+h*x,c=c*m+d*x,f=f*m+g*x,u=u*m+v*x,m===1-r){const P=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=P,c*=P,f*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,o,a){const r=i[s],l=i[s+1],c=i[s+2],f=i[s+3],u=o[a],h=o[a+1],d=o[a+2],g=o[a+3];return t[e]=r*g+f*u+l*d-c*h,t[e+1]=l*g+f*h+c*u-r*d,t[e+2]=c*g+f*d+r*h-l*u,t[e+3]=f*g-r*u-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,a=t._order,r=Math.cos,l=Math.sin,c=r(i/2),f=r(s/2),u=r(o/2),h=l(i/2),d=l(s/2),g=l(o/2);switch(a){case"XYZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"YXZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"ZXY":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"ZYX":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"YZX":this._x=h*f*u+c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u-h*d*g;break;case"XZY":this._x=h*f*u-c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],a=e[1],r=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=i+r+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(o-c)*d,this._z=(a-s)*d}else if(i>r&&i>u){const d=2*Math.sqrt(1+i-r-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(o+c)/d}else if(r>u){const d=2*Math.sqrt(1+r-i-u);this._w=(o-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+u-i-r);this._w=(a-s)/d,this._x=(o+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,a=t._w,r=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+a*r+s*c-o*l,this._y=s*f+a*l+o*r-i*c,this._z=o*f+a*c+i*l-s*r,this._w=a*f-i*r-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,a=this._w;let r=a*t._w+i*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=i,this._y=s,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,r),u=Math.sin((1-e)*f)/c,h=Math.sin(e*f)/c;return this._w=a*u+this._w*h,this._x=i*u+this._x*h,this._y=s*u+this._y*h,this._z=o*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,a=t.y,r=t.z,l=t.w,c=2*(a*s-r*i),f=2*(r*e-o*s),u=2*(o*i-a*e);return this.x=e+l*c+a*u-r*f,this.y=i+l*f+r*c-o*u,this.z=s+l*u+o*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,a=e.x,r=e.y,l=e.z;return this.x=s*l-o*r,this.y=o*a-i*l,this.z=i*r-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(nn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dc=new D,yd=new wi;class oo{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(o,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rr.copy(i.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}const s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wa),Pr.subVectors(this.max,wa),ho.subVectors(t.a,wa),po.subVectors(t.b,wa),mo.subVectors(t.c,wa),Qi.subVectors(po,ho),ts.subVectors(mo,po),Ts.subVectors(ho,mo);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-Ts.z,Ts.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,Ts.z,0,-Ts.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-Ts.y,Ts.x,0];return!Ic(e,ho,po,mo,Pr)||(e=[1,0,0,0,1,0,0,0,1],!Ic(e,ho,po,mo,Pr))?!1:(Lr.crossVectors(Qi,ts),e=[Lr.x,Lr.y,Lr.z],Ic(e,ho,po,mo,Pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ri=[new D,new D,new D,new D,new D,new D,new D,new D],ti=new D,Rr=new oo,ho=new D,po=new D,mo=new D,Qi=new D,ts=new D,Ts=new D,wa=new D,Pr=new D,Lr=new D,As=new D;function Ic(n,t,e,i,s){for(let o=0,a=n.length-3;o<=a;o+=3){As.fromArray(n,o);const r=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=t.dot(As),c=e.dot(As),f=i.dot(As);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>r)return!1}return!0}const wx=new oo,Ea=new D,Uc=new D;class ao{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):wx.setFromPoints(t).getCenter(i);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ea.subVectors(t,this.center);const e=Ea.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ea,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ea.copy(t.center).add(Uc)),this.expandByPoint(Ea.copy(t.center).sub(Uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pi=new D,kc=new D,Dr=new D,es=new D,Nc=new D,Ir=new D,zc=new D;class pr{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){kc.copy(t).add(e).multiplyScalar(.5),Dr.copy(e).sub(t).normalize(),es.copy(this.origin).sub(kc);const o=t.distanceTo(e)*.5,a=-this.direction.dot(Dr),r=es.dot(this.direction),l=-es.dot(Dr),c=es.lengthSq(),f=Math.abs(1-a*a);let u,h,d,g;if(f>0)if(u=a*l-r,h=a*r-l,g=o*f,u>=0)if(h>=-g)if(h<=g){const v=1/f;u*=v,h*=v,d=u*(u+a*h+2*r)+h*(a*u+h+2*l)+c}else h=o,u=Math.max(0,-(a*h+r)),d=-u*u+h*(h+2*l)+c;else h=-o,u=Math.max(0,-(a*h+r)),d=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-a*o+r)),h=u>0?-o:Math.min(Math.max(-o,-l),o),d=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-o,-l),o),d=h*(h+2*l)+c):(u=Math.max(0,-(a*o+r)),h=u>0?o:Math.min(Math.max(-o,-l),o),d=-u*u+h*(h+2*l)+c);else h=a>0?-o:o,u=Math.max(0,-(a*h+r)),d=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kc).addScaledVector(Dr,h),d}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);const i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,o=t.radius*t.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=i-a,l=i+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,a,r,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(o=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(o=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),i>a||o>s||((o>i||isNaN(i))&&(i=o),(a<s||isNaN(s))&&(s=a),u>=0?(r=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(r=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),i>l||r>s)||((r>i||i!==i)&&(i=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,s,o){Nc.subVectors(e,t),Ir.subVectors(i,t),zc.crossVectors(Nc,Ir);let a=this.direction.dot(zc),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;es.subVectors(this.origin,t);const l=r*this.direction.dot(Ir.crossVectors(es,Ir));if(l<0)return null;const c=r*this.direction.dot(Nc.cross(es));if(c<0||l+c>a)return null;const f=-r*es.dot(zc);return f<0?null:this.at(f/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ne{constructor(t,e,i,s,o,a,r,l,c,f,u,h,d,g,v,m){ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,a,r,l,c,f,u,h,d,g,v,m)}set(t,e,i,s,o,a,r,l,c,f,u,h,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=o,p[5]=a,p[9]=r,p[13]=l,p[2]=c,p[6]=f,p[10]=u,p[14]=h,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/go.setFromMatrixColumn(t,0).length(),o=1/go.setFromMatrixColumn(t,1).length(),a=1/go.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,a=Math.cos(i),r=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const h=a*f,d=a*u,g=r*f,v=r*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=h-v*c,e[9]=-r*l,e[2]=v-h*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*f,d=l*u,g=c*f,v=c*u;e[0]=h+v*r,e[4]=g*r-d,e[8]=a*c,e[1]=a*u,e[5]=a*f,e[9]=-r,e[2]=d*r-g,e[6]=v+h*r,e[10]=a*l}else if(t.order==="ZXY"){const h=l*f,d=l*u,g=c*f,v=c*u;e[0]=h-v*r,e[4]=-a*u,e[8]=g+d*r,e[1]=d+g*r,e[5]=a*f,e[9]=v-h*r,e[2]=-a*c,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const h=a*f,d=a*u,g=r*f,v=r*u;e[0]=l*f,e[4]=g*c-d,e[8]=h*c+v,e[1]=l*u,e[5]=v*c+h,e[9]=d*c-g,e[2]=-c,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,d=a*c,g=r*l,v=r*c;e[0]=l*f,e[4]=v-h*u,e[8]=g*u+d,e[1]=u,e[5]=a*f,e[9]=-r*f,e[2]=-c*f,e[6]=d*u+g,e[10]=h-v*u}else if(t.order==="XZY"){const h=a*l,d=a*c,g=r*l,v=r*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+v,e[5]=a*f,e[9]=d*u-g,e[2]=g*u-d,e[6]=r*f,e[10]=v*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ex,t,Tx)}lookAt(t,e,i){const s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),ns.crossVectors(i,An),ns.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),ns.crossVectors(i,An)),ns.normalize(),Ur.crossVectors(An,ns),s[0]=ns.x,s[4]=Ur.x,s[8]=An.x,s[1]=ns.y,s[5]=Ur.y,s[9]=An.y,s[2]=ns.z,s[6]=Ur.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,a=i[0],r=i[4],l=i[8],c=i[12],f=i[1],u=i[5],h=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],b=i[3],_=i[7],x=i[11],P=i[15],T=s[0],A=s[4],C=s[8],E=s[12],S=s[1],L=s[5],H=s[9],$=s[13],F=s[2],q=s[6],G=s[10],k=s[14],N=s[3],dt=s[7],K=s[11],Y=s[15];return o[0]=a*T+r*S+l*F+c*N,o[4]=a*A+r*L+l*q+c*dt,o[8]=a*C+r*H+l*G+c*K,o[12]=a*E+r*$+l*k+c*Y,o[1]=f*T+u*S+h*F+d*N,o[5]=f*A+u*L+h*q+d*dt,o[9]=f*C+u*H+h*G+d*K,o[13]=f*E+u*$+h*k+d*Y,o[2]=g*T+v*S+m*F+p*N,o[6]=g*A+v*L+m*q+p*dt,o[10]=g*C+v*H+m*G+p*K,o[14]=g*E+v*$+m*k+p*Y,o[3]=b*T+_*S+x*F+P*N,o[7]=b*A+_*L+x*q+P*dt,o[11]=b*C+_*H+x*G+P*K,o[15]=b*E+_*$+x*k+P*Y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],a=t[1],r=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+o*l*u-s*c*u-o*r*h+i*c*h+s*r*d-i*l*d)+v*(+e*l*d-e*c*h+o*a*h-s*a*d+s*c*f-o*l*f)+m*(+e*c*u-e*r*d-o*a*u+i*a*d+o*r*f-i*c*f)+p*(-s*r*f-e*l*u+e*r*h+s*a*u-i*a*h+i*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],b=u*m*c-v*h*c+v*l*d-r*m*d-u*l*p+r*h*p,_=g*h*c-f*m*c-g*l*d+a*m*d+f*l*p-a*h*p,x=f*v*c-g*u*c+g*r*d-a*v*d-f*r*p+a*u*p,P=g*u*l-f*v*l-g*r*h+a*v*h+f*r*m-a*u*m,T=e*b+i*_+s*x+o*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=b*A,t[1]=(v*h*o-u*m*o-v*s*d+i*m*d+u*s*p-i*h*p)*A,t[2]=(r*m*o-v*l*o+v*s*c-i*m*c-r*s*p+i*l*p)*A,t[3]=(u*l*o-r*h*o-u*s*c+i*h*c+r*s*d-i*l*d)*A,t[4]=_*A,t[5]=(f*m*o-g*h*o+g*s*d-e*m*d-f*s*p+e*h*p)*A,t[6]=(g*l*o-a*m*o-g*s*c+e*m*c+a*s*p-e*l*p)*A,t[7]=(a*h*o-f*l*o+f*s*c-e*h*c-a*s*d+e*l*d)*A,t[8]=x*A,t[9]=(g*u*o-f*v*o-g*i*d+e*v*d+f*i*p-e*u*p)*A,t[10]=(a*v*o-g*r*o+g*i*c-e*v*c-a*i*p+e*r*p)*A,t[11]=(f*r*o-a*u*o-f*i*c+e*u*c+a*i*d-e*r*d)*A,t[12]=P*A,t[13]=(f*v*s-g*u*s+g*i*h-e*v*h-f*i*m+e*u*m)*A,t[14]=(g*r*s-a*v*s-g*i*l+e*v*l+a*i*m-e*r*m)*A,t[15]=(a*u*s-f*r*s+f*i*l-e*u*l-a*i*h+e*r*h)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,a=t.x,r=t.y,l=t.z,c=o*a,f=o*r;return this.set(c*a+i,c*r-s*l,c*l+s*r,0,c*r+s*l,f*r+i,f*l-s*a,0,c*l-s*r,f*l+s*a,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,a){return this.set(1,i,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,a=e._y,r=e._z,l=e._w,c=o+o,f=a+a,u=r+r,h=o*c,d=o*f,g=o*u,v=a*f,m=a*u,p=r*u,b=l*c,_=l*f,x=l*u,P=i.x,T=i.y,A=i.z;return s[0]=(1-(v+p))*P,s[1]=(d+x)*P,s[2]=(g-_)*P,s[3]=0,s[4]=(d-x)*T,s[5]=(1-(h+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+_)*A,s[9]=(m-b)*A,s[10]=(1-(h+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=go.set(s[0],s[1],s[2]).length();const a=go.set(s[4],s[5],s[6]).length(),r=go.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ei.copy(this);const c=1/o,f=1/a,u=1/r;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=f,ei.elements[5]*=f,ei.elements[6]*=f,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,e.setFromRotationMatrix(ei),i.x=o,i.y=a,i.z=r,this}makePerspective(t,e,i,s,o,a,r=Oi){const l=this.elements,c=2*o/(e-t),f=2*o/(i-s),u=(e+t)/(e-t),h=(i+s)/(i-s);let d,g;if(r===Oi)d=-(a+o)/(a-o),g=-2*a*o/(a-o);else if(r===Ul)d=-a/(a-o),g=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,o,a,r=Oi){const l=this.elements,c=1/(e-t),f=1/(i-s),u=1/(a-o),h=(e+t)*c,d=(i+s)*f;let g,v;if(r===Oi)g=(a+o)*u,v=-2*u;else if(r===Ul)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const go=new D,ei=new ne,Ex=new D(0,0,0),Tx=new D(1,1,1),ns=new D,Ur=new D,An=new D,bd=new ne,Md=new wi;class kn{constructor(t=0,e=0,i=0,s=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],a=s[4],r=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(r,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(r,d));break;case"XZY":this._z=Math.asin(-nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Md.setFromEuler(this),this.setFromQuaternion(Md,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class lh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ax=0;const Sd=new D,vo=new wi,Li=new ne,kr=new D,Ta=new D,Cx=new D,Rx=new wi,wd=new D(1,0,0),Ed=new D(0,1,0),Td=new D(0,0,1),Ad={type:"added"},Px={type:"removed"},xo={type:"childadded",child:null},Oc={type:"childremoved",child:null};class $e extends so{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new D,e=new kn,i=new wi,s=new D(1,1,1);function o(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new ie}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vo.setFromAxisAngle(t,e),this.quaternion.multiply(vo),this}rotateOnWorldAxis(t,e){return vo.setFromAxisAngle(t,e),this.quaternion.premultiply(vo),this}rotateX(t){return this.rotateOnAxis(wd,t)}rotateY(t){return this.rotateOnAxis(Ed,t)}rotateZ(t){return this.rotateOnAxis(Td,t)}translateOnAxis(t,e){return Sd.copy(t).applyQuaternion(this.quaternion),this.position.add(Sd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wd,t)}translateY(t){return this.translateOnAxis(Ed,t)}translateZ(t){return this.translateOnAxis(Td,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?kr.copy(t):kr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Ta,kr,this.up):Li.lookAt(kr,Ta,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),vo.setFromRotationMatrix(Li),this.quaternion.premultiply(vo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ad),xo.child=t,this.dispatchEvent(xo),xo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Px),Oc.child=t,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ad),xo.child=t,this.dispatchEvent(xo),xo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,t,Cx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,Rx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(o(t.materials,this.material[l]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(o(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),g=a(t.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(r){const l=[];for(const c in r){const f=r[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}$e.DEFAULT_UP=new D(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ni=new D,Di=new D,Fc=new D,Ii=new D,_o=new D,yo=new D,Cd=new D,$c=new D,Bc=new D,Hc=new D,Vc=new ke,Gc=new ke,Wc=new ke;class Bn{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ni.subVectors(t,e),s.cross(ni);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){ni.subVectors(s,e),Di.subVectors(i,e),Fc.subVectors(t,e);const a=ni.dot(ni),r=ni.dot(Di),l=ni.dot(Fc),c=Di.dot(Di),f=Di.dot(Fc),u=a*c-r*r;if(u===0)return o.set(0,0,0),null;const h=1/u,d=(c*l-r*f)*h,g=(a*f-r*l)*h;return o.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,i,s,o,a,r,l){return this.getBarycoord(t,e,i,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(r,Ii.z),l)}static getInterpolatedAttribute(t,e,i,s,o,a){return Vc.setScalar(0),Gc.setScalar(0),Wc.setScalar(0),Vc.fromBufferAttribute(t,e),Gc.fromBufferAttribute(t,i),Wc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vc,o.x),a.addScaledVector(Gc,o.y),a.addScaledVector(Wc,o.z),a}static isFrontFacing(t,e,i,s){return ni.subVectors(i,e),Di.subVectors(t,e),ni.cross(Di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ni.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return Bn.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return Bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let a,r;_o.subVectors(s,i),yo.subVectors(o,i),$c.subVectors(t,i);const l=_o.dot($c),c=yo.dot($c);if(l<=0&&c<=0)return e.copy(i);Bc.subVectors(t,s);const f=_o.dot(Bc),u=yo.dot(Bc);if(f>=0&&u<=f)return e.copy(s);const h=l*u-f*c;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(i).addScaledVector(_o,a);Hc.subVectors(t,o);const d=_o.dot(Hc),g=yo.dot(Hc);if(g>=0&&d<=g)return e.copy(o);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(i).addScaledVector(yo,r);const m=f*g-d*u;if(m<=0&&u-f>=0&&d-g>=0)return Cd.subVectors(o,s),r=(u-f)/(u-f+(d-g)),e.copy(s).addScaledVector(Cd,r);const p=1/(m+v+h);return a=v*p,r=h*p,e.copy(i).addScaledVector(_o,a).addScaledVector(yo,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function Xc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ft{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ge.workingColorSpace){if(t=dx(t,1),e=nn(e,0,1),i=nn(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,a=2*i-o;this.r=Xc(a,o,t+1/3),this.g=Xc(a,o,t),this.b=Xc(a,o,t-1/3)}return ge.toWorkingColorSpace(this,s),this}setStyle(t,e=an){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){const i=hm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=Wo(t.r),this.g=Wo(t.g),this.b=Wo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ge.fromWorkingColorSpace(on.copy(this),t),Math.round(nn(on.r*255,0,255))*65536+Math.round(nn(on.g*255,0,255))*256+Math.round(nn(on.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.fromWorkingColorSpace(on.copy(this),e);const i=on.r,s=on.g,o=on.b,a=Math.max(i,s,o),r=Math.min(i,s,o);let l,c;const f=(r+a)/2;if(r===a)l=0,c=0;else{const u=a-r;switch(c=f<=.5?u/(a+r):u/(2-a-r),a){case i:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-i)/u+2;break;case o:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ge.workingColorSpace){return ge.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=an){ge.fromWorkingColorSpace(on.copy(this),t);const e=on.r,i=on.g,s=on.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(Nr);const i=Rc(is.h,Nr.h,e),s=Rc(is.s,Nr.s,e),o=Rc(is.l,Nr.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new Ft;Ft.NAMES=hm;let Lx=0;class qi extends so{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Bi(),this.name="",this.blending=Vs,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$f,this.blendDst=Bf,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(i.blending=this.blending),this.side!==gs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$f&&(i.blendSrc=this.blendSrc),this.blendDst!==Bf&&(i.blendDst=this.blendDst),this.blendEquation!==Us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ko&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(e){const o=s(t.textures),a=s(t.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Un extends qi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new D,zr=new Et;class ee{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wu,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)zr.fromBufferAttribute(this,e),zr.applyMatrix3(t),this.setXY(e,zr.x,zr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=_i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_i(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_i(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_i(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),o=Me(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wu&&(t.usage=this.usage),t}}class dm extends ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class pm extends ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Kt extends ee{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Dx=0;const zn=new ne,jc=new $e,bo=new D,Cn=new oo,Aa=new oo,Qe=new D;class ue extends so{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cm(t)?pm:dm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new ie().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,i){return zn.makeTranslation(t,e,i),this.applyMatrix4(zn),this}scale(t,e,i){return zn.makeScale(t,e,i),this.applyMatrix4(zn),this}lookAt(t){return jc.lookAt(t),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(i,3))}else{for(let i=0,s=e.count;i<s;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];Cn.setFromBufferAttribute(o),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];Aa.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(Cn.min,Aa.min),Cn.expandByPoint(Qe),Qe.addVectors(Cn.max,Aa.max),Cn.expandByPoint(Qe)):(Cn.expandByPoint(Aa.min),Cn.expandByPoint(Aa.max))}Cn.getCenter(i);let s=0;for(let o=0,a=t.count;o<a;o++)Qe.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Qe));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],l=this.morphTargetsRelative;for(let c=0,f=r.count;c<f;c++)Qe.fromBufferAttribute(r,c),l&&(bo.fromBufferAttribute(t,c),Qe.add(bo)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ee(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let C=0;C<i.count;C++)r[C]=new D,l[C]=new D;const c=new D,f=new D,u=new D,h=new Et,d=new Et,g=new Et,v=new D,m=new D;function p(C,E,S){c.fromBufferAttribute(i,C),f.fromBufferAttribute(i,E),u.fromBufferAttribute(i,S),h.fromBufferAttribute(o,C),d.fromBufferAttribute(o,E),g.fromBufferAttribute(o,S),f.sub(c),u.sub(c),d.sub(h),g.sub(h);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(L),r[C].add(v),r[E].add(v),r[S].add(v),l[C].add(m),l[E].add(m),l[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,E=b.length;C<E;++C){const S=b[C],L=S.start,H=S.count;for(let $=L,F=L+H;$<F;$+=3)p(t.getX($+0),t.getX($+1),t.getX($+2))}const _=new D,x=new D,P=new D,T=new D;function A(C){P.fromBufferAttribute(s,C),T.copy(P);const E=r[C];_.copy(E),_.sub(P.multiplyScalar(P.dot(E))).normalize(),x.crossVectors(T,E);const L=x.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,L)}for(let C=0,E=b.length;C<E;++C){const S=b[C],L=S.start,H=S.count;for(let $=L,F=L+H;$<F;$+=3)A(t.getX($+0)),A(t.getX($+1)),A(t.getX($+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new D,o=new D,a=new D,r=new D,l=new D,c=new D,f=new D,u=new D;if(t)for(let h=0,d=t.count;h<d;h+=3){const g=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),f.subVectors(a,o),u.subVectors(s,o),f.cross(u),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),r.add(f),l.add(f),c.add(f),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,o),u.subVectors(s,o),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(r,l){const c=r.array,f=r.itemSize,u=r.normalized,h=new c.constructor(l.length*f);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?d=l[v]*r.data.stride+r.offset:d=l[v]*f;for(let p=0;p<f;p++)h[g++]=c[d++]}return new ee(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ue,i=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,i);e.setAttribute(r,c)}const o=this.morphAttributes;for(const r in o){const l=[],c=o[r];for(let f=0,u=c.length;f<u;f++){const h=c[f],d=t(h,i);l.push(d)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){const d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(e))}const o=t.morphAttributes;for(const c in o){const f=[],u=o[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,f=a.length;c<f;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rd=new ne,Cs=new pr,Or=new ao,Pd=new D,Fr=new D,$r=new D,Br=new D,qc=new D,Hr=new D,Ld=new D,Vr=new D;class fe extends $e{constructor(t=new ue,e=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(o&&r){Hr.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const f=r[l],u=o[l];f!==0&&(qc.fromBufferAttribute(u,t),a?Hr.addScaledVector(qc,f):Hr.addScaledVector(qc.sub(e),f))}e.add(Hr)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(o),Cs.copy(t.ray).recast(t.near),!(Or.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Or,Pd)===null||Cs.origin.distanceToSquared(Pd)>(t.far-t.near)**2))&&(Rd.copy(o).invert(),Cs.copy(t.ray).applyMatrix4(Rd),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,i){let s;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,c=o.attributes.uv,f=o.attributes.uv1,u=o.attributes.normal,h=o.groups,d=o.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(r.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,P=_;x<P;x+=3){const T=r.getX(x),A=r.getX(x+1),C=r.getX(x+2);s=Gr(this,p,t,i,c,f,u,T,A,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(r.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const b=r.getX(m),_=r.getX(m+1),x=r.getX(m+2);s=Gr(this,a,t,i,c,f,u,b,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,P=_;x<P;x+=3){const T=x,A=x+1,C=x+2;s=Gr(this,p,t,i,c,f,u,T,A,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const b=m,_=m+1,x=m+2;s=Gr(this,a,t,i,c,f,u,b,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Ix(n,t,e,i,s,o,a,r){let l;if(t.side===gn?l=i.intersectTriangle(a,o,s,!0,r):l=i.intersectTriangle(s,o,a,t.side===gs,r),l===null)return null;Vr.copy(r),Vr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Vr);return c<e.near||c>e.far?null:{distance:c,point:Vr.clone(),object:n}}function Gr(n,t,e,i,s,o,a,r,l,c){n.getVertexPosition(r,Fr),n.getVertexPosition(l,$r),n.getVertexPosition(c,Br);const f=Ix(n,t,e,i,Fr,$r,Br,Ld);if(f){const u=new D;Bn.getBarycoord(Ld,Fr,$r,Br,u),s&&(f.uv=Bn.getInterpolatedAttribute(s,r,l,c,u,new Et)),o&&(f.uv1=Bn.getInterpolatedAttribute(o,r,l,c,u,new Et)),a&&(f.normal=Bn.getInterpolatedAttribute(a,r,l,c,u,new D),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a:r,b:l,c,normal:new D,materialIndex:0};Bn.getNormal(Fr,$r,Br,h.normal),f.face=h,f.barycoord=u}return f}class Ms extends ue{constructor(t=1,e=1,i=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],f=[],u=[];let h=0,d=0;g("z","y","x",-1,-1,i,e,t,a,o,0),g("z","y","x",1,-1,i,e,-t,a,o,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(u,2));function g(v,m,p,b,_,x,P,T,A,C,E){const S=x/A,L=P/C,H=x/2,$=P/2,F=T/2,q=A+1,G=C+1;let k=0,N=0;const dt=new D;for(let K=0;K<G;K++){const Y=K*L-$;for(let Lt=0;Lt<q;Lt++){const $t=Lt*S-H;dt[v]=$t*b,dt[m]=Y*_,dt[p]=F,c.push(dt.x,dt.y,dt.z),dt[v]=0,dt[m]=0,dt[p]=T>0?1:-1,f.push(dt.x,dt.y,dt.z),u.push(Lt/A),u.push(1-K/C),k+=1}}for(let K=0;K<C;K++)for(let Y=0;Y<A;Y++){const Lt=h+Y+q*K,$t=h+Y+q*(K+1),nt=h+(Y+1)+q*(K+1),pt=h+(Y+1)+q*K;l.push(Lt,$t,pt),l.push($t,nt,pt),N+=6}r.addGroup(d,N,E),d+=N,h+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ms(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function na(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function hn(n){const t={};for(let e=0;e<n.length;e++){const i=na(n[e]);for(const s in i)t[s]=i[s]}return t}function Ux(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function mm(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}const ch={clone:na,merge:hn};var kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oe extends qi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kx,this.fragmentShader=Nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=na(t.uniforms),this.uniformsGroups=Ux(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class gm extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Oi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ss=new D,Dd=new Et,Id=new Et;class Rn extends gm{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Eu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Eu*2*Math.atan(Math.tan(wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,Dd,Id),e.subVectors(Id,Dd)}setViewOffset(t,e,i,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Mo=-90,So=1;class zx extends $e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Rn(Mo,So,t,e);s.layers=this.layers,this.add(s);const o=new Rn(Mo,So,t,e);o.layers=this.layers,this.add(o);const a=new Rn(Mo,So,t,e);a.layers=this.layers,this.add(a);const r=new Rn(Mo,So,t,e);r.layers=this.layers,this.add(r);const l=new Rn(Mo,So,t,e);l.layers=this.layers,this.add(l);const c=new Rn(Mo,So,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,a,r,l]=e;for(const c of e)this.remove(c);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ul)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,r),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class vm extends fn{constructor(t,e,i,s,o,a,r,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:Jo,super(t,e,i,s,o,a,r,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ox extends qs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new vm(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ms(5,5,5),o=new Oe({name:"CubemapFromEquirect",uniforms:na(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:us});o.uniforms.tEquirect.value=e;const a=new fe(s,o),r=e.minFilter;return e.minFilter===zs&&(e.minFilter=yi),new zx(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(o)}}const Yc=new D,Fx=new D,$x=new ie;class os{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Yc.subVectors(i,e).cross(Fx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Yc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||$x.getNormalMatrix(t),s=this.coplanarPoint(Yc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Rs=new ao,Wr=new D;class fh{constructor(t=new os,e=new os,i=new os,s=new os,o=new os,a=new os){this.planes=[t,e,i,s,o,a]}set(t,e,i,s,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi){const i=this.planes,s=t.elements,o=s[0],a=s[1],r=s[2],l=s[3],c=s[4],f=s[5],u=s[6],h=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],b=s[13],_=s[14],x=s[15];if(i[0].setComponents(l-o,h-c,m-d,x-p).normalize(),i[1].setComponents(l+o,h+c,m+d,x+p).normalize(),i[2].setComponents(l+a,h+f,m+g,x+b).normalize(),i[3].setComponents(l-a,h-f,m-g,x-b).normalize(),i[4].setComponents(l-r,h-u,m-v,x-_).normalize(),e===Oi)i[5].setComponents(l+r,h+u,m+v,x+_).normalize();else if(e===Ul)i[5].setComponents(r,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){return Rs.center.set(0,0,0),Rs.radius=.7071067811865476,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Wr.x=s.normal.x>0?t.max.x:t.min.x,Wr.y=s.normal.y>0?t.max.y:t.min.y,Wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function xm(){let n=null,t=!1,e=null,i=null;function s(o,a){e(o,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Bx(n){const t=new WeakMap;function e(r,l){const c=r.array,f=r.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,f),r.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function i(r,l,c){const f=l.array,u=l.updateRanges;if(n.bindBuffer(c,r),u.length===0)n.bufferSubData(c,0,f);else{u.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<u.length;d++){const g=u[h],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];n.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(n.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const f=t.get(r);(!f||f.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:s,remove:o,update:a}}class ro extends ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,a=e/2,r=Math.floor(i),l=Math.floor(s),c=r+1,f=l+1,u=t/r,h=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<f;p++){const b=p*h-a;for(let _=0;_<c;_++){const x=_*u-o;g.push(x,-b,0),v.push(0,0,1),m.push(_/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<r;b++){const _=b+c*p,x=b+c*(p+1),P=b+1+c*(p+1),T=b+1+c*p;d.push(_,x,T),d.push(x,P,T)}this.setIndex(d),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ro(t.width,t.height,t.widthSegments,t.heightSegments)}}var Hx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vx=`#ifdef USE_ALPHAHASH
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
#endif`,Gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qx=`#ifdef USE_AOMAP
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
#endif`,Yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zx=`#ifdef USE_BATCHING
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
#endif`,Kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e1=`#ifdef USE_IRIDESCENCE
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
#endif`,n1=`#ifdef USE_BUMPMAP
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
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,u1=`#define PI 3.141592653589793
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
} // validated`,h1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d1=`vec3 transformedNormal = objectNormal;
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
#endif`,p1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x1="gl_FragColor = linearToOutputTexel( gl_FragColor );",_1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R1=`#ifdef USE_GRADIENTMAP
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
}`,P1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I1=`uniform bool receiveShadow;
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
#endif`,U1=`#ifdef USE_ENVMAP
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
#endif`,k1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F1=`PhysicalMaterial material;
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
#endif`,$1=`struct PhysicalMaterial {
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
}`,B1=`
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
#endif`,H1=`#if defined( RE_IndirectDiffuse )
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
#endif`,V1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K1=`#if defined( USE_POINTS_UV )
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
#endif`,J1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i_=`#ifdef USE_MORPHTARGETS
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
#endif`,s_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f_=`#ifdef USE_NORMALMAP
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
#endif`,u_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,__=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T_=`float getShadowMask() {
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
}`,A_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,R_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,L_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const B_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H_=`uniform sampler2D t2D;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`#include <common>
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
}`,q_=`#if DEPTH_PACKING == 3200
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
}`,Y_=`#define DISTANCE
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
}`,Z_=`#define DISTANCE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`uniform float scale;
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
}`,ty=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#define LAMBERT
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
}`,sy=`#define LAMBERT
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
}`,oy=`#define MATCAP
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
}`,ay=`#define MATCAP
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
}`,ry=`#define NORMAL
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
}`,ly=`#define NORMAL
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
}`,cy=`#define PHONG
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
}`,fy=`#define PHONG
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
}`,uy=`#define STANDARD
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
}`,hy=`#define STANDARD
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
}`,dy=`#define TOON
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
}`,py=`#define TOON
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
}`,my=`uniform float size;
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
}`,gy=`uniform vec3 diffuse;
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
}`,vy=`#include <common>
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
}`,xy=`uniform vec3 color;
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
}`,_y=`uniform float rotation;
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
}`,yy=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Hx,alphahash_pars_fragment:Vx,alphamap_fragment:Gx,alphamap_pars_fragment:Wx,alphatest_fragment:Xx,alphatest_pars_fragment:jx,aomap_fragment:qx,aomap_pars_fragment:Yx,batching_pars_vertex:Zx,batching_vertex:Kx,begin_vertex:Jx,beginnormal_vertex:Qx,bsdfs:t1,iridescence_fragment:e1,bumpmap_pars_fragment:n1,clipping_planes_fragment:i1,clipping_planes_pars_fragment:s1,clipping_planes_pars_vertex:o1,clipping_planes_vertex:a1,color_fragment:r1,color_pars_fragment:l1,color_pars_vertex:c1,color_vertex:f1,common:u1,cube_uv_reflection_fragment:h1,defaultnormal_vertex:d1,displacementmap_pars_vertex:p1,displacementmap_vertex:m1,emissivemap_fragment:g1,emissivemap_pars_fragment:v1,colorspace_fragment:x1,colorspace_pars_fragment:_1,envmap_fragment:y1,envmap_common_pars_fragment:b1,envmap_pars_fragment:M1,envmap_pars_vertex:S1,envmap_physical_pars_fragment:U1,envmap_vertex:w1,fog_vertex:E1,fog_pars_vertex:T1,fog_fragment:A1,fog_pars_fragment:C1,gradientmap_pars_fragment:R1,lightmap_pars_fragment:P1,lights_lambert_fragment:L1,lights_lambert_pars_fragment:D1,lights_pars_begin:I1,lights_toon_fragment:k1,lights_toon_pars_fragment:N1,lights_phong_fragment:z1,lights_phong_pars_fragment:O1,lights_physical_fragment:F1,lights_physical_pars_fragment:$1,lights_fragment_begin:B1,lights_fragment_maps:H1,lights_fragment_end:V1,logdepthbuf_fragment:G1,logdepthbuf_pars_fragment:W1,logdepthbuf_pars_vertex:X1,logdepthbuf_vertex:j1,map_fragment:q1,map_pars_fragment:Y1,map_particle_fragment:Z1,map_particle_pars_fragment:K1,metalnessmap_fragment:J1,metalnessmap_pars_fragment:Q1,morphinstance_vertex:t_,morphcolor_vertex:e_,morphnormal_vertex:n_,morphtarget_pars_vertex:i_,morphtarget_vertex:s_,normal_fragment_begin:o_,normal_fragment_maps:a_,normal_pars_fragment:r_,normal_pars_vertex:l_,normal_vertex:c_,normalmap_pars_fragment:f_,clearcoat_normal_fragment_begin:u_,clearcoat_normal_fragment_maps:h_,clearcoat_pars_fragment:d_,iridescence_pars_fragment:p_,opaque_fragment:m_,packing:g_,premultiplied_alpha_fragment:v_,project_vertex:x_,dithering_fragment:__,dithering_pars_fragment:y_,roughnessmap_fragment:b_,roughnessmap_pars_fragment:M_,shadowmap_pars_fragment:S_,shadowmap_pars_vertex:w_,shadowmap_vertex:E_,shadowmask_pars_fragment:T_,skinbase_vertex:A_,skinning_pars_vertex:C_,skinning_vertex:R_,skinnormal_vertex:P_,specularmap_fragment:L_,specularmap_pars_fragment:D_,tonemapping_fragment:I_,tonemapping_pars_fragment:U_,transmission_fragment:k_,transmission_pars_fragment:N_,uv_pars_fragment:z_,uv_pars_vertex:O_,uv_vertex:F_,worldpos_vertex:$_,background_vert:B_,background_frag:H_,backgroundCube_vert:V_,backgroundCube_frag:G_,cube_vert:W_,cube_frag:X_,depth_vert:j_,depth_frag:q_,distanceRGBA_vert:Y_,distanceRGBA_frag:Z_,equirect_vert:K_,equirect_frag:J_,linedashed_vert:Q_,linedashed_frag:ty,meshbasic_vert:ey,meshbasic_frag:ny,meshlambert_vert:iy,meshlambert_frag:sy,meshmatcap_vert:oy,meshmatcap_frag:ay,meshnormal_vert:ry,meshnormal_frag:ly,meshphong_vert:cy,meshphong_frag:fy,meshphysical_vert:uy,meshphysical_frag:hy,meshtoon_vert:dy,meshtoon_frag:py,points_vert:my,points_frag:gy,shadow_vert:vy,shadow_frag:xy,sprite_vert:_y,sprite_frag:yy},Pt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},gi={basic:{uniforms:hn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:hn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:hn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:hn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:hn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:hn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:hn([Pt.points,Pt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:hn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:hn([Pt.common,Pt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:hn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:hn([Pt.sprite,Pt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:hn([Pt.common,Pt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:hn([Pt.lights,Pt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};gi.physical={uniforms:hn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const Xr={r:0,b:0,g:0},Ps=new kn,by=new ne;function My(n,t,e,i,s,o,a){const r=new Ft(0);let l=o===!0?0:1,c,f,u=null,h=0,d=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function v(b){let _=!1;const x=g(b);x===null?p(r,l):x&&x.isColor&&(p(x,1),_=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,_){const x=g(_);x&&(x.isCubeTexture||x.mapping===nc)?(f===void 0&&(f=new fe(new Ms(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:na(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ps.copy(_.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),f.material.uniforms.envMap.value=x,f.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(by.makeRotationFromEuler(Ps)),f.material.toneMapped=ge.getTransfer(x.colorSpace)!==be,(u!==x||h!==x.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,u=x,h=x.version,d=n.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new fe(new ro(2,2),new Oe({name:"BackgroundMaterial",uniforms:na(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ge.getTransfer(x.colorSpace)!==be,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,_){b.getRGB(Xr,mm(n)),i.buffers.color.setClear(Xr.r,Xr.g,Xr.b,_,a)}return{getClearColor:function(){return r},setClearColor:function(b,_=1){r.set(b),l=_,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(r,l)},render:v,addToRenderList:m}}function Sy(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let o=s,a=!1;function r(S,L,H,$,F){let q=!1;const G=u($,H,L);o!==G&&(o=G,c(o.object)),q=d(S,$,H,F),q&&g(S,$,H,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(S,L,H,$),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function u(S,L,H){const $=H.wireframe===!0;let F=i[S.id];F===void 0&&(F={},i[S.id]=F);let q=F[L.id];q===void 0&&(q={},F[L.id]=q);let G=q[$];return G===void 0&&(G=h(l()),q[$]=G),G}function h(S){const L=[],H=[],$=[];for(let F=0;F<e;F++)L[F]=0,H[F]=0,$[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:$,object:S,attributes:{},index:null}}function d(S,L,H,$){const F=o.attributes,q=L.attributes;let G=0;const k=H.getAttributes();for(const N in k)if(k[N].location>=0){const K=F[N];let Y=q[N];if(Y===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor)),K===void 0||K.attribute!==Y||Y&&K.data!==Y.data)return!0;G++}return o.attributesNum!==G||o.index!==$}function g(S,L,H,$){const F={},q=L.attributes;let G=0;const k=H.getAttributes();for(const N in k)if(k[N].location>=0){let K=q[N];K===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(K=S.instanceColor));const Y={};Y.attribute=K,K&&K.data&&(Y.data=K.data),F[N]=Y,G++}o.attributes=F,o.attributesNum=G,o.index=$}function v(){const S=o.newAttributes;for(let L=0,H=S.length;L<H;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){const H=o.newAttributes,$=o.enabledAttributes,F=o.attributeDivisors;H[S]=1,$[S]===0&&(n.enableVertexAttribArray(S),$[S]=1),F[S]!==L&&(n.vertexAttribDivisor(S,L),F[S]=L)}function b(){const S=o.newAttributes,L=o.enabledAttributes;for(let H=0,$=L.length;H<$;H++)L[H]!==S[H]&&(n.disableVertexAttribArray(H),L[H]=0)}function _(S,L,H,$,F,q,G){G===!0?n.vertexAttribIPointer(S,L,H,F,q):n.vertexAttribPointer(S,L,H,$,F,q)}function x(S,L,H,$){v();const F=$.attributes,q=H.getAttributes(),G=L.defaultAttributeValues;for(const k in q){const N=q[k];if(N.location>=0){let dt=F[k];if(dt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(dt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(dt=S.instanceColor)),dt!==void 0){const K=dt.normalized,Y=dt.itemSize,Lt=t.get(dt);if(Lt===void 0)continue;const $t=Lt.buffer,nt=Lt.type,pt=Lt.bytesPerElement,Tt=nt===n.INT||nt===n.UNSIGNED_INT||dt.gpuType===th;if(dt.isInterleavedBufferAttribute){const bt=dt.data,St=bt.stride,Wt=dt.offset;if(bt.isInstancedInterleavedBuffer){for(let zt=0;zt<N.locationSize;zt++)p(N.location+zt,bt.meshPerAttribute);S.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let zt=0;zt<N.locationSize;zt++)m(N.location+zt);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let zt=0;zt<N.locationSize;zt++)_(N.location+zt,Y/N.locationSize,nt,K,St*pt,(Wt+Y/N.locationSize*zt)*pt,Tt)}else{if(dt.isInstancedBufferAttribute){for(let bt=0;bt<N.locationSize;bt++)p(N.location+bt,dt.meshPerAttribute);S.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let bt=0;bt<N.locationSize;bt++)m(N.location+bt);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let bt=0;bt<N.locationSize;bt++)_(N.location+bt,Y/N.locationSize,nt,K,Y*pt,Y/N.locationSize*bt*pt,Tt)}}else if(G!==void 0){const K=G[k];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(N.location,K);break;case 3:n.vertexAttrib3fv(N.location,K);break;case 4:n.vertexAttrib4fv(N.location,K);break;default:n.vertexAttrib1fv(N.location,K)}}}}b()}function P(){C();for(const S in i){const L=i[S];for(const H in L){const $=L[H];for(const F in $)f($[F].object),delete $[F];delete L[H]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const L=i[S.id];for(const H in L){const $=L[H];for(const F in $)f($[F].object),delete $[F];delete L[H]}delete i[S.id]}function A(S){for(const L in i){const H=i[L];if(H[S.id]===void 0)continue;const $=H[S.id];for(const F in $)f($[F].object),delete $[F];delete H[S.id]}}function C(){E(),a=!0,o!==s&&(o=s,c(o.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:C,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function wy(n,t,e){let i;function s(c){i=c}function o(c,f){n.drawArrays(i,c,f),e.update(f,i,1)}function a(c,f,u){u!==0&&(n.drawArraysInstanced(i,c,f,u),e.update(f,i,u))}function r(c,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,u);let d=0;for(let g=0;g<u;g++)d+=f[g];e.update(d,i,1)}function l(c,f,u,h){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],f[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=f[v]*h[v];e.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function Ey(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==li&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(A){const C=A===dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Wi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==bi&&!C)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:P,maxSamples:T}}function Ty(n){const t=this;let e=null,i=0,s=!1,o=!1;const a=new os,r=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||o&&!m)o?f(null):c();else{const b=o?0:i,_=b*4;let x=p.clippingState||null;l.value=x,x=f(g,h,_,d);for(let P=0;P!==_;++P)x[P]=e[P];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,h,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,b=h.matrixWorldInverse;r.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=d;_!==v;++_,x+=4)a.copy(u[_]).applyMatrix4(b,r),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Ay(n){let t=new WeakMap;function e(a,r){return r===Yf?a.mapping=Jo:r===Zf&&(a.mapping=Qo),a}function i(a){if(a&&a.isTexture){const r=a.mapping;if(r===Yf||r===Zf)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Ox(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}class _m extends gm{constructor(t=-1,e=1,i=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,a=i+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,r-=f*this.view.offsetY,l=r-f*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Oo=4,Ud=[.125,.215,.35,.446,.526,.582],ks=20,Zc=new _m,kd=new Ft;let Kc=null,Jc=0,Qc=0,tf=!1;const Is=(1+Math.sqrt(5))/2,wo=1/Is,Nd=[new D(-Is,wo,0),new D(Is,wo,0),new D(-wo,0,Is),new D(wo,0,Is),new D(0,Is,-wo),new D(0,Is,wo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class zd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Kc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),tf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kc,Jc,Qc),this._renderer.xr.enabled=tf,t.scissorTest=!1,jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Jo||t.mapping===Qo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),tf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:dr,format:li,colorSpace:ha,depthBuffer:!1},s=Od(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Od(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cy(o)),this._blurMaterial=Ry(o,t,e)}return s}_compileMaterial(t){const e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,Zc)}_sceneToCubeUV(t,e,i,s){const r=new Rn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor(kd),f.toneMapping=hs,f.autoClear=!1;const d=new Un({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new fe(new Ms,d);let v=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(kd),v=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):b===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const _=this._cubeSize;jr(s,b*_,p>2?_:0,_,_),f.setRenderTarget(s),v&&f.render(g,r),f.render(t,r)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Jo||t.mapping===Qo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fd());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const l=this._cubeSize;jr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Zc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=Nd[(s-o-1)%Nd.length];this._blur(t,o-1,o,a,r)}e.autoClear=i}_blur(t,e,i,s,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",o),this._halfBlur(a,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new fe(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*ks-1),v=o/g,m=isFinite(o)?1+Math.floor(f*v):ks;m>ks&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ks}`);const p=[];let b=0;for(let A=0;A<ks;++A){const C=A/v,E=Math.exp(-C*C/2);p.push(E),A===0?b+=E:A<m&&(b+=2*E)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",r&&(h.poleAxis.value=r);const{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-i;const x=this._sizeLods[s],P=3*x*(s>_-Oo?s-_+Oo:0),T=4*(this._cubeSize-x);jr(e,P,T,3*x,2*x),l.setRenderTarget(e),l.render(u,Zc)}}function Cy(n){const t=[],e=[],i=[];let s=n;const o=n-Oo+1+Ud.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);e.push(r);let l=1/r;a>n-Oo?l=Ud[a-n+Oo-1]:a===0&&(l=0),i.push(l);const c=1/(r-2),f=-c,u=1+c,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*d),_=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,C=T>2?0:-1,E=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];b.set(E,v*g*T),_.set(h,m*g*T);const S=[T,T,T,T,T,T];x.set(S,p*g*T)}const P=new ue;P.setAttribute("position",new ee(b,v)),P.setAttribute("uv",new ee(_,m)),P.setAttribute("faceIndex",new ee(x,p)),t.push(P),s>Oo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Od(n,t,e){const i=new qs(n,t,e);return i.texture.mapping=nc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ry(n,t,e){const i=new Float32Array(ks),s=new D(0,1,0);return new Oe({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function Fd(){return new Oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function $d(){return new Oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function Py(n){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===Yf||l===Zf,f=l===Jo||l===Qo;if(c||f){let u=t.get(r);const h=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==h)return e===null&&(e=new zd(n)),u=c?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{const d=r.image;return c&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new zd(n)),u=c?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",o),u.texture):null}}}return r}function s(r){let l=0;const c=6;for(let f=0;f<c;f++)r[f]!==void 0&&l++;return l===c}function o(r){const l=r.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Ly(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Fa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Dy(n,t,e,i){const s={},o=new WeakMap;function a(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const v=h.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}h.removeEventListener("dispose",a),delete s[h.id];const d=o.get(h);d&&(t.remove(d),o.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function r(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(u){const h=u.attributes;for(const g in h)t.update(h[g],n.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],n.ARRAY_BUFFER)}}function c(u){const h=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const b=d.array;v=d.version;for(let _=0,x=b.length;_<x;_+=3){const P=b[_+0],T=b[_+1],A=b[_+2];h.push(P,T,T,A,A,P)}}else if(g!==void 0){const b=g.array;v=g.version;for(let _=0,x=b.length/3-1;_<x;_+=3){const P=_+0,T=_+1,A=_+2;h.push(P,T,T,A,A,P)}}else return;const m=new(cm(h)?pm:dm)(h,1);m.version=v;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function f(u){const h=o.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&c(u)}else c(u);return o.get(u)}return{get:r,update:l,getWireframeAttribute:f}}function Iy(n,t,e){let i;function s(h){i=h}let o,a;function r(h){o=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,o,h*a),e.update(d,i,1)}function c(h,d,g){g!==0&&(n.drawElementsInstanced(i,d,o,h*a,g),e.update(d,i,g))}function f(h,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(h,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,o,h,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*v[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Uy(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,r){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=r*(o/3);break;case n.LINES:e.lines+=r*(o/2);break;case n.LINE_STRIP:e.lines+=r*(o-1);break;case n.LINE_LOOP:e.lines+=r*o;break;case n.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ky(n,t,e){const i=new WeakMap,s=new ke;function o(a,r,l){const c=a.morphTargetInfluences,f=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=f!==void 0?f.length:0;let h=i.get(r);if(h===void 0||h.count!==u){let E=function(){A.dispose(),i.delete(r),r.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();const d=r.morphAttributes.position!==void 0,g=r.morphAttributes.normal!==void 0,v=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],p=r.morphAttributes.normal||[],b=r.morphAttributes.color||[];let _=0;d===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=r.attributes.position.count*_,P=1;x>t.maxTextureSize&&(P=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const T=new Float32Array(x*P*4*u),A=new um(T,x,P,u);A.type=bi,A.needsUpdate=!0;const C=_*4;for(let S=0;S<u;S++){const L=m[S],H=p[S],$=b[S],F=x*P*4*S;for(let q=0;q<L.count;q++){const G=q*C;d===!0&&(s.fromBufferAttribute(L,q),T[F+G+0]=s.x,T[F+G+1]=s.y,T[F+G+2]=s.z,T[F+G+3]=0),g===!0&&(s.fromBufferAttribute(H,q),T[F+G+4]=s.x,T[F+G+5]=s.y,T[F+G+6]=s.z,T[F+G+7]=0),v===!0&&(s.fromBufferAttribute($,q),T[F+G+8]=s.x,T[F+G+9]=s.y,T[F+G+10]=s.z,T[F+G+11]=$.itemSize===4?s.w:1)}}h={count:u,texture:A,size:new Et(x,P)},i.set(r,h),r.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const g=r.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:o}}function Ny(n,t,e,i){let s=new WeakMap;function o(l){const c=i.render.frame,f=l.geometry,u=t.get(l,f);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return u}function a(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}class ym extends fn{constructor(t,e,i,s,o,a,r,l,c,f=Go){if(f!==Go&&f!==ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Go&&(i=js),i===void 0&&f===ea&&(i=ta),super(null,s,o,a,r,l,f,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:In,this.minFilter=l!==void 0?l:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const bm=new fn,Bd=new ym(1,1),Mm=new um,Sm=new Sx,wm=new vm,Hd=[],Vd=[],Gd=new Float32Array(16),Wd=new Float32Array(9),Xd=new Float32Array(4);function da(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=Hd[s];if(o===void 0&&(o=new Float32Array(s),Hd[s]=o),t!==0){i.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,n[a].toArray(o,r)}return o}function Ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function sc(n,t){let e=Vd[t];e===void 0&&(e=new Int32Array(t),Vd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function zy(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Oy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2fv(this.addr,t),Ze(e,t)}}function Fy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;n.uniform3fv(this.addr,t),Ze(e,t)}}function $y(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4fv(this.addr,t),Ze(e,t)}}function By(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;Xd.set(i),n.uniformMatrix2fv(this.addr,!1,Xd),Ze(e,i)}}function Hy(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;Wd.set(i),n.uniformMatrix3fv(this.addr,!1,Wd),Ze(e,i)}}function Vy(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;Gd.set(i),n.uniformMatrix4fv(this.addr,!1,Gd),Ze(e,i)}}function Gy(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Wy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2iv(this.addr,t),Ze(e,t)}}function Xy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3iv(this.addr,t),Ze(e,t)}}function jy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4iv(this.addr,t),Ze(e,t)}}function qy(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Yy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2uiv(this.addr,t),Ze(e,t)}}function Zy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3uiv(this.addr,t),Ze(e,t)}}function Ky(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4uiv(this.addr,t),Ze(e,t)}}function Jy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Bd.compareFunction=lm,o=Bd):o=bm,e.setTexture2D(t||o,s)}function Qy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Sm,s)}function tb(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||wm,s)}function eb(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Mm,s)}function nb(n){switch(n){case 5126:return zy;case 35664:return Oy;case 35665:return Fy;case 35666:return $y;case 35674:return By;case 35675:return Hy;case 35676:return Vy;case 5124:case 35670:return Gy;case 35667:case 35671:return Wy;case 35668:case 35672:return Xy;case 35669:case 35673:return jy;case 5125:return qy;case 36294:return Yy;case 36295:return Zy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return eb}}function ib(n,t){n.uniform1fv(this.addr,t)}function sb(n,t){const e=da(t,this.size,2);n.uniform2fv(this.addr,e)}function ob(n,t){const e=da(t,this.size,3);n.uniform3fv(this.addr,e)}function ab(n,t){const e=da(t,this.size,4);n.uniform4fv(this.addr,e)}function rb(n,t){const e=da(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function lb(n,t){const e=da(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cb(n,t){const e=da(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function fb(n,t){n.uniform1iv(this.addr,t)}function ub(n,t){n.uniform2iv(this.addr,t)}function hb(n,t){n.uniform3iv(this.addr,t)}function db(n,t){n.uniform4iv(this.addr,t)}function pb(n,t){n.uniform1uiv(this.addr,t)}function mb(n,t){n.uniform2uiv(this.addr,t)}function gb(n,t){n.uniform3uiv(this.addr,t)}function vb(n,t){n.uniform4uiv(this.addr,t)}function xb(n,t,e){const i=this.cache,s=t.length,o=sc(e,s);Ye(i,o)||(n.uniform1iv(this.addr,o),Ze(i,o));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||bm,o[a])}function _b(n,t,e){const i=this.cache,s=t.length,o=sc(e,s);Ye(i,o)||(n.uniform1iv(this.addr,o),Ze(i,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Sm,o[a])}function yb(n,t,e){const i=this.cache,s=t.length,o=sc(e,s);Ye(i,o)||(n.uniform1iv(this.addr,o),Ze(i,o));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||wm,o[a])}function bb(n,t,e){const i=this.cache,s=t.length,o=sc(e,s);Ye(i,o)||(n.uniform1iv(this.addr,o),Ze(i,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Mm,o[a])}function Mb(n){switch(n){case 5126:return ib;case 35664:return sb;case 35665:return ob;case 35666:return ab;case 35674:return rb;case 35675:return lb;case 35676:return cb;case 5124:case 35670:return fb;case 35667:case 35671:return ub;case 35668:case 35672:return hb;case 35669:case 35673:return db;case 5125:return pb;case 36294:return mb;case 36295:return gb;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return xb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return yb;case 36289:case 36303:case 36311:case 36292:return bb}}class Sb{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=nb(e.type)}}class wb{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mb(e.type)}}class Eb{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(t,e[r.id],i)}}}const ef=/(\w+)(\])?(\[|\.)?/g;function jd(n,t){n.seq.push(t),n.map[t.id]=t}function Tb(n,t,e){const i=n.name,s=i.length;for(ef.lastIndex=0;;){const o=ef.exec(i),a=ef.lastIndex;let r=o[1];const l=o[2]==="]",c=o[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===s){jd(e,c===void 0?new Sb(r,n,t):new wb(r,n,t));break}else{let u=e.map[r];u===void 0&&(u=new Eb(r),jd(e,u)),e=u}}}class El{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),a=t.getUniformLocation(e,o.name);Tb(o,a,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,a=e.length;o!==a;++o){const r=e[o],l=i[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function qd(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Ab=37297;let Cb=0;function Rb(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){const r=a+1;i.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return i.join(`
`)}const Yd=new ie;function Pb(n){ge._getMatrix(Yd,ge.workingColorSpace,n);const t=`mat3( ${Yd.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case ic:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Zd(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Rb(n.getShaderSource(t),a)}else return s}function Lb(n,t){const e=Pb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Db(n,t){let e;switch(t){case Yv:e="Linear";break;case Zv:e="Reinhard";break;case Kv:e="Cineon";break;case Jv:e="ACESFilmic";break;case tx:e="AgX";break;case ex:e="Neutral";break;case Qv:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const qr=new D;function Ib(){ge.getLuminanceCoefficients(qr);const n=qr.x.toFixed(4),t=qr.y.toFixed(4),e=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ub(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function kb(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Nb(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),a=o.name;let r=1;o.type===n.FLOAT_MAT2&&(r=2),o.type===n.FLOAT_MAT3&&(r=3),o.type===n.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:n.getAttribLocation(t,a),locationSize:r}}return e}function $a(n){return n!==""}function Kd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(n){return n.replace(zb,Fb)}const Ob=new Map;function Fb(n,t){let e=oe[t];if(e===void 0){const i=Ob.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Tu(e)}const $b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(n){return n.replace($b,Bb)}function Bb(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function tp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Hb(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Z0?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===K0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ki&&(t="SHADOWMAP_TYPE_VSM"),t}function Vb(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Jo:case Qo:t="ENVMAP_TYPE_CUBE";break;case nc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gb(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Qo:t="ENVMAP_MODE_REFRACTION";break}return t}function Wb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qu:t="ENVMAP_BLENDING_MULTIPLY";break;case jv:t="ENVMAP_BLENDING_MIX";break;case qv:t="ENVMAP_BLENDING_ADD";break}return t}function Xb(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function jb(n,t,e,i){const s=n.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=Hb(e),c=Vb(e),f=Gb(e),u=Wb(e),h=Xb(e),d=Ub(e),g=kb(o),v=s.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($a).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($a).join(`
`),p.length>0&&(p+=`
`)):(m=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),p=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?oe.tonemapping_pars_fragment:"",e.toneMapping!==hs?Db("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Lb("linearToOutputTexel",e.outputColorSpace),Ib(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($a).join(`
`)),a=Tu(a),a=Kd(a,e),a=Jd(a,e),r=Tu(r),r=Kd(r,e),r=Jd(r,e),a=Qd(a),r=Qd(r),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=b+m+a,x=b+p+r,P=qd(s,s.VERTEX_SHADER,_),T=qd(s,s.FRAGMENT_SHADER,x);s.attachShader(v,P),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(L){if(n.debug.checkShaderErrors){const H=s.getProgramInfoLog(v).trim(),$=s.getShaderInfoLog(P).trim(),F=s.getShaderInfoLog(T).trim();let q=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,P,T);else{const k=Zd(s,P,"vertex"),N=Zd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+k+`
`+N)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):($===""||F==="")&&(G=!1);G&&(L.diagnostics={runnable:q,programLog:H,vertexShader:{log:$,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(P),s.deleteShader(T),C=new El(s,v),E=Nb(s,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Ab)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cb++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=T,this}let qb=0;class Yb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Zb(t),e.set(t,i)),i}}class Zb{constructor(t){this.id=qb++,this.code=t,this.usedTimes=0}}function Kb(n,t,e,i,s,o,a){const r=new lh,l=new Yb,c=new Set,f=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,S,L,H,$){const F=H.fog,q=$.geometry,G=E.isMeshStandardMaterial?H.environment:null,k=(E.isMeshStandardMaterial?e:t).get(E.envMap||G),N=k&&k.mapping===nc?k.image.height:null,dt=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const K=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Y=K!==void 0?K.length:0;let Lt=0;q.morphAttributes.position!==void 0&&(Lt=1),q.morphAttributes.normal!==void 0&&(Lt=2),q.morphAttributes.color!==void 0&&(Lt=3);let $t,nt,pt,Tt;if(dt){const de=gi[dt];$t=de.vertexShader,nt=de.fragmentShader}else $t=E.vertexShader,nt=E.fragmentShader,l.update(E),pt=l.getVertexShaderID(E),Tt=l.getFragmentShaderID(E);const bt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Wt=$.isInstancedMesh===!0,zt=$.isBatchedMesh===!0,re=!!E.map,qt=!!E.matcap,le=!!k,B=!!E.aoMap,Q=!!E.lightMap,xt=!!E.bumpMap,ot=!!E.normalMap,Mt=!!E.displacementMap,Ot=!!E.emissiveMap,I=!!E.metalnessMap,M=!!E.roughnessMap,y=E.anisotropy>0,U=E.clearcoat>0,J=E.dispersion>0,ut=E.iridescence>0,st=E.sheen>0,kt=E.transmission>0,At=y&&!!E.anisotropyMap,_t=U&&!!E.clearcoatMap,Qt=U&&!!E.clearcoatNormalMap,ht=U&&!!E.clearcoatRoughnessMap,wt=ut&&!!E.iridescenceMap,Ct=ut&&!!E.iridescenceThicknessMap,Ht=st&&!!E.sheenColorMap,Rt=st&&!!E.sheenRoughnessMap,Xt=!!E.specularMap,Yt=!!E.specularColorMap,xe=!!E.specularIntensityMap,V=kt&&!!E.transmissionMap,Dt=kt&&!!E.thicknessMap,lt=!!E.gradientMap,gt=!!E.alphaMap,Nt=E.alphaTest>0,It=!!E.alphaHash,Jt=!!E.extensions;let Ce=hs;E.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(Ce=n.toneMapping);const Ke={shaderID:dt,shaderType:E.type,shaderName:E.name,vertexShader:$t,fragmentShader:nt,defines:E.defines,customVertexShaderID:pt,customFragmentShaderID:Tt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:zt,batchingColor:zt&&$._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&$.instanceColor!==null,instancingMorph:Wt&&$.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:bt===null?n.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:ha,alphaToCoverage:!!E.alphaToCoverage,map:re,matcap:qt,envMap:le,envMapMode:le&&k.mapping,envMapCubeUVHeight:N,aoMap:B,lightMap:Q,bumpMap:xt,normalMap:ot,displacementMap:h&&Mt,emissiveMap:Ot,normalMapObjectSpace:ot&&E.normalMapType===ox,normalMapTangentSpace:ot&&E.normalMapType===rh,metalnessMap:I,roughnessMap:M,anisotropy:y,anisotropyMap:At,clearcoat:U,clearcoatMap:_t,clearcoatNormalMap:Qt,clearcoatRoughnessMap:ht,dispersion:J,iridescence:ut,iridescenceMap:wt,iridescenceThicknessMap:Ct,sheen:st,sheenColorMap:Ht,sheenRoughnessMap:Rt,specularMap:Xt,specularColorMap:Yt,specularIntensityMap:xe,transmission:kt,transmissionMap:V,thicknessMap:Dt,gradientMap:lt,opaque:E.transparent===!1&&E.blending===Vs&&E.alphaToCoverage===!1,alphaMap:gt,alphaTest:Nt,alphaHash:It,combine:E.combine,mapUv:re&&v(E.map.channel),aoMapUv:B&&v(E.aoMap.channel),lightMapUv:Q&&v(E.lightMap.channel),bumpMapUv:xt&&v(E.bumpMap.channel),normalMapUv:ot&&v(E.normalMap.channel),displacementMapUv:Mt&&v(E.displacementMap.channel),emissiveMapUv:Ot&&v(E.emissiveMap.channel),metalnessMapUv:I&&v(E.metalnessMap.channel),roughnessMapUv:M&&v(E.roughnessMap.channel),anisotropyMapUv:At&&v(E.anisotropyMap.channel),clearcoatMapUv:_t&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&v(E.sheenRoughnessMap.channel),specularMapUv:Xt&&v(E.specularMap.channel),specularColorMapUv:Yt&&v(E.specularColorMap.channel),specularIntensityMapUv:xe&&v(E.specularIntensityMap.channel),transmissionMapUv:V&&v(E.transmissionMap.channel),thicknessMapUv:Dt&&v(E.thicknessMap.channel),alphaMapUv:gt&&v(E.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ot||y),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!q.attributes.uv&&(re||gt),fog:!!F,useFog:E.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:St,skinning:$.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:Lt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ce,decodeVideoTexture:re&&E.map.isVideoTexture===!0&&ge.getTransfer(E.map.colorSpace)===be,decodeVideoTextureEmissive:Ot&&E.emissiveMap.isVideoTexture===!0&&ge.getTransfer(E.emissiveMap.colorSpace)===be,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===$n,flipSided:E.side===gn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Jt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&E.extensions.multiDraw===!0||zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function p(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)S.push(L),S.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(b(S,E),_(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function b(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function _(E,S){r.disableAll(),S.supportsVertexTextures&&r.enable(0),S.instancing&&r.enable(1),S.instancingColor&&r.enable(2),S.instancingMorph&&r.enable(3),S.matcap&&r.enable(4),S.envMap&&r.enable(5),S.normalMapObjectSpace&&r.enable(6),S.normalMapTangentSpace&&r.enable(7),S.clearcoat&&r.enable(8),S.iridescence&&r.enable(9),S.alphaTest&&r.enable(10),S.vertexColors&&r.enable(11),S.vertexAlphas&&r.enable(12),S.vertexUv1s&&r.enable(13),S.vertexUv2s&&r.enable(14),S.vertexUv3s&&r.enable(15),S.vertexTangents&&r.enable(16),S.anisotropy&&r.enable(17),S.alphaHash&&r.enable(18),S.batching&&r.enable(19),S.dispersion&&r.enable(20),S.batchingColor&&r.enable(21),E.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reverseDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),E.push(r.mask)}function x(E){const S=g[E.type];let L;if(S){const H=gi[S];L=ch.clone(H.uniforms)}else L=E.uniforms;return L}function P(E,S){let L;for(let H=0,$=f.length;H<$;H++){const F=f[H];if(F.cacheKey===S){L=F,++L.usedTimes;break}}return L===void 0&&(L=new jb(n,S,E,o),f.push(L)),L}function T(E){if(--E.usedTimes===0){const S=f.indexOf(E);f[S]=f[f.length-1],f.pop(),E.destroy()}}function A(E){l.remove(E)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:T,releaseShaderCache:A,programs:f,dispose:C}}function Jb(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let r=n.get(a);return r===void 0&&(r={},n.set(a,r)),r}function i(a){n.delete(a)}function s(a,r,l){n.get(a)[r]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function Qb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ep(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function np(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function a(u,h,d,g,v,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:h,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function r(u,h,d,g,v,m){const p=a(u,h,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,h,d,g,v,m){const p=a(u,h,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,h){e.length>1&&e.sort(u||Qb),i.length>1&&i.sort(h||ep),s.length>1&&s.sort(h||ep)}function f(){for(let u=t,h=n.length;u<h;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:r,unshift:l,finish:f,sort:c}}function t2(){let n=new WeakMap;function t(i,s){const o=n.get(i);let a;return o===void 0?(a=new np,n.set(i,[a])):s>=o.length?(a=new np,o.push(a)):a=o[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function e2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Ft};break;case"SpotLight":e={position:new D,direction:new D,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function n2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let i2=0;function s2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function o2(n){const t=new e2,e=n2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const s=new D,o=new ne,a=new ne;function r(c){let f=0,u=0,h=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,b=0,_=0,x=0,P=0,T=0,A=0;c.sort(s2);for(let E=0,S=c.length;E<S;E++){const L=c[E],H=L.color,$=L.intensity,F=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=H.r*$,u+=H.g*$,h+=H.b*$;else if(L.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(L.sh.coefficients[G],$);A++}else if(L.isDirectionalLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const k=L.shadow,N=e.get(L);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,i.directionalShadow[d]=N,i.directionalShadowMap[d]=q,i.directionalShadowMatrix[d]=L.shadow.matrix,b++}i.directional[d]=G,d++}else if(L.isSpotLight){const G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(H).multiplyScalar($),G.distance=F,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,i.spot[v]=G;const k=L.shadow;if(L.map&&(i.spotLightMap[P]=L.map,P++,k.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[v]=k.matrix,L.castShadow){const N=e.get(L);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,i.spotShadow[v]=N,i.spotShadowMap[v]=q,x++}v++}else if(L.isRectAreaLight){const G=t.get(L);G.color.copy(H).multiplyScalar($),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=G,m++}else if(L.isPointLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const k=L.shadow,N=e.get(L);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,N.shadowCameraNear=k.camera.near,N.shadowCameraFar=k.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=L.shadow.matrix,_++}i.point[g]=G,g++}else if(L.isHemisphereLight){const G=t.get(L);G.skyColor.copy(L.color).multiplyScalar($),G.groundColor.copy(L.groundColor).multiplyScalar($),i.hemi[p]=G,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2):(i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;const C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==P||C.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+P-T,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=P,C.numLightProbes=A,i.version=i2++)}function l(c,f){let u=0,h=0,d=0,g=0,v=0;const m=f.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const _=c[p];if(_.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(_.isSpotLight){const x=i.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),a.identity(),o.copy(_.matrixWorld),o.premultiply(m),a.extractRotation(o),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const x=i.point[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:r,setupView:l,state:i}}function ip(n){const t=new o2(n),e=[],i=[];function s(f){c.camera=f,e.length=0,i.length=0}function o(f){e.push(f)}function a(f){i.push(f)}function r(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function a2(n){let t=new WeakMap;function e(s,o=0){const a=t.get(s);let r;return a===void 0?(r=new ip(n),t.set(s,[r])):o>=a.length?(r=new ip(n),a.push(r)):r=a[o],r}function i(){t=new WeakMap}return{get:e,dispose:i}}class r2 extends qi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ix,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class l2 extends qi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const c2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f2=`uniform sampler2D shadow_pass;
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
}`;function u2(n,t,e){let i=new fh;const s=new Et,o=new Et,a=new ke,r=new r2({depthPacking:sx}),l=new l2,c={},f=e.maxTextureSize,u={[gs]:gn,[gn]:gs,[$n]:$n},h=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:c2,fragmentShader:f2}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new ue;g.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new fe(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Z0;let p=this.type;this.render=function(T,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),H=n.state;H.setBlending(us),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const $=p!==ki&&this.type===ki,F=p===ki&&this.type!==ki;for(let q=0,G=T.length;q<G;q++){const k=T[q],N=k.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const dt=N.getFrameExtents();if(s.multiply(dt),o.copy(N.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(o.x=Math.floor(f/dt.x),s.x=o.x*dt.x,N.mapSize.x=o.x),s.y>f&&(o.y=Math.floor(f/dt.y),s.y=o.y*dt.y,N.mapSize.y=o.y)),N.map===null||$===!0||F===!0){const Y=this.type!==ki?{minFilter:In,magFilter:In}:{};N.map!==null&&N.map.dispose(),N.map=new qs(s.x,s.y,Y),N.map.texture.name=k.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();const K=N.getViewportCount();for(let Y=0;Y<K;Y++){const Lt=N.getViewport(Y);a.set(o.x*Lt.x,o.y*Lt.y,o.x*Lt.z,o.y*Lt.w),H.viewport(a),N.updateMatrices(k,Y),i=N.getFrustum(),x(A,C,N.camera,k,this.type)}N.isPointLightShadow!==!0&&this.type===ki&&b(N,C),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,S,L)};function b(T,A){const C=t.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new qs(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,C,h,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,C,d,v,null)}function _(T,A,C,E){let S=null;const L=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)S=L;else if(S=C.isPointLight===!0?l:r,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const H=S.uuid,$=A.uuid;let F=c[H];F===void 0&&(F={},c[H]=F);let q=F[$];q===void 0&&(q=S.clone(),F[$]=q,A.addEventListener("dispose",P)),S=q}if(S.visible=A.visible,S.wireframe=A.wireframe,E===ki?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const H=n.properties.get(S);H.light=C}return S}function x(T,A,C,E,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===ki)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const $=t.update(T),F=T.material;if(Array.isArray(F)){const q=$.groups;for(let G=0,k=q.length;G<k;G++){const N=q[G],dt=F[N.materialIndex];if(dt&&dt.visible){const K=_(T,dt,E,S);T.onBeforeShadow(n,T,A,C,$,K,N),n.renderBufferDirect(C,null,$,K,T,N),T.onAfterShadow(n,T,A,C,$,K,N)}}}else if(F.visible){const q=_(T,F,E,S);T.onBeforeShadow(n,T,A,C,$,q,null),n.renderBufferDirect(C,null,$,q,T,null),T.onAfterShadow(n,T,A,C,$,q,null)}}const H=T.children;for(let $=0,F=H.length;$<F;$++)x(H[$],A,C,E,S)}function P(T){T.target.removeEventListener("dispose",P);for(const C in c){const E=c[C],S=T.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const h2={[Hf]:Vf,[Gf]:jf,[Wf]:qf,[Ko]:Xf,[Vf]:Hf,[jf]:Gf,[qf]:Wf,[Xf]:Ko};function d2(n,t){function e(){let V=!1;const Dt=new ke;let lt=null;const gt=new ke(0,0,0,0);return{setMask:function(Nt){lt!==Nt&&!V&&(n.colorMask(Nt,Nt,Nt,Nt),lt=Nt)},setLocked:function(Nt){V=Nt},setClear:function(Nt,It,Jt,Ce,Ke){Ke===!0&&(Nt*=Ce,It*=Ce,Jt*=Ce),Dt.set(Nt,It,Jt,Ce),gt.equals(Dt)===!1&&(n.clearColor(Nt,It,Jt,Ce),gt.copy(Dt))},reset:function(){V=!1,lt=null,gt.set(-1,0,0,0)}}}function i(){let V=!1,Dt=!1,lt=null,gt=null,Nt=null;return{setReversed:function(It){if(Dt!==It){const Jt=t.get("EXT_clip_control");Dt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);const Ce=Nt;Nt=null,this.setClear(Ce)}Dt=It},getReversed:function(){return Dt},setTest:function(It){It?bt(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(It){lt!==It&&!V&&(n.depthMask(It),lt=It)},setFunc:function(It){if(Dt&&(It=h2[It]),gt!==It){switch(It){case Hf:n.depthFunc(n.NEVER);break;case Vf:n.depthFunc(n.ALWAYS);break;case Gf:n.depthFunc(n.LESS);break;case Ko:n.depthFunc(n.LEQUAL);break;case Wf:n.depthFunc(n.EQUAL);break;case Xf:n.depthFunc(n.GEQUAL);break;case jf:n.depthFunc(n.GREATER);break;case qf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=It}},setLocked:function(It){V=It},setClear:function(It){Nt!==It&&(Dt&&(It=1-It),n.clearDepth(It),Nt=It)},reset:function(){V=!1,lt=null,gt=null,Nt=null,Dt=!1}}}function s(){let V=!1,Dt=null,lt=null,gt=null,Nt=null,It=null,Jt=null,Ce=null,Ke=null;return{setTest:function(de){V||(de?bt(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(de){Dt!==de&&!V&&(n.stencilMask(de),Dt=de)},setFunc:function(de,Be,Jn){(lt!==de||gt!==Be||Nt!==Jn)&&(n.stencilFunc(de,Be,Jn),lt=de,gt=Be,Nt=Jn)},setOp:function(de,Be,Jn){(It!==de||Jt!==Be||Ce!==Jn)&&(n.stencilOp(de,Be,Jn),It=de,Jt=Be,Ce=Jn)},setLocked:function(de){V=de},setClear:function(de){Ke!==de&&(n.clearStencil(de),Ke=de)},reset:function(){V=!1,Dt=null,lt=null,gt=null,Nt=null,It=null,Jt=null,Ce=null,Ke=null}}}const o=new e,a=new i,r=new s,l=new WeakMap,c=new WeakMap;let f={},u={},h=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,_=null,x=null,P=null,T=null,A=new Ft(0,0,0),C=0,E=!1,S=null,L=null,H=null,$=null,F=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,k=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(N)[1]),G=k>=1):N.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),G=k>=2);let dt=null,K={};const Y=n.getParameter(n.SCISSOR_BOX),Lt=n.getParameter(n.VIEWPORT),$t=new ke().fromArray(Y),nt=new ke().fromArray(Lt);function pt(V,Dt,lt,gt){const Nt=new Uint8Array(4),It=n.createTexture();n.bindTexture(V,It),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<lt;Jt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(Dt,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,Nt):n.texImage2D(Dt+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Nt);return It}const Tt={};Tt[n.TEXTURE_2D]=pt(n.TEXTURE_2D,n.TEXTURE_2D,1),Tt[n.TEXTURE_CUBE_MAP]=pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[n.TEXTURE_2D_ARRAY]=pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Tt[n.TEXTURE_3D]=pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),bt(n.DEPTH_TEST),a.setFunc(Ko),xt(!1),ot(cd),bt(n.CULL_FACE),B(us);function bt(V){f[V]!==!0&&(n.enable(V),f[V]=!0)}function St(V){f[V]!==!1&&(n.disable(V),f[V]=!1)}function Wt(V,Dt){return u[V]!==Dt?(n.bindFramebuffer(V,Dt),u[V]=Dt,V===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Dt),V===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Dt),!0):!1}function zt(V,Dt){let lt=d,gt=!1;if(V){lt=h.get(Dt),lt===void 0&&(lt=[],h.set(Dt,lt));const Nt=V.textures;if(lt.length!==Nt.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let It=0,Jt=Nt.length;It<Jt;It++)lt[It]=n.COLOR_ATTACHMENT0+It;lt.length=Nt.length,gt=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,gt=!0);gt&&n.drawBuffers(lt)}function re(V){return g!==V?(n.useProgram(V),g=V,!0):!1}const qt={[Us]:n.FUNC_ADD,[Pv]:n.FUNC_SUBTRACT,[Lv]:n.FUNC_REVERSE_SUBTRACT};qt[Dv]=n.MIN,qt[Iv]=n.MAX;const le={[Uv]:n.ZERO,[kv]:n.ONE,[Nv]:n.SRC_COLOR,[$f]:n.SRC_ALPHA,[Hv]:n.SRC_ALPHA_SATURATE,[$v]:n.DST_COLOR,[Ov]:n.DST_ALPHA,[zv]:n.ONE_MINUS_SRC_COLOR,[Bf]:n.ONE_MINUS_SRC_ALPHA,[Bv]:n.ONE_MINUS_DST_COLOR,[Fv]:n.ONE_MINUS_DST_ALPHA,[Vv]:n.CONSTANT_COLOR,[Gv]:n.ONE_MINUS_CONSTANT_COLOR,[Wv]:n.CONSTANT_ALPHA,[Xv]:n.ONE_MINUS_CONSTANT_ALPHA};function B(V,Dt,lt,gt,Nt,It,Jt,Ce,Ke,de){if(V===us){v===!0&&(St(n.BLEND),v=!1);return}if(v===!1&&(bt(n.BLEND),v=!0),V!==Rv){if(V!==m||de!==E){if((p!==Us||x!==Us)&&(n.blendEquation(n.FUNC_ADD),p=Us,x=Us),de)switch(V){case Vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dn:n.blendFunc(n.ONE,n.ONE);break;case fd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ud:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case fd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ud:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,_=null,P=null,T=null,A.set(0,0,0),C=0,m=V,E=de}return}Nt=Nt||Dt,It=It||lt,Jt=Jt||gt,(Dt!==p||Nt!==x)&&(n.blendEquationSeparate(qt[Dt],qt[Nt]),p=Dt,x=Nt),(lt!==b||gt!==_||It!==P||Jt!==T)&&(n.blendFuncSeparate(le[lt],le[gt],le[It],le[Jt]),b=lt,_=gt,P=It,T=Jt),(Ce.equals(A)===!1||Ke!==C)&&(n.blendColor(Ce.r,Ce.g,Ce.b,Ke),A.copy(Ce),C=Ke),m=V,E=!1}function Q(V,Dt){V.side===$n?St(n.CULL_FACE):bt(n.CULL_FACE);let lt=V.side===gn;Dt&&(lt=!lt),xt(lt),V.blending===Vs&&V.transparent===!1?B(us):B(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),o.setMask(V.colorWrite);const gt=V.stencilWrite;r.setTest(gt),gt&&(r.setMask(V.stencilWriteMask),r.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),r.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ot(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?bt(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(V){S!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),S=V)}function ot(V){V!==Av?(bt(n.CULL_FACE),V!==L&&(V===cd?n.cullFace(n.BACK):V===Cv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),L=V}function Mt(V){V!==H&&(G&&n.lineWidth(V),H=V)}function Ot(V,Dt,lt){V?(bt(n.POLYGON_OFFSET_FILL),($!==Dt||F!==lt)&&(n.polygonOffset(Dt,lt),$=Dt,F=lt)):St(n.POLYGON_OFFSET_FILL)}function I(V){V?bt(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function M(V){V===void 0&&(V=n.TEXTURE0+q-1),dt!==V&&(n.activeTexture(V),dt=V)}function y(V,Dt,lt){lt===void 0&&(dt===null?lt=n.TEXTURE0+q-1:lt=dt);let gt=K[lt];gt===void 0&&(gt={type:void 0,texture:void 0},K[lt]=gt),(gt.type!==V||gt.texture!==Dt)&&(dt!==lt&&(n.activeTexture(lt),dt=lt),n.bindTexture(V,Dt||Tt[V]),gt.type=V,gt.texture=Dt)}function U(){const V=K[dt];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ut(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function kt(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function At(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Qt(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ht(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function wt(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ht(V){$t.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),$t.copy(V))}function Rt(V){nt.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),nt.copy(V))}function Xt(V,Dt){let lt=c.get(Dt);lt===void 0&&(lt=new WeakMap,c.set(Dt,lt));let gt=lt.get(V);gt===void 0&&(gt=n.getUniformBlockIndex(Dt,V.name),lt.set(V,gt))}function Yt(V,Dt){const gt=c.get(Dt).get(V);l.get(Dt)!==gt&&(n.uniformBlockBinding(Dt,gt,V.__bindingPointIndex),l.set(Dt,gt))}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},dt=null,K={},u={},h=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,_=null,x=null,P=null,T=null,A=new Ft(0,0,0),C=0,E=!1,S=null,L=null,H=null,$=null,F=null,$t.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:bt,disable:St,bindFramebuffer:Wt,drawBuffers:zt,useProgram:re,setBlending:B,setMaterial:Q,setFlipSided:xt,setCullFace:ot,setLineWidth:Mt,setPolygonOffset:Ot,setScissorTest:I,activeTexture:M,bindTexture:y,unbindTexture:U,compressedTexImage2D:J,compressedTexImage3D:ut,texImage2D:wt,texImage3D:Ct,updateUBOMapping:Xt,uniformBlockBinding:Yt,texStorage2D:Qt,texStorage3D:ht,texSubImage2D:st,texSubImage3D:kt,compressedTexSubImage2D:At,compressedTexSubImage3D:_t,scissor:Ht,viewport:Rt,reset:xe}}function sp(n,t,e,i){const s=p2(i);switch(e){case nm:return n*t;case sm:return n*t;case om:return n*t*2;case ih:return n*t/s.components*s.byteLength;case sh:return n*t/s.components*s.byteLength;case am:return n*t*2/s.components*s.byteLength;case oh:return n*t*2/s.components*s.byteLength;case im:return n*t*3/s.components*s.byteLength;case li:return n*t*4/s.components*s.byteLength;case ah:return n*t*4/s.components*s.byteLength;case _l:case yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bl:case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qf:case eu:return Math.max(n,16)*Math.max(t,8)/4;case Jf:case tu:return Math.max(n,8)*Math.max(t,8)/2;case nu:case iu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case su:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ou:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case au:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ru:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case lu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case cu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case fu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case uu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case du:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case pu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case mu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case gu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case vu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Sl:case _u:case yu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case rm:case bu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Mu:case Su:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function p2(n){switch(n){case Wi:case Q0:return{byteLength:1,components:1};case Ka:case tm:case dr:return{byteLength:2,components:1};case eh:case nh:return{byteLength:2,components:4};case js:case th:case bi:return{byteLength:4,components:1};case em:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function m2(n,t,e,i,s,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,f=new WeakMap;let u;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,y){return d?new OffscreenCanvas(M,y):kl("canvas")}function v(M,y,U){let J=1;const ut=I(M);if((ut.width>U||ut.height>U)&&(J=U/Math.max(ut.width,ut.height)),J<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const st=Math.floor(J*ut.width),kt=Math.floor(J*ut.height);u===void 0&&(u=g(st,kt));const At=y?g(st,kt):u;return At.width=st,At.height=kt,At.getContext("2d").drawImage(M,0,0,st,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+st+"x"+kt+")."),At}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),M;return M}function m(M){return M.generateMipmaps}function p(M){n.generateMipmap(M)}function b(M){return M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?n.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(M,y,U,J,ut=!1){if(M!==null){if(n[M]!==void 0)return n[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let st=y;if(y===n.RED&&(U===n.FLOAT&&(st=n.R32F),U===n.HALF_FLOAT&&(st=n.R16F),U===n.UNSIGNED_BYTE&&(st=n.R8)),y===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(st=n.R8UI),U===n.UNSIGNED_SHORT&&(st=n.R16UI),U===n.UNSIGNED_INT&&(st=n.R32UI),U===n.BYTE&&(st=n.R8I),U===n.SHORT&&(st=n.R16I),U===n.INT&&(st=n.R32I)),y===n.RG&&(U===n.FLOAT&&(st=n.RG32F),U===n.HALF_FLOAT&&(st=n.RG16F),U===n.UNSIGNED_BYTE&&(st=n.RG8)),y===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(st=n.RG8UI),U===n.UNSIGNED_SHORT&&(st=n.RG16UI),U===n.UNSIGNED_INT&&(st=n.RG32UI),U===n.BYTE&&(st=n.RG8I),U===n.SHORT&&(st=n.RG16I),U===n.INT&&(st=n.RG32I)),y===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(st=n.RGB8UI),U===n.UNSIGNED_SHORT&&(st=n.RGB16UI),U===n.UNSIGNED_INT&&(st=n.RGB32UI),U===n.BYTE&&(st=n.RGB8I),U===n.SHORT&&(st=n.RGB16I),U===n.INT&&(st=n.RGB32I)),y===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),U===n.UNSIGNED_INT&&(st=n.RGBA32UI),U===n.BYTE&&(st=n.RGBA8I),U===n.SHORT&&(st=n.RGBA16I),U===n.INT&&(st=n.RGBA32I)),y===n.RGB&&U===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),y===n.RGBA){const kt=ut?ic:ge.getTransfer(J);U===n.FLOAT&&(st=n.RGBA32F),U===n.HALF_FLOAT&&(st=n.RGBA16F),U===n.UNSIGNED_BYTE&&(st=kt===be?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(M,y){let U;return M?y===null||y===js||y===ta?U=n.DEPTH24_STENCIL8:y===bi?U=n.DEPTH32F_STENCIL8:y===Ka&&(U=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===js||y===ta?U=n.DEPTH_COMPONENT24:y===bi?U=n.DEPTH_COMPONENT32F:y===Ka&&(U=n.DEPTH_COMPONENT16),U}function P(M,y){return m(M)===!0||M.isFramebufferTexture&&M.minFilter!==In&&M.minFilter!==yi?Math.log2(Math.max(y.width,y.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?y.mipmaps.length:1}function T(M){const y=M.target;y.removeEventListener("dispose",T),C(y),y.isVideoTexture&&f.delete(y)}function A(M){const y=M.target;y.removeEventListener("dispose",A),S(y)}function C(M){const y=i.get(M);if(y.__webglInit===void 0)return;const U=M.source,J=h.get(U);if(J){const ut=J[y.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&E(M),Object.keys(J).length===0&&h.delete(U)}i.remove(M)}function E(M){const y=i.get(M);n.deleteTexture(y.__webglTexture);const U=M.source,J=h.get(U);delete J[y.__cacheKey],a.memory.textures--}function S(M){const y=i.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),i.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let ut=0;ut<y.__webglFramebuffer[J].length;ut++)n.deleteFramebuffer(y.__webglFramebuffer[J][ut]);else n.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)n.deleteFramebuffer(y.__webglFramebuffer[J]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const U=M.textures;for(let J=0,ut=U.length;J<ut;J++){const st=i.get(U[J]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),a.memory.textures--),i.remove(U[J])}i.remove(M)}let L=0;function H(){L=0}function $(){const M=L;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),L+=1,M}function F(M){const y=[];return y.push(M.wrapS),y.push(M.wrapT),y.push(M.wrapR||0),y.push(M.magFilter),y.push(M.minFilter),y.push(M.anisotropy),y.push(M.internalFormat),y.push(M.format),y.push(M.type),y.push(M.generateMipmaps),y.push(M.premultiplyAlpha),y.push(M.flipY),y.push(M.unpackAlignment),y.push(M.colorSpace),y.join()}function q(M,y){const U=i.get(M);if(M.isVideoTexture&&Mt(M),M.isRenderTargetTexture===!1&&M.version>0&&U.__version!==M.version){const J=M.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(U,M,y);return}}e.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+y)}function G(M,y){const U=i.get(M);if(M.version>0&&U.__version!==M.version){nt(U,M,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+y)}function k(M,y){const U=i.get(M);if(M.version>0&&U.__version!==M.version){nt(U,M,y);return}e.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+y)}function N(M,y){const U=i.get(M);if(M.version>0&&U.__version!==M.version){pt(U,M,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+y)}const dt={[Za]:n.REPEAT,[Ns]:n.CLAMP_TO_EDGE,[Kf]:n.MIRRORED_REPEAT},K={[In]:n.NEAREST,[nx]:n.NEAREST_MIPMAP_NEAREST,[Cr]:n.NEAREST_MIPMAP_LINEAR,[yi]:n.LINEAR,[Cc]:n.LINEAR_MIPMAP_NEAREST,[zs]:n.LINEAR_MIPMAP_LINEAR},Y={[ax]:n.NEVER,[hx]:n.ALWAYS,[rx]:n.LESS,[lm]:n.LEQUAL,[lx]:n.EQUAL,[ux]:n.GEQUAL,[cx]:n.GREATER,[fx]:n.NOTEQUAL};function Lt(M,y){if(y.type===bi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===yi||y.magFilter===Cc||y.magFilter===Cr||y.magFilter===zs||y.minFilter===yi||y.minFilter===Cc||y.minFilter===Cr||y.minFilter===zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(M,n.TEXTURE_WRAP_S,dt[y.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,dt[y.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,dt[y.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,K[y.magFilter]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,K[y.minFilter]),y.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,Y[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===In||y.minFilter!==Cr&&y.minFilter!==zs||y.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const U=t.get("EXT_texture_filter_anisotropic");n.texParameterf(M,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function $t(M,y){let U=!1;M.__webglInit===void 0&&(M.__webglInit=!0,y.addEventListener("dispose",T));const J=y.source;let ut=h.get(J);ut===void 0&&(ut={},h.set(J,ut));const st=F(y);if(st!==M.__cacheKey){ut[st]===void 0&&(ut[st]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,U=!0),ut[st].usedTimes++;const kt=ut[M.__cacheKey];kt!==void 0&&(ut[M.__cacheKey].usedTimes--,kt.usedTimes===0&&E(y)),M.__cacheKey=st,M.__webglTexture=ut[st].texture}return U}function nt(M,y,U){let J=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=n.TEXTURE_3D);const ut=$t(M,y),st=y.source;e.bindTexture(J,M.__webglTexture,n.TEXTURE0+U);const kt=i.get(st);if(st.version!==kt.__version||ut===!0){e.activeTexture(n.TEXTURE0+U);const At=ge.getPrimaries(ge.workingColorSpace),_t=y.colorSpace===rs?null:ge.getPrimaries(y.colorSpace),Qt=y.colorSpace===rs||At===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ht=v(y.image,!1,s.maxTextureSize);ht=Ot(y,ht);const wt=o.convert(y.format,y.colorSpace),Ct=o.convert(y.type);let Ht=_(y.internalFormat,wt,Ct,y.colorSpace,y.isVideoTexture);Lt(J,y);let Rt;const Xt=y.mipmaps,Yt=y.isVideoTexture!==!0,xe=kt.__version===void 0||ut===!0,V=st.dataReady,Dt=P(y,ht);if(y.isDepthTexture)Ht=x(y.format===ea,y.type),xe&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,Ht,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,Ht,ht.width,ht.height,0,wt,Ct,null));else if(y.isDataTexture)if(Xt.length>0){Yt&&xe&&e.texStorage2D(n.TEXTURE_2D,Dt,Ht,Xt[0].width,Xt[0].height);for(let lt=0,gt=Xt.length;lt<gt;lt++)Rt=Xt[lt],Yt?V&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Rt.width,Rt.height,wt,Ct,Rt.data):e.texImage2D(n.TEXTURE_2D,lt,Ht,Rt.width,Rt.height,0,wt,Ct,Rt.data);y.generateMipmaps=!1}else Yt?(xe&&e.texStorage2D(n.TEXTURE_2D,Dt,Ht,ht.width,ht.height),V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht.width,ht.height,wt,Ct,ht.data)):e.texImage2D(n.TEXTURE_2D,0,Ht,ht.width,ht.height,0,wt,Ct,ht.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Yt&&xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Ht,Xt[0].width,Xt[0].height,ht.depth);for(let lt=0,gt=Xt.length;lt<gt;lt++)if(Rt=Xt[lt],y.format!==li)if(wt!==null)if(Yt){if(V)if(y.layerUpdates.size>0){const Nt=sp(Rt.width,Rt.height,y.format,y.type);for(const It of y.layerUpdates){const Jt=Rt.data.subarray(It*Nt/Rt.data.BYTES_PER_ELEMENT,(It+1)*Nt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,It,Rt.width,Rt.height,1,wt,Jt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,Rt.width,Rt.height,ht.depth,wt,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,Ht,Rt.width,Rt.height,ht.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?V&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,Rt.width,Rt.height,ht.depth,wt,Ct,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,Ht,Rt.width,Rt.height,ht.depth,0,wt,Ct,Rt.data)}else{Yt&&xe&&e.texStorage2D(n.TEXTURE_2D,Dt,Ht,Xt[0].width,Xt[0].height);for(let lt=0,gt=Xt.length;lt<gt;lt++)Rt=Xt[lt],y.format!==li?wt!==null?Yt?V&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,Rt.width,Rt.height,wt,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,Ht,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?V&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Rt.width,Rt.height,wt,Ct,Rt.data):e.texImage2D(n.TEXTURE_2D,lt,Ht,Rt.width,Rt.height,0,wt,Ct,Rt.data)}else if(y.isDataArrayTexture)if(Yt){if(xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Ht,ht.width,ht.height,ht.depth),V)if(y.layerUpdates.size>0){const lt=sp(ht.width,ht.height,y.format,y.type);for(const gt of y.layerUpdates){const Nt=ht.data.subarray(gt*lt/ht.data.BYTES_PER_ELEMENT,(gt+1)*lt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,gt,ht.width,ht.height,1,wt,Ct,Nt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,wt,Ct,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,ht.width,ht.height,ht.depth,0,wt,Ct,ht.data);else if(y.isData3DTexture)Yt?(xe&&e.texStorage3D(n.TEXTURE_3D,Dt,Ht,ht.width,ht.height,ht.depth),V&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,wt,Ct,ht.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,ht.width,ht.height,ht.depth,0,wt,Ct,ht.data);else if(y.isFramebufferTexture){if(xe)if(Yt)e.texStorage2D(n.TEXTURE_2D,Dt,Ht,ht.width,ht.height);else{let lt=ht.width,gt=ht.height;for(let Nt=0;Nt<Dt;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,Ht,lt,gt,0,wt,Ct,null),lt>>=1,gt>>=1}}else if(Xt.length>0){if(Yt&&xe){const lt=I(Xt[0]);e.texStorage2D(n.TEXTURE_2D,Dt,Ht,lt.width,lt.height)}for(let lt=0,gt=Xt.length;lt<gt;lt++)Rt=Xt[lt],Yt?V&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,wt,Ct,Rt):e.texImage2D(n.TEXTURE_2D,lt,Ht,wt,Ct,Rt);y.generateMipmaps=!1}else if(Yt){if(xe){const lt=I(ht);e.texStorage2D(n.TEXTURE_2D,Dt,Ht,lt.width,lt.height)}V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,Ct,ht)}else e.texImage2D(n.TEXTURE_2D,0,Ht,wt,Ct,ht);m(y)&&p(J),kt.__version=st.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function pt(M,y,U){if(y.image.length!==6)return;const J=$t(M,y),ut=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+U);const st=i.get(ut);if(ut.version!==st.__version||J===!0){e.activeTexture(n.TEXTURE0+U);const kt=ge.getPrimaries(ge.workingColorSpace),At=y.colorSpace===rs?null:ge.getPrimaries(y.colorSpace),_t=y.colorSpace===rs||kt===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Qt=y.isCompressedTexture||y.image[0].isCompressedTexture,ht=y.image[0]&&y.image[0].isDataTexture,wt=[];for(let gt=0;gt<6;gt++)!Qt&&!ht?wt[gt]=v(y.image[gt],!0,s.maxCubemapSize):wt[gt]=ht?y.image[gt].image:y.image[gt],wt[gt]=Ot(y,wt[gt]);const Ct=wt[0],Ht=o.convert(y.format,y.colorSpace),Rt=o.convert(y.type),Xt=_(y.internalFormat,Ht,Rt,y.colorSpace),Yt=y.isVideoTexture!==!0,xe=st.__version===void 0||J===!0,V=ut.dataReady;let Dt=P(y,Ct);Lt(n.TEXTURE_CUBE_MAP,y);let lt;if(Qt){Yt&&xe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,Xt,Ct.width,Ct.height);for(let gt=0;gt<6;gt++){lt=wt[gt].mipmaps;for(let Nt=0;Nt<lt.length;Nt++){const It=lt[Nt];y.format!==li?Ht!==null?Yt?V&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt,0,0,It.width,It.height,Ht,It.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt,Xt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt,0,0,It.width,It.height,Ht,Rt,It.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt,Xt,It.width,It.height,0,Ht,Rt,It.data)}}}else{if(lt=y.mipmaps,Yt&&xe){lt.length>0&&Dt++;const gt=I(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,Xt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(ht){Yt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,wt[gt].width,wt[gt].height,Ht,Rt,wt[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Xt,wt[gt].width,wt[gt].height,0,Ht,Rt,wt[gt].data);for(let Nt=0;Nt<lt.length;Nt++){const Jt=lt[Nt].image[gt].image;Yt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt+1,0,0,Jt.width,Jt.height,Ht,Rt,Jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt+1,Xt,Jt.width,Jt.height,0,Ht,Rt,Jt.data)}}else{Yt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Ht,Rt,wt[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Xt,Ht,Rt,wt[gt]);for(let Nt=0;Nt<lt.length;Nt++){const It=lt[Nt];Yt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt+1,0,0,Ht,Rt,It.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt+1,Xt,Ht,Rt,It.image[gt])}}}m(y)&&p(n.TEXTURE_CUBE_MAP),st.__version=ut.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function Tt(M,y,U,J,ut,st){const kt=o.convert(U.format,U.colorSpace),At=o.convert(U.type),_t=_(U.internalFormat,kt,At,U.colorSpace),Qt=i.get(y),ht=i.get(U);if(ht.__renderTarget=y,!Qt.__hasExternalTextures){const wt=Math.max(1,y.width>>st),Ct=Math.max(1,y.height>>st);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,st,_t,wt,Ct,y.depth,0,kt,At,null):e.texImage2D(ut,st,_t,wt,Ct,0,kt,At,null)}e.bindFramebuffer(n.FRAMEBUFFER,M),ot(y)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ut,ht.__webglTexture,0,xt(y)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ut,ht.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(M,y,U){if(n.bindRenderbuffer(n.RENDERBUFFER,M),y.depthBuffer){const J=y.depthTexture,ut=J&&J.isDepthTexture?J.type:null,st=x(y.stencilBuffer,ut),kt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=xt(y);ot(y)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,st,y.width,y.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,st,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,st,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,M)}else{const J=y.textures;for(let ut=0;ut<J.length;ut++){const st=J[ut],kt=o.convert(st.format,st.colorSpace),At=o.convert(st.type),_t=_(st.internalFormat,kt,At,st.colorSpace),Qt=xt(y);U&&ot(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,_t,y.width,y.height):ot(y)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt,_t,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,_t,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(M,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,M),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(y.depthTexture);J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);const ut=J.__webglTexture,st=xt(y);if(y.depthTexture.format===Go)ot(y)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(y.depthTexture.format===ea)ot(y)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Wt(M){const y=i.get(M),U=M.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==M.depthTexture){const J=M.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){const ut=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",ut)};J.addEventListener("dispose",ut),y.__depthDisposeCallback=ut}y.__boundDepthTexture=J}if(M.depthTexture&&!y.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");St(y.__webglFramebuffer,M)}else if(U){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=n.createRenderbuffer(),bt(y.__webglDepthbuffer[J],M,!1);else{const ut=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,st)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),bt(y.__webglDepthbuffer,M,!1);else{const J=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(M,y,U){const J=i.get(M);y!==void 0&&Tt(J.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&Wt(M)}function re(M){const y=M.texture,U=i.get(M),J=i.get(y);M.addEventListener("dispose",A);const ut=M.textures,st=M.isWebGLCubeRenderTarget===!0,kt=ut.length>1;if(kt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=y.version,a.memory.textures++),st){U.__webglFramebuffer=[];for(let At=0;At<6;At++)if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer[At]=[];for(let _t=0;_t<y.mipmaps.length;_t++)U.__webglFramebuffer[At][_t]=n.createFramebuffer()}else U.__webglFramebuffer[At]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer=[];for(let At=0;At<y.mipmaps.length;At++)U.__webglFramebuffer[At]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(kt)for(let At=0,_t=ut.length;At<_t;At++){const Qt=i.get(ut[At]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=n.createTexture(),a.memory.textures++)}if(M.samples>0&&ot(M)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let At=0;At<ut.length;At++){const _t=ut[At];U.__webglColorRenderbuffer[At]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[At]);const Qt=o.convert(_t.format,_t.colorSpace),ht=o.convert(_t.type),wt=_(_t.internalFormat,Qt,ht,_t.colorSpace,M.isXRRenderTarget===!0),Ct=xt(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,wt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,U.__webglColorRenderbuffer[At])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),bt(U.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,y);for(let At=0;At<6;At++)if(y.mipmaps&&y.mipmaps.length>0)for(let _t=0;_t<y.mipmaps.length;_t++)Tt(U.__webglFramebuffer[At][_t],M,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+At,_t);else Tt(U.__webglFramebuffer[At],M,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);m(y)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let At=0,_t=ut.length;At<_t;At++){const Qt=ut[At],ht=i.get(Qt);e.bindTexture(n.TEXTURE_2D,ht.__webglTexture),Lt(n.TEXTURE_2D,Qt),Tt(U.__webglFramebuffer,M,Qt,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,0),m(Qt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let At=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(At=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,J.__webglTexture),Lt(At,y),y.mipmaps&&y.mipmaps.length>0)for(let _t=0;_t<y.mipmaps.length;_t++)Tt(U.__webglFramebuffer[_t],M,y,n.COLOR_ATTACHMENT0,At,_t);else Tt(U.__webglFramebuffer,M,y,n.COLOR_ATTACHMENT0,At,0);m(y)&&p(At),e.unbindTexture()}M.depthBuffer&&Wt(M)}function qt(M){const y=M.textures;for(let U=0,J=y.length;U<J;U++){const ut=y[U];if(m(ut)){const st=b(M),kt=i.get(ut).__webglTexture;e.bindTexture(st,kt),p(st),e.unbindTexture()}}}const le=[],B=[];function Q(M){if(M.samples>0){if(ot(M)===!1){const y=M.textures,U=M.width,J=M.height;let ut=n.COLOR_BUFFER_BIT;const st=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(M),At=y.length>1;if(At)for(let _t=0;_t<y.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let _t=0;_t<y.length;_t++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),At){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[_t]);const Qt=i.get(y[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qt,0)}n.blitFramebuffer(0,0,U,J,0,0,U,J,ut,n.NEAREST),l===!0&&(le.length=0,B.length=0,le.push(n.COLOR_ATTACHMENT0+_t),M.depthBuffer&&M.resolveDepthBuffer===!1&&(le.push(st),B.push(st),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,B)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),At)for(let _t=0;_t<y.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,kt.__webglColorRenderbuffer[_t]);const Qt=i.get(y[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,Qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){const y=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function xt(M){return Math.min(s.maxSamples,M.samples)}function ot(M){const y=i.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Mt(M){const y=a.render.frame;f.get(M)!==y&&(f.set(M,y),M.update())}function Ot(M,y){const U=M.colorSpace,J=M.format,ut=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||U!==ha&&U!==rs&&(ge.getTransfer(U)===be?(J!==li||ut!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),y}function I(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=H,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=k,this.setTextureCube=N,this.rebindTextures=zt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=ot}function g2(n,t){function e(i,s=rs){let o;const a=ge.getTransfer(s);if(i===Wi)return n.UNSIGNED_BYTE;if(i===eh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===em)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Q0)return n.BYTE;if(i===tm)return n.SHORT;if(i===Ka)return n.UNSIGNED_SHORT;if(i===th)return n.INT;if(i===js)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===dr)return n.HALF_FLOAT;if(i===nm)return n.ALPHA;if(i===im)return n.RGB;if(i===li)return n.RGBA;if(i===sm)return n.LUMINANCE;if(i===om)return n.LUMINANCE_ALPHA;if(i===Go)return n.DEPTH_COMPONENT;if(i===ea)return n.DEPTH_STENCIL;if(i===ih)return n.RED;if(i===sh)return n.RED_INTEGER;if(i===am)return n.RG;if(i===oh)return n.RG_INTEGER;if(i===ah)return n.RGBA_INTEGER;if(i===_l||i===yl||i===bl||i===Ml)if(a===be)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===_l)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ml)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===_l)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ml)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jf||i===Qf||i===tu||i===eu)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Jf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nu||i===iu||i===su)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===nu||i===iu)return a===be?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===su)return a===be?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ou||i===au||i===ru||i===lu||i===cu||i===fu||i===uu||i===hu||i===du||i===pu||i===mu||i===gu||i===vu||i===xu)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===ou)return a===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===au)return a===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ru)return a===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lu)return a===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cu)return a===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fu)return a===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uu)return a===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hu)return a===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===du)return a===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pu)return a===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mu)return a===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gu)return a===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vu)return a===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xu)return a===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sl||i===_u||i===yu)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Sl)return a===be?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_u)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rm||i===bu||i===Mu||i===Su)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Sl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===bu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Su)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ta?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class v2 extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ge extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const x2={type:"move"};class nf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(x2)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ge;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const _2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y2=`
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

}`;class b2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new fn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Oe({vertexShader:_2,fragmentShader:y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new ro(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class M2 extends so{constructor(t,e){super();const i=this;let s=null,o=1,a=null,r="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,g=null;const v=new b2,m=e.getContextAttributes();let p=null,b=null;const _=[],x=[],P=new Et;let T=null;const A=new Rn;A.viewport=new ke;const C=new Rn;C.viewport=new ke;const E=[A,C],S=new v2;let L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let pt=_[nt];return pt===void 0&&(pt=new nf,_[nt]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(nt){let pt=_[nt];return pt===void 0&&(pt=new nf,_[nt]=pt),pt.getGripSpace()},this.getHand=function(nt){let pt=_[nt];return pt===void 0&&(pt=new nf,_[nt]=pt),pt.getHandSpace()};function $(nt){const pt=x.indexOf(nt.inputSource);if(pt===-1)return;const Tt=_[pt];Tt!==void 0&&(Tt.update(nt.inputSource,nt.frame,c||a),Tt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function F(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",q);for(let nt=0;nt<_.length;nt++){const pt=x[nt];pt!==null&&(x[nt]=null,_[nt].disconnect(pt))}L=null,H=null,v.reset(),t.setRenderTarget(p),d=null,h=null,u=null,s=null,b=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){o=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){r=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",F),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const pt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new qs(d.framebufferWidth,d.framebufferHeight,{format:li,type:Wi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let pt=null,Tt=null,bt=null;m.depth&&(bt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=m.stencil?ea:Go,Tt=m.stencil?ta:js);const St={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:o};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(St),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new qs(h.textureWidth,h.textureHeight,{format:li,type:Wi,depthTexture:new ym(h.textureWidth,h.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(r),$t.setContext(s),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(nt){for(let pt=0;pt<nt.removed.length;pt++){const Tt=nt.removed[pt],bt=x.indexOf(Tt);bt>=0&&(x[bt]=null,_[bt].disconnect(Tt))}for(let pt=0;pt<nt.added.length;pt++){const Tt=nt.added[pt];let bt=x.indexOf(Tt);if(bt===-1){for(let Wt=0;Wt<_.length;Wt++)if(Wt>=x.length){x.push(Tt),bt=Wt;break}else if(x[Wt]===null){x[Wt]=Tt,bt=Wt;break}if(bt===-1)break}const St=_[bt];St&&St.connect(Tt)}}const G=new D,k=new D;function N(nt,pt,Tt){G.setFromMatrixPosition(pt.matrixWorld),k.setFromMatrixPosition(Tt.matrixWorld);const bt=G.distanceTo(k),St=pt.projectionMatrix.elements,Wt=Tt.projectionMatrix.elements,zt=St[14]/(St[10]-1),re=St[14]/(St[10]+1),qt=(St[9]+1)/St[5],le=(St[9]-1)/St[5],B=(St[8]-1)/St[0],Q=(Wt[8]+1)/Wt[0],xt=zt*B,ot=zt*Q,Mt=bt/(-B+Q),Ot=Mt*-B;if(pt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Ot),nt.translateZ(Mt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),St[10]===-1)nt.projectionMatrix.copy(pt.projectionMatrix),nt.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{const I=zt+Mt,M=re+Mt,y=xt-Ot,U=ot+(bt-Ot),J=qt*re/M*I,ut=le*re/M*I;nt.projectionMatrix.makePerspective(y,U,J,ut,I,M),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function dt(nt,pt){pt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(pt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let pt=nt.near,Tt=nt.far;v.texture!==null&&(v.depthNear>0&&(pt=v.depthNear),v.depthFar>0&&(Tt=v.depthFar)),S.near=C.near=A.near=pt,S.far=C.far=A.far=Tt,(L!==S.near||H!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,H=S.far),A.layers.mask=nt.layers.mask|2,C.layers.mask=nt.layers.mask|4,S.layers.mask=A.layers.mask|C.layers.mask;const bt=nt.parent,St=S.cameras;dt(S,bt);for(let Wt=0;Wt<St.length;Wt++)dt(St[Wt],bt);St.length===2?N(S,A,C):S.projectionMatrix.copy(A.projectionMatrix),K(nt,S,bt)};function K(nt,pt,Tt){Tt===null?nt.matrix.copy(pt.matrixWorld):(nt.matrix.copy(Tt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(pt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(pt.projectionMatrix),nt.projectionMatrixInverse.copy(pt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Eu*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(nt){l=nt,h!==null&&(h.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let Y=null;function Lt(nt,pt){if(f=pt.getViewerPose(c||a),g=pt,f!==null){const Tt=f.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let bt=!1;Tt.length!==S.cameras.length&&(S.cameras.length=0,bt=!0);for(let Wt=0;Wt<Tt.length;Wt++){const zt=Tt[Wt];let re=null;if(d!==null)re=d.getViewport(zt);else{const le=u.getViewSubImage(h,zt);re=le.viewport,Wt===0&&(t.setRenderTargetTextures(b,le.colorTexture,h.ignoreDepthValues?void 0:le.depthStencilTexture),t.setRenderTarget(b))}let qt=E[Wt];qt===void 0&&(qt=new Rn,qt.layers.enable(Wt),qt.viewport=new ke,E[Wt]=qt),qt.matrix.fromArray(zt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(zt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(re.x,re.y,re.width,re.height),Wt===0&&(S.matrix.copy(qt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),bt===!0&&S.cameras.push(qt)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){const Wt=u.getDepthInformation(Tt[0]);Wt&&Wt.isValid&&Wt.texture&&v.init(t,Wt,s.renderState)}}for(let Tt=0;Tt<_.length;Tt++){const bt=x[Tt],St=_[Tt];bt!==null&&St!==void 0&&St.update(bt,pt,c||a)}Y&&Y(nt,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),g=null}const $t=new xm;$t.setAnimationLoop(Lt),this.setAnimationLoop=function(nt){Y=nt},this.dispose=function(){}}}const Ls=new kn,S2=new ne;function w2(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,mm(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),f(m,p)):p.isMeshStandardMaterial?(o(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),v(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,b,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),_=b.envMap,x=b.envMapRotation;_&&(m.envMap.value=_,Ls.copy(x),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),m.envMapRotation.value.setFromMatrix4(S2.makeRotationFromEuler(Ls)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function E2(n,t,e,i){let s={},o={},a=[];const r=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){const x=_.program;i.uniformBlockBinding(b,x)}function c(b,_){let x=s[b.id];x===void 0&&(g(b),x=f(b),s[b.id]=x,b.addEventListener("dispose",m));const P=_.program;i.updateUBOMapping(b,P);const T=t.render.frame;o[b.id]!==T&&(h(b),o[b.id]=T)}function f(b){const _=u();b.__bindingPointIndex=_;const x=n.createBuffer(),P=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,P,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,x),x}function u(){for(let b=0;b<r;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){const _=s[b.id],x=b.uniforms,P=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,A=x.length;T<A;T++){const C=Array.isArray(x[T])?x[T]:[x[T]];for(let E=0,S=C.length;E<S;E++){const L=C[E];if(d(L,T,E,P)===!0){const H=L.__offset,$=Array.isArray(L.value)?L.value:[L.value];let F=0;for(let q=0;q<$.length;q++){const G=$[q],k=v(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,H+F,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):(G.toArray(L.__data,F),F+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,_,x,P){const T=b.value,A=_+"_"+x;if(P[A]===void 0)return typeof T=="number"||typeof T=="boolean"?P[A]=T:P[A]=T.clone(),!0;{const C=P[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return P[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(b){const _=b.uniforms;let x=0;const P=16;for(let A=0,C=_.length;A<C;A++){const E=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,L=E.length;S<L;S++){const H=E[S],$=Array.isArray(H.value)?H.value:[H.value];for(let F=0,q=$.length;F<q;F++){const G=$[F],k=v(G),N=x%P,dt=N%k.boundary,K=N+dt;x+=dt,K!==0&&P-K<k.storage&&(x+=P-K),H.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=k.storage}}}const T=x%P;return T>0&&(x+=P-T),b.__size=x,b.__cache={},this}function v(b){const _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){const _=b.target;_.removeEventListener("dispose",m);const x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function p(){for(const b in s)n.deleteBuffer(s[b]);a=[],s={},o={}}return{bind:l,update:c,dispose:p}}class T2{constructor(t={}){const{canvas:e=mx(),context:i=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const b=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=hs,this.toneMappingExposure=1;const x=this;let P=!1,T=0,A=0,C=null,E=-1,S=null;const L=new ke,H=new ke;let $=null;const F=new Ft(0);let q=0,G=e.width,k=e.height,N=1,dt=null,K=null;const Y=new ke(0,0,G,k),Lt=new ke(0,0,G,k);let $t=!1;const nt=new fh;let pt=!1,Tt=!1;const bt=new ne,St=new ne,Wt=new D,zt=new ke,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function le(){return C===null?N:1}let B=i;function Q(R,j){return e.getContext(R,j)}try{const R={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ju}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",It,!1),B===null){const j="webgl2";if(B=Q(j,R),B===null)throw Q(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let xt,ot,Mt,Ot,I,M,y,U,J,ut,st,kt,At,_t,Qt,ht,wt,Ct,Ht,Rt,Xt,Yt,xe,V;function Dt(){xt=new Ly(B),xt.init(),Yt=new g2(B,xt),ot=new Ey(B,xt,t,Yt),Mt=new d2(B,xt),ot.reverseDepthBuffer&&h&&Mt.buffers.depth.setReversed(!0),Ot=new Uy(B),I=new Jb,M=new m2(B,xt,Mt,I,ot,Yt,Ot),y=new Ay(x),U=new Py(x),J=new Bx(B),xe=new Sy(B,J),ut=new Dy(B,J,Ot,xe),st=new Ny(B,ut,J,Ot),Ht=new ky(B,ot,M),ht=new Ty(I),kt=new Kb(x,y,U,xt,ot,xe,ht),At=new w2(x,I),_t=new t2,Qt=new a2(xt),Ct=new My(x,y,U,Mt,st,d,l),wt=new u2(x,st,ot),V=new E2(B,Ot,ot,Mt),Rt=new wy(B,xt,Ot),Xt=new Iy(B,xt,Ot),Ot.programs=kt.programs,x.capabilities=ot,x.extensions=xt,x.properties=I,x.renderLists=_t,x.shadowMap=wt,x.state=Mt,x.info=Ot}Dt();const lt=new M2(x,B);this.xr=lt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const R=xt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=xt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(G,k,!1))},this.getSize=function(R){return R.set(G,k)},this.setSize=function(R,j,tt=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,k=j,e.width=Math.floor(R*N),e.height=Math.floor(j*N),tt===!0&&(e.style.width=R+"px",e.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(G*N,k*N).floor()},this.setDrawingBufferSize=function(R,j,tt){G=R,k=j,N=tt,e.width=Math.floor(R*tt),e.height=Math.floor(j*tt),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(Y)},this.setViewport=function(R,j,tt,et){R.isVector4?Y.set(R.x,R.y,R.z,R.w):Y.set(R,j,tt,et),Mt.viewport(L.copy(Y).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(Lt)},this.setScissor=function(R,j,tt,et){R.isVector4?Lt.set(R.x,R.y,R.z,R.w):Lt.set(R,j,tt,et),Mt.scissor(H.copy(Lt).multiplyScalar(N).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(R){Mt.setScissorTest($t=R)},this.setOpaqueSort=function(R){dt=R},this.setTransparentSort=function(R){K=R},this.getClearColor=function(R){return R.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(R=!0,j=!0,tt=!0){let et=0;if(R){let w=!1;if(C!==null){const z=C.texture.format;w=z===ah||z===oh||z===sh}if(w){const z=C.texture.type,X=z===Wi||z===js||z===Ka||z===ta||z===eh||z===nh,W=Ct.getClearColor(),Z=Ct.getClearAlpha(),rt=W.r,it=W.g,ft=W.b;X?(g[0]=rt,g[1]=it,g[2]=ft,g[3]=Z,B.clearBufferuiv(B.COLOR,0,g)):(v[0]=rt,v[1]=it,v[2]=ft,v[3]=Z,B.clearBufferiv(B.COLOR,0,v))}else et|=B.COLOR_BUFFER_BIT}j&&(et|=B.DEPTH_BUFFER_BIT),tt&&(et|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),_t.dispose(),Qt.dispose(),I.dispose(),y.dispose(),U.dispose(),st.dispose(),xe.dispose(),V.dispose(),kt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Es),lt.removeEventListener("sessionend",Ti),Qn.stop()};function gt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const R=Ot.autoReset,j=wt.enabled,tt=wt.autoUpdate,et=wt.needsUpdate,w=wt.type;Dt(),Ot.autoReset=R,wt.enabled=j,wt.autoUpdate=tt,wt.needsUpdate=et,wt.type=w}function It(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Jt(R){const j=R.target;j.removeEventListener("dispose",Jt),Ce(j)}function Ce(R){Ke(R),I.remove(R)}function Ke(R){const j=I.get(R).programs;j!==void 0&&(j.forEach(function(tt){kt.releaseProgram(tt)}),R.isShaderMaterial&&kt.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,tt,et,w,z){j===null&&(j=re);const X=w.isMesh&&w.matrixWorld.determinant()<0,W=Ec(R,j,tt,et,w);Mt.setMaterial(et,X);let Z=tt.index,rt=1;if(et.wireframe===!0){if(Z=ut.getWireframeAttribute(tt),Z===void 0)return;rt=2}const it=tt.drawRange,ft=tt.attributes.position;let at=it.start*rt,yt=(it.start+it.count)*rt;z!==null&&(at=Math.max(at,z.start*rt),yt=Math.min(yt,(z.start+z.count)*rt)),Z!==null?(at=Math.max(at,0),yt=Math.min(yt,Z.count)):ft!=null&&(at=Math.max(at,0),yt=Math.min(yt,ft.count));const Ut=yt-at;if(Ut<0||Ut===1/0)return;xe.setup(w,et,W,tt,Z);let Zt,Gt=Rt;if(Z!==null&&(Zt=J.get(Z),Gt=Xt,Gt.setIndex(Zt)),w.isMesh)et.wireframe===!0?(Mt.setLineWidth(et.wireframeLinewidth*le()),Gt.setMode(B.LINES)):Gt.setMode(B.TRIANGLES);else if(w.isLine){let Bt=et.linewidth;Bt===void 0&&(Bt=1),Mt.setLineWidth(Bt*le()),w.isLineSegments?Gt.setMode(B.LINES):w.isLineLoop?Gt.setMode(B.LINE_LOOP):Gt.setMode(B.LINE_STRIP)}else w.isPoints?Gt.setMode(B.POINTS):w.isSprite&&Gt.setMode(B.TRIANGLES);if(w.isBatchedMesh)if(w._multiDrawInstances!==null)Gt.renderMultiDrawInstances(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount,w._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))Gt.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{const Bt=w._multiDrawStarts,_e=w._multiDrawCounts,se=w._multiDrawCount,En=Z?J.get(Z).bytesPerElement:1,co=I.get(et).currentProgram.getUniforms();for(let Tn=0;Tn<se;Tn++)co.setValue(B,"_gl_DrawID",Tn),Gt.render(Bt[Tn]/En,_e[Tn])}else if(w.isInstancedMesh)Gt.renderInstances(at,Ut,w.count);else if(tt.isInstancedBufferGeometry){const Bt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,_e=Math.min(tt.instanceCount,Bt);Gt.renderInstances(at,Ut,_e)}else Gt.render(at,Ut)};function de(R,j,tt){R.transparent===!0&&R.side===$n&&R.forceSinglePass===!1?(R.side=gn,R.needsUpdate=!0,Ai(R,j,tt),R.side=gs,R.needsUpdate=!0,Ai(R,j,tt),R.side=$n):Ai(R,j,tt)}this.compile=function(R,j,tt=null){tt===null&&(tt=R),p=Qt.get(tt),p.init(j),_.push(p),tt.traverseVisible(function(w){w.isLight&&w.layers.test(j.layers)&&(p.pushLight(w),w.castShadow&&p.pushShadow(w))}),R!==tt&&R.traverseVisible(function(w){w.isLight&&w.layers.test(j.layers)&&(p.pushLight(w),w.castShadow&&p.pushShadow(w))}),p.setupLights();const et=new Set;return R.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;const z=w.material;if(z)if(Array.isArray(z))for(let X=0;X<z.length;X++){const W=z[X];de(W,tt,w),et.add(W)}else de(z,tt,w),et.add(z)}),_.pop(),p=null,et},this.compileAsync=function(R,j,tt=null){const et=this.compile(R,j,tt);return new Promise(w=>{function z(){if(et.forEach(function(X){I.get(X).currentProgram.isReady()&&et.delete(X)}),et.size===0){w(R);return}setTimeout(z,10)}xt.get("KHR_parallel_shader_compile")!==null?z():setTimeout(z,10)})};let Be=null;function Jn(R){Be&&Be(R)}function Es(){Qn.stop()}function Ti(){Qn.start()}const Qn=new xm;Qn.setAnimationLoop(Jn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(R){Be=R,lt.setAnimationLoop(R),R===null?Qn.stop():Qn.start()},lt.addEventListener("sessionstart",Es),lt.addEventListener("sessionend",Ti),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(j),j=lt.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,j,C),p=Qt.get(R,_.length),p.init(j),_.push(p),St.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),nt.setFromProjectionMatrix(St),Tt=this.localClippingEnabled,pt=ht.init(this.clippingPlanes,Tt),m=_t.get(R,b.length),m.init(),b.push(m),lt.enabled===!0&&lt.isPresenting===!0){const z=x.xr.getDepthSensingMesh();z!==null&&lo(z,j,-1/0,x.sortObjects)}lo(R,j,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(dt,K),qt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,qt&&Ct.addToRenderList(m,R),this.info.render.frame++,pt===!0&&ht.beginShadows();const tt=p.state.shadowsArray;wt.render(tt,R,j),pt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=m.opaque,w=m.transmissive;if(p.setupLights(),j.isArrayCamera){const z=j.cameras;if(w.length>0)for(let X=0,W=z.length;X<W;X++){const Z=z[X];ya(et,w,R,Z)}qt&&Ct.render(R);for(let X=0,W=z.length;X<W;X++){const Z=z[X];Tr(m,R,Z,Z.viewport)}}else w.length>0&&ya(et,w,R,j),qt&&Ct.render(R),Tr(m,R,j);C!==null&&(M.updateMultisampleRenderTarget(C),M.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,j),xe.resetDefaultState(),E=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],pt===!0&&ht.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function lo(R,j,tt,et){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)tt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||nt.intersectsSprite(R)){et&&zt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(St);const X=st.update(R),W=R.material;W.visible&&m.push(R,X,W,tt,zt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||nt.intersectsObject(R))){const X=st.update(R),W=R.material;if(et&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),zt.copy(R.boundingSphere.center)):(X.boundingSphere===null&&X.computeBoundingSphere(),zt.copy(X.boundingSphere.center)),zt.applyMatrix4(R.matrixWorld).applyMatrix4(St)),Array.isArray(W)){const Z=X.groups;for(let rt=0,it=Z.length;rt<it;rt++){const ft=Z[rt],at=W[ft.materialIndex];at&&at.visible&&m.push(R,X,at,tt,zt.z,ft)}}else W.visible&&m.push(R,X,W,tt,zt.z,null)}}const z=R.children;for(let X=0,W=z.length;X<W;X++)lo(z[X],j,tt,et)}function Tr(R,j,tt,et){const w=R.opaque,z=R.transmissive,X=R.transparent;p.setupLightsView(tt),pt===!0&&ht.setGlobalState(x.clippingPlanes,tt),et&&Mt.viewport(L.copy(et)),w.length>0&&Je(w,j,tt),z.length>0&&Je(z,j,tt),X.length>0&&Je(X,j,tt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function ya(R,j,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new qs(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?dr:Wi,minFilter:zs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));const z=p.state.transmissionRenderTarget[et.id],X=et.viewport||L;z.setSize(X.z,X.w);const W=x.getRenderTarget();x.setRenderTarget(z),x.getClearColor(F),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),qt&&Ct.render(tt);const Z=x.toneMapping;x.toneMapping=hs;const rt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),pt===!0&&ht.setGlobalState(x.clippingPlanes,et),Je(R,tt,et),M.updateMultisampleRenderTarget(z),M.updateRenderTargetMipmap(z),xt.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let ft=0,at=j.length;ft<at;ft++){const yt=j[ft],Ut=yt.object,Zt=yt.geometry,Gt=yt.material,Bt=yt.group;if(Gt.side===$n&&Ut.layers.test(et.layers)){const _e=Gt.side;Gt.side=gn,Gt.needsUpdate=!0,ba(Ut,tt,et,Zt,Gt,Bt),Gt.side=_e,Gt.needsUpdate=!0,it=!0}}it===!0&&(M.updateMultisampleRenderTarget(z),M.updateRenderTargetMipmap(z))}x.setRenderTarget(W),x.setClearColor(F,q),rt!==void 0&&(et.viewport=rt),x.toneMapping=Z}function Je(R,j,tt){const et=j.isScene===!0?j.overrideMaterial:null;for(let w=0,z=R.length;w<z;w++){const X=R[w],W=X.object,Z=X.geometry,rt=et===null?X.material:et,it=X.group;W.layers.test(tt.layers)&&ba(W,j,tt,Z,rt,it)}}function ba(R,j,tt,et,w,z){R.onBeforeRender(x,j,tt,et,w,z),R.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),w.onBeforeRender(x,j,tt,et,R,z),w.transparent===!0&&w.side===$n&&w.forceSinglePass===!1?(w.side=gn,w.needsUpdate=!0,x.renderBufferDirect(tt,j,et,w,R,z),w.side=gs,w.needsUpdate=!0,x.renderBufferDirect(tt,j,et,w,R,z),w.side=$n):x.renderBufferDirect(tt,j,et,w,R,z),R.onAfterRender(x,j,tt,et,w,z)}function Ai(R,j,tt){j.isScene!==!0&&(j=re);const et=I.get(R),w=p.state.lights,z=p.state.shadowsArray,X=w.state.version,W=kt.getParameters(R,w.state,z,j,tt),Z=kt.getProgramCacheKey(W);let rt=et.programs;et.environment=R.isMeshStandardMaterial?j.environment:null,et.fog=j.fog,et.envMap=(R.isMeshStandardMaterial?U:y).get(R.envMap||et.environment),et.envMapRotation=et.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,rt===void 0&&(R.addEventListener("dispose",Jt),rt=new Map,et.programs=rt);let it=rt.get(Z);if(it!==void 0){if(et.currentProgram===it&&et.lightsStateVersion===X)return Zi(R,W),it}else W.uniforms=kt.getUniforms(R),R.onBeforeCompile(W,x),it=kt.acquireProgram(W,Z),rt.set(Z,it),et.uniforms=W.uniforms;const ft=et.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ft.clippingPlanes=ht.uniform),Zi(R,W),et.needsLights=Tc(R),et.lightsStateVersion=X,et.needsLights&&(ft.ambientLightColor.value=w.state.ambient,ft.lightProbe.value=w.state.probe,ft.directionalLights.value=w.state.directional,ft.directionalLightShadows.value=w.state.directionalShadow,ft.spotLights.value=w.state.spot,ft.spotLightShadows.value=w.state.spotShadow,ft.rectAreaLights.value=w.state.rectArea,ft.ltc_1.value=w.state.rectAreaLTC1,ft.ltc_2.value=w.state.rectAreaLTC2,ft.pointLights.value=w.state.point,ft.pointLightShadows.value=w.state.pointShadow,ft.hemisphereLights.value=w.state.hemi,ft.directionalShadowMap.value=w.state.directionalShadowMap,ft.directionalShadowMatrix.value=w.state.directionalShadowMatrix,ft.spotShadowMap.value=w.state.spotShadowMap,ft.spotLightMatrix.value=w.state.spotLightMatrix,ft.spotLightMap.value=w.state.spotLightMap,ft.pointShadowMap.value=w.state.pointShadowMap,ft.pointShadowMatrix.value=w.state.pointShadowMatrix),et.currentProgram=it,et.uniformsList=null,it}function Ci(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=El.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function Zi(R,j){const tt=I.get(R);tt.outputColorSpace=j.outputColorSpace,tt.batching=j.batching,tt.batchingColor=j.batchingColor,tt.instancing=j.instancing,tt.instancingColor=j.instancingColor,tt.instancingMorph=j.instancingMorph,tt.skinning=j.skinning,tt.morphTargets=j.morphTargets,tt.morphNormals=j.morphNormals,tt.morphColors=j.morphColors,tt.morphTargetsCount=j.morphTargetsCount,tt.numClippingPlanes=j.numClippingPlanes,tt.numIntersection=j.numClipIntersection,tt.vertexAlphas=j.vertexAlphas,tt.vertexTangents=j.vertexTangents,tt.toneMapping=j.toneMapping}function Ec(R,j,tt,et,w){j.isScene!==!0&&(j=re),M.resetTextureUnits();const z=j.fog,X=et.isMeshStandardMaterial?j.environment:null,W=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ha,Z=(et.isMeshStandardMaterial?U:y).get(et.envMap||X),rt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,it=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),ft=!!tt.morphAttributes.position,at=!!tt.morphAttributes.normal,yt=!!tt.morphAttributes.color;let Ut=hs;et.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ut=x.toneMapping);const Zt=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Gt=Zt!==void 0?Zt.length:0,Bt=I.get(et),_e=p.state.lights;if(pt===!0&&(Tt===!0||R!==S)){const Nn=R===S&&et.id===E;ht.setState(et,R,Nn)}let se=!1;et.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==_e.state.version||Bt.outputColorSpace!==W||w.isBatchedMesh&&Bt.batching===!1||!w.isBatchedMesh&&Bt.batching===!0||w.isBatchedMesh&&Bt.batchingColor===!0&&w.colorTexture===null||w.isBatchedMesh&&Bt.batchingColor===!1&&w.colorTexture!==null||w.isInstancedMesh&&Bt.instancing===!1||!w.isInstancedMesh&&Bt.instancing===!0||w.isSkinnedMesh&&Bt.skinning===!1||!w.isSkinnedMesh&&Bt.skinning===!0||w.isInstancedMesh&&Bt.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&Bt.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&Bt.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&Bt.instancingMorph===!1&&w.morphTexture!==null||Bt.envMap!==Z||et.fog===!0&&Bt.fog!==z||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ht.numPlanes||Bt.numIntersection!==ht.numIntersection)||Bt.vertexAlphas!==rt||Bt.vertexTangents!==it||Bt.morphTargets!==ft||Bt.morphNormals!==at||Bt.morphColors!==yt||Bt.toneMapping!==Ut||Bt.morphTargetsCount!==Gt)&&(se=!0):(se=!0,Bt.__version=et.version);let En=Bt.currentProgram;se===!0&&(En=Ai(et,j,w));let co=!1,Tn=!1,Ma=!1;const Te=En.getUniforms(),pi=Bt.uniforms;if(Mt.useProgram(En.program)&&(co=!0,Tn=!0,Ma=!0),et.id!==E&&(E=et.id,Tn=!0),co||S!==R){Mt.buffers.depth.getReversed()?(bt.copy(R.projectionMatrix),vx(bt),xx(bt),Te.setValue(B,"projectionMatrix",bt)):Te.setValue(B,"projectionMatrix",R.projectionMatrix),Te.setValue(B,"viewMatrix",R.matrixWorldInverse);const Ki=Te.map.cameraPosition;Ki!==void 0&&Ki.setValue(B,Wt.setFromMatrixPosition(R.matrixWorld)),ot.logarithmicDepthBuffer&&Te.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Te.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Tn=!0,Ma=!0)}if(w.isSkinnedMesh){Te.setOptional(B,w,"bindMatrix"),Te.setOptional(B,w,"bindMatrixInverse");const Nn=w.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Te.setValue(B,"boneTexture",Nn.boneTexture,M))}w.isBatchedMesh&&(Te.setOptional(B,w,"batchingTexture"),Te.setValue(B,"batchingTexture",w._matricesTexture,M),Te.setOptional(B,w,"batchingIdTexture"),Te.setValue(B,"batchingIdTexture",w._indirectTexture,M),Te.setOptional(B,w,"batchingColorTexture"),w._colorsTexture!==null&&Te.setValue(B,"batchingColorTexture",w._colorsTexture,M));const Sa=tt.morphAttributes;if((Sa.position!==void 0||Sa.normal!==void 0||Sa.color!==void 0)&&Ht.update(w,tt,En),(Tn||Bt.receiveShadow!==w.receiveShadow)&&(Bt.receiveShadow=w.receiveShadow,Te.setValue(B,"receiveShadow",w.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(pi.envMap.value=Z,pi.flipEnvMap.value=Z.isCubeTexture&&Z.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&j.environment!==null&&(pi.envMapIntensity.value=j.environmentIntensity),Tn&&(Te.setValue(B,"toneMappingExposure",x.toneMappingExposure),Bt.needsLights&&Ar(pi,Ma),z&&et.fog===!0&&At.refreshFogUniforms(pi,z),At.refreshMaterialUniforms(pi,et,N,k,p.state.transmissionRenderTarget[R.id]),El.upload(B,Ci(Bt),pi,M)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(El.upload(B,Ci(Bt),pi,M),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Te.setValue(B,"center",w.center),Te.setValue(B,"modelViewMatrix",w.modelViewMatrix),Te.setValue(B,"normalMatrix",w.normalMatrix),Te.setValue(B,"modelMatrix",w.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const Nn=et.uniformsGroups;for(let Ki=0,Ji=Nn.length;Ki<Ji;Ki++){const id=Nn[Ki];V.update(id,En),V.bind(id,En)}}return En}function Ar(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function Tc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,j,tt){I.get(R.texture).__webglTexture=j,I.get(R.depthTexture).__webglTexture=tt;const et=I.get(R);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=tt===void 0,et.__autoAllocateDepthBuffer||xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,j){const tt=I.get(R);tt.__webglFramebuffer=j,tt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,tt=0){C=R,T=j,A=tt;let et=!0,w=null,z=!1,X=!1;if(R){const Z=I.get(R);if(Z.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(B.FRAMEBUFFER,null),et=!1;else if(Z.__webglFramebuffer===void 0)M.setupRenderTarget(R);else if(Z.__hasExternalTextures)M.rebindTextures(R,I.get(R.texture).__webglTexture,I.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ft=R.depthTexture;if(Z.__boundDepthTexture!==ft){if(ft!==null&&I.has(ft)&&(R.width!==ft.image.width||R.height!==ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(R)}}const rt=R.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(X=!0);const it=I.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(it[j])?w=it[j][tt]:w=it[j],z=!0):R.samples>0&&M.useMultisampledRTT(R)===!1?w=I.get(R).__webglMultisampledFramebuffer:Array.isArray(it)?w=it[tt]:w=it,L.copy(R.viewport),H.copy(R.scissor),$=R.scissorTest}else L.copy(Y).multiplyScalar(N).floor(),H.copy(Lt).multiplyScalar(N).floor(),$=$t;if(Mt.bindFramebuffer(B.FRAMEBUFFER,w)&&et&&Mt.drawBuffers(R,w),Mt.viewport(L),Mt.scissor(H),Mt.setScissorTest($),z){const Z=I.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+j,Z.__webglTexture,tt)}else if(X){const Z=I.get(R.texture),rt=j||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Z.__webglTexture,tt||0,rt)}E=-1},this.readRenderTargetPixels=function(R,j,tt,et,w,z,X){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let W=I.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&X!==void 0&&(W=W[X]),W){Mt.bindFramebuffer(B.FRAMEBUFFER,W);try{const Z=R.texture,rt=Z.format,it=Z.type;if(!ot.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-et&&tt>=0&&tt<=R.height-w&&B.readPixels(j,tt,et,w,Yt.convert(rt),Yt.convert(it),z)}finally{const Z=C!==null?I.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(B.FRAMEBUFFER,Z)}}},this.readRenderTargetPixelsAsync=async function(R,j,tt,et,w,z,X){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let W=I.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&X!==void 0&&(W=W[X]),W){const Z=R.texture,rt=Z.format,it=Z.type;if(!ot.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=R.width-et&&tt>=0&&tt<=R.height-w){Mt.bindFramebuffer(B.FRAMEBUFFER,W);const ft=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ft),B.bufferData(B.PIXEL_PACK_BUFFER,z.byteLength,B.STREAM_READ),B.readPixels(j,tt,et,w,Yt.convert(rt),Yt.convert(it),0);const at=C!==null?I.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(B.FRAMEBUFFER,at);const yt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await gx(B,yt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ft),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,z),B.deleteBuffer(ft),B.deleteSync(yt),z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,j=null,tt=0){R.isTexture!==!0&&(Fa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1]);const et=Math.pow(2,-tt),w=Math.floor(R.image.width*et),z=Math.floor(R.image.height*et),X=j!==null?j.x:0,W=j!==null?j.y:0;M.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,tt,0,0,X,W,w,z),Mt.unbindTexture()},this.copyTextureToTexture=function(R,j,tt=null,et=null,w=0){R.isTexture!==!0&&(Fa("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,R=arguments[1],j=arguments[2],w=arguments[3]||0,tt=null);let z,X,W,Z,rt,it,ft,at,yt;const Ut=R.isCompressedTexture?R.mipmaps[w]:R.image;tt!==null?(z=tt.max.x-tt.min.x,X=tt.max.y-tt.min.y,W=tt.isBox3?tt.max.z-tt.min.z:1,Z=tt.min.x,rt=tt.min.y,it=tt.isBox3?tt.min.z:0):(z=Ut.width,X=Ut.height,W=Ut.depth||1,Z=0,rt=0,it=0),et!==null?(ft=et.x,at=et.y,yt=et.z):(ft=0,at=0,yt=0);const Zt=Yt.convert(j.format),Gt=Yt.convert(j.type);let Bt;j.isData3DTexture?(M.setTexture3D(j,0),Bt=B.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(M.setTexture2DArray(j,0),Bt=B.TEXTURE_2D_ARRAY):(M.setTexture2D(j,0),Bt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,j.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,j.unpackAlignment);const _e=B.getParameter(B.UNPACK_ROW_LENGTH),se=B.getParameter(B.UNPACK_IMAGE_HEIGHT),En=B.getParameter(B.UNPACK_SKIP_PIXELS),co=B.getParameter(B.UNPACK_SKIP_ROWS),Tn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ut.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ut.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Z),B.pixelStorei(B.UNPACK_SKIP_ROWS,rt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,it);const Ma=R.isDataArrayTexture||R.isData3DTexture,Te=j.isDataArrayTexture||j.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const pi=I.get(R),Sa=I.get(j),Nn=I.get(pi.__renderTarget),Ki=I.get(Sa.__renderTarget);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,Nn.__webglFramebuffer),Mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ki.__webglFramebuffer);for(let Ji=0;Ji<W;Ji++)Ma&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,I.get(R).__webglTexture,w,it+Ji),R.isDepthTexture?(Te&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,I.get(j).__webglTexture,w,yt+Ji),B.blitFramebuffer(Z,rt,z,X,ft,at,z,X,B.DEPTH_BUFFER_BIT,B.NEAREST)):Te?B.copyTexSubImage3D(Bt,w,ft,at,yt+Ji,Z,rt,z,X):B.copyTexSubImage2D(Bt,w,ft,at,yt+Ji,Z,rt,z,X);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Te?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Bt,w,ft,at,yt,z,X,W,Zt,Gt,Ut.data):j.isCompressedArrayTexture?B.compressedTexSubImage3D(Bt,w,ft,at,yt,z,X,W,Zt,Ut.data):B.texSubImage3D(Bt,w,ft,at,yt,z,X,W,Zt,Gt,Ut):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,w,ft,at,z,X,Zt,Gt,Ut.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,w,ft,at,Ut.width,Ut.height,Zt,Ut.data):B.texSubImage2D(B.TEXTURE_2D,w,ft,at,z,X,Zt,Gt,Ut);B.pixelStorei(B.UNPACK_ROW_LENGTH,_e),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,se),B.pixelStorei(B.UNPACK_SKIP_PIXELS,En),B.pixelStorei(B.UNPACK_SKIP_ROWS,co),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Tn),w===0&&j.generateMipmaps&&B.generateMipmap(Bt),Mt.unbindTexture()},this.copyTextureToTexture3D=function(R,j,tt=null,et=null,w=0){return R.isTexture!==!0&&(Fa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,et=arguments[1]||null,R=arguments[2],j=arguments[3],w=arguments[4]||0),Fa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,j,tt,et,w)},this.initRenderTarget=function(R){I.get(R).__webglFramebuffer===void 0&&M.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?M.setTextureCube(R,0):R.isData3DTexture?M.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?M.setTexture2DArray(R,0):M.setTexture2D(R,0),Mt.unbindTexture()},this.resetState=function(){T=0,A=0,C=null,Mt.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}class hh{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=i}clone(){return new hh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class A2 extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class C2{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wu,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const un=new D;class Nl{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=_i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_i(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_i(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_i(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_i(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),o=Me(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Nl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class dh extends qi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Eo;const Ca=new D,To=new D,Ao=new D,Co=new Et,Ra=new Et,Em=new ne,Yr=new D,Pa=new D,Zr=new D,op=new Et,sf=new Et,ap=new Et;class Tm extends $e{constructor(t=new dh){if(super(),this.isSprite=!0,this.type="Sprite",Eo===void 0){Eo=new ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new C2(e,5);Eo.setIndex([0,1,2,0,2,3]),Eo.setAttribute("position",new Nl(i,3,0,!1)),Eo.setAttribute("uv",new Nl(i,2,3,!1))}this.geometry=Eo,this.material=t,this.center=new Et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),To.setFromMatrixScale(this.matrixWorld),Em.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ao.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&To.multiplyScalar(-Ao.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const a=this.center;Kr(Yr.set(-.5,-.5,0),Ao,a,To,s,o),Kr(Pa.set(.5,-.5,0),Ao,a,To,s,o),Kr(Zr.set(.5,.5,0),Ao,a,To,s,o),op.set(0,0),sf.set(1,0),ap.set(1,1);let r=t.ray.intersectTriangle(Yr,Pa,Zr,!1,Ca);if(r===null&&(Kr(Pa.set(-.5,.5,0),Ao,a,To,s,o),sf.set(0,1),r=t.ray.intersectTriangle(Yr,Zr,Pa,!1,Ca),r===null))return;const l=t.ray.origin.distanceTo(Ca);l<t.near||l>t.far||e.push({distance:l,point:Ca.clone(),uv:Bn.getInterpolation(Ca,Yr,Pa,Zr,op,sf,ap,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Kr(n,t,e,i,s,o){Co.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ra.x=o*Co.x-s*Co.y,Ra.y=s*Co.x+o*Co.y):Ra.copy(Co),n.copy(t),n.x+=Ra.x,n.y+=Ra.y,n.applyMatrix4(Em)}class R2 extends fn{constructor(t=null,e=1,i=1,s,o,a,r,l,c=In,f=In,u,h){super(null,a,r,l,c,f,s,o,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zl extends ee{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ro=new ne,rp=new ne,Jr=[],lp=new oo,P2=new ne,La=new fe,Da=new ao;class Si extends fe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,P2)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ro),lp.copy(t.boundingBox).applyMatrix4(Ro),this.boundingBox.union(lp)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ao),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ro),Da.copy(t.boundingSphere).applyMatrix4(Ro),this.boundingSphere.union(Da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,a=t*o+1;for(let r=0;r<i.length;r++)i[r]=s[a+r]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(i),t.ray.intersectsSphere(Da)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Ro),rp.multiplyMatrices(i,Ro),La.matrixWorld=rp,La.raycast(t,Jr);for(let a=0,r=Jr.length;a<r;a++){const l=Jr[a];l.instanceId=o,l.object=this,e.push(l)}Jr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new R2(new Float32Array(s*this.count),s,this.count,ih,bi));const o=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=s*t;o[l]=r,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Am extends qi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ol=new D,Fl=new D,cp=new ne,Ia=new pr,Qr=new ao,of=new D,fp=new D;class Cm extends $e{constructor(t=new ue,e=new Am){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)Ol.fromBufferAttribute(e,s-1),Fl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ol.distanceTo(Fl);t.setAttribute("lineDistance",new Kt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=o,t.ray.intersectsSphere(Qr)===!1)return;cp.copy(s).invert(),Ia.copy(t.ray).applyMatrix4(cp);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,f=i.index,h=i.attributes.position;if(f!==null){const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=f.getX(v),b=f.getX(v+1),_=tl(this,t,Ia,l,p,b);_&&e.push(_)}if(this.isLineLoop){const v=f.getX(g-1),m=f.getX(d),p=tl(this,t,Ia,l,v,m);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=tl(this,t,Ia,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=tl(this,t,Ia,l,g-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function tl(n,t,e,i,s,o){const a=n.geometry.attributes.position;if(Ol.fromBufferAttribute(a,s),Fl.fromBufferAttribute(a,o),e.distanceSqToSegment(Ol,Fl,of,fp)>i)return;of.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(of);if(!(l<t.near||l>t.far))return{distance:l,point:fp.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const up=new D,hp=new D;class L2 extends Cm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)up.fromBufferAttribute(e,s),hp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+up.distanceTo(hp);t.setAttribute("lineDistance",new Kt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class oc extends qi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const dp=new ne,Au=new pr,el=new ao,nl=new D;class Ss extends $e{constructor(t=new ue,e=new oc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(s),el.radius+=o,t.ray.intersectsSphere(el)===!1)return;dp.copy(s).invert(),Au.copy(t.ray).applyMatrix4(dp);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=i.index,u=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=h,v=d;g<v;g++){const m=c.getX(g);nl.fromBufferAttribute(u,m),pp(nl,m,l,s,t,e,this)}}else{const h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=h,v=d;g<v;g++)nl.fromBufferAttribute(u,g),pp(nl,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function pp(n,t,e,i,s,o,a){const r=Au.distanceSqToPoint(n);if(r<e){const l=new D;Au.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class pa extends fn{constructor(t,e,i,s,o,a,r,l,c){super(t,e,i,s,o,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ei{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const o=i.length;let a;e?a=e:a=t*i[o-1];let r=0,l=o-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=i[s]-a,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(o-1);const f=i[s],h=i[s+1]-f,d=(a-f)/h;return(s+d)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),l=e||(a.isVector2?new Et:new D);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new D,s=[],o=[],a=[],r=new D,l=new ne;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new D)}o[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),h<=c&&i.set(0,0,1),r.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),a[d]=a[d-1].clone(),r.crossVectors(s[d-1],s[d]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(nn(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(r,g))}a[d].crossVectors(s[d],o[d])}if(e===!0){let d=Math.acos(nn(o[0].dot(o[t]),-1,1));d/=t,s[0].dot(r.crossVectors(o[0],o[t]))>0&&(d=-d);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ph extends Ei{constructor(t=0,e=0,i=1,s=1,o=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new Et){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);const r=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*f-d*u+this.aX,c=h*u+d*f+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class D2 extends ph{constructor(t,e,i,s,o,a){super(t,e,i,i,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function mh(){let n=0,t=0,e=0,i=0;function s(o,a,r,l){n=o,t=r,e=-3*o+3*a-2*r-l,i=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,c){s(a,r,c*(r-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,c,f,u){let h=(a-o)/c-(r-o)/(c+f)+(r-a)/f,d=(r-a)/f-(l-a)/(f+u)+(l-r)/u;h*=f,d*=f,s(a,r,h,d)},calc:function(o){const a=o*o,r=a*o;return n+t*o+e*a+i*r}}}const il=new D,af=new mh,rf=new mh,lf=new mh;class I2 extends Ei{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){const i=e,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let c,f;this.closed||r>0?c=s[(r-1)%o]:(il.subVectors(s[0],s[1]).add(s[0]),c=il);const u=s[r%o],h=s[(r+1)%o];if(this.closed||r+2<o?f=s[(r+2)%o]:(il.subVectors(s[o-1],s[o-2]).add(s[o-1]),f=il),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),af.initNonuniformCatmullRom(c.x,u.x,h.x,f.x,g,v,m),rf.initNonuniformCatmullRom(c.y,u.y,h.y,f.y,g,v,m),lf.initNonuniformCatmullRom(c.z,u.z,h.z,f.z,g,v,m)}else this.curveType==="catmullrom"&&(af.initCatmullRom(c.x,u.x,h.x,f.x,this.tension),rf.initCatmullRom(c.y,u.y,h.y,f.y,this.tension),lf.initCatmullRom(c.z,u.z,h.z,f.z,this.tension));return i.set(af.calc(l),rf.calc(l),lf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function mp(n,t,e,i,s){const o=(i-t)*.5,a=(s-e)*.5,r=n*n,l=n*r;return(2*e-2*i+o+a)*l+(-3*e+3*i-2*o-a)*r+o*n+e}function U2(n,t){const e=1-n;return e*e*t}function k2(n,t){return 2*(1-n)*n*t}function N2(n,t){return n*n*t}function Xa(n,t,e,i){return U2(n,t)+k2(n,e)+N2(n,i)}function z2(n,t){const e=1-n;return e*e*e*t}function O2(n,t){const e=1-n;return 3*e*e*n*t}function F2(n,t){return 3*(1-n)*n*n*t}function $2(n,t){return n*n*n*t}function ja(n,t,e,i,s){return z2(n,t)+O2(n,e)+F2(n,i)+$2(n,s)}class Rm extends Ei{constructor(t=new Et,e=new Et,i=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Et){const i=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return i.set(ja(t,s.x,o.x,a.x,r.x),ja(t,s.y,o.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class B2 extends Ei{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){const i=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return i.set(ja(t,s.x,o.x,a.x,r.x),ja(t,s.y,o.y,a.y,r.y),ja(t,s.z,o.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pm extends Ei{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class H2 extends Ei{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lm extends Ei{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){const i=e,s=this.v0,o=this.v1,a=this.v2;return i.set(Xa(t,s.x,o.x,a.x),Xa(t,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gh extends Ei{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,s=this.v0,o=this.v1,a=this.v2;return i.set(Xa(t,s.x,o.x,a.x),Xa(t,s.y,o.y,a.y),Xa(t,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dm extends Ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){const i=e,s=this.points,o=(s.length-1)*t,a=Math.floor(o),r=o-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(mp(r,l.x,c.x,f.x,u.x),mp(r,l.y,c.y,f.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Et().fromArray(s))}return this}}var Cu=Object.freeze({__proto__:null,ArcCurve:D2,CatmullRomCurve3:I2,CubicBezierCurve:Rm,CubicBezierCurve3:B2,EllipseCurve:ph,LineCurve:Pm,LineCurve3:H2,QuadraticBezierCurve:Lm,QuadraticBezierCurve3:gh,SplineCurve:Dm});class V2 extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cu[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const a=s[o]-i,r=this.curves[o],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const a=o[s],r=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(r);for(let c=0;c<l.length;c++){const f=l[c];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Cu[s.type]().fromJSON(s))}return this}}class gp extends V2{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Pm(this.currentPoint.clone(),new Et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new Lm(this.currentPoint.clone(),new Et(t,e),new Et(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,a){const r=new Rm(this.currentPoint.clone(),new Et(t,e),new Et(i,s),new Et(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Dm(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,i,s,o,a),this}absarc(t,e,i,s,o,a){return this.absellipse(t,e,i,i,s,o,a),this}ellipse(t,e,i,s,o,a,r,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,i,s,o,a,r,l),this}absellipse(t,e,i,s,o,a,r,l){const c=new ph(t,e,i,s,o,a,r,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Yi extends ue{constructor(t=1,e=1,i=1,s=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const f=[],u=[],h=[],d=[];let g=0;const v=[],m=i/2;let p=0;b(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function b(){const x=new D,P=new D;let T=0;const A=(e-t)/i;for(let C=0;C<=o;C++){const E=[],S=C/o,L=S*(e-t)+t;for(let H=0;H<=s;H++){const $=H/s,F=$*l+r,q=Math.sin(F),G=Math.cos(F);P.x=L*q,P.y=-S*i+m,P.z=L*G,u.push(P.x,P.y,P.z),x.set(q,A,G).normalize(),h.push(x.x,x.y,x.z),d.push($,1-S),E.push(g++)}v.push(E)}for(let C=0;C<s;C++)for(let E=0;E<o;E++){const S=v[E][C],L=v[E+1][C],H=v[E+1][C+1],$=v[E][C+1];(t>0||E!==0)&&(f.push(S,L,$),T+=3),(e>0||E!==o-1)&&(f.push(L,H,$),T+=3)}c.addGroup(p,T,0),p+=T}function _(x){const P=g,T=new Et,A=new D;let C=0;const E=x===!0?t:e,S=x===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*S,0),h.push(0,S,0),d.push(.5,.5),g++;const L=g;for(let H=0;H<=s;H++){const F=H/s*l+r,q=Math.cos(F),G=Math.sin(F);A.x=E*G,A.y=m*S,A.z=E*q,u.push(A.x,A.y,A.z),h.push(0,S,0),T.x=q*.5+.5,T.y=G*.5*S+.5,d.push(T.x,T.y),g++}for(let H=0;H<s;H++){const $=P+H,F=L+H;x===!0?f.push(F,F+1,$):f.push(F+1,F,$),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vh extends Yi{constructor(t=1,e=1,i=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,i,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new vh(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ac extends ue{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],a=[];r(s),c(i),f(),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(o.slice(),3)),this.setAttribute("uv",new Kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(b){const _=new D,x=new D,P=new D;for(let T=0;T<e.length;T+=3)d(e[T+0],_),d(e[T+1],x),d(e[T+2],P),l(_,x,P,b)}function l(b,_,x,P){const T=P+1,A=[];for(let C=0;C<=T;C++){A[C]=[];const E=b.clone().lerp(x,C/T),S=_.clone().lerp(x,C/T),L=T-C;for(let H=0;H<=L;H++)H===0&&C===T?A[C][H]=E:A[C][H]=E.clone().lerp(S,H/L)}for(let C=0;C<T;C++)for(let E=0;E<2*(T-C)-1;E++){const S=Math.floor(E/2);E%2===0?(h(A[C][S+1]),h(A[C+1][S]),h(A[C][S])):(h(A[C][S+1]),h(A[C+1][S+1]),h(A[C+1][S]))}}function c(b){const _=new D;for(let x=0;x<o.length;x+=3)_.x=o[x+0],_.y=o[x+1],_.z=o[x+2],_.normalize().multiplyScalar(b),o[x+0]=_.x,o[x+1]=_.y,o[x+2]=_.z}function f(){const b=new D;for(let _=0;_<o.length;_+=3){b.x=o[_+0],b.y=o[_+1],b.z=o[_+2];const x=m(b)/2/Math.PI+.5,P=p(b)/Math.PI+.5;a.push(x,1-P)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){const _=a[b+0],x=a[b+2],P=a[b+4],T=Math.max(_,x,P),A=Math.min(_,x,P);T>.9&&A<.1&&(_<.2&&(a[b+0]+=1),x<.2&&(a[b+2]+=1),P<.2&&(a[b+4]+=1))}}function h(b){o.push(b.x,b.y,b.z)}function d(b,_){const x=b*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){const b=new D,_=new D,x=new D,P=new D,T=new Et,A=new Et,C=new Et;for(let E=0,S=0;E<o.length;E+=9,S+=6){b.set(o[E+0],o[E+1],o[E+2]),_.set(o[E+3],o[E+4],o[E+5]),x.set(o[E+6],o[E+7],o[E+8]),T.set(a[S+0],a[S+1]),A.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),P.copy(b).add(_).add(x).divideScalar(3);const L=m(P);v(T,S+0,b,L),v(A,S+2,_,L),v(C,S+4,x,L)}}function v(b,_,x,P){P<0&&b.x===1&&(a[_]=b.x-1),x.x===0&&x.z===0&&(a[_]=P/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ac(t.vertices,t.indices,t.radius,t.details)}}class Im extends gp{constructor(t){super(t),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new gp().fromJSON(s))}return this}}const G2={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=Um(n,0,s,e,!0);const a=[];if(!o||o.next===o.prev)return a;let r,l,c,f,u,h,d;if(i&&(o=Y2(n,t,o,e)),n.length>80*e){r=c=n[0],l=f=n[1];for(let g=e;g<s;g+=e)u=n[g],h=n[g+1],u<r&&(r=u),h<l&&(l=h),u>c&&(c=u),h>f&&(f=h);d=Math.max(c-r,f-l),d=d!==0?32767/d:0}return Ja(o,a,e,r,l,d,0),a}};function Um(n,t,e,i,s){let o,a;if(s===aM(n,t,e,i)>0)for(o=t;o<e;o+=i)a=vp(o,n[o],n[o+1],a);else for(o=e-i;o>=t;o-=i)a=vp(o,n[o],n[o+1],a);return a&&rc(a,a.next)&&(tr(a),a=a.next),a}function Ys(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(rc(e,e.next)||Ue(e.prev,e,e.next)===0)){if(tr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ja(n,t,e,i,s,o,a){if(!n)return;!a&&o&&tM(n,i,s,o);let r=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,o?X2(n,i,s,o):W2(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),tr(n),n=c.next,r=c.next;continue}if(n=c,n===r){a?a===1?(n=j2(Ys(n),t,e),Ja(n,t,e,i,s,o,2)):a===2&&q2(n,t,e,i,s,o):Ja(Ys(n),t,e,i,s,o,1);break}}}function W2(n){const t=n.prev,e=n,i=n.next;if(Ue(t,e,i)>=0)return!1;const s=t.x,o=e.x,a=i.x,r=t.y,l=e.y,c=i.y,f=s<o?s<a?s:a:o<a?o:a,u=r<l?r<c?r:c:l<c?l:c,h=s>o?s>a?s:a:o>a?o:a,d=r>l?r>c?r:c:l>c?l:c;let g=i.next;for(;g!==t;){if(g.x>=f&&g.x<=h&&g.y>=u&&g.y<=d&&Fo(s,r,o,l,a,c,g.x,g.y)&&Ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function X2(n,t,e,i){const s=n.prev,o=n,a=n.next;if(Ue(s,o,a)>=0)return!1;const r=s.x,l=o.x,c=a.x,f=s.y,u=o.y,h=a.y,d=r<l?r<c?r:c:l<c?l:c,g=f<u?f<h?f:h:u<h?u:h,v=r>l?r>c?r:c:l>c?l:c,m=f>u?f>h?f:h:u>h?u:h,p=Ru(d,g,t,e,i),b=Ru(v,m,t,e,i);let _=n.prevZ,x=n.nextZ;for(;_&&_.z>=p&&x&&x.z<=b;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Fo(r,f,l,u,c,h,_.x,_.y)&&Ue(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Fo(r,f,l,u,c,h,x.x,x.y)&&Ue(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Fo(r,f,l,u,c,h,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=b;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Fo(r,f,l,u,c,h,x.x,x.y)&&Ue(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function j2(n,t,e){let i=n;do{const s=i.prev,o=i.next.next;!rc(s,o)&&km(s,i,i.next,o)&&Qa(s,o)&&Qa(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),tr(i),tr(i.next),i=n=o),i=i.next}while(i!==n);return Ys(i)}function q2(n,t,e,i,s,o){let a=n;do{let r=a.next.next;for(;r!==a.prev;){if(a.i!==r.i&&iM(a,r)){let l=Nm(a,r);a=Ys(a,a.next),l=Ys(l,l.next),Ja(a,t,e,i,s,o,0),Ja(l,t,e,i,s,o,0);return}r=r.next}a=a.next}while(a!==n)}function Y2(n,t,e,i){const s=[];let o,a,r,l,c;for(o=0,a=t.length;o<a;o++)r=t[o]*i,l=o<a-1?t[o+1]*i:n.length,c=Um(n,r,l,i,!1),c===c.next&&(c.steiner=!0),s.push(nM(c));for(s.sort(Z2),o=0;o<s.length;o++)e=K2(s[o],e);return e}function Z2(n,t){return n.x-t.x}function K2(n,t){const e=J2(n,t);if(!e)return t;const i=Nm(e,n);return Ys(i,i.next),Ys(e,e.next)}function J2(n,t){let e=t,i=-1/0,s;const o=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=o&&h>i&&(i=h,s=e.x<e.next.x?e:e.next,h===o))return s}e=e.next}while(e!==t);if(!s)return null;const r=s,l=s.x,c=s.y;let f=1/0,u;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&Fo(a<c?o:i,a,l,c,a<c?i:o,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(o-e.x),Qa(e,n)&&(u<f||u===f&&(e.x>s.x||e.x===s.x&&Q2(s,e)))&&(s=e,f=u)),e=e.next;while(e!==r);return s}function Q2(n,t){return Ue(n.prev,n,t.prev)<0&&Ue(t.next,n,n.next)<0}function tM(n,t,e,i){let s=n;do s.z===0&&(s.z=Ru(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,eM(s)}function eM(n){let t,e,i,s,o,a,r,l,c=1;do{for(e=n,n=null,o=null,a=0;e;){for(a++,i=e,r=0,t=0;t<c&&(r++,i=i.nextZ,!!i);t++);for(l=c;r>0||l>0&&i;)r!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,r--):(s=i,i=i.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,c*=2}while(a>1);return n}function Ru(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function nM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Fo(n,t,e,i,s,o,a,r){return(s-a)*(t-r)>=(n-a)*(o-r)&&(n-a)*(i-r)>=(e-a)*(t-r)&&(e-a)*(o-r)>=(s-a)*(i-r)}function iM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!sM(n,t)&&(Qa(n,t)&&Qa(t,n)&&oM(n,t)&&(Ue(n.prev,n,t.prev)||Ue(n,t.prev,t))||rc(n,t)&&Ue(n.prev,n,n.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function rc(n,t){return n.x===t.x&&n.y===t.y}function km(n,t,e,i){const s=ol(Ue(n,t,e)),o=ol(Ue(n,t,i)),a=ol(Ue(e,i,n)),r=ol(Ue(e,i,t));return!!(s!==o&&a!==r||s===0&&sl(n,e,t)||o===0&&sl(n,i,t)||a===0&&sl(e,n,i)||r===0&&sl(e,t,i))}function sl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ol(n){return n>0?1:n<0?-1:0}function sM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&km(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Qa(n,t){return Ue(n.prev,n,n.next)<0?Ue(n,t,n.next)>=0&&Ue(n,n.prev,t)>=0:Ue(n,t,n.prev)<0||Ue(n,n.next,t)<0}function oM(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Nm(n,t){const e=new Pu(n.i,n.x,n.y),i=new Pu(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function vp(n,t,e,i){const s=new Pu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function tr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function aM(n,t,e,i){let s=0;for(let o=t,a=e-i;o<e;o+=i)s+=(n[a]-n[o])*(n[o+1]+n[a+1]),a=o;return s}class Xo{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return Xo.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];xp(t),_p(i,t);let a=t.length;e.forEach(xp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,_p(i,e[l]);const r=G2.triangulate(i,s);for(let l=0;l<r.length;l+=3)o.push(r.slice(l,l+3));return o}}function xp(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function _p(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class lc extends ac{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lc(t.radius,t.detail)}}class xh extends ac{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xh(t.radius,t.detail)}}class _h extends ue{constructor(t=.5,e=1,i=32,s=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const r=[],l=[],c=[],f=[];let u=t;const h=(e-t)/s,d=new D,g=new Et;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const p=o+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,f.push(g.x,g.y)}u+=h}for(let v=0;v<s;v++){const m=v*(i+1);for(let p=0;p<i;p++){const b=p+m,_=b,x=b+i+1,P=b+i+2,T=b+1;r.push(_,x,T),r.push(x,P,T)}}this.setIndex(r),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _h(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class yh extends ue{constructor(t=new Im([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],a=[];let r=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(r,l,f),r+=l,l=0;this.setIndex(i),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2));function c(f){const u=s.length/3,h=f.extractPoints(e);let d=h.shape;const g=h.holes;Xo.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const b=g[m];Xo.isClockWise(b)===!0&&(g[m]=b.reverse())}const v=Xo.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const b=g[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){const b=d[m];s.push(b.x,b.y,0),o.push(0,0,1),a.push(b.x,b.y)}for(let m=0,p=v.length;m<p;m++){const b=v[m],_=b[0]+u,x=b[1]+u,P=b[2]+u;i.push(_,x,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return rM(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];i.push(a)}return new yh(i,t.curveSegments)}}function rM(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class cc extends ue{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+r,Math.PI);let c=0;const f=[],u=new D,h=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const b=[],_=p/i;let x=0;p===0&&a===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){const T=P/e;u.x=-t*Math.cos(s+T*o)*Math.sin(a+_*r),u.y=t*Math.cos(a+_*r),u.z=t*Math.sin(s+T*o)*Math.sin(a+_*r),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),m.push(T+x,1-_),b.push(c++)}f.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){const _=f[p][b+1],x=f[p][b],P=f[p+1][b],T=f[p+1][b+1];(p!==0||a>0)&&d.push(_,x,T),(p!==i-1||l<Math.PI)&&d.push(x,P,T)}this.setIndex(d),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $l extends ue{constructor(t=new gh(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};const a=t.computeFrenetFrames(e,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const r=new D,l=new D,c=new Et;let f=new D;const u=[],h=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function v(){for(let _=0;_<e;_++)m(_);m(o===!1?e:0),b(),p()}function m(_){f=t.getPointAt(_/e,f);const x=a.normals[_],P=a.binormals[_];for(let T=0;T<=s;T++){const A=T/s*Math.PI*2,C=Math.sin(A),E=-Math.cos(A);l.x=E*x.x+C*P.x,l.y=E*x.y+C*P.y,l.z=E*x.z+C*P.z,l.normalize(),h.push(l.x,l.y,l.z),r.x=f.x+i*l.x,r.y=f.y+i*l.y,r.z=f.z+i*l.z,u.push(r.x,r.y,r.z)}}function p(){for(let _=1;_<=e;_++)for(let x=1;x<=s;x++){const P=(s+1)*(_-1)+(x-1),T=(s+1)*_+(x-1),A=(s+1)*_+x,C=(s+1)*(_-1)+x;g.push(P,T,C),g.push(T,A,C)}}function b(){for(let _=0;_<=e;_++)for(let x=0;x<=s;x++)c.x=_/e,c.y=x/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new $l(new Cu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class er extends qi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bh extends qi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lM extends Am{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class zm extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class cM extends zm{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const cf=new ne,yp=new D,bp=new D;class fM{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fh,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;yp.setFromMatrixPosition(t.matrixWorld),e.position.copy(yp),bp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bp),e.updateMatrixWorld(),cf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(cf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class uM extends fM{constructor(){super(new _m(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hM extends zm{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new uM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class dM{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Mp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Mp();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Mp(){return performance.now()}const Sp=new ne;class pM{constructor(t,e,i=0,s=1/0){this.ray=new pr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new lh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sp),this}intersectObject(t,e=!0,i=[]){return Lu(t,this,i,e),i.sort(wp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Lu(t[s],this,i,e);return i.sort(wp),i}}function wp(n,t){return n.distance-t.distance}function Lu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let a=0,r=o.length;a<r;a++)Lu(o[a],t,e,!0)}}class jo{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(nn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class mM extends so{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ju}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ju);const Ep={type:"change"},Mh={type:"start"},Om={type:"end"},al=new pr,Tp=new os,gM=Math.cos(70*px.DEG2RAD),We=new D,yn=2*Math.PI,Se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ff=1e-6;class vM extends mM{constructor(t,e=null){super(t,e),this.state=Se.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:ls.ROTATE,TWO:ls.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new wi,this._lastTargetPosition=new D,this._quat=new wi().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jo,this._sphericalDelta=new jo,this._scale=1,this._panOffset=new D,this._rotateStart=new Et,this._rotateEnd=new Et,this._rotateDelta=new Et,this._panStart=new Et,this._panEnd=new Et,this._panDelta=new Et,this._dollyStart=new Et,this._dollyEnd=new Et,this._dollyDelta=new Et,this._dollyDirection=new D,this._mouse=new Et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_M.bind(this),this._onPointerDown=xM.bind(this),this._onPointerUp=yM.bind(this),this._onContextMenu=AM.bind(this),this._onMouseWheel=SM.bind(this),this._onKeyDown=wM.bind(this),this._onTouchStart=EM.bind(this),this._onTouchMove=TM.bind(this),this._onMouseDown=bM.bind(this),this._onMouseMove=MM.bind(this),this._interceptControlDown=CM.bind(this),this._interceptControlUp=RM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ep),this.update(),this.state=Se.NONE}update(t=null){const e=this.object.position;We.copy(e).sub(this.target),We.applyQuaternion(this._quat),this._spherical.setFromVector3(We),this.autoRotate&&this.state===Se.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=yn:i>Math.PI&&(i-=yn),s<-Math.PI?s+=yn:s>Math.PI&&(s-=yn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=a!=this._spherical.radius}if(We.setFromSpherical(this._spherical),We.applyQuaternion(this._quatInverse),e.copy(this.target).add(We),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const r=We.length();a=this._clampDistance(r*this._scale);const l=r-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const r=new D(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),a=We.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(al.origin.copy(this.object.position),al.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(al.direction))<gM?this.object.lookAt(this.target):(Tp.setFromNormalAndCoplanarPoint(this.object.up,this.target),al.intersectPlane(Tp,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>ff||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ff||this._lastTargetPosition.distanceToSquared(this.target)>ff?(this.dispatchEvent(Ep),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?yn/60*this.autoRotateSpeed*t:yn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){We.setFromMatrixColumn(e,0),We.multiplyScalar(-t),this._panOffset.add(We)}_panUp(t,e){this.screenSpacePanning===!0?We.setFromMatrixColumn(e,1):(We.setFromMatrixColumn(e,0),We.crossVectors(this.object.up,We)),We.multiplyScalar(t),this._panOffset.add(We)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;We.copy(s).sub(this.target);let o=We.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,a=i.width,r=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(o/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(a,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function xM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function _M(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function yM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Om),this.state=Se.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function bM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Se.DOLLY;break;case $i.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Se.ROTATE}break;case $i.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Se.PAN}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(Mh)}function MM(n){switch(this.state){case Se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function SM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Se.NONE||(n.preventDefault(),this.dispatchEvent(Mh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Om))}function wM(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function EM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ls.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Se.TOUCH_ROTATE;break;case ls.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Se.TOUCH_PAN;break;default:this.state=Se.NONE}break;case 2:switch(this.touches.TWO){case ls.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Se.TOUCH_DOLLY_PAN;break;case ls.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Se.TOUCH_DOLLY_ROTATE;break;default:this.state=Se.NONE}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(Mh)}function TM(n){switch(this._trackPointer(n),this.state){case Se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Se.NONE}}function AM(n){this.enabled!==!1&&n.preventDefault()}function CM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function RM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class PM extends vM{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:$i.PAN,MIDDLE:$i.DOLLY,RIGHT:$i.ROTATE},this.touches={ONE:ls.PAN,TWO:ls.DOLLY_ROTATE}}}class Os extends $e{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new Et(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}}const Po=new D,Ap=new ne,Cp=new ne,Rp=new D,Pp=new D;class LM{constructor(t={}){const e=this;let i,s,o,a;const r={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:i,height:s}},this.render=function(g,v){g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),Ap.copy(v.matrixWorldInverse),Cp.multiplyMatrices(v.projectionMatrix,Ap),f(g,g,v),d(g)},this.setSize=function(g,v){i=g,s=v,o=i/2,a=s/2,l.style.width=g+"px",l.style.height=v+"px"};function c(g){g.isCSS2DObject&&(g.element.style.display="none");for(let v=0,m=g.children.length;v<m;v++)c(g.children[v])}function f(g,v,m){if(g.visible===!1){c(g);return}if(g.isCSS2DObject){Po.setFromMatrixPosition(g.matrixWorld),Po.applyMatrix4(Cp);const p=Po.z>=-1&&Po.z<=1&&g.layers.test(m.layers)===!0,b=g.element;b.style.display=p===!0?"":"none",p===!0&&(g.onBeforeRender(e,v,m),b.style.transform="translate("+-100*g.center.x+"%,"+-100*g.center.y+"%)translate("+(Po.x*o+o)+"px,"+(-Po.y*a+a)+"px)",b.parentNode!==l&&l.appendChild(b),g.onAfterRender(e,v,m));const _={distanceToCameraSquared:u(m,g)};r.objects.set(g,_)}for(let p=0,b=g.children.length;p<b;p++)f(g.children[p],v,m)}function u(g,v){return Rp.setFromMatrixPosition(g.matrixWorld),Pp.setFromMatrixPosition(v.matrixWorld),Rp.distanceToSquared(Pp)}function h(g){const v=[];return g.traverseVisible(function(m){m.isCSS2DObject&&v.push(m)}),v}function d(g){const v=h(g).sort(function(p,b){if(p.renderOrder!==b.renderOrder)return b.renderOrder-p.renderOrder;const _=r.objects.get(p).distanceToCameraSquared,x=r.objects.get(b).distanceToCameraSquared;return _-x}),m=v.length;for(let p=0,b=v.length;p<b;p++)v[p].element.style.zIndex=m-p}}}function DM(n,{mobile:t}){const e=new T2({antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.6:2)),e.setClearColor(0,0),e.shadowMap.enabled=!t,e.shadowMap.type=K0,n.appendChild(e.domElement);const i=new LM;i.domElement.className="labels",n.appendChild(i.domElement);const s=new A2;s.fog=new hh(13625855,170,380);const o=new Rn(34,1,.5,2600);o.position.set(10,150,160);const a=new PM(o,e.domElement);a.enableDamping=!0,a.dampingFactor=.08,a.minDistance=6,a.maxDistance=230,a.minPolarAngle=.18,a.maxPolarAngle=1.3,a.zoomToCursor=!0,a.zoomSpeed=1.1,a.target.set(4,0,2);const r=new cM(14085375,10259050,1.25);s.add(r);const l=new hM(16773596,2.5);l.castShadow=!t,l.shadow.mapSize.set(t?2048:4096,t?2048:4096),l.shadow.bias=-5e-4,l.shadow.normalBias=.03,l.shadow.camera.near=1,l.shadow.camera.far=400,s.add(l,l.target);const c=new D(.45,.8,.4).normalize(),f={left:0,bottom:0,top:0};let u=1,h=1;function d(){const F=n.clientWidth||window.innerWidth,q=n.clientHeight||window.innerHeight;(F!==u||q!==h)&&(u=F,h=q,e.setSize(u,h),i.setSize(u,h)),g()}function g(){const F=f.bottom-f.top,q=u+f.left,G=h+Math.abs(F);o.aspect=q/G,f.left||F?o.setViewOffset(q,G,0,Math.max(0,F),u,h):o.clearViewOffset(),o.updateProjectionMatrix()}function v(F,q,G=0){return Math.abs(F-f.left)<1&&Math.abs(q-f.bottom)<1&&Math.abs(G-f.top)<1?!1:(f.left=F,f.bottom=q,f.top=G,g(),!0)}window.addEventListener("resize",d),d();const m=matchMedia("(prefers-reduced-motion: reduce)").matches;let p=null;const b=new jo,_=new D;function x({target:F,dist:q,polar:G,azim:k},N=1.4){const dt=a.target.clone();_.copy(o.position).sub(dt),b.setFromVector3(_);const K={r:b.radius,phi:b.phi,theta:b.theta};let Y=k??K.theta,Lt=Y-K.theta;Lt=((Lt+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,Y=K.theta+Lt,p={t:0,dur:m?Math.min(N,.5):N,t0:dt,t1:F.clone(),from:K,to:{r:q??K.r,phi:G??K.phi,theta:Y},follow:null},a.enabled=!1,a.enableDamping=!1,a.maxDistance=1/0}function P(F){p&&(p.follow=F)}function T(F){if(!p)return;p.t+=F/p.dur;const q=pv(ye(p.t,0,1)),G=p.follow?p.follow():p.t1;a.target.lerpVectors(p.t0,G,q);const k=m?0:Math.sin(q*Math.PI)*Math.min(12,p.t0.distanceTo(G)*.12);b.set(p.from.r+(p.to.r-p.from.r)*q+k,p.from.phi+(p.to.phi-p.from.phi)*q,p.from.theta+(p.to.theta-p.from.theta)*q),o.position.setFromSpherical(b).add(a.target),o.lookAt(a.target),p.t>=1&&(a.maxDistance=Math.max(230,p.to.r*1.25),p=null,a.enabled=!0,a.enableDamping=!0)}const A=new D(4,0,2),C=30;e.shadowMap.autoUpdate=!1;const E=l.shadow.camera;E.left=-75,E.right=75,E.top=75,E.bottom=-75,E.near=1,E.far=420,E.updateProjectionMatrix();function S(F){c.copy(F).normalize(),l.position.copy(c).multiplyScalar(200).add(A),l.target.position.copy(A),l.target.updateMatrixWorld(),e.shadowMap.needsUpdate=!0}S(c);function L(F){const q=Math.round(F.x/C)*C,G=Math.round(F.z/C)*C;q===A.x&&G===A.z||(A.set(q,0,G),S(c))}let H=o.near;function $(F){const q=ye(F*.02,.2,5),G=Math.max(2600,F*2);(Math.abs(q-H)/H>.08||Math.abs(G-o.far)>50)&&(o.near=q,o.far=G,o.updateProjectionMatrix(),H=q)}return{renderer:e,labels:i,scene:s,camera:o,controls:a,hemi:r,sun:l,sunDir:c,resize:d,setInsets:v,flyTo:x,follow:P,setSun:S,size:()=>({W:u,H:h}),insets:()=>({...f}),update(F){T(F),a.update(),$(o.position.distanceTo(a.target)),L(a.target)},render(){e.render(s,o),i.render(s,o)}}}function Fm(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},a={},r=n[0].morphTargetsRelative,l=new ue;let c=0;for(let f=0;f<n.length;++f){const u=n[f];let h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(r!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(e){let f=0;const u=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+f);f+=n[h].attributes.position.count}l.setIndex(u)}for(const f in o){const u=Lp(o[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(const f in a){const u=a[f][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let v=0;v<a[f].length;++v)d.push(a[f][v][h]);const g=Lp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}return l}function Lp(n){let t,e,i,s=-1,o=0;for(let c=0;c<n.length;++c){const f=n[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=f.count*e}const a=new t(o),r=new ee(a,e,i);let l=0;for(let c=0;c<n.length;++c){const f=n[c];if(f.isInterleavedBufferAttribute){const u=l/e;for(let h=0,d=f.count;h<d;h++)for(let g=0;g<e;g++){const v=f.getComponent(h,g);r.setComponent(h+u,g,v)}}else a.set(f.array,l);l+=f.count*e}return s!==void 0&&(r.gpuType=s),r}const Dp=new Map;function ma(n,t){let e=Dp.get(n);return e||(e=t(),e.deleteAttribute("uv"),Dp.set(n,e)),e}const Ip=()=>ma("box",()=>new Ms(1,1,1).translate(0,.5,0)),IM=(n,t)=>ma(`cyl${n.toFixed(3)}|${t}`,()=>new Yi(n,1,1,t,1).translate(0,.5,0)),UM=n=>ma(`cylc${n}`,()=>new Yi(1,1,1,n,1)),kM=n=>ma(`ball${n}`,()=>new lc(1,n)),NM=()=>ma("gable",()=>{const n=[-.5,0,-.5],t=[-.5,0,.5],e=[-.5,1,0],i=[.5,0,-.5],s=[.5,0,.5],o=[.5,1,0],a=[],r=(c,f,u)=>a.push(...c,...f,...u);r(n,t,e),r(i,o,s),r(t,s,o),r(t,o,e),r(n,e,o),r(n,o,i),r(n,i,s),r(n,s,t);const l=new ue;return l.setAttribute("position",new Kt(a,3)),l.setAttribute("uv",new Kt(new Array(a.length/3*2).fill(0),2)),l.computeVertexNormals(),l}),zM=()=>ma("hip",()=>new Yi(0,Math.SQRT1_2,1,4,1).rotateY(Math.PI/4).translate(0,.5,0)),rl=new ne,Up=new ne,kp=new wi,Np=new kn,zp=new D,Op=new D,Fp=new Map;function OM(n){let t=Fp.get(n);return t||(t=new Ft(n),Fp.set(n,t)),t}class jn{constructor(){this.parts={solid:[],glow:[],neon:[]},this.stack=[new ne],this.marks=[]}point(t,e,i){return new D(t,e,i).applyMatrix4(this.top)}mark(t,e,i,s,o={}){const a=Math.atan2(this.top.elements[8],this.top.elements[10]);return this.marks.push({...o,type:t,pos:this.point(e,i,s),ry:(o.ry||0)+a}),this}get top(){return this.stack[this.stack.length-1]}at(t,e,i,s,o,a=1){return rl.compose(zp.set(t,e,i),kp.setFromEuler(Np.set(0,s||0,0)),Op.set(a,a,a)),this.stack.push(this.top.clone().multiply(rl)),o(),this.stack.pop(),this}add(t,e,i={}){const s=t.index?t.toNonIndexed():t.clone();rl.compose(zp.set(i.x||0,i.y||0,i.z||0),kp.setFromEuler(Np.set(i.rx||0,i.ry||0,i.rz||0,i.order||"XYZ")),Op.set(i.sx??1,i.sy??1,i.sz??1)),Up.multiplyMatrices(this.top,rl),s.applyMatrix4(Up);const o=OM(e),a=s.attributes.position.count,r=new Float32Array(a*3);for(let l=0;l<a;l++)r[l*3]=o.r,r[l*3+1]=o.g,r[l*3+2]=o.b;return s.setAttribute("color",new ee(r,3)),s.attributes.uv&&s.deleteAttribute("uv"),this.parts[i.bucket||"solid"].push(s),this}box(t,e,i,s,o={}){return this.add(Ip(),s,{...o,sx:t,sy:e,sz:i})}cyl(t,e,i,s,o,a={}){const r=Math.max(e,1e-4);return this.add(IM(t/r,s),o,{...a,sx:r,sy:i,sz:r})}cone(t,e,i,s,o={}){return this.cyl(0,t,e,i,s,o)}cylC(t,e,i,s,o={}){return this.add(UM(i),s,{...o,sx:t,sy:e,sz:t})}ball(t,e,i={},s=0){return this.add(kM(s),e,{...i,sx:t*(i.sx??1),sy:t*(i.sy??1),sz:t*(i.sz??1)})}gable(t,e,i,s,o={}){return this.add(NM(),s,{...o,sx:t,sy:e,sz:i})}hip(t,e,i,s,o={}){return this.add(zM(),s,{...o,sx:t,sy:e,sz:i})}geo(t,e,i={}){return t.attributes.normal||t.computeVertexNormals(),this.add(t,e,i)}rod(t,e,i,s,o={}){const a=e[0]-t[0],r=e[1]-t[1],l=e[2]-t[2],c=Math.hypot(a,r,l);if(c<1e-4)return this;const f=Ip().clone().translate(0,-.5,0).scale(i,c,i),u=new D(a,r,l).normalize(),h=new wi().setFromUnitVectors(new D(0,1,0),u);return f.applyQuaternion(h).translate((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),this.add(f,s,o)}build(){const t={};for(const[e,i]of Object.entries(this.parts))i.length&&(t[e]=Fm(i,!1),i.forEach(s=>s.dispose()));return t.marks=this.marks,this.parts={solid:[],glow:[],neon:[]},this.marks=[],t}}const Sn={solid:new er({vertexColors:!0,flatShading:!0,roughness:.86,metalness:.02}),glow:new Un({vertexColors:!0}),neon:new Un({vertexColors:!0})},pe={uTime:{value:0},uNight:{value:0},uRain:{value:0},uPointScale:{value:800},uFade:{value:new Et(170,380)}},FM=new Ft(.17,.2,.26),$M=new Ft(1,1,1);function BM(n,t=0){Sn.glow.color.copy(FM).lerp($M,n);const e=.68+.32*n;Sn.neon.color.setRGB(e,e,e),Sn.solid.roughness=.86-t*.3,Sn.solid.metalness=.02+t*.1,pe.uNight.value=n,pe.uRain.value=t}const uf=new Ft,ll={h:0,s:0,l:0};function De(n,t){return uf.set(n).getHSL(ll),uf.setHSL(ll.h,ll.s,Math.max(0,Math.min(1,ll.l+t))),`#${uf.getHexString()}`}function $p(){return ch.clone(Pt.fog)}const Bp={surface:new Oe({uniforms:{...$p(),uTime:pe.uTime,uNight:pe.uNight,uRain:pe.uRain,uDay:{value:new Ft("#4cb2e4")},uDeep:{value:new Ft("#2a86c4")},uDark:{value:new Ft("#132a4a")},uGlint:{value:new Ft("#ffc978")}},vertexShader:`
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
      }`,transparent:!0,fog:!0}),fall:new Oe({uniforms:{...$p(),uTime:pe.uTime,uNight:pe.uNight},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:$n,fog:!0})},je=Math.PI,ae={tile:["#e9dcc5","#d8c6a5","#cfd6d0","#e8cfc4","#d4d9c2","#efe6d8","#c7bda8","#bfc9cf","#e4d3b4","#d9c9b8","#c9d4c0"],iron:["#e6e6e2","#b9c0c4","#8a5a3c","#d9d2c3","#6f7b83"],sheet:["#3d7fb8","#e8e4da","#5aa7a0","#a8502f","#7aa0c8","#d6d0c0","#8fb3a0"],scooter:["#ece8df","#c8102e","#1f4e9c","#2b2b2b","#9fd3c7","#f2c14e","#7d8b99","#ffffff","#e98fa4","#6b8e5a","#d9d9d9"],awning:[["#d7262e","#f4efe6"],["#1f4e9c","#f4efe6"],["#1e7a46","#f4efe6"],["#f2a516","#fff6dd"],["#7b4b94","#efe6f4"]],stool:["#d7262e","#2a6fdb","#f2c14e","#2fa36b","#d7262e"],lit:["#ffd98a","#ffe7b0","#fff1cf","#cfe6ff","#ffcf8a","#ffe0a3"],shirt:["#e74c3c","#3498db","#f1c40f","#2ecc71","#ecf0f1","#34495e","#e67e22","#9b59b6","#1abc9c","#f5b7b1","#95a5a6"],leaf:["#4f9a43","#5aa64a","#3f8a3d","#68ad4f","#4a8f52"]},Bl="#34445e";function ga(n,t,e,i,s,o,a,r={}){const l=a()<(r.litRate??.68);n.box(s,o,.03,l?mt(a,ae.lit):Bl,{x:t,y:e,z:i,bucket:"glow"}),r.sill!==!1&&n.box(s+.08,.04,.07,r.sillColor||"#e2ddd2",{x:t,y:e-.04,z:i+.02})}function fc(n,t,e,i,s,o,a,r){n.box(s+.05,.04,.15,a,{x:t,y:e-.03,z:i+.15/2}),n.box(s+.05,.035,.15,a,{x:t,y:e+o-.01,z:i+.15/2});for(const f of[-1,1])n.box(.03,o,.03,a,{x:t+f*(s/2+.01),y:e,z:i+.15});const c=Math.max(2,Math.round(s/.2));for(let f=1;f<c;f++)n.box(.014,o,.014,a,{x:t-s/2+f*s/c,y:e,z:i+.15});n.box(s,.014,.014,a,{x:t,y:e+o*.55,z:i+.15}),r&&r()<.35&&n.ball(.07,mt(r,ae.leaf),{x:t+(r()-.5)*s*.6,y:e+.06,z:i+.15*.6})}function Sh(n,t,e,i,s=0){n.at(t,e,i,s,()=>{n.box(.34,.24,.18,"#ebe8e1",{z:.09}),n.cylC(.075,.02,8,"#4a4f55",{rx:je/2,x:-.04,y:.12,z:.185}),n.box(.3,.025,.2,"#8d949b",{y:-.025,z:.1})})}function wh(n,t,e,i,s,o){n.box(s,.01,.01,"#bdbdbd",{x:t,y:e,z:i});const a=Math.max(2,Math.floor(s/.15));for(let r=0;r<a;r++){if(o()<.3)continue;const l=.13+o()*.1;n.box(.1,l,.015,mt(o,ae.shirt),{x:t-s/2+(r+.5)*(s/a),y:e-l,z:i})}}function Eh(n,t,e,i,s){n.box(t,.18,.07,s,{y:i,z:e/2-.07/2}),n.box(t,.18,.07,s,{y:i,z:-e/2+.07/2}),n.box(.07,.18,e,s,{y:i,x:t/2-.07/2}),n.box(.07,.18,e,s,{y:i,x:-t/2+.07/2})}function Th(n,t,e,i,s){if(s()<.55){for(const[o,a]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.box(.035,.28,.035,"#7d848b",{x:t+o*.15,y:e,z:i+a*.15});n.cyl(.22,.22,.46,10,"#cfd4d8",{x:t,y:e+.28,z:i}),n.cyl(.08,.22,.08,10,"#e1e5e8",{x:t,y:e+.74,z:i})}else n.box(.46,.05,.46,"#8a8f94",{x:t,y:e,z:i}),n.cyl(.2,.23,.44,10,mt(s,["#d8c27a","#4a90c8","#e5e1d5"]),{x:t,y:e+.05,z:i}),n.cyl(.09,.2,.09,10,"#efe9d9",{x:t,y:e+.49,z:i})}function $m(n,t,e,i,s,o,a){const r=mt(a,["#d9d6cf","#c4cdd3","#e6e1d4","#cfd8d2"]),l=mt(a,ae.sheet),c=.62;n.box(s,c,o,r,{x:t,y:e,z:i}),n.gable(s+.14,.24,o+.16,l,{x:t,y:e+c,z:i}),n.box(s*.36,.2,.03,a()<.55?"#ffe2a0":Bl,{x:t-s*.18,y:e+.26,z:i+o/2+.01,bucket:"glow"})}function HM(n,t,e,i){n.box(.5,.04,.42,"#24324a",{x:t,y:e+.18,z:i,rx:-.5}),n.cylC(.07,.5,8,"#eeeeee",{x:t,y:e+.36,z:i-.18,rz:je/2}),n.box(.04,.3,.04,"#888",{x:t-.2,y:e,z:i-.15}),n.box(.04,.3,.04,"#888",{x:t+.2,y:e,z:i-.15})}function uc(n,t,e,i,s){const o=s();if(o<.55)$m(n,-t*.12,i,-e*.12,t*.58,e*.5,s);else if(o<.8)for(let a=0;a<4;a++){const r=-t/2+.35+a*.3;n.box(.24,.12,.18,"#f2f2f2",{x:r,y:i,z:-e*.25}),n.ball(.11,mt(s,ae.leaf),{x:r,y:i+.17,z:-e*.25,sy:.7})}Th(n,t*.27,i,e*.2,s),s()<.35&&HM(n,-t*.25,i,e*.28)}function hc(n,t,e,i,s,o={}){n.at(t,o.y||0,e,i,()=>{n.cylC(.07,.05,8,"#1e1e1e",{rz:je/2,y:.07,z:.19}),n.cylC(.07,.05,8,"#1e1e1e",{rz:je/2,y:.07,z:-.19}),n.box(.15,.06,.3,De(s,-.12),{y:.09}),n.box(.17,.15,.22,s,{y:.11,z:-.13}),n.box(.15,.04,.22,"#1d1d1d",{y:.26,z:-.12}),n.box(.16,.24,.06,s,{y:.09,z:.21,rx:-.22}),n.box(.24,.025,.025,"#2a2a2a",{y:.33,z:.23}),n.box(.07,.05,.03,"#fff6d6",{y:.27,z:.27,bucket:"glow"}),o.helmet&&n.ball(.06,o.helmet,{y:.33,z:-.14})})}function cl(n,t,e,i,s,o=.75,a=0){for(let l=t;l<=e;l+=.24)s()>o||hc(n,l+(s()-.5)*.05,i+(s()-.5)*.06,a+(s()-.5)*.18,mt(s,ae.scooter),{helmet:s()<.3?mt(s,["#f5f5f5","#e63946","#1d3557","#ffb703"]):null})}function tn(n,t,e,i,s="round",o=1){if(s==="palm"){const l=(2.5+i()*.9)*o;n.cyl(.055*o,.085*o,l,6,"#a39782",{x:t,z:e});const c=mt(i,["#3f8f3a","#4c9a3f","#2f7d3a"]);for(let f=0;f<7;f++){const u=f/7*je*2+i()*.5;n.box(.13*o,.03*o,.85*o,c,{x:t+Math.sin(u)*.33*o,y:l-.08*o,z:e+Math.cos(u)*.33*o,ry:u,rx:.42,order:"YXZ"})}n.ball(.1*o,"#6b5a3a",{x:t,y:l-.05,z:e});return}if(s==="banyan"){n.cyl(.2*o,.3*o,1.3*o,7,"#7b6a55",{x:t,z:e});for(let l=0;l<5;l++){const c=i()*je*2,f=(.5+i()*.7)*o;n.box(.025,1.4*o,.025,"#8c7a62",{x:t+Math.sin(c)*f,z:e+Math.cos(c)*f})}for(let l=0;l<6;l++){const c=l/6*je*2;n.ball((.75+i()*.3)*o,mt(i,ae.leaf),{x:t+Math.sin(c)*.75*o,y:(1.55+i()*.35)*o,z:e+Math.cos(c)*.75*o,sy:.7})}n.ball(.95*o,mt(i,ae.leaf),{x:t,y:1.95*o,z:e,sy:.7});return}if(s==="cone"){n.cyl(.05*o,.07*o,.4*o,5,"#6d5a43",{x:t,z:e}),n.cone(.42*o,.8*o,7,"#2f6f45",{x:t,y:.3*o,z:e}),n.cone(.32*o,.6*o,7,"#367a4c",{x:t,y:.75*o,z:e});return}const a=(.75+i()*.3)*o;n.cyl(.045*o,.07*o,a,6,"#76644d",{x:t,z:e});const r=mt(i,ae.leaf);n.ball(.42*o,r,{x:t,y:a+.25*o,z:e,sy:.85}),n.ball(.3*o,De(r,.06),{x:t+.2*o,y:a+.45*o,z:e-.1*o}),n.ball(.28*o,De(r,-.05),{x:t-.18*o,y:a+.4*o,z:e+.12*o})}function Bm(n,t,e,i,s=1){n.ball(.22*s,mt(i,ae.leaf),{x:t,y:.12*s,z:e,sy:.75})}function VM(n,t,e,i=0){n.at(t,0,e,i,()=>{n.cyl(.03,.045,1.95,6,"#59606a"),n.box(.035,.035,.5,"#59606a",{y:1.92,z:-.22}),n.box(.13,.05,.22,"#3a3f45",{y:1.86,z:-.45}),n.box(.1,.02,.17,"#fff3c4",{y:1.845,z:-.45,bucket:"neon"}),n.mark("halo",0,1.8,-.45,{color:"#ffd98a",size:1.7}),n.mark("pool",0,.03,-.45,{r:1.35,color:"#ffcb6b"})})}function GM(n,t,e){n.cyl(.045,.065,2.6,6,"#8d8a82",{x:t,z:e}),n.box(.7,.04,.05,"#6c6a64",{x:t,y:2.38,z:e}),n.box(.48,.04,.05,"#6c6a64",{x:t,y:2.18,z:e}),n.cyl(.08,.08,.22,8,"#7d8278",{x:t+.13,y:1.75,z:e})}function Ba(n,t,e,i=.22,s="#1f1f1f"){const o=[(t[0]+e[0])/2,(t[1]+e[1])/2-i,(t[2]+e[2])/2];n.rod(t,o,.012,s),n.rod(o,e,.012,s)}function Zs(n,t,e,i=0,s="#8b5e3c"){n.at(t,0,e,i,()=>{n.box(.6,.04,.2,s,{y:.2}),n.box(.6,.16,.035,s,{y:.24,z:-.09});for(const o of[-1,1])n.box(.04,.2,.18,"#555",{x:o*.25})}),n.mark("sit",t,.2,e,{ry:i,seat:"bench"})}function Mi(n,t,e,i,s={}){s.round??i()<.5?n.cyl(.32,.32,.03,10,s.top||"#e9e4d8",{x:t,y:.34,z:e}):n.box(.55,.03,.42,s.top||"#e9e4d8",{x:t,y:.34,z:e}),n.box(.04,.34,.04,"#8a8a8a",{x:t,z:e});const a=s.n||4;for(let r=0;r<a;r++){const l=r/a*je*2+.4,c=t+Math.sin(l)*.42,f=e+Math.cos(l)*.42;n.cyl(.07,.085,.19,6,s.stool||mt(i,ae.stool),{x:c,z:f}),n.mark("sit",c,.19,f,{ry:l+je,seat:"stool",shop:s.shop})}}function bn(n,t,e,i,s="#d7262e",o=1){n.ball(.15*o,s,{x:t,y:e,z:i,sy:1.2,bucket:"neon"},1),n.cyl(.07*o,.07*o,.05*o,6,"#d9a520",{x:t,y:e+.16*o,z:i}),n.cyl(.07*o,.07*o,.05*o,6,"#d9a520",{x:t,y:e-.21*o,z:i}),n.box(.02*o,.12*o,.02*o,"#d9a520",{x:t,y:e-.33*o,z:i}),n.mark("halo",t,e,i,{color:s==="#f4efe6"?"#ffe9c2":"#ff6a4a",size:1.15*o})}function Hn(n,t,e,i,s,o={}){const a=o.sag??.3;Ba(n,t,e,a,"#2a2a2a");for(let r=1;r<=i;r++){const l=r/(i+1),c=t[0]+(e[0]-t[0])*l,f=t[2]+(e[2]-t[2])*l,u=t[1]+(e[1]-t[1])*l-a*4*l*(1-l);if(o.bulbs){const h=o.colors?mt(s,o.colors):"#ffe3a1";n.ball(.045,h,{x:c,y:u-.05,z:f,bucket:"neon"}),r%2===0&&n.mark("halo",c,u-.05,f,{color:h,size:.6})}else{const h=o.colors?o.colors[r%o.colors.length]:"#d7262e";bn(n,c,u-.25*(o.s||.6),f,h,o.s||.6)}}}function Ah(n,t,e,i,s,o,a){const r=Math.max(3,Math.round(s/.24));for(let l=0;l<r;l++)n.box(s/r+.002,.03,o,a[l%2],{x:t-s/2+(l+.5)*(s/r),y:e,z:i,rx:.32});n.box(s,.1,.02,a[0],{x:t,y:e-.1-o*.16,z:i+o/2-.02})}function No(n,t,e,i,s,o={}){n.at(t,0,e,i,()=>{n.box(.9,.52,.45,"#c3c9ce",{y:.1}),n.box(.84,.22,.38,o.glass||"#fff1c4",{y:.62,bucket:"glow"}),n.box(.9,.03,.45,"#9aa0a6",{y:.84}),n.box(.9,.06,.02,o.trim||"#d7262e",{y:.5,z:.235});for(const a of[-1,1])n.cylC(.09,.04,8,"#262626",{x:a*.33,y:.09,z:.24,rz:je/2});n.cyl(.13,.13,.32,8,"#3d6fb6",{x:.55,z:-.1}),o.umbrella!==!1&&(n.cyl(.018,.018,1.15,4,"#777",{x:-.4,y:.6}),n.cone(.75,.28,8,o.umbrella||mt(s,["#d7262e","#1f4e9c","#f2a516","#2a9d8f","#e76f51"]),{x:-.4,y:1.62})),n.ball(.045,"#fff3c4",{y:1.08,z:.05,bucket:"neon"}),n.mark("halo",0,1.08,.05,{color:"#ffd27a",size:1.3}),n.mark("pool",0,.03,.3,{r:.9,color:"#ffcf7a"}),n.mark("steam",.15,.95,0,{shop:o.shop})})}function Hp(n,t,e,i,s={}){n.box(1.1,.55,.38,"#c6ccd1",{x:t,z:e}),n.box(1.12,.03,.4,"#a1a8ae",{x:t,y:.55,z:e}),n.cyl(.17,.15,.24,10,"#9ea4aa",{x:t-.28,y:.58,z:e}),n.cyl(.14,.14,.12,10,"#d7c9a4",{x:t+.22,y:.58,z:e}),n.box(.4,.18,.3,s.glass||"#fff1c4",{x:t+.22,y:.7,z:e,bucket:"glow"}),n.mark("steam",t-.28,.85,e,{shop:s.shop})}function WM(n,t,e,i){const s=["#2e7d32","#c62828","#f9a825"];for(let o=0;o<4;o++)n.box(.32,.18,.24,mt(i,s),{x:t+o%2*.02,y:o*.18,z:e})}function Vp(n,t,e,i,s){n.at(t,0,e,i,()=>{n.box(.5,.5,.5,mt(s,["#ff5fa2","#3fa7ff","#ffcf3f"])),n.box(.46,.55,.46,"#dff4ff",{y:.5,bucket:"glow"}),n.box(.5,.12,.5,"#f4f4f4",{y:1.05});for(let o=0;o<6;o++)n.ball(.06,mt(s,["#ff8fab","#ffd166","#06d6a0","#118ab2","#ef476f"]),{x:(s()-.5)*.3,y:.58,z:(s()-.5)*.3,bucket:"neon"});n.mark("halo",0,.8,.3,{color:"#ff7ad9",size:1.2})})}function Gp(n,t,e,i="#c99a6b"){n.cyl(.24,.18,.75,12,"#f3efe6",{x:t,z:e}),n.cyl(.215,.17,.6,12,i,{x:t,y:.03,z:e});for(let s=0;s<6;s++)n.ball(.045,"#2b1a12",{x:t+Math.sin(s)*.1,y:.1,z:e+Math.cos(s)*.1+.12});n.ball(.24,"#f7f3ea",{x:t,y:.75,z:e,sy:.35}),n.cyl(.03,.03,.5,6,"#e63946",{x:t+.06,y:.72,z:e,rz:-.25})}function Hm(n,t,e,i,s,o="#1f2a44"){for(let r=0;r<3;r++)n.box(s/3-.03,.32,.015,o,{x:t-s/2+(r+.5)*(s/3),y:e,z:i})}function XM(n,t,e,i,s=.9){for(let o=e+.1;o<i-.05;o+=.24)n.box(s,.012,.12,"#f4f4ee",{x:t,y:.02,z:o})}function Wp(n,t,e,i,s,o,a,r=0){const l=mt(a,ae.tile),c=mt(a,ae.iron),f=1.15,u=1,h=f+(o-1)*u;return n.at(t,0,e,r,()=>{n.box(i,h,s,l),n.box(.6,.95,.03,"#7c848c",{x:-i*.25,z:s/2+.01}),n.box(.55,.45,.03,a()<.5?"#ffe2a0":Bl,{x:i*.22,y:.4,z:s/2+.01,bucket:"glow"});const d=2;for(let g=1;g<o;g++){const v=f+(g-1)*u+.28;n.box(i+.02,.05,s+.02,De(l,-.1),{y:f+(g-1)*u-.025});for(let m=0;m<d;m++){const p=-i/2+i*(m+.5)/d,b=i/d*.56;ga(n,p,v,s/2+.01,b,.46,a),a()<.75?fc(n,p,v,s/2+.01,b+.05,.5,c,a):a()<.5&&Sh(n,p+b/2+.22,v+.04,s/2,0),a()<.18&&wh(n,p,v+.5,s/2+.18,b,a)}for(const m of[-1,1])n.box(.03,.42,s*.36,a()<.6?mt(a,ae.lit):Bl,{x:m*(i/2+.01),y:v,bucket:"glow"})}n.box(i+.05,.07,s+.05,De(l,-.14),{y:h}),Eh(n,i,s,h+.07,De(l,-.04)),uc(n,i,s,h+.07,a)}),h}function jM(n,t,e,i,s,o,a,r=0){const l=i/o;n.at(t,0,e,r,()=>{for(let c=0;c<o;c++){const f=2+Math.floor(a()*3),u=-i/2+(c+.5)*l,h=mt(a,ae.tile),d=1.15+(f-1)*.95;n.box(l-.04,d,s,h,{x:u}),a()<.5?n.box(l*.7,.85,.03,"#8f969c",{x:u,z:s/2+.01}):n.box(l*.7,.8,.03,mt(a,ae.lit),{x:u,z:s/2+.01,bucket:"glow"});for(let g=1;g<f;g++){const v=1.15+(g-1)*.95+.26;ga(n,u,v,s/2+.01,l*.5,.42,a),a()<.7&&fc(n,u,v,s/2+.01,l*.55,.46,mt(a,ae.iron),a)}n.box(l-.02,.06,s+.03,De(h,-.14),{x:u,y:d}),a()<.6?Th(n,u+.1,d+.06,-s*.15,a):a()<.7&&$m(n,u,d+.06,-s*.1,l*.7,s*.55,a)}})}function qo(n,t,e,i,s,o,a,r={}){const l=r.h||o*.4,c=r.ridge||"#e0a526";n.gable(s,l,o,a,{x:t,y:e,z:i}),n.box(s*.9,.09,.11,c,{x:t,y:e+l-.03,z:i});for(const f of[-1,1])n.box(.48,.07,.1,c,{x:t+f*(s*.45+.16),y:e+l+.05,z:i,rz:f*.55}),n.box(.14,.05,.09,c,{x:t+f*(s*.45+.38),y:e+l+.2,z:i,rz:f*1});n.ball(.1,"#e8453c",{x:t,y:e+l+.12,z:i}),n.box(.08,.12,.08,c,{x:t,y:e+l+.02,z:i});for(const f of[-1,1])n.box(.36,.09,.06,"#2f9e73",{x:t+f*.34,y:e+l+.06,z:i,rz:-f*.25}),n.box(.12,.12,.06,"#f2c14e",{x:t+f*.54,y:e+l+.12,z:i})}function qM(n,t,e){n.box(.36,.25,.36,"#6d5a3f",{x:t,z:e}),n.cyl(.2,.16,.22,8,"#8a6f45",{x:t,y:.25,z:e}),n.cyl(.04,.12,.25,8,"#8a6f45",{x:t,y:.47,z:e}),n.mark("incense",t,.62,e)}function Du(n,t,e,i,s,o=1,a={}){const r=a.roof||mt(s,["#d9822b","#2f8f5b","#d9822b"]);n.at(t,0,e,i,()=>{n.box(3,.18,2.4,"#b6a691",{z:.1}),n.box(2.5,1.15,1.5,"#d8c8b0",{y:.18,z:-.2}),n.box(2.3,.12,.05,"#2f9e73",{y:1.2,z:.56});for(const l of[-1.05,-.38,.38,1.05])n.cyl(.07,.07,1.12,8,"#b3261e",{x:l,y:.18,z:.72});n.box(.86,.86,.05,"#a51c1c",{y:.18,z:.57}),n.box(.04,.86,.06,"#e0a526",{y:.18,z:.6});for(const l of[-1,1])n.box(.42,.62,.05,"#a51c1c",{x:l*.78,y:.24,z:.57});qo(n,0,1.3,.05,3.1,1.95,r,{h:.68}),qo(n,0,1,.95,2,.55,r,{h:.24}),bn(n,-.62,1,1,"#d7262e",.85),bn(n,.62,1,1,"#d7262e",.85),qM(n,0,1.75);for(let l=0;l<3;l++)n.mark("stand",-.6+l*.6,.18,1.45+l%2*.25,{ry:je})},o)}function YM(n,t,e,i,s){n.at(t,0,e,i,()=>{n.box(1,.12,.9,"#b6a691"),n.box(.72,.62,.55,"#c4372a",{y:.12,z:-.1}),n.box(.34,.4,.03,"#ffcf7a",{y:.2,z:.19,bucket:"glow"}),qo(n,0,.74,-.05,1,.8,"#d9822b",{h:.3}),bn(n,-.3,.62,.3,"#d7262e",.55),bn(n,.3,.62,.3,"#d7262e",.55),n.box(.16,.14,.12,"#6d5a3f",{y:.12,z:.32}),n.mark("incense",0,.3,.32),tn(n,1,-.25,s,"banyan",.62),n.box(.5,.03,.34,"#8b5e3c",{x:.95,y:.3,z:.65}),n.box(.04,.3,.04,"#5c4030",{x:.95,z:.65});for(const[o,a,r]of[[.6,.65,je/2],[1.3,.65,-je/2]])n.cyl(.07,.08,.18,6,"#2a6fdb",{x:o,z:a}),n.mark("sit",o,.18,a,{ry:r,seat:"stool",elder:!0})})}function ZM(n,t,e,i,s){n.at(t,0,e,i,()=>{n.box(2.5,1.2,1.7,"#f4f4f0"),n.box(2.36,.82,.03,"#eef8ff",{y:.12,z:.86,bucket:"glow"}),n.box(2.54,.13,.05,"#2a6fdb",{y:1,z:.86}),n.box(2.54,.05,.05,"#7fd1ff",{y:.95,z:.86}),n.box(.5,.25,.05,"#ffffff",{x:.85,y:1.22,z:.82,bucket:"neon"}),n.box(2.6,.06,1.85,"#d9d9d4",{y:1.2}),n.mark("pool",0,.03,1.2,{r:1.6,color:"#d8f0ff"}),n.mark("halo",0,.6,.95,{color:"#e8f6ff",size:2.2}),Zs(n,-.7,1.25,je);for(let o=0;o<3;o++)hc(n,.3+o*.25,1.35,je+(s()-.5)*.2,mt(s,ae.scooter));n.box(.22,.4,.22,"#3d8c5c",{x:1.1,z:1}),n.box(.22,.4,.22,"#3b78c2",{x:.85,z:1}),n.mark("stand",-.3,0,1.05,{ry:0})})}function KM(n,t,e,i){n.at(t,0,e,i,()=>{n.box(.95,.025,1.5,"#2b2f36");for(let s=0;s<5;s++)n.box(.9,.012,.12,"#565d66",{y:.02,z:-.5+s*.22});n.box(.07,.42,1.5,"#c9ced3",{x:-.51}),n.box(.07,.42,1.5,"#c9ced3",{x:.51}),n.box(1.09,.42,.07,"#c9ced3",{z:-.75}),n.box(1.25,.05,1.7,"#9fd0ef",{y:1.15,rx:.1});for(const s of[-1,1])n.box(.05,1.18,.05,"#8d949b",{x:s*.58,z:.72});n.box(.06,1.35,.06,"#8d949b",{x:.78,z:.9}),n.box(.3,.3,.06,"#0070bd",{x:.78,y:1.35,z:.9,bucket:"neon"}),n.mark("halo",.78,1.5,.95,{color:"#7cc4ff",size:1}),n.mark("stand",-.2,0,1,{ry:0})})}function Xp(n,t,e,i,s){n.at(t,0,e,i,()=>{n.box(1.3,.04,.5,"#6d7680",{y:1}),n.box(1.2,.9,.03,"#bfe3f7",{y:.08,z:-.22});for(const o of[-1,1])n.box(.05,1,.05,"#6d7680",{x:o*.6,z:-.2});n.box(.05,1.2,.05,"#6d7680",{x:.85,z:.2}),n.box(.32,.28,.04,"#2a6fdb",{x:.85,y:1.15,z:.2}),n.box(.08,.16,.04,"#ffdd55",{x:.85,y:.7,z:.22,bucket:"neon"})}),Zs(n,t,e,i)}function JM(n,t,e,i,s,o,a=0){n.at(t,0,e,a,()=>{n.box(i,.015,s,"#6b7076",{y:.005});const r=Math.max(1,Math.floor(s/.7));for(let l=0;l<r;l++){const c=-s/2+(l+.5)*(s/r);n.box(i-.1,.01,.025,"#f4f4ee",{y:.015,z:c+.3});for(let f=-i/2+.15;f<i/2-.1;f+=.24)n.box(.02,.01,.55,"#f4f4ee",{x:f-.12,y:.015,z:c}),o()<.82&&hc(n,f,c,l%2?je:0,mt(o,ae.scooter))}})}function QM(n,t,e,i,s,o){n.at(t,0,e,0,()=>{n.box(i,.02,s,"#8fc47a",{y:0}),n.box(1.2,.08,1.2,"#b6a691",{x:-i*.18,z:-s*.1});for(const[a,r]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.cyl(.04,.04,.85,6,"#b3261e",{x:-i*.18+a*.45,y:.08,z:-s*.1+r*.45});n.hip(1.4,.5,1.4,"#2f8f5b",{x:-i*.18,y:.93,z:-s*.1}),n.ball(.07,"#e0a526",{x:-i*.18,y:1.45,z:-s*.1}),n.mark("sit",-i*.18-.25,.25,-s*.1+.2,{ry:.5,seat:"bench",elder:!0}),n.mark("sit",-i*.18+.25,.25,-s*.1+.2,{ry:-.5,seat:"bench",elder:!0}),n.box(.05,.6,.05,"#f2c14e",{x:i*.25,z:s*.15}),n.box(.5,.05,.05,"#f2c14e",{x:i*.25,y:.6,z:s*.15}),n.cylC(.12,.04,10,"#2a6fdb",{x:i*.25+.2,y:.45,z:s*.15,rx:je/2}),n.mark("stand",i*.25-.15,0,s*.15+.25,{ry:je,elder:!0}),tn(n,i*.3,-s*.3,o,"round",1.1),tn(n,-i*.38,s*.32,o,"round",.9),Zs(n,i*.05,s*.36,je)})}function Ch(n,t,e,i,s=3){for(let o=0;o<s;o++){const a=t+o*.18;n.cyl(.07,.06,.12,6,mt(i,["#b5523b","#7a5a45","#2f6f9f"]),{x:a,z:e}),n.ball(.1,mt(i,ae.leaf),{x:a,y:.2,z:e,sy:.9})}}const Vt=Math.PI;function Vm(n,t,e,i){n.at(t,0,e,i,()=>{n.box(.26,.13,.52,"#f6c700",{y:.06}),n.box(.24,.1,.28,"#f6c700",{y:.19,z:-.03}),n.box(.245,.07,.29,"#2a3340",{y:.2,z:-.03}),n.box(.1,.04,.06,"#ffffff",{y:.29,z:-.03});for(const[s,o]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.cylC(.05,.04,8,"#1a1a1a",{x:s*.13,y:.05,z:o*.17,rz:Vt/2})})}function hf(n,t,e,i,s,o=8){for(let a=0;a<i;a++){const r=t*(1-a/(i+.6));n.cyl(r*.97,r,e/i,o,s[a%s.length],{y:a*e/i,ry:a*.3})}}function tS(n,t,e,i,s,o={}){n.at(t,.02,e,i,()=>{const a=o.hull||"#f4f1ea";n.box(.42,.16,1,a,{y:0}),n.box(.3,.12,.25,a,{y:.02,z:.58,rx:-.5}),n.box(.44,.04,1.02,o.stripe||mt(s,["#1f4e9c","#c8102e","#2a9d8f"]),{y:.1}),n.box(.3,.26,.38,"#e8e2d6",{y:.16,z:-.12}),n.box(.31,.08,.3,"#9fd0ef",{y:.3,z:-.1,bucket:"glow"}),n.box(.34,.04,.42,o.roof||"#c8102e",{y:.42,z:-.12})})}function eS(n,t,e,i){n.at(t,.02,e,i,()=>{n.box(.42,.18,.6,"#fbfbf7",{y:0}),n.ball(.2,"#fbfbf7",{y:.16,z:-.2,sx:1.1,sy:.7}),n.box(.08,.42,.08,"#fbfbf7",{y:.16,z:.24,rx:-.2}),n.ball(.09,"#fbfbf7",{y:.6,z:.3}),n.cone(.04,.1,6,"#f28c28",{y:.58,z:.4,rx:Vt/2}),n.box(.3,.04,.22,"#ff8fab",{y:.2,z:-.05})})}const Fs={taipei101:{name:"台北 101",slots:["BR","BL","BC"],build(n,{rng:t}){const e="#6f9a94",i="#a9c9c2";n.box(2.2,.55,2,"#a6b0ae"),n.box(2.24,.05,2.04,"#d6dcda",{y:.55}),n.box(1.5,.9,1.5,e,{y:.55});let s=1.45;for(let o=0;o<8;o++)n.cyl(.8,.6,.94,4,e,{y:s,ry:Vt/4}),n.cyl(.83,.83,.05,4,i,{y:s+.92,ry:Vt/4}),n.box(.12,.12,.04,"#d9b44a",{y:s+.35,z:.47}),s+=.97;n.cyl(.42,.52,.6,4,e,{y:s,ry:Vt/4}),s+=.6,n.cyl(.24,.3,.5,4,i,{y:s,ry:Vt/4}),s+=.5,n.cyl(.025,.08,1.7,6,"#e3e7ea",{y:s}),n.mark("beacon101",0,1.45,0,{top:s+1.7}),n.mark("stand",-.8,.55,1.1,{}),n.mark("stand",.6,.55,1.15,{}),tn(n,-1.3,1.1,t,"round",.7),tn(n,1.25,1.1,t,"round",.7)}},raoheGate:{name:"饒河街夜市",slots:["FL","FR"],build(n,{rng:t,slot:e}){for(const i of[-1,1])n.box(.26,2.2,.26,"#b3261e",{x:i*1.2,z:.4}),n.box(.38,.22,.38,"#d9a520",{x:i*1.2,z:.4});n.box(2.8,.42,.3,"#b3261e",{y:2,z:.4}),n.box(2.3,.28,.04,"#ffd23f",{y:2.07,z:.57,bucket:"neon"}),n.mark("halo",0,2.2,.7,{color:"#ffcf3f",size:2.4}),qo(n,0,2.42,.4,3.2,.7,"#2f8f5b",{h:.38}),Hn(n,[-1.2,1.85,.62],[1.2,1.85,.62],5,t,{s:.55}),No(n,-.75,-.55,0,t),No(n,.85,-.55,0,t),n.cyl(.26,.3,.55,10,"#a0552e",{x:.05,z:-.15}),n.cyl(.2,.24,.05,10,"#ff7b2e",{x:.05,y:.55,z:-.15,bucket:"neon"}),n.mark("halo",.05,.6,-.15,{color:"#ff8a3d",size:1.3}),n.mark("steam",.05,.65,-.15,{});for(let i=0;i<5;i++)n.mark("stand",-1+i*.5,0,.2+i%2*.35,{ry:Vt*(i%2)})}},mainStation:{name:"台北車站",slots:["BC"],build(n,{rng:t}){n.box(4.2,.1,3,"#c9c2b4"),n.box(3.6,1.5,2.2,"#e6d7b5",{y:.1,z:-.2});for(let e=0;e<6;e++)n.box(.32,.95,.03,"#ffe7b8",{x:-1.5+e*.6,y:.35,z:.91,bucket:"glow"});n.box(1.3,.85,.08,"#cfeaff",{y:.1,z:.93,bucket:"glow"}),n.box(3.9,.1,2.5,"#d8c7a2",{y:1.6,z:-.2}),n.hip(3.9,1,2.4,"#55654f",{y:1.7,z:-.2}),n.box(1.3,.06,.06,"#d9a520",{y:2.55,z:-.2});for(let e=0;e<4;e++)Vm(n,-1.4+e*.6,1.2,Vt/2);for(let e=0;e<6;e++)n.mark("stand",-1.6+e*.6,.1,1.15+e%2*.25,{ry:e%3-1});n.mark("halo",0,1,1.1,{color:"#e8f4ff",size:2.6})}},izakayaLanterns:{name:"條通",slots:["BL","BR","FL","FR"],build(n,{rng:t}){n.box(3,.02,2.2,"#5d5650");for(let e=0;e<3;e++){const i=-1+e*1,s=mt(t,["#6b4a32","#5a3d2b","#7a5a40"]);n.box(.92,1.6,1.1,s,{x:i,z:-.5}),n.box(.8,.75,.03,mt(t,["#ffd08a","#ffc27a","#ffe0a8"]),{x:i,y:.08,z:.06,bucket:"glow"}),Hm(n,i,.62,.08,.7,mt(t,["#1f2a44","#5a1f1f","#e8e0d0"])),n.gable(.98,.3,1.2,"#3b3b3b",{x:i,y:1.6,z:-.5}),n.box(.12,.5,.3,"#fff7e6",{x:i+.38,y:.9,z:.2,bucket:"neon"}),n.mark("halo",i+.38,1.15,.3,{color:"#fff2d0",size:1}),bn(n,i-.3,1.2,.2,e%2?"#f4efe6":"#d7262e",.6)}Hn(n,[-1.4,1.75,.5],[1.4,1.75,.9],6,t,{s:.5,colors:["#d7262e","#f4efe6"]});for(let e=0;e<3;e++)n.mark("stand",-.9+e*.9,0,.55,{ry:Vt})}},deptStore:{name:"東區百貨",slots:["BC","BR","BL"],build(n,{rng:t}){n.box(3.6,4.8,2.2,"#dcdcd8",{z:-.2});for(let e=0;e<6;e++)n.box(3.3,.45,.03,e%2?"#ffe7c4":"#d8f0ff",{y:.35+e*.75,z:.91,bucket:"glow"});n.box(1.6,1.2,.05,"#ff5fa2",{x:.7,y:2.4,z:.95,bucket:"neon"}),n.box(1.5,.35,.06,"#5ef0ff",{x:.7,y:2.55,z:.96,bucket:"neon"}),n.box(1.5,.2,.06,"#ffd23f",{x:.7,y:3.1,z:.96,bucket:"neon"}),n.mark("halo",.7,2.9,1.2,{color:"#ff7ad9",size:4}),n.box(3.8,.12,2.4,"#bdbdb8",{y:4.8,z:-.2}),n.box(2.4,.08,.6,"#cfd4d8",{y:1,z:1.15});for(let e=0;e<5;e++)n.mark("stand",-1.4+e*.7,0,1.25+e%2*.2,{ry:e%3-1})}},neon:{name:"霓虹街",slots:["BR","BL","FR","FL"],build(n,{rng:t}){const e=["#ff4fd8","#5ef0ff","#ffd23f","#a6ff4f","#ff7a45","#b388ff"];for(let i=0;i<2;i++){const s=-.7+i*1.45,o=2.6+i*.7;n.box(1.35,o,1.6,mt(t,ae.tile),{x:s,z:-.3}),n.box(1.2,.9,.03,mt(t,["#ffe0a8","#f3c6ff"]),{x:s,y:.1,z:.51,bucket:"glow"});for(let a=1;a<3;a++)ga(n,s,1.1+a*.65,.51,.8,.35,t);for(let a=0;a<3;a++){const r=mt(t,e),l=1+a*.75+t()*.2;n.box(.08,.6,.36,r,{x:s+.62-a*.04,y:l,z:.7,bucket:"neon"}),n.mark("halo",s+.62,l+.3,.75,{color:r,size:1.5})}}n.box(2.4,.3,.06,"#ff4fd8",{x:0,y:2.9,z:.55,bucket:"neon"}),n.mark("halo",0,3.05,.7,{color:"#ff4fd8",size:2.6});for(let i=0;i<3;i++)n.mark("stand",-.8+i*.8,0,.9,{ry:Vt})}},redHouse:{name:"西門紅樓",slots:["BL","BR","FL"],build(n,{rng:t}){const e="#a83a2a",i="#efe3cf";n.box(3,.08,2.4,"#c9b9a0"),n.cyl(1,1,1.65,8,e,{x:-.3,y:.08,z:.25,ry:Vt/8});for(const s of[.75,1.65])n.cyl(1.04,1.04,.08,8,i,{x:-.3,y:s,z:.25,ry:Vt/8});for(let s=0;s<8;s++){const o=s/8*Vt*2,a=t()<.7?"#ffd98a":"#34445e";for(const r of[.25,1])n.box(.26,.4,.03,a,{x:-.3+Math.sin(o)*.93,y:r,z:.25+Math.cos(o)*.93,ry:o,bucket:"glow"})}n.cyl(.3,1.1,.6,8,"#4a3b36",{x:-.3,y:1.73,z:.25,ry:Vt/8}),n.cyl(.2,.22,.32,8,i,{x:-.3,y:2.3,z:.25,ry:Vt/8}),n.cone(.26,.42,8,"#4a3b36",{x:-.3,y:2.62,z:.25,ry:Vt/8}),n.box(1.6,1.15,1.1,e,{x:.7,y:.08,z:-.65}),n.gable(1.7,.4,1.2,"#4a3b36",{x:.7,y:1.23,z:-.65});for(let s=0;s<3;s++)n.box(.24,.42,.03,"#ffd98a",{x:.25+s*.45,y:.4,z:-.09,bucket:"glow"});n.mark("halo",-.3,1.2,1.3,{color:"#ffd9a0",size:2.6});for(let s=0;s<4;s++)n.mark("stand",-1.2+s*.6,.08,1.35,{ry:Vt})}},longshanTemple:{name:"龍山寺",slots:["BC"],build(n,{rng:t}){n.box(4,.1,3,"#c4b6a0"),n.box(2.6,1.6,1,"#d8c8b0",{y:.1,z:-1});for(const e of[-1,-.35,.35,1])n.cyl(.06,.06,1.6,8,"#b3261e",{x:e,y:.1,z:-.48});qo(n,0,1.7,-1,3,1.3,"#d9822b",{h:.5}),qo(n,0,2.25,-1,2.2,.9,"#d9822b",{h:.42}),Du(n,0,.45,0,t,1.05,{roof:"#d9822b"}),Hn(n,[-1.8,1.6,1.4],[1.8,1.6,1.4],7,t,{s:.5});for(let e=0;e<6;e++)n.mark("stand",-1.5+e*.6,.1,1.45+e%2*.2,{ry:Vt})}},temple:{name:"廟口",slots:["BL","BR","BC"],build(n,{rng:t}){Du(n,0,-.1,0,t,.9),tn(n,1.45,-.6,t,"banyan",.5)}},outlet:{name:"林口商場",slots:["BC","BR"],build(n,{rng:t}){n.box(4,.08,3,"#d9d6cf"),n.box(3.8,1.5,2,"#f2efe8",{y:.08,z:-.4}),n.cylC(1,3.9,12,"#e3ddd2",{y:1.58,z:-.4,rz:Vt/2,sx:1,sz:1}),n.box(3.9,1,2.1,"#f2efe8",{y:.58,z:-.4});for(let i=0;i<7;i++)n.box(.04,1.1,.04,"#a47148",{x:-1.8+i*.6,y:.3,z:.62});n.box(3.4,.8,.03,"#ffe9c7",{y:.2,z:.61,bucket:"glow"});const e=["#e63946","#2a9d8f","#ffb703","#457b9d","#f4a261"];for(let i=0;i<5;i++)n.box(.03,1.6,.03,"#888",{x:-1.6+i*.8,z:1.2}),n.box(.03,.5,.3,e[i],{x:-1.6+i*.8,y:1.05,z:1.36});for(let i=0;i<6;i++)n.mark("stand",-1.5+i*.6,.08,.95+i%2*.2,{ry:i%3-1});tn(n,-1.8,1,t,"palm",.7),tn(n,1.8,1,t,"palm",.7)}},nightMarketHall:{name:"士林夜市",slots:["BC"],build(n,{rng:t}){n.box(4,.06,3,"#8a8580"),n.box(3.4,1.4,1.8,"#c45c3b",{y:.06,z:-.5}),n.gable(3.6,.8,2,"#7a3b2a",{y:1.46,z:-.5}),n.box(2.8,.75,.03,"#ffd08a",{y:.12,z:.41,bucket:"glow"}),n.box(2.6,.35,.05,"#ffd23f",{y:1,z:.43,bucket:"neon"}),n.mark("halo",0,1.15,.6,{color:"#ffcf3f",size:3.2});const e=["#d7262e","#f2a516","#1f4e9c","#2a9d8f"];for(let i=0;i<4;i++)No(n,-1.5+i*1,.95,0,t,{umbrella:e[i]});Hn(n,[-1.9,1.9,1.5],[1.9,1.9,1.5],9,t,{bulbs:!0,sag:.2});for(let i=0;i<7;i++)n.mark("stand",-1.7+i*.55,.06,1.45+i%2*.22,{ry:Vt*(i%2)})}},palms:{name:"椰林大道",slots:["FL","FR","FC","BL","BR"],build(n,{rng:t,island:e}){n.box(3,.02,.6,"#d9cfbd",{z:0});for(let i=0;i<4;i++)tn(n,-1.2+i*.8,-.55,t,"palm",.95),tn(n,-1.2+i*.8,.55,t,"palm",.95);if(e.id==="gongguan")for(let i=0;i<6;i++){const s=-1+i*.32;n.at(s,0,.15,.3,()=>{n.cylC(.08,.02,8,"#2a2a2a",{z:.14,y:.08,rz:Vt/2}),n.cylC(.08,.02,8,"#2a2a2a",{z:-.14,y:.08,rz:Vt/2}),n.box(.02,.02,.3,mt(t,["#e63946","#1d3557","#2a9d8f","#f4f1de"]),{y:.14})})}}},officeTowers:{name:"內湖科技園區",slots:["BC","BR"],build(n,{rng:t}){n.box(4,.06,3,"#cfd3d6");const e=[[-1.2,-.3,1.2,5.6],[.35,-.6,1.3,7],[1.5,.2,.9,4.2]];for(const[i,s,o,a]of e){const r=mt(t,["#5c7c92","#6a8aa0","#4f6f86"]);n.box(o,a,o,r,{x:i,z:s});for(let l=0;l<Math.floor(a/.5);l++)n.box(o+.02,.05,o+.02,"#c9d3da",{x:i,y:.4+l*.5,z:s}),t()<.75&&n.box(o-.1,.25,.02,mt(t,["#e8f4ff","#fff3d6","#dcefff"]),{x:i,y:.5+l*.5,z:s+o/2+.01,bucket:"glow"});n.box(o*.6,.3,o*.6,"#9fb2bf",{x:i,y:a,z:s})}for(let i=0;i<6;i++)n.mark("stand",-1.6+i*.6,.06,1.2,{ry:Vt*(i%2)})}},lake:{name:"碧湖公園",slots:["FL","FR"],water:"pond",build(n,{rng:t}){n.cyl(1.45,1.45,.04,14,"#4b9fd1",{y:0}),n.cyl(1.55,1.6,.03,14,"#b9ad94",{y:-.005});for(let e=0;e<6;e++){const i=t()*Vt*2,s=.5+t()*.7;n.cyl(.12,.12,.02,7,"#5fae55",{x:Math.sin(i)*s,y:.04,z:Math.cos(i)*s}),t()<.4&&n.ball(.04,"#ff9fc4",{x:Math.sin(i)*s,y:.08,z:Math.cos(i)*s})}for(let e=0;e<7;e++){const i=e/6,s=Math.sin(i*Vt)*.35;n.box(.32,.05,.36,"#c8382e",{x:-1.4+i*2.8*.5+.7,y:.06+s,z:-.2+i*.02})}n.hip(.9,.4,.9,"#2f8f5b",{x:1.15,y:.75,z:-.85});for(const[e,i]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.cyl(.03,.03,.75,6,"#b3261e",{x:1.15+e*.3,z:-.85+i*.3});tn(n,-1.3,-.9,t,"round",.9),Zs(n,-.9,1.2,Vt)}},expoHall:{name:"南港展覽館",slots:["BC"],build(n,{rng:t}){n.box(4,.06,3,"#cfd3d6"),n.box(3.8,1.6,2.1,"#e9ecef",{y:.06,z:-.35});for(let e=0;e<6;e++)n.box(.66,.12,2.3,e%2?"#9fb7c9":"#bcd0de",{x:-1.6+e*.64,y:1.68+e%2*.12,z:-.35,rz:(e%2?-1:1)*.12});n.box(3.4,1.2,.03,"#d8efff",{y:.2,z:.71,bucket:"glow"});for(let e=0;e<4;e++)n.box(.5,.9,.04,mt(t,["#e63946","#2a9d8f","#ffb703","#457b9d"]),{x:-1.5+e,y:1.6,z:.95});for(let e=0;e<7;e++)n.mark("stand",-1.7+e*.55,.06,1.15+e%2*.25,{ry:e%3-1})}},baroqueRow:{name:"迪化街",slots:["BL","BR","BC"],build(n,{rng:t}){const e=["#a9533a","#b5603f","#c98a5a","#9c4a33"];for(let i=0;i<3;i++){const s=-1+i*1,o=e[i%e.length],a=2+i%2,r=1.2+(a-1)*.95;n.box(.98,r,1.8,o,{x:s,z:-.2}),n.box(.7,.8,.03,mt(t,["#ffd98a","#ffe0a8"]),{x:s,y:.08,z:.71,bucket:"glow"});for(let l=1;l<a;l++){const c=1.2+(l-1)*.95+.25;n.box(.4,.45,.03,t()<.7?"#ffd98a":"#34445e",{x:s,y:c,z:.71,bucket:"glow"}),n.cylC(.2,.03,10,"#efe3cf",{x:s,y:c+.45,z:.72,rx:Vt/2}),n.box(.98,.06,.06,"#efe3cf",{x:s,y:c-.3,z:.72})}n.box(.98,.35,.12,o,{x:s,y:r,z:.64}),n.gable(.14,.35,.6,o,{x:s,y:r+.35,z:.64,ry:Vt/2}),n.cylC(.09,.03,10,"#efe3cf",{x:s,y:r+.47,z:.71,rx:Vt/2}),n.ball(.06,"#efe3cf",{x:s-.44,y:r+.42,z:.64}),n.ball(.06,"#efe3cf",{x:s+.44,y:r+.42,z:.64})}for(let i=0;i<5;i++)n.cyl(.11,.13,.2,8,mt(t,["#e8d3a8","#d4a373","#b5838d","#c9b37e"]),{x:-1.3+i*.55,z:.95});for(let i=0;i<3;i++)n.mark("stand",-.9+i*.9,0,1.2,{ry:Vt})}},nightStalls:{name:"夜市",slots:["FR","FL","FC"],build(n,{rng:t}){n.box(3,.02,2.2,"#77716b");const e=["#d7262e","#f2a516","#1f4e9c","#2a9d8f","#e76f51","#7b4b94"];for(let i=0;i<3;i++)No(n,-1+i*1,-.55,0,t,{umbrella:e[i]}),No(n,-1+i*1,.75,Vt,t,{umbrella:e[i+3]});Hn(n,[-1.5,1.85,.1],[1.5,1.85,.1],9,t,{bulbs:!0,sag:.18,colors:["#ffe3a1","#ffd0d0","#fff3b0"]}),Mi(n,1.2,.1,t,{n:3,round:!1});for(let i=0;i<6;i++)n.mark("stand",-1.2+i*.5,0,.1+i%2*.12,{ry:i%2*Vt})}},hotspring:{name:"北投溫泉",slots:["BC"],extra:{slot:"FL",build:"thermalValley"},build(n,{rng:t}){n.box(3.8,.3,2.6,"#9a9488",{z:-.2}),n.box(3.4,1,2,"#6b4a32",{y:.3,z:-.3});for(let e=0;e<5;e++)n.box(.5,.55,.03,"#ffd9a0",{x:-1.3+e*.65,y:.45,z:.71,bucket:"glow"});n.box(3.6,.1,2.2,"#efe6d6",{y:1.3,z:-.3}),n.box(2.6,.75,1.5,"#efe6d6",{y:1.4,z:-.4});for(let e=0;e<4;e++)n.box(.4,.4,.03,"#ffd9a0",{x:-.95+e*.63,y:1.55,z:.36,bucket:"glow"});n.hip(3,.7,1.9,"#3a3d42",{y:2.15,z:-.4}),n.gable(1.2,.5,.2,"#3a3d42",{y:1.95,z:.5}),bn(n,-1.4,1,.85,"#f4efe6",.6),bn(n,1.4,1,.85,"#f4efe6",.6),n.mark("steam",-1.6,1.3,-1.2,{}),n.mark("steam",1.6,1.3,-1.2,{});for(let e=0;e<3;e++)n.mark("stand",-.8+e*.8,.3,1,{ry:Vt})}},thermalValley:{name:"地熱谷",slots:[],build(n,{rng:t}){n.cyl(1.35,1.45,.05,11,"#b8d8c8",{y:0}),n.cyl(1.2,1.2,.04,11,"#8fd3c3",{y:.03});for(let e=0;e<9;e++){const i=e/9*Vt*2;n.ball(.18+t()*.12,"#8a8378",{x:Math.sin(i)*1.35,y:.06,z:Math.cos(i)*1.35,sy:.6})}for(let e=0;e<10;e++){const i=e/10*Vt*2;n.box(.03,.4,.03,"#5c4a3a",{x:Math.sin(i)*1.6,z:Math.cos(i)*1.6})}for(let e=0;e<4;e++)n.mark("steam",(t()-.5)*1.4,.1,(t()-.5)*1.2,{big:!0});n.mark("stand",.4,0,1.75,{ry:Vt}),n.mark("stand",-.5,0,1.7,{ry:Vt})}},jiufen:{name:"九份老街",slots:["BC"],build(n,{rng:t}){hf(n,2.4,2.6,4,["#7fae67","#86b56e","#79a862","#8cbb73"],9);const e=[[-1.4,.2,.8,0],[1.3,.3,.8,1],[-.9,-.8,1.45,1],[.95,-.6,1.45,2],[-.3,-1.4,2,2],[.5,.65,.2,0]];for(const[i,s,o]of e){const a=mt(t,["#8a5a3c","#6b4a32","#d9cdb8","#a67c52"]);n.box(.75,.7,.6,a,{x:i,y:o,z:s}),n.gable(.85,.28,.7,mt(t,["#3a3d42","#2f4f4f","#4a3b36"]),{x:i,y:o+.7,z:s}),n.box(.5,.3,.03,"#ffcf8a",{x:i,y:o+.2,z:s+.31,bucket:"glow"}),bn(n,i-.25,o+.55,s+.38,"#d7262e",.45),bn(n,i+.25,o+.55,s+.38,"#d7262e",.45)}for(let i=0;i<8;i++)n.box(.45,.1,.3,"#b9b2a6",{x:.05,y:i*.3,z:1.6-i*.38});n.box(1.1,.9,.8,"#5a3d2b",{x:.1,y:2.6,z:-.5}),n.box(1,.4,.03,"#ffc27a",{x:.1,y:2.85,z:-.09,bucket:"glow"}),n.gable(1.25,.4,.95,"#3a3d42",{x:.1,y:3.5,z:-.5});for(let i=0;i<5;i++)bn(n,-.35+i*.22,3.35,-.02,"#d7262e",.4);for(let i=0;i<5;i++)n.mark("stand",-.3+i*.2,.3*i,1.55-i*.38,{ry:Vt})}},queenHead:{name:"野柳女王頭",slots:["FR"],water:"sea",build(n,{rng:t}){n.cyl(1.2,1.5,.3,9,"#c9a77a",{x:.1,y:-.12,z:-.2});for(let e=0;e<6;e++)n.ball(.2+t()*.15,"#b89268",{x:-.9+t()*1.8,y:.1,z:-.8+t()*1,sy:.6});n.cyl(.11,.2,.75,8,"#c19a6b",{x:.2,y:.15,z:.1}),n.ball(.38,"#d1a876",{x:.28,y:1.08,z:.08,sx:.85,sy:.75,sz:1.15},1),n.ball(.2,"#c49a6c",{x:.36,y:1.33,z:.25,sy:.6},1),n.mark("stand",-.5,.18,.4,{ry:.6}),n.mark("stand",-.7,.18,0,{ry:1.2})}},loversBridge:{name:"淡水情人橋",slots:["FR"],water:"river",build(n,{rng:t}){for(let e=0;e<9;e++){const i=e/8,s=-1.5+i*3,o=.12+Math.sin(i*Vt)*.45;n.box(.5,.06,.38,"#f4f2ee",{x:0,y:o,z:s}),n.box(.04,.16,.38,"#d9d9d9",{x:-.25,y:o+.06,z:s}),n.box(.04,.16,.38,"#d9d9d9",{x:.25,y:o+.06,z:s})}n.rod([.3,.2,-1.2],[.55,2.4,.2],.1,"#f8f8f8");for(let e=0;e<6;e++)n.rod([.55,2.3-e*.12,.2],[.22,.6,-1.2+e*.5],.012,"#dcdcdc");n.mark("halo",.55,2.4,.2,{color:"#cfe6ff",size:1.6}),n.mark("stand",0,.6,0,{ry:Vt/2}),n.mark("stand",.1,.55,.4,{ry:-Vt/2})}},boats:{name:"淡水渡船頭",slots:["FL"],water:"river",build(n,{rng:t}){n.box(1,.12,.4,"#8b6a4a",{x:-.6,y:0,z:-1.05});for(let e=0;e<3;e++)n.box(.06,.3,.06,"#5c4030",{x:-1+e*.4,y:-.2,z:-.9});n.mark("boat",-.3,0,-.2,{ry:Vt/2,range:1.2}),n.mark("boat",.9,0,.5,{ry:-Vt/2,range:.8}),n.mark("stand",-.9,.12,-1.1,{ry:Vt})}},stationTower:{name:"板橋車站",slots:["BC","BR"],build(n,{rng:t}){n.box(4,.06,3,"#cfd3d6"),n.box(2.6,1.8,2,"#9fb7c9",{x:-.5,z:-.3});for(let e=0;e<3;e++)n.box(2.4,.35,.03,"#e8f4ff",{x:-.5,y:.25+e*.55,z:.71,bucket:"glow"});n.box(2.8,.15,2.2,"#e3e7ea",{x:-.5,y:1.8,z:-.3}),n.box(1.1,6.2,1.1,"#7f9aaa",{x:1.35,z:-.6});for(let e=0;e<11;e++)n.box(1.12,.06,1.12,"#d8e2e8",{x:1.35,y:.5+e*.55,z:-.6});for(let e=0;e<11;e++)t()<.7&&n.box(.9,.25,.02,"#fff3d6",{x:1.35,y:.6+e*.55,z:-.04,bucket:"glow"});n.box(.8,.5,.8,"#b8c7d1",{x:1.35,y:6.2,z:-.6}),n.ball(.06,"#ff3b30",{x:1.35,y:6.8,z:-.6,bucket:"neon"});for(let e=0;e<6;e++)n.mark("stand",-1.6+e*.6,.06,1.1+e%2*.2,{ry:e%3-1})}},hillHouses:{name:"寶藏巖",slots:["BL","BR","BC"],build(n,{rng:t}){hf(n,1.6,1.4,3,["#7fae67","#8cbb73","#79a862"],8);const e=[[-.8,.5,0],[.7,.4,0],[-.4,-.3,.47],[.5,-.4,.47],[0,-.9,.93]];for(const[i,s,o]of e){const a=mt(t,["#f2d7a7","#cde2d0","#f2b8a2","#bcd4e6","#efe6d6"]);n.box(.6,.55,.5,a,{x:i,y:o,z:s}),n.box(.65,.05,.55,mt(t,ae.sheet),{x:i,y:o+.55,z:s}),n.box(.24,.22,.03,t()<.6?"#ffd98a":"#34445e",{x:i,y:o+.18,z:s+.26,bucket:"glow"}),t()<.5&&wh(n,i,o+.5,s+.3,.4,t)}for(let i=0;i<4;i++)n.box(.25,.08,.22,"#c9c1b4",{x:.15,y:i*.32,z:1-i*.35});n.mark("stand",.15,.4,.6,{ry:Vt})}},teaTerraces:{name:"貓空茶園",slots:["BC"],build(n,{rng:t}){hf(n,2.6,2.8,5,["#5f9f4f","#4f8f45","#67a956","#4a8a40","#5a9a4b"],10);for(let e=0;e<4;e++){const i=2.3-e*.45,s=(e+1)*.56;for(let o=0;o<9;o++){const a=-Vt*.75+o/8*Vt*1.5;n.ball(.13,"#3e7d36",{x:Math.sin(a)*i,y:s,z:Math.cos(a)*i,sy:.7})}}n.box(1.2,.7,.9,"#7a5a40",{y:2.8,z:-.3}),n.box(1,.35,.03,"#ffc27a",{y:3,z:.16,bucket:"glow"}),n.gable(1.35,.4,1.05,"#3a3d42",{y:3.5,z:-.3}),n.box(1.3,.05,.6,"#8b6a4a",{y:2.8,z:.45});for(let e=0;e<4;e++)bn(n,-.45+e*.3,3.35,.2,"#d7262e",.4);Mi(n,.35,.5,t,{n:2,round:!0}),n.mark("gondolaTop",1,3.15,.2,{}),n.mark("sit",-.3,2.95,.55,{ry:Vt,seat:"stool"})}},gondola:{name:"貓空纜車",slots:["FR","FL"],build(n,{rng:t}){n.box(1.6,1.2,1.2,"#e9ecef",{y:0,z:-.2}),n.box(1.4,.5,.03,"#d8efff",{y:.3,z:.41,bucket:"glow"}),n.box(1.8,.12,1.4,"#2f8f5b",{y:1.2,z:-.2}),n.cylC(.4,.15,14,"#59606a",{y:1.5,z:-.2}),n.box(.15,1.2,.15,"#9aa0a6",{x:-.6,y:1.32,z:-.6}),n.mark("gondolaBase",0,1.6,-.2,{}),n.mark("stand",-.4,0,.75,{ry:Vt}),n.mark("stand",.3,0,.8,{ry:Vt})}},brickArcade:{name:"三峽老街",slots:["BL","BC","BR"],build(n,{rng:t}){const e="#b0573c";n.box(3,2,1.4,e,{z:-.5}),n.box(3,.04,.6,"#c9b08f",{z:.5});for(let i=0;i<4;i++){const s=-1.5+i;n.box(.22,1.25,.22,e,{x:s+(i===0?.11:0),z:.7})}for(let i=0;i<3;i++){const s=-1+i;n.box(.8,.7,.03,mt(t,["#ffd98a","#ffe0a8"]),{x:s,y:.1,z:.22,bucket:"glow"}),n.cylC(.4,.22,12,e,{x:s,y:1.1,z:.7,rx:Vt/2,sy:.22}),n.box(.35,.4,.03,t()<.7?"#ffd98a":"#34445e",{x:s,y:1.45,z:.81,bucket:"glow"}),n.box(.98,.45,.14,e,{x:s,y:2,z:.75}),n.gable(.14,.3,.5,"#efe3cf",{x:s,y:2.45,z:.75,ry:Vt/2})}n.box(3,.9,.22,e,{y:1.25,z:.7}),n.box(3.04,.06,.26,"#efe3cf",{y:1.25,z:.7}),n.box(.6,.45,.35,"#d9a520",{x:.9,z:1.05}),n.box(.55,.15,.3,"#fff1c4",{x:.9,y:.45,z:1.05,bucket:"glow"});for(let i=0;i<3;i++)n.mark("stand",-.9+i*.8,.04,.95,{ry:Vt})}},kilns:{name:"鶯歌陶瓷",slots:["BR","BL","FR","FL"],build(n,{rng:t}){n.cylC(.75,1.8,10,"#a85a3c",{x:-.4,y:0,z:-.2,rz:Vt/2}),n.box(1.8,.05,1.5,"#8a8378",{x:-.4,y:-.02,z:-.2}),n.box(.5,.5,.05,"#ff8a3d",{x:-.4,y:.05,z:.56,bucket:"neon"}),n.mark("halo",-.4,.3,.7,{color:"#ff8a3d",size:1.4}),n.box(.45,2.8,.45,"#9c4a33",{x:.95,z:-.6}),n.box(.55,.12,.55,"#7a3a28",{x:.95,y:2.8,z:-.6}),n.mark("smoke",.95,3,-.6,{});for(let e=0;e<7;e++){const i=-1.2+e%4*.42,s=.75+Math.floor(e/4)*.4,o=mt(t,["#7a4b2a","#3e5c76","#a3794f","#2f4f4f","#c9b37e"]);n.cyl(.12,.14,.28,10,o,{x:i,z:s}),n.ball(.15,o,{x:i,y:.25,z:s,sy:.6})}n.box(.5,.35,.4,"#8b6a4a",{x:1,z:.75}),n.cyl(.13,.13,.06,12,"#9c7a5a",{x:1,y:.35,z:.75}),n.mark("sit",1,.2,1.15,{ry:Vt,seat:"stool"})}},soyMilk:{name:"永和豆漿",slots:["BL","BR","FL","FR"],build(n,{rng:t}){n.box(2.8,1.25,1.4,"#f4f1ea",{z:-.45}),n.box(2.6,.85,.03,"#fff0c8",{y:.1,z:.26,bucket:"glow"}),n.box(2.9,.45,.08,"#d7262e",{y:1.25,z:.26,bucket:"neon"}),n.box(2.4,.22,.09,"#ffe14d",{y:1.36,z:.27,bucket:"neon"}),n.mark("halo",0,1.45,.5,{color:"#ff6b5b",size:3}),n.box(3,.08,1.6,"#cfcfca",{y:1.7,z:-.45}),n.box(1.2,.55,.4,"#c6ccd1",{x:-.7,z:.55}),n.cyl(.24,.2,.3,10,"#9ea4aa",{x:-1,y:.55,z:.55}),n.cyl(.22,.2,.06,10,"#d4b483",{x:-.4,y:.55,z:.55}),n.mark("steam",-1,.9,.55,{big:!0}),n.mark("steam",-.4,.7,.55,{}),Mi(n,.55,.65,t,{n:3,round:!1}),Mi(n,1.2,.95,t,{n:2,round:!1})}},goldenPagoda:{name:"緬甸街",slots:["BR","BL","BC"],build(n,{rng:t}){const e="#e0b23a";n.box(2,.3,2,"#f2efe8",{z:-.2}),n.box(1.6,.25,1.6,"#f2efe8",{y:.3,z:-.2}),n.cyl(.62,.72,.3,12,e,{y:.55,z:-.2}),n.ball(.62,e,{y:1.1,z:-.2,sy:.8},1),n.cyl(.18,.32,.35,12,e,{y:1.5,z:-.2}),n.cone(.18,1.1,12,e,{y:1.85,z:-.2}),n.ball(.06,"#ffffff",{y:2.98,z:-.2,bucket:"neon"}),n.mark("halo",0,1.6,-.2,{color:"#ffd36b",size:3.2}),n.box(1,1,.8,"#f2e6c9",{x:-1,z:.8}),n.box(1,.25,.05,"#1e7a46",{x:-1,y:.75,z:1.21,bucket:"neon"}),n.box(.8,.5,.03,"#fff0c8",{x:-1,y:.15,z:1.21,bucket:"glow"}),tn(n,1.1,.8,t,"palm",.6),n.mark("stand",.2,0,.95,{ry:Vt})}},bitanBridge:{name:"碧潭吊橋",slots:["FL"],water:"river",build(n,{rng:t}){for(const e of[-1.35,1.35]){for(const i of[-.32,.32])n.box(.12,1.5,.12,"#f4f2ee",{x:i,z:e});n.box(.8,.14,.14,"#f4f2ee",{y:1.5,z:e}),n.box(.5,.2,.05,"#c8102e",{y:1.25,z:e+(e>0?.08:-.08)})}for(let e=0;e<12;e++){const i=e/11,s=-1.35+i*2.7,o=.35-Math.sin(i*Vt)*.1;n.box(.5,.04,.25,"#b9a58a",{y:o,z:s});for(const a of[-.27,.27]){const r=1.5-Math.sin(i*Vt)*.95;n.box(.02,r-o,.02,"#e8e8e8",{x:a,y:o,z:s})}}for(const e of[-.27,.27]){let i=null;for(let s=0;s<=8;s++){const o=s/8,a=[e,1.5-Math.sin(o*Vt)*.95,-1.35+o*2.7];i&&n.rod(i,a,.03,"#f4f2ee"),i=a}}n.mark("halo",0,1.6,-1.35,{color:"#ffe3a1",size:1.2}),n.mark("halo",0,1.6,1.35,{color:"#ffe3a1",size:1.2}),n.mark("stand",0,.3,-.3,{ry:Vt/2}),n.mark("stand",.05,.3,.5,{ry:-Vt/2})}},swanBoats:{name:"碧潭天鵝船",slots:["FR"],water:"river",build(n,{rng:t}){n.box(.9,.12,.5,"#8b6a4a",{x:.6,y:0,z:-1.05}),n.mark("swan",-.5,0,-.2,{ry:.6,range:.6}),n.mark("swan",.4,0,.3,{ry:-.4,range:.5}),n.mark("swan",-.1,0,.7,{ry:2.5,range:.5}),n.mark("stand",.6,.12,-1.1,{ry:Vt})}}},Tl={boat:tS,swan:eS,taxi:Vm},Al='"PingFang TC","Noto Sans TC","Microsoft JhengHei","Heiti TC",sans-serif',nS='"BiauKai","Kaiti TC","TW-Kai","DFKai-SB","STKaiti","Noto Serif TC",serif',Yo={W:512,H:192,ASPECT:512/96,VW:.5};function iS(n){var t;return["oldhouse","stall"].includes((t=n.look)==null?void 0:t.style)?nS:Al}function jp(n,t,e,i,s,o,a=20){let r=s;for(n.font=`${i} ${r}px ${e}`;n.measureText(t).width>o&&r>a;)r-=2,n.font=`${i} ${r}px ${e}`;return r}function sS(n,t,e=1){var E,S,L,H;const i=Math.round(Yo.W*e),s=Math.round(Yo.H*e),o=s/2,a=document.createElement("canvas");a.width=i,a.height=s;const r=a.getContext("2d"),[l,c]=sd[(E=n.look)==null?void 0:E.sign]||sd.red,f=iS(n),u=e;r.fillStyle=l,r.fillRect(0,0,i,o);const h=r.createLinearGradient(0,0,0,o);h.addColorStop(0,"rgba(255,255,255,0.18)"),h.addColorStop(.5,"rgba(255,255,255,0)"),h.addColorStop(1,"rgba(0,0,0,0.18)"),r.fillStyle=h,r.fillRect(0,0,i,o),r.strokeStyle=c,r.globalAlpha=.85,r.lineWidth=3*u,r.strokeRect(7*u,7*u,i-14*u,o-14*u),r.globalAlpha=1;const d=!n.real,g=d?56*u:0,v=i-g,m=n.icon||((S=tc[n.cat])==null?void 0:S.icon)||"";r.textBaseline="middle",r.fillStyle=c;const p=jp(r,n.name,f,900,66*u,Math.min(i*.66,v-60*u),26*u),b=r.measureText(n.name).width;r.font=`600 ${Math.round(22*u)}px ${Al}`;const _=n.sub||"",x=r.measureText(_).width,P=m?44*u:0,T=_&&P+b+18*u+x<v-24*u,A=P+b+(T?x+18*u:0);let C=g+(v-A)/2;if(m&&(r.font=`${Math.round(34*u)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`,r.textAlign="left",r.fillText(m,C,o/2+2*u),C+=P),r.font=`900 ${p}px ${f}`,r.textAlign="left",r.shadowColor="rgba(0,0,0,0.25)",r.shadowOffsetY=2*u,r.fillText(n.name,C,o/2+3*u),r.shadowColor="transparent",C+=b+18*u,T&&(r.font=`600 ${Math.round(22*u)}px ${Al}`,r.globalAlpha=.85,r.fillText(_,C,o/2+4*u),r.globalAlpha=1),d){const $=28*u,F=70*u;r.fillStyle="#ffc233",r.beginPath(),r.moveTo($,0),r.lineTo(F,0),r.lineTo(0,F),r.lineTo(0,$),r.closePath(),r.fill(),r.save(),r.translate(($+F)/4,($+F)/4),r.rotate(-Math.PI/4),r.font=`900 ${Math.round(21*u)}px ${Al}`,r.fillStyle="#3b2200",r.textAlign="center",r.fillText("示範",0,1*u),r.restore()}if(t>0){const $=Math.min(i,Math.round(o*t/Yo.VW));r.save(),r.translate(0,s),r.rotate(-Math.PI/2);const F=((L=n.look)==null?void 0:L.sign)==="white"?"#c8102e":l,q=((H=n.look)==null?void 0:H.sign)==="white"?"#fff6dc":c;r.fillStyle=F,r.fillRect(0,0,o,$),r.strokeStyle=q,r.lineWidth=3*u,r.strokeRect(6*u,6*u,o-12*u,$-12*u);const G=14*u;if(!/[\u3400-\u9fff]/.test(n.name)){r.translate(o/2,$/2),r.rotate(Math.PI/2);const Y=jp(r,n.name,f,900,o*.62,$-G*2,10*u);return r.font=`900 ${Y}px ${f}`,r.fillStyle=q,r.textAlign="center",r.textBaseline="middle",r.fillText(n.name,0,Y*.04),r.restore(),{canvas:a,vPx:$}}const k=[...n.name],N=Math.min(o*.78,($-G*2)/k.length),dt=Math.floor(N*.92);r.font=`900 ${dt}px ${f}`,r.fillStyle=q,r.textAlign="center",r.textBaseline="middle";const K=($-N*k.length)/2;return k.forEach((Y,Lt)=>r.fillText(Y,o/2,K+N*(Lt+.5)+dt*.04)),r.restore(),{canvas:a,vPx:$}}return{canvas:a,vPx:0}}function oS(n,t,e=Yo.W){const i=[],s=[],o=[],a=(f,u,h)=>{for(const d of[0,1,2,0,2,3])i.push(...f[d]),s.push(...u),o.push(...h[d])},r=n.h;a([[r.x0,r.y0,r.z],[r.x1,r.y0,r.z],[r.x1,r.y1,r.z],[r.x0,r.y1,r.z]],[0,0,1],[[0,.5],[1,.5],[1,1],[0,1]]);const l=n.v;if(l&&t>0){const f=t/e,u=l.x+.042,h=l.x-.042;a([[u,l.y0,l.z1],[u,l.y0,l.z0],[u,l.y1,l.z0],[u,l.y1,l.z1]],[1,0,0],[[f,0],[f,.5],[0,.5],[0,0]]),a([[h,l.y0,l.z0],[h,l.y0,l.z1],[h,l.y1,l.z1],[h,l.y1,l.z0]],[-1,0,0],[[f,0],[f,.5],[0,.5],[0,0]])}const c=new ue;return c.setAttribute("position",new Kt(i,3)),c.setAttribute("normal",new Kt(s,3)),c.setAttribute("uv",new Kt(o,2)),c}function aS(n,t){const e=new pa(n);return e.colorSpace=an,e.anisotropy=t,new er({map:e,emissiveMap:e,emissive:16777215,emissiveIntensity:.3,roughness:.55,metalness:0})}const $s=Math.PI,jt=1.3,Ks=1.05,pn=.7,va={snack:"#ffdc9a",noodle:"#ffd890",rice:"#ffe2a6",stirfry:"#ffd27f",hotpot:"#ffcf8f",breakfast:"#fff0c8",cafe:"#ffe6bd",dessert:"#fff1dc",drink:"#fff7e6",bar:"#ffb066",play:"#f3c6ff"};function Js(n,t,e,i=.12){const s=-n/2+i,o=n/2-i;return{x0:s,x1:o,y0:t,y1:t+(o-s)/Yo.ASPECT,z:e+.085}}function mr(n,t,e,i){return{x:n,z0:t+.01,z1:t+.01+Yo.VW,y0:e,y1:e+i}}function rS(n,t,e="#2c2f33",i=null){const s=t.h,o=(s.x0+s.x1)/2;if(n.box(s.x1-s.x0+.08,s.y1-s.y0+.08,.08,e,{x:o,y:s.y0-.04,z:s.z-.085+.04-.002}),i){const r=s.x1-s.x0+.14,l=s.y1-s.y0+.14,c=s.z+.01;n.box(r,.03,.03,i,{x:o,y:s.y1+.04,z:c,bucket:"neon"}),n.box(r,.03,.03,i,{x:o,y:s.y0-.07,z:c,bucket:"neon"}),n.box(.03,l,.03,i,{x:s.x0-.07,y:s.y0-.07,z:c,bucket:"neon"}),n.box(.03,l,.03,i,{x:s.x1+.07,y:s.y0-.07,z:c,bucket:"neon"}),n.mark("halo",o,(s.y0+s.y1)/2,c+.1,{color:i,size:2.6})}const a=t.v;a&&(n.box(.08,a.y1-a.y0+.08,a.z1-a.z0+.05,e,{x:a.x,y:a.y0-.04,z:(a.z0+a.z1)/2+.01}),n.mark("halo",a.x,(a.y0+a.y1)/2,(a.z0+a.z1)/2,{color:"#ffe4b0",size:1.6,sign:!0})),n.mark("halo",o,(s.y0+s.y1)/2,s.z+.15,{color:"#fff0c8",size:2.2,sign:!0})}function dc(n,t,e,i,s,o){n.box(t,i,.03,s,{y:.04,z:e,bucket:"glow"}),n.box(t*.9,.42,.06,"#3a3430",{y:.04,z:e+.03}),o()<.6&&n.box(.35,.5,.05,"#4a4038",{x:t*.25,y:.46,z:e+.03}),n.box(t+.1,.17,.12,"#8f969c",{y:.04+i,z:e+.06})}function Rh(n,t,e){n.box(t,.04,pn,"#cdbd9f",{z:e-pn/2}),n.box(t,.05,.06,"#9a8a72",{z:e-.03})}function lS(n,t){const{w:e,d:i,floors:s,rng:o,shop:a}=t,r=i/2,l=jt+(s-1)*Ks,c=mt(o,ae.tile),f=mt(o,ae.iron);n.box(e-.04,jt,i-pn,De(c,-.07),{z:-pn/2}),Rh(n,e,r);for(const h of[-1,1])n.box(.22,jt,.22,c,{x:h*(e/2-.11),z:r-.11});dc(n,e-.62,r-pn+.015,jt-.3,va[a.cat]||"#ffe0a0",o),n.box(e,l-jt,i,c,{y:jt});for(let h=2;h<=s;h++){const d=jt+(h-2)*Ks;h>2&&n.box(e+.03,.05,i+.03,De(c,-.1),{y:d-.025});const g=h===2?d+.64:d+.27,v=h===2?.3:.5;for(const m of[-1,1]){const p=m*e*.22;ga(n,p,g,r+.005,e*.3,v,o),o()<.72&&fc(n,p,g,r,e*.32,v+.03,f,o)}o()<.45&&Sh(n,-e*.44,g+.02,r,0),h===s&&o()<.35&&wh(n,-e*.22,g+v+.02,r+.17,e*.3,o);for(const m of[-1,1])n.box(.03,v,i*.3,o()<.55?mt(o,ae.lit):"#34445e",{x:m*(e/2+.01),y:g,z:-i*.15,bucket:"glow"})}n.box(e+.06,.07,i+.06,De(c,-.15),{y:l}),Eh(n,e,i,l+.07,De(c,-.04)),uc(n,e,i,l+.07,o);const u={h:Js(e,jt+.02,r),v:mr(e/2-.2,r,jt+.68,ye((s-1)*.92,1.1,2.6))};return{H:l,G:jt,sign:u,arcade:!0,front:{x:0,y:jt-.26,w:e-.62,h:jt-.3,z:r-pn+.1}}}function cS(n,t){const{w:e,d:i,rng:s,shop:o}=t,a=Math.min(3,Math.max(1,t.floors)),r=i/2,l=mt(s,["#a9533a","#b5603f","#9c4a33","#b8664a"]),c="#efe3cf",f=jt+(a-1)*Ks;n.box(e-.04,jt,i-pn,De(l,-.05),{z:-pn/2}),Rh(n,e,r);for(const h of[-1,1])n.box(.26,jt,.26,l,{x:h*(e/2-.13),z:r-.13});n.box(e-.5,.15,.24,l,{y:jt-.15,z:r-.12});for(const h of[-1,1])n.box(.32,.12,.24,l,{x:h*(e/2-.4),y:jt-.3,z:r-.12,rz:h*.62});if(dc(n,e-.7,r-pn+.015,jt-.36,va[o.cat]||"#ffe0a0",s),a>1){n.box(e,f-jt,i,l,{y:jt});for(let h=2;h<=a;h++){const d=jt+(h-2)*Ks;n.box(e+.04,.06,i+.04,c,{y:d-.03});const g=h===2?d+.64:d+.25,v=h===2?.26:.46;for(const m of[-1,0,1]){const p=m*e*.3,b=s()<.65?mt(s,ae.lit):"#34445e";n.box(.4,v,.03,b,{x:p,y:g,z:r+.005,bucket:"glow"}),n.cylC(.2,.03,10,b,{x:p,y:g+v,z:r+.005,rx:$s/2,bucket:"glow"}),n.box(.48,.05,.08,c,{x:p,y:g-.05,z:r+.03}),n.box(.08,.08,.05,c,{x:p,y:g+v+.17,z:r+.03})}}}n.box(e+.06,.09,i+.06,c,{y:f}),n.box(e,.34,.12,l,{y:f+.09,z:r-.06}),n.box(e+.04,.05,.16,c,{y:f+.43,z:r-.06}),n.gable(.14,.42,e*.5,l,{y:f+.48,z:r-.07,ry:$s/2}),n.gable(.16,.06,e*.54,c,{y:f+.88,z:r-.07,ry:$s/2}),n.cylC(.12,.03,10,c,{y:f+.68,z:r+0,rx:$s/2});for(const h of[-1,1])n.box(.1,.3,.1,c,{x:h*(e/2-.05),y:f+.48,z:r-.06}),n.ball(.07,c,{x:h*(e/2-.05),y:f+.84,z:r-.06});s()<.6&&uc(n,e*.8,i*.6,f+.09,s);const u={h:Js(e,jt+.02,r,.2),v:a>=2?mr(e/2-.2,r,jt+.66,ye((a-1)*.85,1,1.9)):null};return a===1&&(u.h=Js(e,jt+.08,r,.25)),{H:f+.9,G:jt,sign:u,arcade:!0,front:{x:0,y:jt-.32,w:e-.7,h:jt-.36,z:r-pn+.1}}}function fS(n,t){const{w:e,d:i,rng:s,shop:o}=t,a=Math.min(2,Math.max(1,t.floors)),r=i/2,l=mt(s,ae.tile),c=i-1.05,f=-i/2+c,u=1.25,h=a===2?u+Ks:u;n.box(e-.1,h,c,l,{z:-i/2+c/2}),dc(n,e-.7,f+.015,u-.32,va[o.cat]||"#ffe0a0",s);const d=mt(s,ae.awning);Ah(n,0,u-.02,f+.52,e-.05,1.05,d);for(const v of[-1,1])n.box(.05,u-.25,.05,"#9aa0a6",{x:v*(e/2-.1),z:r-.08});if(No(n,.3,f+.55,0,s,{shop:o.id,umbrella:!1,trim:d[0]}),n.ball(.05,"#fff3c4",{x:-.7,y:u-.25,z:f+.6,bucket:"neon"}),n.mark("halo",-.7,u-.25,f+.6,{color:"#ffd27a",size:1.3}),a===2){const v=u+.72;ga(n,-.5,v,f+.005,.8,.26,s),fc(n,-.5,v,f,.84,.3,mt(s,ae.iron),s),n.box(e-.04,.07,c+.06,De(l,-.15),{y:h,z:-i/2+c/2}),uc(n,e-.2,c,h+.07,s)}else n.gable(e+.05,.28,c+.2,mt(s,ae.sheet),{y:h,z:-i/2+c/2});const g={h:Js(e-.25,u+.18,f,.1),v:null};return a===2&&(g.v=mr(e/2-.25,f,u+.2,1.15)),{H:Math.max(h+.3,g.h.y1),G:u,sign:g,arcade:!1,front:{x:0,y:u-.28,w:e-.7,h:u-.32,z:f+.1}}}function uS(n,t){const{w:e,d:i,rng:s,shop:o}=t,a=Math.min(3,Math.max(1,t.floors)),r=i/2,l=mt(s,["#f3efe7","#e9e4da","#34403f","#d9cfc0","#fbfaf7"]),c=mt(s,["#8b5e3c","#a47148","#6b4a32"]),f=.5,u=r-f,h=jt+(a-1)*Ks;n.box(e-.04,h,i-f,l,{z:-f/2}),n.box(e*.56,jt-.38,.03,va.cafe,{x:-e*.13,y:.14,z:u+.01,bucket:"glow"}),n.box(e*.6,.05,.05,c,{x:-e*.13,y:jt-.24,z:u+.02}),n.box(e*.6,.05,.05,c,{x:-e*.13,y:.1,z:u+.02}),n.box(.48,jt-.24,.04,c,{x:e*.3,z:u+.02}),n.box(.06,.06,.05,"#d9a520",{x:e*.22,y:.55,z:u+.05}),n.box(e-.15,.04,.55,mt(s,["#1f3b2f","#2b2b2b","#7a2e2e","#e2d6bf"]),{y:jt-.06,z:u+.24,rx:.33}),n.box(e,.06,f,c,{z:r-f/2}),Ch(n,-e/2+.2,r-.16,s,3),n.cyl(.13,.13,.03,10,"#f2efe8",{x:e*.05,y:.36,z:r-.2}),n.box(.03,.36,.03,"#333",{x:e*.05,z:r-.2});for(const g of[-1,1])n.box(.16,.2,.16,"#f2efe8",{x:e*.05+g*.28,z:r-.2}),n.mark("sit",e*.05+g*.28,.2,r-.2,{ry:g>0?-$s/2:$s/2,seat:"stool",shop:o.id});for(let g=2;g<=a;g++){const v=jt+(g-2)*Ks,m=g===2?v+.62:v+.24,p=g===2?.34:.56;ga(n,-e*.12,m,u+.005,e*.62,p,s,{litRate:.85}),n.box(e*.62+.06,.04,.05,"#222",{x:-e*.12,y:m+p,z:u+.02}),n.box(.04,p,.05,"#222",{x:-e*.12,y:m,z:u+.02})}n.box(e+.04,.07,i-f+.04,De(l,-.12),{y:h,z:-f/2}),Eh(n,e,i-f,h+.07,De(l,-.05));for(let g=0;g<3;g++)n.ball(.16,mt(s,ae.leaf),{x:-e/2+.4+g*.5,y:h+.25,z:-.5});Hn(n,[-e/2+.15,h+.75,u-.2],[e/2-.15,h+.75,u-.2],6,s,{bulbs:!0,sag:.15});for(const g of[-1,1])n.box(.03,.7,.03,"#333",{x:g*(e/2-.15),y:h+.07,z:u-.2});const d={h:Js(e*.74,jt+.06,u,.05),v:mr(e/2-.2,u,jt+.1,.9)};return{H:h+.8,G:jt,sign:d,arcade:!1,front:{x:-e*.13,y:jt-.26,w:e*.56,h:jt-.38,z:u+.06}}}function hS(n,t){const{w:e,d:i,rng:s,shop:o}=t,a=Math.max(3,Math.min(10,t.floors)),r=i/2,l=.95,c=jt+(a-1)*l,f=mt(s,["#d9dcdf","#bfc5ca","#e8e2d6","#c9c3b8"]);n.box(e-.04,jt,i-pn,"#cfd2d4",{z:-pn/2}),Rh(n,e,r);for(const h of[-1,1])n.box(.24,jt,.24,f,{x:h*(e/2-.12),z:r-.12});dc(n,e-.62,r-pn+.015,jt-.3,va[o.cat]||"#ffe0a0",s),n.box(e,c-jt,i,f,{y:jt});for(let h=3;h<=a;h++){const d=jt+(h-2)*l;n.box(e-.18,l*.58,.03,s()<.72?mt(s,ae.lit):"#34445e",{y:d+.2,z:r+.01,bucket:"glow"});for(const g of[-1,1])n.box(.03,l*.58,i-.3,s()<.6?mt(s,ae.lit):"#34445e",{x:g*(e/2+.01),y:d+.2,bucket:"glow"});s()<.3&&Sh(n,-e*.44,d+.08,r,0)}n.box(e+.1,.16,i+.1,De(f,-.12),{y:c}),n.box(e*.5,.5,i*.4,De(f,-.05),{y:c+.16,z:-.3}),n.box(.04,.9,.04,"#777",{x:e*.3,y:c+.16,z:.3}),n.ball(.05,"#ff3b30",{x:e*.3,y:c+1.08,z:.3,bucket:"neon"}),Th(n,-e*.28,c+.16,i*.25,s);const u={h:Js(e,jt+.02,r),v:mr(e/2-.2,r,jt+.7,ye((a-2)*.85,1.3,2.6))};return{H:c+.2,G:jt,sign:u,arcade:!0,front:{x:0,y:jt-.26,w:e-.62,h:jt-.3,z:r-pn+.1}}}function qp(n,t,e,i,s,o,a,r,l,c){n.box(s,o,a,r,{x:t,y:e,z:i});const f=Math.floor(s/.16);for(let u=0;u<=f;u++)n.box(.03,o-.08,.03,De(r,-.1),{x:t-s/2+u*s/f,y:e+.04,z:i+a/2+.01});for(let u=0;u<=8;u++)n.box(.03,o-.08,.03,De(r,-.1),{x:t+s/2+.01,y:e+.04,z:i-a/2+u*a/8});n.box(s+.04,.06,a+.04,De(r,-.2),{x:t,y:e+o-.03,z:i}),c&&n.box(s-.6,o-.4,.03,c,{x:t,y:e+.12,z:i+a/2+.03,bucket:"glow"})}function dS(n,t){const{w:e,d:i,rng:s,shop:o}=t,a=Math.min(2,Math.max(1,t.floors)),r=i/2,l=mt(s,["#e76f51","#2a9d8f","#f4a261","#3d7fb8","#e9c46a"]),c=mt(s,["#264653","#e76f51","#2a9d8f","#8d99ae"]),f=e-.2,u=1.15,h=1.6,d=r-.75-h/2;qp(n,0,0,d,f,u,h,l,s,va[o.cat]||"#ffe0a0"),a===2&&qp(n,-.15,u,d-.1,f*.82,u,h,c,s,mt(s,ae.lit)),n.box(e,.08,.75,"#8b5e3c",{z:r-.375});for(const m of[-1,1])n.box(.05,1.7,.05,"#3a3a3a",{x:m*(e/2-.08),z:r-.06});Hn(n,[-e/2+.08,1.7,r-.06],[e/2-.08,1.7,r-.06],7,s,{bulbs:!0,sag:.18,colors:["#ffe3a1","#ffb3c7","#a5e8ff","#fff3b0"]}),Mi(n,-.6,r-.38,s,{n:2,shop:o.id,round:!0});const g=a===2?u*2:u,v={h:Js(f*.86,u+.06,d+h/2+(a===2?-.1:0),.05),v:null};return a===1&&n.box(f*.9,.08,.06,"#2c2f33",{y:u,z:d+h/2+.03}),{H:Math.max(g,v.h.y1)+.2,G:u,sign:v,arcade:!1,front:{x:0,y:u-.28,w:f-.6,h:u-.4,z:d+h/2+.06}}}const Yp={tiantian:lS,oldhouse:cS,stall:fS,cafe:uS,tower:hS,container:dS};function pS(n,t,e,i,s,o){const a=o/2,r=t.cat;if(!e.arcade){r==="drink"&&Gp(n,-s/2+.3,a+.12,mt(i,["#c99a6b","#e8c39e","#9ec96b"]));return}const l=a-.32;["snack","noodle","breakfast","rice"].includes(r)?(Hp(n,-.62,l,i,{shop:t.id}),i()<.7&&Mi(n,.55,a-.3,i,{n:2,shop:t.id,round:!1})):r==="dessert"?(Hp(n,-.62,l,i,{shop:t.id,glass:"#d8f1ff"}),Mi(n,.55,a-.3,i,{n:2,shop:t.id,round:!0})):r==="stirfry"||r==="hotpot"?(Mi(n,-.55,a-.3,i,{n:4,shop:t.id,round:!0,top:"#f1ece2"}),Mi(n,.62,a+.32,i,{n:3,shop:t.id,round:!0,top:"#f1ece2"}),WM(n,s/2-.42,a-.55,i),n.mark("steam",-.55,.5,a-.3,{shop:t.id})):r==="drink"?(Gp(n,-s/2+.42,a+.12,mt(i,["#c99a6b","#e8c39e","#9ec96b"])),n.box(1,.75,.3,"#f4f1ea",{x:.35,z:l+.05}),n.box(.95,.3,.03,"#fff7e0",{x:.35,y:.75,z:l+.21,bucket:"glow"})):r==="bar"?(bn(n,-.75,jt-.38,a-.12,"#d7262e",.75),bn(n,.75,jt-.38,a-.12,"#f4efe6",.75),Hm(n,0,jt-.5,a-pn+.06,s-.8,mt(i,["#1f2a44","#5a1f1f","#2d2d2d"])),n.cyl(.16,.16,.42,10,"#7a4f2e",{x:.9,z:a-.35}),n.box(.5,.05,.5,"#5c3d24",{x:.9,y:.42,z:a-.35})):r==="play"?(Vp(n,-.8,l-.05,0,i),Vp(n,-.2,l-.05,0,i),n.box(.5,.9,.06,"#1a1a2e",{x:.75,y:.1,z:l}),n.box(.42,.6,.03,"#7cf7ff",{x:.75,y:.25,z:l+.04,bucket:"neon"})):r==="cafe"&&(Ch(n,-s/2+.35,a-.15,i,3),Zs(n,.6,a-.2,$s))}function mS(n,t,e,i,s){var c,f;const o=Yp[(c=t.look)==null?void 0:c.style]?t.look.style:"tiantian",a=Math.max(1,Math.min(10,((f=t.look)==null?void 0:f.floors)||2)),r=Yp[o](n,{w:i,d:s,floors:a,rng:e,shop:t}),l=t.cat==="bar"?mt(e,["#ff4fd8","#5ef0ff","#ff7a45"]):t.cat==="play"?mt(e,["#5ef0ff","#ff4fd8","#a6ff4f"]):null;return rS(n,r.sign,"#2c2f33",l),pS(n,t,r,e,i,s),r.style=o,r.vLen=r.sign.v?r.sign.v.y1-r.sign.v.y0:0,r.labelY=Math.max(r.H,r.sign.v?r.sign.v.y1:0)+.45,r.queue={x:.15,z:s/2+.32},r}const he=Math.PI,Qs=8.6,ci=Qs*Math.cos(he/6),Ha=Array.from({length:6},(n,t)=>[Qs*Math.sin(t*he/3),Qs*Math.cos(t*he/3)]),gS=Array.from({length:6},(n,t)=>[Math.sin(he/6+t*he/3),Math.cos(he/6+t*he/3)]),$o=9.2,qe={shopZ:-.8,shopW:3,shopD:2.8,shopXs:[-4.65,-1.55,1.55,4.65],road:[.62,2.48],walk:3.05,river:[3.1,5.9],queueZ:.98,slots:{BC:[0,-5.6],BL:[-4.1,-4],BR:[4.1,-4],FL:[-3.3,4.5],FR:[3.3,4.5],FC:[0,6.15]},water:{river:{bed:-.34,level:-.14},sea:{bed:-.42,level:-.17}}},Zp=(qe.road[0]+qe.road[1])/2,vS={BC:[-2.4,-7.4,2.4,-3.9],BL:[-5.9,-5.7,-2.3,-2.35],BR:[2.3,-5.7,5.9,-2.35],FL:[-5.1,3,-1.5,6.1],FR:[1.5,3,5.1,6.1],FC:[-1.5,5.3,1.5,7.7]};function xS(n,t,e=0){return gS.every(([i,s])=>i*n+s*t<=ci-e)}function Ph(n,t,e){return n==="river"?e>qe.river[0]-.15&&e<qe.river[1]+.15:n==="sea"?e>3&&.6*t+.8*e>4.45&&t<Hl[0]+.15&&e<Hl[1]+.15:!1}function Lh(n,t,e){let i=!1;for(let s=0,o=n.length-1;s<n.length;o=s++){const[a,r]=n[s],[l,c]=n[o];r>e!=c>e&&t<(l-a)*(e-r)/(c-r)+a&&(i=!i)}return i}const gr=(n,t,e)=>n.some(i=>Lh(i,t,e));function Dh(n){let t=0;for(let e=0;e<n.length;e++){const[i,s]=n[e],[o,a]=n[(e+1)%n.length];t+=i*a-o*s}return t/2}function Gm(n,t,e){const i=t[0]-n[0],s=t[1]-n[1],o=Math.hypot(i,s)||1;return[e*s/o,-e*i/o]}function Wm(n,t,e){let i=1/0;for(let s=0;s<n.length;s++){const[o,a]=n[s],[r,l]=n[(s+1)%n.length],c=r-o,f=l-a,u=ye(((t-o)*c+(e-a)*f)/(c*c+f*f||1),0,1);i=Math.min(i,Math.hypot(t-o-c*u,e-a-f*u))}return i}function _S(n,t,[e,i],[s,o]){const a=s-e,r=o-i,l=ye(((n-e)*a+(t-i)*r)/(a*a+r*r||1),0,1);return Math.hypot(n-e-a*l,t-i-r*l)}function yS(n,t,e,i){const s=[];for(let o=0;o<n.length;o++){const a=n[o],r=n[(o+1)%n.length],l=t*a[0]+e*a[1]-i,c=t*r[0]+e*r[1]-i;if(l<=0&&s.push(a),l<0&&c>0||l>0&&c<0){const f=l/(l-c);s.push([a[0]+(r[0]-a[0])*f,a[1]+(r[1]-a[1])*f])}}return s.filter((o,a)=>{const r=s[(a+1)%s.length];return Math.abs(o[0]-r[0])+Math.abs(o[1]-r[1])>1e-6})}const Kp=(n,t)=>t.reduce((e,i)=>e.length?yS(e,...i):e,n),bS=([n,t,e])=>[-n,-t,-e],MS=n=>n.map((t,e)=>[...n.slice(0,e),bS(t)]);function Jp(n,t,e){let i=0,s=1;for(const[o,a,r]of e){const l=o*n[0]+a*n[1]-r,c=o*(t[0]-n[0])+a*(t[1]-n[1]);if(Math.abs(c)<1e-9){if(l>0)return null;continue}const f=-l/c;c>0?s=Math.min(s,f):i=Math.max(i,f)}return s-i>1e-6?[i,s]:null}function SS(n,t,e,i){const s=t*t+e*e,o=[t*i/s,e*i/s],a=[-e,t],r=[];for(let c=0;c<n.length;c++){const f=n[c],u=n[(c+1)%n.length],h=t*f[0]+e*f[1]-i,d=t*u[0]+e*u[1]-i;if(h>=0==d>=0)continue;const g=h/(h-d),v=[f[0]+(u[0]-f[0])*g,f[1]+(u[1]-f[1])*g];r.push(((v[0]-o[0])*a[0]+(v[1]-o[1])*a[1])/s)}r.sort((c,f)=>c-f);const l=[];for(let c=0;c+1<r.length;c+=2)l.push([[o[0]+a[0]*r[c],o[1]+a[1]*r[c]],[o[0]+a[0]*r[c+1],o[1]+a[1]*r[c+1]]]);return l}const fl=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e],Hl=[ci+7,Qs+6],wS={river:{region:[[0,1,qe.river[1]],[0,-1,-3.1]],bank:"#b0a690",bedColor:"#6f8c86"},sea:{region:[[0,-1,-3.1],[-.6,-.8,-4.6],[1,0,Hl[0]],[0,1,Hl[1]]],bank:"#e2cf9c",bedColor:"#d6c391"}};class ES{constructor(){this.pos=[],this.nor=[],this.col=[]}tri(t,e,i,s,o){const a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],r=[i[0]-t[0],i[1]-t[1],i[2]-t[2]];let l=[a[1]*r[2]-a[2]*r[1],a[2]*r[0]-a[0]*r[2],a[0]*r[1]-a[1]*r[0]];o&&l[0]*o[0]+l[1]*o[1]+l[2]*o[2]<0&&([e,i]=[i,e],l=l.map(u=>-u));const c=Math.hypot(...l)||1,f=new Ft(s);for(const u of[t,e,i])this.pos.push(u[0],u[1],u[2]),this.nor.push(l[0]/c,l[1]/c,l[2]/c),this.col.push(f.r,f.g,f.b)}quad(t,e,i,s,o,a){this.tri(t,e,i,o,a),this.tri(t,i,s,o,a)}fan(t,e,i,s=TS){for(let o=1;o<t.length-1;o++)this.tri([t[0][0],e,t[0][1]],[t[o][0],e,t[o][1]],[t[o+1][0],e,t[o+1][1]],i,s)}geometry(){const t=new ue;return t.setAttribute("position",new Kt(this.pos,3)),t.setAttribute("normal",new Kt(this.nor,3)),t.setAttribute("color",new Kt(this.col,3)),t}}const TS=[0,1,0],AS=[0,-1,0],Qp=["#8a7461","#776656","#66594c","#574d44","#4a423b"];function CS(n,t,e){let i=1/0,s=-1/0,o=1/0,a=-1/0;for(const[h,d]of t)i=Math.min(i,h),s=Math.max(s,h),o=Math.min(o,d),a=Math.max(a,d);const r=Math.max(1.2,Math.max(s-i,a-o)/16),l=[];for(let h=i+r/2;h<s;h+=r)for(let d=o+r/2;d<a;d+=r)Lh(t,h,d)&&l.push([h,d,Wm(t,h,d)]);l.sort((h,d)=>d[2]-h[2]);const c=[];for(const h of l){if(c.length>=7)break;const d=Math.min(h[2]*.95,9);if(d<.8)break;c.some(g=>Math.hypot(g[0]-h[0],g[1]-h[1])<(g[2]+d)*.75)||c.push([h[0],h[1],d])}const f=7,u=-2.2+.02;for(const[h,d,g]of c){const v=1.2+g*1.05,m=[[u,g],[u-v*.35,g*.72],[u-v*.7,g*.4]],p=m.map(([x,P],T)=>Array.from({length:f},(A,C)=>{const E=(C+T%2*.5)/f*he*2,S=T===0?P:P*(.82+e()*.3);return[h+Math.sin(E)*S,T===0?x:x+(e()-.5)*.5,d+Math.cos(E)*S]}));for(let x=0;x<m.length-1;x++)for(let P=0;P<f;P++){const T=p[x][P],A=p[x][(P+1)%f],C=p[x+1][(P+1)%f],E=p[x+1][P],S=x===0&&e()<.22?mt(e,["#6f8a4f","#7d9655","#647f48"]):Qp[x+1];n.quad(T,A,C,E,S,[(T[0]+A[0])/2-h,-.3,(T[2]+A[2])/2-d])}const b=[h+(e()-.5)*.6,u-v,d+(e()-.5)*.6],_=p[p.length-1];for(let x=0;x<f;x++)n.tri(_[x],_[(x+1)%f],b,Qp[4],[_[x][0]-h,-.6,_[x][2]-d])}}function Xm(n,t,e,i){const s=new ES,o=De(t,-.1),a="#9b7653",r="#86664a",l="#755a42",c=wS[i],f=i?qe.water[i]:null,u=c==null?void 0:c.region,h=u?MS(u):null,d=[],g=[];for(const m of n){const p=Dh(m)>0?1:-1,b=Xo.triangulateShape(m.map(([_,x])=>new Et(_,x)),[]);for(const[_,x,P]of b){const T=[m[_],m[x],m[P]];if(s.fan(T,-2.2,"#5d5046",AS),!u){s.fan(T,0,t);continue}const A=Kp(T,u);A.length>=3&&(s.fan(A,f.bed,c.bedColor),d.push(A));for(const C of h){const E=Kp(T,C);E.length>=3&&s.fan(E,0,t)}}for(let _=0;_<m.length;_++){const x=m[_],P=m[(_+1)%m.length],T=Gm(x,P,p),A=[T[0],0,T[1]],C=u?Jp(x,P,u):null,E=C?[[0,C[0],!1],[C[0],C[1],!0],[C[1],1,!1]].filter(([S,L])=>L-S>1e-6):[[0,1,!1]];for(const[S,L,H]of E){const $=fl(x,P,S),F=fl(x,P,L),q=H?[[-.6,f.bed,a]]:[[-.14,0,o],[-.6,-.14,a]];q.push([-1.35,-.6,r],[-2.2,-1.35,l]);for(const[G,k,N]of q)s.quad([$[0],G,$[1]],[F[0],G,F[1]],[F[0],k,F[1]],[$[0],k,$[1]],N,A);H&&g.push({P:$,Q:F,n:T})}}u&&u.forEach(([_,x,P],T)=>{const A=u.filter((C,E)=>E!==T);for(const[C,E]of SS(m,_,x,P)){const S=Jp(C,E,A);if(!S)continue;const L=fl(C,E,S[0]),H=fl(C,E,S[1]);s.quad([L[0],f.bed,L[1]],[H[0],f.bed,H[1]],[H[0],0,H[1]],[L[0],0,L[1]],c.bank,[-_,0,-x])}}),CS(s,m,e)}const v=u?{kind:i,tris:d,level:f.level,edges:g}:null;return{geo:s.geometry(),water:v}}function df(n,t){const e=n[0],i=Dh(e)>0?1:-1;let s=0;const o=e.map((u,h)=>{const d=e[(h+1)%e.length],g=Math.hypot(d[0]-u[0],d[1]-u[1]);return s+=g,g});let a=t()*s,r=0;for(;r<e.length-1&&a>o[r];)a-=o[r++];const l=e[r],c=e[(r+1)%e.length],f=ye(a/(o[r]||1),.05,.95);return{x:l[0]+(c[0]-l[0])*f,z:l[1]+(c[1]-l[1])*f,n:Gm(l,c,i)}}function jm(n,t,e,i,s=1){const o=-2.1500000000000004;for(let a=0;a<Math.round(10*s);a++){const r=df(t,e),l=.8+e()*2.4,c=r.x-r.n[0]*.25,f=r.z-r.n[1]*.25;n.rod([c,o,f],[c-r.n[0]*.4+(e()-.5)*.4,o-l,f-r.n[1]*.4+(e()-.5)*.4],.05,mt(e,["#5b4632","#4e3d2c","#6a5440"]))}for(let a=0;a<Math.round(16*s);a++){const r=df(t,e);if(i&&Ph(i.kind,r.x,r.z))continue;const l=2+Math.floor(e()*4),c=r.x+r.n[0]*.06,f=r.z+r.n[1]*.06;for(let u=0;u<l;u++)n.ball(.13+e()*.08,mt(e,ae.leaf),{x:c+(e()-.5)*.12,y:-.1-u*.27,z:f+(e()-.5)*.12,sy:1.25})}for(let a=0;a<3;a++){const r=df(t,e),l=1.6+e()*2.2,c=r.x+r.n[0]*l,f=r.z+r.n[1]*l;if(gr(t,c,f))continue;const u=-3.6-e()*3.6,h=.35+e()*.45;n.ball(h,mt(e,["#7a6a58","#8a7461","#66594c"]),{x:c,y:u,z:f,sx:1.25,sy:.85}),n.ball(h*.8,mt(e,ae.leaf),{x:c,y:u+h*.62,z:f,sx:1.4,sy:.32})}}const RS={beitou:"hill",wenshan:"hill",xindian:"hill",northcoast:"hill",keelung:"hill",qingpu:"farm",daxi:"farm",tamsui:"town",xinzhuang:"town",neihu:"town",nangang:"town",sanying:"town"},qm=["#ece6da","#ddd6c8","#cfd6dc","#e8d6c2","#c3cbd0","#f2ede2","#d9cfc0"],PS=["#b5523b","#8a8f94","#c46a3c","#6f7a83"],LS=["#b8d47a","#9cc865","#d8cf7a","#a7cf6e","#c9d98a"];function Ua(n,t,e,i,s=1){n.cyl(.05*s,.07*s,.36*s,4,"#6d5a43",{x:t,z:e}),i()<.5?n.cone(.42*s,1.15*s,6,mt(i,ae.leaf),{x:t,y:.28*s,z:e}):n.ball(.48*s,mt(i,ae.leaf),{x:t,y:.72*s,z:e,sy:.9})}function t0(n,t,e,i,s,o){const a=1+Math.floor(i()*3);for(let r=0;r<a;r++){const l=.55+i()*.7,c=.55+i()*.7,f=(.45+i()*1.3)*s,u=t+(i()-.5)*1,h=e+(i()-.5)*1;n.box(l,f,c,mt(i,qm),{x:u,z:h}),n.box(l*.92,.06,c*.92,"#9aa1a6",{x:u,y:f,z:h}),o&&f>.7&&n.box(l*.66,.07,.02,"#fff1c4",{x:u,y:f*.62,z:h+c/2+.01,bucket:"glow"})}}function pf(n,t,e,i){const s=(i()-.5)*.6;n.at(t,0,e,s,()=>{n.box(.9,.5,.62,mt(i,qm)),n.gable(.98,.32,.7,mt(i,PS),{y:.5})})}function e0(n,t,e,i){const s=Math.round(i()*3)*(he/2)+(i()-.5)*.3;n.at(t,0,e,s,()=>{const o=mt(i,LS);n.box(1.7,.03,1.15,o);for(let a=0;a<3;a++)n.box(1.65,.035,.05,De(o,-.12),{z:-.38+a*.38})})}function DS(n,t,e,i,s){const o=mt(i,["#7fb069","#6fa35c","#8dbb6f","#76a862"]);n.cone(1.5*s,(.9+i()*.9)*s,7,o,{x:t,z:e,ry:i()*he}),i()<.6&&n.cone(.95*s,(.7+i()*.6)*s,6,De(o,-.08),{x:t+(i()-.5)*1.6*s,z:e+(i()-.5)*1.2*s})}function IS(n,t,e,i,s,o,a){const r=t.country||RS[t.id]||"city",l=a?120:210,c=i()*100,f=(v,m)=>Math.sin(v*.19+c)*Math.cos(m*.23-c*.7)+.5*Math.sin((v+m)*.41+c*1.3),u=ye(.7+t.residents*.45,.8,1.5);let h=0;for(const v of e)h+=Math.abs(Dh(v));const d=Math.max(r==="city"?1.9:2.2,Math.sqrt(Math.max(1,h-270)/l));let g=0;for(const v of e){let m=1/0,p=-1/0,b=1/0,_=-1/0;for(const[x,P]of v)m=Math.min(m,x),p=Math.max(p,x),b=Math.min(b,P),_=Math.max(_,P);for(let x=m+d/2;x<p;x+=d)for(let P=b+d/2;P<_;P+=d){if(g>=l)return;const T=x+(i()-.5)*d*.7,A=P+(i()-.5)*d*.7;if(Math.hypot(T,A)<$o+.8||!Lh(v,T,A)||Ph(s,T,A))continue;const C=Wm(v,T,A);if(C<.75||o.some(([L,H])=>_S(T,A,L,H)<1.5))continue;g++;const E=f(T,A),S=i();if(r==="city")E>-.55?t0(n,T,A,i,u*(C>4?1.15:.9),S<.7):S<.6?Ua(n,T,A,i,.9+i()*.3):Bm(n,T,A,i,1.4);else if(r==="town")E>.35?t0(n,T,A,i,.75,S<.5):E>-.3?(S<.55?pf:Ua)(n,T,A,i,1):S<.6?e0(n,T,A,i):Ua(n,T,A,i,1.1);else if(r==="hill"){const L=ye(C/3,.7,1.6);E>.25&&C>2.2&&Math.hypot(T,A)>$o+2.6*L?DS(n,T,A,i,L):E>-.45||S<.5?Ua(n,T,A,i,.9+i()*.5):pf(n,T,A,i)}else E>.15?e0(n,T,A,i):E>-.25&&S<.35?n.cylC(.55+i()*.45,.03,10,"#7fb3c9",{x:T,y:.02,z:A}):S<.45?pf(n,T,A,i):Ua(n,T,A,i,1)}}}function US(n,t,e,i){const[s,o]=qe.road,a=2*ci;n.box(a,.012,3.12,t.pave,{z:-.94}),n.box(a,.024,o-s,"#5c6066",{z:(s+o)/2});for(let f=0;f<3;f++)n.box(.4+e()*.6,.027,.3+e()*.4,mt(e,["#53575d","#676b71"]),{x:(e()-.5)*a*.8,z:s+.35+e()*(o-s-.7)});n.box(a,.03,.05,"#d1352e",{z:s+.07}),n.box(a,.03,.05,"#e5bf35",{z:o-.07});const r=(o+qe.walk)/2;n.box(a,.08,qe.walk-o,t.pave,{z:r}),n.box(a,.085,.06,"#c9c2b4",{z:o+.03}),XM(n,0,s,o,.95);for(const f of[-6.3,-2.2,2.3,6.3])VM(n,f,r+.05,0);const l=[-4.3,.9,4.4];for(const f of l)GM(n,f,r+.12);for(let f=0;f<l.length-1;f++)Ba(n,[l[f],2.38,r+.12],[l[f+1],2.38,r+.12],.2),Ba(n,[l[f]+.25,2.18,r+.12],[l[f+1]+.25,2.18,r+.12],.27);for(const f of l)Ba(n,[f,2.32,r+.12],[f+(e()-.5)*1.8,1.6,.6],.22),e()<.6&&Ba(n,[f+.3,2.16,r+.12],[f+(e()-.5)*2.4,1.5,.6],.18);for(const f of[-5.3,-1,3.4])tn(n,f,r+.05,e,"round",.72);const c=ye(.3+t.residents*.28,.35,.8);cl(n,-6.9,-.9,o-.3,e,c,he),cl(n,.9,6.9,o-.3,e,c,he),cl(n,-7,-6.35,s+.33,e,.9,0),cl(n,6.35,7,s+.33,e,.9,0);for(const[f,u]of[[-1,i.left],[1,i.right]]){if(u)continue;const h=f*(ci-.22);for(let d=0;d<6;d++)n.box(.08,.3,.3,d%2?"#f4f4f0":"#d7262e",{x:h,y:.2,z:s+.16+d*.31});for(const d of[s+.1,o-.1])n.box(.06,.55,.06,"#59606a",{x:h,z:d})}}function kS(n){if(n<=4)return{w:qe.shopW,xs:n===4?qe.shopXs:Array.from({length:n},(e,i)=>(i-(n-1)/2)*3.1)};const t=Math.min(3.1,13.8/n);return{w:t-.1,xs:Array.from({length:n},(e,i)=>(i-(n-1)/2)*t)}}function NS(n,t){const{w:e,xs:i}=kS(t.length);return t.map((s,o)=>{const a=i[o],r=qe.shopZ,l=_n(di(s.id)),c=n.marks.length;let f;n.at(a,0,r,0,()=>{f=mS(n,s,l,e,qe.shopD)});for(let h=c;h<n.marks.length;h++)n.marks[h].shop==null&&(n.marks[h].shop=s.id);const u=a<0?-1:1;return{shop:s,index:o,x:a,z:r,w:e,spec:f,queue:{x:a+f.queue.x,z:qe.queueZ,dir:u}}})}function mf(n,t,e,i,s){const[o,a]=qe.slots[e];switch(t){case"apartments":{const r=ye(Math.round(3+s()*2+i.residents),3,7);Wp(n,o-.85,a,1.6,2,r,s),Wp(n,o+.85,a+.12,1.6,2,ye(r+Math.round(s()*2-1),3,7),s);break}case"houses":jM(n,o,a+.2,3.3,1.7,4,s);break;case"park":QM(n,o,a,3.2,2.6,s);break;case"lot":JM(n,o,a,3,2.1,s),tn(n,o+1.7,a-.9,s,"round",.8);break;case"conv":n.box(3.1,.03,2.9,i.pave,{x:o,z:a}),ZM(n,o,a-.5,0,s);break;case"shrine":n.box(2.6,.03,2,i.pave,{x:o,z:a}),YM(n,o-.55,a-.2,0,s);break;case"templeSmall":Du(n,o,a,0,s,.82);break;case"mrt":n.box(3.1,.03,2.7,i.pave,{x:o,z:a}),KM(n,o-.75,a-.15,0),Xp(n,o+.85,a+.55,0);for(let r=0;r<4;r++)n.at(o+.35+r*.28,0,a-.65,.25,()=>{n.cylC(.08,.02,8,"#2a2a2a",{z:.14,y:.08,rz:he/2}),n.cylC(.08,.02,8,"#2a2a2a",{z:-.14,y:.08,rz:he/2}),n.box(.03,.03,.3,"#f2c14e",{y:.14})});break;case"market":{n.box(3.1,.03,2.6,i.pave,{x:o,z:a});for(let r=0;r<3;r++){const l=o-1+r;Ah(n,l,1,a-.2,.9,.9,mt(s,ae.awning));for(const c of[-1,1])n.box(.04,.9,.04,"#888",{x:l+c*.42,z:a+.2});n.box(.8,.45,.55,"#c9b28a",{x:l,z:a-.2});for(let c=0;c<6;c++)n.ball(.07,mt(s,["#e63946","#f4a261","#8ac926","#ffca3a","#6a994e","#ff924c"]),{x:l-.3+c%3*.3,y:.5,z:a-.35+Math.floor(c/3)*.28});n.mark("stand",l,0,a+.55,{ry:he})}break}case"bus":Xp(n,o-.4,a-.2,0),tn(n,o+.9,a-.3,s,"round",.85),Ch(n,o-1.1,a+.5,s,3);break;case"plaza":n.box(2.4,.03,1.8,i.pave,{x:o,z:a}),Zs(n,o-.5,a+.2,he),Zs(n,o+.5,a+.2,he),tn(n,o,a-.5,s,"round",1);break}}function Ym(n,t){return t==="river"?n==="FL"||n==="FR"||n==="FC":t==="sea"?n==="FR"||n==="FC":!1}function zS(n,t,e,i,s,o){const a=u=>!i.has(u)&&!Ym(u,s),r=["FL","FR"].filter(a);e()<.5&&r.reverse();const l=["BL","BR","BC"].filter(a),c=[];t.stations.length&&c.push("mrt"),c.push("conv"),t.residents>=1.2&&c.push("market");for(const u of r){const h=c.shift()||mt(e,["park","lot","park"]);i.set(u,h),mf(n,h,u,t,e)}let f=!1;if(a("FC")){const u=o?mt(e,["bus","plaza"]):"shrine";f=u==="shrine",i.set("FC",u),mf(n,u,"FC",t,e)}for(const u of l){let h;!o&&!f?(h="templeSmall",f=!0):c.length&&c[0]!=="market"?h=c.shift():h=t.residents>=1?mt(e,["apartments","apartments","houses"]):mt(e,["houses","park","apartments"]),i.set(u,h),mf(n,h,u,t,e)}}function Zm(n,t,e,i,s=["round"],o=[Ha]){const a=[],r=[...e.keys()].map(c=>vS[c]),l=(c,f)=>!xS(c,f,.5)||!gr(o,c,f)||f>-2.55&&f<3.15||Ph(i,c,f)||r.some(([u,h,d,g])=>c>u-.2&&c<d+.2&&f>h-.2&&f<g+.2)?!1:a.every(([u,h])=>Math.hypot(u-c,h-f)>.85);for(let c=0;c<160&&a.length<26;c++){const f=(t()*2-1)*ci,u=(t()*2-1)*Qs;if(!l(f,u))continue;a.push([f,u]);const h=t();if(h<.45)tn(n,f,u,t,mt(t,s),.8+t()*.45);else if(h<.75)Bm(n,f,u,t,.9+t()*.6);else{const d=mt(t,["#ff8fab","#ffd166","#ffffff","#f4a261","#cdb4db"]);for(let g=0;g<5;g++)n.ball(.045,d,{x:f+(t()-.5)*.5,y:.05,z:u+(t()-.5)*.5})}}}function OS(n,t){const e=t.find(a=>a.type==="gondolaBase"),i=t.find(a=>a.type==="gondolaTop");if(!e||!i)return null;const s=new D(e.pos.x,4.7,e.pos.z),o=new D(i.pos.x,i.pos.y+1.9,i.pos.z);n.box(.16,s.y-e.pos.y,.16,"#9aa0a6",{x:s.x,y:e.pos.y,z:s.z}),n.box(.16,o.y-i.pos.y,.16,"#9aa0a6",{x:o.x,y:i.pos.y,z:o.z});for(const a of[s,o])n.box(.6,.08,.12,"#7d848b",{x:a.x,y:a.y-.05,z:a.z});for(const a of[-.22,.22]){let r=null;for(let l=0;l<=10;l++){const c=l/10,f=[s.x+(o.x-s.x)*c+a,s.y+(o.y-s.y)*c-Math.sin(c*he)*.35,s.z+(o.z-s.z)*c];r&&n.rod(r,f,.025,"#3a3d42"),r=f}}return{a:s,b:o,sag:.35}}const Km=new Un({visible:!1}),FS=new Ms(1,1,.04);let ul=null;function $S(){if(ul)return ul;const n=document.createElement("canvas");n.width=16,n.height=64;const t=n.getContext("2d");for(let i=0;i<64;i+=8)t.fillStyle="#c4c9ce",t.fillRect(0,i,16,5),t.fillStyle="#8e959b",t.fillRect(0,i+5,16,3);const e=new pa(n);return e.colorSpace=an,e.wrapS=Za,e.wrapT=Za,e.repeat.set(1,3),ul=new er({map:e,roughness:.55,metalness:.35}),ul}const n0=new ne;function Jm(n){const t=Math.max(.002,n.k);n0.makeScale(n.w,n.h*t,1).setPosition(n.x,n.top-n.h*t/2,n.z),n.inst.setMatrixAt(n.index,n0),n.inst.instanceMatrix.needsUpdate=!0}function Qm(n,t){for(const e of["solid","glow","neon"]){if(!t[e])continue;const i=new fe(t[e],Sn[e]);i.castShadow=e==="solid",i.receiveShadow=e==="solid",i.matrixAutoUpdate=!1,i.updateMatrix(),n.add(i)}}function BS(n,t){const e=[];for(const h of t.tris)for(let d=1;d<h.length-1;d++){const[g,v,m]=[h[0],h[d],h[d+1]],p=(v[1]-g[1])*(m[0]-g[0])-(v[0]-g[0])*(m[1]-g[1])>0;for(const b of p?[g,v,m]:[g,m,v])e.push(b[0],t.level,b[1])}const i=new ue;i.setAttribute("position",new Kt(e,3)),i.computeVertexNormals();const s=new fe(i,Bp.surface);s.renderOrder=1,n.add(s);const o=[],a=[],r=[],l=7.5,c=5;for(const{P:h,Q:d,n:g}of t.edges){const v=Math.hypot(d[0]-h[0],d[1]-h[1]),m=o.length/3;for(let p=0;p<=c;p++){const b=p/c,_=.05+.9*b*b,x=t.level+.02-l*b;for(const[P,T]of[[h,0],[d,v]])o.push(P[0]+g[0]*_,x,P[1]+g[1]*_),a.push(T,b)}for(let p=0;p<c;p++){const b=m+p*2;r.push(b,b+1,b+3,b,b+3,b+2)}}if(!o.length)return;const f=new ue;f.setAttribute("position",new Kt(o,3)),f.setAttribute("uv",new Kt(a,2)),f.setIndex(r);const u=new fe(f,Bp.fall);u.renderOrder=2,n.add(u)}function HS(n,t,e,i){const s=new Si(FS,$S(),Math.max(1,t.length));s.frustumCulled=!1,n.add(s);const o=[];return{shops:t.map((r,l)=>{const{canvas:c,vPx:f}=sS(r.shop,r.spec.vLen,i.mobile?.75:1),u=aS(c,i.aniso||4),h=new fe(oS(r.spec.sign,f,c.width),u);h.position.set(r.x,0,r.z),n.add(h);const d=r.spec.H+.4,g=new fe(new Ms(r.w,d,qe.shopD+.4),Km);g.position.set(r.x,d/2,r.z+.2),g.userData={kind:"shop",id:r.shop.id},n.add(g),o.push(g);const v=r.spec.front,m={inst:s,index:l,x:r.x+v.x,top:v.y,w:v.w,h:v.h,z:r.z+v.z,k:1,target:1};return Jm(m),{...r,island:e,sign:h,signMat:u,proxy:g,shutter:m,anchor:new D(r.x,r.spec.labelY,r.z+.5)}}),pickables:o}}function tg(n,t,e){const i=new yh(e.map(o=>new Im(o.map(([a,r])=>new Et(a,-r)))));i.rotateX(-he/2);const s=new fe(i,Km);return s.position.y=.3,s.userData={kind:"island",id:t},n.add(s),s}function VS(n,t,e={}){const i=_n(di(n.id)),s=new jn,o=n.landmarks.filter(A=>Fs[A]),a=o.map(A=>Fs[A].water).find(A=>A==="river"||A==="sea")||null,r=qa[n.id].parts,l=Xm(r,n.ground,i,a);s.parts.solid.push(l.geo);const c=Math.sqrt(qa[n.id].area/250);jm(s,r,i,l.water,ye(c,1,5)),US(s,n,i,e.ends||{});const f=NS(s,t),u=new Map;for(const A of o){const C=Fs[A],E=C.slots.find(H=>!u.has(H)&&(C.water?!0:!Ym(H,a)));if(!E)continue;u.set(E,A);const[S,L]=qe.slots[E];if(s.at(S,0,L,0,()=>C.build(s,{rng:i,slot:E,island:n})),C.extra&&!u.has(C.extra.slot)){u.set(C.extra.slot,C.extra.build);const[H,$]=qe.slots[C.extra.slot];s.at(H,0,$,0,()=>Fs[C.extra.build].build(s,{rng:i,slot:C.extra.slot,island:n}))}}const h=o.some(A=>A==="temple"||A==="longshanTemple");zS(s,n,i,u,a,h),a==="sea"&&(s.mark("boat",1.9,0,6.6,{ry:.5,range:.5,fishing:!0}),s.mark("boat",5.4,0,3.9,{ry:-.9,range:.4,fishing:!0}));const d=OS(s,s.marks),g=["northcoast","xindian","wenshan","beitou"].includes(n.id)?["round","cone","cone"]:["round","round","cone"];Zm(s,i,u,a,g,r);const[v,m]=zf(n.id),p=eg().map(([A,C])=>[[A[0]-v,A[1]-m],[C[0]-v,C[1]-m]]);IS(s,n,r,i,a,p,e.mobile);const b=s.build(),_=new Ge;_.position.set(v,0,m),_.name=n.id,Qm(_,b),l.water&&BS(_,l.water);const{shops:x,pickables:P}=HS(_,f,n.id,e),T=tg(_,n.id,r);return{id:n.id,data:n,parts:r,group:_,shops:x,marks:b.marks,water:l.water,waterKind:a,gondola:d,slots:u,anchor:new D(0,7.4,-1.2),pickables:[...P,T]}}function GS(n,t,e,i,s,o){n.at(t,0,e,i,()=>{n.box(1.7,1,.95,s,{y:.22}),n.box(.62,.72,.95,De(s,-.12),{x:1.16,y:.22}),n.box(.5,.3,.97,"#2a3340",{x:1.2,y:.62}),n.box(1.2,.45,.03,"#fff1c4",{x:-.15,y:.62,z:.48,bucket:"glow"}),n.box(1.3,.05,.2,"#c3c9ce",{x:-.15,y:.6,z:.57}),Ah(n,-.15,1.18,.66,1.4,.4,mt(o,ae.awning));for(const[a,r]of[[-.55,1],[.95,1],[-.55,-1],[.95,-1]])n.cylC(.15,.1,10,"#1e1e1e",{x:a,y:.15,z:r*.46,rz:he/2});n.box(.05,.35,.3,"#2b2b2b",{x:-1,y:.2,z:.75}),n.mark("halo",-.15,.85,.65,{color:"#ffd27a",size:1.8}),n.mark("steam",-.5,1.3,.1,{}),n.mark("pool",-.15,.03,1,{r:1.2,color:"#ffcf7a"});for(let a=0;a<3;a++)n.mark("stand",-.6+a*.4,0,.95+a%2*.15,{ry:he})})}const gf={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]};function i0(n,t,e,i,s,o){n.at(t,0,e,i,()=>{n.box(s,s,s,"#fbfaf7");const a=s*.27,r=s*.085,l=c=>c===1||c===4?"#d7262e":"#1f1f1f";for(const[c,f]of gf[o.top])n.cylC(vf(o.top,r),.02,10,l(o.top),{x:c*a,y:s+.005,z:f*a});for(const[c,f]of gf[o.front])n.cylC(vf(o.front,r),.02,10,l(o.front),{x:c*a,y:s/2+f*a,z:s/2+.005,rx:he/2});for(const[c,f]of gf[o.right])n.cylC(vf(o.right,r),.02,10,l(o.right),{x:s/2+.005,y:s/2+f*a,z:c*a,rz:he/2})})}const vf=(n,t)=>n===1?t*1.8:t;function WS(n,t){const e=new D(4.2,3.55,-3.7),i=2.55,s=12,o=new jn;for(const v of[-.24,.24]){for(let m=0;m<36;m++){const p=m/36*he*2,b=(m+1)/36*he*2;o.rod([Math.cos(p)*i,Math.sin(p)*i,v],[Math.cos(b)*i,Math.sin(b)*i,v],.07,"#f4f4f4")}for(let m=0;m<s;m++){const p=m/s*he*2;o.rod([0,0,v],[Math.cos(p)*i,Math.sin(p)*i,v],.035,"#dfe3e8")}}const a=["#ff5fa2","#5ef0ff","#ffd23f","#a6ff4f","#ff8a3d","#b388ff"];for(let v=0;v<s*2;v++){const m=v/(s*2)*he*2;o.ball(.075,a[v%a.length],{x:Math.cos(m)*i,y:Math.sin(m)*i,z:.3,bucket:"neon"}),o.ball(.05,a[(v+2)%a.length],{x:Math.cos(m)*i*.55,y:Math.sin(m)*i*.55,z:.28,bucket:"neon"})}o.cylC(.34,.66,12,"#c9ced3",{rx:he/2}),o.cylC(.2,.7,12,"#ff5fa2",{rx:he/2,bucket:"neon"});const r=o.build(),l=new Ge;l.position.copy(e);for(const v of["solid","neon"])r[v]&&l.add(new fe(r[v],Sn[v]));n.add(l);const c=new jn;c.box(.46,.36,.4,"#ffffff",{y:-.42}),c.cone(.3,.14,8,"#ffffff",{y:-.06}),c.box(.03,.12,.03,"#bbbbbb",{y:-.06});const f=new jn;f.box(.48,.16,.42,"#fff1c4",{y:-.3,bucket:"glow"});const u=new Si(c.build().solid,Sn.solid,s),h=new Si(f.build().glow,Sn.glow,s),d=["#ff6b6b","#ffd166","#06d6a0","#4cc9f0","#f72585","#b5179e"],g=new Ft;for(let v=0;v<s;v++)u.setColorAt(v,g.set(d[v%d.length]));for(const v of[u,h])v.frustumCulled=!1,n.add(v);return{wheel:l,body:u,win:h,hub:e,RW:i,n:s,angle:t()*he}}function XS(n){const t=document.createElement("canvas");t.width=512,t.height=256;const e=new pa(t);e.colorSpace=an;const i=new Un({map:e}),s=new fe(new ro(3.6,1.8),i);s.position.set(0,1.62,-6.05),n.add(s);function o(a,r="🎪"){const l=t.getContext("2d"),c=l.createLinearGradient(0,0,512,256);c.addColorStop(0,a.c1||"#ff5fa2"),c.addColorStop(1,a.c2||"#5e60ce"),l.fillStyle=c,l.fillRect(0,0,512,256),l.fillStyle="rgba(255,255,255,0.08)";for(let f=0;f<512;f+=8)l.fillRect(f,0,2,256);l.textAlign="center",l.textBaseline="middle",l.fillStyle="#fff",l.font='72px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',l.fillText(r,256,70),l.font='900 76px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',l.shadowColor="rgba(0,0,0,0.35)",l.shadowOffsetY=4,l.fillText(a.name,256,150),l.shadowColor="transparent",l.font='700 30px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',l.fillText(a.tagline,256,214),l.fillStyle="#ff3b30",l.beginPath(),l.arc(30,28,9,0,he*2),l.fill(),l.fillStyle="#fff",l.font="800 20px sans-serif",l.textAlign="left",l.fillText("LIVE",46,29),e.needsUpdate=!0}return{mesh:s,draw:o}}function jS(n={}){const t=_n(di("event-island")),e="#a3d48b",i="#f1e4cb",s=new jn,o=Xm([Ha],e,t,null);s.parts.solid.push(o.geo),jm(s,[Ha],t,null),s.box(2*ci,.014,7.6,i,{z:.6});for(let b=-10;b<=10;b++)for(let _=-5;_<=5;_++){if((b+_)%2!==0)continue;const x=b*.7,P=.6+_*.7;Math.abs(x)>ci-.4||s.box(.68,.018,.68,(b*7+_*3)%5===0?"#ffd6a5":"#f7d9b6",{x,z:P})}s.box(4.6,.5,2.3,"#3b3a4a",{z:-5.25}),s.box(4.62,.06,.06,"#ff5fa2",{y:.47,z:-4.1,bucket:"neon"});for(const b of[-1,1])s.box(.2,3.3,.2,"#c0c4c8",{x:b*2.2,z:-6.1}),s.box(.2,3.3,.2,"#c0c4c8",{x:b*2.2,z:-4.5}),s.box(.5,.9,.45,"#26262e",{x:b*2.65,y:.5,z:-4.6});s.box(4.6,.2,.2,"#c0c4c8",{y:3.3,z:-6.1}),s.box(4.6,.2,.2,"#c0c4c8",{y:3.3,z:-4.5}),s.box(3.8,2,.12,"#15151c",{y:.62,z:-6.15});const a=["#ff5fa2","#5ef0ff","#ffd23f","#a6ff4f","#b388ff"];for(let b=0;b<5;b++){const _=-1.8+b*.9;s.box(.22,.22,.26,"#222",{x:_,y:3.05,z:-4.5}),s.box(.16,.16,.04,a[b],{x:_,y:3.08,z:-4.36,bucket:"neon"}),s.mark("halo",_,3.15,-4.3,{color:a[b],size:2})}for(let b=0;b<14;b++)s.mark("stand",-2.2+b%7*.72+(t()-.5)*.2,0,-3.5+Math.floor(b/7)*.55,{ry:he,fan:!0});const r=[4.2,3.55,-3.7];s.box(2.6,.12,1.6,"#c9c2b4",{x:r[0],z:r[2]});for(const b of[-1,1])for(const _ of[-.42,.42])s.rod([r[0],r[1],r[2]+_],[r[0]+b*1.45,.1,r[2]+_*1.6],.12,"#e9ecef");s.box(.7,.6,.5,"#ff6b6b",{x:r[0]+1,z:r[2]+1}),s.box(.6,.25,.03,"#fff1c4",{x:r[0]+1,y:.3,z:r[2]+1.26,bucket:"glow"});for(let b=0;b<4;b++)s.mark("stand",r[0]-.6+b*.35,.12,r[2]+.95,{ry:he});s.box(2.4,.2,1.8,"#d9cfbd",{x:-4.2,z:-3.6}),i0(s,-4.75,-3.7,.25,1.15,{top:3,front:2,right:6}),i0(s,-3.45,-3.45,-.35,1.15,{top:4,front:1,right:5});const l=["#ff9f1c","#2ec4b6","#e71d36","#9b5de5"];[-5.3,-1.8,1.8,5.3].forEach((b,_)=>GS(s,b,-.6,0,l[_],t));for(let b=0;b<4;b++){const _=-4.5+b*3,x=2.4+b%2*.8;Mi(s,_,x,t,{n:4,round:!0,top:"#f6f1e6"}),s.cyl(.02,.02,1.25,4,"#777",{x:_,z:x}),s.cone(.75,.28,8,mt(t,["#ff5fa2","#ffd23f","#5ef0ff","#a6ff4f"]),{x:_,y:1.2,z:x})}const c=[[-6.6,-2.4],[6.6,-2.4],[-6.6,4.4],[6.6,4.4],[0,4.9]];for(const[b,_]of c)s.box(.08,2.7,.08,"#59606a",{x:b,z:_});Hn(s,[-6.6,2.6,-2.4],[6.6,2.6,4.4],14,t,{bulbs:!0,sag:.4,colors:["#ffe3a1","#ffb3c7","#a5e8ff","#fff3b0"]}),Hn(s,[6.6,2.6,-2.4],[-6.6,2.6,4.4],14,t,{bulbs:!0,sag:.4,colors:["#ffe3a1","#ffb3c7","#a5e8ff","#fff3b0"]}),Hn(s,[-6.6,2.6,4.4],[0,2.6,4.9],7,t,{sag:.25,s:.55}),Hn(s,[0,2.6,4.9],[6.6,2.6,4.4],7,t,{sag:.25,s:.55});for(const b of[-1,1])s.box(.3,2.2,.3,"#ff5fa2",{x:b*1.5,z:6.6});for(let b=0;b<=12;b++){const _=b/12,x=he*_;s.ball(.12,["#ffd23f","#ff5fa2","#5ef0ff"][b%3],{x:-Math.cos(x)*1.5,y:2.2+Math.sin(x)*.7,z:6.6,bucket:"neon"})}s.mark("halo",0,2.7,6.7,{color:"#ffd23f",size:3});for(let b=0;b<9;b++){const _=-5.4+(t()-.5)*1.2,x=4.6+(t()-.5)*1,P=1.6+t()*.9;s.rod([_,P-.15,x],[-5.4,.3,4.6],.01,"#dddddd"),s.ball(.2,mt(t,["#ff5fa2","#ffd23f","#5ef0ff","#a6ff4f","#ff8a3d","#b388ff"]),{x:_,y:P,z:x,sy:1.2})}s.box(.3,.3,.3,"#8b6a4a",{x:-5.4,z:4.6});const f=new Map([["BC","stage"],["BR","wheel"],["BL","dice"],["FL","balloon"],["FR","plaza"],["FC","gate"]]);for(let b=0;b<12;b++)s.mark("stand",-6+t()*12,0,.6+t()*1.2,{ry:t()*he*2});Zm(s,t,f,null,["round","palm"]);const u=s.build(),h=new Ge,[d,g]=mv();h.position.set(d,0,g),h.name="event",Qm(h,u);const v=WS(h,t),m=XS(h),p=tg(h,"event",[Ha]);return{id:"event",data:{id:"event",residents:1,ground:e,pave:i},parts:[Ha],group:h,shops:[],marks:u.marks,water:null,waterKind:null,gondola:null,ferris:v,screen:m,anchor:new D(0,7,-1.2),pickables:[p],event:!0}}let ka=null;function eg(){if(ka)return ka;const n=new Set;ka=[];for(const t of hr)for(let e=0;e<t.path.length-1;e++){const[i,s]=[t.path[e],t.path[e+1]],o=[i,s].sort().join("|");if(n.has(o))continue;n.add(o);const a=zf(i),r=zf(s),l=Math.hypot(r[0]-a[0],r[1]-a[1]),c=[(r[0]-a[0])/l,(r[1]-a[1])/l];ka.push([[a[0]+c[0]*$o,a[1]+c[1]*$o],[r[0]-c[0]*$o,r[1]-c[1]*$o],i,s])}return ka}function s0(n,t){return Ne.some(e=>{const i=qa[e.id];return i&&gr(i.parts,n-i.x,t-i.z)})}const Cl=Math.PI,Ui=1.55;function qS(n,t,e,i){const s=e-t,o=(t+e)/2;n.box(s+.2,.14,1.3,"#f3eadb",{x:o,y:-.14,z:i}),n.box(s+.2,.03,.9,"#c9a27a",{x:o,z:i});const a=["#ffd23f","#ff5fa2","#5ef0ff","#a6ff4f","#ff8a3d","#b388ff"];for(const r of[i-.62,i+.62]){let l=null;for(let c=0;c<=18;c++){const f=c/18,u=[t+s*f,Math.sin(f*Cl)*2.3,r];l&&n.rod(l,u,.12,"#d7262e"),c>0&&c<18&&n.ball(.07,a[c%a.length],{x:u[0],y:u[1]+.1,z:r,bucket:"neon"}),l=u}for(let c=1;c<9;c++){const f=c/9;n.rod([t+s*f,Math.sin(f*Cl)*2.3,r],[t+s*f,0,r],.03,"#f4f4f4")}for(let c=t+.2;c<e;c+=.45)n.box(.04,.3,.04,"#f4f4f4",{x:c,z:r})}for(let r=1;r<6;r++){const l=r/6;n.mark("halo",t+s*l,Math.sin(l*Cl)*2.3+.1,i,{color:a[r%a.length],size:1.6})}}function YS(n){const t=new jn;for(const s of[-1,0,1])t.box(.36,.34,.94,"#f4f4f2",{z:s}),t.box(.37,.06,.95,n,{y:.08,z:s}),t.box(.37,.1,.8,"#d8ecff",{y:.19,z:s,bucket:"glow"}),t.box(.3,.03,.9,"#c7cbd0",{y:.34,z:s});for(const s of[-1,1])t.box(.3,.14,.02,"#2a3340",{y:.17,z:s*1.48}),t.box(.08,.04,.02,"#fff6d6",{x:.1,y:.07,z:s*1.48,bucket:"neon"}),t.box(.08,.04,.02,"#fff6d6",{x:-.1,y:.07,z:s*1.48,bucket:"neon"});const e=t.build(),i=new Ge;for(const s of["solid","glow","neon"])e[s]&&i.add(new fe(e[s],Sn[s]));return i}function ZS(n,t){const e=new Map(n.map(f=>[f.id,f])),i=new jn,s=new Ge,o=e.get(V0.id);if(o&&t){const f=o.group.position,u=t.group.position,h=Math.hypot(u.x-f.x,u.z-f.z),d=[(u.x-f.x)/h,(u.z-f.z)/h];let g=Qs;for(;g<h-Qs&&s0(f.x+d[0]*(g+.2),f.z+d[1]*(g+.2));)g+=.2;i.at(f.x,0,f.z,Math.atan2(-d[1],d[0]),()=>qS(i,g-.6,h-ci+.3,0))}const a=new Map;for(const f of hr)for(let u=0;u<f.path.length-1;u++){const h=[f.path[u],f.path[u+1]].sort().join("|");a.has(h)||a.set(h,[]),a.get(h).push(f)}const r=[];for(const[f,u,h,d]of eg()){if(!e.has(h)||!e.has(d))continue;const g=a.get([h,d].sort().join("|"))||[],v=Math.hypot(u[0]-f[0],u[1]-f[1]),m=[(u[0]-f[0])/v,(u[1]-f[1])/v],p=[-m[1],m[0]],b=Math.atan2(m[0],m[1]),_=g.length*.66,x=Math.floor(v/2.6);for(let P=0;P<=x;P++){const T=v*P/Math.max(1,x),A=f[0]+m[0]*T,C=f[1]+m[1]*T;s0(A,C)&&i.at(A,0,C,b,()=>{i.box(.26,Ui-.4,.26,"#cfcac0"),i.box(_+.2,.16,.42,"#bdb7ac",{y:Ui-.55})})}g.forEach((P,T)=>{const A=(T-(g.length-1)/2)*.66,C=f[0]+p[0]*A,E=f[1]+p[1]*A;i.at(C+m[0]*v*.5,0,E+m[1]*v*.5,b,()=>{i.box(.5,.24,v,"#c9c4bb",{y:Ui-.39}),i.box(.52,.07,v,P.color,{y:Ui-.2});for(const $ of[-.12,.12])i.box(.035,.04,v,"#7b7f85",{x:$,y:Ui-.13});for(const $ of[-1,1]){const F=$*(v/2-.5);i.box(.62,.9,1,"#d6d1c7",{y:0,z:F}),i.box(.64,.08,1.02,P.color,{y:Ui+.62,z:F}),i.box(.66,.06,1.1,"#e9e4da",{y:Ui+.7,z:F});for(const q of[-.28,.28])i.box(.05,.7,.05,"#9aa0a6",{x:q,y:Ui-.12,z:F})}});const S=YS(P.color);S.visible=!1,s.add(S);const L=_n(di(`${h}${d}${P.id}`)),H=3.2+L()*.8;r.push({g:S,sx:C,sz:E,d:m,span:v,ry:b,speed:H,period:v/H+3+L()*6,off:L()*30})})}const l=i.build();for(const f of["solid","glow","neon"]){if(!l[f])continue;const u=new fe(l[f],Sn[f]);u.castShadow=f==="solid",u.receiveShadow=f==="solid",u.matrixAutoUpdate=!1,u.updateMatrix(),s.add(u)}function c(f){for(const u of r){const h=(f+u.off)/u.period,d=Math.floor(h),g=(h-d)*u.period,m=(u.span-1.2)/u.speed;if(g>m){u.g.visible=!1;continue}u.g.visible=!0;let p=.6+g*u.speed,b=u.ry;d%2&&(p=u.span-p,b+=Cl),u.g.position.set(u.sx+u.d[0]*p,Ui,u.sz+u.d[1]*p),u.g.rotation.y=b}}return{object:s,marks:l.marks,update:c}}const Vl=Math.PI,Bo=new Ft,o0=new ne,KS=`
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
}`,JS=`
varying vec3 vColor;
varying float vA;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float a = exp(-r2 * 3.2) * (1.0 - r2) * vA;
  gl_FragColor = vec4(vColor, a);
  #include <colorspace_fragment>
}`;function ng(n,t={}){const e=Math.max(1,n.length),i=new Float32Array(e*3),s=new Float32Array(e*3),o=new Float32Array(e),a=new Float32Array(e).fill(1);n.forEach((h,d)=>{i.set([h.pos.x,h.pos.y,h.pos.z],d*3),Bo.set(h.color),s.set([Bo.r,Bo.g,Bo.b],d*3),o[d]=h.size});const r=new ue,l=new ee(i,3);t.dynamic&&l.setUsage(wn),r.setAttribute("position",l),r.setAttribute("aColor",new ee(s,3)),r.setAttribute("aSize",new ee(o,1));const c=new ee(a,1).setUsage(wn);r.setAttribute("aOn",c);const f=new Oe({uniforms:{uTime:pe.uTime,uNight:pe.uNight,uScale:pe.uPointScale,uFade:pe.uFade},vertexShader:KS,fragmentShader:JS,transparent:!0,depthWrite:!1,blending:Dn}),u=new Ss(r,f);return u.frustumCulled=!1,u.renderOrder=5,{object:u,count:n.length,set(h,d){a[h]=d},commit(){c.needsUpdate=!0},move(h,d,g,v){i[h*3]=d,i[h*3+1]=g,i[h*3+2]=v},commitPos(){l.needsUpdate=!0}}}const QS=`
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
}`,tw=`
varying vec2 vUv;
varying vec3 vCol;
varying float vA;
void main() {
  float r = length(vUv - 0.5) * 2.0;
  float a = pow(max(0.0, 1.0 - r), 1.7) * vA * 0.7;
  if (a < 0.003) discard;
  gl_FragColor = vec4(vCol, a);
  #include <colorspace_fragment>
}`;function ew(n){const t=Math.max(1,n.length),e=new ro(1,1);e.rotateX(-Vl/2);const i=new zl(new Float32Array(t).fill(1),1).setUsage(wn);e.setAttribute("aOn",i);const s=new Oe({uniforms:{uNight:pe.uNight},vertexShader:QS,fragmentShader:tw,transparent:!0,depthWrite:!1,blending:Dn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o=new Si(e,s,t);return n.forEach((a,r)=>{const l=a.r*2;o0.makeScale(l,1,l).setPosition(a.pos.x,Math.max(a.pos.y,.095),a.pos.z),o.setMatrixAt(r,o0),o.setColorAt(r,Bo.set(a.color))}),n.length||o.setColorAt(0,Bo.set("#000")),o.count=n.length,o.frustumCulled=!1,o.renderOrder=4,{object:o,set(a,r){i.array[a]=r},commit(){i.needsUpdate=!0}}}const nw={steam:0,big:1,smoke:2,incense:3},a0=[5,9,7,4],iw=`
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
}`,sw=`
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
}`;function ow(n){const t=_n(99),e=[];n.forEach((d,g)=>{const v=nw[d.kind]??0;for(let m=0;m<a0[v];m++)e.push({e:g,k:v,seed:(m+t()*.6)/a0[v],x:d.pos.x,y:d.pos.y,z:d.pos.z})});const i=Math.max(1,e.length),s=new Float32Array(i*3),o=new Float32Array(i),a=new Float32Array(i),r=new Float32Array(i).fill(1),l=new Int32Array(i);e.forEach((d,g)=>{s.set([d.x,d.y,d.z],g*3),o[g]=d.seed,a[g]=d.k,l[g]=d.e});const c=new ue;c.setAttribute("position",new ee(s,3)),c.setAttribute("aSeed",new ee(o,1)),c.setAttribute("aKind",new ee(a,1));const f=new ee(r,1).setUsage(wn);c.setAttribute("aOn",f);const u=new Oe({uniforms:{uTime:pe.uTime,uScale:pe.uPointScale,uNight:pe.uNight},vertexShader:iw,fragmentShader:sw,transparent:!0,depthWrite:!1}),h=new Ss(c,u);return h.frustumCulled=!1,h.renderOrder=6,{object:h,setEmitter(d,g){for(let v=0;v<e.length;v++)l[v]===d&&(r[v]=g)},commit(){f.needsUpdate=!0}}}const aw=`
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
}`,rw=`
varying float vA;
void main() {
  gl_FragColor = vec4(0.82, 0.88, 0.97, vA);
}`;function lw(n){const t=_n(7),e=new Float32Array(n*6),i=new Float32Array(n*2);for(let l=0;l<n;l++){const c=(t()-.5)*150,f=t()*64,u=(t()-.5)*150;e.set([c,f,u,c,f,u],l*6),i[l*2+1]=1}const s=new ue;s.setAttribute("position",new ee(e,3)),s.setAttribute("aEnd",new ee(i,1));const o={value:new D},a=new Oe({uniforms:{uTime:pe.uTime,uRain:pe.uRain,uCenter:o},vertexShader:aw,fragmentShader:rw,transparent:!0,depthWrite:!1}),r=new L2(s,a);return r.frustumCulled=!1,r.visible=!1,r.renderOrder=7,{object:r,update(l){o.value.copy(l),r.visible=pe.uRain.value>.01}}}const cw=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,fw=`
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
}`;function uw(){const n={uTop:{value:new Ft("#4aa3e8")},uHorizon:{value:new Ft("#bfe3ff")},uBottom:{value:new Ft("#e8f3ff")},uNight:pe.uNight,uTime:pe.uTime},t=new fe(new cc(800,32,16),new Oe({uniforms:n,vertexShader:cw,fragmentShader:fw,side:gn,depthWrite:!1,fog:!1}));return t.frustumCulled=!1,t.renderOrder=-10,{object:t,uniforms:n,update(e){t.position.copy(e.position)}}}const hw=`
#include <fog_pars_vertex>
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mvPosition = viewMatrix * w;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,dw=`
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
}`;function pw(n=-34){const t={...ch.clone(Pt.fog),uTime:pe.uTime,uNight:pe.uNight,uLight:{value:new Ft("#ffffff")},uShade:{value:new Ft("#cfe3f5")},uGlow:{value:new Ft("#ffb36b")},uShadows:{value:Array.from({length:21},()=>new D(0,0,0))}},e=new ro(2400,2400,1,1);e.rotateX(-Vl/2);const i=new fe(e,new Oe({uniforms:t,vertexShader:hw,fragmentShader:dw,fog:!0,depthWrite:!0}));return i.position.y=n,i.renderOrder=-5,{object:i,uniforms:t,y:n,setShadows(s,o){const a=Math.max(.25,o.y);s.forEach((r,l)=>{if(l>=21)return;const c=(r.y-n)/a;t.uShadows.value[l].set(r.x-o.x*c*.6,r.z-o.z*c*.6,11.5)})},update(s){i.position.x=s.position.x,i.position.z=s.position.z}}}function mw(n=14,t=3){const e=_n(t),i=new Ge,s=new bh({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.18,flatShading:!0}),o=new lc(1,1),a=[];for(let l=0;l<n;l++){const c=[],f=4+Math.floor(e()*4);for(let m=0;m<f;m++){const p=o.clone(),b=1.4+e()*1.6;p.scale(b*1.25,b*.75,b),p.translate((m-f/2)*1.6+e()*.8,e()*.9,(e()-.5)*1.8),c.push(p)}const u=gw(c),h=new fe(u,s),d=e()*Vl*2,g=e()<.6?-8-e()*14:6+e()*10,v=(g>0?205:190)+e()*40;h.position.y=g,h.scale.setScalar(.9+e()*1.1),h.rotation.y=e()*Vl,i.add(h),a.push({mesh:h,a:d,r:v,speed:.4+e()*.6})}const r=l=>l.mesh.position.set(Math.cos(l.a)*l.r+3,l.mesh.position.y,Math.sin(l.a)*l.r*.72-10);return a.forEach(r),{object:i,material:s,update(l){for(const c of a)c.a+=c.speed/c.r*l,r(c)}}}function gw(n){let t=0;for(const a of n)t+=a.index?a.index.count:a.attributes.position.count;const e=new Float32Array(t*3),i=new Float32Array(t*3);let s=0;for(const a of n){const r=a.index?a.toNonIndexed():a;e.set(r.attributes.position.array,s*3),i.set(r.attributes.normal.array,s*3),s+=r.attributes.position.count}const o=new ue;return o.setAttribute("position",new ee(e,3)),o.setAttribute("normal",new ee(i,3)),o}const r0={Su:0,Mo:1,Tu:2,We:3,Th:4,Fr:5,Sa:6},vw=[1,2,3,4,5,6,0],Rl=["日","一","二","三","四","五","六"],Bs=7*1440,xf=new Map;function xw(n){const t=new Set;for(const e of n.split(",")){if(e==="PH"||e==="SH")continue;const i=/^(Mo|Tu|We|Th|Fr|Sa|Su)(?:-(Mo|Tu|We|Th|Fr|Sa|Su))?$/.exec(e);if(!i)return null;const s=r0[i[1]],o=i[2]?r0[i[2]]:s;for(let a=s;t.add(a),a!==o;a=(a+1)%7);}return t}function _w(n){if(n==="off"||n==="closed")return[];const t=[];for(const e of n.split(",")){const i=/^(\d{1,2}):(\d{2})-(\d{1,2}):(\d{2})$/.exec(e);if(!i)return null;const s=+i[1]*60+ +i[2];let o=+i[3]*60+ +i[4];o<=s&&(o+=1440),t.push([s,o])}return t}function Ih(n){if(!n)return null;if(xf.has(n))return xf.get(n);let t=null;const e=n.trim();if(e==="24/7")t=Array.from({length:7},()=>[[0,1440]]);else{t=Array.from({length:7},()=>[]);for(const i of e.split(/\s*(?:;|\|\|)\s*/).filter(Boolean)){const s=/^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su|PH|SH)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?,?)+)?\s*(.*)$/.exec(i.replace(/\s*,\s*/g,",")),o=s[1]?xw(s[1].replace(/,$/,"")):new Set([0,1,2,3,4,5,6]),a=_w(s[2].trim()||"00:00-24:00");if(!o||!a){t=null;break}for(const r of o)t[r]=a}}return xf.set(n,t),t}function Uh(n,t){const e=(t%Bs+Bs)%Bs,i=Math.floor(e/1440),s=e%1440;if(n[i].some(([a,r])=>s>=a&&s<r))return!0;const o=(i+6)%7;return n[o].some(([,a])=>a>1440&&s+1440<a)}function yw(n,t){if(!n)return{open:!1,unknown:!0,opensIn:1/0,label:"時間請洽店家"};const e=(t%Bs+Bs)%Bs;if(Uh(n,e)){let s=e;for(let a=!0;a&&s-e<1440;){a=!1;const r=Math.floor(s%Bs/1440),l=s-s%1440;for(const[c,f]of n[r])s>=l+c&&s<l+f&&(s=l+f,a=!0);for(const[,c]of n[(r+6)%7])c>1440&&s<l+c-1440&&(s=l+c-1440,a=!0)}const o=s-e;return o>=1440?{open:!0,closesIn:o,closing:!1,label:"24 小時營業"}:{open:!0,closesIn:o,closing:o<=30,label:o<=30?`再 ${o} 分打烊`:`營業中・到 ${Gl(s%1440)}`}}let i=1/0;for(let s=0;s<=7;s++){const o=Math.floor(e/1440)+s;for(const[a]of n[o%7])o*1440+a>e&&(i=Math.min(i,o*1440+a-e))}return i===1/0?{open:!1,opensIn:1/0,label:"暫停營業"}:{open:!1,opensIn:i,label:i<=60?`${i} 分後開門`:`休息中・${bw(e,i)}${Gl((e+i)%1440)} 開`}}function bw(n,t){const e=Math.floor((n+t)/1440)-Math.floor(n/1440);return e===0?"":e===1?"明天 ":`週${Rl[Math.floor((n+t)/1440)%7]} `}const Gl=n=>n===1440?"24:00":`${String(Math.floor(n/60)%24).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`,ig=(n,t)=>n[t].map(([e,i])=>e===0&&i===1440?"24 小時":`${Gl(e)}–${Gl(i)}`).join("、")||"休息";function kh(n){const t=[];for(const e of vw){const i=ig(n,e),s=t[t.length-1];s&&s.key===i?s.days.push(e):t.push({key:i,days:[e]})}return t.length===1?t[0].key==="24 小時"?"24 小時":`每天 ${t[0].key}`:t.map(({key:e,days:i})=>`${i.length>2?`週${Rl[i[0]]}至週${Rl[i[i.length-1]]}`:i.map(o=>`週${Rl[o]}`).join("、")} ${e}`).join("；")}const vr=Object.fromEntries(io.map(n=>[n.id,n])),Vi={};var H0;for(const n of io)(Vi[H0=n.island]||(Vi[H0]=[])).push(n);const l0=[.42,.3,.16,.08,.06,.12,.3,.52,.58,.5,.55,.78,.9,.72,.6,.6,.66,.84,1,.97,.88,.76,.64,.52];function Mw(n){const t=(n%ze+ze)%ze/60,e=Math.floor(t),i=t-e;return l0[e]*(1-i)+l0[(e+1)%24]*i}const Sw=new Set(["nightMarketHall","raoheGate","nightStalls","neon","izakayaLanterns"]);function sg(n,t,e=!1){const i=Vi[n]||[],s=t%ze,o=Mw(s);let a=0;for(const u of i)a+=ua(u,t);a=i.length?a/i.length:o;const r=mn[n],l=r?r.residents:1;let c=.42*o+.58*Math.min(1,a*1.35);c*=.72+.28*Math.min(1,l/1.3);const f=s/60;return r&&r.landmarks.some(u=>Sw.has(u))&&(f>=18||f<1)&&(c=Math.min(1,c*1.25)),e&&(c*=.78),ye(c,.03,1)}function ww(n,t){return hr.some(e=>e.path.includes(n)&&e.path.includes(t))}function Ew(n){return hr.filter(t=>t.path.includes(n)).filter((t,e,i)=>i.findIndex(s=>s.name===t.name)===e)}const _f=new Map;function pc(n){if(_f.has(n.id))return _f.get(n.id);const e=n.queue==="long"||["play","bar","dessert","cafe","hotpot"].includes(n.cat)?2.3:1.35;let i=0;const s=Ne.map(o=>{const a=ec(o,n.island);let r=(.4+o.residents)*Math.exp(-a/e);return a===0?r*=2.2:ww(o.id,n.island)&&(r*=1.35),r+=.35*(n.voices||[]).filter(l=>l.home===o.id).length,i+=r,{island:o.id,w:r}});for(const o of s)o.w/=i;return s.sort((o,a)=>a.w-o.w),_f.set(n.id,s),s}function xa(n){const t=n.found||{},e=Object.keys(Xs).reduce((i,s)=>i+(t[s]||0),0)||1;return Object.keys(Xs).map(i=>({ch:i,p:(t[i]||0)/e})).sort((i,s)=>s.p-i.p)}const yf=new Map;function Tw(n){if(yf.has(n.id))return yf.get(n.id);let t=0;for(let i=0;i<7;i++)t+=G0(n,i).reduce((s,o)=>s+o,0);const e=t/168;return yf.set(n.id,e),e}function Pl(n,{mode:t="now",shopId:e=null,islandId:i=null,rain:s=!1,limit:o=48}={}){var c;const a=e?[vr[e]]:i?Vi[i]||[]:io,r=!!(e||i),l=[];for(const f of a){if(!f)continue;let u=t==="month"?Tw(f)*1.6:ua(f,n);if(r&&u<.2&&(u=.2),u<=.02)continue;const h=u*Math.sqrt(f.visits/1e3)*(s&&!((c=f.flags)!=null&&c.rainOK)?.6:1);for(const d of pc(f)){if(d.island===f.island)continue;const g=h*d.w;g<.004||l.push({from:d.island,to:f.island,shop:f.id,w:g})}}return l.sort((f,u)=>u.w-f.w),l.slice(0,o)}function Aw(n){const t=new Map;for(const i of Vi[n]||[])for(const s of pc(i))t.set(s.island,(t.get(s.island)||0)+s.w*i.visits);const e=[...t.values()].reduce((i,s)=>i+s,0)||1;return[...t.entries()].map(([i,s])=>({island:i,p:s/e})).sort((i,s)=>s.p-i.p)}function Cw(n){const t={};for(const i of Vi[n]||[])for(const{ch:s,p:o}of xa(i))t[s]=(t[s]||0)+o*i.visits;const e=Object.values(t).reduce((i,s)=>i+s,0)||1;return Object.entries(t).map(([i,s])=>({ch:i,p:s/e})).sort((i,s)=>s.p-i.p)}function Rw(n,t=6){return io.map(e=>({shop:e,c:ua(e,n)})).filter(e=>e.c>0).sort((e,i)=>i.c*Math.sqrt(i.shop.visits)-e.c*Math.sqrt(e.shop.visits)).slice(0,t)}const Pw=["阿明","小美","阿宏","佩佩","小胖","阿嬤","志明","春嬌","阿凱","小芸","老王","阿傑","宅宅","小柯","阿珠","嘉嘉","大頭","阿翔","小魚","阿德","奶茶","小安","阿Ben","瑋瑋"],Lw=["","","","剛下班的","騎車的","帶小孩的","一個人的","加班完的","大學生","夜貓子"],c0={snack:["一口接一口停不下來","這攤我從國小吃到現在","老闆記得我要加辣"],noodle:["湯頭喝到見底","麵條Q到會彈","冬天就是要這碗"],rice:["滷汁淋好淋滿","白飯不小心多吃一碗","便當界的天花板"],stirfry:["啤酒先上三手","老闆火力全開","一桌菜吵吵鬧鬧最好吃"],hotpot:["湯底一喝就回不去","冬天的救贖","肉盤直接加點"],breakfast:["阿姨叫我帥哥","蛋餅皮脆到發出聲音","奶茶一定要大冰奶"],cafe:["插座在窗邊那排","拿鐵拉花好可愛","待一個下午剛剛好"],dessert:["芒果給好給滿","吃完整個人涼起來","剉冰山快塌了"],drink:["半糖少冰剛剛好","珍珠今天特別Q","排了一下但值得"],bar:["小酌一杯聊到深夜","調酒師超會聊","下班的靈魂充電站"],play:["玩到忘記時間","輸的請宵夜","這週的紓壓額度用完"]};function f0(n,t=Math.random){const e=io.map(r=>({s:r,c:ua(r,n)})).filter(r=>r.c>.05);if(!e.length)return null;const{s:i}=zo(e,r=>r.c*Math.sqrt(r.s.visits),t),s=zo(pc(i),r=>r.w,t).island,o=zo(xa(i),r=>r.p,t).ch,a=zo([1,2,2,3,4,4,5,6],()=>1,t);return{shop:i.id,from:s,via:o,party:a,who:`${mt(t,Lw)}${mt(t,Pw)}`,line:mt(t,c0[i.cat]||c0.snack),mow:n}}function Kn(n,t){if(n.place)return{...yw(n.week,t),crowd:0};const e=gv(n,t);return{...e,crowd:e.open?ua(n,t):0}}const Hs=Math.PI,oi=new ne,og=new D,Wl=new wi,ag=new kn,rg=new D,Va=new Ft,Ni=new ne().makeScale(0,0,0),Dw=["#e74c3c","#3498db","#f1c40f","#2ecc71","#ecf0f1","#ecf0f1","#34495e","#e67e22","#9b59b6","#1abc9c","#f5b7b1","#95a5a6","#ffffff","#ff6b6b","#ffd6a5","#a0c4ff","#cdb4db","#1d3557","#2b2d42","#ef476f"],Iw=["#2b3a55","#1f1f24","#3c4a63","#556070","#8a7a60","#2f4f6f","#5b5b5b","#384d7a","#c2b59b","#1f1f24"],Uw=["#1b1714","#1b1714","#1b1714","#2a1f1a","#3b2a20","#4a3426","#14110f","#6b4a33","#8a5a3c"],kw=["#cfcfcf","#b9b9b9","#e6e6e6","#a8a8a8"],Nw=["#f5f5f5","#e63946","#1d3557","#ffb703","#2a9d8f","#ffffff","#ff8fab","#3a3a3a","#8ecae6"],zw=["#e9f1f5","#e9f1f5","#e9f1f5","#1d3557","#c8102e","#ffd166","#2a9d8f","#3a3a3a","#ff8fab","#8ecae6"],Ow=["#ece8df","#c8102e","#1f4e9c","#2b2b2b","#9fd3c7","#f2c14e","#7d8b99","#ffffff","#e98fa4","#6b8e5a","#d9d9d9"],Xl="#f0c4a0";function lg(n){const t=n.map(([e,i])=>{const s=new jn;i(s);const o=s.build().solid;return o.setAttribute("aPart",new Kt(new Float32Array(o.attributes.position.count).fill(e),1)),o});return Fm(t,!1)}const Mn="#ffffff";function Fw(){return lg([[0,n=>{n.box(.19,.2,.11,Mn,{y:.235});for(const t of[-.122,.122])n.box(.05,.17,.06,Mn,{x:t,y:.255})}],[1,n=>{for(const t of[-.045,.045])n.box(.075,.235,.085,Mn,{x:t})}],[2,n=>{n.box(.13,.125,.12,Xl,{y:.44});for(const t of[-.122,.122])n.box(.045,.045,.05,Xl,{x:t,y:.212})}],[3,n=>{n.box(.14,.045,.13,Mn,{y:.555}),n.box(.14,.085,.035,Mn,{y:.475,z:-.05})}]])}function $w(){return lg([[0,n=>{n.box(.19,.2,.11,Mn,{y:.19});for(const t of[-.122,.122])n.box(.05,.13,.06,Mn,{x:t,y:.25}),n.box(.05,.05,.14,Mn,{x:t,y:.25,z:.08})}],[1,n=>{for(const t of[-.045,.045])n.box(.075,.07,.2,Mn,{x:t,y:.125,z:.07}),n.box(.07,.15,.075,Mn,{x:t,y:-.02,z:.15})}],[2,n=>{n.box(.13,.125,.12,Xl,{y:.395});for(const t of[-.1,.1])n.box(.045,.045,.05,Xl,{x:t,y:.25,z:.15})}],[3,n=>{n.box(.14,.045,.13,Mn,{y:.51}),n.box(.14,.085,.035,Mn,{y:.43,z:-.05})}]])}function Bw(){const n=new bh({vertexColors:!0});return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aPart;
attribute vec3 aShirt;
attribute vec3 aPants;
attribute vec3 aHair;`).replace("#include <color_vertex>",`#include <color_vertex>
  vColor.rgb *= aPart < 0.5 ? aShirt : (aPart < 1.5 ? aPants : (aPart < 2.5 ? vec3(1.0) : aHair));`)},n.customProgramCacheKey=()=>"chiabao-crowd",n}function Hw(){const n=new jn;return n.box(.014,.42,.014,Mn,{x:.07,y:.26}),n.cone(.26,.11,8,Mn,{x:.07,y:.62}),n.build().solid}class u0{constructor(t,e,i){this.max=e,this.shirt=new Float32Array(e*3),this.pants=new Float32Array(e*3),this.hair=new Float32Array(e*3),this.attrs=[["aShirt",this.shirt],["aPants",this.pants],["aHair",this.hair]].map(([s,o])=>{const a=new zl(o,3);return t.setAttribute(s,a),a}),this.mesh=new Si(t,Bw(),e),this.mesh.instanceMatrix.setUsage(wn),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0;for(let s=0;s<e;s++)this.mesh.setMatrixAt(s,Ni);this.free=[];for(let s=e-1;s>=0;s--)this.free.push(s);if(this.umb=new Uint8Array(e),i){this.umbMesh=new Si(Hw(),new bh({color:"#ffffff"}),e),this.umbMesh.instanceMatrix.setUsage(wn),this.umbMesh.frustumCulled=!1;const s=_n(5);for(let o=0;o<e;o++)this.umbMesh.setMatrixAt(o,Ni),this.umbMesh.setColorAt(o,Va.set(mt(s,zw)))}this.dirty=!0,this.colorsDirty=!1}alloc(t,e){const i=this.free.pop();if(i===void 0)return-1;const s=mt(e,Dw),o=t==="elder"?mt(e,kw):t==="rider"?mt(e,Nw):mt(e,Uw),a=t==="elder"&&e()<.5?mt(e,["#7a7066","#5b5b5b","#3c4a63"]):mt(e,Iw);return Va.set(s).toArray(this.shirt,i*3),Va.set(a).toArray(this.pants,i*3),Va.set(o).toArray(this.hair,i*3),this.colorsDirty=!0,i}release(t){t<0||(this.mesh.setMatrixAt(t,Ni),this.umbMesh&&this.umb[t]&&this.umbMesh.setMatrixAt(t,Ni),this.umb[t]=0,this.free.push(t),this.dirty=!0)}place(t,e,i,s,o,a=1,r=0){Wl.setFromEuler(ag.set(r,o,0,"YXZ")),oi.compose(og.set(e,i,s),Wl,rg.set(a,a,a)),this.mesh.setMatrixAt(t,oi),this.umbMesh&&this.umbMesh.setMatrixAt(t,this.umb[t]?oi:Ni),this.dirty=!0}placeMatrix(t,e){this.mesh.setMatrixAt(t,e),this.dirty=!0}flush(){if(this.dirty&&(this.mesh.instanceMatrix.needsUpdate=!0,this.umbMesh&&(this.umbMesh.instanceMatrix.needsUpdate=!0),this.dirty=!1),this.colorsDirty){for(const t of this.attrs)t.needsUpdate=!0;this.colorsDirty=!1}}}function Vw(n,t,e){if(t<=0)return 0;const i=n.queue==="long"?9:n.queue==="short"?4.5:1.3;let s=Math.round(i*t**1.5);return e&&(s=Math.round(s*.75)),ye(s,0,9)}function Gw(n){return n>=5&&n<10?.9:n>=10&&n<12?.6:n>=12&&n<14?.3:n>=14&&n<18?.7:n>=18&&n<21?.35:.02}function Ww(n,t){const e=n.shop&&t.crowd.get(n.shop.id)||0;switch(n.kind){case"sit":return n.shop?ye(e*1.25,0,1):t.act*.55*(t.rain?.3:1);case"elder":return Gw(t.h)*(t.rain?.45:1);case"elderStand":return(t.h>=5&&t.h<9?.9:.06)*(t.rain?.2:1);case"fan":return t.h>=18&&t.h<22?.95:t.h>=11&&t.h<18?.35:.04;default:return n.shop?ye(e*1.1,0,1):ye(t.act*.95,0,1)*(t.rain?.6:1)}}function Xw(n){var o;const t=_n(di(`${n.id}:spots`)),{x:e,z:i}=n.group.position,s=[];for(const a of n.shops)for(let r=0;r<9;r++)s.push({kind:"queue",crowd:"stand",shop:a.shop,k:r,x:e+a.queue.x+a.queue.dir*r*.29+(t()-.5)*.05,y:0,z:i+a.queue.z+(t()-.5)*.1,ry:Hs+(t()-.5)*.7,s:t()<.1?.74:.94+t()*.12,look:t()<.08?"elder":"person",outdoor:!0,idx:-1});for(const a of n.marks){if(a.type!=="sit"&&a.type!=="stand")continue;const r=a.shop&&((o=n.shops.find(u=>u.shop.id===a.shop))==null?void 0:o.shop)||null,l=a.type==="sit",c=l?a.elder?"elder":"sit":a.fan?"fan":a.elder?"elderStand":"stand",f=c==="elder"||c==="elderStand";s.push({kind:c,crowd:l?"sit":"stand",shop:r,x:e+a.pos.x,y:a.pos.y,z:i+a.pos.z,ry:a.ry+(t()-.5)*.3,s:f?.93:t()<.1?.74:.94+t()*.12,look:f||t()<.08?"elder":"person",outdoor:!l&&!r,thr:t(),idx:-1})}return s}function bf(n){const t=new jn;n(t);const e=t.build(),i=new Ge;for(const s of["solid","glow","neon"])e[s]&&i.add(new fe(e[s],Sn[s]));return i}function jw(n){const t=[];for(const e of n){const i=_n(di(`${e.id}:props`)),s=e.water?e.water.level:-.14;for(const o of e.marks)if(o.type==="boat"){const a=bf(r=>{o.fishing?(Tl.boat(r,0,0,0,i,{hull:"#f4f1ea",stripe:"#1f4e9c",roof:"#2a9d8f"}),r.box(.03,.62,.03,"#d9d9d9",{y:.12,z:.25}),Hn(r,[0,.72,-.45],[0,.72,.5],6,i,{bulbs:!0,sag:.06,colors:["#fff6d0","#fff1b8"]})):Tl.boat(r,0,0,0,i)});e.group.add(a),t.push({kind:"boat",g:a,x:o.pos.x,z:o.pos.z,ry:o.ry,range:o.range||.5,y:s-.03,ph:i()*10})}else if(o.type==="swan"){const a=bf(r=>Tl.swan(r,0,0,0));e.group.add(a),t.push({kind:"swan",g:a,x:o.pos.x,z:o.pos.z,ry:o.ry,range:o.range||.5,y:s-.02,ph:i()*10})}if(e.gondola){const o=["#f6f6f6","#4cc9f0","#f72585","#ffd166","#06d6a0","#f6f6f6"];for(let a=0;a<6;a++){const r=bf(l=>{l.box(.02,.24,.02,"#555",{y:-.24}),l.box(.34,.03,.3,"#e9ecef",{y:-.26}),l.box(.32,.3,.28,o[a],{y:-.56}),l.box(.33,.11,.29,"#fff1c4",{y:-.42,bucket:"glow"})});e.group.add(r),t.push({kind:"gondola",g:r,line:e.gondola,k:a,dir:a%2?1:-1})}}e.ferris&&t.push({kind:"ferris",f:e.ferris})}return t}const hl=new D;function qw(n,t,e){for(const i of n)if(i.kind==="boat"||i.kind==="swan"){const s=i.kind==="swan",o=Math.sin(t*(s?.12:.16)+i.ph)*i.range,a=s?Math.cos(t*.12+i.ph)*i.range*.6:0;i.g.position.set(i.x+Math.sin(i.ry)*o+Math.cos(i.ry)*a,i.y+Math.sin(t*1.3+i.ph)*.022,i.z+Math.cos(i.ry)*o-Math.sin(i.ry)*a),i.g.rotation.set(Math.sin(t*1.1+i.ph)*.04,i.ry+(s?Math.sin(t*.12+i.ph)*.6:0),Math.sin(t*.9+i.ph)*.05)}else if(i.kind==="gondola"){const s=i.line;let o=(t*.022+i.k/6)%1;i.dir<0&&(o=1-o);const a=i.dir<0?.22:-.22;hl.lerpVectors(s.a,s.b,o),i.g.position.set(hl.x+a,hl.y-Math.sin(o*Hs)*s.sag-.02,hl.z),i.g.rotation.y=Math.atan2(s.b.x-s.a.x,s.b.z-s.a.z),i.g.rotation.z=Math.sin(t*1.6+i.k)*.04}else if(i.kind==="ferris"){const s=i.f;s.angle+=e*.11,s.wheel.rotation.z=s.angle;for(let o=0;o<s.n;o++){const a=s.angle+o/s.n*Hs*2;oi.makeTranslation(s.hub.x+Math.cos(a)*s.RW,s.hub.y+Math.sin(a)*s.RW,s.hub.z+.02),s.body.setMatrixAt(o,oi),s.win.setMatrixAt(o,oi)}s.body.instanceMatrix.needsUpdate=!0,s.win.instanceMatrix.needsUpdate=!0}}function Yw(n,{mobile:t,eventBuilt:e}={}){const i=e?[...n,e]:n,s=_n(2024),o=new u0(Fw(),t?1500:2600,!0),a=new u0($w(),t?700:1100,!1),r={stand:o,sit:a},l=new Ge;l.add(o.mesh,o.umbMesh,a.mesh),o.umbMesh.visible=!1;const c=i.map(k=>({built:k,spots:Xw(k),act:0})),f=n.map(k=>({islands:[k],z:k.group.position.z,x0:k.group.position.x-ci+.35,x1:k.group.position.x+ci-.35,walkers:[],rides:[]}));new Map(f.map(k=>[k.islands[0].id,k]));const u=(k,N)=>{let dt=k.islands[0];for(const K of k.islands)Math.abs(K.group.position.x-N)<Math.abs(dt.group.position.x-N)&&(dt=K);return dt},h=t?50:90,d=new jn;hc(d,0,0,0,"#ffffff");const g=d.build(),v=new Si(g.solid,Sn.solid,h),m=new Si(g.glow,Sn.glow,h),p=new jn;Tl.taxi(p,0,0,0);const b=new Si(p.build().solid,Sn.solid,12);for(const k of[v,m,b]){k.instanceMatrix.setUsage(wn),k.frustumCulled=!1;for(let N=0;N<k.count;N++)k.setMatrixAt(N,Ni)}for(let k=0;k<h;k++)v.setColorAt(k,Va.set(mt(s,Ow)));l.add(v,m,b);const _=[];for(let k=h-1;k>=0;k--)_.push(k);const x=[];for(let k=11;k>=0;k--)x.push(k);const P=ng(Array.from({length:(h+12)*2},(k,N)=>({pos:new D(0,-999,0),color:N%2?"#ff4d4d":"#fff2c6",size:N%2?.35:.85})),{dynamic:!0});l.add(P.object);const T=jw(i);function A(k,N,dt){const K=r[k.crowd];if(N&&k.idx<0){if(k.idx=K.alloc(k.look,s),k.idx<0)return}else if(!N&&k.idx>=0){K.release(k.idx),k.idx=-1;return}if(k.idx<0)return;K.umbMesh&&(K.umb[k.idx]=dt&&k.outdoor?1:0);const Y=k.crowd==="sit"?k.y-.13:k.y;K.place(k.idx,k.x,Y,k.z,k.ry,k.s,k.look==="elder"&&k.crowd==="stand"?.12:0)}function C(k,N,dt){const K=o.alloc(s()<.1?"elder":"person",s);if(K<0)return;const Y={idx:K,x:N,lane:s()<.5?2.6:2.95,dir:s()<.5?-1:1,speed:.32+s()*.18,ph:s()*10,s:s()<.12?.74:.94+s()*.12};o.umb[K]=dt?1:0,k.walkers.push(Y)}function E(k){const N=s()<.12&&x.length,dt=N?x.pop():_.pop();if(dt===void 0)return;const K=N?-1:a.alloc("rider",s);k.rides.push({taxi:!!N,v:dt,rider:K,x:k.x0+s()*(k.x1-k.x0),east:s()<.5,speed:N?2.4+s()*.6:1.5+s()*1.1,ph:s()*10})}function S(k){const N=k.rides.pop();N&&(N.taxi?(b.setMatrixAt(N.v,Ni),x.push(N.v)):(v.setMatrixAt(N.v,Ni),m.setMatrixAt(N.v,Ni),_.push(N.v),a.release(N.rider)))}let L=!1;function H(k,N){const dt=k%1440/60;for(const K of c){const Y=K.built.id;K.act=sg(Y,k,N);const Lt=new Map(K.built.shops.map(nt=>[nt.shop.id,ua(nt.shop,k)])),$t={act:K.act,crowd:Lt,h:dt,rain:N};for(const nt of K.spots){const pt=nt.kind==="queue"?nt.k<Vw(nt.shop,Lt.get(nt.shop.id)||0,N):nt.thr<Ww(nt,$t);A(nt,pt,N)}}for(const K of f){const Y=new Map;for(const pt of K.islands){const Tt=c.find(St=>St.built===pt),bt=Math.round((1+Tt.act*(4+pt.data.residents*7))*(N?.6:1)*(t?.7:1));Y.set(pt,Math.min(bt,18))}const Lt=new Map(K.islands.map(pt=>[pt,[]]));for(const pt of K.walkers)Lt.get(u(K,pt.x)).push(pt);for(const pt of K.islands){const Tt=Lt.get(pt),bt=Y.get(pt);for(;Tt.length>bt;){const St=Tt.pop();o.release(St.idx),K.walkers.splice(K.walkers.indexOf(St),1)}for(let St=Tt.length;St<bt;St++)C(K,pt.group.position.x+(s()*2-1)*(ci-.5),N)}if(N!==L)for(const pt of K.walkers)o.umb[pt.idx]=N?1:0;const $t=K.islands.reduce((pt,Tt)=>pt+c.find(bt=>bt.built===Tt).act,0)/K.islands.length,nt=Math.round(K.islands.length*(.6+$t*2.6)*(t?.7:1));for(;K.rides.length>nt;)S(K);for(;K.rides.length<nt&&(_.length||x.length);)E(K)}o.umbMesh.visible=N,L=N}const $=new ne,F=new ne().makeTranslation(0,.19,-.1);let q=0;function G(k,N,dt){for(const K of f){for(const Y of K.walkers){Y.x+=Y.dir*Y.speed*k,Y.x>K.x1?(Y.x=K.x1,Y.dir=-1):Y.x<K.x0&&(Y.x=K.x0,Y.dir=1),Y.ph+=k*Y.speed*16;const Lt=Math.abs(Math.sin(Y.ph))*.025;o.place(Y.idx,Y.x,Lt,K.z+Y.lane,Y.dir>0?Hs/2:-Hs/2,Y.s,Math.sin(Y.ph)*.05)}for(const Y of K.rides){Y.x+=(Y.east?1:-1)*Y.speed*k,Y.x>K.x1-.2?(Y.x=K.x1-.2,Y.east=!1):Y.x<K.x0+.2&&(Y.x=K.x0+.2,Y.east=!0);const Lt=K.z+Zp+(Y.east?.43:-.43),$t=Y.east?Hs/2:-Hs/2;Wl.setFromEuler(ag.set(0,$t,Math.sin(N*2+Y.ph)*.03)),oi.compose(og.set(Y.x,.03,Lt),Wl,rg.set(1,1,1)),Y.taxi?b.setMatrixAt(Y.v,oi):(v.setMatrixAt(Y.v,oi),m.setMatrixAt(Y.v,oi),Y.rider>=0&&a.placeMatrix(Y.rider,$.multiplyMatrices(oi,F)))}}if(dt>.02){q=0;for(const K of f)for(const Y of K.rides){const Lt=Y.east?1:-1,$t=K.z+Zp+(Y.east?.43:-.43),nt=(Y.taxi,.3);P.move(q++,Y.x+Lt*nt,Y.taxi?.15:.3,$t),P.move(q++,Y.x-Lt*.28,.2,$t)}for(let K=q;K<P.count;K++)P.move(K,0,-999,0);P.commitPos()}v.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,qw(T,N,k),o.flush(),a.flush()}return{object:l,setTime:H,update:G,activity:k=>{var N;return((N=c.find(dt=>dt.built.id===k))==null?void 0:N.act)??0},stats(){return{standing:o.max-o.free.length,sitting:a.max-a.free.length,rides:f.reduce((k,N)=>k+N.rides.length,0)}}}}const Lo=28,Zw=`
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
}`,Kw=`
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
}`,Jw=`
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
}`,Qw=`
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
}`;function Mf(n,t,e,i,s){const o=1-i;return s.set(o*o*n.x+2*o*i*t.x+i*i*e.x,o*o*n.y+2*o*i*t.y+i*i*e.y,o*o*n.z+2*o*i*t.z+i*i*e.z)}function tE(n,t,{mobile:e}={}){const i=new Ge,s=e?900:1800,o=64,a=new ue,r=new Float32Array(s*3),l=new Float32Array(s*3),c=new Float32Array(s*3),f=new Float32Array(s),u=new Float32Array(s),h=new Float32Array(s*3),d=new Float32Array(s),g=new Array(s).fill(null),v={position:new ee(r,3),aB:new ee(l,3),aC:new ee(c,3),aPhase:new ee(f,1),aSpeed:new ee(u,1),aColor:new ee(h,3),aDim:new ee(d,1)};for(const[Q,xt]of Object.entries(v))a.setAttribute(Q,xt.setUsage(wn));a.setDrawRange(0,0);const m={value:0},p=new Ss(a,new Oe({uniforms:{uTime:pe.uTime,uScale:pe.uPointScale,uFocus:m,uPx:{value:Math.min(window.devicePixelRatio||1,e?1.6:2)}},vertexShader:Zw,fragmentShader:Kw,transparent:!0,depthWrite:!1,blending:Dn}));p.frustumCulled=!1,p.renderOrder=8,i.add(p);const b=o*Lo,_=new ue,x=new Float32Array(b*4*3),P=new Float32Array(b*4*3),T=new Float32Array(b*4),A=new Float32Array(b*4),C=new Float32Array(b*4),E=new Float32Array(b*4),S=new Uint32Array(b*6);for(let Q=0;Q<b;Q++){const xt=Q*4;T.set([-1,1,-1,1],xt),A.set([0,0,1,1],xt),S.set([xt,xt+2,xt+1,xt+1,xt+2,xt+3],Q*6)}const L=(Q,xt)=>new ee(Q,xt).setUsage(wn);_.setAttribute("position",L(x,3)),_.setAttribute("aOther",L(P,3)),_.setAttribute("aSide",new ee(T,1)),_.setAttribute("aEnd",new ee(A,1)),_.setAttribute("aT",L(C,1)),_.setAttribute("aW",L(E,1)),_.setIndex(new ee(S,1)),_.setDrawRange(0,0);const H=new Et(1,1),$=Math.min(window.devicePixelRatio||1,e?1.6:2),F=new Oe({uniforms:{uColor:{value:new Ft("#fff2d6")},uOpacity:{value:.32},uFloor:{value:.35},uTime:pe.uTime,uRes:{value:H},uWidth:{value:3.2*$}},vertexShader:Jw,fragmentShader:Qw,transparent:!0,depthWrite:!1,blending:Dn}),q=new fe(_,F);q.frustumCulled=!1,q.renderOrder=8,q.onBeforeRender=Q=>Q.getDrawingBufferSize(H),i.add(q);const G=new D,k=new D,N=new D,dt=new D,K=new D,Y=new Ft;let Lt=[];function $t(Q,{channel:xt=null,focused:ot=!1,route:Mt=!1,strong:Ot=!1}={}){Lt=Q,m.value=ot?1:0;const I=Q.reduce((U,J)=>Math.max(U,J.w),1e-4);let M=0,y=0;for(const U of Q){const J=n.get(U.from),ut=t.get(U.shop)||n.get(U.to);if(!J||!ut||J===ut)continue;const st=_n(di(`${U.from}>${U.shop}`));G.copy(J).add(dt.set((st()-.5)*3,.8,(st()-.5)*3)),N.copy(ut);const kt=Math.hypot(N.x-G.x,N.z-G.z);k.set((G.x+N.x)/2,Math.max(G.y,N.y)+4+kt*.34,(G.z+N.z)/2);const At=U.w/I;if(y<o){for(let wt=0;wt<Lo;wt++){const Ct=wt/Lo,Ht=(wt+1)/Lo;Mf(G,k,N,Ct,dt),Mf(G,k,N,Ht,K);const Rt=(y*Lo+wt)*4;for(let Xt=0;Xt<4;Xt++){const Yt=Xt<2?dt:K,xe=Xt<2?K:dt;x.set([Yt.x,Yt.y,Yt.z],(Rt+Xt)*3),P.set([xe.x,xe.y,xe.z],(Rt+Xt)*3),C[Rt+Xt]=Xt<2?Ct:Ht,E[Rt+Xt]=At}}y++}const _t=vr[U.shop],Qt=_t?xa(_t):[{ch:"passby",p:1}],ht=ye(Math.round(2+At*(ot?12:16)),2,18);for(let wt=0;wt<ht&&M<s;wt++){const Ct=zo(Qt,Ht=>Ht.p,st).ch;r.set([G.x,G.y,G.z],M*3),l.set([k.x+(st()-.5)*1.2,k.y+(st()-.5)*1,k.z+(st()-.5)*1.2],M*3),c.set([N.x,N.y,N.z],M*3),f[M]=(wt+st()*.8)/ht,u[M]=(.045+st()*.02)*(18/(12+kt*.4)),Y.set(Xs[Ct].color),h.set([Y.r,Y.g,Y.b],M*3),g[M]=Ct,d[M]=xt&&xt!==Ct?1:0,M++}}for(const U of Object.values(v))U.needsUpdate=!0;a.setDrawRange(0,M);for(const U of["position","aOther","aT","aW"])_.attributes[U].needsUpdate=!0;return _.setDrawRange(0,y*Lo*6),pt=ot,Tt=Mt,bt=Ot,St(),{dots:M,arcs:y}}let nt=1,pt=!1,Tt=!1,bt=!1;function St(){const Q=nt>.5,xt=Q?Dn:Vs;for(const Mt of[F,p.material])Mt.blending!==xt&&(Mt.blending=xt,Mt.needsUpdate=!0);if(F.uniforms.uFloor.value=Q?.35:.6,Tt){F.uniforms.uColor.value.set(Q?"#ffd27a":"#ff4a12"),F.uniforms.uOpacity.value=Q?.85:.95,F.uniforms.uWidth.value=(Q?6:6.5)*$;return}const ot=pt?0:bt?2:1;F.uniforms.uColor.value.set(Q?"#fff2d6":"#ff5a1f"),F.uniforms.uOpacity.value=(Q?[.5,.5,.72]:[.75,.8,.92])[ot],F.uniforms.uWidth.value=(Q?[2.6,3.6,4.6]:[3.2,4.2,5.2])[ot]*$}function Wt(Q){nt=Q,St()}function zt(Q){const xt=a.drawRange.count;for(let ot=0;ot<xt;ot++)d[ot]=Q&&Q!==g[ot]?1:0;v.aDim.needsUpdate=!0}const re=new ue,qt=new lM({color:"#ff5f8f",dashSize:.9,gapSize:.6,transparent:!0,opacity:.95,depthWrite:!1}),le=new Cm(re,qt);le.frustumCulled=!1,le.renderOrder=9,i.add(le);function B(Q){if(Q.length<2){le.visible=!1;return}const xt=[];for(let ot=0;ot<Q.length-1;ot++){const Mt=Q[ot],Ot=Q[ot+1],I=Math.hypot(Ot.x-Mt.x,Ot.z-Mt.z),M=new D((Mt.x+Ot.x)/2,Math.max(Mt.y,Ot.y)+2.5+I*.22,(Mt.z+Ot.z)/2);for(let y=0;y<=20;y++)xt.push(Mf(Mt,M,Ot,y/20,new D))}re.setFromPoints(xt),le.computeLineDistances(),le.visible=!0}return{object:i,set:$t,setChannel:zt,setTrail:B,setNight:Wt,get flows(){return Lt},setVisible(Q){p.visible=Q,q.visible=Q}}}const Do=240,Io={x:11,y:12,z:10},eE={xmas:{fall:1.1,sway:.5,size:.42,colors:["#ffffff","#dfeaff"],dot:"snow"},newyear:{fall:1.7,sway:1.1,size:.4,colors:["#ffd23f","#ff5fa2","#7fe9ff","#ffffff"],dot:"paper"},valentine:{fall:-.9,sway:.7,size:.85,colors:["#ff5f8f","#ff9ab8","#ffd0de"],dot:"heart"}};function cg(n){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d");if(e.fillStyle="#fff",n==="paper")e.fillRect(18,10,28,44);else if(n==="heart")e.beginPath(),e.moveTo(32,56),e.bezierCurveTo(-8,28,12,2,32,18),e.bezierCurveTo(52,2,72,28,32,56),e.fill();else{const i=e.createRadialGradient(32,32,0,32,32,30);i.addColorStop(0,"#fff"),i.addColorStop(.5,"rgba(255,255,255,.85)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64)}return new pa(t)}function h0(n,t,e){const i=document.createElement("canvas");i.width=1024,i.height=384;const s=i.getContext("2d");s.textAlign="center",s.textBaseline="middle",s.font='900 300px "PingFang TC","Noto Sans TC",sans-serif',s.shadowColor=e,s.shadowBlur=50,s.fillStyle=t,s.fillText(n,512,200),s.fillText(n,512,200);const o=new pa(i);o.colorSpace=an;const a=new Tm(new dh({map:o,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}));return a.renderOrder=8,a.scale.set(8,3,1),a}const Sf=120;function nE(){const n=new Ge,t=new er({color:"#1f7a46",emissive:"#0d4a2a",emissiveIntensity:.7,roughness:.9,flatShading:!0}),e=[[1.75,2.1,1.5],[1.35,1.9,2.7],[.92,1.6,3.8]];e.forEach(([u,h,d])=>{const g=new fe(new vh(u,h,9),t);g.position.y=d,n.add(g)});const i=new fe(new Yi(.24,.3,.7,8),new er({color:"#6b4423"}));i.position.y=.35,n.add(i);const s=[],o=[],a=new Ft;for(let u=0;u<Sf;u++){const h=u/Sf,d=h*Math.PI*14,g=.6+h*3.85,v=.06+Math.max(...e.map(([m,p,b])=>g<b-p/2?0:m*(1-(g-b+p/2)/p)));s.push(Math.cos(d)*v,g,Math.sin(d)*v),a.set(["#ffd23f","#ff4d5e","#7fe9ff","#ffffff"][u%4]),o.push(a.r,a.g,a.b)}const r=new ue;r.setAttribute("position",new Kt(s,3)),r.setAttribute("color",new Kt(o,3));const l=new Ss(r,new oc({size:.75,map:cg("snow"),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Dn,fog:!1}));l.renderOrder=8;const c=new fe(new xh(.36),new Un({color:"#ffe27a",fog:!1}));c.position.y=4.85,n.add(l,c);let f=1;return{object:n,update(u,h,d,g){f=d?g?1:Math.min(1,f+u*.7):0,r.setDrawRange(0,Math.floor(Sf*f)),l.material.opacity=g?1:.8+Math.sin(h*4)*.2,c.visible=f>=1,g||(c.rotation.y+=u*1.4)}}}function iE({reduced:n=!1}={}){const t=new Ge,e=new Float32Array(Do*3),i=new Float32Array(Do*3),s=Float32Array.from({length:Do},()=>Math.random()*6.28);for(let v=0;v<Do;v++)e.set([(Math.random()*2-1)*Io.x,Math.random()*Io.y,(Math.random()*2-1)*Io.z],v*3);const o=new ue;o.setAttribute("position",new ee(e,3).setUsage(wn)),o.setAttribute("color",new ee(i,3));const a=new Ss(o,new oc({size:.4,vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1}));a.frustumCulled=!1,a.renderOrder=7,t.add(a);const r={},l={};let c=null,f="",u=null,h=!0,d=0;function g(v,m){if(v==="xmas"){const _=nE();return _.object.position.set(0,.1,-7.4),_.object.scale.setScalar(1.6),_}const p=v==="newyear"?h0(String(m),"#fff3c0","#ffb700"):h0("♥","#ff5f8f","#ff2f6f");p.position.set(0,8.4,-3);let b=1;return{object:p,update(_,x,P,T){b+=((P?1:0)-b)*(T?1:Math.min(1,_*3)),p.material.opacity=b*(T?1:.88+Math.sin(x*2.4)*.12)}}}return{object:t,set(v,m=!0){var _;h=m;const p=v?`${v.id}-${v.year}`:"";if(p===f||(f=p,c=v?eE[v.id]:null,t.visible=!!c,u&&(u.object.visible=!1),u=null,!c))return;u=l[p]||(l[p]=g(v.id,v.year)),u.object.parent||t.add(u.object),u.object.visible=!0,a.material.map=r[_=c.dot]||(r[_]=cg(c.dot)),a.material.size=c.size,a.material.needsUpdate=!0;const b=new Ft;for(let x=0;x<Do;x++)b.set(c.colors[x%c.colors.length]),i.set([b.r,b.g,b.b],x*3);o.attributes.color.needsUpdate=!0},update(v){if(c&&(d+=v,u.update(v,d,h,n),!n)){for(let m=0;m<Do;m++){e[m*3]+=Math.sin(d+s[m])*c.sway*v;let p=e[m*3+1]-c.fall*(.7+m%5*.12)*v;p<0?p+=Io.y:p>Io.y&&(p-=Io.y),e[m*3+1]=p}o.attributes.position.needsUpdate=!0}}}}const sE=[[-5.4,-4.6],[-1.8,-5.6],[1.8,-4.6],[5.4,-5.4],[-5.4,3.6],[-1.8,4.8],[1.8,3.6],[5.4,4.6],[-4.4,-.6],[0,-1.2],[4.4,-.6],[0,1.6]],dl={off:{color:"#9db8ff",power:.22,h:3.4},lit:{color:"#ffc933",power:.95,h:8},been:{color:"#ff5fa2",power:.95,h:6.6},hot:{color:"#35f0d0",power:1,h:8.6},busy:{color:"#ff9a3c",power:.95,h:3.6}},d0=1.15,Uo=420,oE=36,p0=`
varying float vY;
void main() {
  vY = uv.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,m0=`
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
}`;function aE(n,{onPick:t,reduced:e=!1}={}){const i=new Ge;i.visible=!1,n.group.add(i);const s=([Q,xt])=>{let ot=1;for(;ot>.3&&!gr(n.parts,Q*ot,xt*ot);)ot-=.05;return new D(Q*ot,.1,xt*ot)},o=new Yi(.34,.5,1,18,1,!0).translate(0,.5,0),a=new _h(.55,.95,28).rotateX(-Math.PI/2),r={transparent:!0,depthWrite:!1,depthTest:!1,blending:Dn,side:$n},l=sE.map(Q=>{const xt=s(Q),ot=new Oe({uniforms:{uColor:{value:new Ft},uPower:{value:0},uPulse:{value:0},uTime:pe.uTime},vertexShader:p0,fragmentShader:m0,...r}),Mt=new fe(o,ot),Ot=new fe(a,new Un({...r,fog:!1}));Mt.position.copy(xt),Ot.position.copy(xt).setY(.16),Mt.renderOrder=9,Ot.renderOrder=9;const I=document.createElement("button");I.addEventListener("click",y=>{y.stopPropagation(),I.dataset.id&&(t==null||t(I.dataset.id))});const M=new Os(I);return i.add(Mt,Ot,M),{pos:xt,beam:Mt,ring:Ot,label:M,el:I,heat:0,h:.01,to:dl.off,power:0,id:null}}),c=new Un({color:"#ffe27a",transparent:!0,opacity:.95,depthWrite:!1,depthTest:!1,fog:!1}),f=new Un({color:"#7fe9ff",transparent:!0,opacity:.4,depthWrite:!1,depthTest:!1,fog:!1}),u=new Ge,h=new Ge;i.add(u,h);const d=(Q,xt)=>{const ot=Math.hypot(xt.x-Q.x,xt.z-Q.z);return new gh(Q,new D((Q.x+xt.x)/2,Math.max(Q.y,xt.y)+2.6+ot*.36,(Q.z+xt.z)/2),xt)},g=Q=>{for(const xt of[...Q.children])xt.geometry.dispose(),Q.remove(xt)},v=Q=>Q.pos.clone().setY(4.2),m=(Q,xt,ot,Mt,Ot)=>{const I=new fe(new $l(d(ot,Mt),28,Ot,6),xt);I.renderOrder=10,Q.add(I)},p=document.createElement("div");p.className="neon-guest",p.innerHTML="<span>✈️</span>";const b=new Os(p);b.visible=!1,i.add(b);let _=null,x=[];const P=new Float32Array(Uo*3).fill(-999),T=new Float32Array(Uo*3),A=new Float32Array(Uo*3),C=new Float32Array(Uo),E=new ue;E.setAttribute("position",new ee(P,3).setUsage(wn)),E.setAttribute("color",new ee(T,3).setUsage(wn));const S=new Ss(E,new oc({size:.75,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!1,blending:Dn,fog:!1}));S.frustumCulled=!1,S.renderOrder=11,i.add(S);const L=document.createElement("canvas");L.width=L.height=32;const H=L.getContext("2d"),$=H.createRadialGradient(16,16,0,16,16,16);$.addColorStop(0,"#fff"),$.addColorStop(.4,"rgba(255,255,255,.7)"),$.addColorStop(1,"rgba(255,255,255,0)"),H.fillStyle=$,H.fillRect(0,0,32,32),S.material.map=new pa(L);const F=iE({reduced:e});i.add(F.object);const q=Array.from({length:oE},()=>{const Q=new Tm(new dh({map:S.material.map,color:"#ffe9a8",transparent:!0,depthWrite:!1,depthTest:!1,blending:Dn,fog:!1}));return Q.scale.setScalar(1.1),Q.renderOrder=11,Q.visible=!1,i.add(Q),{s:Q,t:1,curve:null}});function G(Q,xt,ot=0){const Mt=zt(Q),Ot=zt(xt),I=q.find(M=>M.t>=1);e||!Mt||!Ot||!I||(I.curve=d(v(Mt),v(Ot)),I.t=-ot)}const k=document.createElement("div"),N=new Os(k),dt=new fe(o,new Oe({uniforms:{uColor:{value:new Ft("#ffc933")},uPower:{value:.95},uPulse:{value:0},uTime:pe.uTime},vertexShader:p0,fragmentShader:m0,...r}));dt.renderOrder=9;const K=new Ge;K.visible=!1,K.add(dt,N),i.add(K);let Y=null;function Lt(Q){if(!(((Q==null?void 0:Q.id)||"")===((Y==null?void 0:Y.id)||"")&&(Q==null?void 0:Q.note)===(Y==null?void 0:Y.note))){if(Y!=null&&Y.tube&&(Y.tube.geometry.dispose(),K.remove(Y.tube)),Y=Q?{...Q,h:(Y==null?void 0:Y.id)===Q.id?Y.h:.01}:null,K.visible=!!Y,N.visible=!!Y,!Y){k.remove();return}k.className="neon-label lit next",k.innerHTML=`<span>${Q.icon}</span><b>${O(Q.name)}</b><small>${O(Q.note)}</small>`,dt.position.copy(Q.pos),Y.end=Q.pos.clone().setY(Q.pos.y+6),Y.curve=d(new D(0,5,0),Y.end),Y.tube=new fe(new $l(Y.curve,48,.16,6),f),Y.tube.renderOrder=10,K.add(Y.tube)}}function $t(){if(!Y)return;if(b.visible=!0,e){b.position.copy(Y.end);return}const Q=x.map(zt).filter(Boolean),xt=Q.length?v(Q.at(-1)):new D(0,5,0);_={t:0,curve:d(xt,Y.end),from:null,end:{pos:Y.pos,to:dl.lit},slow:2.4},b.position.copy(xt)}function nt(){const Q=x.map(zt).filter(Boolean).at(-1);_=null,b.visible=!!Q,Q&&b.position.copy(v(Q))}let pt=0,Tt=0,bt=[];const St=new Ft;function Wt(Q,xt,ot,Mt=5){for(let Ot=0;Ot<xt;Ot++){const I=pt++%Uo,M=Math.random()*2-1,y=Math.random()*Math.PI*2,U=Math.sqrt(1-M*M),J=Mt*(.7+Math.random()*.4);P.set([Q.x,Q.y,Q.z],I*3),A.set([U*Math.cos(y)*J,M*J,U*Math.sin(y)*J],I*3),St.set(ot),T.set([St.r,St.g,St.b],I*3),C[I]=1.5}Tt=1.6}const zt=Q=>l.find(xt=>xt.id===Q),re=Q=>`${Q.icon}|${Q.name}|${Q.note}|${Q.state}`;function qt(Q){if(i.visible=!!Q,!Q){Lt(null);for(const y of q)y.t=1,y.s.visible=!1;_=null,x=[],b.visible=!1,bt=[],g(u),g(h);for(const y of l)y.id=null,y.key="",y.h=.01,y.power=0,y.el.remove();return}F.set(Q.season||null,!Q.dark),Lt(Q.next||null),l.forEach((y,U)=>{const J=Q.venues[U],ut=!!J;if(y.beam.visible=y.ring.visible=y.label.visible=ut,!ut){y.id=null;return}y.id=J.id,y.heat=J.heat||0,y.key!==re(J)&&(y.key=re(J),y.to=dl[J.state]||dl.off,y.beam.material.uniforms.uColor.value.set(y.to.color),y.beam.material.uniforms.uPulse.value=J.state==="hot"&&!e?1:0,y.ring.material.color.set(y.to.color),y.el.className=`neon-label ${J.state}`,y.el.dataset.id=J.id,y.el.setAttribute("aria-label",`${J.name}，${J.note}`),y.el.innerHTML=`<span>${J.icon}</span><b>${O(J.name)}</b><small>${O(J.note)}</small>`)});const xt=(Q.plan||[]).join(">");if(h.userData.key!==xt||!xt){h.userData.key=xt,g(h);const y=(Q.plan||[]).map(zt).filter(Boolean);for(let U=1;U<y.length;U++)m(h,f,v(y[U-1]),v(y[U]),.13)}if(Q.path.join(">")===x.join(">"))return;const ot=Q.path.length===x.length+1&&x.every((y,U)=>y===Q.path[U]),Mt=ot?zt(x.at(-1)):null;x=[...Q.path];const Ot=x.map(zt).filter(Boolean),I=Ot.at(-1);g(u);const M=ot?Ot.length-1:Ot.length;for(let y=1;y<M;y++)Ot[y]!==Ot[y-1]&&m(u,c,v(Ot[y-1]),v(Ot[y]),.09);if(_=null,b.visible=!!I,!!I)if(ot&&!e){const y=Mt?v(Mt):new D(I.pos.x-7,11,I.pos.z-7);_={t:0,curve:d(y,v(I)),from:Mt?y:null,end:I},b.position.copy(y)}else ot&&Mt&&Mt!==I&&m(u,c,v(Mt),v(I),.09),b.position.copy(v(I))}function le(Q=null,xt=1){if(e)return;const ot=Q&&zt(Q);if(ot){bt.push({at:0,pos:ot.pos.clone().setY(5.5),n:60,color:"#ffd23f"});return}Array(xt).fill(["#ff5fa2","#ffd23f","#35f0d0","#9b8cff","#ff8a4c","#ffffff"]).flat().forEach((Ot,I)=>bt.push({at:I*.38,pos:new D((Math.random()-.5)*11,6.5+Math.random()*3,(Math.random()-.7)*7),n:68,color:Ot}))}function B(Q){if(!i.visible)return;F.update(Q);const xt=e?1:Math.min(1,Q*4);for(const ot of l)ot.id&&(ot.h+=(ot.to.h+ot.heat*6-ot.h)*xt,ot.power+=(ot.to.power-ot.power)*xt,ot.beam.scale.set(1,ot.h,1),ot.beam.material.uniforms.uPower.value=ot.power,ot.ring.material.opacity=Math.min(1,ot.power*.9),ot.label.position.set(ot.pos.x,ot.h*.45+.9,ot.pos.z));Y&&(Y.h+=(13-Y.h)*(e?1:Math.min(1,Q*2)),dt.scale.set(2.2,Y.h,2.2),N.position.copy(Y.pos).setY(Y.pos.y+Y.h*.5+1));for(const ot of q)ot.t>=1||(ot.t=Math.min(1,ot.t+Q/d0),ot.s.visible=ot.t>0&&ot.t<1,ot.s.visible&&ot.curve.getPoint(ot.t,ot.s.position));if(_){_.t=Math.min(1,_.t+Q/(_.slow||d0));const ot=_.t*_.t*(3-2*_.t);if(_.curve.getPoint(ot,b.position),_.t>=1){const{from:Mt,end:Ot,slow:I}=_;_=null,Mt&&m(u,c,Mt,v(Ot),.09),Wt(v(Ot).setY(Ot.pos.y+(I?7:5)),I?90:34,Ot.to.color,I?6:3.2)}}if(bt.length){for(const ot of bt)ot.at-=Q;for(const ot of bt.filter(Mt=>Mt.at<=0))Wt(ot.pos,ot.n,ot.color);bt=bt.filter(ot=>ot.at>0)}if(Tt>0){Tt-=Q;for(let ot=0;ot<Uo;ot++){if(C[ot]<=0)continue;if(C[ot]-=Q,C[ot]<=0){P[ot*3+1]=-999;continue}const Mt=1-Q*1.5;for(let I=0;I<3;I++)A[ot*3+I]*=Mt,P[ot*3+I]+=A[ot*3+I]*Q;A[ot*3+1]-=Q*2.4;const Ot=1-Q*1.1;for(let I=0;I<3;I++)T[ot*3+I]*=Ot}E.attributes.position.needsUpdate=!0,E.attributes.color.needsUpdate=!0}}return{set:qt,fireworks:le,hop:G,flyNext:$t,flyBack:nt,update:B}}const cs=new Ft,fg={transparent:!0,depthWrite:!1,blending:Dn},ug=`
varying vec3 vColor;
varying float vA;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float a = exp(-r2 * 3.4) * (1.0 - r2) * vA;
  gl_FragColor = vec4(vColor, a);
  #include <colorspace_fragment>
}`,rE=`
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
}`,g0=["#ffd08a","#ffc36b","#ffe3b0","#ffb15c","#fff3dc","#ff9f7a","#a9d4ff"];function lE(n,{mobile:t}={}){const e=[],i=[],s=[],o=[],a=[],r=(u,h,d)=>{e.push(...u),cs.set(h),i.push(cs.r,cs.g,cs.b),s.push(d),o.push(0)};for(const u of n){const h=_n(di(`glow-${u.id}`)),d=u.group.position,g=u.parts.flat(),v=g.map(C=>C[0]),m=g.map(C=>C[1]),[p,b,_,x]=[Math.min(...v),Math.max(...v),Math.min(...m),Math.max(...m)],P=Math.min(13,Math.max(5,Math.hypot(b-p,x-_)*.24)),T=s.length;r([d.x,d.y+1,d.z],"#ffb866",P*2.4);const A=Math.round((t?5:8)*P);for(let C=0,E=0;C<A*40&&E<A;C++){const S=p+h()*(b-p),L=_+h()*(x-_);h()>Math.exp(-((Math.hypot(S,L)/P)**2))+.012||!gr(u.parts,S,L)||(r([d.x+S,d.y+1.1,d.z+L],g0[Math.floor(h()**1.4*g0.length)],.8+h()*.9),E++)}a.push({id:u.id,from:T,to:s.length,now:0,to01:0})}const l=new ue;l.setAttribute("position",new Kt(e,3)),l.setAttribute("aColor",new Kt(i,3)),l.setAttribute("aSize",new Kt(s,1));const c=new Kt(o,1).setUsage(wn);l.setAttribute("aLevel",c);const f=new Ss(l,new Oe({uniforms:{uTime:pe.uTime,uNight:pe.uNight,uScale:pe.uPointScale},vertexShader:rE,fragmentShader:ug,...fg}));return f.frustumCulled=!1,f.renderOrder=4,{object:f,set(u){a.forEach((h,d)=>{h.to01=u(h.id,d)})},update(u){let h=!1;for(const d of a)Math.abs(d.now-d.to01)<.004||(d.now+=(d.to01-d.now)*Math.min(1,u*5),c.array.fill(d.now,d.from,d.to),h=!0);h&&(c.needsUpdate=!0)}}}const cE=`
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
}`,v0=["#ff5fa2","#ffd23f","#35f0d0","#8f7bff","#ff8a4c","#6fc8ff","#ffffff"],wf=.9;function fE({mobile:n}={}){const t=n?3600:7e3,e=n?.55:1,i=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t*4).fill(-99),r=new ue,l=[["position",i,3],["aVel",s,3],["aColor",o,3],["aInfo",a,4]].map(([_,x,P])=>{const T=new ee(x,P).setUsage(wn);return r.setAttribute(_,T),T}),c={value:0},f=new Ss(r,new Oe({uniforms:{uT:c,uScale:pe.uPointScale},vertexShader:cE,fragmentShader:ug,depthTest:!1,...fg}));f.frustumCulled=!1,f.renderOrder=12,f.visible=!1;let u=0,h=0,d=[];function g(_,x,P,T,A,C,E){const S=u++%t;i.set(_,S*3),s.set(x,S*3),cs.set(P),o.set([cs.r,cs.g,cs.b],S*3),a.set([T,A,C,E],S*4),h=Math.max(h,T+A)}const v=()=>{f.visible=!0;for(const _ of l)_.needsUpdate=!0};function m(_,{s:x=1,color:P="#ffd23f",color2:T=P,kind:A="ball",n:C=90}){const E=(A==="willow"?17:19)*x,S=Math.random()*.9;for(let L=0;L<C*e;L++){const H=Math.random()*Math.PI*2,$=A==="ring"?0:Math.random()*2-1,F=Math.sqrt(1-$*$),q=E*(A==="ring"?1:.75+Math.random()*.3),G=[F*Math.cos(H),$,F*Math.sin(H)];A==="ring"&&(G[1]=G[2]*S);const k=A==="willow";g([_.x,_.y,_.z],G.map(N=>N*q),L%3?P:T,c.value+Math.random()*.04,(k?2.7:1.7)+Math.random()*.5,x*(k?.95:1.15),x*(k?2.1:1.1))}v()}function p(_,x,P){const T=_.clone();T.y+=x,T.x+=(Math.random()-.5)*x*.3;for(let A=0;A<16;A++){const C=1-(1-A/16)**2,E=_.clone().lerp(T,C);g([E.x,E.y,E.z],[0,0,0],"#ffdf9e",c.value+A/16*wf,.42,.75*P.s,.4)}v(),d.push({at:c.value+wf,run:()=>m(T,P)})}function b(_,x,P,T,A,C){const E=document.createElement("canvas");E.width=360,E.height=130;const S=E.getContext("2d",{willReadFrequently:!0});S.font='900 108px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',S.textAlign="center",S.textBaseline="middle",S.fillText(_,180,68);const L=S.getImageData(0,0,360,130).data,H=[];for(let G=0;G<130;G+=2)for(let k=0;k<360;k+=2)L[(G*360+k)*4+3]>128&&H.push([k,G]);if(!H.length)return;const $=Math.max(...H.map(G=>G[0]))-Math.min(...H.map(G=>G[0])),F=P/$,q=Math.round(n?620:950);for(let G=0;G<q;G++){const[k,N]=H[Math.floor(G/q*H.length)],dt=(k-180+Math.random())*F*2.4,K=-(N-66+Math.random())*F*2.4;g([x.x,x.y,x.z],[T.x*dt+A.x*K,T.y*dt+A.y*K,T.z*dt+A.z*K],G%5?C:"#ffffff",c.value,3.4+Math.random()*.8,P*.014,P*.004)}v()}return{object:f,LIFT:wf,burst:m,rocket:p,word:b,after:(_,x)=>d.push({at:c.value+_,run:x}),stop(){d=[]},update(_){if(!d.length&&c.value>h){f.visible=!1;return}c.value+=_;const x=d.filter(P=>P.at<=c.value);if(x.length){d=d.filter(P=>P.at>c.value);for(const P of x)P.run()}}}}const Xi={name:"華娛里程",status:"試玩版・規劃中"},ai={window:30,points:[100,200,300],again:100},ia=[{id:"guest",name:"旅人",need:0,perk:"開始累積里程"},{id:"silver",name:"銀卡",need:3,perk:"優先訂位"},{id:"gold",name:"金卡",need:6,perk:"可參加包島之夜"},{id:"black",name:"黑卡",invite:!0,perk:"會員老闆推薦才有，不販售"}],Nh=[{id:"seat",icon:"🛋",name:"離峰升級好位",text:"平日換包廂或前排",cost:300},{id:"mystery",icon:"🎫",name:"神秘登機證",text:"換了才知道今晚飛哪家",cost:300},{id:"fast",icon:"⚡",name:"免排隊快速通關",text:"熱門時段直接進場",cost:600},{id:"island",icon:"🏝",name:"包島之夜入場",text:"會員店聯合活動",cost:1e3,tier:"gold"}],ve={region:"north",island:"zhongshan",name:"中山北車",area:"台北中山北車",seats:8},xr=[{id:"s1",name:"示範餐廳",venue:"food",offer:"平日套餐升級"},{id:"s2",name:"示範酒吧",venue:"bar",offer:"離峰留好位"},{id:"s3",name:"示範 Live House",venue:"live",offer:"平日場次前排"},{id:"s4",name:"示範 KTV",venue:"ktv",offer:"平日包廂升級"},{id:"s5",name:"示範桌遊店",venue:"game",offer:"平日體驗名額"},{id:"s6",name:"示範舒壓館",venue:"relax",offer:"白天體驗時段"},{id:"s7",name:"示範派對空間",venue:"club",offer:"平日派對入場名額"},{id:"s8",name:"示範宵夜店",venue:"food",offer:"宵夜免排隊"}],Iu=12,hg=[...xr.map(n=>n.offer),"聯合活動場地","還沒想好，先聊聊"],Gi={bonus:200,slots:["平日 14:00–17:00","平日 18:00 前","平日 21:00 後","週日晚上"],counts:[3,5,10]},Gs={bonus:300,stops:3},mc=[{id:"xmas",icon:"🎄",name:"聖誕節",from:"12-24",to:"12-26",act:"點亮聖誕樹",show:5,done:"聖誕快樂",route:{name:"交換禮物之夜",stops:["food","game","club"],bonus:500}},{id:"newyear",icon:"🎆",name:"跨年",from:"12-31",to:"01-01",act:"一起倒數",show:10,done:"{year} 新年快樂",route:{name:"一路唱到明年",stops:["food","ktv","live"],bonus:500}},{id:"valentine",icon:"💘",name:"情人節",from:"02-13",to:"02-14",act:"放出愛心",show:3,done:"情人節快樂",route:{name:"兩個人的一晚",stops:["relax","food","live"],bonus:500}}],uE=7,to=[{id:"ximen",name:"西門萬華",icon:"🎬"},{id:"east",name:"東區",icon:"🛍"},{id:"xinyi",name:"信義松山",icon:"🌃"}],zh={bonus:500},Fi={guests:60,from:720,to:1200},hE={gift:"伴手禮",class:"體驗課程",relax:"舒壓放鬆",stay:"住宿露營"},Ae="2026-12-22",Xe="店家官網",dE=[{island:"gongguan",key:"hochia",cat:"noodle",name:"好呷拉麵 師大店",addr:"台北市大安區師大路49巷12-1號",links:{web:"https://www.hochia203.com/article-Information.html",ig:"https://www.instagram.com/hochiaramen/"},tips:["開幕公告寫 11:30–14:30、17:00–22:30，公休日請先確認"],source:Xe,checked:Ae},{island:"zhongshan",key:"cheeseduke",cat:"dessert",name:"起士公爵 京站店",addr:"台北市大同區承德路一段1號B3",hours:"Su-Th 11:00-21:30; Fr-Sa 11:00-22:00",links:{web:"https://shop.cheeseduke.com.tw/pages/where-to-buy"},source:Xe,checked:Ae},{island:"zhongshan",key:"chirlebrown",cat:"dessert",name:"查理布朗 台北車站店",addr:"台北市中正區北平西路3號1樓",hours:"Mo-Su 10:00-22:00",links:{web:"https://www.chirlebrown.com.tw/pages/stories"},tips:["靠近台北車站南二門"],source:Xe,checked:Ae},{island:"zhongshan",key:"mrsbear",cat:"dessert",name:"熊夫人甜點",addr:"台北市中山區中原街160號1樓",hours:"Mo-Fr 10:00-19:00; Sa 15:00-21:00; Su off",links:{web:"https://www.mrsbear.tw/",fb:"https://www.facebook.com/mrsbeardessert/"},tips:["甜點私廚只在週六，要先預約"],source:Xe,checked:Ae},{island:"zhongshan",key:"dengyi",cat:"drink",sub:"漢方茶",name:"登義 南西分行",addr:"台北市中山區南京西路14號4樓",hours:"Su-Th 11:00-22:00; Fr-Sa 11:00-22:30",links:{web:"https://www.dengyihanyo.com/pages/physical-stores",ig:"https://www.instagram.com/dengyi1985/"},tips:["在誠品生活南西店裡"],source:Xe,checked:Ae},{island:"xindian",key:"dengyi",cat:"drink",sub:"漢方茶",name:"登義 新店分行",addr:"新北市新店區中興路三段70號B1",hours:"Su-Th 11:00-21:30; Fr-Sa 11:00-22:00",links:{web:"https://www.dengyihanyo.com/pages/physical-stores",ig:"https://www.instagram.com/dengyi1985/"},tips:["在裕隆城裡"],source:Xe,checked:Ae},{island:"dadaocheng",key:"cfhoney",cat:"gift",sub:"蜂蜜專賣",name:"泉發蜂蜜 民族總店",addr:"台北市大同區民族西路218號",links:{web:"https://www.cfhoney.com/"},tips:["官網寫 10:00–19:00，公休日請先確認"],source:Xe,checked:Ae},{island:"xinyi",key:"suntone",cat:"dessert",sub:"漢餅糕點",name:"三統漢菓子 永春總店",addr:"台北市信義區松山路315-5號",hours:"Mo-Su 08:30-21:00",links:{web:"https://www.suntone.com.tw/pages/store-information"},source:Xe,checked:Ae},{island:"xinyi",key:"shengred",cat:"hotpot",name:"深紅鍋物 民權店",addr:"台北市松山區民權東路三段106巷32號",hours:"Mo 17:00-22:00; Tu-Fr 11:30-14:00,17:00-22:00; Sa-Su 11:00-15:00,17:00-22:00",links:{web:"https://www.shengred.com/pages/branch-location"},source:Xe,checked:Ae},{island:"xinyi",key:"goldjoy",cat:"class",sub:"共享空間、課程",name:"鑫喜文創",addr:"台北市信義區忠孝東路五段71巷11弄25號1樓",links:{web:"https://goldjoy.com.tw/"},tips:["開放時間和課程看官網公告"],source:Xe,checked:Ae},{island:"gongguan",key:"howhowgym",cat:"sport",sub:"健身房",name:"好好健身 東門店",addr:"台北市大安區信義路二段36號1樓",links:{web:"https://www.howhowgym.com/dongmenclub",ig:"https://www.instagram.com/howhowgym/"},source:Xe,checked:Ae},{island:"wenshan",key:"dfacademy",cat:"class",sub:"樂齡課程",name:"多扶學堂",addr:"台北市文山區羅斯福路五段214號2樓",links:{web:"https://dfacademy.tw/"},tips:["開課時間看官網公告"],source:Xe,checked:Ae},{island:"keelung",key:"tanuki",cat:"meal",sub:"燒肉",name:"狸小路燒肉 廟口店",addr:"基隆市仁愛區愛二路43號1樓",hours:"Mo-Su 11:30-23:30",links:{fb:"https://www.facebook.com/tanukikoji/"},source:"公開食記（2026-06-30）",checked:Ae},{island:"northcoast",key:"daybreak",cat:"stay",sub:"九份民宿",name:"曉宅山",addr:"新北市瑞芳區豎崎路49號",links:{web:"https://daybreaktw.com",ig:"https://www.instagram.com/daybreak_tw/"},reserve:!0,source:Xe,checked:Ae},{island:"xitun",key:"arbaking",cat:"dessert",name:"法布甜 大墩創始店",addr:"台中市西屯區大墩路979號",hours:"Mo-Su 10:00-21:00",links:{web:"https://www.arbaking.com.tw/pages/faputien-store-locations"},source:Xe,checked:Ae},{island:"xitun",key:"hongchuan",cat:"gift",sub:"酒類專賣",name:"弘川藏酒閣 黎明店",addr:"台中市西屯區黎明路三段30號",adult:!0,links:{web:"https://www.9cow.com.tw/",ig:"https://www.instagram.com/hongchuan2021_/"},tips:["營業時間各處寫的不同，出發前先確認","未滿 18 歲不能買酒；喝酒不開車，飲酒過量有害健康"],source:Xe,checked:Ae},{island:"xitun",key:"viyang",cat:"relax",name:"VIYANG 孋樣 台中店",addr:"台中市西屯區市政北七路155號",links:{web:"https://www.viyang.com.tw/?page_id=17071"},tips:["官網寫 11:00–20:00，公休日請先確認"],source:Xe,checked:Ae},{island:"nantun",key:"redang",cat:"meal",sub:"南洋蔬食",name:"熱浪小島 大墩店",addr:"台中市南屯區大墩路868號",links:{web:"https://www.pulau-redang.com/"},tips:["外送平台寫 11:00–20:00，內用時間請先確認"],source:Xe,checked:Ae},{island:"zhubei",key:"litiezhu",cat:"hotpot",name:"李鐵柱火鍋村 竹北店",addr:"新竹縣竹北市光明一路266號",hours:"Mo-Th 11:30-14:30,17:30-22:30; Fr 11:30-14:30,17:30-23:00; Sa 11:30-23:00; Su 11:30-22:30",links:{web:"https://inline.app/booking/-M7a9o8kmXRfWdLAfEUD:inline-live-1"},source:"公開報導（2026-04-17）",checked:Ae},{island:"zhubei",key:"jiaben",cat:"meal",sub:"川湘合菜",name:"阿本家 竹北文和店",addr:"新竹縣竹北市文和街90號",links:{ig:"https://www.instagram.com/jia.ben.a/"},tips:["各平台寫的營業時間不同，出發前先確認"],source:"店家 Instagram",checked:Ae},{island:"zhudong",key:"woorao",cat:"stay",sub:"豪華露營",name:"蟬說：霧繞",addr:"新竹縣五峰鄉桃山村白蘭298之3號",links:{web:"https://www.chanshuo.tw/building"},reserve:!0,source:"店家官網與訂房頁",checked:Ae},{island:"zhudong",key:"wooyuu",cat:"stay",sub:"豪華露營",name:"蟬說：霧語",addr:"新竹縣五峰鄉桃山村白蘭315之5號",links:{web:"https://www.chanshuo.tw/building"},reserve:!0,source:"店家官網與訂房頁",checked:Ae},{island:"zhushan",key:"xitou",cat:"stay",sub:"露營",name:"蟬說：溪頭",addr:"南投縣鹿谷鄉森林巷9號",links:{web:"https://www.chanshuo.tw/building"},reserve:!0,source:"店家官網與訂房頁",checked:Ae},{island:"tainan",key:"dlsveg",cat:"breakfast",sub:"蔬食早午餐",name:"得來素 台南裕文店",addr:"台南市東區裕文路15號",links:{web:"https://www.dlsveg.com.tw/index.php?module=intro&mn=3"},tips:["2025 年食記寫 06:30–13:30、不定期公休，出發前先確認"],source:Xe,checked:Ae},{island:"chiayi",key:"reshock",cat:"cafe",name:"里響咖啡",addr:"嘉義市東區中正路355號",hours:"Mo-Su 10:00-20:00",links:{web:"https://www.reshockcoffee.com/"},source:Xe,checked:Ae}],_r={meal:"🍽",snack:"🥟",noodle:"🍜",hotpot:"🍲",breakfast:"🥪",cafe:"☕",dessert:"🍰",drink:"🧋",bar:"🍻",fast:"🍔",movie:"🎬",ktv:"🎤",games:"🕹",sport:"🏸",museum:"🖼",stage:"🎭",park:"🎡",bath:"♨️",outdoor:"🌳",gift:"🎁",class:"🎨",relax:"💆",stay:"🏡"},dg=["meal","noodle","snack","hotpot","breakfast","fast","cafe","dessert","drink","bar","gift"],Oh=["outdoor","museum","park","movie","ktv","games","sport","stage","bath","class","relax","stay"];Object.assign(qn,hE);function pE(n,[t,e,i,s,o,a,r,l,c]){return{id:`${n}-${c}`,island:n,real:!0,place:!0,kind:t?"play":"eat",name:i,cat:e,sub:qn[e]||"",icon:_r[e]||"📍",addr:a||"",lat:s,lon:o,osm:c,links:l?{web:l}:{},week:Ih(r),price:null,visits:0,source:{note:"OpenStreetMap",checked:Yu}}}function mE(n){return{id:`${n.island}-p${n.key}`,island:n.island,real:!0,place:!0,partner:!0,kind:Oh.includes(n.cat)?"play":"eat",name:n.name,cat:n.cat,sub:n.sub||qn[n.cat]||"",icon:_r[n.cat]||"📍",addr:n.addr,links:n.links||{},week:Ih(n.hours||""),adult:!!n.adult,flags:n.reserve?{reserve:!0}:null,tips:n.tips||[],price:null,visits:0,source:{note:n.source,checked:n.checked}}}const Uu=Object.fromEntries(Object.keys(W0).map(n=>[n,dE.filter(t=>t.island===n).map(mE)])),yr=Object.fromEntries(Object.entries(W0).map(([n,t])=>[n,[...t.map(e=>pE(n,e)),...Uu[n]]])),gE={rice:"meal",stirfry:"meal",play:"games"},xn=n=>n.place?n.cat:gE[n.cat]||n.cat,jl=n=>n.kind||(n.cat==="play"?"play":"eat"),ji=[...io.filter(n=>n.real),...Object.values(yr).flat()],vE=Object.fromEntries(Object.values(yr).flat().map(n=>[n.id,n])),we=n=>vr[n]||vE[n]||null;function gc(n,t){if((n==null?void 0:n.lat)==null||(t==null?void 0:t.lat)==null)return null;const e=Math.PI/180,i=(t.lon-n.lon)*e*Math.cos((n.lat+t.lat)/2*e),s=(t.lat-n.lat)*e;return Math.hypot(i,s)*6371e3}const ku=n=>n<1e3?`${Math.max(10,Math.round(n/10)*10)} 公尺`:`${(n/1e3).toFixed(1)} 公里`;function xE(n,t=4){return(yr[n.island]||[]).filter(e=>e.id!==n.id&&e.kind==="eat").map(e=>({p:e,m:gc(n,e)})).filter(e=>e.m!=null).sort((e,i)=>e.m-i.m).slice(0,t)}const ii=Math.PI,x0=()=>new Promise(n=>requestAnimationFrame(()=>n())),_E=[[0,"#0a1030","#1f2b56","#46568a","#252f5a","#a9bcff",.55,"#6c80c2","#3a3050",.8],[4.6,"#0d1436","#26325f","#4a5a8c","#27315c","#a9bcff",.55,"#6c80c2","#3a3050",.8],[5.6,"#33437a","#e9a07f","#e8c1b3","#8f86a8","#ffb38a",1,"#a5a8d6","#6e5b62",.85],[6.5,"#5f8fd0","#ffd2a8","#fff0e2","#d9cbd0","#ffc896",1.8,"#cfdcf5","#9a8a72",1.05],[8.2,"#3f9be6","#cbe8ff","#ffffff","#bcd6ef","#fff1dc",2.45,"#d6ecff","#9c8a6a",1.2],[15.8,"#3f9be6","#cbe8ff","#ffffff","#bcd6ef","#fff1dc",2.45,"#d6ecff","#9c8a6a",1.2],[17.4,"#5d86c4","#ffd6a8","#fff2e4","#e5cdc6","#ffc78a",2,"#e6dcf0","#a08868",1.1],[18.3,"#3d4c8c","#ff9a6b","#f7c3a6","#a88da6","#ff8f5e",1.25,"#b4a6d6","#7b6066",.92],[19.3,"#18204c","#5b4b7e","#66639a","#353563","#a9b8ff",.62,"#7a84c4","#433556",.84],[20.6,"#0a1030","#1f2b56","#46568a","#252f5a","#a9bcff",.55,"#6c80c2","#3a3050",.8],[24,"#0a1030","#1f2b56","#46568a","#252f5a","#a9bcff",.55,"#6c80c2","#3a3050",.8]],pl=_E.map(n=>n.map(t=>typeof t=="string"?new Ft(t):t)),yE=new Ft("#8d99a6"),bE=new Ft("#1c2330");function ME(n){let t=0;for(;t<pl.length-2&&pl[t+1][0]<=n;)t++;const e=pl[t],i=pl[t+1],s=ye((n-e[0])/(i[0]-e[0]||1),0,1),o=a=>typeof e[a]=="number"?vv(e[a],i[a],s):e[a].clone().lerp(i[a],s);return{top:o(1),horizon:o(2),seaLight:o(3),seaShade:o(4),sun:o(5),sunI:o(6),hemiSky:o(7),hemiGround:o(8),hemiI:o(9)}}const Ef=["#9b5de5","#ff3b3b","#ff8c1a","#ffd60a","#2ec46b","#2f8dff","#5a4fff"],_0={rain:{c1:"#4a6fa5",c2:"#24395f",icon:"☔"},late:{c1:"#3a0ca3",c2:"#f72585",icon:"🌙"},morning:{c1:"#ffb703",c2:"#fb5607",icon:"🍳"},afternoon:{c1:"#06d6a0",c2:"#118ab2",icon:"🍰"},evening:{c1:"#ff5fa2",c2:"#5e60ce",icon:"🍻"}};function pg(n,t){const e=n/60;return t?"rain":e>=22||e<4?"late":e<11?"morning":e<17?"afternoon":"evening"}const Tf=new Map;function SE(n,t,e){const i=[];for(const o of n){let a=0;for(let f=0;f<o.length;f++){const[u,h]=o[f],[d,g]=o[(f+1)%o.length];a+=u*g-d*h}const r=a>0?1:-1,l=o.length,c=o.map((f,u)=>{const h=o[(u+l-1)%l],d=o[(u+1)%l],g=[f[0]-h[0],f[1]-h[1]],v=[d[0]-f[0],d[1]-f[1]],m=Math.hypot(...g)||1,p=Math.hypot(...v)||1,b=[r*(g[1]/m+v[1]/p),-r*(g[0]/m+v[0]/p)],_=Math.hypot(...b)||1;return[b[0]/_,b[1]/_]});for(let f=0;f<l;f++){const u=(f+1)%l,h=(d,g)=>[o[d][0]+c[d][0]*g,0,o[d][1]+c[d][1]*g];i.push(...h(f,t),...h(u,t),...h(u,e),...h(f,t),...h(u,e),...h(f,e))}}const s=new ue;return s.setAttribute("position",new Kt(i,3)),s}function Af(n,t,e,i){const s=new Un({color:n,transparent:!0,opacity:t,depthWrite:!1,side:$n,blending:Dn}),o=new fe(new ue,s);return o.renderOrder=3,o.visible=!1,o.userData.w=[e,i],o}function Cf(n,t,e){const i=`${t.id}:${n.userData.w.join(",")}`;Tf.has(i)||Tf.set(i,SE(t.parts,...n.userData.w)),n.geometry=Tf.get(i),n.position.copy(t.group.position).setY(e)}async function wE(n,{mobile:t,onProgress:e}={}){var et;const{scene:i,camera:s,controls:o,renderer:a}=n,r=Math.min(8,a.capabilities.getMaxAnisotropy()),l=uw(),c=pw(),f=mw(t?9:14);i.add(l.object,c.object,f.object);const u=[],h=new Map,d=Ne.length+2;for(let w=0;w<Ne.length;w++){const z=Ne[w],X=VS(z,Vi[z.id]||[],{mobile:t,aniso:r});i.add(X.group),u.push(X),h.set(z.id,X),e==null||e((w+1)/d,z.name),await x0()}const g=jS({});i.add(g.group),h.set("event",g);const v=ZS(u,g);i.add(v.object),e==null||e((Ne.length+1)/d,"活動島"),await x0();const m=[...u,g],p=new Map;for(const w of m)for(const z of w.shops)p.set(z.shop.id,z);const b=[],_=[],x=[],P=[],T=[],A=[];let C=null;const E=(w,z,X)=>{w.type==="halo"?(b.push({pos:z,color:w.color,size:w.size}),_.push(w.shop||null)):w.type==="pool"?(x.push({pos:z,color:w.color,r:w.r}),P.push(w.shop||null)):w.type==="steam"||w.type==="smoke"||w.type==="incense"?(T.push({pos:z,kind:w.type==="steam"?w.big?"big":"steam":w.type}),A.push(w.shop||null)):w.type==="beacon101"&&(C={island:X,pos:z,top:w.top})};for(const w of m)for(const z of w.marks)E(z,z.pos.clone().add(w.group.position),w);for(const w of v.marks)E(w,w.pos.clone(),null);let S=null;if(C){const w=new Un({color:"#2f8dff",transparent:!0,opacity:0,depthWrite:!1}),z=new Ge;for(let X=0;X<8;X++){const W=new fe(new Yi(.845,.845,.09,4,1,!0),w);W.rotation.y=ii/4,W.position.set(C.pos.x,1.45+X*.97+.9,C.pos.z),z.add(W)}i.add(z),b.push({pos:new D(C.pos.x,C.top+.2,C.pos.z),color:"#ffffff",size:3.2}),_.push(null),S={mat:w,halo:b.length-1,group:z}}const L=ng(b),H=ew(x),$=ow(T),F=lw(t?1400:3200);i.add(L.object,H.object,$.object,F.object);const q=matchMedia("(prefers-reduced-motion: reduce)").matches,G=lE(u,{mobile:t}),k=fE({mobile:t});i.add(G.object,k.object);const N=Yw(u,{mobile:t,eventBuilt:g});i.add(N.object);const dt=new Map(m.map(w=>[w.id,w.group.position.clone().setY(.6)])),K=new Map([...p.values()].map(w=>[w.shop.id,new D(w.x,w.spec.H*.75,w.z+1.2).add(h.get(w.island).group.position)])),Y=tE(dt,K,{mobile:t});i.add(Y.object);const Lt=h.has(ve.island)?aE(h.get(ve.island),{onPick:w=>ms("neon",w),reduced:q}):null,$t=Af("#fff2b3",.75,.08,.5),nt=Af("#ff7a59",.95,.1,.7);i.add($t,nt);const pt=[0,1,2].map(()=>{const w=Af("#ffe066",1,0,1);return i.add(w),w});let Tt=0;function bt(w,z=5){pt.forEach((X,W)=>{const Z=h.get(w[W]);X.visible=!!Z,Z&&Cf(X,Z,.05)}),Tt=z}const St={island:new Map,shop:new Map};for(const w of m){const z=w.id==="event"?Il:w.data,X=document.createElement("button");X.className=`isl-label${w.id==="event"?" is-event":""}`,X.dataset.id=w.id,X.innerHTML=`<span class="tok c-${w.id==="event"?"ev":z.city}"></span><span class="nm">${O(z.name)}</span><span class="heat"><i></i></span>`,X.addEventListener("click",Z=>{Z.stopPropagation(),Re(w.id==="event"?"event":"island",w.id)});const W=new Os(X);W.position.copy(w.anchor),w.group.add(W),St.island.set(w.id,{obj:W,el:X})}for(const w of p.values()){const z=document.createElement("button");z.className=`shop-label${w.shop.real?"":" demo"}`,z.dataset.id=w.shop.id,z.innerHTML=`<span class="ic">${w.shop.icon||((et=tc[w.shop.cat])==null?void 0:et.icon)||"🍴"}</span><span class="tx"><b>${O(w.shop.name)}${w.shop.real?"":'<i class="dm">示範</i>'}</b><em></em></span>`,z.addEventListener("click",W=>{W.stopPropagation(),Re("shop",w.shop.id)});const X=new Os(z);X.position.copy(w.anchor),X.visible=!1,h.get(w.island).group.add(X),St.shop.set(w.shop.id,{obj:X,el:z})}const Wt=document.createElement("div");Wt.className="pin3d",Wt.innerHTML="<span>📍</span>";const zt=new Os(Wt);zt.visible=!1,i.add(zt);const re=240,qt=new Si(new cc(.12,8,6),new Un({color:"#ffd23f",fog:!1}),re);qt.frustumCulled=!1,qt.count=0;const le=new ne;let B=null,Q=[];function xt(w,z){var rt;if(!z.lm)return null;const X=(rt=[...w.slots||new Map].find(([,it])=>it===z.lm))==null?void 0:rt[0];if(!X)return null;const[W,Z]=qe.slots[X];return new D(W,Z<0?3.6:1.4,Z)}function ot(w,z){var it,ft;for(const at of Q)(it=at.parent)==null||it.remove(at);Q=[],(ft=qt.parent)==null||ft.remove(qt),B=null;const X=w&&h.get(w);if(!X||!(z!=null&&z.length))return;B=w;const W=[];for(const at of z){const yt=xt(X,at.at);if(!yt)continue;at.state!=="secret"&&W.push(yt);const Ut=document.createElement("button");Ut.className=`arc-pin ${at.state}`,Ut.innerHTML=`<b>${O(at.label)}</b>`,Ut.addEventListener("click",Gt=>{Gt.stopPropagation(),ms("arc-pin",at.key)});const Zt=new Os(Ut);Zt.position.copy(yt),X.group.add(Zt),Q.push(Zt)}let Z=0;const rt=new D;for(let at=0;at<W.length-1&&Z<re;at++){const yt=W[at],Ut=W[at+1],Zt=Math.hypot(Ut.x-yt.x,Ut.z-yt.z),Gt=new D((yt.x+Ut.x)/2,Math.max(yt.y,Ut.y)+.8+Zt*.16,(yt.z+Ut.z)/2),Bt=Math.max(2,Math.round((Zt+Math.abs(Ut.y-yt.y))/.42));for(let _e=1;_e<Bt&&Z<re;_e++){const se=_e/Bt;rt.copy(yt).multiplyScalar((1-se)**2).addScaledVector(Gt,2*se*(1-se)).addScaledVector(Ut,se*se),qt.setMatrixAt(Z++,le.makeTranslation(rt.x,rt.y,rt.z))}}qt.count=Z,Z&&(qt.instanceMatrix.needsUpdate=!0,X.group.add(qt))}const Mt=new D,Ot=new D(-.42,.8,.5).normalize(),I=new D,M=new D,y=new Ft;let U=0,J=null,ut=new Map;function st(){const w=xl(),z=mi(),X=w/60;U=xv(w);const W=ct.rain?1:0;BM(U,W),Y.setNight(U);const Z=ME(X);if(W){const at=yE.clone().lerp(bE,U);for(const yt of["top","horizon","seaLight","seaShade","hemiSky"])Z[yt].lerp(at,yt==="seaShade"?.55:.68);Z.sunI*=.35,Z.hemiI*=.92}l.uniforms.uTop.value.copy(Z.top),l.uniforms.uHorizon.value.copy(Z.horizon),l.uniforms.uBottom.value.copy(Z.horizon).lerp(Z.seaShade,.5),c.uniforms.uLight.value.copy(Z.seaLight),c.uniforms.uShade.value.copy(Z.seaShade),y.copy(Z.horizon).lerp(Z.seaShade,.35),i.fog.color.copy(y),n.sun.color.copy(Z.sun),n.sun.intensity=Z.sunI,n.hemi.color.copy(Z.hemiSky),n.hemi.groundColor.copy(Z.hemiGround),n.hemi.intensity=Z.hemiI,f.material.color.copy(Z.seaLight),f.material.emissive.copy(Z.seaLight),f.material.emissiveIntensity=.22*(1-U)+.06;const rt=ye((X-6)/12.5,0,1)*ii;Mt.set(Math.cos(rt)*.8,.18+Math.sin(rt)*.85,.62).normalize(),I.copy(Mt).lerp(Ot,U).normalize(),I.dot(M)<.99995&&(M.copy(I),n.setSun(I)),c.setShadows(m.map(at=>at.group.position.clone().setY(-5)),I),ut=new Map;for(const at of p.values()){const yt=Kn(at.shop,z);ut.set(at.shop.id,yt),at.shutter.target=yt.open?0:1,at.signMat.emissiveIntensity=yt.open?.3+1.15*U:.04,at.signMat.color.setScalar(yt.open?1:.55+.45*(1-U));const Ut=St.shop.get(at.shop.id);Ut.el.classList.toggle("closed",!yt.open);const Zt=yt.closing?yt.label:"營業中";Ut.el.querySelector("em").textContent=yt.open?at.shop.real?Zt:`${Zu(yt.crowd)}・${Zt}`:yt.label}const it=at=>{var yt;return at?(yt=ut.get(at))==null?void 0:yt.open:!0};if(_.forEach((at,yt)=>L.set(yt,it(at)?1:0)),P.forEach((at,yt)=>H.set(yt,it(at)?1:0)),A.forEach((at,yt)=>$.setEmitter(yt,at?it(at)?1:0:1)),S){const at=Ef[od()];S.mat.color.set(at),S.mat.opacity=U*.9,L.set(S.halo,1)}L.commit(),H.commit(),$.commit(),N.setTime(z,ct.rain);for(const at of m){const yt=St.island.get(at.id),Ut=N.activity(at.id);yt.el.querySelector(".heat i").style.width=`${Math.round(Ut*100)}%`,yt.el.classList.toggle("busy",Ut>.62)}At();const ft=pg(w,ct.rain);if(ft!==J){J=ft;const at=Il.themes[ft];g.screen.draw({...at,..._0[ft]},_0[ft].icon);const yt=St.island.get("event");yt.el.querySelector(".nm").textContent=at.name}Ht()}let kt=null;function At(){kt==null?G.set(w=>.4+.75*N.activity(w)):G.set((w,z)=>z<Math.round(kt*u.length)?1.35:0)}function _t(w){kt=w,At()}function Qt(w){if(q)return;const{W:z,H:X}=n.size(),W=n.insets(),rt=2*s.position.distanceTo(o.target)*Math.tan(s.fov*ii/360)/(X+Math.abs(W.bottom-W.top)),it=rt*(z-W.left),ft=rt*(X-W.top-W.bottom),at=ye(Math.min(it/58,ft*1.7/100),.5,14),yt=_e=>_e[Math.floor(Math.random()*_e.length)],Ut=(_e,se=1)=>k.rocket(_e.group.position.clone().setY(1),(9+Math.random()*7)*at,{s:at*se*(.75+Math.random()*.45),color:yt(v0),color2:yt(v0),kind:yt(["ball","ball","ring","willow"]),n:125});for(const _e of u)Ut(_e,.8);for(let _e=0;_e<46;_e++)k.after(1+_e*.22,()=>Ut(yt(u)));if(C)for(let _e=0;_e<26;_e++)k.after(k.LIFT+_e*.22,()=>k.burst(new D(C.pos.x,2+_e%8*1.1,C.pos.z),{s:.5*at,color:Ef[_e%7],color2:"#ffffff",kind:"ring",n:26}));const Zt=new D,Gt=new D,Bt=(_e,se,En)=>{s.matrixWorld.extractBasis(Zt,Gt,new D),k.word(_e,o.target.clone().addScaledVector(Gt,ft*.14),Math.min(it*se,ft*1.5),Zt,Gt,En)};k.after(k.LIFT+1.1,()=>Bt(String(w),.62,"#ffd23f")),k.after(k.LIFT+5.6,()=>Bt("呷飽",.5,"#ff7ab0"))}function ht(){k.stop(),_t(null)}let wt=!0,Ct=null;function Ht(){const w=mi();let z,X=!1;if(Ct&&(ct.view==="finder"||ct.view==="tonight")){Y.set(Ct,{channel:null,route:!0});return}if(ct.view==="miles"&&Lt){Y.set([]);return}ct.view==="shop"&&ct.shopId?(z=Pl(w,{shopId:ct.shopId,mode:ct.flowMode,rain:ct.rain}),X=!0):(ct.view==="island"||ct.view==="event")&&ct.islandId&&ct.islandId!=="event"?(z=Pl(w,{islandId:ct.islandId,mode:ct.flowMode,rain:ct.rain,limit:40}),X=!0):z=Pl(w,{mode:ct.flowMode,rain:ct.rain,limit:t?34:48}),Y.set(z,{channel:ct.flowChannel,focused:X,strong:ct.view==="flows"})}function Rt(w,z,X=1){const{W,H:Z}=n.size(),rt=n.insets(),it=Z+Math.abs(rt.bottom-rt.top),ft=Math.tan(s.fov*ii/360),at=ft*(Z-rt.bottom-rt.top)/it,yt=ft*(W-rt.left)/it;return Math.max(z/at,w*X/yt)}const Xt=()=>{const{W:w,H:z}=n.size(),X=z>w*1.1,W=X0,Z=(W.maxX-W.minX)/2+6,rt=(W.maxZ-W.minZ)/2+6,it=rt>Z,ft=ye(Rt(Z,rt*(it?.95:.8),X?.97:1),120,1400),at=(W.minZ+W.maxZ)/2+(it?-rt*.08:4);return lt({target:new D((W.minX+W.maxX)/2,0,at),dist:ft,polar:X?.62:it?.64:.72,azim:0})},Yt=new Rn,xe=new jo,V=new D;function Dt(w,z){Yt.copy(s),Yt.position.setFromSpherical(xe.set(w.dist,w.polar,w.azim)).add(w.target),Yt.lookAt(w.target),Yt.updateMatrixWorld();const{W:X,H:W}=n.size(),Z={top:1/0,bot:-1/0,left:1/0,right:-1/0};for(const{p:rt,hw:it}of z){V.copy(rt).project(Yt);const ft=(V.x+1)/2*X,at=(1-V.y)/2*W;Z.top=Math.min(Z.top,at),Z.bot=Math.max(Z.bot,at),Z.left=Math.min(Z.left,ft-it),Z.right=Math.max(Z.right,ft+it)}return Z}function lt(w){const{W:z,H:X}=n.size(),W=n.insets(),Z=24,rt=W.top+Z,it=X-W.bottom-Z,ft=W.left+8,at=z-8;if(it-rt<80||at-ft<120)return w;const yt=[...St.island.values()].map(Zt=>({p:Zt.obj.getWorldPosition(new D),hw:(Zt.el.offsetWidth||70)/2})),Ut=Zt=>2*Zt*Math.tan(s.fov*ii/360)/(X+Math.abs(W.bottom-W.top));for(let Zt=0;Zt<8;Zt++){let Gt=Dt(w,yt);if(Gt.top>=rt-2&&Gt.bot<=it+2&&Gt.left>=ft-2&&Gt.right<=at+2)break;const Bt=Math.max((Gt.bot-Gt.top)/(it-rt),(Gt.right-Gt.left)/(at-ft));Bt>1&&(w.dist=Math.min(w.dist*Bt*1.03,3600),Gt=Dt(w,yt)),w.target.x+=((Gt.left+Gt.right)/2-(ft+at)/2)*Ut(w.dist),w.target.z+=((Gt.top+Gt.bot)/2-(rt+it)/2)*Ut(w.dist)/Math.cos(w.polar)}return w}const gt=["overview","finder","flows","passport","guild","miles"];function Nt(w=!1){if(ct.view==="miles"&&Lt){Jt(w);return}gt.includes(ct.view)&&(w?de(Xt()):n.flyTo(Xt(),.9))}function It(w,z){const X=h.get(w);if(!X)return;const W=X.group.position,Z=n.size().H>n.size().W,rt=ye(Z?Rt(7,6.5):Rt(10,9),28,80),it={target:new D(W.x,.5,W.z+.4),dist:rt,polar:.92,azim:0};n.flyTo(it,1.5)}function Jt(w){const z=h.get(ve.island).group.position,X=n.size().H>n.size().W,W={target:new D(z.x,.5,z.z+(X?-4.4:-2)),dist:ye(X?Rt(8.6,8.5):Rt(10,10),28,80),polar:.92,azim:0};w?de(W):n.flyTo(W,1.5)}function Ce(w){var rt;const z=h.get(ve.island).group.position,X=(rt=h.get(w))==null?void 0:rt.group.position;if(!X)return;const W=n.size().H>n.size().W,Z=ye(Rt((Math.abs(z.x-X.x)/2+12)*(W?1.3:1),Math.abs(z.z-X.z)/2+(W?12:13)),34,900);n.flyTo({target:new D((z.x+X.x)/2,.5,(z.z+X.z)/2-4),dist:Z,polar:.85,azim:0},1.5)}function Ke(w){const z=p.get(w);if(!z)return;const X=h.get(z.island).group.position,W=n.size().H>n.size().W,Z=z.anchor.y,rt=ye(9+Z*1.6,12,20)*(W?1.3:1);n.flyTo({target:new D(X.x+z.x,Z*(W?.85:.5),X.z+z.z+1),dist:rt,polar:1,azim:z.x*.035},1.4)}function de({target:w,dist:z,polar:X,azim:W}){o.maxDistance=Math.max(230,z*1.25),o.target.copy(w);const Z=new jo(z,X,W);s.position.setFromSpherical(Z).add(w),s.lookAt(w),o.update()}function Be(w){for(const[z,X]of St.shop)X.obj.visible=!!w&&p.get(z).island===w;for(const[z,X]of St.island)X.el.classList.toggle("dim",!!w&&z!==w)}function Jn({view:w,id:z}){var X,W,Z;if(w!=="miles"&&(Lt==null||Lt.set(null)),w==="miles"&&Lt){Be(null);for(const rt of St.island.values())rt.obj.visible=!1;nt.visible=!1,zt.visible=!1,Jt(),Es(),Ht();return}for(const rt of St.island.values())rt.obj.visible=!0;if(w==="overview")Be(null),nt.visible=!1,zt.visible=!1,n.flyTo(Xt(),1.6);else if(w==="island"||w==="event")Be(z),Ti(z),zt.visible=!1,It(z);else if(w==="tonight")Be(null),zt.visible=!1;else if(w==="arc"){const rt=(X=Pn[z])==null?void 0:X.island;Be(rt),Ti(rt),zt.visible=!1,It(rt)}else if(w==="finder"||w==="flows"||w==="passport"||w==="guild"||w==="miles"){Be(null),nt.visible=!1,zt.visible=!1;const rt=Xt(),it=new jo().setFromVector3(s.position.clone().sub(o.target)),ft=Math.abs(((it.theta-rt.azim+ii)%(2*ii)+2*ii)%(2*ii)-ii);(it.radius<rt.dist*.7||ft>.4)&&n.flyTo(rt,1.6)}else if(w==="shop"){const rt=p.get(z);if(!rt){const it=(W=we(z))==null?void 0:W.island;if(!h.has(it))return;Be(it),Ti(it),zt.visible=!1;for(const[,ft]of St.shop)ft.el.classList.remove("sel");It(it),Es(),Ht();return}Be(rt.island),Ti(rt.island),h.get(rt.island).group.add(zt),zt.position.copy(rt.anchor),zt.visible=!0;for(const[it,ft]of St.shop)ft.el.classList.toggle("sel",it===z);Wt.style.translate=((Z=St.shop.get(z))==null?void 0:Z.el.style.translate)||"",Ke(z)}Es(),Ht()}function Es(){var W,Z,rt,it;const w=!!Ct&&(ct.view==="finder"||ct.view==="tonight"),z=new Map;w&&Ct.forEach((ft,at)=>z.set(ft.to,[...z.get(ft.to)||[],ft.rank??at+1]));const X=w?(W=Ct[0])==null?void 0:W.from:null;for(const[ft,at]of St.island){const yt=z.get(ft);(Z=at.el.querySelector(".rk"))==null||Z.remove(),(rt=at.el.querySelector(".me"))==null||rt.remove(),yt&&at.el.insertAdjacentHTML("beforeend",`<span class="rk">${yt.join("・")}</span>`),w&&ft===X&&at.el.insertAdjacentHTML("beforeend",'<span class="me">你在這</span>'),at.el.classList.toggle("pick",!!yt),at.el.classList.toggle("top",!!yt&&yt[0]===(((it=Ct[0])==null?void 0:it.rank)??1)),at.el.classList.toggle("unpicked",w&&!yt&&ft!==X)}}function Ti(w){const z=h.get(w);z&&(Cf(nt,z,.04),nt.visible=!0)}const Qn=new pM,lo=new Et,Tr=m.map(w=>w.pickables[w.pickables.length-1]);function ya(w,z){var rt;const X=a.domElement.getBoundingClientRect();lo.set((w-X.left)/X.width*2-1,-((z-X.top)/X.height)*2+1),Qn.setFromCamera(lo,s);const W=ct.view==="shop"?(rt=we(ct.shopId))==null?void 0:rt.island:ct.islandId;if(W&&h.get(W)){const it=Qn.intersectObjects(h.get(W).pickables.slice(0,-1),!1);if(it.length)return it[0].object.userData}const Z=Qn.intersectObjects(Tr,!1);return Z.length?Z[0].object.userData:null}let Je=null;function ba(w){var W,Z,rt,it,ft;const z=w?w.kind==="shop"?(W=we(w.id))==null?void 0:W.island:w.id:null;if(z===(Je==null?void 0:Je.island)&&(w==null?void 0:w.id)===(Je==null?void 0:Je.id))return;if((Je==null?void 0:Je.kind)==="shop"&&((Z=St.shop.get(Je.id))==null||Z.el.classList.remove("hover")),Je&&((rt=St.island.get(Je.island))==null||rt.el.classList.remove("hover")),Je=w?{...w,island:z}:null,a.domElement.style.cursor=w?"pointer":"",!w){$t.visible=!1;return}(it=St.island.get(z))==null||it.el.classList.add("hover"),w.kind==="shop"&&((ft=St.shop.get(w.id))==null||ft.el.classList.add("hover"));const X=h.get(z);Cf($t,X,.03),$t.visible=z!==ct.islandId}const Ai=a.domElement;let Ci=null,Zi=null;Ai.addEventListener("pointerdown",w=>{Ci={x:w.clientX,y:w.clientY,t:performance.now()}}),Ai.addEventListener("pointermove",w=>{w.pointerType==="mouse"&&(Zi={x:w.clientX,y:w.clientY})}),Ai.addEventListener("pointerleave",()=>ba(null)),Ai.addEventListener("pointerup",w=>{if(!Ci)return;const z=Math.hypot(w.clientX-Ci.x,w.clientY-Ci.y),X=performance.now()-Ci.t<450;if(Ci=null,z>7||!X)return;const W=ya(w.clientX,w.clientY);W&&(W.kind==="shop"?Re("shop",W.id):(W.id!==ct.islandId||ct.view==="shop")&&Re(W.id==="event"?"event":"island",W.id))});function Ec(w,z){if(pe.uTime.value=z,Tt>0){Tt-=w;const Z=.55+.45*Math.sin(z*9);for(const rt of pt)rt.material.opacity=Tt>0?Z*Math.min(1,Tt):0,Tt<=0&&(rt.visible=!1)}Zi&&(ba(ya(Zi.x,Zi.y)),Zi=null);for(const Z of p.values()){const rt=Z.shutter;Math.abs(rt.k-rt.target)>.002&&(rt.k+=(rt.target-rt.k)*Math.min(1,w*2.2),Jm(rt))}Lt==null||Lt.update(w),G.update(w),k.update(w),N.update(w,z,U),v.update(z),f.update(w),l.update(s),c.update(s),F.update(o.target);const X=s.position.distanceTo(o.target);i.fog.near=70+X*.85,i.fog.far=260+X*1.25,pe.uFade.value.set(i.fog.near,i.fog.far);const W=X>=75;if(W!==Ar&&(Ar=W,document.body.classList.toggle("far",W),!W))for(const Z of St.island.values())Z.el.style.translate="",delete Z.el.dataset.nudge;++R%6===0&&(W?Tc():j())}let Ar=null;function Tc(){const w=n.size().W,z=[];for(const it of St.island.values()){const ft=/translate\(([-\d.e]+)px, ?([-\d.e]+)px\)\s*$/.exec(it.el.style.transform),at=it.el.offsetWidth,yt=it.el.offsetHeight;if(!ft||!at)continue;const Ut=Number(ft[1]),Zt=Number(ft[2]),Gt=Ut<0||Ut>w?0:Ut+at/2>w-4?w-4-(Ut+at/2):Ut-at/2<4?4-(Ut-at/2):0;z.push({el:it.el,l:Ut-at/2+Gt,r:Ut+at/2+Gt,t:Zt-yt/2,b:Zt+yt/2,dx:Gt,dy:0})}z.sort((it,ft)=>ft.t-it.t);const X=n.insets().top+4,W=[],Z=it=>W.find(ft=>it.l<ft.r+2&&it.r>ft.l-2&&it.t+it.dy<ft.b+ft.dy+2&&it.b+it.dy>ft.t+ft.dy-2),rt=it=>{const ft=it.r-it.l,at=it.b-it.t+2,yt=[];for(let Ut=-3;Ut<=3;Ut++)for(const Zt of[0,-.6,.6,-1.1,1.1,-1.6,1.6])yt.push([Zt*ft,Ut*at]);yt.sort((Ut,Zt)=>Math.hypot(Ut[0],Ut[1])-Math.hypot(Zt[0],Zt[1]));for(const[Ut,Zt]of yt){const Gt={l:it.l+Ut,r:it.r+Ut,t:it.t,b:it.b,dy:Zt};if(Gt.l>=4&&Gt.r<=w-4&&Gt.t+Zt>=X&&!Z(Gt))return[Ut,Zt]}return null};for(const it of z){for(let at=0,yt;at<6&&(yt=Z(it));at++)it.dy=yt.t+yt.dy-2-it.b;if(it.t+it.dy<X&&it.dy<0){it.dy=0;const at=rt(it);if(at)it.l+=at[0],it.r+=at[0],it.dx+=at[0],it.dy=at[1];else for(let yt=0,Ut;yt<6&&(Ut=Z(it));yt++)it.dy=Ut.b+Ut.dy+2-it.t}W.push(it);const ft=`${Math.round(it.dx)} ${Math.round(it.dy)}`;ft!==(it.el.dataset.nudge||"0 0")&&(it.el.dataset.nudge=ft,it.el.style.translate=ft==="0 0"?"":`${Math.round(it.dx)}px ${Math.round(it.dy)}px`)}}let R=0;function j(){const w=[];for(const W of St.shop.values()){if(!W.obj.visible)continue;const Z=/translate\(([-\d.e]+)px, ?([-\d.e]+)px\)\s*$/.exec(W.el.style.transform),rt=W.el.offsetWidth,it=W.el.offsetHeight;if(!Z||!rt)continue;const ft=Number(Z[1]),at=Number(Z[2]);w.push({el:W.el,l:ft-rt/2,r:ft+rt/2,t:at-it/2,b:at+it/2,dy:0})}w.sort((W,Z)=>Z.t-W.t);const z=n.size().W,X=[];for(const W of w){for(let it=0;it<6;it++){const ft=X.find(at=>W.l<at.r+4&&W.r>at.l-4&&W.t+W.dy<at.b+at.dy+3&&W.b+W.dy>at.t+at.dy-3);if(!ft)break;W.dy=ft.t+ft.dy-3-W.b}X.push(W);const Z=W.r>z-6?z-6-W.r:W.l<6?6-W.l:0,rt=`${Math.round(Z)} ${Math.round(W.dy)}`;rt!==(W.el.dataset.off||"0 0")&&(W.el.dataset.off=rt,W.el.style.translate=rt==="0 0"?"":`${Math.round(Z)}px ${Math.round(W.dy)}px`,W.el.classList.contains("sel")&&(Wt.style.translate=W.el.style.translate))}}function tt(){const{H:w}=n.size();pe.uPointScale.value=w*a.getPixelRatio()/(2*Math.tan(s.fov*ii/360))}return window.addEventListener("resize",tt),tt(),as("time",st),as("nav",Jn),as("flows",Ht),st(),de(Xt()),e==null||e(1,"完成"),{islands:h,shops:p,update:Ec,applyTime:st,refreshFlows:Ht,flows:Y,life:N,overviewView:Xt,refit:Nt,jump:de,setFlowsVisible(w){wt=w,Y.setVisible(w)},setCustomFlows(w){Ct=w,Es(),Ht()},setCityShow:_t,celebrate:Qt,endShow:ht,fireLead:k.LIFT,neon:Lt,focusPilot:Jt,focusPair:Ce,fromPilot:w=>h.get(w).group.position.clone().sub(h.get(ve.island).group.position).setY(.1),pulse:bt,setArcRoute:ot,get arcRouteIsland(){return B},focusIsland(w){Ti(w),It(w)},markIsland(w){w?Ti(w):nt.visible=!1},setTrail(w){const z=w.map(X=>{var W;return K.get(X)||dt.get((W=we(X))==null?void 0:W.island)}).filter((X,W,Z)=>X&&X!==Z[W-1]).map(X=>X.clone());Y.setTrail(z)},shopWorldPos(w){var z;return((z=K.get(w))==null?void 0:z.clone())||null},get flowsOn(){return wt},islandScreenPos(w){const z=h.get(w);if(!z)return null;const X=z.group.position.clone().setY(2).project(s),{W,H:Z}=n.size();return{x:(X.x*.5+.5)*W,y:(-X.y*.5+.5)*Z}},weekdayColor101:()=>Ef[od()],WEEKDAYS:Ya}}const ql={here:{label:"就在這座島",hops:0},near:{label:"隔壁島也行",hops:1},any:{label:"都可以",hops:1/0}},ml={kind:"eat",cats:[],range:"any",from:Le.region.hub,sureOpen:!1};function EE(n,t){return n===t?null:hr.find(e=>e.path.includes(n)&&e.path.includes(t))||null}const y0=["meal","noodle","hotpot","snack","fast"],b0=[{from:4,to:10.5,name:"早餐時段",good:["breakfast","snack","noodle","cafe"],meh:["fast","meal","drink"]},{from:10.5,to:14,name:"午餐時段",good:y0,meh:["breakfast","cafe"]},{from:14,to:17,name:"下午茶時段",good:["dessert","cafe","drink"],meh:["snack","noodle","fast"]},{from:17,to:21,name:"晚餐時段",good:y0,meh:["bar","cafe"]},{from:21,to:28,name:"宵夜時段",good:["snack","noodle","bar","hotpot","fast","meal"],meh:["dessert","drink","breakfast"]}];function mg(n,t){let e=t/60;e<4&&(e+=24);const i=b0.find(s=>e>=s.from&&e<s.to)||b0[4];return{name:i.name,s:i.good.includes(n)?1:i.meh.includes(n)?.45:.1}}const M0=n=>n>=18.5*60||n<5.5*60;function TE(n,t,e,i=Math.floor(t/ze)){var f,u,h;const s=[],o={closed:0,unknown:0,cat:0,far:0},a=t%ze,r=((f=mn[n.from])==null?void 0:f.name)||"",l=((u=ql[n.range])==null?void 0:u.hops)??1/0;let c=0;for(const d of ji){if(jl(d)!==n.kind)continue;c++;const g=xn(d);if(n.cats.length&&!n.cats.includes(g)){o.cat++;continue}const v=ec(n.from,d.island);if(v>l){o.far++;continue}const m=Kn(d,t),p=g==="outdoor"&&m.unknown,b=!m.open&&m.opensIn<=60;if(!m.open&&!b&&!m.unknown){o.closed++;continue}if(n.sureOpen&&!m.open&&!p){o.unknown++;continue}const _=[];let x=0;p?(x+=M0(a)?12:30,_.push(M0(a)?{ok:!1,text:"戶外，天黑了要留意照明"}:{ok:!0,text:"戶外，天還亮著"})):m.unknown?(x+=14,_.push({ok:null,text:"沒登記營業時間，出發前先確認"})):b?(x+=16,_.push({ok:null,text:`還沒開，再 ${m.opensIn} 分鐘開門`})):m.closing?(x+=10,_.push({ok:!1,text:`快打烊了（${m.label}）`})):(x+=40,_.push({ok:!0,text:m.label}));const P=EE(n.from,d.island);let T=Math.exp(-v/1.3);if(P&&(T=Math.max(T,.5+.08*(3-Math.min(3,v)))),x+=38*T,v===0?_.push({ok:!0,text:`就在${r}`}):P?_.push({ok:!0,text:`從${r}搭${P.name}直達`,color:P.color}):v===1?_.push({ok:!0,text:`在隔壁的${((h=mn[d.island])==null?void 0:h.name)||"島"}`}):_.push({ok:v>=3?!1:null,text:`離${r} ${v} 座島`}),n.kind==="eat"&&!n.cats.length){const C=mg(g,a);x+=15*C.s,C.s===1&&_.push({ok:!0,text:`${C.name}常見的${qn[g]}`})}else x+=15;const A=Object.keys(d.links||{}).length>0;d.addr?x+=4:_.push({ok:null,text:"沒有登記地址，用地圖搜店名"}),A&&(x+=3,_.push({ok:!0,text:"有官網或社群可以先看"})),e&&(g==="outdoor"||g==="park")&&(x-=30,_.unshift({ok:!1,text:"下雨天，這裡是戶外"})),d.adult&&_.unshift({ok:null,text:"限 18 歲以上"}),s.push({shop:d,score:ye(Math.round(x),1,99),reasons:_,status:m,tie:di(`${i}|${d.id}`)})}return s.sort((d,g)=>g.score-d.score||d.tie-g.tie),{list:s,dropped:o,total:c}}function nr(n,{island:t=null,cats:e=null,n:i=3,rng:s=Math.random}={}){const o=ji.filter(f=>{if(jl(f)!=="eat"||f.adult||t&&f.island!==t)return!1;const u=Kn(f,n);return u.open&&!u.closing}),a=o.filter(f=>e?e.includes(xn(f)):mg(xn(f),n%ze).s===1),r=a.length||e?a:o,l=[],c=[...r];for(;l.length<i&&c.length;)l.push(c.splice(Math.floor(s()*c.length),1)[0]);return l}function gg(n,t,e){return nr(n,{...e,rng:_n(di(`${t}|${Math.floor(n/60)}`))})}function S0(n){const t=[];return n.cat&&t.push(`類別不符 ${n.cat} 家`),n.far&&t.push(`太遠 ${n.far} 家`),n.closed&&t.push(`現在沒開 ${n.closed} 家`),n.unknown&&t.push(`不確定有沒有開 ${n.unknown} 家`),t.join("、")}const br=Le.region.id===j0?"chiabao.passport.v1":`chiabao.passport.v1.${Le.region.id}`,vg="chiabao.prefs.v1";function xg(n,t){try{const e=localStorage.getItem(n);return e?JSON.parse(e):t}catch{return t}}function Mr(n,t){try{localStorage.setItem(n,JSON.stringify(t))}catch{}}let Ee=xg(br,null)||{checkins:[]};Array.isArray(Ee.checkins)||(Ee={checkins:[]});(!Ee.arcs||typeof Ee.arcs!="object")&&(Ee.arcs={});let Ll=xg(vg,{});function ir(){return Ee}function AE(n){const t=we(n.shop);if(!t)return null;const e={shop:t.id,name:t.name,island:t.island,via:n.via,party:n.party||1,mow:n.mow,rain:!!n.rain,oracle:!!n.oracle,at:Date.now()};return Ee.checkins.push(e),Mr(br,Ee),ms("passport",e),e}function CE(){Ee.checkins.pop(),Mr(br,Ee),ms("passport",null)}function sr(){const n=new Map;for(const t of Ee.checkins)n.set(t.island,(n.get(t.island)||0)+1);return n}function _g(n){return Ee.checkins.filter(t=>t.shop===n)}const gl=n=>(n??0)%ze/60,RE=n=>Ee.checkins.filter(t=>{var e;return((e=we(t.shop))==null?void 0:e.cat)===n}).length,PE=[{id:"first",icon:"🍚",name:"第一口",desc:"第一次打卡",need:1,count:()=>Ee.checkins.length},{id:"night",icon:"🌙",name:"宵夜魂",desc:"晚上 10 點後打卡 3 次",need:3,count:()=>Ee.checkins.filter(n=>gl(n.mow)>=22||gl(n.mow)<4).length},{id:"early",icon:"🌅",name:"早起的鳥",desc:"早上 9 點前打卡 2 次",need:2,count:()=>Ee.checkins.filter(n=>gl(n.mow)>=4&&gl(n.mow)<9).length},{id:"rain",icon:"☔",name:"雨天不怕",desc:"下雨天打卡 2 次",need:2,count:()=>Ee.checkins.filter(n=>n.rain).length},{id:"dice",icon:"🎲",name:"天選之人",desc:"去一家擲骰抽到的店",need:1,count:()=>Ee.checkins.filter(n=>n.via==="dice").length},{id:"oracle",icon:"🙏",name:"神明指路",desc:"擲到聖筊後去吃",need:1,count:()=>Ee.checkins.filter(n=>n.oracle).length},{id:"crew",icon:"🍻",name:"揪團王",desc:"4 人以上一起打卡 3 次",need:3,count:()=>Ee.checkins.filter(n=>n.party>=4).length},{id:"snack",icon:"🥟",name:"小吃控",desc:"吃 3 家小吃",need:3,count:()=>RE("snack")},{id:"tour5",icon:"🗺️",name:"跳島新手",desc:"集滿 5 座島章",need:5,count:()=>sr().size},{id:"tour19",icon:"👑",name:`${Le.region.area}走透透`,desc:`集滿 ${Ne.length} 座島章`,need:Ne.length,count:()=>sr().size}];function Nu(){return PE.map(n=>{const t=Math.min(n.need,n.count());return{...n,n:t,got:t>=n.need}})}function eo(n){const t=Ee.arcs[n.id]||{},e=n.eps.map((s,o)=>{var a;return((a=t.eps)==null?void 0:a[o])||null}),i=e.filter(Boolean).length;return{eps:e,n:i,total:n.eps.length,secret:t.secret||null,done:t.done||null,next:e.findIndex(s=>!s)}}function LE(n,t){const e=Ee.arcs[n.id]||{eps:{}};e.eps=e.eps||{},t==="secret"?e.secret=e.secret||Date.now():e.eps[t]=e.eps[t]||Date.now();const i=!e.done&&n.eps.every((s,o)=>e.eps[o]);return i&&(e.done=Date.now()),Ee.arcs[n.id]=e,Mr(br,Ee),ms("passport",null),{arcDone:i}}function DE(n){delete Ee.arcs[n.id],Mr(br,Ee),ms("passport",null)}function Yl(n,t){return Ll[n]??t}function Zl(n,t){Ll={...Ll,[n]:t},Mr(vg,Ll)}const me=(n,t=document)=>t.querySelector(n),Rf=(n,t=document)=>[...t.querySelectorAll(n)];function Na(n){const t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstElementChild}function ce(n){var t;return n==="event"?Il.name:((t=mn[n])==null?void 0:t.name)||n}function vs(n){const t=Math.floor((n%(7*ze)+7*ze)%(7*ze)/ze);return`${Ya[t]} ${ui(n)}`}const w0=[{from:4,to:10.5,name:"早餐時間",icon:"🥪"},{from:10.5,to:14,name:"午餐時間",icon:"🍱"},{from:14,to:17,name:"下午茶時間",icon:"🍧"},{from:17,to:21,name:"晚餐時間",icon:"🍲"},{from:21,to:28,name:"宵夜時間",icon:"🌙"}];function yg(n){let t=n/60;return t<4&&(t+=24),w0.find(e=>t>=e.from&&t<e.to)||w0[4]}function IE(n){var t;return((t=tc[n])==null?void 0:t.icon)||"🍴"}function hi(n){return n.icon||IE(n.cat)}function zu(n){var t;return((t=tc[n])==null?void 0:t.label)||""}function sa(n){var t;return((t=Xs[n])==null?void 0:t.label)||n}function xs(n){var t;return((t=Xs[n])==null?void 0:t.color)||"#ccc"}function vc(n){if(!n)return"價位請洽店家";const[t,e]=n;return t===e?`$${t}`:`$${t}–${e}`}function xc(n){return[ce(n.island),n.sub,n.place?n.addr:vc(n.price)].filter(Boolean).join(" · ")}function oa(n){return`${Math.round(n*100)}%`}function Wn(n){return n>=1e4?`${(n/1e4).toFixed(1)} 萬`:n.toLocaleString("zh-TW")}function bg(n){const t=n<=0?0:n<.3?1:n<.55?2:n<.8?3:4;return`<span class="dots d${t}" aria-label="人潮 ${t}/4">${"<i></i>".repeat(4)}</span>`}function Mg(n){return n.open?n.closing?`<span class="pill warn">${O(n.label)}</span>`:'<span class="pill on">營業中</span>':`<span class="pill off">${O(n.label)}</span>`}function UE(n){return n<.3?"#8fd6c4":n<.55?"#ffd25e":n<.8?"#ff9a4d":"#ff5a4a"}function kE(n,t,e){let i="";for(let a=0;a<24;a++){const r=(6+a)%24,l=6+a>=24?(t+1)%7:t,c=G0(n,l)[r],f=a*10+1;if(c<=0)i+=`<rect x="${f}" y="57" width="8" height="3" rx="1.5" class="b-off"/>`;else{const u=Math.max(4,c*50);i+=`<rect x="${f}" y="${(60-u).toFixed(1)}" width="8" height="${u.toFixed(1)}" rx="2.5" fill="${UE(c)}"/>`}}const s=(e/1440*240).toFixed(1);let o="";for(const a of[0,3,6,9,12,15,18,21])o+=`<text x="${a*10+5}" y="74">${(6+a)%24}</text>`;return`<svg class="busy" viewBox="0 0 240 78" role="img" aria-label="24 小時人潮">
    ${i}
    <line x1="${s}" x2="${s}" y1="6" y2="62" class="b-now"/>
    <circle cx="${s}" cy="5" r="3.2" class="b-dot"/>
    ${o}
  </svg>`}function Fh(n,{legend:t=!0,active:e=null}={}){const i=n.filter(o=>o.p>.004).map(o=>`<i style="width:${(o.p*100).toFixed(2)}%;background:${xs(o.ch)}" title="${O(sa(o.ch))} ${oa(o.p)}"></i>`).join("");if(!t)return`<div class="stack">${i}</div>`;const s=n.filter(o=>o.p>.004).map(o=>`<button class="leg${e===o.ch?" on":""}" data-ch="${o.ch}"><b style="background:${xs(o.ch)}"></b>${O(sa(o.ch))}<em>${oa(o.p)}</em></button>`).join("");return`<div class="stack">${i}</div><div class="legend">${s}</div>`}function Ou(n,{max:t=null}={}){const e=t??Math.max(...n.map(i=>i.p),1e-4);return`<div class="rows">${n.map(i=>`<div class="row${i.go?" link":""}"${i.go?` data-go="${i.go}"`:""}>
        <span class="rl">${i.label}</span>
        <span class="rb"><i style="width:${Math.max(3,i.p/e*100).toFixed(1)}%;${i.color?`background:${i.color}`:""}"></i></span>
        <span class="rv">${i.value??oa(i.p)}</span>
      </div>`).join("")}</div>`}const $h=20,Fu=n=>_r[n]||"📍",Bh=(n,t)=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${n.name} ${n.addr||t.name}`)}`,Pf={};function Hh(n){return Pf[n]??(Pf[n]={kind:"all",cat:"",q:"",open:!1,shown:$h})}function Ds(n,t){const e=Hh(n);Object.assign(e,t),"shown"in t||(e.shown=$h),"kind"in t&&(e.cat="")}const Sg=n=>yr[n]||[];function wg(n,t){return n.week?Uh(n.week,t)?"open":"closed":n.cat==="outdoor"?null:"unknown"}function NE(n,t,e){const i=wg(n,e),s=i==="open"?'<span class="pill on">營業中</span>':i==="closed"?'<span class="pill off">休息中</span>':"",o=n.week?kh(n.week):n.cat==="outdoor"?"":"營業時間請洽店家",a=Bh(n,t);return`<li class="pl">
    <span class="pl-ic">${Fu(n.cat)}</span>
    <div class="pl-b">
      <p class="pl-t"><button class="pl-name" data-go="shop:${n.id}">${O(n.name)}</button><small>${O(qn[n.cat]||"")}</small>${n.partner?'<i class="tag partner">合作店家</i>':""}${s}</p>
      ${n.addr?`<p class="pl-a">${O(n.addr)}</p>`:""}
      ${o?`<p class="pl-h">${O(o)}</p>`:""}
      <p class="pl-l"><a data-go="shop:${n.id}">看這家・打卡 →</a><a href="${O(a)}" target="_blank" rel="noopener">地圖 ↗</a>${n.links.web?`<a href="${O(n.links.web)}" target="_blank" rel="noopener">官網 ↗</a>`:""}</p>
    </div>
  </li>`}function Eg(n,t){const e=mn[n],i=Hh(n),s=i.q.trim().toLowerCase(),o={open:0,unknown:1,null:1,closed:2},a=Sg(n).filter(l=>(i.kind==="all"||l.kind===i.kind)&&(!i.cat||l.cat===i.cat)).filter(l=>!s||l.name.toLowerCase().includes(s)||l.addr.includes(s)||(qn[l.cat]||"").includes(s)).map(l=>({p:l,st:wg(l,t.mow)})).filter(({st:l})=>!i.open||l==="open").sort((l,c)=>o[l.st]-o[c.st]);if(!a.length)return`<p class="pl-empty">${i.open?"這個時間沒有符合的店開著，拉時間軸換個時段看看。":"找不到符合的店，換個關鍵字試試。"}</p>`;const r=a.length-i.shown;return`<p class="pl-count">${a.length} 家${i.open?"現在有開":""}</p>
    <ul class="pl-list">${a.slice(0,i.shown).map(({p:l})=>NE(l,e,t.mow)).join("")}</ul>
    ${r>0?`<button class="btn pl-more" data-act="pl-more">再看 ${Math.min(r,$h)} 家（還有 ${r} 家）</button>`:""}`}function zE(n,t){const e=Sg(n);if(!e.length)return"";const i=Hh(n),s=l=>e.filter(c=>c.kind===l).length,o=(l,c)=>`<button class="chip${i.kind===l?" on":""}" data-act="pl-kind:${l}">${c}</button>`,a={};for(const l of e)(i.kind==="all"||l.kind===i.kind)&&(a[l.cat]=(a[l.cat]||0)+1);const r=Object.entries(a).sort((l,c)=>c[1]-l[1]).map(([l,c])=>`<button class="chip${i.cat===l?" on":""}" data-act="pl-cat:${l}">${_r[l]||""} ${O(qn[l])} ${c}</button>`).join("");return`<section class="places">
    <h3>📍 島上的 ${e.length} 家 <small>真實的店和好玩的地方</small></h3>
    <div class="chips pick pl-tabs">${o("all",`全部 ${e.length}`)}${o("eat",`🍜 吃 ${s("eat")}`)}${o("play",`🎳 玩 ${s("play")}`)}</div>
    <div class="chips pick pl-cats">${r}</div>
    <div class="pl-tools">
      <input class="pl-q" type="search" placeholder="搜尋店名、地址或類別" value="${O(i.q)}" data-pl-q aria-label="搜尋島上的店">
      <button class="chip${i.open?" on":""}" data-act="pl-open">只看現在有開</button>
    </div>
    <div class="pl-body">${Eg(n,t)}</div>
    <p class="note">這一區的店和地點來自 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap 貢獻者</a>（ODbL 授權，${O(Yu)} 抓取），依離捷運站或老街的距離分島。標「合作店家」的不是來自 OpenStreetMap，資料取自店家公開資訊。地址、營業時間有寫才顯示，請以店家公告為準。</p>
  </section>`}const $u=Array.from({length:6},(n,t)=>[8.6*Math.sin(t*Math.PI/3),8.6*Math.cos(t*Math.PI/3)]),OE=n=>{var t;return n==="event"?[$u]:((t=qa[n])==null?void 0:t.parts)||[$u]},zi=n=>Math.round(n*10)/10,Bu=(n,t=0,e=0)=>n.map(i=>`M${i.map(([s,o])=>`${zi(s+t)} ${zi(o+e)}`).join("L")}Z`).join("");function Tg(n,t="isl-sil"){const e=OE(n);let i=1/0,s=-1/0,o=1/0,a=-1/0;for(const f of e)for(const[u,h]of f)i=Math.min(i,u),s=Math.max(s,u),o=Math.min(o,h),a=Math.max(a,h);const r=Math.max(s-i,a-o)*.06,l=[i-r,o-r,s-i+r*2,a-o+r*2].map(zi).join(" "),c=Math.max(s-i,a-o)*.045;return`<svg class="${t}" viewBox="${l}" aria-hidden="true"><path d="${Bu(e)}"/><circle cx="0" cy="0" r="${zi(c)}"/></svg>`}function FE(n){const t=X0,e=6,i=[t.minX-e,t.minZ-e,t.maxX-t.minX+e*2,t.maxZ-t.minZ+e*2].map(zi).join(" "),s=Ne.map(l=>{const c=qa[l.id];if(!c)return"";const f=n.get(l.id)||0;return`<g class="sm-isl${f?" got":""}" data-go="island:${l.id}" role="button" tabindex="0" aria-label="${O(l.name)}${f?"（已集章）":""}">
      <title>${O(l.name)}</title><path d="${Bu(c.parts,c.x,c.z)}"/>
      ${f?`<text class="sm-mark" x="${zi(c.mx)}" y="${zi(c.mz-7)}">已呷${f>1?`×${f}`:""}</text>`:""}
      <text x="${zi(c.mx)}" y="${zi(c.mz+4)}">${O(l.name)}</text>
    </g>`}).join(""),[o,a]=_v,r=`<g class="sm-isl event" data-go="event:event" role="button" tabindex="0" aria-label="活動島"><title>活動島</title><path d="${Bu([$u],o,a)}"/></g>`;return`<svg class="stamp-svg" viewBox="${i}">${s}${r}</svg>`}const E0=36e5,$E=27;function _s(n=Date.now()){const t=new Date(n+8*E0),[e,i,s]=[t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()],o=i===11&&s>=$E;if(!o&&!(i===0&&s===1))return null;const a=o?e+1:e,r=Date.UTC(a,0,1)-8*E0;return{phase:o?"before":"after",year:a,left:Math.max(0,r-n),day:new Date(Date.UTC(a-1,11,31)).getUTCDay()}}const Lf=n=>String(n).padStart(2,"0");function Ag(n){const t=Math.ceil(n/1e3),e=Math.floor(t/86400);return`${e?`${e} 天 `:""}${Lf(Math.floor(t/3600)%24)}:${Lf(Math.floor(t/60)%60)}:${Lf(t%60)}`}const Ga=10,Cg={slider:1079},Rg=1080,BE=13500,HE=matchMedia("(prefers-reduced-motion: reduce)").matches,VE=()=>{var n;return((n=_s())==null?void 0:n.day)??null};function GE(){const n=_s();return n?n.phase==="after"?`<section class="ny">
      <small>🎆 ${n.year} 年的第一天</small>
      <b class="ny-big">${n.year} 新年快樂！</b>
      <div class="cta-row"><button class="btn primary" data-act="ny-show">🎆 放煙火</button><button class="btn" data-act="finder">🎯 新年第一餐</button></div>
    </section>`:`<section class="ny">
    <small>🎆 離 ${n.year} 年還有</small>
    <b class="ny-big" data-ny-left>${Ag(n.left)}</b>
    <p>零點開著這頁，全島自動放煙火</p>
    <div class="cta-row"><button class="btn primary" data-act="ny-show">🎆 放煙火</button><button class="btn" data-act="ny-plan">🌃 排跨年夜</button></div>
  </section>`:""}let vi=null;const WE=()=>{if(!vi)return null;clearInterval(vi.timer),clearTimeout(vi.end),vi.el.remove(),document.body.classList.remove("ny-on");const n=vi;return vi=null,n};function Hu(n){const t=WE();t&&(n.world.endShow(),!(ct.live||ct.baseDay!==t.day||![Cg.slider,Rg].includes(ct.slider))&&Pe(t.real?{live:!0}:t.before))}function Vh(n,{real:t=!1}={}){const e=_s();if(!e)return;if(!t&&e.phase==="before"&&e.left<45e3){n.toast("真的要跨年了，等一下就開始！","badge");return}Hu(n),ct.view!=="overview"&&Re("overview"),n.clearIsland();const i={baseDay:ct.baseDay,slider:ct.slider,live:ct.live},s=Date.now()+(t?e.left:Ga*1e3+900),o=document.createElement("div");o.className="ml-count",o.setAttribute("role","status"),document.body.append(o),document.body.classList.add("ny-on");const a={el:o,before:i,real:t,day:e.day};vi=a,Pe({baseDay:e.day,...Cg,live:!1}),n.world.setCityShow(0);let r=null,l=!1;const c=()=>{const f=s-Date.now();!l&&f<=n.world.fireLead*1e3&&(l=!0,n.world.celebrate(e.year));const u=Math.ceil(f/1e3);if(!(u>Ga||u===r)){if(r=u,u>0){o.innerHTML=`<b>${u}</b>`,n.world.setCityShow((Ga-u)/Ga);return}clearInterval(a.timer),Pe({slider:Rg}),n.world.setCityShow(1),o.classList.add("done"),o.innerHTML=`<strong>${HE?`${e.year} `:""}新年快樂</strong>`,a.end=setTimeout(()=>{Hu(n),n.showIsland()},BE)}};a.timer=setInterval(c,60),c()}function XE(n,t){var s;let e=(s=_s())==null?void 0:s.phase,i=!1;setInterval(()=>{const o=_s();if((o==null?void 0:o.phase)!==e&&(e=o==null?void 0:o.phase,ct.view==="overview"&&t()),(o==null?void 0:o.phase)!=="before")return;const a=me("[data-ny-left]");if(a&&(a.textContent=Ag(o.left)),o.left>6e4)return;const r=ct.view==="overview"&&!n.hasModal();!i&&!r&&n.toast("🎆 快跨年了！回到總覽，一起倒數","badge"),i=!0,r&&!document.hidden&&!(vi!=null&&vi.real)&&o.left<=(Ga+1.5)*1e3&&o.left>1500&&Vh(n,{real:!0})},1e3)}function jE(n){const t=_s();return t?((t.phase==="after"||t.left>6e4)&&setTimeout(()=>Vh(n),1500),!0):!1}const _c={snack:"#ffe1c7",noodle:"#ffe9b0",rice:"#ffe0d2",stirfry:"#ffd3cf",hotpot:"#ffd0d8",breakfast:"#fff1b8",cafe:"#ead7c7",dessert:"#d9f1ff",drink:"#e7dcff",bar:"#d9def7",play:"#d3f5e4",meal:"#ffe0d2",fast:"#ffe9b0",movie:"#d9def7",ktv:"#ffd0d8",games:"#d3f5e4",sport:"#d3f5e4",museum:"#ead7c7",stage:"#e7dcff",park:"#fff1b8",bath:"#d9f1ff",outdoor:"#d5efc9",gift:"#ffe3ec",class:"#e7dcff",relax:"#d9f1ff",stay:"#d5efc9"};let vl=null;function Pg(){if(vl)return vl;const n={};for(const e of io)for(const{ch:i,p:s}of xa(e))n[i]=(n[i]||0)+s*e.visits;const t=Object.values(n).reduce((e,i)=>e+i,0);return vl=Object.entries(n).map(([e,i])=>({ch:e,p:i/t})).sort((e,i)=>i.p-e.p),vl}function qE(n){return n<.25?"安靜":n<.45?"有人氣":n<.65?"熱鬧":n<.82?"很熱鬧":"擠爆"}function aa(n,t,{reason:e="",score:i=null,compact:s=!1,tags:o=!0}={}){const a=Kn(n,t),r=_g(n.id).length;return`<button class="scard${a.open?"":" closed"}${s?" compact":""}" data-go="shop:${n.id}">
    <span class="sic" style="background:${_c[n.cat]||"#eee"}">${hi(n)}</span>
    <span class="sbody">
      <span class="sname"><b class="snm">${O(n.name)}</b>${o?Gh(n):""}${r?'<i class="stamp-mini" title="你來過">✓</i>':""}</span>
      <span class="smeta">${O(xc(n))}</span>
      ${e?`<span class="sreason">${e}</span>`:""}
    </span>
    <span class="sside">
      ${i!=null?`<span class="score"><b>${i}</b><small>契合</small></span>`:""}
      ${Mg(a)}
      ${a.open&&!n.real?`<span class="crowd">${bg(a.crowd)}<em>${Zu(a.crowd)}</em></span>`:""}
    </span>
  </button>`}function Gh(n){return`${n.partner?'<i class="tag partner" title="實際存在的店，跟呷飽島團隊合作過；推薦排名不加分">合作店家</i>':n.real?'<i class="tag real" title="實際存在的店，資料以店家公告為準">真實店家</i>':'<i class="tag demo" title="虛構的示範店，現實中找不到">示範</i>'}${n.adult?'<i class="tag adult" title="限 18 歲以上">18+</i>':""}`}function Lg(n){const t=eo(n),e=t.done?"已完成・再看一次":t.n?`進度 ${t.n}/${t.total}・繼續走`:O(n.hook);return`<button class="arc-banner${t.done?" done":""}" data-go="arc:${n.id}">
    <span class="ab-ic">${n.host.icon}</span>
    <span class="ab-b"><small>📖 ${Zo.name}・第 ${n.no} 篇・${O(ce(n.island))}篇</small><b>${O(n.title)}</b><em>${e}</em></span>
    <span class="ab-go">→</span>
  </button>`}function YE(){const n=Vo.filter(i=>!eo(i).done),t=n.find(i=>i.island===Le.region.hub)||n[0],e=n.find(i=>eo(i).n>0)||t||Vo[Vo.length-1];return e?Lg(e):""}function Wh(n){var c;const{mow:t,minutes:e,rain:i}=n,s=yg(e),o=Rw(t,3),a=gg(t,"overview",{n:5}),r=ji.map(f=>Kn(f,t)).filter(f=>!f.unknown),l=r.filter(f=>f.open).length;return`
  ${GE()}
  <section class="hero">
    <p class="kicker">${s.icon} ${vs(t)} · ${s.name}${i?" · 下雨中 ☔":""}</p>
    <h2>現在有 <b>${Wn(l)}</b> 家真實店家開著，<br/>你想去哪座島呷飽？</h2>
    <p class="lead">${Ne.length} 座島＝${O(Le.region.area)} ${Ne.length} 個生活圈，島的形狀照真實的區里畫。島上收錄 ${Wn(ji.length)} 個真實店家和好玩的地方，其中 ${Wn(r.length)} 個查得到營業時間。</p>
    ${l<r.length*.12?`<p class="quiet">🌙 這個時間只剩 ${l} 家還亮著燈。<button class="link-btn" data-act="dinner">看晚餐時段最熱鬧的樣子 →</button></p>`:""}
    <div class="cta-row">
      <button class="btn primary big" data-act="finder">🎯 幫我挑一家</button>
      <button class="btn big" data-act="dice">🎲 擲骰</button>
      <button class="btn big" data-act="poe">🙏 擲筊</button>
    </div>
  </section>
  ${((c=_s())==null?void 0:c.phase)==="before"?"":`<button class="arc-banner night" data-act="tonight">
    <span class="ab-ic">🌃</span>
    <span class="ab-b"><small>呷飽，然後呢？</small><b>今晚攻略：一晚走三家</b><em>幾個人、幾點出發，幫你排好吃飯、喝一杯、玩</em></span>
    <span class="ab-go">→</span>
  </button>`}
  ${YE()}
  <section>
    <h3>🏮 現在有開的真實店家 <small>每小時換一批</small></h3>
    <div class="cards">${a.length?a.map(f=>aa(f,t)).join(""):'<p class="empty">這個時間沒有查得到營業時間又開著的店，拉一下時間軸看看白天？</p>'}</div>
  </section>
  <section>
    <h3>🔥 此刻最熱 <span class="demo">示範</span> <small>用示範店的模擬人潮排的</small></h3>
    <div class="cards">${o.length?o.map(({shop:f})=>aa(f,t)).join(""):'<p class="empty">這個時間大家都睡了，拉一下時間軸看看白天？</p>'}</div>
  </section>
  <section>
    <h3>🧭 大家怎麼找到店 <span class="demo">示範</span> <small>點顏色，地圖上只看那一種</small></h3>
    ${Fh(Pg(),{active:n.flowChannel})}
    <button class="link-btn" data-act="flows">看完整足跡與熱門路線 →</button>
  </section>
  <section>
    <h3>📣 島民動態 <span class="demo">示範</span></h3>
    <ul class="feed" id="feed"></ul>
  </section>
  <button class="link-btn guild-link" data-act="guild">🏮 你是娛樂場域的老闆？看看客人會怎麼走到你家 →</button>
  ${Sr()}`}function Sr(){return`<p class="note">標「真實店家」的是實際存在的店，資料以店家公告為準；「島上的 100 家」是 OpenStreetMap 上的真實店家；標「合作店家」的是跟我們團隊合作過的店，推薦排名用同一套規則、不加分；標「示範」的店家、人潮、留言與數字是虛構的，地標是公開地點。正式版的「大家的足跡」會來自真實打卡。島的形狀資料來源：${Mv}。</p>`}const ZE={ig:"Instagram",fb:"Facebook",threads:"Threads",web:"官網"};function KE(n,t){var o,a;const e=O(Bh(n,mn[n.island])),i=n.osm?`<a href="https://www.openstreetmap.org/${{n:"node",w:"way",r:"relation"}[n.osm[0]]}/${n.osm.slice(1)}" target="_blank" rel="noopener">© OpenStreetMap 貢獻者 ↗</a>（${O(n.source.checked)} 抓取）`:`${O(((o=n.source)==null?void 0:o.note)||"店家公開資訊")}（${O(((a=n.source)==null?void 0:a.checked)||"")} 查核）`,s=Object.entries(n.links||{}).map(([r,l])=>`<a class="chip link" href="${O(l)}" target="_blank" rel="noopener">${O(ZE[r]||r)} ↗</a>`);return`<section>
    <h3>📍 店家資訊</h3>
    <div class="rows plain">
      <div class="row"><span class="rl">營業時間</span><span class="rv">${O(t)}</span></div>
      ${n.price?`<div class="row"><span class="rl">價位</span><span class="rv">${O(vc(n.price))}</span></div>`:""}
      <div class="row"><span class="rl">地址</span><span class="rv sel">${O(n.addr||"沒有登記地址")} <a href="${e}" target="_blank" rel="noopener">地圖 ↗</a></span></div>
      ${n.phone?`<div class="row"><span class="rl">電話</span><span class="rv sel">${O(n.phone)}</span></div>`:""}
    </div>
    ${s.length?`<div class="chips">${s.join("")}</div>`:""}
    <p class="hint">資料來源：${i}。營業時間可能會變，出發前請以店家公告為準。</p>
  </section>`}function T0(n){const t=vr[n.shop];if(!t)return"";const e=n.party>1?`${n.party} 個人`:"一個人";return`<li class="fi">
    <span class="fav" style="background:${xs(n.via)}">${O(n.who.slice(-2,-1)||n.who[0])}</span>
    <span class="ft"><b>${O(n.who)}</b>${e}從<b>${O(ce(n.from))}</b>去
      <a data-go="shop:${t.id}">${O(t.name)}</a>
      <span class="via" style="--c:${xs(n.via)}">${O(sa(n.via))}</span>
      <em>「${O(n.line)}」</em></span>
  </li>`}function JE(n,t){var u,h;const e=mn[n];if(!e)return Wh(t);const{mow:i}=t,s=Vi[n]||[],o=sg(n,i,t.rain),a=Ew(n),r=bv(n),l=e.landmarks.map(d=>Fs[d]&&Y0(e,d,Fs[d].name)).filter(Boolean),c=Aw(n).slice(0,6),f=ir().checkins.filter(d=>d.island===n).length;return`
  <header class="ihead">
    <span class="tokbig">${Tg(n)}</span>
    <span class="ih">
      <h2>${O(e.name)}${f?' <span class="stamp-chip">已集章</span>':""}</h2>
      <p>${O(((u=fs[e.city])==null?void 0:u.label)||Le.region.area)} · ${O(e.tagline)}</p>
    </span>
  </header>
  <p class="vibe">${O(e.vibe)}</p>
  <div class="facts">
    <div class="fact"><span>現在</span><b>${qE(o)}</b><span class="heatbar"><i style="width:${Math.round(o*100)}%"></i></span></div>
    <div class="fact"><span>${Le.region.rail}</span>${a.length?a.map(d=>`<em class="mrt" style="--c:${d.color}">${O(d.name)}</em>`).join(""):"<b>騎車、公車比較快</b>"}</div>
  </div>
  <p class="tip"><b>在地人才知道</b>${O(e.localTip)}</p>
  ${rd[n]?Lg(rd[n]):Ff.includes(n)?`<p class="arc-soon">📖 ${Zo.name}：${O(e.name)}篇連載準備中</p>`:""}
  <section>
    <h3>🏪 街上的店 <small>點店名，鏡頭飛過去</small></h3>
    <div class="cards">${s.map(d=>aa(d,i)).join("")}</div>
  </section>
  ${(h=Uu[n])!=null&&h.length?`<section>
    <h3>🤝 合作店家 <small>真實店家，另外列出，不影響推薦排名</small></h3>
    <div class="cards">${Uu[n].map(d=>aa(d,i,{tags:!1})).join("")}</div>
  </section>`:""}
  ${zE(n,t)}
  <section>
    <h3>🏝 客人從哪些島來 <span class="demo">示範</span> <small>${Le.region.rail}直達的島來得多</small></h3>
    ${Ou(c.map(d=>({label:O(ce(d.island))+(d.island===n?"<small>（在地）</small>":""),p:d.p,go:d.island===n?null:`island:${d.island}`})))}
  </section>
  <section>
    <h3>📱 怎麼找到這座島的店 <span class="demo">示範</span></h3>
    ${Fh(Cw(n),{active:t.flowChannel})}
  </section>
  ${l.length?`<section><h3>🏛 島上地標</h3><div class="chips">${l.map(d=>`<span class="chip">${O(d)}</span>`).join("")}</div></section>`:""}
  <section>
    <h3>↔ 隔壁島</h3>
    <div class="chips">${r.map(d=>`<button class="chip link" data-go="island:${d.id}">${O(d.name)}</button>`).join("")}${n===V0.id?'<button class="chip link event" data-go="event:event">🌈 彩虹橋到活動島</button>':""}</div>
  </section>
  ${Sr()}`}const QE={rain:["hotpot","noodle","cafe","meal"],late:null,morning:["breakfast","cafe","snack","noodle"],afternoon:["dessert","cafe","drink"],evening:["hotpot","meal","noodle","snack"]};function t3(n){const{mow:t,minutes:e,rain:i}=n,s=pg(e,i),o=Il.themes[s],a=gg(t,`event-${s}`,{n:6,cats:QE[s]}),r=[["早餐島","04:00–11:00"],["午後島","11:00–17:00"],["下班島","17:00–22:00"],["宵夜島","22:00–04:00"],["雨天島","只要下雨"]];return`
  <header class="ihead event">
    <span class="tokbig">${Tg("event")}</span>
    <span class="ih"><h2>活動島・${O(o.name)}</h2><p>${O(o.tagline)}</p></span>
  </header>
  <p class="vibe">${O(o.desc)}</p>
  <p class="tip"><b>怎麼玩</b>活動島會跟著時間換主題，擲骰擲到 7 就會來這裡。摩天輪、餐車、舞台都在，下面是現在有開、又合這個時段的真實店家。</p>
  <section>
    <h3>✨ ${O(o.name)}推薦 <small>現在有開的真實店家，每小時換一批</small></h3>
    <div class="cards">${a.length?a.map(l=>aa(l,t)).join(""):'<p class="empty">這個時段沒有符合主題又開著的店，換個時間看看。</p>'}</div>
  </section>
  <section>
    <h3>🗓 一天的主題</h3>
    <div class="rows plain">${r.map(([l,c])=>`<div class="row"><span class="rl">${l===o.name?`<b>${l}</b> ← 現在`:l}</span><span class="rv">${c}</span></div>`).join("")}</div>
  </section>
  ${Sr()}`}function e3(n,t){var _,x,P,T,A;const e=we(n);if(!e)return Wh(t);const i=e.real&&!e.visits,{mow:s,baseDay:o,slider:a}=t,r=Kn(e,s),l=Math.floor(s/ze)%7,c=i?null:q0(e,l),f=i?[]:xa(e),u=i?[]:pc(e).slice(0,5),h=e.place?xE(e):[],d=Object.keys(Of).reduce((C,E)=>{var S;return C+(((S=e.fits)==null?void 0:S[E])||0)},0)||1,g=Object.entries(Of).map(([C,E])=>{var S,L;return{k:C,label:E,p:(((S=e.fits)==null?void 0:S[C])||0)/d,votes:((L=e.fits)==null?void 0:L[C])||0}}).sort((C,E)=>E.p-C.p),v=Object.entries(yv).filter(([C])=>{var E;return(E=e.flags)==null?void 0:E[C]}),m=_g(e.id).length,p=e.place?e.week?kh(e.week):"沒有登記，出發前先確認":e.hours?e.hours.map(([C,E])=>`${C}–${E}`).join("、"):"營業時間請洽店家",b=e.hours?(_=e.off)!=null&&_.length?`・${e.off.map(C=>Ya[C]).join("、")}公休`:"・全年無休":"";return`
  <header class="shead">
    <span class="sic big" style="background:${_c[e.cat]||"#eee"}">${hi(e)}</span>
    <span class="ih">
      <h2>${O(e.name)}${Gh(e)}</h2>
      <p><button class="inline-link" data-go="island:${e.island}">${O(ce(e.island))}</button> · ${[e.place?"":zu(e.cat),e.sub,e.real&&!e.price?"":vc(e.price)].filter(Boolean).map(O).join(" · ")}</p>
    </span>
  </header>
  ${e.real?"":`<div class="demo-note">
    <p><b>這是虛構的示範店</b>，用來展示打卡、人潮、揪團怎麼玩。店名、菜單、價格和留言都是編的，現實中找不到。</p>
    <button class="btn" data-act="to-places:${e.island}">看${O(ce(e.island))}真的店 →</button>
  </div>`}
  <div class="status-row">
    ${Mg(r)}
    ${r.open&&!e.real?`<span class="crowd big">${bg(r.crowd)}<em>現在${Zu(r.crowd)}</em></span>`:""}
    ${ad[e.queue]?`<span class="pill ghost">${O(ad[e.queue])}</span>`:""}
    ${(x=e.flags)!=null&&x.reserve&&e.real?'<span class="pill ghost">要先預約</span>':""}
  </div>
  <div class="cta-row">
    <button class="btn primary" data-act="checkin">📍 ${m?`再打卡・已 ${m} 次`:"我在這，打卡"}</button>
    <button class="btn" data-act="poe-shop">🙏 問神明</button>
    <button class="btn" data-act="crew">🍻 揪團</button>
    <button class="btn icon" data-act="share" title="分享卡">🔗</button>
  </div>
  ${e.real?KE(e,p+b):`<section>
    <h3>⏰ ${Ya[l]}的人潮 <small>${p}${b}</small></h3>
    ${kE(e,o,a)}
    <p class="hint">${c?`想避開人潮：<b>${ui(c.hour*60)}</b> 前後人最少。`:"這天沒有營業。"}${e.queue==="long"?"尖峰時段通常要排隊。":""}</p>
  </section>`}
  ${e.signature?`<section>
    <h3>⭐ 招牌</h3>
    <div class="signature"><span>${O(e.signature.name)}</span><b>$${e.signature.price}</b></div>
    <ul class="menu">${(e.menu||[]).map(C=>`<li><span>${O(C.name)}</span><i></i><b>$${C.price}</b></li>`).join("")}</ul>
  </section>`:""}
  ${h.length?`<section>
    <h3>🚶 附近還有 <small>直線距離</small></h3>
    <ul class="near">${h.map(({p:C,m:E})=>`<li><button data-go="shop:${C.id}"><span>${hi(C)}</span><b>${O(C.name)}</b><small>${O(C.sub)}・${ku(E)}</small></button></li>`).join("")}</ul>
  </section>`:""}
  ${i?`<section>
    <h3>🌱 還沒有的資料</h3>
    <p class="empty">人潮、評價、價位和「適合誰」還沒有真實資料，所以先不寫。你的打卡現在只記在自己的護照裡，正式版開始累積島民打卡後，才會出現在這裡。</p>
  </section>`:`<section>
    <h3>👥 適合誰 <small>${Wn(d)} 位島民投票</small></h3>
    ${Ou(g.map(C=>({label:O(C.label),p:C.p,value:`${oa(C.p)}`})),{max:g[0].p})}
  </section>
  <section>
    <h3>🧭 大家怎麼找到這家</h3>
    ${Fh(f,{active:t.flowChannel})}
    <div class="stats">
      <div><b>${Wn(e.visits)}</b><span>本月打卡</span></div>
      <div><b>${oa(e.revisit)}</b><span>回訪率</span></div>
      <div><b>${O(ce(u[0].island))}</b><span>最多人從這來</span></div>
    </div>
  </section>
  <section>
    <h3>🏝 客人從哪裡來</h3>
    ${Ou(u.map(C=>({label:O(ce(C.island))+(C.island===e.island?"<small>（在地）</small>":""),p:C.w,go:`island:${C.island}`})))}
  </section>`}
  ${e.owner?`<section><h3>${e.real?"🏷 店家自我介紹":"🧑‍🍳 老闆說"}</h3><blockquote class="owner">${O(e.owner)}</blockquote></section>`:""}
  ${(P=e.tips)!=null&&P.length?`<section><h3>${e.real?"📌 去之前要知道":"💡 內行吃法"}</h3><ul class="tips">${e.tips.map(C=>`<li>${O(C)}</li>`).join("")}</ul></section>`:""}
  ${e.real&&!((T=e.voices)!=null&&T.length)?"":`<section>
    <h3>💬 島民怎麼說${e.real?"":' <span class="demo">示範</span>'}</h3>
    ${(A=e.voices)!=null&&A.length?`<div class="voices">${e.voices.map(i3).join("")}</div>`:'<p class="empty">還沒有島民留言。</p>'}
  </section>`}
  ${v.length?`<section><h3>✅ 店家條件</h3><div class="chips">${v.map(([,C])=>`<span class="chip ok">${O(C)}</span>`).join("")}</div></section>`:""}
  ${Sr()}`}const n3={晴:"☀️",陰:"☁️",雨:"🌧"};function i3(n){return`<div class="voice">
    <span class="vav" style="background:${xs(n.via)}">${O(n.who[0])}</span>
    <div class="vb">
      <p class="vm"><b>${O(n.who)}</b><span>${O(ce(n.home))}來・${O(n.when)}・${n.party>1?`${n.party} 人`:"一個人"}・${n3[n.weather]||""}</span></p>
      <p class="vt">${O(n.text)}</p>
      <span class="via" style="--c:${xs(n.via)}">${O(sa(n.via))}</span>
    </div>
  </div>`}function s3(n){var l;const{mow:t,rain:e}=n,i=Pl(t,{mode:n.flowMode,rain:e,limit:60}),s=new Map;for(const c of i){const f=`${c.from}>${c.shop}`;s.set(f,(s.get(f)||0)+c.w)}const o=[...s.entries()].sort((c,f)=>f[1]-c[1]).slice(0,8),a=((l=o[0])==null?void 0:l[1])||1,r=ir().checkins.length;return`
  <header class="ihead plain"><span class="ih"><h2>🧭 大家的足跡 <span class="demo">示範</span></h2><p>${n.flowMode==="month"?"本月累積":`${vs(t)} 此刻`}</p></span></header>
  <p class="vibe">每一道光弧，是一群人從住的島出發去吃東西；光點的顏色，是他們<b>怎麼找到這家店</b>的。</p>
  <div class="seg" role="tablist">
    <button class="${n.flowMode==="now"?"on":""}" data-act="flowmode:now">此刻</button>
    <button class="${n.flowMode==="month"?"on":""}" data-act="flowmode:month">本月</button>
  </div>
  <section>
    <h3>🎨 光點顏色 <small>點一種，地圖上只亮那一種</small></h3>
    <div class="legend big">${Object.entries(Xs).map(([c,f])=>{var u;return`<button class="leg${n.flowChannel===c?" on":""}" data-ch="${c}"><b style="background:${f.color}"></b>${O(f.label)}<em>${oa(((u=Pg().find(h=>h.ch===c))==null?void 0:u.p)||0)}</em></button>`}).join("")}</div>
  </section>
  <section>
    <h3>🛣 ${n.flowMode==="month"?"本月":"此刻"}最多人走的路線</h3>
    ${o.length?`<ol class="routes">${o.map(([c,f],u)=>{const[h,d]=c.split(">"),g=vr[d],v=xa(g).reduce((m,p)=>p.p>m.p?p:m);return`<li data-go="shop:${d}">
          <span class="rt-n">${u+1}</span>
          <span class="rt-b">
            <span class="rt-t"><small>${O(ce(h))} →</small> ${hi(g)} <b>${O(g.name)}</b></span>
            <span class="rb"><i style="width:${Math.max(6,f/a*100).toFixed(1)}%"></i></span>
          </span>
          <span class="via" style="--c:${xs(v.ch)}">${O(sa(v.ch))}</span>
        </li>`}).join("")}</ol>`:'<p class="empty">這個時間路上沒什麼人。</p>'}
  </section>
  <section>
    <h3>👣 我的足跡</h3>
    <p class="hint">${r>=2?`你打卡過 ${r} 次，地圖上的<b style="color:#ff5f8f">粉紅虛線</b>就是你的路線。`:"打卡兩次以上，地圖上就會畫出你自己的跳島路線。"}</p>
    <button class="btn" data-act="passport">📒 打開我的護照</button>
  </section>
  ${Sr()}`}const Kl=5,A0={eat:"🍜 吃喝",play:"🎳 玩樂"};let Vu=!1;function o3(){Vu=!Vu}let dn=0,Gu=[];function C0(){dn=0}function a3(){dn=dn+Kl<Gu.length?dn+Kl:0}const Xh=n=>n.list.slice(dn,dn+Kl);function r3(n,t){const e=TE(n,t.mow,t.rain);return Gu=e.list,dn>=Gu.length&&(dn=0),e}function l3(n,t,e){const i=Xh(e),s=Object.keys(fs).filter(f=>Ne.some(u=>u.city===f)).map(f=>{var u;return`<optgroup label="${((u=fs[f])==null?void 0:u.label)||f}">${Ne.filter(h=>h.city===f).map(h=>`<option value="${h.id}"${t.from===h.id?" selected":""}>${O(h.name)}</option>`).join("")}</optgroup>`}).join(""),o=n.mobile,a=!o||Vu,r=(t.kind==="play"?Oh:dg).filter(f=>ji.some(u=>xn(u)===f)),l=t.kind==="play"?"想玩什麼":"想吃什麼",c=[A0[t.kind],t.cats.length?t.cats.map(f=>qn[f]).join("、"):"類別都可以",`從${ce(t.from)}出發`,t.range==="any"?"":ql[t.range].label,t.sureOpen?"確定有開":""].filter(Boolean).join("・");return`
  <p class="hint lead-hint">推的都是真實店家。條件一改，排行馬上重排；每一家都寫出加分和要注意的地方。</p>
  <div class="cond${a?" open":""}">
  ${o?`<button class="cond-sum" data-act="cond"><b>${O(c)}</b><em>${a?"收起 ▴":"改條件 ▾"}</em></button>`:""}
  <div class="form">
    <div class="field">
      <label>想吃還是想玩？</label>
      <div class="chips pick">${Object.entries(A0).map(([f,u])=>`<button class="chip${t.kind===f?" on":""}" data-q="kind:${f}">${u}</button>`).join("")}</div>
    </div>
    <div class="field">
      <label>${l}？<small>可以多選</small></label>
      <div class="chips pick">
        <button class="chip${t.cats.length?"":" on"}" data-q="cat:all">都可以</button>
        ${r.map(f=>`<button class="chip${t.cats.includes(f)?" on":""}" data-q="cat:${f}">${_r[f]} ${O(qn[f])}</button>`).join("")}
      </div>
    </div>
    <div class="field">
      <label>願意跑多遠？</label>
      <div class="chips pick">${Object.entries(ql).map(([f,u])=>`<button class="chip${t.range===f?" on":""}" data-q="range:${f}">${O(u.label)}</button>`).join("")}</div>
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
    <h3>🏆 ${dn?`第 ${dn+1}–${dn+i.length} 名`:`最適合你的 ${i.length} 家`} <small>${n.rain?"已考慮下雨・":""}從${O(ce(t.from))}出發</small></h3>
    ${i.length?`<ol class="results">${i.map((f,u)=>`<li class="result">
            <span class="rank r${dn+u+1}">${dn+u+1}</span>
            ${aa(f.shop,n.mow,{score:f.score})}
            <ul class="why">${f.reasons.slice(0,5).map(h=>`<li class="${h.ok===!0?"ok":h.ok===!1?"bad":"meh"}"${h.color?` style="--c:${h.color}"`:""}>${O(h.text)}</li>`).join("")}</ul>
          </li>`).join("")}</ol>
        ${e.list.length>Kl?'<button class="btn wide" data-act="more-picks">🔄 換一批</button>':""}`:`<p class="empty">條件太嚴格了，一家都沒有 🥲 試試看把「${l}」或「願意跑多遠」改成都可以，或用時間軸換個時段。</p>`}
    <p class="hint">共 ${e.total.toLocaleString("zh-TW")} 個${t.kind==="play"?"玩樂地點":"吃喝店家"}，符合的有 ${e.list.length.toLocaleString("zh-TW")} 個${S0(e.dropped)?`；已排除：${S0(e.dropped)}`:""}。</p>
  </section>
  <details class="explain">
    <summary>契合度怎麼算的？</summary>
    <p>只看查得到的資料（括號是比重）：<b>現在有沒有開</b>（40，沒登記營業時間的排後面）、<b>離你多近</b>（38，同一座島最好，有直達車加分）、<b>時段合不合</b>（15，沒指定${l}時才看，晚餐時間先推正餐）、<b>資料齊不齊</b>（7，有地址、有官網或社群）；下雨時，戶外的地方往後排。同分的店每天換一次順序，按「換一批」可以一直往下看。</p>
    <p>價位、排隊、好不好吃都還沒有真實資料，所以不算進去。店家資料來自 OpenStreetMap 和店家公開資訊，出發前請以店家公告為準。</p>
    <p>沒有付費排名，也不會因為店家下廣告而往前。標「合作店家」的是跟我們團隊合作過的店，用同一套規則排，不加分。</p>
  </details>
  ${i.length?`<button class="btn primary wide" data-act="poe-top">🙏 讓神明在${dn?"這三家":"前三名"}裡選一家</button>`:""}`}function c3(n,t){return Xh(t).map((e,i)=>({from:n.from,to:e.shop.island,shop:e.shop.id,w:5-i*.6,rank:dn+i+1}))}const f3={1:[[50,50]],2:[[28,28],[72,72]],3:[[25,25],[50,50],[75,75]],4:[[28,28],[72,28],[28,72],[72,72]],5:[[25,25],[75,25],[50,50],[25,75],[75,75]],6:[[28,22],[72,22],[28,50],[72,50],[28,78],[72,78]]};function u3(n){const t=n===1||n===4,e=n===1?13:8.5;return`<svg viewBox="0 0 100 100"><rect x="2" y="2" width="96" height="96" rx="18" fill="#fffdf7"/>${f3[n].map(([i,s])=>`<circle cx="${i}" cy="${s}" r="${e}" fill="${t?"#d7263d":"#1d2433"}"/>`).join("")}</svg>`}const h3={1:[0,0],6:[0,180],3:[0,-90],4:[0,90],5:[-90,0],2:[90,0]};function R0(n){return`<div class="die" id="${n}"><div class="cube">${[["front",1],["back",6],["right",3],["left",4],["top",5],["bottom",2]].map(([e,i])=>`<div class="f ${e}">${u3(i)}</div>`).join("")}</div></div>`}const P0={2:1,3:2,4:3,5:4,6:5,7:6,8:5,9:4,10:3,11:2,12:1};function d3(n,t){const[e]=nr(t,{island:n,n:1});if(e)return e;const i=(yr[n]||[]).filter(s=>s.kind==="eat"&&Kn(s,t).unknown);return i[Math.floor(Math.random()*i.length)]||null}function p3(n){const t=n.openModal(`
    <div class="dice-modal">
      <h2>🎲 擲骰子，看今天去哪座島</h2>
      <p class="sub">兩顆骰子加起來是 7 就去活動島，其他點數就從 ${Ne.length} 座島裡抽一座給你。</p>
      <div class="dice-stage">${R0("d1")}${R0("d2")}</div>
      <div class="dice-result" aria-live="polite"></div>
      <div class="cta-row center"><button class="btn primary big" data-roll>擲！</button></div>
    </div>`,{cls:"wide"}),e=t.el,i=e.querySelector(".dice-result"),s=e.querySelector("[data-roll]");let o=!1;function a(){if(o)return;o=!0,s.disabled=!0,i.innerHTML='<p class="rolling">骰子滾滾滾……</p>';const r=1+Math.floor(Math.random()*6),l=1+Math.floor(Math.random()*6),c=r+l;for(const[f,u,h]of[["d1",r,0],["d2",l,1]]){const d=e.querySelector(`#${f} .cube`),[g,v]=h3[u],m=720+h*360,p=1080-h*360;d.style.transition="none",d.style.transform="rotateX(0deg) rotateY(0deg)",d.offsetWidth,d.style.transition=`transform ${1.1+h*.25}s cubic-bezier(.2,.75,.25,1)`,d.style.transform=`rotateX(${g+m}deg) rotateY(${v+p}deg)`,e.querySelector(`#${f}`).classList.remove("land"),e.offsetWidth,e.querySelector(`#${f}`).classList.add("land")}setTimeout(()=>{var v,m;o=!1,s.disabled=!1,s.textContent="再擲一次",s.classList.remove("primary");const f=c===7,u=f?null:Ne[Math.floor(Math.random()*Ne.length)];let h,d;f?([h]=nr(n.mow(),{n:1}),d="event",n.world.pulse(["event"])):(d=u.id,h=d3(d,n.mow()),n.world.pulse([d]));const g=P0[c]<=2;i.innerHTML=`
        <p class="sum"><span>${r}</span>＋<span>${l}</span>＝<b>${c}</b>${g?'<em class="rare">稀有！</em>':""}</p>
        <p class="sub">${f?`擲出 7 的機率是 ${(P0[7]/36*100).toFixed(1)}%　→ 活動島！`:`骰子幫你抽到 → ${O(u.name)}`}</p>
        ${h?`<div class="pick-card">
          <span class="pk-ic">${hi(h)}</span>
          <span class="pk-b"><b>${O(h.name)}</b><small>${O(xc(h))}</small></span>
        </div>
        ${Kn(h,n.mow()).unknown?'<p class="sub small">這家沒有登記營業時間，出發前先確認一下。</p>':""}
        <div class="cta-row center">
          <button class="btn primary" data-go-shop="${h.id}">就決定是你了 →</button>
          ${d!==h.island?'<button class="btn" data-go-island="event">去活動島看看</button>':""}
        </div>`:'<p class="sub">這個時間島上的店都休息了，再擲一次吧。</p>'}`,(v=i.querySelector("[data-go-shop]"))==null||v.addEventListener("click",()=>{n.onPick(h.id,"dice"),t.close(),n.go("shop",h.id)}),(m=i.querySelector("[data-go-island]"))==null||m.addEventListener("click",()=>{t.close(),n.go("event","event")})},1500)}s.addEventListener("click",a),setTimeout(a,250)}function ko(n){const t=n==="flat";return`<svg viewBox="0 0 120 66" class="jiao-svg ${n}">
    <defs>
      <linearGradient id="jr-${n}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${t?"#f08a6a":"#e0262c"}"/>
        <stop offset="1" stop-color="${t?"#cf4a32":"#7a0a0f"}"/>
      </linearGradient>
    </defs>
    <path d="M6 54 C16 4 104 4 114 54 C96 32 24 32 6 54 Z" fill="url(#jr-${n})" stroke="#5b0a0d" stroke-width="2" stroke-linejoin="round"/>
    ${t?'<path d="M18 44 C30 18 90 18 102 44" stroke="#ffd2b8" stroke-width="1.6" fill="none" opacity=".75"/><path d="M30 36 C44 24 76 24 90 36" stroke="#ffd2b8" stroke-width="1.2" fill="none" opacity=".45"/>':'<path d="M22 30 C38 12 82 12 98 30" stroke="#ffb3a8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>'}
  </svg>`}function Df(n,t){let e=0,i=0;const s=n.openModal(`
    <div class="poe-modal">
      <h2>🙏 擲筊問神明</h2>
      <p class="pray"></p>
      <div class="poe-stage"><div class="jiao j1"></div><div class="jiao j2"></div></div>
      <div class="poe-result" aria-live="polite"></div>
      <div class="cta-row center"><button class="btn primary big" data-throw>擲筊</button></div>
      <p class="sub small">一正一反是「聖筊」＝神明同意；兩個平面朝上是「笑筊」＝神明在笑，再問一次；兩個凸面朝上是「陰筊」＝不行喔。</p>
    </div>`,{cls:"wide"}),o=s.el,a=o.querySelector(".pray"),r=o.querySelector(".poe-result"),l=o.querySelector("[data-throw]"),c=o.querySelector(".j1"),f=o.querySelector(".j2");c.innerHTML=ko("flat"),f.innerHTML=ko("round");const u=g=>we(t[g]);function h(){const g=u(e);a.innerHTML=g?`弟子誠心請示：今天去 <b>${O(ce(g.island))}</b> ${g.kind==="play"?"的":"吃"} <b>${O(g.name)}</b>，好嗎？`:"弟子誠心請示：今天該吃什麼？"}h();let d=!1;l.addEventListener("click",()=>{if(d)return;d=!0,i++,l.disabled=!0,r.innerHTML="";const g=Math.random(),v=g<.5?"holy":g<.75?"laugh":"no",m=v==="holy"?Math.random()<.5?["flat","round"]:["round","flat"]:v==="laugh"?["flat","flat"]:["round","round"];for(const p of[c,f])p.classList.remove("toss"),p.offsetWidth,p.classList.add("toss");setTimeout(()=>{c.innerHTML=ko(m[0]),f.innerHTML=ko(m[1])},520),setTimeout(()=>{var b,_,x;d=!1,l.disabled=!1;const p=u(e);if(v==="holy")r.innerHTML=`<p class="verdict holy">聖筊！神明說好 🙏</p>
          ${p?`<div class="cta-row center"><button class="btn primary" data-go-shop>出發去 ${O(p.name)} →</button></div>`:""}`,l.textContent="再擲一次",l.classList.toggle("primary",!p),(b=r.querySelector("[data-go-shop]"))==null||b.addEventListener("click",()=>{n.onPick(p.id,null,{oracle:!0}),s.close(),n.go("shop",p.id)}),(_=n.confetti)==null||_.call(n);else if(v==="laugh")r.innerHTML='<p class="verdict laugh">笑筊…神明笑笑不說話，再問一次 😆</p>',l.textContent="再擲一次",l.classList.add("primary");else{const P=e+1<t.length;r.innerHTML=`<p class="verdict no">陰筊，神明覺得不太好 🙅</p>
          ${P?'<div class="cta-row center"><button class="btn" data-next>換下一家問問</button></div>':""}`,l.textContent="不死心再擲",l.classList.add("primary"),(x=r.querySelector("[data-next]"))==null||x.addEventListener("click",()=>{e++,h(),r.innerHTML="",l.textContent="擲筊",c.innerHTML=ko("flat"),f.innerHTML=ko("round")})}i>=6&&v!=="holy"&&r.insertAdjacentHTML("beforeend",'<p class="sub small">擲了這麼多次……神明可能想叫你自己決定 😂</p>')},1250)})}const te='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';function ws(n,t=""){return`${location.origin+location.pathname}#${n}${t?`-${t}`:""}`}function m3(n){return ws("shop",n)}function ra(n,t,e,i,s,o){n.beginPath(),n.moveTo(t+o,e),n.arcTo(t+i,e,t+i,e+s,o),n.arcTo(t+i,e+s,t,e+s,o),n.arcTo(t,e+s,t,e,o),n.arcTo(t,e,t+i,e,o),n.closePath()}function no(n,t,e,i){n.beginPath();for(let s=0;s<6;s++){const o=Math.PI/3*s+Math.PI/6;n[s?"lineTo":"moveTo"](t+i*Math.cos(o),e+i*Math.sin(o))}n.closePath()}const g3="，。、；：！？」』）〉》…,.!?)";function Dg(n,t,e){const i=[];let s="";for(const o of t)n.measureText(s+o).width>e&&s?g3.includes(o)&&s.length>1?(i.push(s.slice(0,-1)),s=s.slice(-1)+o):(i.push(s),s=o):s+=o;return s&&i.push(s),i}function Fe(n,t,e,i,s,o,a){let r=o;for(n.font=`900 ${r}px ${te}`;n.measureText(t).width>s&&r>a;)r-=2,n.font=`900 ${r}px ${te}`;n.fillText(t,e,i,s)}function v3(n,t){var e;return n.week?ig(n.week,t):n.hours?(e=n.off)!=null&&e.includes(t)?"休息":n.hours.map(([i,s])=>`${i}–${s}`).join("、"):"洽店家"}function x3(n,t){var d,g;const s=document.createElement("canvas");s.width=1080,s.height=1350;const o=s.getContext("2d"),a=o.createLinearGradient(0,0,0,1350);a.addColorStop(0,"#ffefd8"),a.addColorStop(1,"#ffd2b0"),o.fillStyle=a,o.fillRect(0,0,1080,1350),o.globalAlpha=.18,o.strokeStyle="#e8412c",o.lineWidth=3;for(let v=0;v<1470;v+=104)for(let m=v/104%2?60:0;m<1200;m+=120)no(o,m,v,56),o.stroke();o.globalAlpha=1,o.fillStyle="#e8412c",no(o,120,118,62),o.fill(),o.fillStyle="#fff",o.font=`900 64px ${te}`,o.textAlign="center",o.textBaseline="middle",o.fillText("呷",120,122),o.textAlign="left",o.fillStyle="#1d2433",o.font=`900 58px ${te}`,o.fillText(ri.name,205,100),o.font=`700 30px ${te}`,o.fillStyle="#7a4a3a",o.fillText(ri.slogan,207,152),ra(o,70,230,940,900,48),o.fillStyle="#fff",o.shadowColor="rgba(120,40,20,.18)",o.shadowBlur=40,o.shadowOffsetY=16,o.fill(),o.shadowColor="transparent",o.fillStyle=_c[n.cat]||"#ffe8d0",o.beginPath(),o.arc(1080/2,360,92,0,Math.PI*2),o.fill(),o.font=`110px ${te}`,o.textAlign="center",o.fillText(hi(n),1080/2,368),o.fillStyle="#1d2433";let r=92;for(o.font=`900 ${r}px ${te}`;o.measureText(n.name).width>840&&r>56;)r-=4,o.font=`900 ${r}px ${te}`;o.fillText(n.name,1080/2,540),o.font=`700 36px ${te}`,o.fillStyle="#6b7385",o.fillText(`${[`${ce(n.island)}島`,n.place?"":zu(n.cat),n.sub].filter(Boolean).join(" · ")}`,1080/2,614),ra(o,150,670,780,120,30),o.fillStyle="#fff4e0",o.fill(),o.fillStyle="#e8412c",o.font=`800 30px ${te}`,o.fillText(n.signature?"招牌":"地址",1080/2,708),o.fillStyle="#1d2433",Fe(o,n.signature?`${n.signature.name}　$${n.signature.price}`:n.addr||"用店名在地圖上搜尋",1080/2,760,740,n.signature?46:32,20);const l=Math.floor(t/ze)%7,c=n.real?null:q0(n,l),f=Object.entries(Of).sort((v,m)=>{var p,b;return(((p=n.fits)==null?void 0:p[m[0]])||0)-(((b=n.fits)==null?void 0:b[v[0]])||0)})[0];(n.real?[[v3(n,l),"今天營業時間"],(d=n.flags)!=null&&d.reserve?["要預約","訂位"]:[n.place?n.sub:zu(n.cat),"類別"],n.adult?["18+","年齡限制"]:[ce(n.island),"在哪座島"]]:[[c?ui(c.hour*60):"—","人最少的時段"],[`${Math.round(n.revisit*100)}%`,"回訪率"],[f[1],"最適合"]]).forEach(([v,m],p)=>{const b=220+p*320;o.fillStyle="#1d2433",Fe(o,v,b,880,256,54,26),o.fillStyle="#8a93a6",o.font=`700 28px ${te}`,o.fillText(m,b,932)});const h=(g=n.voices)==null?void 0:g[0];if(h){o.fillStyle="#4a5468",o.font=`600 32px ${te}`;const v=Dg(o,`「${h.text}」`,780).slice(0,2);v.forEach((m,p)=>o.fillText(m,1080/2,1010+p*46)),o.fillStyle="#8a93a6",o.font=`600 26px ${te}`,o.fillText(`— ${h.who}・${ce(h.home)}來`,1080/2,1010+v.length*46+12)}return o.fillStyle="#7a4a3a",o.font=`800 34px ${te}`,o.fillText(`${n.price?`${vc(n.price)} ／人　·　`:""}${ri.sub}`,1080/2,1210),o.font=`600 24px ${te}`,o.fillStyle="#a07a6a",o.fillText(n.real?"真實店家・資料以店家公告為準":"原型示範資料：店家與數字為虛構",1080/2,1268),s}function _3(n,t){const e=we(t);if(!e)return;const s=x3(e,n.mow()).toDataURL("image/png"),o=m3(e.id),a=`${e.name}（${ce(e.island)}）｜${e.signature?`${e.signature.name} $${e.signature.price}`:e.sub}｜呷飽島`;n.openModal(`
    <div class="share">
      <h2>🔗 分享這家店</h2>
      <img class="share-img" src="${s}" alt="${O(e.name)} 分享卡"/>
      <div class="cta-row center">
        ${`<a class="btn primary" href="${s}" download="呷飽島-${O(e.name)}.png">⬇ 下載分享卡</a>`}
        <button class="btn" data-copy>複製連結</button>
        <a class="btn" target="_blank" rel="noopener" href="https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(o)}&text=${encodeURIComponent(a)}">LINE 分享</a>
      </div>
      <p class="sub small">連結會直接打開這家店。</p>
    </div>`,{cls:"wide"}).el.querySelector("[data-copy]").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(`${a}
${o}`),n.toast("已複製連結")}catch{n.toast("瀏覽器不讓複製，請手動選取網址")}})}function y3(n,t){const e=xn(n);return ji.filter(i=>i.id!==n.id&&i.island===n.island&&jl(i)===jl(n)&&!i.adult).map(i=>{const s=Kn(i,t),o=gc(n,i);return{x:i,score:(s.open&&!s.closing?2:s.unknown?.6:0)+(xn(i)===e?1.2:0)+(o==null?0:Math.max(0,1.5-o/600))}}).sort((i,s)=>s.score-i.score).slice(0,6).map(i=>i.x)}function b3(n,t){const e=we(t);if(!e)return;const i=[...e.real?[e]:[],...y3(e,n.mow())].slice(0,6),s=new Set(i.slice(0,3).map(r=>r.id)),o=n.openModal(`
    <div class="crew">
      <h2>🍻 揪團投票</h2>
      <p class="sub">${e.real?"":"示範店現實中找不到，下面換成同一座島附近的真實店家。"}勾 2–4 家給朋友選。複製訊息貼到群組，朋友點連結就能投票。</p>
      <div class="crew-list">${i.map(r=>`<label class="crew-opt"><input type="checkbox" value="${r.id}"${s.has(r.id)?" checked":""}/>
            <span>${hi(r)}</span><b>${O(r.name)}</b><small>${O(xc(r))}・${O(Kn(r,n.mow()).label)}</small></label>`).join("")}</div>
      <div class="cta-row center"><button class="btn primary big" data-copy>複製揪團訊息</button></div>
      <p class="sub small">原型只示範發起與投一票；正式版會即時統計整團的票數。</p>
    </div>`),a=o.el;a.querySelectorAll("input").forEach(r=>r.addEventListener("change",()=>{r.checked?s.add(r.value):s.delete(r.value),s.size>4&&(r.checked=!1,s.delete(r.value),n.toast("最多 4 家，不然會吵不完 😂"))})),a.querySelector("[data-copy]").addEventListener("click",async()=>{if(s.size<2){n.toast("至少選 2 家才有得投");return}const r=i.filter(u=>s.has(u.id)).map(u=>u.id),l=["1️⃣","2️⃣","3️⃣","4️⃣"],c=ws("vote",r.join(".")),f=`🍻 揪團！今天吃哪家？
${r.map((u,h)=>`${l[h]} ${we(u).name}（${[ce(we(u).island),we(u).sub].filter(Boolean).join("・")}）`).join(`
`)}
👉 投票：${c}`;try{await navigator.clipboard.writeText(f),n.toast("揪團訊息已複製，貼到群組吧！"),o.close()}catch{a.querySelector(".crew-list").insertAdjacentHTML("afterend",`<textarea class="copybox" readonly>${O(f)}</textarea>`)}})}function M3(n,t){const e=t.map(s=>we(s)).filter(Boolean);if(e.length<2)return;const i=n.openModal(`
    <div class="crew">
      <h2>🗳 朋友揪你吃飯！</h2>
      <p class="sub">選一家你最想去的：</p>
      <div class="vote-list">${e.map(s=>`<button class="vote-opt" data-v="${s.id}"><span>${hi(s)}</span><b>${O(s.name)}</b><small>${O(xc(s))}</small></button>`).join("")}</div>
      <p class="sub small">原型只記你自己的這一票；正式版會即時統計整團。</p>
    </div>`);i.el.querySelectorAll("[data-v]").forEach(s=>s.addEventListener("click",()=>{n.onPick(s.dataset.v,"vote"),n.toast(`你投了「${we(s.dataset.v).name}」！`),i.close(),n.go("shop",s.dataset.v)}))}function S3(n){return ws("arc",n)}function Ig(n,t){return n?n.when==="rain"?!!t.rain:n.when==="late"?t.minutes>=1320||t.minutes<120:!1:!1}function Ug(n,t){var e;return Y0(mn[n],t,((e=Fs[t])==null?void 0:e.name)||"")}function kg(n,t){return we(`${n}-${t}`)}function Ng(n,t){var e;return t.place?((e=kg(n.island,t.place))==null?void 0:e.name)||"":t.pick?`自選${qn[t.pick]||"一家"}`:Ug(n.island,t.lm)}function zg(n){const t=eo(n);return n.eps.map((e,i)=>t.eps[i]?"done":i===t.next?"now":"lock")}function w3(n,t){const e=Pn[n];if(!e)return null;const i=zg(e),s=e.eps.map((o,a)=>({key:String(a),at:o.at,state:i[a],label:i[a]==="done"?"✓":String(a+1)}));return Ig(e.secret,t)&&s.push({key:"secret",at:e.secret.at,state:"secret",label:"★"}),s}function E3(n){return Math.floor((n%10080+10080)%10080/1440)}function Og(n,t,e){var l;if(t.at.place){const c=kg(n.island,t.at.place);if(!c)return"";const f=mn[n.island],u=c.week?Uh(c.week,e.mow)?'<span class="pill on">營業中</span>':'<span class="pill off">休息中</span>':"";return`<button class="ep-where link" data-go="shop:${c.id}"><span>${Fu(c.cat)}</span><b>${O(c.name)}</b><small>${O(qn[c.cat]||"")}</small></button>${u}
      <p class="ep-info">${c.addr?`${O(c.addr)}<br>`:""}${O(c.week?kh(c.week):"營業時間請洽店家")}</p>
      <p class="pl-l"><a href="${O(Bh(c,f))}" target="_blank" rel="noopener">地圖 ↗</a>${c.links.web?`<a href="${O(c.links.web)}" target="_blank" rel="noopener">官網 ↗</a>`:""}</p>`}if(t.at.pick)return`<button class="ep-where link" data-act="arc-pick:${O(t.at.pick)}"><span>${Fu(t.at.pick)}</span><b>島上的 100 家挑一家${O(qn[t.at.pick]||"")}</b></button>`;const[i,s]=t.win||[0,1440],o=(l=t.off)==null?void 0:l.days.includes(E3(e.mow)),a=!o&&e.minutes>=i&&e.minutes<s,r=o?`今天不適合・${t.off.label}`:a?"現在適合去":`建議 ${ui(i)}–${ui(s)}`;return`<span class="ep-where"><span>🏛</span><b>${O(Ug(n.island,t.at.lm))}</b></span><span class="pill ${a?"on":"off"}">${O(r)}</span>${t.off&&!o?`<span class="pill off">${O(t.off.label)}</span>`:""}`}function T3(n,t,e,i,s){const o=i==="lock";return`
  <article class="ep ${i}" id="ep-${e}">
    <span class="ep-n">${i==="done"?"✓":e+1}</span>
    <div class="ep-b">
      <h4><small>第 ${e+1} 話</small>${o?"？？？":O(t.title)}</h4>
      ${o?'<p class="ep-lock">完成上一話才看得到</p>':`<div class="ep-at">${Og(n,t,s)}</div>
      <p class="ep-story">${O(t.story)}</p>
      <p class="ep-task"><b>任務</b>${O(t.task)}</p>
      ${i==="now"?`<button class="btn primary" data-act="arc-ep:${e}">📍 我到了，完成這一話</button>`:""}`}
    </div>
  </article>`}function A3(n,t){const e=n.secret;if(!e)return"";const i=eo(n);return!Ig(e,t)&&!i.secret?`<article class="ep secret lock"><span class="ep-n">★</span><div class="ep-b"><h4><small>隱藏話</small>？？？</h4><p class="ep-lock">${O(e.hint)}。可以拉時間軸、切換天氣試試看。</p></div></article>`:`
  <article class="ep secret${i.secret?" done":" now"}" id="ep-secret">
    <span class="ep-n">${i.secret?"✓":"★"}</span>
    <div class="ep-b">
      <h4><small>隱藏話・${O(e.hint)}</small>${O(e.title)}</h4>
      <div class="ep-at">${Og(n,e,t)}</div>
      <p class="ep-story">${O(e.story)}</p>
      <p class="ep-task"><b>任務</b>${O(e.task)}</p>
      ${i.secret?"":'<button class="btn primary" data-act="arc-ep:secret">📍 我到了，完成隱藏話</button>'}
    </div>
  </article>`}function Fg(n,t){return Ff.length?`${n}：${Ff.map(e=>{var i;return O(((i=mn[e])==null?void 0:i.name)||"")}).join("、")}……`:O(t)}function C3(n){const t=n.next.map(({arc:e,line:i})=>{const s=Pn[e],o=Sv[i];return`<button class="route-row" data-go="arc:${s.id}"><em class="mrt" style="--c:${o.color}">${O(o.name)}</em><b>第 ${s.no} 篇・${O(ce(s.island))}篇</b><span>${O(s.title)} →</span></button>`});return t.length||t.push(`<p class="empty">${Fg("下一篇連載準備中","這一篇是這條航線的終點站。")}</p>`),t.join("")}function R3(n,t){const e=Pn[n];if(!e)return"";const i=eo(e),s=zg(e);return`
  <header class="ihead arc-head">
    <span class="arc-no"><small>第</small>${e.no}<small>篇</small></span>
    <span class="ih">
      <h2>${O(e.title)}${i.done?' <span class="stamp-chip">完</span>':""}</h2>
      <p>${O(ce(e.island))}篇 · ${e.eps.length} 話 · 進度 ${i.n}/${i.total}</p>
    </span>
  </header>
  <div class="arc-bar"><i style="width:${i.n/i.total*100}%"></i></div>
  <div class="host"><span class="host-ic">${e.host.icon}</span><p><b>${O(e.host.name)}</b><small>${O(e.host.who)}</small><span>${O(e.intro)}</span></p></div>
  <section class="eps">${e.eps.map((o,a)=>T3(e,o,a,s[a],t)).join("")}${A3(e,t)}</section>
  ${i.done?`<section class="arc-end"><p class="host-say">${e.host.icon} ${O(e.outro)}</p>
        <div class="cta-row"><button class="btn" data-act="arc-card">🖼 看完成卡</button><button class="btn" data-go="island:${e.island}">🏝 回到島上</button></div></section>`:""}
  <section>
    <h3>⛴ 下一站</h3>
    ${C3(e)}
  </section>
  ${i.n||i.secret?'<button class="link-btn danger" data-act="arc-reset">重新走一次這一篇</button>':""}
  <p class="note">劇情人物是虛構的；劇情裡的店是「島上的 100 家」裡的真實店家，資料來自 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap 貢獻者</a>，營業時間、地址請以店家公告為準，出發前先確認。地標是公開地點。每一篇都能直接走；「我到了」是自己按的，進度只存在這台裝置的瀏覽器裡（原型）。</p>`}function P3(){const n=Vo.map(t=>{const e=eo(t),i=e.done?'<i class="rt done">完</i>':`<i class="rt">${e.n}/${e.total}</i>`;return`<button class="route-row" data-go="arc:${t.id}"><span class="rr-no">${t.no}</span><b>${O(ce(t.island))}篇・${O(t.title)}</b>${i}</button>`});return n.push(`<p class="empty">${Fg("連載準備中",`${Vo.length} 座島、${Vo.length} 篇都上線了。`)}</p>`),n.join("")}function L3(n,t,e){const i=Pn[t];if(!i)return;const s=e==="secret"?i.secret:i.eps[Number(e)];if(!s)return;(a=>{const{arcDone:r}=LE(i,e==="secret"?"secret":Number(e));setTimeout(()=>{n.toast(e==="secret"?`★ 隱藏話「${s.title}」完成`:`📖 第 ${Number(e)+1} 話「${s.title}」完成`),r&&setTimeout(()=>$g(n,i),2400)},a)})(0)}function D3(n,t){const e=Pn[t];if(!e)return;const i=n.openModal(`
    <div class="checkin">
      <h2>重新走一次「${O(e.title)}」？</h2>
      <p class="sub">這一篇的進度會清掉，店家打卡紀錄和島章會留著。</p>
      <div class="cta-row center"><button class="btn" data-no>先不要</button><button class="btn primary" data-yes>重新開始</button></div>
    </div>`);i.el.querySelector("[data-no]").addEventListener("click",i.close),i.el.querySelector("[data-yes]").addEventListener("click",()=>{DE(e),i.close(),n.toast("進度清掉了，從第 1 話開始")})}function $g(n,t,{celebrate:e=!0}={}){var l;const i=I3(t).toDataURL("image/png"),s=S3(t.id),o=t.next.map(c=>Pn[c.arc]).filter(Boolean),a=`我在呷飽島走完「${ce(t.island)}篇：${t.title}」🏝 ${t.eps.map(c=>Ng(t,c.at)).join("→")}`,r=n.openModal(`
    <div class="share">
      <h2>${e?"🎉 ":""}${O(ce(t.island))}篇完成！</h2>
      <img class="share-img" src="${i}" alt="${O(t.title)} 完成卡"/>
      ${o.length?`<p class="sub">順路的下一篇：${o.map(c=>`<b>${O(ce(c.island))}篇「${O(c.title)}」</b>`).join("、")}</p>`:'<p class="sub">下一篇連載準備中，敬請期待。</p>'}
      <div class="cta-row center">
        ${`<a class="btn" href="${i}" download="呷飽島-${O(t.title)}.png">⬇ 下載完成卡</a>`}
        <a class="btn" target="_blank" rel="noopener" href="https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(s)}&text=${encodeURIComponent(a)}">LINE 分享</a>
        ${o.length?`<button class="btn primary" data-next="${o[0].id}">前往下一篇 →</button>`:""}
      </div>
      <p class="sub small">分享的連結會直接打開這一篇。</p>
    </div>`,{cls:"wide"});(l=r.el.querySelector("[data-next]"))==null||l.addEventListener("click",()=>{r.close(),n.go("arc",r.el.querySelector("[data-next]").dataset.next)}),e&&n.confetti()}function I3(n){const i=document.createElement("canvas");i.width=1080,i.height=1350;const s=i.getContext("2d"),o=s.createLinearGradient(0,0,0,1350);o.addColorStop(0,"#14213d"),o.addColorStop(1,"#2a3f6e"),s.fillStyle=o,s.fillRect(0,0,1080,1350),s.globalAlpha=.12,s.strokeStyle="#ffd23f",s.lineWidth=3;for(let h=0;h<1470;h+=104)for(let d=h/104%2?60:0;d<1200;d+=120)no(s,d,h,56),s.stroke();s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#e8412c",no(s,120,118,62),s.fill(),s.fillStyle="#fff",s.font=`900 64px ${te}`,s.fillText("呷",120,122),s.textAlign="left",s.font=`900 58px ${te}`,s.fillText(ri.name,205,100),s.font=`700 30px ${te}`,s.fillStyle="#ffd23f",s.fillText(`${Zo.name}・第 ${n.no} 篇`,207,152),ra(s,70,230,940,920,48),s.fillStyle="#fffaf0",s.fill(),s.textAlign="center",s.fillStyle="#8a93a6",s.font=`800 34px ${te}`,s.fillText(`${ce(n.island)}篇`,1080/2,320),s.fillStyle="#1d2433";let a=96;for(s.font=`900 ${a}px ${te}`;s.measureText(n.title).width>620&&a>60;)a-=4,s.font=`900 ${a}px ${te}`;s.fillText(n.title,1080/2,410),s.save(),s.translate(930,290),s.rotate(-.22),s.strokeStyle="#e8412c",s.lineWidth=7,s.beginPath(),s.arc(0,0,60,0,Math.PI*2),s.stroke(),s.fillStyle="#e8412c",s.font=`900 60px ${te}`,s.fillText("完",0,4),s.restore();const r=520,l=112;s.setLineDash([12,10]),s.strokeStyle="#f0b48a",s.lineWidth=6,s.beginPath(),s.moveTo(220,r),s.lineTo(220,r+l*(n.eps.length-1)),s.stroke(),s.setLineDash([]),n.eps.forEach((h,d)=>{const g=r+d*l;s.fillStyle="#e8412c",s.beginPath(),s.arc(220,g,34,0,Math.PI*2),s.fill(),s.fillStyle="#fff",s.textAlign="center",s.font=`900 36px ${te}`,s.fillText(String(d+1),220,g+2),s.textAlign="left",s.fillStyle="#1d2433",s.font=`900 40px ${te}`,s.fillText(Ng(n,h.at),290,g-18),s.fillStyle="#8a93a6",s.font=`700 28px ${te}`,s.fillText(h.title,290,g+26)}),s.textAlign="center",s.fillStyle="#4a5468",s.font=`600 32px ${te}`;const c=Dg(s,n.outro,780).slice(0,3),f=r+l*n.eps.length+10;c.forEach((h,d)=>s.fillText(h,1080/2,f+d*46)),s.fillStyle="#8a93a6",s.font=`600 26px ${te}`,s.fillText(`— ${n.host.name}`,1080/2,f+c.length*46+10),s.fillStyle="#ffd23f",s.font=`800 34px ${te}`;const u=n.next.map(h=>Pn[h.arc]).filter(Boolean)[0];return s.fillText(u?`下一站：${ce(u.island)}篇「${u.title}」`:`${Zo.name}　·　${ri.sub}`,1080/2,1220),s.font=`600 24px ${te}`,s.fillStyle="#aab4c8",s.fillText("劇情人物為虛構・店家資料來自 OpenStreetMap",1080/2,1278),i}function L0(n,t,e={}){const i=we(t);if(!i)return;let s=n.presetVia(t)||"passby",o=2;const a=new Set(Nu().filter(c=>c.got).map(c=>c.id)),r=n.openModal(`
    <div class="checkin">
      <p class="ck-shop"><span>${hi(i)}</span><b>${O(i.name)}</b><small>${O(ce(i.island))} · ${vs(n.mow())}${n.rain()?" · ☔":""}</small></p>
      <h2>你是怎麼知道這家的？</h2>
      <p class="sub">這一題會變成地圖上的足跡顏色，幫下一個人知道「好店都是怎麼被找到的」。</p>
      <div class="chips pick ch-pick">${Object.entries(Xs).map(([c,f])=>`<button class="chip${s===c?" on":""}" data-via="${c}" style="--c:${f.color}"><b></b>${O(f.label)}</button>`).join("")}</div>
      <div class="party">
        <span>幾個人一起？</span>
        <button class="step" data-p="-1" aria-label="少一個">−</button>
        <b class="pn">${o}</b>
        <button class="step" data-p="1" aria-label="多一個">＋</button>
      </div>
      <div class="cta-row center"><button class="btn primary big" data-ok>蓋章！</button></div>
    </div>`),l=r.el;l.querySelectorAll("[data-via]").forEach(c=>c.addEventListener("click",()=>{s=c.dataset.via,l.querySelectorAll("[data-via]").forEach(f=>f.classList.toggle("on",f===c))})),l.querySelectorAll("[data-p]").forEach(c=>c.addEventListener("click",()=>{o=Math.max(1,Math.min(12,o+Number(c.dataset.p))),l.querySelector(".pn").textContent=o})),l.querySelector("[data-ok]").addEventListener("click",()=>{var u;const c=!sr().has(i.island);AE({shop:i.id,via:s,party:o,mow:n.mow(),rain:n.rain(),oracle:n.oracleFor(i.id)}),r.close(),n.stampFx(i,c),(u=e.onDone)==null||u.call(e),Nu().filter(h=>h.got&&!a.has(h.id)).forEach((h,d)=>setTimeout(()=>n.toast(`${h.icon} 解鎖徽章「${h.name}」`,"badge"),1400+d*1600))})}function U3(n){const t=ir(),e=sr(),i=Nu(),s=[...t.checkins].reverse().slice(0,30);return`
  <header class="ihead plain"><span class="ih"><h2>📒 我的呷飽護照</h2><p>集章 ${e.size}/${Ne.length} · 打卡 ${t.checkins.length} 次</p></span></header>
  <div class="stamp-map">${FE(e)}</div>
  <section>
    <h3>📖 ${Zo.name} <small>${Zo.sub}</small></h3>
    ${P3()}
  </section>
  <section>
    <h3>🏅 徽章 <small>${i.filter(o=>o.got).length}/${i.length}</small></h3>
    <div class="badges">${i.map(o=>`<div class="badge${o.got?" got":""}" title="${O(o.desc)}">
          <span class="bi">${o.icon}</span><b>${O(o.name)}</b><small>${O(o.desc)}</small>
          <span class="bp"><i style="width:${o.n/o.need*100}%"></i></span>
        </div>`).join("")}</div>
  </section>
  <section>
    <h3>🕘 打卡紀錄</h3>
    ${s.length?`<ul class="log">${s.map(o=>{const a=we(o.shop)||(o.name?{name:o.name,island:o.island}:null);return a?`<li${a.id?` data-go="shop:${a.id}"`:""}>
              <span class="lg-ic">${hi(a)}</span>
              <span class="lg-b"><b>${O(a.name)}</b><small>${O(ce(a.island))} · ${vs(o.mow)}${o.rain?" · ☔":""} · ${o.party>1?`${o.party} 人`:"一個人"}${o.oracle?" · 🙏 聖筊":""}</small></span>
              <span class="via" style="--c:${xs(o.via)}">${O(sa(o.via))}</span>
            </li>`:""}).join("")}</ul>
        <button class="link-btn danger" data-act="undo-checkin">刪除最後一筆打卡</button>`:'<p class="empty">還沒有打卡。逛到想去的店，按「我在這，打卡」就會蓋上島章；打卡兩次以上，地圖上會出現你的跳島路線。</p>'}
  </section>
  <p class="note">護照只存在這台裝置的瀏覽器裡（原型）。正式版會用帳號保存，你的打卡也會匿名匯進「大家的足跡」。</p>`}const jh={1:"1 個人",2:"2 個人",4:"3–5 人",6:"6 人以上"},D0={people:2,drink:!0},ys={eat:{icon:"🍽",label:"吃飯",stay:75,min:60},drink:{icon:"🍻",label:"喝一杯",stay:75,min:60},sweet:{icon:"🍰",label:"甜點飲料",stay:45,min:30},play:{icon:"🎉",label:"玩",stay:90,min:60}},k3={eat:{1:{noodle:1,snack:.9,meal:.7,fast:.4,hotpot:.4},2:{meal:1,noodle:.8,hotpot:.8,snack:.7,fast:.2},4:{hotpot:1,meal:1,noodle:.5,snack:.5,fast:.2},6:{hotpot:1,meal:.9,noodle:.2,snack:.3,fast:.2}},drink:{1:{bar:1},2:{bar:1},4:{bar:1},6:{bar:1}},sweet:{1:{cafe:1,dessert:1,drink:.6},2:{cafe:1,dessert:1,drink:.5},4:{cafe:.8,dessert:1,drink:.6},6:{cafe:.5,dessert:.8,drink:.8}},play:{1:{movie:1,stage:.8,games:.5,bath:.6,relax:.6,sport:.4},2:{movie:1,games:.8,stage:.8,ktv:.6,bath:.6,relax:.6,sport:.4},4:{ktv:1,games:1,movie:.6,stage:.5,sport:.6,bath:.3,relax:.2},6:{ktv:1,games:.9,movie:.3,stage:.4,sport:.6,bath:.2,relax:.1}}},N3=["sport","bath","relax"],Bg={movie:120,stage:120},Hg=(n,t)=>t==="play"&&Bg[xn(n)]||ys[t].stay,z3=(n,t)=>t==="play"&&Bg[xn(n)]||ys[t].min,I0=n=>Math.ceil(n/5)*5;function Vg(n,t){const e=gc(n,t);return e==null?{m:null,mode:"unknown",mins:n.island===t.island?20:35}:e<=1200?{m:e,mode:"walk",mins:Math.max(5,I0(e*1.3/75))}:{m:e,mode:"ride",mins:I0(10+e*1.4/350)}}function Gg(n,t,e){const i=Kn(n,e%Ku);return i.unknown?{state:"unknown",st:i}:{state:i.open&&i.closesIn>=z3(n,t)?"ok":"bad",st:i}}function O3(n,t,e,i,s){var u;const o=n.preview?1:(u=k3[t][e.people])==null?void 0:u[xn(n)];if(!o)return null;const a=i?i.leave+Vg(i.shop,n).mins:e.start,{state:r,st:l}=Gg(n,t,a);if(r==="bad")return null;let c=r==="ok"?40:6;l.closesIn>=ze&&["games","sport","movie"].includes(xn(n))&&(c-=22);const f=ec(e.from,n.island);if(i){const h=gc(i.shop,n);h==null?c+=i.shop.island===n.island?8:-10:c+=30*Math.exp(-h/700)-Math.max(0,h-2e3)/200}else c+=f===0?30:6;return c+=o*14,n.addr&&(c+=2),Object.keys(n.links||{}).length&&(c+=2),c+=di(`${s}|${n.id}`)%600/100,{shop:n,slot:t,at:a,leave:a+Hg(n,t),s:c}}function yc(n,{skip:t=[],keep:e=null,order:i=null,mine:s=null}={}){var f;const o=Math.floor(n.start/ze),a=ji.filter(u=>ec(n.from,u.island)<=1&&!t.includes(u.id)),r=n.drink?"drink":"sweet",l=i?[i]:[["eat",r,"play"],["eat","play",r]];let c=null;for(const u of l){let h=[{stops:[],s:0}];u.forEach((d,g)=>{const v=[];for(const m of h){const p=m.stops.at(-1)||null,b=new Set(m.stops.map(T=>T.shop.id)),_=(s==null?void 0:s.slot)===d?[s.shop]:e!=null&&e[g]?[we(e[g])].filter(Boolean):a,x=T=>_.filter(A=>!b.has(A.id)&&!(T==="play"&&m.stops.some(C=>C.slot==="drink")&&N3.includes(xn(A)))).map(A=>O3(A,T,n,p,o)).filter(Boolean);let P=x(d);!P.length&&d==="drink"&&(P=x("sweet")),P.sort((T,A)=>A.s-T.s),P.length||v.push({stops:m.stops,s:m.s-40});for(const T of P.slice(0,g?4:40))v.push({stops:[...m.stops,T],s:m.s+T.s})}v.sort((m,p)=>p.s-m.s),h=v.slice(0,40)}),(f=h[0])!=null&&f.stops.length&&(!c||h[0].s>c.s)&&(c=h[0])}return c?c.stops.map(u=>({id:u.shop.id,slot:u.slot,...u.shop.preview?{shop:u.shop}:{}})):[]}function Dl(n,t){let e=t,i=null;return n.map(({id:s,slot:o,shop:a})=>({shop:a||we(s),slot:o})).filter(s=>s.shop&&ys[s.slot]).map(({shop:s,slot:o})=>{const a=i?Vg(i,s):null,r=e+((a==null?void 0:a.mins)||0),{state:l,st:c}=Gg(s,o,r);return e=r+Hg(s,o),i=s,{shop:s,slot:o,leg:a,at:r,leave:e,state:l,st:c}})}const Wg={eat:"e",drink:"d",sweet:"s",play:"p"},F3=Object.fromEntries(Object.entries(Wg).map(([n,t])=>[t,n]));function $3(n,t){const e=t%Ku,i=e%ze,s=`${String(Math.floor(i/60)).padStart(2,"0")}${String(i%60).padStart(2,"0")}`;return[...n.map(o=>o.id),`${n.map(o=>Wg[o.slot]).join("")}-${Math.floor(e/ze)}-${s}`].join(".")}function B3(n){const t=String(n||"").split("."),e=/^([edsp]{1,3})-([0-6])-([01]\d|2[0-3])([0-5]\d)$/.exec(t.pop()||"");if(!e||t.length!==e[1].length)return null;const i=t.map((s,o)=>({id:s,slot:F3[e[1][o]]}));return i.some(s=>{var o;return!((o=we(s.id))!=null&&o.real)})?null:{stops:i,start:Number(e[2])*ze+Number(e[3])*60+Number(e[4])}}const If=n=>n.lat!=null?`${n.lat},${n.lon}`:`${n.name} ${n.addr||""}`.trim();function H3(n){if(n.length<2)return"";const t=encodeURIComponent,e=n.slice(1,-1).map(i=>If(i.shop)).join("|");return`https://www.google.com/maps/dir/?api=1&origin=${t(If(n[0].shop))}&destination=${t(If(n.at(-1).shop))}${e?`&waypoints=${t(e)}`:""}`}const V3=[[720,"18:00"],[780,"19:00"],[840,"20:00"],[900,"21:00"],[960,"22:00"]],za=Yl("tonight",{}),vn={from:za.from,people:jh[za.people]?za.people:D0.people,drink:typeof za.drink=="boolean"?za.drink:D0.drink};let ln=[],Ws=[],Ho=null,rn=0,Ln=null;function _a(){return mn[vn.from]||(vn.from=Le.region.hub),vn.from}const U0=()=>(Ln==null?void 0:Ln.code)||"";function Wu(){Ho=null,Ws=[],Ln=null}function Uf(n){const[t,e]=n.split("="),i=t==="people"?Number(e):t==="drink"?e==="1":e;vn[t]===i&&!Ln||(vn[t]=i,Zl("tonight",{...vn}),Wu())}function G3(){Ws.push(...ln.map(t=>t.id)),Ln=null;const n=yc({...vn,from:_a(),start:rn},{skip:Ws});n.length<ln.length?(Ws=[],Ho=null):ln=n}function W3(n){const t=Object.fromEntries(ln.map((i,s)=>[s,i.id]).filter(([i])=>i!==n)),e=yc({...vn,from:_a(),start:rn},{skip:[...Ws,ln[n].id],keep:t,order:ln.map(i=>i.slot)});return e.length<ln.length?!1:(Ws.push(ln[n].id),Ln=null,ln=e,!0)}function X3(n){const t=B3(n);if(!t)return null;ln=t.stops,rn=t.start,Ln={start:rn,code:n},vn.from=we(ln[0].id).island;const e=rn%ze,i=Math.floor(rn/ze);return e<360?{baseDay:i-1,slider:e+1080}:{baseDay:i,slider:e-360}}function j3(n){if(Ln&&n.mow!==Ln.start&&(Ln=null),Ln)return Dl(ln,rn);rn=ct.live?Math.ceil(n.mow/5)*5%Ku:n.mow;let t=Ho==null?[]:Dl(ln,rn);const e=Ho==null?1/0:Math.abs(rn-Ho);return(!t.length||e>60||t.some(i=>i.state==="bad"))&&(ln=yc({...vn,from:_a(),start:rn},{skip:Ws}),Ho=rn,t=Dl(ln,rn)),t}let Ve=[];const Xg=n=>n.m==null?`距離不明，先抓 ${n.mins} 分鐘`:n.mode==="walk"?`走路約 ${n.mins} 分・直線 ${ku(n.m)}`:`搭車約 ${n.mins} 分・直線 ${ku(n.m)}`,q3={walk:"🚶",ride:"🚕",unknown:"📍"};function Y3(n){return n.shop.preview?'<span class="tn-st me">你的店</span>':n.state==="ok"?`<span class="tn-st ok">到店時${O(n.st.label)}</span>`:n.state==="unknown"?'<span class="tn-st meh">沒登記營業時間，先確認</span>':`<span class="tn-st bad">${n.st.open?`待不久：${O(n.st.label)}`:"到店時沒開"}</span>`}function jg(n,{swap:t=!1}={}){return`<ol class="tn-stops">${n.map((e,i)=>{const s=e.shop,o=s.partner||s.adult?Gh(s):xn(s)==="bar"?'<i class="tag adult">18+</i>':"",a=`<span class="sic" style="background:${_c[s.cat]||"#eee"}">${hi(s)}</span>
        <span class="tn-b"><span class="sname"><b class="snm">${O(s.name)}</b>${o}</span>
        <span class="smeta">${O([ce(s.island),s.sub,s.addr].filter(Boolean).join(" · "))}</span>${Y3(e)}</span>`;return`${e.leg?`<li class="tn-leg">${q3[e.leg.mode]} ${O(Xg(e.leg))}</li>`:""}
      <li class="tn-stop${s.preview?" mine":""}">
        <div class="tn-t"><b>${ui(e.at)}</b><small>${ys[e.slot].icon} ${ys[e.slot].label}</small></div>
        ${s.preview?`<div class="tn-card">${a}</div>`:`<button class="tn-card" data-go="shop:${s.id}">${a}</button>`}
        ${t?`<button class="tn-swap" data-act="tn-swap:${i}" aria-label="第 ${i+1} 站換一家">🔄<small>換一家</small></button>`:""}
      </li>`}).join("")}</ol>`}function Z3(n){const t=e=>n.some(i=>xn(i.shop)===e);return[_s()&&"跨年夜和元旦，店家常改營業時間或要先訂位，出發前先打電話問。",t("bar")&&"喝酒不開車，未滿 18 歲不能喝酒；飲酒過量有害健康。",(t("movie")||t("stage"))&&"電影、表演的場次沒有資料，先查場次再出發。",vn.people>=4&&"人多先打電話訂位，有沒有位子我們查不到。",n.some(e=>e.state==="unknown")&&"標「先確認」的店沒有登記營業時間，出發前先問。",n.some(e=>e.state==="bad")&&"有店到的時候沒開或快打烊，按「換一家」換掉那一站。"].filter(Boolean)}function K3(n){Ve=j3(n);const t=Object.keys(fs).filter(o=>Ne.some(a=>a.city===o)).map(o=>`<optgroup label="${fs[o].label||o}">${Ne.filter(a=>a.city===o).map(a=>`<option value="${a.id}"${_a()===a.id?" selected":""}>${O(a.name)}</option>`).join("")}</optgroup>`).join(""),e=(o,a,r)=>`<button class="chip${o?" on":""}" data-act="${a}">${r}</button>`,i=Z3(Ve),s=H3(Ve);return`
  ${Ln?'<p class="tn-shared">💌 朋友排好的攻略。想改哪一站，按「換一家」就會變成你的版本。</p>':""}
  <div class="tn-form">
    <label class="tn-row"><span>從哪出發</span><select data-tn-from>${t}</select></label>
    <div class="tn-row"><span>幾點出發</span><div class="chips pick">${e(ct.live,"tn-start:now","現在")}${V3.map(([o,a])=>e(!ct.live&&n.slider===o,`tn-start:${o}`,a)).join("")}</div></div>
    <div class="tn-row"><span>幾個人</span><div class="chips pick">${Object.entries(jh).map(([o,a])=>e(vn.people===Number(o),`tn-set:people=${o}`,a)).join("")}</div></div>
    <div class="tn-row"><span>喝酒嗎</span><div class="chips pick">${e(vn.drink,"tn-set:drink=1","🍻 喝一杯")}${e(!vn.drink,"tn-set:drink=0","🍰 不喝酒")}</div></div>
  </div>
  <section>
    <h3>🌃 ${O(vs(rn))} 出發 <small>${Ve.length?`${Ve.length} 站，約 ${ui(Ve.at(-1).leave)} 結束`:""}</small></h3>
    ${Ve.length?jg(Ve,{swap:!0}):'<p class="empty">這個時間附近排不出行程，換個時間或換一座島出發試試。</p>'}
    ${Ve.length&&Ve.length<3?'<p class="hint">附近查不到適合的第三站，先排到這裡。</p>':""}
    ${Ve.length?`<div class="cta-row">
        <button class="btn primary big" data-act="tn-share">💌 揪朋友</button>
        ${s?`<a class="btn big" href="${O(s)}" target="_blank" rel="noopener">🗺 開路線</a>`:""}
        <button class="btn big" data-act="tn-again">🔄 整組換</button>
      </div>`:""}
    ${i.length?`<ul class="tn-notes">${i.map(o=>`<li>${o}</li>`).join("")}</ul>`:""}
  </section>
  <details class="explain">
    <summary>怎麼排出來的？</summary>
    <p>從出發的島和隔壁島的真實店家裡挑：到店時確定開著、而且待得夠久的優先，再看離上一站多近、這類店適不適合你們的人數（這是我們訂的一般原則）。喝完酒不排運動、泡湯和按摩。</p>
    <p>停留時間和交通時間是估的：吃飯、喝一杯各抓 75 分鐘，玩 90 分鐘，看電影和表演 2 小時。價位、評價、有沒有位子都沒有資料，所以沒算進去。沒有付費排名。</p>
  </details>
  <button class="link-btn guild-link" data-act="guild">🏮 你是娛樂場域的老闆？看看客人會怎麼走到你家 →</button>`}function J3(){return Ve.map((n,t)=>({from:t?Ve[t-1].shop.island:_a(),to:n.shop.island,shop:n.shop.id,w:5-t,rank:t+1}))}function qg(n,{title:t,sub:e,foot:i}){const a=document.createElement("canvas");a.width=1080,a.height=1350;const r=a.getContext("2d"),l=r.createLinearGradient(0,0,0,1350);l.addColorStop(0,"#1a1440"),l.addColorStop(.6,"#4a2a7a"),l.addColorStop(1,"#c2446e"),r.fillStyle=l,r.fillRect(0,0,1080,1350),r.globalAlpha=.12,r.strokeStyle="#ffd23f",r.lineWidth=3;for(let h=0;h<1470;h+=104)for(let d=h/104%2?60:0;d<1200;d+=120)no(r,d,h,56),r.stroke();r.globalAlpha=1,r.textBaseline="middle",r.textAlign="center",r.fillStyle="#e8412c",no(r,120,112,56),r.fill(),r.fillStyle="#fff",r.font=`900 58px ${te}`,r.fillText("呷",120,116),r.textAlign="left",r.font=`900 46px ${te}`,r.fillText(ri.name,200,112),Fe(r,t,70,250,940,78,40),r.fillStyle="#ffd23f",Fe(r,e,72,326,936,36,22);const c=390,f=268;n.slice(0,3).forEach((h,d)=>{const g=c+d*f,v=!!h.shop.preview;ra(r,70,g,940,212,36),r.fillStyle=v?"#ffd23f":"#fffaf0",r.fill(),r.fillStyle="#e8412c",r.font=`900 60px ${te}`,r.fillText(ui(h.at),110,g+78),r.fillStyle="#6b5a4a",r.font=`800 32px ${te}`,r.fillText(`${ys[h.slot].icon} ${ys[h.slot].label}`,112,g+144),r.fillStyle="#1d2433",Fe(r,h.shop.name,330,g+66,640,54,28),r.fillStyle="#4a5468",Fe(r,[ce(h.shop.island),h.shop.sub].filter(Boolean).join("・"),330,g+122,640,30,20),r.fillStyle=v?"#8a5a00":"#8a7a6a",Fe(r,v?"你的店在這裡":h.state==="ok"?`到店時${h.st.label}`:h.state==="unknown"?"營業時間先確認":"到店時可能沒開",330,g+168,640,26,18);const m=n[d+1];m&&d<2&&(r.fillStyle="rgba(255,255,255,.92)",r.font=`700 26px ${te}`,r.fillText(`↓ ${Xg(m.leg)}`,112,g+241))}),r.textAlign="center",r.fillStyle="#fff",Fe(r,i,1080/2,1238,940,30,20),r.fillStyle="rgba(255,255,255,.75)";const u=`${n.some(h=>h.shop.preview)?"前後是附近店家示意，不是商會成員・":""}${n.some(h=>xn(h.shop)==="bar")?"喝酒不開車，未滿 18 歲不能喝酒・":""}營業時間以店家公告為準`;return Fe(r,u,1080/2,1290,940,24,18),a}function wr(n,{heading:t,canvas:e,file:i,msg:s,link:o,lineText:a,note:r}){const l=e.toDataURL("image/png"),c=n.openModal(`
    <div class="share">
      <h2>${t}</h2>
      <img class="share-img" src="${l}" alt="${O(i)}"/>
      <div class="cta-row center">
        <button class="btn primary" data-copy>複製訊息</button>
        <a class="btn" target="_blank" rel="noopener" href="https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(o)}&text=${encodeURIComponent(a)}">LINE 分享</a>
        ${`<a class="btn" href="${l}" download="${O(i)}.png">⬇ 下載圖片</a>`}
      </div>
      <p class="sub small">${r}</p>
    </div>`,{cls:"wide"});c.el.querySelector("[data-copy]").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(s),n.toast("已複製，貼到群組吧！")}catch{c.el.querySelector(".copybox")||c.el.querySelector(".share").insertAdjacentHTML("beforeend",`<textarea class="copybox" readonly>${O(s)}</textarea>`)}})}function Q3(n){if(!Ve.length)return;const t=ce(Ve[0].shop.island),e=ws("tonight",$3(ln,rn)),i=vs(rn),s=`🌃 ${i} ${t}出發，一晚走 ${Ve.length} 家！
${Ve.map(o=>`${ui(o.at)} ${ys[o.slot].icon} ${o.shop.name}${o.shop.addr?`（${o.shop.addr}）`:""}${o.state==="unknown"?"※營業時間先確認":""}`).join(`
`)}
👉 路線在這：${e}`;wr(n,{heading:"💌 揪朋友一起走",canvas:qg(Ve,{title:`${t}，一晚走 ${Ve.length} 家`,sub:`${i} 出發・${jh[vn.people]}`,foot:"呷飽，然後呢？排一條你們的今晚攻略"}),file:`今晚攻略-${t}`,msg:s,link:e,lineText:`🌃 ${i} ${t}出發：${Ve.map(o=>o.shop.name).join(" → ")}`,note:"朋友點開連結，會看到一模一樣的三站和時間。"})}const Vn={name:"華娛樂",status:"籌備中",contact:{label:"到 Threads 找發起人聊",url:"https://www.threads.com/@paulweng_bicome"}},k0=[{icon:"🍽",name:"餐飲酒飲",eg:"餐廳、餐酒館、酒吧",map:!0,members:[]},{icon:"🎸",name:"音樂展演",eg:"Live House、展演空間",map:!0,members:[]},{icon:"🪩",name:"夜間娛樂場域",eg:"夜店、KTV、派對空間",map:!0,members:[]},{icon:"🎲",name:"休閒娛樂體驗",eg:"桌遊、電玩、密室、運動",map:!0,members:[]},{icon:"💆",name:"身心療癒",eg:"按摩、泡湯、瑜伽",map:!0,members:[]},{icon:"🔊",name:"產業供應鏈與硬體",eg:"燈光音響、設備、酒水",members:[]},{icon:"📣",name:"品牌影響力與內容",eg:"行銷、攝影、創作者",members:[]},{icon:"🤖",name:"AI 數位賦能",eg:"會員系統、數據、自動化",members:[]}],Yn={bar:{label:"酒吧、餐酒館",slot:"drink",cat:"bar",icon:"🍸"},live:{label:"Live House、展演",slot:"play",cat:"stage",icon:"🎸"},club:{label:"夜店、派對空間",slot:"play",cat:"stage",icon:"🪩"},ktv:{label:"KTV",slot:"play",cat:"ktv",icon:"🎤"},game:{label:"桌遊、電玩、密室",slot:"play",cat:"games",icon:"🎲"},relax:{label:"身心療癒",slot:"play",cat:"relax",icon:"💆"},food:{label:"餐廳",slot:"eat",cat:"meal",icon:"🍽"}},tT=[{icon:"🗺",name:"上地圖",text:"店家頁、營業時間、怎麼去",now:!0},{icon:"🌃",name:"排進今晚攻略",text:"客人排行程時有機會走到你家；照同一套規則排，不賣排名",now:!0},{icon:"📒",name:"華娛里程",text:"客人多走一家店，點數就更多",demo:!0},{icon:"📊",name:"場域月報",text:"這個月誰帶了幾個客人給你"}],eT=["bar","ktv","games","movie","stage","bath","sport"],Yg=5*ze,ds={name:"",venue:"bar",island:""};let xi=null;function nT(n){ds[n.dataset.gd]=n.value}const Xu=()=>mn[ds.island]?ds.island:Le.region.hub;function iT(n){const t=e=>{const i=ji.filter(s=>s.island===n&&s[e]!=null).map(s=>s[e]).sort((s,o)=>s-o);return i[i.length>>1]??null};return{lat:t("lat"),lon:t("lon")}}function sT(){const n=Yn[ds.venue],t={id:"preview",preview:!0,place:!0,kind:n.slot==="play"?"play":"eat",name:ds.name.trim().slice(0,24)||"你的店",island:Xu(),cat:n.cat,sub:n.label,icon:n.icon,addr:"",links:{},week:Ih("24/7"),...iT(Xu())},e=Yg+1140;xi=Dl(yc({from:t.island,people:4,drink:ds.venue!=="relax",start:e},{mine:{shop:t,slot:n.slot}}),e)}function oT(){const n=ji.filter(a=>eT.includes(xn(a))),t=n.map(a=>Kn(a,Yg+1320)),e=t.filter(a=>!a.unknown).length,i=t.filter(a=>a.open).length,s=(a,r,l)=>`<option value="${a}"${l?" selected":""}>${O(r)}</option>`,o=a=>`<li class="gd-cat${a.members.length?" has":""}"><span>${a.icon}</span><b>${O(a.name)}</b><small>${O(a.eg)}</small><em>${a.members.length?a.members.map(O).join("、"):"招募中"}</em></li>`;return`
  <section class="gd-hero">
    <p class="kicker">🏮 ${Vn.name}商會・${Vn.status}</p>
    <h2>一個客人，<br/>一晚走進三家店</h2>
    <p>吃飯、喝一杯、看表演、唱歌，本來就是同一群客人。${Vn.name}想把各自找客的娛樂場域串成一條路線，讓客人從別家走到你家，也從你家走到下一家。</p>
  </section>
  <section>
    <h3>🔦 客人晚上找得到你嗎？</h3>
    <div class="stats gd-stats">
      <div><b>${n.length}</b><span>${O(Le.region.name)}娛樂場域</span></div>
      <div><b>${e}</b><span>查得到營業時間</span></div>
      <div><b>${i}</b><span>週五 22:00 確定有開</span></div>
    </div>
    <p class="hint">島上收錄的酒吧、KTV、電玩桌遊、電影、表演、泡湯、運動，不是全部的店；營業時間主要來自 OpenStreetMap（${Yu}）。沒登記不代表沒開，是客人查不到。</p>
  </section>
  <section class="gd-try">
    <h3>🎬 把你的店放進一晚的行程</h3>
    <div class="gd-form">
      <label>店名<input type="text" data-gd="name" maxlength="24" placeholder="輸入你的店名" value="${O(ds.name)}"/></label>
      <label>哪一種店<select data-gd="venue">${Object.entries(Yn).map(([a,r])=>s(a,r.label,ds.venue===a)).join("")}</select></label>
      <label>在哪座島<select data-gd="island">${Ne.map(a=>s(a.id,a.name,Xu()===a.id)).join("")}</select></label>
      <button class="btn primary wide" data-act="gd-try">看客人怎麼走到我家</button>
    </div>
    ${xi?`<div class="gd-result">
      <p class="gd-cap"><b>預覽</b>週五晚上 7 點，4 個人從${O(ce(xi.find(a=>a.shop.preview).shop.island))}出發</p>
      ${jg(xi)}
      <button class="btn wide" data-act="gd-share">🖼 存成圖片、分享</button>
      <p class="hint">這是試排：你的店還沒上地圖，位置先放在島中間；店名只留在這支手機或電腦裡。前後的店是從公開資料挑的附近店家，不代表它們加入了商會。</p>
    </div>`:""}
  </section>
  <button class="arc-banner night ml-banner" data-act="miles"><span class="ab-ic">✈️</span><span class="ab-b"><small>試玩版・規劃中</small><b>點亮中山北車：把你的店放上島</b><em>輸入店名就亮燈，看客人從別家飛過來</em></span><span class="ab-go">→</span></button>
  <section>
    <h3>🎁 加入後會有什麼</h3>
    <ul class="gd-perks">${tT.map(a=>`<li><span>${a.icon}</span><div><b>${O(a.name)}<i class="${a.now?"now":""}">${a.now?"現在就有":a.demo?"可試玩":"規劃中"}</i></b><small>${O(a.text)}</small></div></li>`).join("")}</ul>
  </section>
  <section>
    <h3>🧩 正在找這些夥伴</h3>
    <p class="gd-sub">客人會走進去的場域</p>
    <ul class="gd-cats">${k0.filter(a=>a.map).map(o).join("")}</ul>
    <p class="gd-sub">場域背後的夥伴</p>
    <ul class="gd-cats">${k0.filter(a=>!a.map).map(o).join("")}</ul>
  </section>
  <section class="gd-cta">
    <b>想一起把客人留在這座島？</b>
    <button class="btn primary big" data-act="miles:join">✍️ 我的店想加入</button>
    <a class="btn" href="${Vn.contact.url}" target="_blank" rel="noopener">${O(Vn.contact.label)} ↗</a>
    <button class="btn" data-act="tonight">先看客人端的今晚攻略</button>
  </section>`}function aT(n){if(!(xi!=null&&xi.length))return;const t=xi.find(s=>s.shop.preview).shop,e=ws("guild",Le.region.id==="north"?"":Le.region.id),i=`如果「${t.name}」排進客人的一晚：${xi.map(s=>s.shop.name).join(" → ")}`;wr(n,{heading:"🖼 你的店，排進一晚的行程",canvas:qg(xi,{title:`一晚三家，有一家是${t.name}`,sub:`預覽・週五晚上從${ce(t.island)}出發`,foot:`${Vn.name}商會${Vn.status}，一起把客人串起來`}),file:`娛樂商會預覽-${t.name}`,msg:`${i}
👉 換你的店試試：${e}`,link:e,lineText:i,note:"圖上標「預覽」。連結會打開招募頁，對方可以換成自己的店名。"})}const bc=()=>({day:1,log:[],used:[],bonus:[],black:!1}),qh=()=>({venues:xr.map(n=>({...n})),seq:0,flash:null,route:null,season:null,next:null,guest:bc()}),Zg=n=>new Set(n.log.filter(t=>n.day-t.day<ai.window).map(t=>t.id));function Mc(n,t){if(n.log.some(s=>s.id===t&&s.day===n.day))return{ok:!1,points:0};const e=Zg(n);if(e.has(t))return{ok:!0,points:ai.again,again:!0};const i=e.size+1;return{ok:!0,points:ai.points[Math.min(i,ai.points.length)-1],nth:i}}function rT(n,t){const e=Mc(n,t.id);return e.ok?{...n,log:[...n.log,{id:t.id,name:t.name,day:n.day,points:e.points,nth:e.nth||0}]}:n}const N0=n=>(n||[]).reduce((t,e)=>t+e.points,0),lT=n=>N0(n.log)+N0(n.bonus),Kg=n=>lT(n)-n.used.reduce((t,e)=>t+e.cost,0),Yh=n=>new Set(n.log.map(t=>t.id)).size;function or(n){if(n.black)return ia.find(e=>e.invite);const t=Yh(n);return ia.filter(e=>!e.invite&&t>=e.need).at(-1)}function cT(n){if(n.black)return null;const t=Yh(n),e=ia.find(i=>!i.invite&&t<i.need);return e?{...e,left:e.need-t}:null}function Jg(n,t){const e=s=>ia.findIndex(o=>o.id===s);if(t.tier&&e(or(n).id)<e(t.tier))return{ok:!1,why:`${ia[e(t.tier)].name}以上`};const i=t.cost-Kg(n);return i>0?{ok:!1,why:`還差 ${i} 點`}:{ok:!0}}function fT(n,t){const e=Nh.find(i=>i.id===t);return!e||!Jg(n,e).ok?n:{...n,used:[...n.used,{id:t,cost:e.cost,day:n.day}]}}function uT(n){const t=[];return n.log.forEach((e,i)=>{const s=n.log[i-1];s&&s.id!==e.id&&e.day-s.day<ai.window&&t.push({from:s.id,to:e.id})}),t}const Zh=(n,t)=>(n.bonus||[]).some(e=>e.key===t),ju=(n,t,e)=>({...n,bonus:[...n.bonus||[],{key:t,points:e}]}),Kh=(n,t)=>!!n.flash&&n.flash.venue===t&&n.flash.left>0&&!Zh(n.guest,`flash${n.flash.id}`),Qg=n=>!!n.route&&Zh(n.guest,`route${n.route.id}`),Jl=n=>{var t;return((t=mc.find(e=>e.id===(n==null?void 0:n.season)))==null?void 0:t.route.bonus)||Gs.bonus};function tv(n){var e;const t=Zg(n.guest);return(((e=n.route)==null?void 0:e.stops)||[]).map(i=>({id:i,done:t.has(i)}))}function hT(n,t){const e=n.venues.find(r=>r.id===t);if(!e||!Mc(n.guest,t).ok)return null;const i=Kh(n,t)?Gi.bonus:0;let s={...n,guest:rT(n.guest,e)};const o=s.guest.log.at(-1).points;i&&(s={...s,flash:{...n.flash,left:n.flash.left-1},guest:ju(s.guest,`flash${n.flash.id}`,i)});const a=s.route&&!Qg(s)&&tv(s).every(r=>r.done)?Jl(s.route):0;return a&&(s={...s,guest:ju(s.guest,`route${s.route.id}`,a)}),{demo:s,base:o,flash:i,route:a}}function dT(n,{venue:t,slot:e,count:i}){return n.venues.some(s=>s.id===t)?{...n,seq:n.seq+1,flash:{id:n.seq+1,venue:t,slot:e,left:i,total:i}}:n}function Jh(n,{name:t,stops:e}){const i=[...new Set(e)].filter(s=>n.venues.some(o=>o.id===s));return i.length!==Gs.stops?n:{...n,seq:n.seq+1,route:{id:n.seq+1,name:String(t||"").trim().slice(0,16)||"今晚不回家",stops:i}}}function pT(n,{name:t,venue:e}){const i=String(t||"").trim().slice(0,24);if(!i)return{demo:n,error:"先輸入店名"};if(n.venues.some(c=>c.name===i))return{demo:n,error:"這家已經在上面了"};const s={id:`m${n.seq+1}`,name:i,venue:e,mine:!0},o=n.venues.findIndex(c=>!c.mine&&c.venue===e);if(o<0&&n.venues.length>=Iu)return{demo:n,error:`試玩最多放 ${Iu} 家`};const a=o<0?[...n.venues,s]:n.venues.map((c,f)=>f===o?s:c),r=o<0?null:n.venues[o].id,l=c=>c===r?s.id:c;return{demo:{...n,seq:n.seq+1,venues:a,guest:n.guest.log.some(c=>c.id===r)?bc():n.guest,flash:n.flash&&{...n.flash,venue:l(n.flash.venue)},route:n.route&&{...n.route,stops:n.route.stops.map(l)}},added:s}}function mT({stores:n,guests:t,pct:e,spend:i,cost:s}){const o=Math.round(t*e/100);return{each:o,total:o*n,sales:o*i,gifts:o*s}}function gT(n){var t,e,i;return!!n&&Array.isArray(n.venues)&&n.venues.length>0&&n.venues.every(s=>(s==null?void 0:s.id)&&typeof s.name=="string")&&Array.isArray((t=n.guest)==null?void 0:t.log)&&Array.isArray((e=n.guest)==null?void 0:e.used)&&Number.isInteger((i=n.guest)==null?void 0:i.day)&&Number.isInteger(n.seq)&&(!n.route||Array.isArray(n.route.stops))}const ar=n=>mc.find(t=>t.id===n)||null;function Sc(n,t=new Date){const e=(s,o)=>new Date(s,Number(o.slice(0,2))-1,Number(o.slice(3))),i=new Date(t.getFullYear(),t.getMonth(),t.getDate());for(let s=i.getFullYear()-1;;s++){const o=e(s,n.from),a=e(n.to<n.from?s+1:s,n.to);if(a>=i)return{on:o<=i,days:Math.max(0,Math.round((o-i)/864e5)),year:a.getFullYear()}}}function ev(n=new Date){const[t]=mc.map(e=>({s:e,days:Sc(e,n).days})).sort((e,i)=>e.days-i.days);return t.days<=uE?t.s:null}function vT(n,t){const e=[...n.venues].sort((o,a)=>+!!a.mine-+!!o.mine),i=t.route.stops.map(o=>{var a;return(a=e.find(r=>r.venue===o))==null?void 0:a.id}),s=Jh(n,{name:t.route.name,stops:i});return s===n?n:{...s,route:{...s.route,season:t.id}}}const Qh=n=>Math.min(ve.seats,n.venues.filter(t=>t.mine).length),nv=n=>Qh(n)>=ve.seats;function iv(n,t){return nv(n)&&to.some(e=>e.id===t)?{...n,next:t}:n}function xT(n){return!n.next||Zh(n.guest,"cross")?n:{...n,guest:ju(n.guest,"cross",zh.bonus)}}const z0={eat:[[18,3],[20,1.4],[22,.6],[24,1.6]],drink:[[18,.5],[20,1.6],[22,2.4],[24,1.4]],play:[[18,.7],[20,2],[22,2],[24,1]]},_T=(n,t)=>(z0[n]||z0.play).reduce((e,[i,s])=>t/60+6>=i?s:e,.5);function yT(n,t=7){const e=_n(t);return{guests:Array.from({length:Fi.guests},()=>{const s=n.route&&e()<.3?n.route.stops:null,o=s?s.length:1+Math.floor(e()*3.4);let a=Fi.from+Math.floor(e()**1.3*240);const r=[];for(let l=0;l<o&&a<Fi.to-20;l++){const c=n.venues.filter(h=>!r.some(d=>d.id===h.id)),f=s?s[l]:c.length?zo(c,h=>{var d,g;return _T((d=Yn[h.venue])==null?void 0:d.slot,a)*(((g=n.flash)==null?void 0:g.venue)===h.id?1.6:1)},e).id:null;if(!f)break;const u=Math.min(Fi.to,a+45+Math.floor(e()*55));r.push({id:f,from:a,to:u}),a=u+8}return r})}}function rr(n,t){const e={},i={};let s=0,o=0;for(const a of n.guests){const r=a.filter(l=>l.from<=t);r.length&&s++,r.length>1&&o++,r.forEach((l,c)=>{if(t<l.to&&(e[l.id]=(e[l.id]||0)+1),c){const f=`${r[c-1].id}|${l.id}`;i[f]=(i[f]||0)+1}})}return{here:e,moves:i,out:s,multi:o}}const bT=(n,t,e)=>n.guests.flatMap(i=>i.slice(1).map((s,o)=>({from:i[o].id,to:s.id,at:s.from})).filter(s=>s.at>t&&s.at<=e)),MT=n=>btoa(String.fromCharCode(...new TextEncoder().encode(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),ST=n=>new TextDecoder().decode(Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0)));function wT(n){const t=e=>n.venues.findIndex(i=>i.id===e);return MT(JSON.stringify([n.venues.map(e=>e.mine?[e.name,e.venue]:e.id),n.route?[n.route.name,n.route.stops.map(t),n.route.season||0]:0,n.season||0,n.next||0]))}function ET(n){try{const[t,e,i,s]=JSON.parse(ST(n));if(!Array.isArray(t)||!t.length||t.length>Iu)return null;const o=t.map((r,l)=>{if(typeof r=="string")return{...xr.find(f=>f.id===r)};const c=String(r[0]||"").trim().slice(0,24);return c&&Object.hasOwn(Yn,r[1])?{id:`m${l+1}`,name:c,venue:r[1],mine:!0}:{}});if(o.some(r=>!r.id)||new Set(o.map(r=>r.id)).size!==o.length)return null;let a={...qh(),venues:o,seq:o.length};if(Array.isArray(e)&&Array.isArray(e[1])){const r=Jh(a,{name:e[0],stops:e[1].map(l=>{var c;return(c=o[l])==null?void 0:c.id})});r!==a&&(a={...r,route:{...r.route,...ar(e[2])&&{season:e[2]}}})}return(i==="none"||ar(i))&&(a.season=i),iv(a,s)}catch{return null}}const O0=n=>n.split("-").map(Number).join("/"),sv=n=>`${O0(n.from)}–${O0(n.to)}`,F0=n=>{const t=(n+360)%1440;return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`},kf=(n,t)=>{var e;return((e=n.venues.find(i=>i.id===t))==null?void 0:e.name)||""};function TT(n){const t=[...mc,{id:"none",icon:"🌙",name:"平常"}].map(s=>`<button class="chip${((n==null?void 0:n.id)||"none")===s.id?" on":""}" aria-pressed="${((n==null?void 0:n.id)||"none")===s.id}" data-act="ml-season:${s.id}">${s.icon} ${s.name}</button>`).join("");if(!n)return`<section class="ml-fest"><h3>🎨 島上過什麼節</h3><div class="chips pick">${t}</div><p class="hint">選一個節日，整座島跟著換裝。節日前一週會自動換。</p></section>`;const e=Sc(n),i=e.on?"正在開航":e.days===1?"明天開航":`再 ${e.days} 天開航`;return`<section class="ml-fest f-${n.id}">
    <h3>🎨 島上過什麼節</h3>
    <div class="chips pick">${t}</div>
    <div class="ml-ltd"><small>${n.icon} 限定航線・只開 ${sv(n)}</small><b>${n.route.name}</b>
      <p>${n.route.stops.map(s=>`<span>${Yn[s].icon} ${Yn[s].label}</span>`).join("<i>→</i>")}</p>
      <em>走完多 ${n.route.bonus} 點・${i}</em></div>
    <div class="cta-row">
      <button class="btn primary" data-act="ml-show">${n.icon} ${n.act}</button>
      <button class="btn" data-act="ml-festfly">✈️ 試飛限定航線</button>
    </div>
    <p class="hint">日期和點數是規劃中的例子。試飛會換掉目前的聯名航線。</p>
  </section>`}function ov(n,t){var r;const e=rr(t.sim,t.min),i=t.done?rr(t.sim,Fi.to):e,s=Object.entries(e.here).sort((l,c)=>c[1]-l[1]).slice(0,3),o=Object.entries(i.moves).sort((l,c)=>c[1]-l[1]).slice(0,3),a=((r=s[0])==null?void 0:r[1])||1;return`<div class="stats gd-stats">
      <div><b>${t.done?"02:00":F0(t.min)}</b><span>${t.done?"一晚結束":"模擬時間"}</span></div>
      <div><b>${i.out}</b><span>位客人出門</span></div>
      <div><b>${i.multi}</b><span>位去了兩家以上</span></div>
    </div>
    <p class="ml-lb">${t.done?`最熱鬧的 ${F0(t.min)}，人在哪`:"現在人最多"}</p>
    <ul class="ml-heat">${s.map(([l,c])=>`<li><b>${O(kf(n,l))}</b><i style="--w:${Math.round(c/a*100)}%"></i><em>${c} 人</em></li>`).join("")||"<li><b>還沒有人出門</b></li>"}</ul>
    <p class="ml-lb">最多人走的路</p>
    <ul class="ml-refs">${o.map(([l,c])=>{const[f,u]=l.split("|");return`<li><b>${O(kf(n,f))}</b><i>→</i><b>${O(kf(n,u))}</b><em>${c} 次</em></li>`}).join("")||"<li><b>還沒有人走到第二家</b></li>"}</ul>`}function AT(n){const t=ve.seats-Qh(n),e=to.find(s=>s.id===n.next);if(e)return`<section class="gd-try"><h3>🏝 下一座島：${e.icon} ${e.name}</h3>
      <p class="hint">${ve.name}八家全亮，${e.name}開始招募。從${ve.name}跨島走一趟，多 ${zh.bonus} 點，一位客人一次。</p>
      <button class="btn primary wide" data-act="ml-cross">✈️ 客人跨島飛一趟</button></section>`;const i=nv(n);return`<section class="gd-try"><h3>${i?"🔓 選下一座島":"🔒 下一座島"}</h3>
    <p class="hint">${i?"八家全亮了，接下來開哪一座？":`再點亮 ${t} 家，就能開下一座島。`}</p>
    <div class="ml-next">${to.map(s=>`<button data-act="ml-next:${s.id}"${i?"":" disabled"}><span>${i?s.icon:"🔒"}</span><b>${s.name}</b></button>`).join("")}</div>
    ${i?"":'<button class="btn wide" data-act="ml-peek">▶ 先看解鎖那一刻</button>'}</section>`}function CT({demo:n,season:t,crowd:e,shared:i}){return`${TT(t)}
  <section class="gd-try">
    <h3>🌃 全島一起玩</h3>
    <button class="btn primary wide" data-act="ml-crowd">▶ ${e?"再播一次":`看 ${Fi.guests} 位客人玩一晚`}</button>
    <div class="ml-crowd">${e?ov(n,e):""}</div>
    <p class="hint">這是電腦模擬的客人，不是真的人潮。有快閃票的店多一點人，三成客人照聯名航線走。</p>
  </section>
  ${AT(n)}
  <button class="btn primary wide" data-act="ml-share">🔗 分享這座島，打開看到一樣的店</button>
  ${i?"":'<p class="hint">連結裡會有你點亮的店名、航線和節日。</p>'}`}const av={play:"客人怎麼玩",party:"全島活動",owner:"老闆怎麼玩",join:"我想加入"},$0=Yl("milesDemo",null);let vt=gT($0)?$0:qh(),Gn="play",Zn=0,si=null;const lr={name:"",venue:"live"},la={stores:6,guests:200,pct:10,spend:800,cost:100},cn={name:"",venue:"live",area:ve.area,offer:hg[0]},Fn={venue:"",slot:Gi.slots[0],count:5},en={name:"",stops:[]};let Xn=null,Ie=null,ca=!1,cr=null,fa=!1,Ql=!1;const On=()=>!Xn&&Zl("milesDemo",vt),Er=()=>vt.season==="none"?null:ar(vt.season)||ev(),Wa=n=>{vt={...vt,guest:n},On()},bs=n=>{var t;return((t=Yn[n.venue])==null?void 0:t.icon)||"🏮"},rv=n=>Object.entries(Yn).map(([t,e])=>`<option value="${t}"${t===n?" selected":""}>${O(e.label)}</option>`).join(""),RT=()=>Gn==="play"||Gn==="party",PT=()=>Xn?`#miles-i.${Xn.code}`:`#miles${Gn==="play"?"":`-${Gn}`}`;function qu(n=""){if(n.startsWith("i.")){const t=n.slice(2),e=ET(t);if(e){Xn={code:t,own:(Xn==null?void 0:Xn.own)||vt},vt=e,Gn="party";return}}Gn=av[n]?n:"play"}let fi=null;const lv={baseDay:5,slider:13.5*60};function LT(){Le.region.id!==ve.region||fi||(fi={baseDay:ct.baseDay,slider:ct.slider,live:ct.live},Pe({...lv,live:!1}))}function DT(){var t;if(Zn++,(t=document.querySelector(".ml-count"))==null||t.remove(),Ie=null,ca=fa=Ql=!1,cr=null,!fi)return;const n=fi;fi=null,Pe(n)}const ps=n=>vt.venues.find(t=>t.id===n),fr=()=>Qh(vt),IT=n=>vt.guest.log.some(t=>t.id===n&&t.day===vt.guest.day),cv=n=>Mc(vt.guest,n).points+(Kh(vt,n)?Gi.bonus:0);function wc(n){var a;const t=n.neon;if(!t)return;const e=Er(),i=to.find(r=>r.id===(cr||vt.next)),s=Ie&&rr(Ie.sim,Ie.min).here,o=s&&Math.max(1,...Object.values(s));t.set({season:e&&{id:e.id,year:Sc(e).year},dark:ca,next:i&&{...i,pos:n.fromPilot(i.id),note:"下一座島"},venues:vt.venues.map(r=>{var u;if(s){const h=s[r.id]||0;return{id:r.id,icon:bs(r),name:r.name,state:h?"busy":"off",heat:h/o,note:`${h&&h===o?"👑 ":""}${h} 人`}}const l=IT(r.id),c=((u=vt.flash)==null?void 0:u.venue)===r.id&&vt.flash.left>0,f=c?"hot":l?"been":r.mine?"lit":"off";return{id:r.id,icon:bs(r),name:r.name,state:f,note:`${c?`⚡ 剩 ${vt.flash.left}・`:""}${l?"來過了":`+${cv(r.id)}`}`}}),path:Ie?[]:vt.guest.log.map(r=>r.id),plan:((a=vt.route)==null?void 0:a.stops)||[]})}function UT(){const n=vt.guest,t=or(n),e=cT(n),i=Yh(n),s=e?e.need:Math.max(i,6),o=e?`再去 ${e.left} 家不同的店，升${e.name}`:n.black?"會員老闆推薦的貴賓":"黑卡要由會員老闆推薦";return`<div class="ml-pass t-${t.id}">
    <div class="ml-top"><span>${Xi.name}<small>試玩</small></span><b>${t.name}</b></div>
    <div class="ml-num"><b>${Wn(Kg(n))}</b><span>點可用</span></div>
    <div class="ml-dots" role="img" aria-label="去過 ${i} 家不同的店">${Array.from({length:s},(a,r)=>`<i class="${r<i?"on":""}"></i>`).join("")}</div>
    <p>去過 ${i} 家不同的店・${o}</p>
  </div>`}function kT(n){const t=Mc(vt.guest,n.id),e=t.ok&&Kh(vt,n.id),i=t.ok?e?`⚡ 剩 ${vt.flash.left} 張`:t.again?"再來一次":`第 ${t.nth} 家`:"今天來過了";return`<button class="ml-v${n.mine?" mine":""}${e?" hot":""}${(si==null?void 0:si.id)===n.id?" hit":""}" data-act="ml-visit:${n.id}"${t.ok?"":" disabled"}>
    <span>${bs(n)}</span><b>${O(n.name)}</b><small>${i}</small><em>${t.ok?`+${cv(n.id)}`:`✓ +${(si==null?void 0:si.id)===n.id?si.points:vt.guest.log.findLast(s=>s.id===n.id).points}`}</em></button>`}function NT(){const n=fr();return`<div class="ml-lamps"><b>點亮${ve.name}</b><span role="img" aria-label="${ve.seats} 家裡點亮了 ${n} 家">${Array.from({length:ve.seats},(t,e)=>`<i class="${e<n?"on":""}"></i>`).join("")}</span><em>${n}／${ve.seats} 家</em></div>`}function fv(){var e;if(!vt.route)return"";const n=tv(vt),t=Qg(vt);return`<div class="ml-route${t?" done":""}"><small>${((e=ar(vt.route.season))==null?void 0:e.icon)||"✈️"} ${vt.route.season?"節日限定航線":"聯名航線"}</small><b>${O(vt.route.name)}</b>
    <p>${n.map(i=>{var s;return`<span class="${i.done?"on":""}">${i.done?"✓ ":""}${O(((s=ps(i.id))==null?void 0:s.name)||"")}</span>`}).join("<i>→</i>")}</p>
    <em>${t?`走完了，多拿 ${Jl(vt.route)} 點`:`三家走完，再多 ${Jl(vt.route)} 點`}</em></div>`}function zT(n){const t=Jg(vt.guest,n);return`<li class="${t.ok?"ok":""}"><span>${n.icon}</span><div><b>${O(n.name)}</b><small>${O(n.text)}</small></div>
    <button class="btn${t.ok?" primary":""}" data-act="ml-redeem:${n.id}"${t.ok?"":" disabled"}>${t.ok?`用 ${n.cost} 點換`:t.why}</button></li>`}function OT(){const n=vt.guest,t=or(n).id==="gold";return`${UT()}
  ${t?'<button class="btn wide ml-black" data-act="ml-black">🖤 會員老闆推薦這位客人成為黑卡</button>':""}
  ${fv()}
  <section>
    <h3>📍 點島上的光柱或這裡，就是到店 <small>第 ${n.day} 天</small></h3>
    <div class="ml-vs">${vt.venues.map(kT).join("")}</div>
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
      <label>店名<input type="text" data-ml="add.name" maxlength="24" placeholder="輸入店名，島上就亮起來" value="${O(lr.name)}"/></label>
      <label>哪一種店<select data-ml="add.venue">${rv(lr.venue)}</select></label>
      <button class="btn primary ml-add" data-act="ml-add">點亮我的店</button>
    </div>
    ${vt.venues.some(e=>e.mine)?'<p class="hint">試玩點亮的店只存在這台裝置，不代表已加入商會。<button class="link-btn" data-act="ml-clear">全部熄燈，重新開始</button></p>':""}
  </section>
  <section>
    <h3>🎁 能換什麼 <small>示意，實際由會員店提供</small></h3>
    <ul class="ml-rw">${Nh.map(zT).join("")}</ul>
  </section>
  <details class="explain">
    <summary>點數怎麼算？</summary>
    <p>${ai.window} 天內去的第 1 家 ${ai.points[0]} 點、第 2 家 ${ai.points[1]} 點、第 3 家起每家 ${ai.points[2]} 點；去過的店改天再去 ${ai.again} 點，同一家一天算一次。快閃票多 ${Gi.bonus} 點，一人一張；聯名航線走完多 ${Gs.bonus} 點，節日限定航線和跨島另外算。</p>
    <p>等級看去過幾家不同的店：${ia.filter(e=>e.need).map(e=>`${e.name} ${e.need} 家`).join("、")}，換掉點數不會降級。黑卡由會員老闆推薦，不販售。</p>
    <p>點數只送不賣，也不能換現金；喝多少酒跟點數無關。以上是規劃中的規則，上線前可能調整。</p>
  </details>`}function uv(){const n=mT(la);return`<div class="stats gd-stats">
      <div><b>${Wn(n.each)}</b><span>每家每月多幾位別家帶來的客人</span></div>
      <div><b>$${Wn(n.sales)}</b><span>這些客人的消費</span></div>
      <div><b>$${Wn(n.gifts)}</b><span>要準備的獎品成本</span></div>
    </div>
    <p class="hint">${la.stores} 家店合起來，一個月有 ${Wn(n.total)} 人次從一家走到另一家。</p>`}const Oa=(n,t,e,i,s,o)=>`<label class="ml-sl"><span>${t}<b data-ml-out="${n}">${Wn(la[n])}${o}</b></span><input type="range" data-ml="est.${n}" data-unit="${o}" min="${e}" max="${i}" step="${s}" value="${la[n]}" aria-label="${t}"/></label>`;function FT(){var a;const n=uT(vt.guest),t=r=>{var l,c;return((l=vt.venues.find(f=>f.id===r))==null?void 0:l.name)||((c=vt.guest.log.find(f=>f.id===r))==null?void 0:c.name)||""},e=new Map;for(const r of n)e.set(`${r.from}|${r.to}`,(e.get(`${r.from}|${r.to}`)||0)+1);const i=r=>vt.venues.map(l=>`<option value="${l.id}"${l.id===r?" selected":""}>${O(l.name)}</option>`).join(""),s=(r,l,c,f="")=>`<div class="chips pick">${r.map((u,h)=>`<button class="chip${u===c?" on":""}" aria-pressed="${u===c}" data-act="${l}:${h}">${u}${f}</button>`).join("")}</div>`,o=vt.flash;return ps(Fn.venue)||(Fn.venue=(vt.venues.find(r=>r.mine)||vt.venues[1]).id),en.stops=en.stops.filter(ps),`<section class="gd-try">
    <h3>⚡ 今天位子空，放一批快閃票</h3>
    <div class="gd-form">
      <label class="full">哪一家<select data-ml="flash.venue">${i(Fn.venue)}</select></label>
    </div>
    <p class="ml-lb">什麼時段</p>${s(Gi.slots,"ml-slot",Fn.slot)}
    <p class="ml-lb">放幾張</p>${s(Gi.counts,"ml-count",Fn.count," 張")}
    <button class="btn primary wide" data-act="ml-flash">⚡ 放出快閃票，島上發光</button>
    ${o?`<div class="ml-live"><b>${O(((a=ps(o.venue))==null?void 0:a.name)||"")}</b><small>${O(o.slot)}・每張多 ${Gi.bonus} 點</small><em>${o.left?`剩 ${o.left}／${o.total} 張`:`${o.total} 張換完了`}</em>
      ${o.left?'<button class="btn" data-act="ml-rush">▶ 模擬客人來換</button>':""}</div>`:""}
  </section>
  <section class="gd-try">
    <h3>✈️ 找兩家店，合推一條航線</h3>
    <p class="ml-lb">照順序點三家</p>
    <div class="chips pick">${vt.venues.map(r=>{const l=en.stops.indexOf(r.id);return`<button class="chip${l>=0?" on":""}" aria-pressed="${l>=0}" data-act="ml-stop:${r.id}">${l>=0?`${l+1} `:""}${bs(r)} ${O(r.name)}</button>`}).join("")}</div>
    <div class="gd-form"><label class="full">航線名稱<input type="text" data-ml="route.name" maxlength="16" placeholder="例如：下班不回家" value="${O(en.name)}"/></label></div>
    <button class="btn primary wide" data-act="ml-route"${en.stops.length===Gs.stops?"":" disabled"}>${en.stops.length===Gs.stops?"✈️ 開航":`再選 ${Gs.stops-en.stops.length} 家`}</button>
    ${vt.route?`${fv()}<div class="cta-row"><button class="btn primary" data-act="ml-auto">▶ 看客人飛一趟</button><button class="btn" data-act="ml-poster">🖼 航線海報</button></div>`:""}
  </section>
  <section>
    <h3>🤝 誰把客人帶給誰</h3>
    ${e.size?`<ul class="ml-refs">${[...e].map(([r,l])=>{const[c,f]=r.split("|");return`<li><b>${O(t(c))}</b><i>→</i><b>${O(t(f))}</b><em>${l} 次</em></li>`}).join("")}</ul>
      <p class="hint">這是剛才試玩的那位客人走出來的。正式版每家店只看得到人數，看不到別家的客人名單。</p>`:'<p class="empty">先到「客人怎麼玩」點兩家店，這裡就會出現帶客紀錄。<br/><button class="btn primary" data-act="ml-auto">▶ 自動示範一晚</button></p>'}
  </section>
  <section class="gd-try">
    <h3>🧮 換成你的數字算算看</h3>
    ${Oa("stores","一起參加的店",3,30,1," 家")}
    ${Oa("guests","每家每月客人",50,3e3,50," 位")}
    ${Oa("pct","會走去另一家的比例",1,40,1,"%")}
    ${Oa("spend","一位客人平均消費",100,5e3,100," 元")}
    ${Oa("cost","一份獎品的成本",0,1e3,50," 元")}
    <div class="ml-est">${uv()}</div>
    <p class="hint">預設數字是舉例，不是預測。算法假設每家條件一樣、客人平均分到其他店，而且每人都換一份獎。</p>
  </section>
  <button class="btn primary wide" data-act="ml-tab:join">我的店也想參加 →</button>`}const td=()=>{var n;return`我想加入${Vn.name}！
店名／公司：${cn.name.trim()||"（請填）"}
類型：${((n=Yn[cn.venue])==null?void 0:n.label)||"產業夥伴（供應鏈、行銷、數位）"}
地點：${cn.area.trim()||"（請填）"}
想先提供：${cn.offer}`};function $T(){return`<section>
    <h3>🛫 ${ve.name}首航，找 ${ve.seats} 種店</h3>
    <ul class="ml-seats">${xr.map((n,t)=>`<li><button class="${cn.seat===n.id?"on":""}" data-act="ml-seat:${n.id}"><i>${t+1}</i><span>${bs(n)}</span><b>${O(n.name.replace("示範","").trim())}</b><small>建議出：${O(n.offer)}</small></button></li>`).join("")}</ul>
    <p class="hint">席位都還在招募。點一個，下面的訊息會幫你填好；店在別區也可以先報名。</p>
  </section>
  <section class="gd-try" id="ml-form">
    <h3>✍️ 三十秒寫好加入訊息</h3>
    <div class="gd-form">
      <label>店名或公司<input type="text" data-ml="join.name" maxlength="24" placeholder="你的店名或公司" value="${O(cn.name)}"/></label>
      <label>類型<select data-ml="join.venue">${rv(cn.venue)}<option value="partner"${cn.venue==="partner"?" selected":""}>產業夥伴（供應鏈、行銷、數位）</option></select></label>
      <label>在哪裡<input type="text" data-ml="join.area" maxlength="20" placeholder="例如：台北中山" value="${O(cn.area)}"/></label>
      <label class="full">願意先提供<select data-ml="join.offer">${hg.map(n=>`<option${n===cn.offer?" selected":""}>${O(n)}</option>`).join("")}</select></label>
    </div>
    <pre class="ml-msg">${O(td())}</pre>
    <div class="cta-row">
      <button class="btn primary big" data-act="ml-copy">① 複製訊息</button>
      <a class="btn big" href="${Vn.contact.url}" target="_blank" rel="noopener">② 到 Threads 私訊發起人 ↗</a>
    </div>
    <p class="hint">這裡不會送出或保存你填的資料，要自己貼到私訊。</p>
  </section>
  <button class="btn wide" data-act="ml-card">🎟 做一張邀請卡，找朋友的店一起來</button>`}function BT(){return`
  <p class="kicker">✈️ ${Xi.status}</p>
  ${NT()}
  <div class="ml-tabs" role="tablist">${Object.entries(av).map(([n,t])=>`<button role="tab" aria-selected="${n===Gn}" class="${n===Gn?"on":""}" data-act="ml-tab:${n}">${t}</button>`).join("")}</div>
  ${Le.region.id===ve.region?"":`<button class="btn wide ml-north" data-act="ml-north">🏝 到${ve.name}島，看店家亮起來</button>`}
  ${Xn?'<div class="ml-shared"><p>👀 這是別人分享的試玩島，店名是對方輸入的，不代表已加入商會。</p><div class="cta-row"><button class="btn" data-act="ml-mine">回到我的島</button><button class="btn" data-act="ml-keep">存成我的島</button></div></div>':""}
  ${Gn==="party"?CT({demo:vt,season:Er(),crowd:Ie,shared:Xn}):Gn==="owner"?FT():Gn==="join"?$T():OT()}
  <button class="link-btn guild-link" data-act="guild">🏮 回到${Vn.name}商會介紹 →</button>`}function HT(n,t){const[e,i]=n.dataset.ml.split(".");e==="est"?(la[i]=Number(n.value),t.querySelector(`[data-ml-out="${i}"]`).textContent=`${Wn(la[i])}${n.dataset.unit}`,t.querySelector(".ml-est").innerHTML=uv()):e==="add"?lr[i]=n.value:e==="flash"?Fn[i]=n.value:e==="route"?en[i]=n.value:(cn[i]=n.value,t.querySelector(".ml-msg").textContent=td())}function hv(n,t){const e=or(vt.guest).id,i=hT(vt,n);if(!i)return;vt=i.demo,On(),si={id:n,points:i.base+i.flash},i.flash&&t.toast(`⚡ 用掉一張快閃票，多 ${i.flash} 點`);const s=or(vt.guest);s.id!==e&&t.toast(`🎉 升等「${s.name}」：${s.perk}`,"badge"),i.route&&t.toast(`✈️ 走完「${vt.route.name}」，多 ${i.route} 點`,"badge"),(s.id!==e||i.route)&&ur(t)}function ur(n,t){n.world.neon?n.world.neon.fireworks(t):n.confetti()}function B0(n,t){var s;const e=++Zn;Gn="play",Wa(bc()),si=null,n.showIsland(),t(!0);let i=(s=vt.route)==null?void 0:s.stops.map(ps).filter(Boolean);if(!(i!=null&&i.length)){const o=new Set,a=[...vt.venues].sort((l,c)=>+!!c.mine-+!!l.mine),r={eat:0,drink:1,play:2};i=a.filter(l=>!o.has(l.venue)&&o.add(l.venue)).slice(0,3),i.sort((l,c)=>{var f,u;return(r[(f=Yn[l.venue])==null?void 0:f.slot]??3)-(r[(u=Yn[c.venue])==null?void 0:u.slot]??3)})}i.forEach((o,a)=>setTimeout(()=>{e===Zn&&(fi&&Pe({slider:(13+a*1.5)*60}),hv(o.id,n),t())},1300+a*2100))}function VT(n,t){const e=++Zn;n.showIsland();const i=()=>{var s;e!==Zn||!((s=vt.flash)!=null&&s.left)||(vt={...vt,flash:{...vt.flash,left:vt.flash.left-1}},On(),ur(n,vt.flash.venue),vt.flash.left||n.toast(`⚡ ${vt.flash.total} 張換完了`,"badge"),t(),setTimeout(i,650))};setTimeout(i,700)}function GT(n,t){const e=Er();if(!e)return;const i=++Zn,s=e.done.replace("{year}",Sc(e).year);n.showIsland(),ca=!0,fi&&e.id==="newyear"&&(fa=!0,Pe({slider:1079})),t();const o=document.createElement("div");o.className="ml-count",o.setAttribute("role","status"),document.body.append(o);let a=e.show;const r=()=>{if(i===Zn){if(a>0){o.innerHTML=`<b>${a--}</b>`,setTimeout(r,1e3);return}ca=!1,fa&&Pe({slider:1080}),o.classList.add("done"),o.innerHTML=`<strong>${s}</strong>`,wc(n.world),n.world.neon?n.world.neon.fireworks(null,3):n.confetti(),setTimeout(()=>o.remove(),4200)}};r()}function WT(n,t){var a;const e=++Zn;Ie={sim:yT(vt),min:Fi.from,done:!1},fa=!!fi,n.showIsland(),t(),(a=document.querySelector(".ml-crowd"))==null||a.closest("section").scrollIntoView({behavior:"smooth",block:"start"});let i={min:Ie.min,n:0};const s=()=>{const r=document.querySelector(".ml-crowd");r&&(r.innerHTML=ov(vt,Ie)),wc(n.world)},o=()=>{if(e!==Zn)return;const r=Ie.min;Ie.min=r+10,bT(Ie.sim,r,Ie.min).forEach((c,f)=>{var u;return(u=n.world.neon)==null?void 0:u.hop(c.from,c.to,f*.12)});const l=Object.values(rr(Ie.sim,Ie.min).here).reduce((c,f)=>c+f,0);if(l>i.n&&(i={min:Ie.min,n:l}),Ie.min>=Fi.to){Object.assign(Ie,{min:i.min,done:!0}),fi&&Pe({slider:i.min}),t();const c=rr(Ie.sim,Fi.to);n.toast(`🌃 模擬一晚：${c.out} 位客人，${c.multi} 位去了兩家以上`,"badge"),ur(n);return}fi&&Ie.min%30===0&&Pe({slider:Ie.min}),s(),setTimeout(o,360)};setTimeout(o,900)}function Nf(n,t,e,i){if(!n.world.neon)return n.toast(`先到${ve.name}島`);const s=++Zn,o=to.find(r=>r.id===e);cr=e,Ql=!0,n.showIsland(),t(),n.world.focusPair(e);const a=(r,l)=>setTimeout(()=>s===Zn&&r(),l);a(()=>n.world.neon.flyNext(),1700),a(()=>{const r=i?xT(vt):vt,l=r!==vt;vt=r,On(),t(),n.toast(l?`✈️ 跨島到${o.name}，多 ${zh.bonus} 點`:i?`✈️ 飛到${o.name}了，跨島點數一位客人一次`:`${o.icon} 八家全亮，就能開${o.name}`,"badge")},4200),a(()=>dv(n),7200)}function dv(n){var e;const t=Ie||ca||cr;(e=document.querySelector(".ml-count"))==null||e.remove(),Ie=null,ca=!1,cr=null,fa&&fi&&Pe({slider:lv.slider}),fa=!1,Ql&&(n.world.neon.flyBack(),n.world.focusPilot()),Ql=!1,t&&wc(n.world)}function XT(n,t,e,i){var s,o,a,r;if(Zn++,si=null,dv(e),n==="ml-show")return GT(e,i);if(n==="ml-crowd")return WT(e,i);if(n==="ml-peek")return Nf(e,i,to[0].id,!1);if(n==="ml-cross")return Nf(e,i,vt.next,!0);if(n==="ml-share")return JT(e);if(n==="ml-next")return vt=iv(vt,t),On(),e.toast(`🔓 下一座島：${(s=to.find(l=>l.id===vt.next))==null?void 0:s.name}`,"badge"),Nf(e,i,vt.next,!0);if(n==="ml-festfly")return vt=vT(vt,Er()),On(),B0(e,i);if(n==="ml-auto")return B0(e,i);if(n==="ml-rush")return VT(e,i);if(n==="ml-north")return location.reload();if(n==="ml-tab"){qu(t),i(!0);return}if(n==="ml-copy"){if(!cn.name.trim()||!cn.area.trim())return e.toast("先填店名和地點");(o=navigator.clipboard)==null||o.writeText(td()).then(()=>e.toast("已複製，到 Threads 私訊貼上"),()=>e.toast("這個瀏覽器不能自動複製，請長按上面的文字"));return}if(n==="ml-card")return qT(e);if(n==="ml-poster")return ZT(e);if(n==="ml-visit")hv(t,e);else if(n==="ml-season")vt={...vt,season:t===(((a=ev())==null?void 0:a.id)||"none")?null:t},On();else if(n==="ml-mine"||n==="ml-keep"){if(!Xn)return;n==="ml-mine"&&(vt=Xn.own),Xn=null,On(),n==="ml-keep"&&e.toast("已存成你的島")}else if(n==="ml-day")Wa({...vt.guest,day:vt.guest.day+Number(t)});else if(n==="ml-reset")Wa(bc());else if(n==="ml-slot")Fn.slot=Gi.slots[t];else if(n==="ml-count")Fn.count=Gi.counts[t];else if(n==="ml-flash"){vt=dT(vt,Fn),On(),e.showIsland(),i(),ur(e,Fn.venue),e.toast(`⚡ ${ps(Fn.venue).name} 放出 ${Fn.count} 張快閃票`);return}else if(n==="ml-stop")if(en.stops.includes(t))en.stops=en.stops.filter(l=>l!==t);else if(en.stops.length<Gs.stops)en.stops=[...en.stops,t];else return e.toast("一條航線三家，先取消一家");else if(n==="ml-route")vt=Jh(vt,en),On(),en.name="",en.stops=[],e.toast(`✈️ 「${vt.route.name}」開航`);else if(n==="ml-seat"){const l=xr.find(c=>c.id===t);if(!l)return;Object.assign(cn,{seat:l.id,venue:l.venue,offer:l.offer,area:cn.area||ve.area}),i(),(r=document.getElementById("ml-form"))==null||r.scrollIntoView({behavior:"smooth",block:"start"});return}else if(n==="ml-clear")vt=qh(),On();else if(n==="ml-add"){const l=pT(vt,lr);if(l.error)return e.toast(l.error);const c=fr()<ve.seats;vt=l.demo,lr.name="",On(),si=l.added,e.showIsland(),i(!0);const f=c&&fr()===ve.seats;ur(e,f?null:l.added.id),e.toast(f?`🎆 ${ve.seats} 家全亮，${ve.name}準備首航`:`💡 「${l.added.name}」亮了`,f?"badge":void 0);return}else if(n==="ml-black")Wa({...vt.guest,black:!0}),e.confetti(),e.openModal(`<div class="ml-reveal black"><small>${Xi.name}</small><b>黑卡</b><p>不販售，只有會員老闆能推薦。</p></div>`);else if(n==="ml-redeem"){const l=Nh.find(u=>u.id===t),c=fT(vt.guest,t);if(!l||c===vt.guest)return;Wa(c),e.confetti();let f="";if(t==="mystery"){const u=new Set(c.log.map(v=>v.id)),h=vt.venues.filter(v=>!u.has(v.id)),d=h.length?h:vt.venues,g=d[Math.floor(Math.random()*d.length)];f=`<p class="to">今晚飛往<br/><strong>${bs(g)} ${O(g.name)}</strong></p>`}e.openModal(`<div class="ml-reveal"><small>${Xi.name}・試玩兌換</small><span>${l.icon}</span><b>${O(l.name)}</b>${f||`<p>${O(l.text)}</p>`}<p class="fine">示範畫面，不能到店使用</p></div>`)}i()}function ed(n,t,e){const o=document.createElement("canvas");o.width=1080,o.height=1350;const a=o.getContext("2d"),r=a.createLinearGradient(0,0,1080,1350);return r.addColorStop(0,"#14102e"),r.addColorStop(.6,"#3f2468"),r.addColorStop(1,"#a83a66"),a.fillStyle=r,a.fillRect(0,0,1080,1350),a.textBaseline="middle",a.textAlign="center",a.fillStyle="#e8412c",no(a,120,112,56),a.fill(),a.fillStyle="#fff",a.font=`900 58px ${te}`,a.fillText("呷",120,116),a.textAlign="left",a.font=`900 46px ${te}`,a.fillText(ri.name,200,112),Fe(a,n,70,262,940,72,40),a.fillStyle="#ffd23f",Fe(a,t,72,338,936,38,24),ra(a,70,420,940,660,44),a.fillStyle="#fffaf0",a.fill(),ra(a,70,420,940,120,44),a.fillStyle="#e8412c",a.fill(),a.fillRect(70,490,940,50),a.fillStyle="#fff",a.font=`900 42px ${te}`,Fe(a,e,116,482,848,42,26),{c:o,ctx:a,W:1080}}function nd(n,t,e,i){n.textAlign="center",n.fillStyle="#fff",Fe(n,e,t/2,1172,t-140,40,24),n.fillStyle="rgba(255,255,255,.75)",Fe(n,i,t/2,1262,t-140,26,18)}function jT(n){const{c:t,ctx:e,W:i}=ed(`一起點亮${ve.name}`,`${Vn.name}商會${Vn.status}，首航找 ${ve.seats} 種店`,`✈ ${Xi.name}・邀請登機`);return e.fillStyle="#8a7a6a",e.font=`800 30px ${te}`,e.fillText("邀請人",116,600),e.fillStyle="#1d2433",Fe(e,n,116,668,i-232,72,36),e.strokeStyle="#d9cdb8",e.lineWidth=4,e.setLineDash([14,12]),e.beginPath(),e.moveTo(100,744),e.lineTo(i-100,744),e.stroke(),e.setLineDash([]),ai.points.forEach((s,o)=>{const a=116+o*290;e.fillStyle="#8a7a6a",e.font=`800 30px ${te}`,e.fillText(`第 ${o+1} 家`,a,806),e.fillStyle="#e8412c",e.font=`900 72px ${te}`,e.fillText(`+${s}`,a,874)}),e.fillStyle="#1d2433",Fe(e,"客人多走一家店，點數就更多；",116,966,i-232,38,24),Fe(e,"各店用離峰空位當獎品，互相帶客。",116,1020,i-232,38,24),nd(e,i,"打開連結，把你的店名放進去，看島亮起來","規劃中的試玩版，規則和獎品上線前可能調整"),t}function qT(n){const t=cn.name.trim();if(!t)return n.toast("先在上面填店名或公司，會寫在卡片上");const e=ws("miles"),i=`${t}邀你一起玩「${Xi.name}」：客人多走一家店，大家都多一位客人。`;wr(n,{heading:"🎟 邀請朋友的店一起來",canvas:jT(t),file:`${Xi.name}邀請卡`,msg:`${i}
👉 放上你的店名試玩：${e}`,link:e,lineText:i,note:"卡片上的邀請人，用的是你填的店名或公司。"})}function YT(){const n=ar(vt.route.season),{c:t,ctx:e,W:i}=ed(`${n?`${n.icon} `:""}${vt.route.name}`,n?`${ve.name}・${n.name}限定，只開 ${sv(n)}`:`${ve.name}・三家店合推的一晚`,`✈ ${Xi.name}・${n?"節日限定航線":"聯名航線"}`),s=vt.route.stops.map(ps);s.forEach((a,r)=>{const l=630+r*128;r&&(e.fillStyle="#d9cdb8",e.fillRect(149,l-86,6,44)),e.beginPath(),e.arc(152,l,40,0,Math.PI*2),e.fillStyle="#ffe9b0",e.fill(),e.textAlign="center",e.fillStyle="#1d2433",e.font=`40px ${te}`,e.fillText(bs(a),152,l+3),e.textAlign="left",Fe(e,a.name,220,l,i-336,52,28)}),e.fillStyle="#e8412c",Fe(e,`三家走完，再多 ${Jl(vt.route)} 點`,116,1022,i-232,40,24);const o=s.some(a=>{var r;return((r=Yn[a.venue])==null?void 0:r.slot)==="drink"||a.venue==="club"});return nd(e,i,"你也來組一條航線",`${o?"喝酒不開車，未滿 18 歲不能喝酒・":""}試玩示意，店家與獎品以正式公告為準`),t}function ZT(n){if(!vt.route)return;const t=vt.route.stops.map(s=>ps(s).name).join(" → "),e=ws("miles"),i=`✈️ 聯名航線「${vt.route.name}」試玩：${t}`;wr(n,{heading:"🖼 聯名航線海報",canvas:YT(),file:`聯名航線-${vt.route.name}`,msg:`${i}
👉 換你組一條：${e}`,link:e,lineText:i,note:"這是試玩示意圖。要用真的店名對外發布，先取得那幾家店同意。"})}function KT(n){const t=Er(),{c:e,ctx:i,W:s}=ed(`${t?`${t.icon} `:""}${ve.name}亮了 ${fr()} 家`,"打開連結，看同一座島",`✈ ${Xi.name}・一起玩這座島`);return n.slice(0,5).forEach((o,a)=>{const r=612+a*88;i.textAlign="center",i.fillStyle="#1d2433",i.font=`46px ${te}`,i.fillText(bs(o),146,r+3),i.textAlign="left",Fe(i,o.name,206,r,s-330,46,26)}),n.length>5&&(i.fillStyle="#e8412c",Fe(i,`還有 ${n.length-5} 家在島上`,116,1040,s-232,34,22)),nd(i,s,"把你的店也點亮","試玩示意，不代表店家已加入商會"),e}function JT(n){const t=vt.venues.filter(s=>s.mine);if(!t.length)return n.toast("先到「客人怎麼玩」點亮一家店");const e=ws("miles",`i.${wT(vt)}`),i=`${ve.name}島亮了 ${fr()} 家，一起來玩（試玩版）`;wr(n,{heading:"🔗 分享這座島",canvas:KT(t),file:`${ve.name}島`,msg:`${i}
👉 ${e}`,link:e,lineText:i,note:"拿到連結的人都看得到這些店名；對方改了，不會動到你的島。要用真的店名對外發布，先取得那幾家店同意。"})}const QT=[1,2,3,4,5,6,0],tA=["日","一","二","三","四","五","六"],eA=[[90,"早餐"],[360,"午餐"],[540,"下午茶"],[750,"晚餐"],[1020,"宵夜"],[1230,"深夜"]],nA={overview:`${Le.region.area}總覽`,arc:"呷飽航路",finder:"幫我挑",flows:"大家的足跡",passport:"我的護照",event:"活動島",tonight:"今晚攻略",guild:"華娛樂商會",miles:"華娛里程"};function iA({stage:n,world:t}){const e=document.getElementById("ui"),i=Object.keys(fs).filter(I=>fs[I].dot&&Ne.some(M=>M.city===I)).map(I=>fs[I]);e.innerHTML=`
  <header class="topbar">
    <button class="brand" data-act="home" aria-label="回到總覽">
      <span class="logo"><b>呷</b></span>
      <span class="bt"><b>${ri.name}</b><small>${Le.region.tag}</small></span>
    </button>
    <button class="region-chip" data-act="regions" title="換一區逛逛" aria-label="目前在${Le.region.name}，換一區逛逛"><span>📍</span><b>${Le.region.name}</b><i>▾</i></button>
    <span class="slogan">${ri.slogan}</span>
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
      <div class="days">${QT.map(I=>`<button data-act="day:${I}" data-day="${I}">${tA[I]}</button>`).join("")}</div>
      <div class="tb-now"><b class="tb-time"></b><span class="tb-period"></span></div>
      <div class="tb-btns">
        <button class="tb-play" data-act="play" title="縮時播放一天">▶</button>
        <button class="tb-live" data-act="live" title="回到現在">現在</button>
      </div>
    </div>
    <div class="tb-track">
      <input class="tb-range" type="range" min="0" max="1439" step="5" aria-label="一天中的時間"/>
      <div class="tb-ticks">${eA.map(([I,M])=>`<span style="left:${I/1439*100}%">${M}</span>`).join("")}</div>
    </div>
  </div>
  <div class="maplegend">
    <b>地圖怎麼看</b>
    <span><i class="arc"></i>光弧＝此刻的人流</span>
    <span><i class="dot" style="background:#ff6b5b"></i><i class="dot" style="background:#ffcf3f"></i><i class="dot" style="background:#a78bfa"></i><i class="dot" style="background:#38bdf8"></i>光點顏色＝怎麼找到店</span>
    <span>${i.map(I=>`<i class="dot" style="background:${I.dot}"></i>`).join("")}名牌圓點＝${i.map(I=>I.short).join("、")}</span>
  </div>
  <div class="toasts" aria-live="polite"></div>
  <div class="modal-root"></div>`;const s=me(".panel",e),o=me(".pb",e),a=me(".ph-title",e),r=me(".timebar",e),l=me(".tb-range",e),c=me(".toasts",e),f=me(".modal-root",e),u=matchMedia("(max-width: 760px)"),h=()=>u.matches;let d="peek";function g(){document.body.classList.toggle("is-mobile",h()),h()?(r.parentElement!==s&&s.insertBefore(r,o),b(d,!1)):(r.parentElement!==e&&e.insertBefore(r,me(".maplegend",e)),s.style.transform=""),requestAnimationFrame(m)}let v=!1;function m(){const I=h(),M=Math.max(me(".topbar",e).getBoundingClientRect().bottom,I?me(".dock",e).getBoundingClientRect().bottom:0)+4;let y=0,U;I?U=Math.max(0,Math.min(innerHeight*.6,innerHeight-s.getBoundingClientRect().top)):(y=s.classList.contains("folded")?0:s.getBoundingClientRect().right,U=Math.max(0,innerHeight-r.getBoundingClientRect().top)),(n.setInsets(y,U,M)||!v)&&t.refit(!v),v=!0}u.addEventListener("change",g),window.addEventListener("resize",()=>requestAnimationFrame(m));function p(I){const M=s.offsetHeight,y=I==="min"?148:I==="full"?M:Math.min(M,innerHeight*.44);return Math.max(0,M-y)}function b(I,M=!0){d=I,s.classList.toggle("anim",M),s.style.transform=`translateY(${p(I)}px)`,s.dataset.sheet=I,setTimeout(m,M?320:0)}let _=null,x=!1;const P=me(".grab",e),T=I=>{var M;h()&&(_={y:I.clientY,t0:p(d),moved:!1},s.classList.remove("anim"),(M=P.setPointerCapture)==null||M.call(P,I.pointerId))};P.addEventListener("pointerdown",T),me(".ph",e).addEventListener("pointerdown",I=>{I.target.closest("button")||T(I)}),window.addEventListener("pointermove",I=>{if(!_)return;const M=I.clientY-_.y;Math.abs(M)>4&&(_.moved=!0);const y=Math.max(0,Math.min(s.offsetHeight-120,_.t0+M));s.style.transform=`translateY(${y}px)`}),window.addEventListener("pointerup",I=>{if(!_)return;const M=_;if(_=null,!M.moved)return;const y=M.t0+(I.clientY-M.y),U=["full","peek","min"].map(J=>[J,Math.abs(p(J)-y)]);U.sort((J,ut)=>J[1]-ut[1]),b(U[0][0]),x=!0,setTimeout(()=>x=!1,50)});let A=null;function C(I,{cls:M=""}={}){E();const y=Na(`<div class="modal ${M}"><div class="mbg"></div><div class="mcard" role="dialog" aria-modal="true"><button class="mx" aria-label="關閉">×</button>${I}</div></div>`);f.appendChild(y),requestAnimationFrame(()=>y.classList.add("in"));const U=()=>{(A==null?void 0:A.wrap)===y&&(y.classList.remove("in"),setTimeout(()=>y.remove(),250),A=null)};return y.querySelector(".mbg").addEventListener("click",U),y.querySelector(".mx").addEventListener("click",U),A={wrap:y,close:U},{el:y.querySelector(".mcard"),close:U}}function E(){A==null||A.close()}async function S(){const{MAP_W:I,MAP_H:M,COUNTY_PATHS:y,HSR_POINTS:U,TRA_POINTS:J,LABEL_XY:ut}=await Tv(async()=>{const{MAP_W:ht,MAP_H:wt,COUNTY_PATHS:Ct,HSR_POINTS:Ht,TRA_POINTS:Rt,LABEL_XY:Xt}=await import("./taiwan-map-Z7OpFbCl.js");return{MAP_W:ht,MAP_H:wt,COUNTY_PATHS:Ct,HSR_POINTS:Ht,TRA_POINTS:Rt,LABEL_XY:Xt}},[]),st=Le.region.id,kt=ht=>Ac.find(wt=>wt.counties.includes(ht)),At=Object.entries(y).map(([ht,wt])=>{var Xt;const Ct=kt(ht),Ht=(Ct==null?void 0:Ct.open)&&!((Xt=Ct.later)!=null&&Xt.includes(ht)),Rt=`tw-c r-${(Ct==null?void 0:Ct.id)||"none"}${Ht?" open":""}${(Ct==null?void 0:Ct.id)===st?" here":""}`;return`<path d="${wt}" class="${Rt}"${Ht&&Ct.id!==st?` data-act="region:${Ct.id}"`:""}><title>${O(ht)}</title></path>`}).join(""),_t=Ac.map(ht=>{const[wt,Ct]=ut[ht.id];return`<g class="tw-l${ht.open?"":" soon"}${ht.id===st?" here":""}" transform="translate(${wt} ${Ct})"><text>${O(ht.name)}</text>${ht.id===st?'<text class="me" y="22">● 你在這</text>':ht.open?`<text class="n" y="21">${ht.islands.length} 座島</text>`:'<text class="n" y="21">準備中</text>'}</g>`}).join(""),Qt=Ac.map(ht=>{const wt=ht.open?O(ht.sub):`${O(ht.tag)}・準備中`;return`<button class="rg-btn${ht.id===st?" here":""}" ${ht.open?`data-act="region:${ht.id}"`:"disabled"}><b>${O(ht.name)}</b><small>${wt}</small>${ht.id===st?"<em>你在這</em>":""}</button>`}).join("");C(`
      <div class="regions">
        <h2>換一區逛逛</h2>
        <div class="rg-body">
          <svg class="tw-map" viewBox="0 0 ${I} ${M}" role="img" aria-label="台灣分區地圖">
            ${At}
            <polyline class="tw-tra" points="${J}" />
            <polyline class="tw-hsr" points="${U}" />
            ${_t}
          </svg>
          <div class="rg-side">
            <div class="rg-list">${Qt}</div>
            <p class="rg-lines"><span><i class="hsr"></i>高鐵</span><span><i class="tra"></i>台鐵</span>跨區航線（示意）</p>
            <p class="sub small">換區會直接換到那一區的總覽，重新讀取那一區的島和店家。澎湖、金門、馬祖等離島這次還沒收進來。</p>
          </div>
        </div>
      </div>`,{cls:"wide region-modal"})}function L(I,M=""){const y=Na(`<div class="toast ${M}">${O(I)}</div>`);c.appendChild(y),requestAnimationFrame(()=>y.classList.add("in")),setTimeout(()=>{y.classList.remove("in"),setTimeout(()=>y.remove(),300)},2800)}function H(){const I=Na('<div class="confetti"></div>'),M=["#ff6b4a","#ffcf3f","#34d399","#38bdf8","#f472b6","#a78bfa"];for(let y=0;y<46;y++){const U=document.createElement("i");U.style.left=`${Math.random()*100}%`,U.style.background=M[y%M.length],U.style.animationDelay=`${Math.random()*.4}s`,U.style.animationDuration=`${1.6+Math.random()*1.2}s`,U.style.setProperty("--r",`${(Math.random()-.5)*720}deg`),U.style.setProperty("--x",`${(Math.random()-.5)*160}px`),I.appendChild(U)}e.appendChild(I),setTimeout(()=>I.remove(),3200)}function $(I,M){const y=sr().size,U=Na(`<div class="stampfx"><div class="stamp"><small>呷飽島</small><b>${O(ce(I.island))}</b><span>已呷</span><em>${vs(mi())}</em></div></div>`);e.appendChild(U),setTimeout(()=>U.classList.add("out"),1500),setTimeout(()=>U.remove(),2100),setTimeout(()=>L(M?`🏝 集到「${ce(I.island)}」島章！（${y}/${Ne.length}）`:`📍 打卡成功：${I.name}`),600),M&&H()}let F=null;const q={world:t,go:Re,openModal:C,toast:L,confetti:H,stampFx:$,showIsland:()=>h()&&b("peek"),clearIsland:()=>h()&&b("min"),hasModal:()=>!!A,mow:()=>mi(),rain:()=>ct.rain,onPick(I,M,y={}){F={shop:I,via:M,oracle:!!y.oracle}},checkin:(I,M)=>L0(q,I,M),presetVia:I=>(F==null?void 0:F.shop)===I?F.via:null,oracleFor:I=>!!((F==null?void 0:F.shop)===I&&F.oracle)},G=Yl("finder",{}),k={...ml};for(const I of Object.keys(ml))G[I]!=null&&(k[I]=G[I]);k.kind!=="play"&&(k.kind="eat"),ql[k.range]||(k.range=ml.range),k.cats=[].concat(k.cats).filter(I=>(k.kind==="play"?Oh:dg).includes(I)),mn[k.from]||(k.from=ml.from);let N=null;function dt(I=null){I&&mn[I]&&Uf(`from=${I}`),ct.slider<660&&(B(),Pe({live:!1,slider:780}),L("🌃 時間撥到晚上 7 點")),Re("tonight")}function K(I){const[M,y]=I.dataset.q.split(":");M==="kind"?(k.kind!==y&&(k.cats=[]),k.kind=y):M==="range"?k.range=y:M==="cat"?y==="all"?k.cats=[]:k.cats=k.cats.includes(y)?k.cats.filter(U=>U!==y):[...k.cats,y]:M==="from"?k.from=I.value:M==="sureOpen"&&(k.sureOpen=I.checked),Zl("finder",{...k}),C0(),M==="from"&&t.markIsland(k.from),$t()}let Y="";function Lt(){return{mow:mi(),minutes:xl(),rain:ct.rain,slider:ct.slider,baseDay:ct.baseDay,flowMode:ct.flowMode,flowChannel:ct.flowChannel,mobile:h()}}function $t(){var st;const I=Lt();let M,y=nA[ct.view]||"";switch(ct.view){case"island":M=JE(ct.id,I),y=`${ce(ct.id)}島`;break;case"event":M=t3(I);break;case"arc":M=R3(ct.id,I),y=`${ce(ct.id)}篇`;break;case"shop":M=e3(ct.id,I),y=((st=we(ct.id))==null?void 0:st.name)||"";break;case"finder":N=r3(k,I),M=l3(I,k,N),t.setCustomFlows(c3(k,N));break;case"tonight":M=K3(I),t.setCustomFlows(J3());break;case"guild":M=oT();break;case"miles":M=BT(),wc(t);break;case"flows":M=s3(I);break;case"passport":M=U3();break;default:M=Wh(I)}const U=`${ct.view}|${ct.id}`,J=U===Y,ut=o.scrollTop;o.innerHTML=M,o.scrollTop=J?ut:0,Y=U,a.textContent=y,pt(I),s.dataset.view=ct.view,me(".ph-back",e).hidden=ct.view==="overview",ct.view==="overview"&&Wt(),Rf(".dk",e).forEach(kt=>kt.classList.toggle("on",kt.dataset.act===ct.view)),e.classList.toggle("show-legend",ct.view==="overview"||ct.view==="flows")}let nt="";function pt(I){const M=ct.view==="arc"?w3(ct.id,I):null,y=M?`${ct.id}|${M.map(U=>U.key+U.state).join(",")}`:"";y!==nt&&(nt=y,t.setArcRoute(M?Pn[ct.id].island:null,M))}let Tt=null;function bt(){Tt||(Tt=setTimeout(()=>{Tt=null;const I=document.activeElement;I&&o.contains(I)&&(I.tagName==="SELECT"||I.tagName==="INPUT")||$t()},200))}const St=[];for(let I=0;I<5;I++){const M=f0(mi());M&&St.push(M)}function Wt(I=null){const M=me("#feed",o);if(M){if(I){const y=Na(T0(I));if(!y)return;for(y.classList.add("new"),M.prepend(y);M.children.length>6;)M.lastElementChild.remove();return}M.innerHTML=St.slice(0,6).map(T0).join("")}}setInterval(()=>{if(document.hidden)return;const I=f0(mi());I&&(St.unshift(I),St.length=Math.min(St.length,12),ct.view==="overview"&&Wt(I))},4200);let zt=!1,re=0,qt=null;function le(){const I=xl(),M=yg(I);me(".ck-time",e).textContent=ui(I),me(".ck-day",e).textContent=`${vs(mi()).slice(0,2)}${ct.live?"・現在":""}`,me(".clock",e).classList.toggle("is-live",ct.live),me(".tb-time",e).innerHTML=`<span class="tb-day">${Ya[ct.baseDay]}${ct.slider>=1080?"深夜":""} </span>${ui(I)}`,me(".tb-period",e).textContent=`${M.icon} ${M.name}`,qt==null&&document.activeElement!==l&&(l.value=ct.slider),Rf(".days button",e).forEach(y=>y.classList.toggle("on",Number(y.dataset.day)===ct.baseDay)),me(".tb-live",e).classList.toggle("on",ct.live),me(".tb-play",e).classList.toggle("on",zt),me(".tb-play",e).textContent=zt?"❚❚":"▶",me(".wx-ic",e).textContent=ct.rain?"🌧":"☀️",me(".wx-tx",e).textContent=ct.rain?"下雨":"晴天",document.body.classList.toggle("night",I>=1110||I<330)}l.addEventListener("input",()=>{B(),qt=Number(l.value)});function B(){zt&&(zt=!1,le())}function Q(I,M){var J,ut,st,kt,At;const[y,U]=I.split(":");if(y.startsWith("ml-")){y==="ml-tab"&&h()&&b(U==="play"||U==="party"?"peek":"full"),XT(y,U,q,_t=>{ct.view==="miles"&&($t(),_t&&(o.scrollTop=0),ot())});return}switch(y){case"home":Re("overview");break;case"regions":S();break;case"region":U===Le.region.id?E():Ev(U);break;case"back":ld();break;case"fold":s.classList.toggle("folded"),document.body.classList.toggle("panel-folded",s.classList.contains("folded")),setTimeout(m,320);break;case"sheet":if(x)break;b(d==="full"?"min":d==="min"?"peek":"full");break;case"live":B(),Pe({live:!0}),L("回到台北現在時間");break;case"cond":o3(),$t();break;case"dinner":B(),Pe({live:!1,slider:750}),L("🍲 時間撥到 18:30 晚餐時段");break;case"rain":wv(!ct.rain),L(ct.rain?"☔ 下雨了：「幫我挑」會把戶外的地方往後排":"☀️ 雨停了");break;case"play":zt=!zt,re=0,zt&&L("⏩ 縮時播放：看一天的島怎麼醒來、熱鬧、打烊"),le();break;case"day":B(),Pe({baseDay:Number(U),live:!1});break;case"finder":{const _t=ct.view==="shop"?(J=we(ct.shopId))==null?void 0:J.island:ct.view==="island"?ct.id:null;_t&&mn[_t]&&(k.from=_t),C0(),Re("finder"),t.markIsland(k.from);break}case"tonight":{const _t=ct.view==="shop"?(ut=we(ct.shopId))==null?void 0:ut.island:ct.view==="island"?ct.id:null;dt(_t);break}case"ny-show":Vh(q);break;case"ny-plan":B(),Pe({live:!1,baseDay:VE()??ct.baseDay,slider:840}),Wu(),Re("tonight"),L("🌃 時間撥到 12/31 晚上 8 點");break;case"tn-start":B(),U==="now"?Pe({live:!0}):Pe({live:!1,slider:Number(U)}),Wu(),$t();break;case"tn-set":Uf(U),$t();break;case"tn-swap":W3(Number(U))||L("這一站附近沒有別家可以換了"),$t();break;case"tn-again":G3(),$t();break;case"tn-share":Q3(q);break;case"guild":Re("guild");break;case"miles":qu(U),Re("miles");break;case"gd-try":sT(),$t(),(st=me(".gd-result",e))==null||st.scrollIntoView({behavior:"smooth",block:"start"});break;case"gd-share":aT(q);break;case"more-picks":a3(),$t(),(kt=me(".results",e))==null||kt.scrollIntoView({block:"start"});break;case"dice":p3(q);break;case"poe":{const _t=ct.view==="shop"?we(ct.shopId):null,Qt=(_t==null?void 0:_t.island)||(ct.view==="island"?ct.id:null);let ht=_t!=null&&_t.real?[_t.id]:nr(mi(),{island:Qt}).map(wt=>wt.id);ht.length||(ht=nr(mi()).map(wt=>wt.id)),ht.length?Df(q,ht):L("這個時間查不到有開的店，把時間往白天拉再問神明");break}case"poe-shop":Df(q,[ct.shopId]);break;case"poe-top":N!=null&&N.list.length&&Df(q,Xh(N).slice(0,3).map(_t=>_t.shop.id));break;case"flows":Re("flows");break;case"passport":Re("passport");break;case"checkin":L0(q,ct.shopId);break;case"share":_3(q,ct.shopId);break;case"crew":b3(q,ct.shopId);break;case"flowmode":ct.flowMode=U,ms("flows"),$t();break;case"arc-ep":L3(q,ct.id,U);break;case"arc-pick":{const _t=Pn[ct.id];if(!_t)break;Ds(_t.island,{kind:"all"}),Ds(_t.island,{cat:U}),Re("island",_t.island),requestAnimationFrame(()=>{var Qt;return(Qt=me(".places",e))==null?void 0:Qt.scrollIntoView({block:"start"})});break}case"to-places":Re("island",U),requestAnimationFrame(()=>{var _t;return(_t=me(".places",e))==null?void 0:_t.scrollIntoView({block:"start"})});break;case"arc-reset":D3(q,ct.id);break;case"arc-card":Pn[ct.id]&&$g(q,Pn[ct.id],{celebrate:!1});break;case"pl-kind":Ds(ct.id,{kind:U}),$t();break;case"pl-cat":{const _t={cat:U};(At=me(`[data-act="pl-cat:${U}"]`,e))!=null&&At.classList.contains("on")&&(_t.cat=""),Ds(ct.id,_t),$t();break}case"pl-open":Ds(ct.id,{open:!M.classList.contains("on")}),$t();break;case"pl-more":Ds(ct.id,{shown:Rf(".pl",e).length+20}),$t();break;case"undo-checkin":CE(),L("已刪除最後一筆打卡");break}}e.addEventListener("click",I=>{const M=I.target.closest("[data-go],[data-act],[data-ch],[data-q]");if(!(!M||!e.contains(M)||M.tagName==="SELECT"||M.tagName==="INPUT"))if(M.dataset.go){const[y,U]=M.dataset.go.split(":");Re(y,U)}else M.dataset.ch?(ct.flowChannel=ct.flowChannel===M.dataset.ch?null:M.dataset.ch,t.flows.setChannel(ct.flowChannel),$t(),ct.flowChannel&&L(`只看「${M.textContent.replace(/\d+%$/,"").trim()}」的光點`)):M.dataset.q?K(M):M.dataset.act&&Q(M.dataset.act,M)}),e.addEventListener("change",I=>{const M=I.target.closest("[data-q]");M&&K(M),I.target.matches("[data-tn-from]")&&(Uf(`from=${I.target.value}`),I.target.blur(),$t(),t.focusIsland(I.target.value))}),e.addEventListener("input",I=>{I.target.matches("[data-gd]")&&nT(I.target),I.target.matches("[data-ml]")&&HT(I.target,o);const M=I.target.closest("[data-pl-q]");!M||ct.view!=="island"||(Ds(ct.id,{q:M.value}),me(".pl-body",e).innerHTML=Eg(ct.id,Lt()))}),window.addEventListener("keydown",I=>{I.key==="Escape"&&(A?E():ct.view!=="overview"&&ld())}),as("nav",({view:I})=>{E(),I!=="overview"&&Hu(q),I==="miles"?LT():DT(),$t(),h()?b(["passport","tonight","guild"].includes(I)||I==="miles"&&!RT()?"full":"peek"):s.classList.contains("folded")&&I!=="overview"&&Q("fold"),I==="tonight"&&t.focusIsland(_a()),ot()}),as("arc-pin",I=>{const M=me(`#ep-${I}`,o);M&&(h()&&b("full"),M.scrollIntoView({behavior:"smooth",block:"start"}),M.classList.remove("flash"),M.offsetWidth,M.classList.add("flash"))}),as("neon",I=>Q(`ml-visit:${I}`)),as("time",()=>{le(),ct.view!=="miles"&&bt()}),as("passport",()=>{const I=ir().checkins.length,M=me(".dk-n",e);M.hidden=!I,M.textContent=I,t.setTrail(ir().checkins.slice(-14).map(y=>y.shop)),$t()});const xt=Le.region.id===j0;function ot(){const I=ct.view,M=Le.region.id,y=I==="shop"||I==="island"||I==="arc"?`#${I}-${ct.id}`:I==="tonight"?`#tonight${U0()?`-${U0()}`:xt?"":`-r.${M}`}`:I==="guild"?xt?"#guild":`#guild-${M}`:I==="miles"?PT():I==="event"?xt?"#event":`#event-${M}`:xt?"":`#region-${M}`;location.hash!==y&&history.replaceState(null,"",y||location.pathname+location.search)}function Mt(){const I=/^#(shop|island|arc|vote|event|region|tonight|guild|miles|countdown)(?:[-=](.*))?$/.exec(location.hash);if(!I)return!1;const[,M,y=""]=I;if(M==="shop"&&we(y))Re("shop",y);else if(M==="island"&&y)Re("island",y);else if(M==="arc"&&Pn[y])Re("arc",y);else if(M==="event")Re("event","event");else if(M==="guild")Re("guild");else{if(M==="countdown")return jE(q);if(M==="miles")qu(y),Re("miles");else if(M==="tonight"){const U=X3(y);U?(Pe({live:!1,...U}),Re("tonight")):dt()}else{if(M==="region")return!1;if(M==="vote")M3(q,y.split(/[.,]/).filter(Boolean));else return!1}}return!0}function Ot(){var ut;if(Mt()||Yl("seenIntro",!1))return;const M=xl(),y=M>=120&&M<360,{el:U,close:J}=C(`
      <div class="intro">
        <p class="kicker">${ri.sub}</p>
        <h2>歡迎上島，${ri.slogan}！</h2>
        <ul>
          <li><span>🏝</span><p><b>一座島＝一個生活圈</b>點島就飛過去，看島上的真實店家現在有沒有開、怎麼去。</p></li>
          <li><span>🧭</span><p><b>光弧是大家的足跡（示範）</b>從住的島出發去吃東西；光點顏色是「怎麼找到這家店」的。</p></li>
          <li><span>🎯</span><p><b>不知道吃什麼？</b>「幫我挑」從真實店家裡挑，把理由攤開給你看；也可以擲骰、擲筊交給天意。</p></li>
          <li><span>⏰</span><p><b>拉下面的時間軸</b>看島從早餐、午餐一路熱鬧到宵夜；按 ▶ 縮時播放一整天。</p></li>
        </ul>
        ${y?'<p class="sub">現在是半夜，大部分的店都打烊了，可以把時間拉到晚餐時段看看最熱鬧的樣子。</p>':""}
        <div class="cta-row center">
          <button class="btn primary big" data-start>開始逛 →</button>
          ${y?'<button class="btn big" data-dinner>直接看晚餐時段</button>':""}
        </div>
        <p class="sub small">標「真實店家」的實際存在；標「示範」的店家、人潮與留言是虛構的。</p>
      </div>`,{cls:"wide intro-modal"});U.querySelector("[data-start]").addEventListener("click",J),(ut=U.querySelector("[data-dinner]"))==null||ut.addEventListener("click",()=>{Pe({live:!1,slider:750}),J()}),Zl("seenIntro",!0)}return g(),le(),$t(),ms("passport",null),XE(q,$t),{intro:Ot,update(I){if(qt!=null&&(Pe({live:!1,slider:qt}),qt=null),zt&&(re+=I,re>=.125)){const M=Math.max(1,Math.round(re*32));re=0;let y=ct.slider+M,U=ct.baseDay;y>1439&&(y-=1440,U=(U+1)%7),Pe({live:!1,slider:y,baseDay:U})}}}}async function oA({loader:n,bar:t,msg:e,mobile:i}){Pe({live:!0});const s=DM(document.getElementById("stage"),{mobile:i}),o=await wE(s,{mobile:i,onProgress(f,u){t.style.width=`${Math.round(f*100)}%`,e.textContent=f<1?`正在蓋：${u}`:"開店囉！"}}),a=iA({stage:s,world:o}),r=new dM;let l=0;function c(f){var u;l+=f,(u=a.update)==null||u.call(a,f),s.update(f),o.update(f,l),s.render()}s.renderer.setAnimationLoop(()=>c(Math.min(r.getDelta(),.1))),setInterval(()=>{ct.live&&!document.hidden&&Pe({})},3e4),requestAnimationFrame(()=>{var f;n.classList.add("done"),setTimeout(()=>n.remove(),900),(f=a.intro)==null||f.call(a)})}export{oA as boot};
