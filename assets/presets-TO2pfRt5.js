var ac=Object.defineProperty;var oc=(i,e,t)=>e in i?ac(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var re=(i,e,t)=>oc(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wa="169",i0={ROTATE:0,DOLLY:1,PAN:2},s0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lc=0,to=1,cc=2,cl=1,hl=2,un=3,In=0,Tt=1,fn=2,Ln=0,gi=1,no=2,io=3,so=4,ul=5,Vn=100,hc=101,uc=102,fc=103,dc=104,pc=200,zi=201,mc=202,gc=203,Ur=204,Nr=205,_c=206,vc=207,xc=208,Mc=209,yc=210,Sc=211,Ec=212,bc=213,wc=214,Or=0,Fr=1,zr=2,xi=3,Br=4,Gr=5,kr=6,Hr=7,fl=0,Tc=1,Ac=2,Dn=0,Rc=1,Cc=2,Pc=3,Lc=4,Dc=5,Ic=6,Uc=7,dl=300,Mi=301,yi=302,Vr=303,Wr=304,Hs=306,Ns=1e3,Rn=1001,Xr=1002,Dt=1003,Nc=1004,ns=1005,Lt=1006,js=1007,Cn=1008,sn=1009,pl=1010,ml=1011,qi=1012,Ta=1013,qn=1014,nn=1015,Yn=1016,Aa=1017,Ra=1018,Si=1020,gl=35902,_l=1021,vl=1022,Zt=1023,xl=1024,Ml=1025,_i=1026,Ei=1027,Ca=1028,Pa=1029,yl=1030,La=1031,Da=1033,As=33776,Rs=33777,Cs=33778,Ps=33779,qr=35840,Yr=35841,Kr=35842,Jr=35843,Zr=36196,$r=37492,jr=37496,Qr=37808,ea=37809,ta=37810,na=37811,ia=37812,sa=37813,ra=37814,aa=37815,oa=37816,la=37817,ca=37818,ha=37819,ua=37820,fa=37821,Ls=36492,da=36494,pa=36495,Sl=36283,ma=36284,ga=36285,_a=36286,Oc=3200,Fc=3201,El=0,zc=1,wn="",en="srgb",pn="srgb-linear",Ia="display-p3",Vs="display-p3-linear",Os="linear",ot="srgb",Fs="rec709",zs="p3",$n=7680,ro=519,Bc=512,Gc=513,kc=514,bl=515,Hc=516,Vc=517,Wc=518,Xc=519,ao=35044,wl=35048,oo="300 es",dn=2e3,Bs=2001;class Kn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ds=Math.PI/180,va=180/Math.PI;function Ki(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(St[i&255]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]+"-"+St[e&255]+St[e>>8&255]+"-"+St[e>>16&15|64]+St[e>>24&255]+"-"+St[t&63|128]+St[t>>8&255]+"-"+St[t>>16&255]+St[t>>24&255]+St[n&255]+St[n>>8&255]+St[n>>16&255]+St[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function qc(i,e){return(i%e+e)%e}function Qs(i,e,t){return(1-t)*i+t*e}function Ai(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const r0={DEG2RAD:Ds};class _e{constructor(e=0,t=0){_e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ke{constructor(e,t,n,s,r,o,l,a,c){ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c)}set(e,t,n,s,r,o,l,a,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],v=n[8],y=s[0],g=s[3],p=s[6],M=s[1],x=s[4],E=s[7],C=s[2],m=s[5],w=s[8];return r[0]=o*y+l*M+a*C,r[3]=o*g+l*x+a*m,r[6]=o*p+l*E+a*w,r[1]=c*y+u*M+d*C,r[4]=c*g+u*x+d*m,r[7]=c*p+u*E+d*w,r[2]=f*y+h*M+v*C,r[5]=f*g+h*x+v*m,r[8]=f*p+h*E+v*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8];return t*o*u-t*l*c-n*r*u+n*l*a+s*r*c-s*o*a}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8],d=u*o-l*c,f=l*a-u*r,h=c*r-o*a,v=t*d+n*f+s*h;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return e[0]=d*y,e[1]=(s*c-u*n)*y,e[2]=(l*n-s*o)*y,e[3]=f*y,e[4]=(u*t-s*a)*y,e[5]=(s*r-l*t)*y,e[6]=h*y,e[7]=(n*a-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){const a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(er.makeScale(e,t)),this}rotate(e){return this.premultiply(er.makeRotation(-e)),this}translate(e,t){return this.premultiply(er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const er=new ke;function Tl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yc(){const i=Gs("canvas");return i.style.display="block",i}const lo={};function Is(i){i in lo||(lo[i]=!0,console.warn(i))}function Kc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Jc(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Zc(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const co=new ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ho=new ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ri={[pn]:{transfer:Os,primaries:Fs,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[en]:{transfer:ot,primaries:Fs,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Vs]:{transfer:Os,primaries:zs,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(ho),fromReference:i=>i.applyMatrix3(co)},[Ia]:{transfer:ot,primaries:zs,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(ho),fromReference:i=>i.applyMatrix3(co).convertLinearToSRGB()}},$c=new Set([pn,Vs]),Qe={enabled:!0,_workingColorSpace:pn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!$c.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const n=Ri[e].toReference,s=Ri[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ri[i].primaries},getTransfer:function(i){return i===wn?Os:Ri[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(Ri[e].luminanceCoefficients)}};function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let jn;class jc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{jn===void 0&&(jn=Gs("canvas")),jn.width=e.width,jn.height=e.height;const n=jn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=jn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Gs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qc=0;class Al{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qc++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(nr(s[o].image)):r.push(nr(s[o]))}else r=nr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function nr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let eh=0;class At extends Kn{constructor(e=At.DEFAULT_IMAGE,t=At.DEFAULT_MAPPING,n=Rn,s=Rn,r=Lt,o=Cn,l=Zt,a=sn,c=At.DEFAULT_ANISOTROPY,u=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=Ki(),this.name="",this.source=new Al(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ns:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ns:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}At.DEFAULT_IMAGE=null;At.DEFAULT_MAPPING=dl;At.DEFAULT_ANISOTROPY=1;class st{constructor(e=0,t=0,n=0,s=1){st.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const a=e.elements,c=a[0],u=a[4],d=a[8],f=a[1],h=a[5],v=a[9],y=a[2],g=a[6],p=a[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(v+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,E=(h+1)/2,C=(p+1)/2,m=(u+f)/4,w=(d+y)/4,A=(v+g)/4;return x>E&&x>C?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=m/n,r=w/n):E>C?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=m/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=w/r,s=A/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-v)*(g-v)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(g-v)/M,this.y=(d-y)/M,this.z=(f-u)/M,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class th extends Kn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new At(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Al(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends th{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Rl extends At{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class nh extends At{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let a=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3];const f=r[o+0],h=r[o+1],v=r[o+2],y=r[o+3];if(l===0){e[t+0]=a,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(l===1){e[t+0]=f,e[t+1]=h,e[t+2]=v,e[t+3]=y;return}if(d!==y||a!==f||c!==h||u!==v){let g=1-l;const p=a*f+c*h+u*v+d*y,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const C=Math.sqrt(x),m=Math.atan2(C,p*M);g=Math.sin(g*m)/C,l=Math.sin(l*m)/C}const E=l*M;if(a=a*g+f*E,c=c*g+h*E,u=u*g+v*E,d=d*g+y*E,g===1-l){const C=1/Math.sqrt(a*a+c*c+u*u+d*d);a*=C,c*=C,u*=C,d*=C}}e[t]=a,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){const l=n[s],a=n[s+1],c=n[s+2],u=n[s+3],d=r[o],f=r[o+1],h=r[o+2],v=r[o+3];return e[t]=l*v+u*d+a*h-c*f,e[t+1]=a*v+u*f+c*d-l*h,e[t+2]=c*v+u*h+l*f-a*d,e[t+3]=u*v-l*d-a*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),u=l(s/2),d=l(r/2),f=a(n/2),h=a(s/2),v=a(r/2);switch(o){case"XYZ":this._x=f*u*d+c*h*v,this._y=c*h*d-f*u*v,this._z=c*u*v+f*h*d,this._w=c*u*d-f*h*v;break;case"YXZ":this._x=f*u*d+c*h*v,this._y=c*h*d-f*u*v,this._z=c*u*v-f*h*d,this._w=c*u*d+f*h*v;break;case"ZXY":this._x=f*u*d-c*h*v,this._y=c*h*d+f*u*v,this._z=c*u*v+f*h*d,this._w=c*u*d-f*h*v;break;case"ZYX":this._x=f*u*d-c*h*v,this._y=c*h*d+f*u*v,this._z=c*u*v-f*h*d,this._w=c*u*d+f*h*v;break;case"YZX":this._x=f*u*d+c*h*v,this._y=c*h*d+f*u*v,this._z=c*u*v-f*h*d,this._w=c*u*d-f*h*v;break;case"XZY":this._x=f*u*d-c*h*v,this._y=c*h*d-f*u*v,this._z=c*u*v+f*h*d,this._w=c*u*d+f*h*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],u=t[6],d=t[10],f=n+l+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-a)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>l&&n>d){const h=2*Math.sqrt(1+n-l-d);this._w=(u-a)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(l>d){const h=2*Math.sqrt(1+l-n-d);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(a+u)/h}else{const h=2*Math.sqrt(1+d-n-l);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(a+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,u=t._w;return this._x=n*u+o*l+s*c-r*a,this._y=s*u+o*a+r*l-n*c,this._z=r*u+o*c+n*a-s*l,this._w=o*u-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let l=o*e._w+n*e._x+s*e._y+r*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const a=1-l*l;if(a<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const c=Math.sqrt(a),u=Math.atan2(c,l),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*n),u=2*(l*t-r*s),d=2*(r*n-o*t);return this.x=t+a*c+o*d-l*u,this.y=n+a*u+l*c-r*d,this.z=s+a*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ir.copy(this).projectOnVector(e),this.sub(ir)}reflect(e){return this.sub(ir.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ir=new N,uo=new wi;class Jn{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Wt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Wt):Wt.fromBufferAttribute(r,o),Wt.applyMatrix4(e.matrixWorld),this.expandByPoint(Wt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),is.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),is.copy(n.boundingBox)),is.applyMatrix4(e.matrixWorld),this.union(is)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wt),Wt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ci),ss.subVectors(this.max,Ci),Qn.subVectors(e.a,Ci),ei.subVectors(e.b,Ci),ti.subVectors(e.c,Ci),_n.subVectors(ei,Qn),vn.subVectors(ti,ei),On.subVectors(Qn,ti);let t=[0,-_n.z,_n.y,0,-vn.z,vn.y,0,-On.z,On.y,_n.z,0,-_n.x,vn.z,0,-vn.x,On.z,0,-On.x,-_n.y,_n.x,0,-vn.y,vn.x,0,-On.y,On.x,0];return!sr(t,Qn,ei,ti,ss)||(t=[1,0,0,0,1,0,0,0,1],!sr(t,Qn,ei,ti,ss))?!1:(rs.crossVectors(_n,vn),t=[rs.x,rs.y,rs.z],sr(t,Qn,ei,ti,ss))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(an),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const an=[new N,new N,new N,new N,new N,new N,new N,new N],Wt=new N,is=new Jn,Qn=new N,ei=new N,ti=new N,_n=new N,vn=new N,On=new N,Ci=new N,ss=new N,rs=new N,Fn=new N;function sr(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fn.fromArray(i,r);const l=s.x*Math.abs(Fn.x)+s.y*Math.abs(Fn.y)+s.z*Math.abs(Fn.z),a=e.dot(Fn),c=t.dot(Fn),u=n.dot(Fn);if(Math.max(-Math.max(a,c,u),Math.min(a,c,u))>l)return!1}return!0}const ih=new Jn,Pi=new N,rr=new N;class Ji{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ih.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pi.subVectors(e,this.center);const t=Pi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Pi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pi.copy(e.center).add(rr)),this.expandByPoint(Pi.copy(e.center).sub(rr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const on=new N,ar=new N,as=new N,xn=new N,or=new N,os=new N,lr=new N;class Cl{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,on)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=on.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(on.copy(this.origin).addScaledVector(this.direction,t),on.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ar.copy(e).add(t).multiplyScalar(.5),as.copy(t).sub(e).normalize(),xn.copy(this.origin).sub(ar);const r=e.distanceTo(t)*.5,o=-this.direction.dot(as),l=xn.dot(this.direction),a=-xn.dot(as),c=xn.lengthSq(),u=Math.abs(1-o*o);let d,f,h,v;if(u>0)if(d=o*a-l,f=o*l-a,v=r*u,d>=0)if(f>=-v)if(f<=v){const y=1/u;d*=y,f*=y,h=d*(d+o*f+2*l)+f*(o*d+f+2*a)+c}else f=r,d=Math.max(0,-(o*f+l)),h=-d*d+f*(f+2*a)+c;else f=-r,d=Math.max(0,-(o*f+l)),h=-d*d+f*(f+2*a)+c;else f<=-v?(d=Math.max(0,-(-o*r+l)),f=d>0?-r:Math.min(Math.max(-r,-a),r),h=-d*d+f*(f+2*a)+c):f<=v?(d=0,f=Math.min(Math.max(-r,-a),r),h=f*(f+2*a)+c):(d=Math.max(0,-(o*r+l)),f=d>0?r:Math.min(Math.max(-r,-a),r),h=-d*d+f*(f+2*a)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+l)),h=-d*d+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ar).addScaledVector(as,f),h}intersectSphere(e,t){on.subVectors(e.center,this.origin);const n=on.dot(this.direction),s=on.dot(on)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,a;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(l=(e.min.z-f.z)*d,a=(e.max.z-f.z)*d):(l=(e.max.z-f.z)*d,a=(e.min.z-f.z)*d),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,on)!==null}intersectTriangle(e,t,n,s,r){or.subVectors(t,e),os.subVectors(n,e),lr.crossVectors(or,os);let o=this.direction.dot(lr),l;if(o>0){if(s)return null;l=1}else if(o<0)l=-1,o=-o;else return null;xn.subVectors(this.origin,e);const a=l*this.direction.dot(os.crossVectors(xn,os));if(a<0)return null;const c=l*this.direction.dot(or.cross(xn));if(c<0||a+c>o)return null;const u=-l*xn.dot(lr);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nt{constructor(e,t,n,s,r,o,l,a,c,u,d,f,h,v,y,g){nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c,u,d,f,h,v,y,g)}set(e,t,n,s,r,o,l,a,c,u,d,f,h,v,y,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=l,p[13]=a,p[2]=c,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=v,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ni.setFromMatrixColumn(e,0).length(),r=1/ni.setFromMatrixColumn(e,1).length(),o=1/ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=o*u,h=o*d,v=l*u,y=l*d;t[0]=a*u,t[4]=-a*d,t[8]=c,t[1]=h+v*c,t[5]=f-y*c,t[9]=-l*a,t[2]=y-f*c,t[6]=v+h*c,t[10]=o*a}else if(e.order==="YXZ"){const f=a*u,h=a*d,v=c*u,y=c*d;t[0]=f+y*l,t[4]=v*l-h,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-l,t[2]=h*l-v,t[6]=y+f*l,t[10]=o*a}else if(e.order==="ZXY"){const f=a*u,h=a*d,v=c*u,y=c*d;t[0]=f-y*l,t[4]=-o*d,t[8]=v+h*l,t[1]=h+v*l,t[5]=o*u,t[9]=y-f*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){const f=o*u,h=o*d,v=l*u,y=l*d;t[0]=a*u,t[4]=v*c-h,t[8]=f*c+y,t[1]=a*d,t[5]=y*c+f,t[9]=h*c-v,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){const f=o*a,h=o*c,v=l*a,y=l*c;t[0]=a*u,t[4]=y-f*d,t[8]=v*d+h,t[1]=d,t[5]=o*u,t[9]=-l*u,t[2]=-c*u,t[6]=h*d+v,t[10]=f-y*d}else if(e.order==="XZY"){const f=o*a,h=o*c,v=l*a,y=l*c;t[0]=a*u,t[4]=-d,t[8]=c*u,t[1]=f*d+y,t[5]=o*u,t[9]=h*d-v,t[2]=v*d-h,t[6]=l*u,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sh,e,rh)}lookAt(e,t,n){const s=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),Mn.crossVectors(n,Nt),Mn.lengthSq()===0&&(Math.abs(n.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),Mn.crossVectors(n,Nt)),Mn.normalize(),ls.crossVectors(Nt,Mn),s[0]=Mn.x,s[4]=ls.x,s[8]=Nt.x,s[1]=Mn.y,s[5]=ls.y,s[9]=Nt.y,s[2]=Mn.z,s[6]=ls.z,s[10]=Nt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],v=n[2],y=n[6],g=n[10],p=n[14],M=n[3],x=n[7],E=n[11],C=n[15],m=s[0],w=s[4],A=s[8],I=s[12],_=s[1],S=s[5],z=s[9],U=s[13],F=s[2],O=s[6],D=s[10],V=s[14],L=s[3],te=s[7],se=s[11],ne=s[15];return r[0]=o*m+l*_+a*F+c*L,r[4]=o*w+l*S+a*O+c*te,r[8]=o*A+l*z+a*D+c*se,r[12]=o*I+l*U+a*V+c*ne,r[1]=u*m+d*_+f*F+h*L,r[5]=u*w+d*S+f*O+h*te,r[9]=u*A+d*z+f*D+h*se,r[13]=u*I+d*U+f*V+h*ne,r[2]=v*m+y*_+g*F+p*L,r[6]=v*w+y*S+g*O+p*te,r[10]=v*A+y*z+g*D+p*se,r[14]=v*I+y*U+g*V+p*ne,r[3]=M*m+x*_+E*F+C*L,r[7]=M*w+x*S+E*O+C*te,r[11]=M*A+x*z+E*D+C*se,r[15]=M*I+x*U+E*V+C*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],v=e[3],y=e[7],g=e[11],p=e[15];return v*(+r*a*d-s*c*d-r*l*f+n*c*f+s*l*h-n*a*h)+y*(+t*a*h-t*c*f+r*o*f-s*o*h+s*c*u-r*a*u)+g*(+t*c*d-t*l*h-r*o*d+n*o*h+r*l*u-n*c*u)+p*(-s*l*u-t*a*d+t*l*f+s*o*d-n*o*f+n*a*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],v=e[12],y=e[13],g=e[14],p=e[15],M=d*g*c-y*f*c+y*a*h-l*g*h-d*a*p+l*f*p,x=v*f*c-u*g*c-v*a*h+o*g*h+u*a*p-o*f*p,E=u*y*c-v*d*c+v*l*h-o*y*h-u*l*p+o*d*p,C=v*d*a-u*y*a-v*l*f+o*y*f+u*l*g-o*d*g,m=t*M+n*x+s*E+r*C;if(m===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/m;return e[0]=M*w,e[1]=(y*f*r-d*g*r-y*s*h+n*g*h+d*s*p-n*f*p)*w,e[2]=(l*g*r-y*a*r+y*s*c-n*g*c-l*s*p+n*a*p)*w,e[3]=(d*a*r-l*f*r-d*s*c+n*f*c+l*s*h-n*a*h)*w,e[4]=x*w,e[5]=(u*g*r-v*f*r+v*s*h-t*g*h-u*s*p+t*f*p)*w,e[6]=(v*a*r-o*g*r-v*s*c+t*g*c+o*s*p-t*a*p)*w,e[7]=(o*f*r-u*a*r+u*s*c-t*f*c-o*s*h+t*a*h)*w,e[8]=E*w,e[9]=(v*d*r-u*y*r-v*n*h+t*y*h+u*n*p-t*d*p)*w,e[10]=(o*y*r-v*l*r+v*n*c-t*y*c-o*n*p+t*l*p)*w,e[11]=(u*l*r-o*d*r-u*n*c+t*d*c+o*n*h-t*l*h)*w,e[12]=C*w,e[13]=(u*y*s-v*d*s+v*n*f-t*y*f-u*n*g+t*d*g)*w,e[14]=(v*l*s-o*y*s-v*n*a+t*y*a+o*n*g-t*l*g)*w,e[15]=(o*d*s-u*l*s+u*n*a-t*d*a-o*n*f+t*l*f)*w,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,c=r*o,u=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,u*l+n,u*a-s*o,0,c*a-s*l,u*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,u=o+o,d=l+l,f=r*c,h=r*u,v=r*d,y=o*u,g=o*d,p=l*d,M=a*c,x=a*u,E=a*d,C=n.x,m=n.y,w=n.z;return s[0]=(1-(y+p))*C,s[1]=(h+E)*C,s[2]=(v-x)*C,s[3]=0,s[4]=(h-E)*m,s[5]=(1-(f+p))*m,s[6]=(g+M)*m,s[7]=0,s[8]=(v+x)*w,s[9]=(g-M)*w,s[10]=(1-(f+y))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ni.set(s[0],s[1],s[2]).length();const o=ni.set(s[4],s[5],s[6]).length(),l=ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Xt.copy(this);const c=1/r,u=1/o,d=1/l;return Xt.elements[0]*=c,Xt.elements[1]*=c,Xt.elements[2]*=c,Xt.elements[4]*=u,Xt.elements[5]*=u,Xt.elements[6]*=u,Xt.elements[8]*=d,Xt.elements[9]*=d,Xt.elements[10]*=d,t.setFromRotationMatrix(Xt),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,o,l=dn){const a=this.elements,c=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let h,v;if(l===dn)h=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(l===Bs)h=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=c,a[4]=0,a[8]=d,a[12]=0,a[1]=0,a[5]=u,a[9]=f,a[13]=0,a[2]=0,a[6]=0,a[10]=h,a[14]=v,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=dn){const a=this.elements,c=1/(t-e),u=1/(n-s),d=1/(o-r),f=(t+e)*c,h=(n+s)*u;let v,y;if(l===dn)v=(o+r)*d,y=-2*d;else if(l===Bs)v=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-f,a[1]=0,a[5]=2*u,a[9]=0,a[13]=-h,a[2]=0,a[6]=0,a[10]=y,a[14]=-v,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ni=new N,Xt=new nt,sh=new N(0,0,0),rh=new N(1,1,1),Mn=new N,ls=new N,Nt=new N,fo=new nt,po=new wi;class jt{constructor(e=0,t=0,n=0,s=jt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],u=s[9],d=s[2],f=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,h),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,h));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return po.setFromEuler(this),this.setFromQuaternion(po,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jt.DEFAULT_ORDER="XYZ";class Ua{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ah=0;const mo=new N,ii=new wi,ln=new nt,cs=new N,Li=new N,oh=new N,lh=new wi,go=new N(1,0,0),_o=new N(0,1,0),vo=new N(0,0,1),xo={type:"added"},ch={type:"removed"},si={type:"childadded",child:null},cr={type:"childremoved",child:null};class pt extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pt.DEFAULT_UP.clone();const e=new N,t=new jt,n=new wi,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new ke}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.multiply(ii),this}rotateOnWorldAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.premultiply(ii),this}rotateX(e){return this.rotateOnAxis(go,e)}rotateY(e){return this.rotateOnAxis(_o,e)}rotateZ(e){return this.rotateOnAxis(vo,e)}translateOnAxis(e,t){return mo.copy(e).applyQuaternion(this.quaternion),this.position.add(mo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(go,e)}translateY(e){return this.translateOnAxis(_o,e)}translateZ(e){return this.translateOnAxis(vo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cs.copy(e):cs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(Li,cs,this.up):ln.lookAt(cs,Li,this.up),this.quaternion.setFromRotationMatrix(ln),s&&(ln.extractRotation(s.matrixWorld),ii.setFromRotationMatrix(ln),this.quaternion.premultiply(ii.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xo),si.child=e,this.dispatchEvent(si),si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ch),cr.child=e,this.dispatchEvent(cr),cr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xo),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Li,e,oh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Li,lh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const a=l.shapes;if(Array.isArray(a))for(let c=0,u=a.length;c<u;c++){const d=a[c];r(e.shapes,d)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){const l=o(e.geometries),a=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),h=o(e.animations),v=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(l){const a=[];for(const c in l){const u=l[c];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}pt.DEFAULT_UP=new N(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qt=new N,cn=new N,hr=new N,hn=new N,ri=new N,ai=new N,Mo=new N,ur=new N,fr=new N,dr=new N,pr=new st,mr=new st,gr=new st;class Jt{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qt.subVectors(e,t),s.cross(qt);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qt.subVectors(s,t),cn.subVectors(n,t),hr.subVectors(e,t);const o=qt.dot(qt),l=qt.dot(cn),a=qt.dot(hr),c=cn.dot(cn),u=cn.dot(hr),d=o*c-l*l;if(d===0)return r.set(0,0,0),null;const f=1/d,h=(c*a-l*u)*f,v=(o*u-l*a)*f;return r.set(1-h-v,v,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(e,t,n,s,r,o,l,a){return this.getBarycoord(e,t,n,s,hn)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,hn.x),a.addScaledVector(o,hn.y),a.addScaledVector(l,hn.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return pr.setScalar(0),mr.setScalar(0),gr.setScalar(0),pr.fromBufferAttribute(e,t),mr.fromBufferAttribute(e,n),gr.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(pr,r.x),o.addScaledVector(mr,r.y),o.addScaledVector(gr,r.z),o}static isFrontFacing(e,t,n,s){return qt.subVectors(n,t),cn.subVectors(e,t),qt.cross(cn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qt.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),qt.cross(cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Jt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Jt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Jt.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Jt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Jt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,l;ri.subVectors(s,n),ai.subVectors(r,n),ur.subVectors(e,n);const a=ri.dot(ur),c=ai.dot(ur);if(a<=0&&c<=0)return t.copy(n);fr.subVectors(e,s);const u=ri.dot(fr),d=ai.dot(fr);if(u>=0&&d<=u)return t.copy(s);const f=a*d-u*c;if(f<=0&&a>=0&&u<=0)return o=a/(a-u),t.copy(n).addScaledVector(ri,o);dr.subVectors(e,r);const h=ri.dot(dr),v=ai.dot(dr);if(v>=0&&h<=v)return t.copy(r);const y=h*c-a*v;if(y<=0&&c>=0&&v<=0)return l=c/(c-v),t.copy(n).addScaledVector(ai,l);const g=u*v-h*d;if(g<=0&&d-u>=0&&h-v>=0)return Mo.subVectors(r,s),l=(d-u)/(d-u+(h-v)),t.copy(s).addScaledVector(Mo,l);const p=1/(g+y+f);return o=y*p,l=f*p,t.copy(n).addScaledVector(ri,o).addScaledVector(ai,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Pl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function _r(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ie{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=qc(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=_r(o,r,e+1/3),this.g=_r(o,r,e),this.b=_r(o,r,e-1/3)}return Qe.toWorkingColorSpace(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){const n=Pl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Qe.fromWorkingColorSpace(Et.copy(this),e),Math.round(dt(Et.r*255,0,255))*65536+Math.round(dt(Et.g*255,0,255))*256+Math.round(dt(Et.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Et.copy(this),t);const n=Et.r,s=Et.g,r=Et.b,o=Math.max(n,s,r),l=Math.min(n,s,r);let a,c;const u=(l+o)/2;if(l===o)a=0,c=0;else{const d=o-l;switch(c=u<=.5?d/(o+l):d/(2-o-l),o){case n:a=(s-r)/d+(s<r?6:0);break;case s:a=(r-n)/d+2;break;case r:a=(n-s)/d+4;break}a/=6}return e.h=a,e.s=c,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=en){Qe.fromWorkingColorSpace(Et.copy(this),e);const t=Et.r,n=Et.g,s=Et.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yn),this.setHSL(yn.h+e,yn.s+t,yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yn),e.getHSL(hs);const n=Qs(yn.h,hs.h,t),s=Qs(yn.s,hs.s,t),r=Qs(yn.l,hs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Et=new Ie;Ie.NAMES=Pl;let hh=0;class Zi extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=gi,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ur,this.blendDst=Nr,this.blendEquation=Vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ro,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$n,this.stencilZFail=$n,this.stencilZPass=$n,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ur&&(n.blendSrc=this.blendSrc),this.blendDst!==Nr&&(n.blendDst=this.blendDst),this.blendEquation!==Vn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ro&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$n&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$n&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$n&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const l in r){const a=r[l];delete a.metadata,o.push(a)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Na extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ft=new N,us=new _e;class zt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ao,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyMatrix3(e),this.setXY(t,us.x,us.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ao&&(e.usage=this.usage),e}}class Ll extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Dl extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class it extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let uh=0;const Gt=new nt,vr=new pt,oi=new N,Ot=new Jn,Di=new Jn,_t=new N;class yt extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tl(e)?Dl:Ll)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,n){return Gt.makeTranslation(e,t,n),this.applyMatrix4(Gt),this}scale(e,t,n){return Gt.makeScale(e,t,n),this.applyMatrix4(Gt),this}lookAt(e){return vr.lookAt(e),vr.updateMatrix(),this.applyMatrix4(vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(e){const t=[];for(let n=0,s=e.length;n<s;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new it(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Ot.setFromBufferAttribute(r),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Di.setFromBufferAttribute(l),this.morphTargetsRelative?(_t.addVectors(Ot.min,Di.min),Ot.expandByPoint(_t),_t.addVectors(Ot.max,Di.max),Ot.expandByPoint(_t)):(Ot.expandByPoint(Di.min),Ot.expandByPoint(Di.max))}Ot.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)_t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_t));if(t)for(let r=0,o=t.length;r<o;r++){const l=t[r],a=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)_t.fromBufferAttribute(l,c),a&&(oi.fromBufferAttribute(e,c),_t.add(oi)),s=Math.max(s,n.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),l=[],a=[];for(let A=0;A<n.count;A++)l[A]=new N,a[A]=new N;const c=new N,u=new N,d=new N,f=new _e,h=new _e,v=new _e,y=new N,g=new N;function p(A,I,_){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,_),f.fromBufferAttribute(r,A),h.fromBufferAttribute(r,I),v.fromBufferAttribute(r,_),u.sub(c),d.sub(c),h.sub(f),v.sub(f);const S=1/(h.x*v.y-v.x*h.y);isFinite(S)&&(y.copy(u).multiplyScalar(v.y).addScaledVector(d,-h.y).multiplyScalar(S),g.copy(d).multiplyScalar(h.x).addScaledVector(u,-v.x).multiplyScalar(S),l[A].add(y),l[I].add(y),l[_].add(y),a[A].add(g),a[I].add(g),a[_].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,I=M.length;A<I;++A){const _=M[A],S=_.start,z=_.count;for(let U=S,F=S+z;U<F;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new N,E=new N,C=new N,m=new N;function w(A){C.fromBufferAttribute(s,A),m.copy(C);const I=l[A];x.copy(I),x.sub(C.multiplyScalar(C.dot(I))).normalize(),E.crossVectors(m,I);const S=E.dot(a[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,S)}for(let A=0,I=M.length;A<I;++A){const _=M[A],S=_.start,z=_.count;for(let U=S,F=S+z;U<F;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);const s=new N,r=new N,o=new N,l=new N,a=new N,c=new N,u=new N,d=new N;if(e)for(let f=0,h=e.count;f<h;f+=3){const v=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),l.fromBufferAttribute(n,v),a.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),l.add(u),a.add(u),c.add(u),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(l,a){const c=l.array,u=l.itemSize,d=l.normalized,f=new c.constructor(a.length*u);let h=0,v=0;for(let y=0,g=a.length;y<g;y++){l.isInterleavedBufferAttribute?h=a[y]*l.data.stride+l.offset:h=a[y]*u;for(let p=0;p<u;p++)f[v++]=c[h++]}return new zt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new yt,n=this.index.array,s=this.attributes;for(const l in s){const a=s[l],c=e(a,n);t.setAttribute(l,c)}const r=this.morphAttributes;for(const l in r){const a=[],c=r[l];for(let u=0,d=c.length;u<d;u++){const f=c[u],h=e(f,n);a.push(h)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,a=o.length;l<a;l++){const c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const a=this.parameters;for(const c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const a in n){const c=n[a];e.data.attributes[a]=c.toJSON(e.data)}const s={};let r=!1;for(const a in this.morphAttributes){const c=this.morphAttributes[a],u=[];for(let d=0,f=c.length;d<f;d++){const h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(s[a]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yo=new nt,zn=new Cl,fs=new Ji,So=new N,ds=new N,ps=new N,ms=new N,xr=new N,gs=new N,Eo=new N,_s=new N;class xt extends pt{constructor(e=new yt,t=new Na){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){gs.set(0,0,0);for(let a=0,c=r.length;a<c;a++){const u=l[a],d=r[a];u!==0&&(xr.fromBufferAttribute(d,e),o?gs.addScaledVector(xr,u):gs.addScaledVector(xr.sub(t),u))}t.add(gs)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(r),zn.copy(e.ray).recast(e.near),!(fs.containsPoint(zn.origin)===!1&&(zn.intersectSphere(fs,So)===null||zn.origin.distanceToSquared(So)>(e.far-e.near)**2))&&(yo.copy(r).invert(),zn.copy(e.ray).applyMatrix4(yo),!(n.boundingBox!==null&&zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zn)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(l!==null)if(Array.isArray(o))for(let v=0,y=f.length;v<y;v++){const g=f[v],p=o[g.materialIndex],M=Math.max(g.start,h.start),x=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let E=M,C=x;E<C;E+=3){const m=l.getX(E),w=l.getX(E+1),A=l.getX(E+2);s=vs(this,p,e,n,c,u,d,m,w,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const v=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let g=v,p=y;g<p;g+=3){const M=l.getX(g),x=l.getX(g+1),E=l.getX(g+2);s=vs(this,o,e,n,c,u,d,M,x,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let v=0,y=f.length;v<y;v++){const g=f[v],p=o[g.materialIndex],M=Math.max(g.start,h.start),x=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let E=M,C=x;E<C;E+=3){const m=E,w=E+1,A=E+2;s=vs(this,p,e,n,c,u,d,m,w,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const v=Math.max(0,h.start),y=Math.min(a.count,h.start+h.count);for(let g=v,p=y;g<p;g+=3){const M=g,x=g+1,E=g+2;s=vs(this,o,e,n,c,u,d,M,x,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function fh(i,e,t,n,s,r,o,l){let a;if(e.side===Tt?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,e.side===In,l),a===null)return null;_s.copy(l),_s.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(_s);return c<t.near||c>t.far?null:{distance:c,point:_s.clone(),object:i}}function vs(i,e,t,n,s,r,o,l,a,c){i.getVertexPosition(l,ds),i.getVertexPosition(a,ps),i.getVertexPosition(c,ms);const u=fh(i,e,t,n,ds,ps,ms,Eo);if(u){const d=new N;Jt.getBarycoord(Eo,ds,ps,ms,d),s&&(u.uv=Jt.getInterpolatedAttribute(s,l,a,c,d,new _e)),r&&(u.uv1=Jt.getInterpolatedAttribute(r,l,a,c,d,new _e)),o&&(u.normal=Jt.getInterpolatedAttribute(o,l,a,c,d,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:l,b:a,c,normal:new N,materialIndex:0};Jt.getNormal(ds,ps,ms,f.normal),u.face=f,u.barycoord=d}return u}class $i extends yt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const a=[],c=[],u=[],d=[];let f=0,h=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(d,2));function v(y,g,p,M,x,E,C,m,w,A,I){const _=E/w,S=C/A,z=E/2,U=C/2,F=m/2,O=w+1,D=A+1;let V=0,L=0;const te=new N;for(let se=0;se<D;se++){const ne=se*S-U;for(let ve=0;ve<O;ve++){const xe=ve*_-z;te[y]=xe*M,te[g]=ne*x,te[p]=F,c.push(te.x,te.y,te.z),te[y]=0,te[g]=0,te[p]=m>0?1:-1,u.push(te.x,te.y,te.z),d.push(ve/w),d.push(1-se/A),V+=1}}for(let se=0;se<A;se++)for(let ne=0;ne<w;ne++){const ve=f+ne+O*se,xe=f+ne+O*(se+1),q=f+(ne+1)+O*(se+1),Z=f+(ne+1)+O*se;a.push(ve,xe,Z),a.push(xe,q,Z),L+=6}l.addGroup(h,L,I),h+=L,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function bi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function wt(i){const e={};for(let t=0;t<i.length;t++){const n=bi(i[t]);for(const s in n)e[s]=n[s]}return e}function dh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Il(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const ph={clone:bi,merge:wt};var mh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $t extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mh,this.fragmentShader=gh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bi(e.uniforms),this.uniformsGroups=dh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Oa extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=dn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Sn=new N,bo=new _e,wo=new _e;class Ht extends Oa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=va*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return va*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sn.x,Sn.y).multiplyScalar(-e/Sn.z),Sn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sn.x,Sn.y).multiplyScalar(-e/Sn.z)}getViewSize(e,t){return this.getViewBounds(e,bo,wo),t.subVectors(wo,bo)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const li=-90,ci=1;class _h extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ht(li,ci,e,t);s.layers=this.layers,this.add(s);const r=new Ht(li,ci,e,t);r.layers=this.layers,this.add(r);const o=new Ht(li,ci,e,t);o.layers=this.layers,this.add(o);const l=new Ht(li,ci,e,t);l.layers=this.layers,this.add(l);const a=new Ht(li,ci,e,t);a.layers=this.layers,this.add(a);const c=new Ht(li,ci,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,a]=t;for(const c of t)this.remove(c);if(e===dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,l,a,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,l),e.setRenderTarget(n,3,s),e.render(t,a),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Ul extends At{constructor(e,t,n,s,r,o,l,a,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Mi,super(e,t,n,s,r,o,l,a,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vh extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ul(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Lt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $i(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tt,blending:Ln});r.uniforms.tEquirect.value=t;const o=new xt(s,r),l=t.minFilter;return t.minFilter===Cn&&(t.minFilter=Lt),new _h(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Mr=new N,xh=new N,Mh=new ke;class bn{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Mr.subVectors(n,t).cross(xh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Mr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Mh.getNormalMatrix(e),s=this.coplanarPoint(Mr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bn=new Ji,xs=new N;class Fa{constructor(e=new bn,t=new bn,n=new bn,s=new bn,r=new bn,o=new bn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn){const n=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],a=s[3],c=s[4],u=s[5],d=s[6],f=s[7],h=s[8],v=s[9],y=s[10],g=s[11],p=s[12],M=s[13],x=s[14],E=s[15];if(n[0].setComponents(a-r,f-c,g-h,E-p).normalize(),n[1].setComponents(a+r,f+c,g+h,E+p).normalize(),n[2].setComponents(a+o,f+u,g+v,E+M).normalize(),n[3].setComponents(a-o,f-u,g-v,E-M).normalize(),n[4].setComponents(a-l,f-d,g-y,E-x).normalize(),t===dn)n[5].setComponents(a+l,f+d,g+y,E+x).normalize();else if(t===Bs)n[5].setComponents(l,d,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(e){return Bn.center.set(0,0,0),Bn.radius=.7071067811865476,Bn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(xs.x=s.normal.x>0?e.max.x:e.min.x,xs.y=s.normal.y>0?e.max.y:e.min.y,xs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Nl(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function yh(i){const e=new WeakMap;function t(l,a){const c=l.array,u=l.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(a,f),i.bufferData(a,c,u),l.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,a,c){const u=a.array,d=a.updateRanges;if(i.bindBuffer(c,l),d.length===0)i.bufferSubData(c,0,u);else{d.sort((h,v)=>h.start-v.start);let f=0;for(let h=1;h<d.length;h++){const v=d[f],y=d[h];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++f,d[f]=y)}d.length=f+1;for(let h=0,v=d.length;h<v;h++){const y=d[h];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const a=e.get(l);a&&(i.deleteBuffer(a.buffer),e.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=e.get(l);if(c===void 0)e.set(l,t(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,a),c.version=l.version}}return{get:s,remove:r,update:o}}class Pn extends yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(s),c=l+1,u=a+1,d=e/l,f=t/a,h=[],v=[],y=[],g=[];for(let p=0;p<u;p++){const M=p*f-o;for(let x=0;x<c;x++){const E=x*d-r;v.push(E,-M,0),y.push(0,0,1),g.push(x/l),g.push(1-p/a)}}for(let p=0;p<a;p++)for(let M=0;M<l;M++){const x=M+c*p,E=M+c*(p+1),C=M+1+c*(p+1),m=M+1+c*p;h.push(x,E,m),h.push(E,C,m)}this.setIndex(h),this.setAttribute("position",new it(v,3)),this.setAttribute("normal",new it(y,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Sh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eh=`#ifdef USE_ALPHAHASH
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
#endif`,bh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Th=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ah=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rh=`#ifdef USE_AOMAP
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
#endif`,Ch=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ph=`#ifdef USE_BATCHING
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
#endif`,Lh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ih=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nh=`#ifdef USE_IRIDESCENCE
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
#endif`,Oh=`#ifdef USE_BUMPMAP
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
#endif`,Fh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xh=`#define PI 3.141592653589793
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
} // validated`,qh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yh=`vec3 transformedNormal = objectNormal;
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
#endif`,Kh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$h=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qh=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eu=`#ifdef USE_ENVMAP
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
#endif`,tu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nu=`#ifdef USE_ENVMAP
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
#endif`,iu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,su=`#ifdef USE_ENVMAP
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
#endif`,ru=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,au=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ou=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cu=`#ifdef USE_GRADIENTMAP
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
}`,hu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,du=`uniform bool receiveShadow;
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
#endif`,pu=`#ifdef USE_ENVMAP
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
#endif`,mu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_u=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xu=`PhysicalMaterial material;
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
#endif`,Mu=`struct PhysicalMaterial {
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
}`,yu=`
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
#endif`,Su=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Au=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ru=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lu=`#if defined( USE_POINTS_UV )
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
#endif`,Du=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ou=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fu=`#ifdef USE_MORPHTARGETS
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
#endif`,zu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ku=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wu=`#ifdef USE_NORMALMAP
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
#endif`,Xu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ku=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ju=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$u=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ju=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ef=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,af=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,of=`float getShadowMask() {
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
}`,lf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cf=`#ifdef USE_SKINNING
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
#endif`,hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uf=`#ifdef USE_SKINNING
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
#endif`,ff=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,df=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gf=`#ifdef USE_TRANSMISSION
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
#endif`,_f=`#ifdef USE_TRANSMISSION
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ef=`uniform sampler2D t2D;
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Af=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`#include <common>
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
}`,Cf=`#if DEPTH_PACKING == 3200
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
}`,Pf=`#define DISTANCE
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
}`,Lf=`#define DISTANCE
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
}`,Df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,If=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uf=`uniform float scale;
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
}`,Nf=`uniform vec3 diffuse;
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
}`,Of=`#include <common>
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
}`,Ff=`uniform vec3 diffuse;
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
}`,zf=`#define LAMBERT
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
}`,Bf=`#define LAMBERT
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
}`,Gf=`#define MATCAP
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
}`,kf=`#define MATCAP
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
}`,Hf=`#define NORMAL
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
}`,Vf=`#define NORMAL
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
}`,Wf=`#define PHONG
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
}`,Xf=`#define PHONG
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
}`,qf=`#define STANDARD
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
}`,Yf=`#define STANDARD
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
}`,Kf=`#define TOON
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
}`,Jf=`#define TOON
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
}`,Zf=`uniform float size;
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
}`,$f=`uniform vec3 diffuse;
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
}`,jf=`#include <common>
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
}`,Qf=`uniform vec3 color;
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
}`,ed=`uniform float rotation;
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
}`,td=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Sh,alphahash_pars_fragment:Eh,alphamap_fragment:bh,alphamap_pars_fragment:wh,alphatest_fragment:Th,alphatest_pars_fragment:Ah,aomap_fragment:Rh,aomap_pars_fragment:Ch,batching_pars_vertex:Ph,batching_vertex:Lh,begin_vertex:Dh,beginnormal_vertex:Ih,bsdfs:Uh,iridescence_fragment:Nh,bumpmap_pars_fragment:Oh,clipping_planes_fragment:Fh,clipping_planes_pars_fragment:zh,clipping_planes_pars_vertex:Bh,clipping_planes_vertex:Gh,color_fragment:kh,color_pars_fragment:Hh,color_pars_vertex:Vh,color_vertex:Wh,common:Xh,cube_uv_reflection_fragment:qh,defaultnormal_vertex:Yh,displacementmap_pars_vertex:Kh,displacementmap_vertex:Jh,emissivemap_fragment:Zh,emissivemap_pars_fragment:$h,colorspace_fragment:jh,colorspace_pars_fragment:Qh,envmap_fragment:eu,envmap_common_pars_fragment:tu,envmap_pars_fragment:nu,envmap_pars_vertex:iu,envmap_physical_pars_fragment:pu,envmap_vertex:su,fog_vertex:ru,fog_pars_vertex:au,fog_fragment:ou,fog_pars_fragment:lu,gradientmap_pars_fragment:cu,lightmap_pars_fragment:hu,lights_lambert_fragment:uu,lights_lambert_pars_fragment:fu,lights_pars_begin:du,lights_toon_fragment:mu,lights_toon_pars_fragment:gu,lights_phong_fragment:_u,lights_phong_pars_fragment:vu,lights_physical_fragment:xu,lights_physical_pars_fragment:Mu,lights_fragment_begin:yu,lights_fragment_maps:Su,lights_fragment_end:Eu,logdepthbuf_fragment:bu,logdepthbuf_pars_fragment:wu,logdepthbuf_pars_vertex:Tu,logdepthbuf_vertex:Au,map_fragment:Ru,map_pars_fragment:Cu,map_particle_fragment:Pu,map_particle_pars_fragment:Lu,metalnessmap_fragment:Du,metalnessmap_pars_fragment:Iu,morphinstance_vertex:Uu,morphcolor_vertex:Nu,morphnormal_vertex:Ou,morphtarget_pars_vertex:Fu,morphtarget_vertex:zu,normal_fragment_begin:Bu,normal_fragment_maps:Gu,normal_pars_fragment:ku,normal_pars_vertex:Hu,normal_vertex:Vu,normalmap_pars_fragment:Wu,clearcoat_normal_fragment_begin:Xu,clearcoat_normal_fragment_maps:qu,clearcoat_pars_fragment:Yu,iridescence_pars_fragment:Ku,opaque_fragment:Ju,packing:Zu,premultiplied_alpha_fragment:$u,project_vertex:ju,dithering_fragment:Qu,dithering_pars_fragment:ef,roughnessmap_fragment:tf,roughnessmap_pars_fragment:nf,shadowmap_pars_fragment:sf,shadowmap_pars_vertex:rf,shadowmap_vertex:af,shadowmask_pars_fragment:of,skinbase_vertex:lf,skinning_pars_vertex:cf,skinning_vertex:hf,skinnormal_vertex:uf,specularmap_fragment:ff,specularmap_pars_fragment:df,tonemapping_fragment:pf,tonemapping_pars_fragment:mf,transmission_fragment:gf,transmission_pars_fragment:_f,uv_pars_fragment:vf,uv_pars_vertex:xf,uv_vertex:Mf,worldpos_vertex:yf,background_vert:Sf,background_frag:Ef,backgroundCube_vert:bf,backgroundCube_frag:wf,cube_vert:Tf,cube_frag:Af,depth_vert:Rf,depth_frag:Cf,distanceRGBA_vert:Pf,distanceRGBA_frag:Lf,equirect_vert:Df,equirect_frag:If,linedashed_vert:Uf,linedashed_frag:Nf,meshbasic_vert:Of,meshbasic_frag:Ff,meshlambert_vert:zf,meshlambert_frag:Bf,meshmatcap_vert:Gf,meshmatcap_frag:kf,meshnormal_vert:Hf,meshnormal_frag:Vf,meshphong_vert:Wf,meshphong_frag:Xf,meshphysical_vert:qf,meshphysical_frag:Yf,meshtoon_vert:Kf,meshtoon_frag:Jf,points_vert:Zf,points_frag:$f,shadow_vert:jf,shadow_frag:Qf,sprite_vert:ed,sprite_frag:td},he={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},tn={basic:{uniforms:wt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:wt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:wt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:wt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:wt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:wt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:wt([he.points,he.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:wt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:wt([he.common,he.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:wt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:wt([he.sprite,he.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:wt([he.common,he.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:wt([he.lights,he.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};tn.physical={uniforms:wt([tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const Ms={r:0,b:0,g:0},Gn=new jt,nd=new nt;function id(i,e,t,n,s,r,o){const l=new Ie(0);let a=r===!0?0:1,c,u,d=null,f=0,h=null;function v(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function y(M){let x=!1;const E=v(M);E===null?p(l,a):E&&E.isColor&&(p(E,1),x=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,x){const E=v(x);E&&(E.isCubeTexture||E.mapping===Hs)?(u===void 0&&(u=new xt(new $i(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:bi(tn.backgroundCube.uniforms),vertexShader:tn.backgroundCube.vertexShader,fragmentShader:tn.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,m,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Gn.copy(x.backgroundRotation),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(nd.makeRotationFromEuler(Gn)),u.material.toneMapped=Qe.getTransfer(E.colorSpace)!==ot,(d!==E||f!==E.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,d=E,f=E.version,h=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new xt(new Pn(2,2),new $t({name:"BackgroundMaterial",uniforms:bi(tn.background.uniforms),vertexShader:tn.background.vertexShader,fragmentShader:tn.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(E.colorSpace)!==ot,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||f!==E.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=E,f=E.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(Ms,Il(i)),n.buffers.color.setClear(Ms.r,Ms.g,Ms.b,x,o)}return{getClearColor:function(){return l},setClearColor:function(M,x=1){l.set(M),a=x,p(l,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,p(l,a)},render:y,addToRenderList:g}}function sd(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function l(_,S,z,U,F){let O=!1;const D=d(U,z,S);r!==D&&(r=D,c(r.object)),O=h(_,U,z,F),O&&v(_,U,z,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,E(_,S,z,U),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function a(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function d(_,S,z){const U=z.wireframe===!0;let F=n[_.id];F===void 0&&(F={},n[_.id]=F);let O=F[S.id];O===void 0&&(O={},F[S.id]=O);let D=O[U];return D===void 0&&(D=f(a()),O[U]=D),D}function f(_){const S=[],z=[],U=[];for(let F=0;F<t;F++)S[F]=0,z[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:z,attributeDivisors:U,object:_,attributes:{},index:null}}function h(_,S,z,U){const F=r.attributes,O=S.attributes;let D=0;const V=z.getAttributes();for(const L in V)if(V[L].location>=0){const se=F[L];let ne=O[L];if(ne===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(ne=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(ne=_.instanceColor)),se===void 0||se.attribute!==ne||ne&&se.data!==ne.data)return!0;D++}return r.attributesNum!==D||r.index!==U}function v(_,S,z,U){const F={},O=S.attributes;let D=0;const V=z.getAttributes();for(const L in V)if(V[L].location>=0){let se=O[L];se===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(se=_.instanceColor));const ne={};ne.attribute=se,se&&se.data&&(ne.data=se.data),F[L]=ne,D++}r.attributes=F,r.attributesNum=D,r.index=U}function y(){const _=r.newAttributes;for(let S=0,z=_.length;S<z;S++)_[S]=0}function g(_){p(_,0)}function p(_,S){const z=r.newAttributes,U=r.enabledAttributes,F=r.attributeDivisors;z[_]=1,U[_]===0&&(i.enableVertexAttribArray(_),U[_]=1),F[_]!==S&&(i.vertexAttribDivisor(_,S),F[_]=S)}function M(){const _=r.newAttributes,S=r.enabledAttributes;for(let z=0,U=S.length;z<U;z++)S[z]!==_[z]&&(i.disableVertexAttribArray(z),S[z]=0)}function x(_,S,z,U,F,O,D){D===!0?i.vertexAttribIPointer(_,S,z,F,O):i.vertexAttribPointer(_,S,z,U,F,O)}function E(_,S,z,U){y();const F=U.attributes,O=z.getAttributes(),D=S.defaultAttributeValues;for(const V in O){const L=O[V];if(L.location>=0){let te=F[V];if(te===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(te=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(te=_.instanceColor)),te!==void 0){const se=te.normalized,ne=te.itemSize,ve=e.get(te);if(ve===void 0)continue;const xe=ve.buffer,q=ve.type,Z=ve.bytesPerElement,j=q===i.INT||q===i.UNSIGNED_INT||te.gpuType===Ta;if(te.isInterleavedBufferAttribute){const le=te.data,Re=le.stride,ce=te.offset;if(le.isInstancedInterleavedBuffer){for(let fe=0;fe<L.locationSize;fe++)p(L.location+fe,le.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let fe=0;fe<L.locationSize;fe++)g(L.location+fe);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let fe=0;fe<L.locationSize;fe++)x(L.location+fe,ne/L.locationSize,q,se,Re*Z,(ce+ne/L.locationSize*fe)*Z,j)}else{if(te.isInstancedBufferAttribute){for(let le=0;le<L.locationSize;le++)p(L.location+le,te.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let le=0;le<L.locationSize;le++)g(L.location+le);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let le=0;le<L.locationSize;le++)x(L.location+le,ne/L.locationSize,q,se,ne*Z,ne/L.locationSize*le*Z,j)}}else if(D!==void 0){const se=D[V];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(L.location,se);break;case 3:i.vertexAttrib3fv(L.location,se);break;case 4:i.vertexAttrib4fv(L.location,se);break;default:i.vertexAttrib1fv(L.location,se)}}}}M()}function C(){A();for(const _ in n){const S=n[_];for(const z in S){const U=S[z];for(const F in U)u(U[F].object),delete U[F];delete S[z]}delete n[_]}}function m(_){if(n[_.id]===void 0)return;const S=n[_.id];for(const z in S){const U=S[z];for(const F in U)u(U[F].object),delete U[F];delete S[z]}delete n[_.id]}function w(_){for(const S in n){const z=n[S];if(z[_.id]===void 0)continue;const U=z[_.id];for(const F in U)u(U[F].object),delete U[F];delete z[_.id]}}function A(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:A,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:m,releaseStatesOfProgram:w,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function rd(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function l(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let h=0;for(let v=0;v<d;v++)h+=u[v];t.update(h,n,1)}function a(c,u,d,f){if(d===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let v=0;v<c.length;v++)o(c[v],u[v],f[v]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let v=0;for(let y=0;y<d;y++)v+=u[y];for(let y=0;y<f.length;y++)t.update(v,n,f[y])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=a}function ad(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Zt&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(w){const A=w===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==sn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==nn&&!A)}function a(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=a(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){const w=e.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,m=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:E,vertexTextures:C,maxSamples:m}}function od(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new bn,l=new ke,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||n!==0||s;return s=f,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){const v=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||v===null||v.length===0||r&&!g)r?u(null):c();else{const M=r?0:n,x=M*4;let E=p.clippingState||null;a.value=E,E=u(v,f,x,h);for(let C=0;C!==x;++C)E[C]=t[C];p.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,v){const y=d!==null?d.length:0;let g=null;if(y!==0){if(g=a.value,v!==!0||g===null){const p=h+y*4,M=f.matrixWorldInverse;l.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,E=h;x!==y;++x,E+=4)o.copy(d[x]).applyMatrix4(M,l),o.normal.toArray(g,E),g[E+3]=o.constant}a.value=g,a.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function ld(i){let e=new WeakMap;function t(o,l){return l===Vr?o.mapping=Mi:l===Wr&&(o.mapping=yi),o}function n(o){if(o&&o.isTexture){const l=o.mapping;if(l===Vr||l===Wr)if(e.has(o)){const a=e.get(o).texture;return t(a,o.mapping)}else{const a=o.image;if(a&&a.height>0){const c=new vh(a.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const l=o.target;l.removeEventListener("dispose",s);const a=e.get(l);a!==void 0&&(e.delete(l),a.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class za extends Oa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=u*this.view.offsetY,a=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const di=4,To=[.125,.215,.35,.446,.526,.582],Wn=20,yr=new za,Ao=new Ie;let Sr=null,Er=0,br=0,wr=!1;const Hn=(1+Math.sqrt(5))/2,hi=1/Hn,Ro=[new N(-Hn,hi,0),new N(Hn,hi,0),new N(-hi,0,Hn),new N(hi,0,Hn),new N(0,Hn,-hi),new N(0,Hn,hi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class xa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Sr=this._renderer.getRenderTarget(),Er=this._renderer.getActiveCubeFace(),br=this._renderer.getActiveMipmapLevel(),wr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Po(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sr,Er,br),this._renderer.xr.enabled=wr,e.scissorTest=!1,ys(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mi||e.mapping===yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sr=this._renderer.getRenderTarget(),Er=this._renderer.getActiveCubeFace(),br=this._renderer.getActiveMipmapLevel(),wr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Lt,minFilter:Lt,generateMipmaps:!1,type:Yn,format:Zt,colorSpace:pn,depthBuffer:!1},s=Co(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Co(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cd(r)),this._blurMaterial=hd(r,e,t)}return s}_compileMaterial(e){const t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,yr)}_sceneToCubeUV(e,t,n,s){const l=new Ht(90,1,t,n),a=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ao),u.toneMapping=Dn,u.autoClear=!1;const h=new Na({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1}),v=new xt(new $i,h);let y=!1;const g=e.background;g?g.isColor&&(h.color.copy(g),e.background=null,y=!0):(h.color.copy(Ao),y=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(l.up.set(0,a[p],0),l.lookAt(c[p],0,0)):M===1?(l.up.set(0,0,a[p]),l.lookAt(0,c[p],0)):(l.up.set(0,a[p],0),l.lookAt(0,0,c[p]));const x=this._cubeSize;ys(s,M*x,p>2?x:0,x,x),u.setRenderTarget(s),y&&u.render(v,l),u.render(e,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Mi||e.mapping===yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Po());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=e;const a=this._cubeSize;ys(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(o,yr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=Ro[(s-r-1)%Ro.length];this._blur(e,r-1,r,o,l)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,l){const a=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new xt(this._lodPlanes[s],c),f=c.uniforms,h=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Wn-1),y=r/v,g=isFinite(r)?1+Math.floor(u*y):Wn;g>Wn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Wn}`);const p=[];let M=0;for(let w=0;w<Wn;++w){const A=w/y,I=Math.exp(-A*A/2);p.push(I),w===0?M+=I:w<g&&(M+=2*I)}for(let w=0;w<p.length;w++)p[w]=p[w]/M;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:x}=this;f.dTheta.value=v,f.mipInt.value=x-n;const E=this._sizeLods[s],C=3*E*(s>x-di?s-x+di:0),m=4*(this._cubeSize-E);ys(t,C,m,3*E,2*E),a.setRenderTarget(t),a.render(d,yr)}}function cd(i){const e=[],t=[],n=[];let s=i;const r=i-di+1+To.length;for(let o=0;o<r;o++){const l=Math.pow(2,s);t.push(l);let a=1/l;o>i-di?a=To[o-i+di-1]:o===0&&(a=0),n.push(a);const c=1/(l-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,v=6,y=3,g=2,p=1,M=new Float32Array(y*v*h),x=new Float32Array(g*v*h),E=new Float32Array(p*v*h);for(let m=0;m<h;m++){const w=m%3*2/3-1,A=m>2?0:-1,I=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];M.set(I,y*v*m),x.set(f,g*v*m);const _=[m,m,m,m,m,m];E.set(_,p*v*m)}const C=new yt;C.setAttribute("position",new zt(M,y)),C.setAttribute("uv",new zt(x,g)),C.setAttribute("faceIndex",new zt(E,p)),e.push(C),s>di&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Co(i,e,t){const n=new Un(i,e,t);return n.texture.mapping=Hs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ys(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function hd(i,e,t){const n=new Float32Array(Wn),s=new N(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Wn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Po(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Lo(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Ba(){return`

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
	`}function ud(i){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){const a=l.mapping,c=a===Vr||a===Wr,u=a===Mi||a===yi;if(c||u){let d=e.get(l);const f=d!==void 0?d.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return t===null&&(t=new xa(i)),d=c?t.fromEquirectangular(l,d):t.fromCubemap(l,d),d.texture.pmremVersion=l.pmremVersion,e.set(l,d),d.texture;if(d!==void 0)return d.texture;{const h=l.image;return c&&h&&h.height>0||u&&h&&s(h)?(t===null&&(t=new xa(i)),d=c?t.fromEquirectangular(l):t.fromCubemap(l),d.texture.pmremVersion=l.pmremVersion,e.set(l,d),l.addEventListener("dispose",r),d.texture):null}}}return l}function s(l){let a=0;const c=6;for(let u=0;u<c;u++)l[u]!==void 0&&a++;return a===c}function r(l){const a=l.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function fd(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Is("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dd(i,e,t,n){const s={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);for(const v in f.morphAttributes){const y=f.morphAttributes[v];for(let g=0,p=y.length;g<p;g++)e.remove(y[g])}f.removeEventListener("dispose",o),delete s[f.id];const h=r.get(f);h&&(e.remove(h),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function a(d){const f=d.attributes;for(const v in f)e.update(f[v],i.ARRAY_BUFFER);const h=d.morphAttributes;for(const v in h){const y=h[v];for(let g=0,p=y.length;g<p;g++)e.update(y[g],i.ARRAY_BUFFER)}}function c(d){const f=[],h=d.index,v=d.attributes.position;let y=0;if(h!==null){const M=h.array;y=h.version;for(let x=0,E=M.length;x<E;x+=3){const C=M[x+0],m=M[x+1],w=M[x+2];f.push(C,m,m,w,w,C)}}else if(v!==void 0){const M=v.array;y=v.version;for(let x=0,E=M.length/3-1;x<E;x+=3){const C=x+0,m=x+1,w=x+2;f.push(C,m,m,w,w,C)}}else return;const g=new(Tl(f)?Dl:Ll)(f,1);g.version=y;const p=r.get(d);p&&e.remove(p),r.set(d,g)}function u(d){const f=r.get(d);if(f){const h=d.index;h!==null&&f.version<h.version&&c(d)}else c(d);return r.get(d)}return{get:l,update:a,getWireframeAttribute:u}}function pd(i,e,t){let n;function s(f){n=f}let r,o;function l(f){r=f.type,o=f.bytesPerElement}function a(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,v){v!==0&&(i.drawElementsInstanced(n,h,r,f*o,v),t.update(h,n,v))}function u(f,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,v);let g=0;for(let p=0;p<v;p++)g+=h[p];t.update(g,n,1)}function d(f,h,v,y){if(v===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,h[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,r,f,0,y,0,v);let p=0;for(let M=0;M<v;M++)p+=h[M];for(let M=0;M<y.length;M++)t.update(p,n,y[M])}}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function md(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function gd(i,e,t){const n=new WeakMap,s=new st;function r(o,l,a){const c=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(l);if(f===void 0||f.count!==d){let I=function(){w.dispose(),n.delete(l),l.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();const h=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],M=l.morphAttributes.color||[];let x=0;h===!0&&(x=1),v===!0&&(x=2),y===!0&&(x=3);let E=l.attributes.position.count*x,C=1;E>e.maxTextureSize&&(C=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const m=new Float32Array(E*C*4*d),w=new Rl(m,E,C,d);w.type=nn,w.needsUpdate=!0;const A=x*4;for(let _=0;_<d;_++){const S=g[_],z=p[_],U=M[_],F=E*C*4*_;for(let O=0;O<S.count;O++){const D=O*A;h===!0&&(s.fromBufferAttribute(S,O),m[F+D+0]=s.x,m[F+D+1]=s.y,m[F+D+2]=s.z,m[F+D+3]=0),v===!0&&(s.fromBufferAttribute(z,O),m[F+D+4]=s.x,m[F+D+5]=s.y,m[F+D+6]=s.z,m[F+D+7]=0),y===!0&&(s.fromBufferAttribute(U,O),m[F+D+8]=s.x,m[F+D+9]=s.y,m[F+D+10]=s.z,m[F+D+11]=U.itemSize===4?s.w:1)}}f={count:d,texture:w,size:new _e(E,C)},n.set(l,f),l.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let y=0;y<c.length;y++)h+=c[y];const v=l.morphTargetsRelative?1:1-h;a.getUniforms().setValue(i,"morphTargetBaseInfluence",v),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _d(i,e,t,n){let s=new WeakMap;function r(a){const c=n.render.frame,u=a.geometry,d=e.get(a,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",l)===!1&&a.addEventListener("dispose",l),s.get(a)!==c&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),s.set(a,c))),a.isSkinnedMesh){const f=a.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function l(a){const c=a.target;c.removeEventListener("dispose",l),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class Ol extends At{constructor(e,t,n,s,r,o,l,a,c,u=_i){if(u!==_i&&u!==Ei)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===_i&&(n=qn),n===void 0&&u===Ei&&(n=Si),super(null,s,r,o,l,a,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:Dt,this.minFilter=a!==void 0?a:Dt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Fl=new At,Do=new Ol(1,1),zl=new Rl,Bl=new nh,Gl=new Ul,Io=[],Uo=[],No=new Float32Array(16),Oo=new Float32Array(9),Fo=new Float32Array(4);function Ti(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Io[s];if(r===void 0&&(r=new Float32Array(s),Io[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ws(i,e){let t=Uo[e];t===void 0&&(t=new Int32Array(e),Uo[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vd(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2fv(this.addr,e),gt(t,e)}}function Md(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;i.uniform3fv(this.addr,e),gt(t,e)}}function yd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4fv(this.addr,e),gt(t,e)}}function Sd(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;Fo.set(n),i.uniformMatrix2fv(this.addr,!1,Fo),gt(t,n)}}function Ed(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;Oo.set(n),i.uniformMatrix3fv(this.addr,!1,Oo),gt(t,n)}}function bd(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;No.set(n),i.uniformMatrix4fv(this.addr,!1,No),gt(t,n)}}function wd(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Td(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2iv(this.addr,e),gt(t,e)}}function Ad(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;i.uniform3iv(this.addr,e),gt(t,e)}}function Rd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4iv(this.addr,e),gt(t,e)}}function Cd(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Pd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2uiv(this.addr,e),gt(t,e)}}function Ld(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;i.uniform3uiv(this.addr,e),gt(t,e)}}function Dd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4uiv(this.addr,e),gt(t,e)}}function Id(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Do.compareFunction=bl,r=Do):r=Fl,t.setTexture2D(e||r,s)}function Ud(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bl,s)}function Nd(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Gl,s)}function Od(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zl,s)}function Fd(i){switch(i){case 5126:return vd;case 35664:return xd;case 35665:return Md;case 35666:return yd;case 35674:return Sd;case 35675:return Ed;case 35676:return bd;case 5124:case 35670:return wd;case 35667:case 35671:return Td;case 35668:case 35672:return Ad;case 35669:case 35673:return Rd;case 5125:return Cd;case 36294:return Pd;case 36295:return Ld;case 36296:return Dd;case 35678:case 36198:case 36298:case 36306:case 35682:return Id;case 35679:case 36299:case 36307:return Ud;case 35680:case 36300:case 36308:case 36293:return Nd;case 36289:case 36303:case 36311:case 36292:return Od}}function zd(i,e){i.uniform1fv(this.addr,e)}function Bd(i,e){const t=Ti(e,this.size,2);i.uniform2fv(this.addr,t)}function Gd(i,e){const t=Ti(e,this.size,3);i.uniform3fv(this.addr,t)}function kd(i,e){const t=Ti(e,this.size,4);i.uniform4fv(this.addr,t)}function Hd(i,e){const t=Ti(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vd(i,e){const t=Ti(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wd(i,e){const t=Ti(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xd(i,e){i.uniform1iv(this.addr,e)}function qd(i,e){i.uniform2iv(this.addr,e)}function Yd(i,e){i.uniform3iv(this.addr,e)}function Kd(i,e){i.uniform4iv(this.addr,e)}function Jd(i,e){i.uniform1uiv(this.addr,e)}function Zd(i,e){i.uniform2uiv(this.addr,e)}function $d(i,e){i.uniform3uiv(this.addr,e)}function jd(i,e){i.uniform4uiv(this.addr,e)}function Qd(i,e,t){const n=this.cache,s=e.length,r=Ws(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),gt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Fl,r[o])}function ep(i,e,t){const n=this.cache,s=e.length,r=Ws(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),gt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bl,r[o])}function tp(i,e,t){const n=this.cache,s=e.length,r=Ws(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),gt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Gl,r[o])}function np(i,e,t){const n=this.cache,s=e.length,r=Ws(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),gt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zl,r[o])}function ip(i){switch(i){case 5126:return zd;case 35664:return Bd;case 35665:return Gd;case 35666:return kd;case 35674:return Hd;case 35675:return Vd;case 35676:return Wd;case 5124:case 35670:return Xd;case 35667:case 35671:return qd;case 35668:case 35672:return Yd;case 35669:case 35673:return Kd;case 5125:return Jd;case 36294:return Zd;case 36295:return $d;case 36296:return jd;case 35678:case 36198:case 36298:case 36306:case 35682:return Qd;case 35679:case 36299:case 36307:return ep;case 35680:case 36300:case 36308:case 36293:return tp;case 36289:case 36303:case 36311:case 36292:return np}}class sp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fd(t.type)}}class rp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ip(t.type)}}class ap{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const l=s[r];l.setValue(e,t[l.id],n)}}}const Tr=/(\w+)(\])?(\[|\.)?/g;function zo(i,e){i.seq.push(e),i.map[e.id]=e}function op(i,e,t){const n=i.name,s=n.length;for(Tr.lastIndex=0;;){const r=Tr.exec(n),o=Tr.lastIndex;let l=r[1];const a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){zo(t,c===void 0?new sp(l,i,e):new rp(l,i,e));break}else{let d=t.map[l];d===void 0&&(d=new ap(l),zo(t,d)),t=d}}}class Us{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);op(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Bo(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const lp=37297;let cp=0;function hp(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}function up(i){const e=Qe.getPrimaries(Qe.workingColorSpace),t=Qe.getPrimaries(i);let n;switch(e===t?n="":e===zs&&t===Fs?n="LinearDisplayP3ToLinearSRGB":e===Fs&&t===zs&&(n="LinearSRGBToLinearDisplayP3"),i){case pn:case Vs:return[n,"LinearTransferOETF"];case en:case Ia:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Go(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+hp(i.getShaderSource(e),o)}else return s}function fp(i,e){const t=up(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function dp(i,e){let t;switch(e){case Rc:t="Linear";break;case Cc:t="Reinhard";break;case Pc:t="Cineon";break;case Lc:t="ACESFilmic";break;case Ic:t="AgX";break;case Uc:t="Neutral";break;case Dc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ss=new N;function pp(){Qe.getLuminanceCoefficients(Ss);const i=Ss.x.toFixed(4),e=Ss.y.toFixed(4),t=Ss.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bi).join(`
`)}function gp(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _p(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function Bi(i){return i!==""}function ko(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ho(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ma(i){return i.replace(vp,Mp)}const xp=new Map;function Mp(i,e){let t=Ge[e];if(t===void 0){const n=xp.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ma(t)}const yp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vo(i){return i.replace(yp,Sp)}function Sp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wo(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ep(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===hl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===un&&(e="SHADOWMAP_TYPE_VSM"),e}function bp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Mi:case yi:e="ENVMAP_TYPE_CUBE";break;case Hs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wp(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case yi:e="ENVMAP_MODE_REFRACTION";break}return e}function Tp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fl:e="ENVMAP_BLENDING_MULTIPLY";break;case Tc:e="ENVMAP_BLENDING_MIX";break;case Ac:e="ENVMAP_BLENDING_ADD";break}return e}function Ap(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Rp(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,l=t.fragmentShader;const a=Ep(t),c=bp(t),u=wp(t),d=Tp(t),f=Ap(t),h=mp(t),v=gp(r),y=s.createProgram();let g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Bi).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Bi).join(`
`),p.length>0&&(p+=`
`)):(g=[Wo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bi).join(`
`),p=[Wo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Dn?dp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,fp("linearToOutputTexel",t.outputColorSpace),pp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bi).join(`
`)),o=Ma(o),o=ko(o,t),o=Ho(o,t),l=Ma(l),l=ko(l,t),l=Ho(l,t),o=Vo(o),l=Vo(l),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===oo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+g+o,E=M+p+l,C=Bo(s,s.VERTEX_SHADER,x),m=Bo(s,s.FRAGMENT_SHADER,E);s.attachShader(y,C),s.attachShader(y,m),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function w(S){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(y).trim(),U=s.getShaderInfoLog(C).trim(),F=s.getShaderInfoLog(m).trim();let O=!0,D=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,m);else{const V=Go(s,C,"vertex"),L=Go(s,m,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+z+`
`+V+`
`+L)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(U===""||F==="")&&(D=!1);D&&(S.diagnostics={runnable:O,programLog:z,vertexShader:{log:U,prefix:g},fragmentShader:{log:F,prefix:p}})}s.deleteShader(C),s.deleteShader(m),A=new Us(s,y),I=_p(s,y)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let I;this.getAttributes=function(){return I===void 0&&w(this),I};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,lp)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cp++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=m,this}let Cp=0;class Pp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Lp(e),t.set(e,n)),n}}class Lp{constructor(e){this.id=Cp++,this.code=e,this.usedTimes=0}}function Dp(i,e,t,n,s,r,o){const l=new Ua,a=new Pp,c=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,h=s.vertexTextures;let v=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,S,z,U,F){const O=U.fog,D=F.geometry,V=_.isMeshStandardMaterial?U.environment:null,L=(_.isMeshStandardMaterial?t:e).get(_.envMap||V),te=L&&L.mapping===Hs?L.image.height:null,se=y[_.type];_.precision!==null&&(v=s.getMaxPrecision(_.precision),v!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",v,"instead."));const ne=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ve=ne!==void 0?ne.length:0;let xe=0;D.morphAttributes.position!==void 0&&(xe=1),D.morphAttributes.normal!==void 0&&(xe=2),D.morphAttributes.color!==void 0&&(xe=3);let q,Z,j,le;if(se){const Ct=tn[se];q=Ct.vertexShader,Z=Ct.fragmentShader}else q=_.vertexShader,Z=_.fragmentShader,a.update(_),j=a.getVertexShaderID(_),le=a.getFragmentShaderID(_);const Re=i.getRenderTarget(),ce=F.isInstancedMesh===!0,fe=F.isBatchedMesh===!0,ee=!!_.map,ie=!!_.matcap,P=!!L,He=!!_.aoMap,Me=!!_.lightMap,Ue=!!_.bumpMap,Ae=!!_.normalMap,qe=!!_.displacementMap,Le=!!_.emissiveMap,R=!!_.metalnessMap,b=!!_.roughnessMap,H=_.anisotropy>0,J=_.clearcoat>0,Q=_.dispersion>0,K=_.iridescence>0,we=_.sheen>0,ue=_.transmission>0,ye=H&&!!_.anisotropyMap,Ke=J&&!!_.clearcoatMap,ae=J&&!!_.clearcoatNormalMap,Se=J&&!!_.clearcoatRoughnessMap,Fe=K&&!!_.iridescenceMap,ze=K&&!!_.iridescenceThicknessMap,Ee=we&&!!_.sheenColorMap,Xe=we&&!!_.sheenRoughnessMap,Be=!!_.specularMap,rt=!!_.specularColorMap,B=!!_.specularIntensityMap,me=ue&&!!_.transmissionMap,Y=ue&&!!_.thicknessMap,$=!!_.gradientMap,de=!!_.alphaMap,ge=_.alphaTest>0,Ye=!!_.alphaHash,ut=!!_.extensions;let Rt=Dn;_.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(Rt=i.toneMapping);const Ze={shaderID:se,shaderType:_.type,shaderName:_.name,vertexShader:q,fragmentShader:Z,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:v,batching:fe,batchingColor:fe&&F._colorsTexture!==null,instancing:ce,instancingColor:ce&&F.instanceColor!==null,instancingMorph:ce&&F.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:pn,alphaToCoverage:!!_.alphaToCoverage,map:ee,matcap:ie,envMap:P,envMapMode:P&&L.mapping,envMapCubeUVHeight:te,aoMap:He,lightMap:Me,bumpMap:Ue,normalMap:Ae,displacementMap:h&&qe,emissiveMap:Le,normalMapObjectSpace:Ae&&_.normalMapType===zc,normalMapTangentSpace:Ae&&_.normalMapType===El,metalnessMap:R,roughnessMap:b,anisotropy:H,anisotropyMap:ye,clearcoat:J,clearcoatMap:Ke,clearcoatNormalMap:ae,clearcoatRoughnessMap:Se,dispersion:Q,iridescence:K,iridescenceMap:Fe,iridescenceThicknessMap:ze,sheen:we,sheenColorMap:Ee,sheenRoughnessMap:Xe,specularMap:Be,specularColorMap:rt,specularIntensityMap:B,transmission:ue,transmissionMap:me,thicknessMap:Y,gradientMap:$,opaque:_.transparent===!1&&_.blending===gi&&_.alphaToCoverage===!1,alphaMap:de,alphaTest:ge,alphaHash:Ye,combine:_.combine,mapUv:ee&&g(_.map.channel),aoMapUv:He&&g(_.aoMap.channel),lightMapUv:Me&&g(_.lightMap.channel),bumpMapUv:Ue&&g(_.bumpMap.channel),normalMapUv:Ae&&g(_.normalMap.channel),displacementMapUv:qe&&g(_.displacementMap.channel),emissiveMapUv:Le&&g(_.emissiveMap.channel),metalnessMapUv:R&&g(_.metalnessMap.channel),roughnessMapUv:b&&g(_.roughnessMap.channel),anisotropyMapUv:ye&&g(_.anisotropyMap.channel),clearcoatMapUv:Ke&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ae&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&g(_.sheenRoughnessMap.channel),specularMapUv:Be&&g(_.specularMap.channel),specularColorMapUv:rt&&g(_.specularColorMap.channel),specularIntensityMapUv:B&&g(_.specularIntensityMap.channel),transmissionMapUv:me&&g(_.transmissionMap.channel),thicknessMapUv:Y&&g(_.thicknessMap.channel),alphaMapUv:de&&g(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ae||H),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(ee||de),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:f,skinning:F.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:xe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:ee&&_.map.isVideoTexture===!0&&Qe.getTransfer(_.map.colorSpace)===ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===fn,flipSided:_.side===Tt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ut&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&_.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ze.vertexUv1s=c.has(1),Ze.vertexUv2s=c.has(2),Ze.vertexUv3s=c.has(3),c.clear(),Ze}function M(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const z in _.defines)S.push(z),S.push(_.defines[z]);return _.isRawShaderMaterial===!1&&(x(S,_),E(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function x(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function E(_,S){l.disableAll(),S.supportsVertexTextures&&l.enable(0),S.instancing&&l.enable(1),S.instancingColor&&l.enable(2),S.instancingMorph&&l.enable(3),S.matcap&&l.enable(4),S.envMap&&l.enable(5),S.normalMapObjectSpace&&l.enable(6),S.normalMapTangentSpace&&l.enable(7),S.clearcoat&&l.enable(8),S.iridescence&&l.enable(9),S.alphaTest&&l.enable(10),S.vertexColors&&l.enable(11),S.vertexAlphas&&l.enable(12),S.vertexUv1s&&l.enable(13),S.vertexUv2s&&l.enable(14),S.vertexUv3s&&l.enable(15),S.vertexTangents&&l.enable(16),S.anisotropy&&l.enable(17),S.alphaHash&&l.enable(18),S.batching&&l.enable(19),S.dispersion&&l.enable(20),S.batchingColor&&l.enable(21),_.push(l.mask),l.disableAll(),S.fog&&l.enable(0),S.useFog&&l.enable(1),S.flatShading&&l.enable(2),S.logarithmicDepthBuffer&&l.enable(3),S.reverseDepthBuffer&&l.enable(4),S.skinning&&l.enable(5),S.morphTargets&&l.enable(6),S.morphNormals&&l.enable(7),S.morphColors&&l.enable(8),S.premultipliedAlpha&&l.enable(9),S.shadowMapEnabled&&l.enable(10),S.doubleSided&&l.enable(11),S.flipSided&&l.enable(12),S.useDepthPacking&&l.enable(13),S.dithering&&l.enable(14),S.transmission&&l.enable(15),S.sheen&&l.enable(16),S.opaque&&l.enable(17),S.pointsUvs&&l.enable(18),S.decodeVideoTexture&&l.enable(19),S.alphaToCoverage&&l.enable(20),_.push(l.mask)}function C(_){const S=y[_.type];let z;if(S){const U=tn[S];z=ph.clone(U.uniforms)}else z=_.uniforms;return z}function m(_,S){let z;for(let U=0,F=u.length;U<F;U++){const O=u[U];if(O.cacheKey===S){z=O,++z.usedTimes;break}}return z===void 0&&(z=new Rp(i,S,_,r),u.push(z)),z}function w(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),_.destroy()}}function A(_){a.remove(_)}function I(){a.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:C,acquireProgram:m,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:I}}function Ip(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Up(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Xo(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qo(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,h,v,y,g){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:h,groupOrder:v,renderOrder:d.renderOrder,z:y,group:g},i[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=h,p.groupOrder=v,p.renderOrder=d.renderOrder,p.z=y,p.group=g),e++,p}function l(d,f,h,v,y,g){const p=o(d,f,h,v,y,g);h.transmission>0?n.push(p):h.transparent===!0?s.push(p):t.push(p)}function a(d,f,h,v,y,g){const p=o(d,f,h,v,y,g);h.transmission>0?n.unshift(p):h.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,f){t.length>1&&t.sort(d||Up),n.length>1&&n.sort(f||Xo),s.length>1&&s.sort(f||Xo)}function u(){for(let d=e,f=i.length;d<f;d++){const h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:a,finish:u,sort:c}}function Np(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new qo,i.set(n,[o])):s>=r.length?(o=new qo,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Op(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ie};break;case"SpotLight":t={position:new N,direction:new N,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Fp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let zp=0;function Bp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gp(i){const e=new Op,t=Fp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const s=new N,r=new nt,o=new nt;function l(c){let u=0,d=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let h=0,v=0,y=0,g=0,p=0,M=0,x=0,E=0,C=0,m=0,w=0;c.sort(Bp);for(let I=0,_=c.length;I<_;I++){const S=c[I],z=S.color,U=S.intensity,F=S.distance,O=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=z.r*U,d+=z.g*U,f+=z.b*U;else if(S.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(S.sh.coefficients[D],U);w++}else if(S.isDirectionalLight){const D=e.get(S);if(D.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const V=S.shadow,L=t.get(S);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,n.directionalShadow[h]=L,n.directionalShadowMap[h]=O,n.directionalShadowMatrix[h]=S.shadow.matrix,M++}n.directional[h]=D,h++}else if(S.isSpotLight){const D=e.get(S);D.position.setFromMatrixPosition(S.matrixWorld),D.color.copy(z).multiplyScalar(U),D.distance=F,D.coneCos=Math.cos(S.angle),D.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),D.decay=S.decay,n.spot[y]=D;const V=S.shadow;if(S.map&&(n.spotLightMap[C]=S.map,C++,V.updateMatrices(S),S.castShadow&&m++),n.spotLightMatrix[y]=V.matrix,S.castShadow){const L=t.get(S);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,n.spotShadow[y]=L,n.spotShadowMap[y]=O,E++}y++}else if(S.isRectAreaLight){const D=e.get(S);D.color.copy(z).multiplyScalar(U),D.halfWidth.set(S.width*.5,0,0),D.halfHeight.set(0,S.height*.5,0),n.rectArea[g]=D,g++}else if(S.isPointLight){const D=e.get(S);if(D.color.copy(S.color).multiplyScalar(S.intensity),D.distance=S.distance,D.decay=S.decay,S.castShadow){const V=S.shadow,L=t.get(S);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,L.shadowCameraNear=V.camera.near,L.shadowCameraFar=V.camera.far,n.pointShadow[v]=L,n.pointShadowMap[v]=O,n.pointShadowMatrix[v]=S.shadow.matrix,x++}n.point[v]=D,v++}else if(S.isHemisphereLight){const D=e.get(S);D.skyColor.copy(S.color).multiplyScalar(U),D.groundColor.copy(S.groundColor).multiplyScalar(U),n.hemi[p]=D,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==h||A.pointLength!==v||A.spotLength!==y||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==x||A.numSpotShadows!==E||A.numSpotMaps!==C||A.numLightProbes!==w)&&(n.directional.length=h,n.spot.length=y,n.rectArea.length=g,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=E+C-m,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=m,n.numLightProbes=w,A.directionalLength=h,A.pointLength=v,A.spotLength=y,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=x,A.numSpotShadows=E,A.numSpotMaps=C,A.numLightProbes=w,n.version=zp++)}function a(c,u){let d=0,f=0,h=0,v=0,y=0;const g=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isDirectionalLight){const E=n.directional[d];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(x.isSpotLight){const E=n.spot[h];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(x.isRectAreaLight){const E=n.rectArea[v];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(x.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const E=n.hemi[y];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(g),y++}}}return{setup:l,setupView:a,state:n}}function Yo(i){const e=new Gp(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function l(){e.setup(t)}function a(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:l,setupLightsView:a,pushLight:r,pushShadow:o}}function kp(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let l;return o===void 0?(l=new Yo(i),e.set(s,[l])):r>=o.length?(l=new Yo(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}class Hp extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Vp extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Wp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xp=`uniform sampler2D shadow_pass;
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
}`;function qp(i,e,t){let n=new Fa;const s=new _e,r=new _e,o=new st,l=new Hp({depthPacking:Fc}),a=new Vp,c={},u=t.maxTextureSize,d={[In]:Tt,[Tt]:In,[fn]:fn},f=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Wp,fragmentShader:Xp}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const v=new yt;v.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new xt(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cl;let p=this.type;this.render=function(m,w,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||m.length===0)return;const I=i.getRenderTarget(),_=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ln),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const U=p!==un&&this.type===un,F=p===un&&this.type!==un;for(let O=0,D=m.length;O<D;O++){const V=m[O],L=V.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);const te=L.getFrameExtents();if(s.multiply(te),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/te.x),s.x=r.x*te.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/te.y),s.y=r.y*te.y,L.mapSize.y=r.y)),L.map===null||U===!0||F===!0){const ne=this.type!==un?{minFilter:Dt,magFilter:Dt}:{};L.map!==null&&L.map.dispose(),L.map=new Un(s.x,s.y,ne),L.map.texture.name=V.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();const se=L.getViewportCount();for(let ne=0;ne<se;ne++){const ve=L.getViewport(ne);o.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),z.viewport(o),L.updateMatrices(V,ne),n=L.getFrustum(),E(w,A,L.camera,V,this.type)}L.isPointLightShadow!==!0&&this.type===un&&M(L,A),L.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(I,_,S)};function M(m,w){const A=e.update(y);f.defines.VSM_SAMPLES!==m.blurSamples&&(f.defines.VSM_SAMPLES=m.blurSamples,h.defines.VSM_SAMPLES=m.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),m.mapPass===null&&(m.mapPass=new Un(s.x,s.y)),f.uniforms.shadow_pass.value=m.map.texture,f.uniforms.resolution.value=m.mapSize,f.uniforms.radius.value=m.radius,i.setRenderTarget(m.mapPass),i.clear(),i.renderBufferDirect(w,null,A,f,y,null),h.uniforms.shadow_pass.value=m.mapPass.texture,h.uniforms.resolution.value=m.mapSize,h.uniforms.radius.value=m.radius,i.setRenderTarget(m.map),i.clear(),i.renderBufferDirect(w,null,A,h,y,null)}function x(m,w,A,I){let _=null;const S=A.isPointLight===!0?m.customDistanceMaterial:m.customDepthMaterial;if(S!==void 0)_=S;else if(_=A.isPointLight===!0?a:l,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const z=_.uuid,U=w.uuid;let F=c[z];F===void 0&&(F={},c[z]=F);let O=F[U];O===void 0&&(O=_.clone(),F[U]=O,w.addEventListener("dispose",C)),_=O}if(_.visible=w.visible,_.wireframe=w.wireframe,I===un?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:d[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const z=i.properties.get(_);z.light=A}return _}function E(m,w,A,I,_){if(m.visible===!1)return;if(m.layers.test(w.layers)&&(m.isMesh||m.isLine||m.isPoints)&&(m.castShadow||m.receiveShadow&&_===un)&&(!m.frustumCulled||n.intersectsObject(m))){m.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,m.matrixWorld);const U=e.update(m),F=m.material;if(Array.isArray(F)){const O=U.groups;for(let D=0,V=O.length;D<V;D++){const L=O[D],te=F[L.materialIndex];if(te&&te.visible){const se=x(m,te,I,_);m.onBeforeShadow(i,m,w,A,U,se,L),i.renderBufferDirect(A,null,U,se,m,L),m.onAfterShadow(i,m,w,A,U,se,L)}}}else if(F.visible){const O=x(m,F,I,_);m.onBeforeShadow(i,m,w,A,U,O,null),i.renderBufferDirect(A,null,U,O,m,null),m.onAfterShadow(i,m,w,A,U,O,null)}}const z=m.children;for(let U=0,F=z.length;U<F;U++)E(z[U],w,A,I,_)}function C(m){m.target.removeEventListener("dispose",C);for(const A in c){const I=c[A],_=m.target.uuid;_ in I&&(I[_].dispose(),delete I[_])}}}const Yp={[Or]:Fr,[zr]:kr,[Br]:Hr,[xi]:Gr,[Fr]:Or,[kr]:zr,[Hr]:Br,[Gr]:xi};function Kp(i){function e(){let B=!1;const me=new st;let Y=null;const $=new st(0,0,0,0);return{setMask:function(de){Y!==de&&!B&&(i.colorMask(de,de,de,de),Y=de)},setLocked:function(de){B=de},setClear:function(de,ge,Ye,ut,Rt){Rt===!0&&(de*=ut,ge*=ut,Ye*=ut),me.set(de,ge,Ye,ut),$.equals(me)===!1&&(i.clearColor(de,ge,Ye,ut),$.copy(me))},reset:function(){B=!1,Y=null,$.set(-1,0,0,0)}}}function t(){let B=!1,me=!1,Y=null,$=null,de=null;return{setReversed:function(ge){me=ge},setTest:function(ge){ge?j(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(ge){Y!==ge&&!B&&(i.depthMask(ge),Y=ge)},setFunc:function(ge){if(me&&(ge=Yp[ge]),$!==ge){switch(ge){case Or:i.depthFunc(i.NEVER);break;case Fr:i.depthFunc(i.ALWAYS);break;case zr:i.depthFunc(i.LESS);break;case xi:i.depthFunc(i.LEQUAL);break;case Br:i.depthFunc(i.EQUAL);break;case Gr:i.depthFunc(i.GEQUAL);break;case kr:i.depthFunc(i.GREATER);break;case Hr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=ge}},setLocked:function(ge){B=ge},setClear:function(ge){de!==ge&&(i.clearDepth(ge),de=ge)},reset:function(){B=!1,Y=null,$=null,de=null}}}function n(){let B=!1,me=null,Y=null,$=null,de=null,ge=null,Ye=null,ut=null,Rt=null;return{setTest:function(Ze){B||(Ze?j(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(Ze){me!==Ze&&!B&&(i.stencilMask(Ze),me=Ze)},setFunc:function(Ze,Ct,rn){(Y!==Ze||$!==Ct||de!==rn)&&(i.stencilFunc(Ze,Ct,rn),Y=Ze,$=Ct,de=rn)},setOp:function(Ze,Ct,rn){(ge!==Ze||Ye!==Ct||ut!==rn)&&(i.stencilOp(Ze,Ct,rn),ge=Ze,Ye=Ct,ut=rn)},setLocked:function(Ze){B=Ze},setClear:function(Ze){Rt!==Ze&&(i.clearStencil(Ze),Rt=Ze)},reset:function(){B=!1,me=null,Y=null,$=null,de=null,ge=null,Ye=null,ut=null,Rt=null}}}const s=new e,r=new t,o=new n,l=new WeakMap,a=new WeakMap;let c={},u={},d=new WeakMap,f=[],h=null,v=!1,y=null,g=null,p=null,M=null,x=null,E=null,C=null,m=new Ie(0,0,0),w=0,A=!1,I=null,_=null,S=null,z=null,U=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,D=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=D>=1):V.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=D>=2);let L=null,te={};const se=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),ve=new st().fromArray(se),xe=new st().fromArray(ne);function q(B,me,Y,$){const de=new Uint8Array(4),ge=i.createTexture();i.bindTexture(B,ge),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<Y;Ye++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(me+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return ge}const Z={};Z[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),j(i.DEPTH_TEST),r.setFunc(xi),Me(!1),Ue(to),j(i.CULL_FACE),P(Ln);function j(B){c[B]!==!0&&(i.enable(B),c[B]=!0)}function le(B){c[B]!==!1&&(i.disable(B),c[B]=!1)}function Re(B,me){return u[B]!==me?(i.bindFramebuffer(B,me),u[B]=me,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function ce(B,me){let Y=f,$=!1;if(B){Y=d.get(me),Y===void 0&&(Y=[],d.set(me,Y));const de=B.textures;if(Y.length!==de.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Ye=de.length;ge<Ye;ge++)Y[ge]=i.COLOR_ATTACHMENT0+ge;Y.length=de.length,$=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,$=!0);$&&i.drawBuffers(Y)}function fe(B){return h!==B?(i.useProgram(B),h=B,!0):!1}const ee={[Vn]:i.FUNC_ADD,[hc]:i.FUNC_SUBTRACT,[uc]:i.FUNC_REVERSE_SUBTRACT};ee[fc]=i.MIN,ee[dc]=i.MAX;const ie={[pc]:i.ZERO,[zi]:i.ONE,[mc]:i.SRC_COLOR,[Ur]:i.SRC_ALPHA,[yc]:i.SRC_ALPHA_SATURATE,[xc]:i.DST_COLOR,[_c]:i.DST_ALPHA,[gc]:i.ONE_MINUS_SRC_COLOR,[Nr]:i.ONE_MINUS_SRC_ALPHA,[Mc]:i.ONE_MINUS_DST_COLOR,[vc]:i.ONE_MINUS_DST_ALPHA,[Sc]:i.CONSTANT_COLOR,[Ec]:i.ONE_MINUS_CONSTANT_COLOR,[bc]:i.CONSTANT_ALPHA,[wc]:i.ONE_MINUS_CONSTANT_ALPHA};function P(B,me,Y,$,de,ge,Ye,ut,Rt,Ze){if(B===Ln){v===!0&&(le(i.BLEND),v=!1);return}if(v===!1&&(j(i.BLEND),v=!0),B!==ul){if(B!==y||Ze!==A){if((g!==Vn||x!==Vn)&&(i.blendEquation(i.FUNC_ADD),g=Vn,x=Vn),Ze)switch(B){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case no:i.blendFunc(i.ONE,i.ONE);break;case io:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case so:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case no:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case io:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case so:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}p=null,M=null,E=null,C=null,m.set(0,0,0),w=0,y=B,A=Ze}return}de=de||me,ge=ge||Y,Ye=Ye||$,(me!==g||de!==x)&&(i.blendEquationSeparate(ee[me],ee[de]),g=me,x=de),(Y!==p||$!==M||ge!==E||Ye!==C)&&(i.blendFuncSeparate(ie[Y],ie[$],ie[ge],ie[Ye]),p=Y,M=$,E=ge,C=Ye),(ut.equals(m)===!1||Rt!==w)&&(i.blendColor(ut.r,ut.g,ut.b,Rt),m.copy(ut),w=Rt),y=B,A=!1}function He(B,me){B.side===fn?le(i.CULL_FACE):j(i.CULL_FACE);let Y=B.side===Tt;me&&(Y=!Y),Me(Y),B.blending===gi&&B.transparent===!1?P(Ln):P(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),s.setMask(B.colorWrite);const $=B.stencilWrite;o.setTest($),$&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),qe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(B){I!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),I=B)}function Ue(B){B!==lc?(j(i.CULL_FACE),B!==_&&(B===to?i.cullFace(i.BACK):B===cc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),_=B}function Ae(B){B!==S&&(O&&i.lineWidth(B),S=B)}function qe(B,me,Y){B?(j(i.POLYGON_OFFSET_FILL),(z!==me||U!==Y)&&(i.polygonOffset(me,Y),z=me,U=Y)):le(i.POLYGON_OFFSET_FILL)}function Le(B){B?j(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function R(B){B===void 0&&(B=i.TEXTURE0+F-1),L!==B&&(i.activeTexture(B),L=B)}function b(B,me,Y){Y===void 0&&(L===null?Y=i.TEXTURE0+F-1:Y=L);let $=te[Y];$===void 0&&($={type:void 0,texture:void 0},te[Y]=$),($.type!==B||$.texture!==me)&&(L!==Y&&(i.activeTexture(Y),L=Y),i.bindTexture(B,me||Z[B]),$.type=B,$.texture=me)}function H(){const B=te[L];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function we(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ke(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ze(B){ve.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ve.copy(B))}function Ee(B){xe.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),xe.copy(B))}function Xe(B,me){let Y=a.get(me);Y===void 0&&(Y=new WeakMap,a.set(me,Y));let $=Y.get(B);$===void 0&&($=i.getUniformBlockIndex(me,B.name),Y.set(B,$))}function Be(B,me){const $=a.get(me).get(B);l.get(me)!==$&&(i.uniformBlockBinding(me,$,B.__bindingPointIndex),l.set(me,$))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},L=null,te={},u={},d=new WeakMap,f=[],h=null,v=!1,y=null,g=null,p=null,M=null,x=null,E=null,C=null,m=new Ie(0,0,0),w=0,A=!1,I=null,_=null,S=null,z=null,U=null,ve.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:j,disable:le,bindFramebuffer:Re,drawBuffers:ce,useProgram:fe,setBlending:P,setMaterial:He,setFlipSided:Me,setCullFace:Ue,setLineWidth:Ae,setPolygonOffset:qe,setScissorTest:Le,activeTexture:R,bindTexture:b,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:Se,texImage3D:Fe,updateUBOMapping:Xe,uniformBlockBinding:Be,texStorage2D:Ke,texStorage3D:ae,texSubImage2D:K,texSubImage3D:we,compressedTexSubImage2D:ue,compressedTexSubImage3D:ye,scissor:ze,viewport:Ee,reset:rt}}function Ko(i,e,t,n){const s=Jp(n);switch(t){case _l:return i*e;case xl:return i*e;case Ml:return i*e*2;case Ca:return i*e/s.components*s.byteLength;case Pa:return i*e/s.components*s.byteLength;case yl:return i*e*2/s.components*s.byteLength;case La:return i*e*2/s.components*s.byteLength;case vl:return i*e*3/s.components*s.byteLength;case Zt:return i*e*4/s.components*s.byteLength;case Da:return i*e*4/s.components*s.byteLength;case As:case Rs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cs:case Ps:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yr:case Jr:return Math.max(i,16)*Math.max(e,8)/4;case qr:case Kr:return Math.max(i,8)*Math.max(e,8)/2;case Zr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ea:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ta:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case na:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ra:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case aa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case oa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case la:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ca:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ua:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ls:case da:case pa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sl:case ma:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ga:case _a:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jp(i){switch(i){case sn:case pl:return{byteLength:1,components:1};case qi:case ml:case Yn:return{byteLength:2,components:1};case Aa:case Ra:return{byteLength:2,components:4};case qn:case Ta:case nn:return{byteLength:4,components:1};case gl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Zp(i,e,t,n,s,r,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,u=new WeakMap;let d;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,b){return h?new OffscreenCanvas(R,b):Gs("canvas")}function y(R,b,H){let J=1;const Q=Le(R);if((Q.width>H||Q.height>H)&&(J=H/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const K=Math.floor(J*Q.width),we=Math.floor(J*Q.height);d===void 0&&(d=v(K,we));const ue=b?v(K,we):d;return ue.width=K,ue.height=we,ue.getContext("2d").drawImage(R,0,0,K,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+we+")."),ue}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function g(R){return R.generateMipmaps&&R.minFilter!==Dt&&R.minFilter!==Lt}function p(R){i.generateMipmap(R)}function M(R,b,H,J,Q=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=b;if(b===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),b===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),b===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),b===i.RGBA){const we=Q?Os:Qe.getTransfer(J);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=we===ot?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(R,b){let H;return R?b===null||b===qn||b===Si?H=i.DEPTH24_STENCIL8:b===nn?H=i.DEPTH32F_STENCIL8:b===qi&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===qn||b===Si?H=i.DEPTH_COMPONENT24:b===nn?H=i.DEPTH_COMPONENT32F:b===qi&&(H=i.DEPTH_COMPONENT16),H}function E(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Dt&&R.minFilter!==Lt?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function C(R){const b=R.target;b.removeEventListener("dispose",C),w(b),b.isVideoTexture&&u.delete(b)}function m(R){const b=R.target;b.removeEventListener("dispose",m),I(b)}function w(R){const b=n.get(R);if(b.__webglInit===void 0)return;const H=R.source,J=f.get(H);if(J){const Q=J[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&A(R),Object.keys(J).length===0&&f.delete(H)}n.remove(R)}function A(R){const b=n.get(R);i.deleteTexture(b.__webglTexture);const H=R.source,J=f.get(H);delete J[b.__cacheKey],o.memory.textures--}function I(R){const b=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let Q=0;Q<b.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=R.textures;for(let J=0,Q=H.length;J<Q;J++){const K=n.get(H[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(H[J])}n.remove(R)}let _=0;function S(){_=0}function z(){const R=_;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),_+=1,R}function U(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function F(R,b){const H=n.get(R);if(R.isVideoTexture&&Ae(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xe(H,R,b);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function O(R,b){const H=n.get(R);if(R.version>0&&H.__version!==R.version){xe(H,R,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function D(R,b){const H=n.get(R);if(R.version>0&&H.__version!==R.version){xe(H,R,b);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function V(R,b){const H=n.get(R);if(R.version>0&&H.__version!==R.version){q(H,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}const L={[Ns]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[Xr]:i.MIRRORED_REPEAT},te={[Dt]:i.NEAREST,[Nc]:i.NEAREST_MIPMAP_NEAREST,[ns]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[js]:i.LINEAR_MIPMAP_NEAREST,[Cn]:i.LINEAR_MIPMAP_LINEAR},se={[Bc]:i.NEVER,[Xc]:i.ALWAYS,[Gc]:i.LESS,[bl]:i.LEQUAL,[kc]:i.EQUAL,[Wc]:i.GEQUAL,[Hc]:i.GREATER,[Vc]:i.NOTEQUAL};function ne(R,b){if(b.type===nn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Lt||b.magFilter===js||b.magFilter===ns||b.magFilter===Cn||b.minFilter===Lt||b.minFilter===js||b.minFilter===ns||b.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,L[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,L[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,L[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,te[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,te[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,se[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Dt||b.minFilter!==ns&&b.minFilter!==Cn||b.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ve(R,b){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",C));const J=b.source;let Q=f.get(J);Q===void 0&&(Q={},f.set(J,Q));const K=U(b);if(K!==R.__cacheKey){Q[K]===void 0&&(Q[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[K].usedTimes++;const we=Q[R.__cacheKey];we!==void 0&&(Q[R.__cacheKey].usedTimes--,we.usedTimes===0&&A(b)),R.__cacheKey=K,R.__webglTexture=Q[K].texture}return H}function xe(R,b,H){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);const Q=ve(R,b),K=b.source;t.bindTexture(J,R.__webglTexture,i.TEXTURE0+H);const we=n.get(K);if(K.version!==we.__version||Q===!0){t.activeTexture(i.TEXTURE0+H);const ue=Qe.getPrimaries(Qe.workingColorSpace),ye=b.colorSpace===wn?null:Qe.getPrimaries(b.colorSpace),Ke=b.colorSpace===wn||ue===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ae=y(b.image,!1,s.maxTextureSize);ae=qe(b,ae);const Se=r.convert(b.format,b.colorSpace),Fe=r.convert(b.type);let ze=M(b.internalFormat,Se,Fe,b.colorSpace,b.isVideoTexture);ne(J,b);let Ee;const Xe=b.mipmaps,Be=b.isVideoTexture!==!0,rt=we.__version===void 0||Q===!0,B=K.dataReady,me=E(b,ae);if(b.isDepthTexture)ze=x(b.format===Ei,b.type),rt&&(Be?t.texStorage2D(i.TEXTURE_2D,1,ze,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,ze,ae.width,ae.height,0,Se,Fe,null));else if(b.isDataTexture)if(Xe.length>0){Be&&rt&&t.texStorage2D(i.TEXTURE_2D,me,ze,Xe[0].width,Xe[0].height);for(let Y=0,$=Xe.length;Y<$;Y++)Ee=Xe[Y],Be?B&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ee.width,Ee.height,Se,Fe,Ee.data):t.texImage2D(i.TEXTURE_2D,Y,ze,Ee.width,Ee.height,0,Se,Fe,Ee.data);b.generateMipmaps=!1}else Be?(rt&&t.texStorage2D(i.TEXTURE_2D,me,ze,ae.width,ae.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,Se,Fe,ae.data)):t.texImage2D(i.TEXTURE_2D,0,ze,ae.width,ae.height,0,Se,Fe,ae.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Be&&rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,ze,Xe[0].width,Xe[0].height,ae.depth);for(let Y=0,$=Xe.length;Y<$;Y++)if(Ee=Xe[Y],b.format!==Zt)if(Se!==null)if(Be){if(B)if(b.layerUpdates.size>0){const de=Ko(Ee.width,Ee.height,b.format,b.type);for(const ge of b.layerUpdates){const Ye=Ee.data.subarray(ge*de/Ee.data.BYTES_PER_ELEMENT,(ge+1)*de/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ge,Ee.width,Ee.height,1,Se,Ye,0,0)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Ee.width,Ee.height,ae.depth,Se,Ee.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,ze,Ee.width,Ee.height,ae.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Ee.width,Ee.height,ae.depth,Se,Fe,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,ze,Ee.width,Ee.height,ae.depth,0,Se,Fe,Ee.data)}else{Be&&rt&&t.texStorage2D(i.TEXTURE_2D,me,ze,Xe[0].width,Xe[0].height);for(let Y=0,$=Xe.length;Y<$;Y++)Ee=Xe[Y],b.format!==Zt?Se!==null?Be?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Ee.width,Ee.height,Se,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,ze,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?B&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ee.width,Ee.height,Se,Fe,Ee.data):t.texImage2D(i.TEXTURE_2D,Y,ze,Ee.width,Ee.height,0,Se,Fe,Ee.data)}else if(b.isDataArrayTexture)if(Be){if(rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,ze,ae.width,ae.height,ae.depth),B)if(b.layerUpdates.size>0){const Y=Ko(ae.width,ae.height,b.format,b.type);for(const $ of b.layerUpdates){const de=ae.data.subarray($*Y/ae.data.BYTES_PER_ELEMENT,($+1)*Y/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,ae.width,ae.height,1,Se,Fe,de)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,Fe,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,ae.width,ae.height,ae.depth,0,Se,Fe,ae.data);else if(b.isData3DTexture)Be?(rt&&t.texStorage3D(i.TEXTURE_3D,me,ze,ae.width,ae.height,ae.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,Fe,ae.data)):t.texImage3D(i.TEXTURE_3D,0,ze,ae.width,ae.height,ae.depth,0,Se,Fe,ae.data);else if(b.isFramebufferTexture){if(rt)if(Be)t.texStorage2D(i.TEXTURE_2D,me,ze,ae.width,ae.height);else{let Y=ae.width,$=ae.height;for(let de=0;de<me;de++)t.texImage2D(i.TEXTURE_2D,de,ze,Y,$,0,Se,Fe,null),Y>>=1,$>>=1}}else if(Xe.length>0){if(Be&&rt){const Y=Le(Xe[0]);t.texStorage2D(i.TEXTURE_2D,me,ze,Y.width,Y.height)}for(let Y=0,$=Xe.length;Y<$;Y++)Ee=Xe[Y],Be?B&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Se,Fe,Ee):t.texImage2D(i.TEXTURE_2D,Y,ze,Se,Fe,Ee);b.generateMipmaps=!1}else if(Be){if(rt){const Y=Le(ae);t.texStorage2D(i.TEXTURE_2D,me,ze,Y.width,Y.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Fe,ae)}else t.texImage2D(i.TEXTURE_2D,0,ze,Se,Fe,ae);g(b)&&p(J),we.__version=K.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function q(R,b,H){if(b.image.length!==6)return;const J=ve(R,b),Q=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);const K=n.get(Q);if(Q.version!==K.__version||J===!0){t.activeTexture(i.TEXTURE0+H);const we=Qe.getPrimaries(Qe.workingColorSpace),ue=b.colorSpace===wn?null:Qe.getPrimaries(b.colorSpace),ye=b.colorSpace===wn||we===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);const Ke=b.isCompressedTexture||b.image[0].isCompressedTexture,ae=b.image[0]&&b.image[0].isDataTexture,Se=[];for(let $=0;$<6;$++)!Ke&&!ae?Se[$]=y(b.image[$],!0,s.maxCubemapSize):Se[$]=ae?b.image[$].image:b.image[$],Se[$]=qe(b,Se[$]);const Fe=Se[0],ze=r.convert(b.format,b.colorSpace),Ee=r.convert(b.type),Xe=M(b.internalFormat,ze,Ee,b.colorSpace),Be=b.isVideoTexture!==!0,rt=K.__version===void 0||J===!0,B=Q.dataReady;let me=E(b,Fe);ne(i.TEXTURE_CUBE_MAP,b);let Y;if(Ke){Be&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Xe,Fe.width,Fe.height);for(let $=0;$<6;$++){Y=Se[$].mipmaps;for(let de=0;de<Y.length;de++){const ge=Y[de];b.format!==Zt?ze!==null?Be?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,de,0,0,ge.width,ge.height,ze,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,de,Xe,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,de,0,0,ge.width,ge.height,ze,Ee,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,de,Xe,ge.width,ge.height,0,ze,Ee,ge.data)}}}else{if(Y=b.mipmaps,Be&&rt){Y.length>0&&me++;const $=Le(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Xe,$.width,$.height)}for(let $=0;$<6;$++)if(ae){Be?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Se[$].width,Se[$].height,ze,Ee,Se[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xe,Se[$].width,Se[$].height,0,ze,Ee,Se[$].data);for(let de=0;de<Y.length;de++){const Ye=Y[de].image[$].image;Be?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,de+1,0,0,Ye.width,Ye.height,ze,Ee,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,de+1,Xe,Ye.width,Ye.height,0,ze,Ee,Ye.data)}}else{Be?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ze,Ee,Se[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xe,ze,Ee,Se[$]);for(let de=0;de<Y.length;de++){const ge=Y[de];Be?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,de+1,0,0,ze,Ee,ge.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,de+1,Xe,ze,Ee,ge.image[$])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),K.__version=Q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Z(R,b,H,J,Q,K){const we=r.convert(H.format,H.colorSpace),ue=r.convert(H.type),ye=M(H.internalFormat,we,ue,H.colorSpace);if(!n.get(b).__hasExternalTextures){const ae=Math.max(1,b.width>>K),Se=Math.max(1,b.height>>K);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,ye,ae,Se,b.depth,0,we,ue,null):t.texImage2D(Q,K,ye,ae,Se,0,we,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ue(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,n.get(H).__webglTexture,0,Me(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,n.get(H).__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(R,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){const J=b.depthTexture,Q=J&&J.isDepthTexture?J.type:null,K=x(b.stencilBuffer,Q),we=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=Me(b);Ue(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,K,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,R)}else{const J=b.textures;for(let Q=0;Q<J.length;Q++){const K=J[Q],we=r.convert(K.format,K.colorSpace),ue=r.convert(K.type),ye=M(K.internalFormat,we,ue,K.colorSpace),Ke=Me(b);H&&Ue(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,ye,b.width,b.height):Ue(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke,ye,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ye,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),F(b.depthTexture,0);const J=n.get(b.depthTexture).__webglTexture,Q=Me(b);if(b.depthTexture.format===_i)Ue(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(b.depthTexture.format===Ei)Ue(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Re(R){const b=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const J=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=J}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");le(b.__webglFramebuffer,R)}else if(H){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),j(b.__webglDepthbuffer[J],R,!1);else{const Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),j(b.__webglDepthbuffer,R,!1);else{const J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(R,b,H){const J=n.get(R);b!==void 0&&Z(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Re(R)}function fe(R){const b=R.texture,H=n.get(R),J=n.get(b);R.addEventListener("dispose",m);const Q=R.textures,K=R.isWebGLCubeRenderTarget===!0,we=Q.length>1;if(we||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[ue]=[];for(let ye=0;ye<b.mipmaps.length;ye++)H.__webglFramebuffer[ue][ye]=i.createFramebuffer()}else H.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let ue=0;ue<b.mipmaps.length;ue++)H.__webglFramebuffer[ue]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(we)for(let ue=0,ye=Q.length;ue<ye;ue++){const Ke=n.get(Q[ue]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Ue(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ue=0;ue<Q.length;ue++){const ye=Q[ue];H.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ue]);const Ke=r.convert(ye.format,ye.colorSpace),ae=r.convert(ye.type),Se=M(ye.internalFormat,Ke,ae,ye.colorSpace,R.isXRRenderTarget===!0),Fe=Me(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Se,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,H.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),j(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),ne(i.TEXTURE_CUBE_MAP,b);for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)Z(H.__webglFramebuffer[ue][ye],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye);else Z(H.__webglFramebuffer[ue],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ue=0,ye=Q.length;ue<ye;ue++){const Ke=Q[ue],ae=n.get(Ke);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),ne(i.TEXTURE_2D,Ke),Z(H.__webglFramebuffer,R,Ke,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,0),g(Ke)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,J.__webglTexture),ne(ue,b),b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)Z(H.__webglFramebuffer[ye],R,b,i.COLOR_ATTACHMENT0,ue,ye);else Z(H.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,ue,0);g(b)&&p(ue),t.unbindTexture()}R.depthBuffer&&Re(R)}function ee(R){const b=R.textures;for(let H=0,J=b.length;H<J;H++){const Q=b[H];if(g(Q)){const K=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,we=n.get(Q).__webglTexture;t.bindTexture(K,we),p(K),t.unbindTexture()}}}const ie=[],P=[];function He(R){if(R.samples>0){if(Ue(R)===!1){const b=R.textures,H=R.width,J=R.height;let Q=i.COLOR_BUFFER_BIT;const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(R),ue=b.length>1;if(ue)for(let ye=0;ye<b.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ye=0;ye<b.length;ye++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[ye]);const Ke=n.get(b[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,Q,i.NEAREST),a===!0&&(ie.length=0,P.length=0,ie.push(i.COLOR_ATTACHMENT0+ye),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ie.push(K),P.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let ye=0;ye<b.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,we.__webglColorRenderbuffer[ye]);const Ke=n.get(b[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&a){const b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Me(R){return Math.min(s.maxSamples,R.samples)}function Ue(R){const b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ae(R){const b=o.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function qe(R,b){const H=R.colorSpace,J=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==pn&&H!==wn&&(Qe.getTransfer(H)===ot?(J!==Zt||Q!==sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function Le(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=S,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=D,this.setTextureCube=V,this.rebindTextures=ce,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Ue}function $p(i,e){function t(n,s=wn){let r;const o=Qe.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===Aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pl)return i.BYTE;if(n===ml)return i.SHORT;if(n===qi)return i.UNSIGNED_SHORT;if(n===Ta)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===_l)return i.ALPHA;if(n===vl)return i.RGB;if(n===Zt)return i.RGBA;if(n===xl)return i.LUMINANCE;if(n===Ml)return i.LUMINANCE_ALPHA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===Ca)return i.RED;if(n===Pa)return i.RED_INTEGER;if(n===yl)return i.RG;if(n===La)return i.RG_INTEGER;if(n===Da)return i.RGBA_INTEGER;if(n===As||n===Rs||n===Cs||n===Ps)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===As)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===As)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ps)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qr||n===Yr||n===Kr||n===Jr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zr||n===$r||n===jr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zr||n===$r)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jr)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qr||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===fa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qr)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ea)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ta)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===na)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ia)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ra)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===aa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===la)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ca)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ha)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ua)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ls||n===da||n===pa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ls)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===ma||n===ga||n===_a)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ls)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Si?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class jp extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Gi extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qp={type:"move"};class Ar{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const g=t.getJointPose(y,n),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,v=.005;c.inputState.pinching&&f>h+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Gi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const em=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tm=`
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

}`;class nm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new At,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new $t({vertexShader:em,fragmentShader:tm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class im extends Kn{constructor(e,t){super();const n=this;let s=null,r=1,o=null,l="local-floor",a=1,c=null,u=null,d=null,f=null,h=null,v=null;const y=new nm,g=t.getContextAttributes();let p=null,M=null;const x=[],E=[],C=new _e;let m=null;const w=new Ht;w.layers.enable(1),w.viewport=new st;const A=new Ht;A.layers.enable(2),A.viewport=new st;const I=[w,A],_=new jp;_.layers.enable(1),_.layers.enable(2);let S=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=x[q];return Z===void 0&&(Z=new Ar,x[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=x[q];return Z===void 0&&(Z=new Ar,x[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=x[q];return Z===void 0&&(Z=new Ar,x[q]=Z),Z.getHandSpace()};function U(q){const Z=E.indexOf(q.inputSource);if(Z===-1)return;const j=x[Z];j!==void 0&&(j.update(q.inputSource,q.frame,c||o),j.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",O);for(let q=0;q<x.length;q++){const Z=E[q];Z!==null&&(E[q]=null,x[q].disconnect(Z))}S=null,z=null,y.reset(),e.setRenderTarget(p),h=null,f=null,d=null,s=null,M=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(m),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await t.makeXRCompatible(),m=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){const Z={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Un(h.framebufferWidth,h.framebufferHeight,{format:Zt,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let Z=null,j=null,le=null;g.depth&&(le=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=g.stencil?Ei:_i,j=g.stencil?Si:qn);const Re={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(Re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Un(f.textureWidth,f.textureHeight,{format:Zt,type:sn,depthTexture:new Ol(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function O(q){for(let Z=0;Z<q.removed.length;Z++){const j=q.removed[Z],le=E.indexOf(j);le>=0&&(E[le]=null,x[le].disconnect(j))}for(let Z=0;Z<q.added.length;Z++){const j=q.added[Z];let le=E.indexOf(j);if(le===-1){for(let ce=0;ce<x.length;ce++)if(ce>=E.length){E.push(j),le=ce;break}else if(E[ce]===null){E[ce]=j,le=ce;break}if(le===-1)break}const Re=x[le];Re&&Re.connect(j)}}const D=new N,V=new N;function L(q,Z,j){D.setFromMatrixPosition(Z.matrixWorld),V.setFromMatrixPosition(j.matrixWorld);const le=D.distanceTo(V),Re=Z.projectionMatrix.elements,ce=j.projectionMatrix.elements,fe=Re[14]/(Re[10]-1),ee=Re[14]/(Re[10]+1),ie=(Re[9]+1)/Re[5],P=(Re[9]-1)/Re[5],He=(Re[8]-1)/Re[0],Me=(ce[8]+1)/ce[0],Ue=fe*He,Ae=fe*Me,qe=le/(-He+Me),Le=qe*-He;if(Z.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Le),q.translateZ(qe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Re[10]===-1)q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const R=fe+qe,b=ee+qe,H=Ue-Le,J=Ae+(le-Le),Q=ie*ee/b*R,K=P*ee/b*R;q.projectionMatrix.makePerspective(H,J,Q,K,R,b),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function te(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Z=q.near,j=q.far;y.texture!==null&&(y.depthNear>0&&(Z=y.depthNear),y.depthFar>0&&(j=y.depthFar)),_.near=A.near=w.near=Z,_.far=A.far=w.far=j,(S!==_.near||z!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),S=_.near,z=_.far);const le=q.parent,Re=_.cameras;te(_,le);for(let ce=0;ce<Re.length;ce++)te(Re[ce],le);Re.length===2?L(_,w,A):_.projectionMatrix.copy(w.projectionMatrix),se(q,_,le)};function se(q,Z,j){j===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(j.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=va*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&h===null))return a},this.setFoveation=function(q){a=q,f!==null&&(f.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let ne=null;function ve(q,Z){if(u=Z.getViewerPose(c||o),v=Z,u!==null){const j=u.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let le=!1;j.length!==_.cameras.length&&(_.cameras.length=0,le=!0);for(let ce=0;ce<j.length;ce++){const fe=j[ce];let ee=null;if(h!==null)ee=h.getViewport(fe);else{const P=d.getViewSubImage(f,fe);ee=P.viewport,ce===0&&(e.setRenderTargetTextures(M,P.colorTexture,f.ignoreDepthValues?void 0:P.depthStencilTexture),e.setRenderTarget(M))}let ie=I[ce];ie===void 0&&(ie=new Ht,ie.layers.enable(ce),ie.viewport=new st,I[ce]=ie),ie.matrix.fromArray(fe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(fe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ee.x,ee.y,ee.width,ee.height),ce===0&&(_.matrix.copy(ie.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),le===!0&&_.cameras.push(ie)}const Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const ce=d.getDepthInformation(j[0]);ce&&ce.isValid&&ce.texture&&y.init(e,ce,s.renderState)}}for(let j=0;j<x.length;j++){const le=E[j],Re=x[j];le!==null&&Re!==void 0&&Re.update(le,Z,c||o)}ne&&ne(q,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),v=null}const xe=new Nl;xe.setAnimationLoop(ve),this.setAnimationLoop=function(q){ne=q},this.dispose=function(){}}}const kn=new jt,sm=new nt;function rm(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Il(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,x,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&h(g,p,E)):p.isMeshMatcapMaterial?(r(g,p),v(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?a(g,p,M,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Tt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Tt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=e.get(p),x=M.envMap,E=M.envMapRotation;x&&(g.envMap.value=x,kn.copy(E),kn.x*=-1,kn.y*=-1,kn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),g.envMapRotation.value.setFromMatrix4(sm.makeRotationFromEuler(kn)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function a(g,p,M,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){const M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function am(i,e,t,n){let s={},r={},o=[];const l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function a(M,x){const E=x.program;n.uniformBlockBinding(M,E)}function c(M,x){let E=s[M.id];E===void 0&&(v(M),E=u(M),s[M.id]=E,M.addEventListener("dispose",g));const C=x.program;n.updateUBOMapping(M,C);const m=e.render.frame;r[M.id]!==m&&(f(M),r[M.id]=m)}function u(M){const x=d();M.__bindingPointIndex=x;const E=i.createBuffer(),C=M.__size,m=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,C,m),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,E),E}function d(){for(let M=0;M<l;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const x=s[M.id],E=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let m=0,w=E.length;m<w;m++){const A=Array.isArray(E[m])?E[m]:[E[m]];for(let I=0,_=A.length;I<_;I++){const S=A[I];if(h(S,m,I,C)===!0){const z=S.__offset,U=Array.isArray(S.value)?S.value:[S.value];let F=0;for(let O=0;O<U.length;O++){const D=U[O],V=y(D);typeof D=="number"||typeof D=="boolean"?(S.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,z+F,S.__data)):D.isMatrix3?(S.__data[0]=D.elements[0],S.__data[1]=D.elements[1],S.__data[2]=D.elements[2],S.__data[3]=0,S.__data[4]=D.elements[3],S.__data[5]=D.elements[4],S.__data[6]=D.elements[5],S.__data[7]=0,S.__data[8]=D.elements[6],S.__data[9]=D.elements[7],S.__data[10]=D.elements[8],S.__data[11]=0):(D.toArray(S.__data,F),F+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,x,E,C){const m=M.value,w=x+"_"+E;if(C[w]===void 0)return typeof m=="number"||typeof m=="boolean"?C[w]=m:C[w]=m.clone(),!0;{const A=C[w];if(typeof m=="number"||typeof m=="boolean"){if(A!==m)return C[w]=m,!0}else if(A.equals(m)===!1)return A.copy(m),!0}return!1}function v(M){const x=M.uniforms;let E=0;const C=16;for(let w=0,A=x.length;w<A;w++){const I=Array.isArray(x[w])?x[w]:[x[w]];for(let _=0,S=I.length;_<S;_++){const z=I[_],U=Array.isArray(z.value)?z.value:[z.value];for(let F=0,O=U.length;F<O;F++){const D=U[F],V=y(D),L=E%C,te=L%V.boundary,se=L+te;E+=te,se!==0&&C-se<V.storage&&(E+=C-se),z.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=E,E+=V.storage}}}const m=E%C;return m>0&&(E+=C-m),M.__size=E,M.__cache={},this}function y(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function g(M){const x=M.target;x.removeEventListener("dispose",g);const E=o.indexOf(x.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:a,update:c,dispose:p}}class om{constructor(e={}){const{canvas:t=Yc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const h=new Uint32Array(4),v=new Int32Array(4);let y=null,g=null;const p=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=Dn,this.toneMappingExposure=1;const x=this;let E=!1,C=0,m=0,w=null,A=-1,I=null;const _=new st,S=new st;let z=null;const U=new Ie(0);let F=0,O=t.width,D=t.height,V=1,L=null,te=null;const se=new st(0,0,O,D),ne=new st(0,0,O,D);let ve=!1;const xe=new Fa;let q=!1,Z=!1;const j=new nt,le=new nt,Re=new N,ce=new st,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ee=!1;function ie(){return w===null?V:1}let P=n;function He(T,G){return t.getContext(T,G)}try{const T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wa}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",ge,!1),P===null){const G="webgl2";if(P=He(G,T),P===null)throw He(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Me,Ue,Ae,qe,Le,R,b,H,J,Q,K,we,ue,ye,Ke,ae,Se,Fe,ze,Ee,Xe,Be,rt,B;function me(){Me=new fd(P),Me.init(),Be=new $p(P,Me),Ue=new ad(P,Me,e,Be),Ae=new Kp(P),Ue.reverseDepthBuffer&&Ae.buffers.depth.setReversed(!0),qe=new md(P),Le=new Ip,R=new Zp(P,Me,Ae,Le,Ue,Be,qe),b=new ld(x),H=new ud(x),J=new yh(P),rt=new sd(P,J),Q=new dd(P,J,qe,rt),K=new _d(P,Q,J,qe),ze=new gd(P,Ue,R),ae=new od(Le),we=new Dp(x,b,H,Me,Ue,rt,ae),ue=new rm(x,Le),ye=new Np,Ke=new kp(Me),Fe=new id(x,b,H,Ae,K,f,a),Se=new qp(x,K,Ue),B=new am(P,qe,Ue,Ae),Ee=new rd(P,Me,qe),Xe=new pd(P,Me,qe),qe.programs=we.programs,x.capabilities=Ue,x.extensions=Me,x.properties=Le,x.renderLists=ye,x.shadowMap=Se,x.state=Ae,x.info=qe}me();const Y=new im(x,P);this.xr=Y,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=Me.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Me.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(O,D,!1))},this.getSize=function(T){return T.set(O,D)},this.setSize=function(T,G,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,D=G,t.width=Math.floor(T*V),t.height=Math.floor(G*V),W===!0&&(t.style.width=T+"px",t.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(O*V,D*V).floor()},this.setDrawingBufferSize=function(T,G,W){O=T,D=G,V=W,t.width=Math.floor(T*W),t.height=Math.floor(G*W),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(_)},this.getViewport=function(T){return T.copy(se)},this.setViewport=function(T,G,W,X){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,G,W,X),Ae.viewport(_.copy(se).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,G,W,X){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,G,W,X),Ae.scissor(S.copy(ne).multiplyScalar(V).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(T){Ae.setScissorTest(ve=T)},this.setOpaqueSort=function(T){L=T},this.setTransparentSort=function(T){te=T},this.getClearColor=function(T){return T.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(T=!0,G=!0,W=!0){let X=0;if(T){let k=!1;if(w!==null){const oe=w.texture.format;k=oe===Da||oe===La||oe===Pa}if(k){const oe=w.texture.type,pe=oe===sn||oe===qn||oe===qi||oe===Si||oe===Aa||oe===Ra,be=Fe.getClearColor(),Te=Fe.getClearAlpha(),Ne=be.r,Oe=be.g,Ce=be.b;pe?(h[0]=Ne,h[1]=Oe,h[2]=Ce,h[3]=Te,P.clearBufferuiv(P.COLOR,0,h)):(v[0]=Ne,v[1]=Oe,v[2]=Ce,v[3]=Te,P.clearBufferiv(P.COLOR,0,v))}else X|=P.COLOR_BUFFER_BIT}G&&(X|=P.DEPTH_BUFFER_BIT,P.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),W&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),ye.dispose(),Ke.dispose(),Le.dispose(),b.dispose(),H.dispose(),K.dispose(),rt.dispose(),B.dispose(),we.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Ya),Y.removeEventListener("sessionend",Ka),Nn.stop()};function $(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const T=qe.autoReset,G=Se.enabled,W=Se.autoUpdate,X=Se.needsUpdate,k=Se.type;me(),qe.autoReset=T,Se.enabled=G,Se.autoUpdate=W,Se.needsUpdate=X,Se.type=k}function ge(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ye(T){const G=T.target;G.removeEventListener("dispose",Ye),ut(G)}function ut(T){Rt(T),Le.remove(T)}function Rt(T){const G=Le.get(T).programs;G!==void 0&&(G.forEach(function(W){we.releaseProgram(W)}),T.isShaderMaterial&&we.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,W,X,k,oe){G===null&&(G=fe);const pe=k.isMesh&&k.matrixWorld.determinant()<0,be=nc(T,G,W,X,k);Ae.setMaterial(X,pe);let Te=W.index,Ne=1;if(X.wireframe===!0){if(Te=Q.getWireframeAttribute(W),Te===void 0)return;Ne=2}const Oe=W.drawRange,Ce=W.attributes.position;let et=Oe.start*Ne,at=(Oe.start+Oe.count)*Ne;oe!==null&&(et=Math.max(et,oe.start*Ne),at=Math.min(at,(oe.start+oe.count)*Ne)),Te!==null?(et=Math.max(et,0),at=Math.min(at,Te.count)):Ce!=null&&(et=Math.max(et,0),at=Math.min(at,Ce.count));const lt=at-et;if(lt<0||lt===1/0)return;rt.setup(k,X,be,W,Te);let It,$e=Ee;if(Te!==null&&(It=J.get(Te),$e=Xe,$e.setIndex(It)),k.isMesh)X.wireframe===!0?(Ae.setLineWidth(X.wireframeLinewidth*ie()),$e.setMode(P.LINES)):$e.setMode(P.TRIANGLES);else if(k.isLine){let De=X.linewidth;De===void 0&&(De=1),Ae.setLineWidth(De*ie()),k.isLineSegments?$e.setMode(P.LINES):k.isLineLoop?$e.setMode(P.LINE_LOOP):$e.setMode(P.LINE_STRIP)}else k.isPoints?$e.setMode(P.POINTS):k.isSprite&&$e.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)$e.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))$e.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const De=k._multiDrawStarts,Mt=k._multiDrawCounts,je=k._multiDrawCount,Vt=Te?J.get(Te).bytesPerElement:1,Zn=Le.get(X).currentProgram.getUniforms();for(let Ut=0;Ut<je;Ut++)Zn.setValue(P,"_gl_DrawID",Ut),$e.render(De[Ut]/Vt,Mt[Ut])}else if(k.isInstancedMesh)$e.renderInstances(et,lt,k.count);else if(W.isInstancedBufferGeometry){const De=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Mt=Math.min(W.instanceCount,De);$e.renderInstances(et,lt,Mt)}else $e.render(et,lt)};function Ze(T,G,W){T.transparent===!0&&T.side===fn&&T.forceSinglePass===!1?(T.side=Tt,T.needsUpdate=!0,ts(T,G,W),T.side=In,T.needsUpdate=!0,ts(T,G,W),T.side=fn):ts(T,G,W)}this.compile=function(T,G,W=null){W===null&&(W=T),g=Ke.get(W),g.init(G),M.push(g),W.traverseVisible(function(k){k.isLight&&k.layers.test(G.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),T!==W&&T.traverseVisible(function(k){k.isLight&&k.layers.test(G.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),g.setupLights();const X=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const oe=k.material;if(oe)if(Array.isArray(oe))for(let pe=0;pe<oe.length;pe++){const be=oe[pe];Ze(be,W,k),X.add(be)}else Ze(oe,W,k),X.add(oe)}),M.pop(),g=null,X},this.compileAsync=function(T,G,W=null){const X=this.compile(T,G,W);return new Promise(k=>{function oe(){if(X.forEach(function(pe){Le.get(pe).currentProgram.isReady()&&X.delete(pe)}),X.size===0){k(T);return}setTimeout(oe,10)}Me.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Ct=null;function rn(T){Ct&&Ct(T)}function Ya(){Nn.stop()}function Ka(){Nn.start()}const Nn=new Nl;Nn.setAnimationLoop(rn),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(T){Ct=T,Y.setAnimationLoop(T),T===null?Nn.stop():Nn.start()},Y.addEventListener("sessionstart",Ya),Y.addEventListener("sessionend",Ka),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(G),G=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,G,w),g=Ke.get(T,M.length),g.init(G),M.push(g),le.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),xe.setFromProjectionMatrix(le),Z=this.localClippingEnabled,q=ae.init(this.clippingPlanes,Z),y=ye.get(T,p.length),y.init(),p.push(y),Y.enabled===!0&&Y.isPresenting===!0){const oe=x.xr.getDepthSensingMesh();oe!==null&&Ks(oe,G,-1/0,x.sortObjects)}Ks(T,G,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(L,te),ee=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ee&&Fe.addToRenderList(y,T),this.info.render.frame++,q===!0&&ae.beginShadows();const W=g.state.shadowsArray;Se.render(W,T,G),q===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=y.opaque,k=y.transmissive;if(g.setupLights(),G.isArrayCamera){const oe=G.cameras;if(k.length>0)for(let pe=0,be=oe.length;pe<be;pe++){const Te=oe[pe];Za(X,k,T,Te)}ee&&Fe.render(T);for(let pe=0,be=oe.length;pe<be;pe++){const Te=oe[pe];Ja(y,T,Te,Te.viewport)}}else k.length>0&&Za(X,k,T,G),ee&&Fe.render(T),Ja(y,T,G);w!==null&&(R.updateMultisampleRenderTarget(w),R.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(x,T,G),rt.resetDefaultState(),A=-1,I=null,M.pop(),M.length>0?(g=M[M.length-1],q===!0&&ae.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function Ks(T,G,W,X){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||xe.intersectsSprite(T)){X&&ce.setFromMatrixPosition(T.matrixWorld).applyMatrix4(le);const pe=K.update(T),be=T.material;be.visible&&y.push(T,pe,be,W,ce.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||xe.intersectsObject(T))){const pe=K.update(T),be=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ce.copy(T.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),ce.copy(pe.boundingSphere.center)),ce.applyMatrix4(T.matrixWorld).applyMatrix4(le)),Array.isArray(be)){const Te=pe.groups;for(let Ne=0,Oe=Te.length;Ne<Oe;Ne++){const Ce=Te[Ne],et=be[Ce.materialIndex];et&&et.visible&&y.push(T,pe,et,W,ce.z,Ce)}}else be.visible&&y.push(T,pe,be,W,ce.z,null)}}const oe=T.children;for(let pe=0,be=oe.length;pe<be;pe++)Ks(oe[pe],G,W,X)}function Ja(T,G,W,X){const k=T.opaque,oe=T.transmissive,pe=T.transparent;g.setupLightsView(W),q===!0&&ae.setGlobalState(x.clippingPlanes,W),X&&Ae.viewport(_.copy(X)),k.length>0&&es(k,G,W),oe.length>0&&es(oe,G,W),pe.length>0&&es(pe,G,W),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Za(T,G,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[X.id]===void 0&&(g.state.transmissionRenderTarget[X.id]=new Un(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?Yn:sn,minFilter:Cn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const oe=g.state.transmissionRenderTarget[X.id],pe=X.viewport||_;oe.setSize(pe.z,pe.w);const be=x.getRenderTarget();x.setRenderTarget(oe),x.getClearColor(U),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),ee&&Fe.render(W);const Te=x.toneMapping;x.toneMapping=Dn;const Ne=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),g.setupLightsView(X),q===!0&&ae.setGlobalState(x.clippingPlanes,X),es(T,W,X),R.updateMultisampleRenderTarget(oe),R.updateRenderTargetMipmap(oe),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Ce=0,et=G.length;Ce<et;Ce++){const at=G[Ce],lt=at.object,It=at.geometry,$e=at.material,De=at.group;if($e.side===fn&&lt.layers.test(X.layers)){const Mt=$e.side;$e.side=Tt,$e.needsUpdate=!0,$a(lt,W,X,It,$e,De),$e.side=Mt,$e.needsUpdate=!0,Oe=!0}}Oe===!0&&(R.updateMultisampleRenderTarget(oe),R.updateRenderTargetMipmap(oe))}x.setRenderTarget(be),x.setClearColor(U,F),Ne!==void 0&&(X.viewport=Ne),x.toneMapping=Te}function es(T,G,W){const X=G.isScene===!0?G.overrideMaterial:null;for(let k=0,oe=T.length;k<oe;k++){const pe=T[k],be=pe.object,Te=pe.geometry,Ne=X===null?pe.material:X,Oe=pe.group;be.layers.test(W.layers)&&$a(be,G,W,Te,Ne,Oe)}}function $a(T,G,W,X,k,oe){T.onBeforeRender(x,G,W,X,k,oe),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(x,G,W,X,T,oe),k.transparent===!0&&k.side===fn&&k.forceSinglePass===!1?(k.side=Tt,k.needsUpdate=!0,x.renderBufferDirect(W,G,X,k,T,oe),k.side=In,k.needsUpdate=!0,x.renderBufferDirect(W,G,X,k,T,oe),k.side=fn):x.renderBufferDirect(W,G,X,k,T,oe),T.onAfterRender(x,G,W,X,k,oe)}function ts(T,G,W){G.isScene!==!0&&(G=fe);const X=Le.get(T),k=g.state.lights,oe=g.state.shadowsArray,pe=k.state.version,be=we.getParameters(T,k.state,oe,G,W),Te=we.getProgramCacheKey(be);let Ne=X.programs;X.environment=T.isMeshStandardMaterial?G.environment:null,X.fog=G.fog,X.envMap=(T.isMeshStandardMaterial?H:b).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Ne===void 0&&(T.addEventListener("dispose",Ye),Ne=new Map,X.programs=Ne);let Oe=Ne.get(Te);if(Oe!==void 0){if(X.currentProgram===Oe&&X.lightsStateVersion===pe)return Qa(T,be),Oe}else be.uniforms=we.getUniforms(T),T.onBeforeCompile(be,x),Oe=we.acquireProgram(be,Te),Ne.set(Te,Oe),X.uniforms=be.uniforms;const Ce=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ce.clippingPlanes=ae.uniform),Qa(T,be),X.needsLights=sc(T),X.lightsStateVersion=pe,X.needsLights&&(Ce.ambientLightColor.value=k.state.ambient,Ce.lightProbe.value=k.state.probe,Ce.directionalLights.value=k.state.directional,Ce.directionalLightShadows.value=k.state.directionalShadow,Ce.spotLights.value=k.state.spot,Ce.spotLightShadows.value=k.state.spotShadow,Ce.rectAreaLights.value=k.state.rectArea,Ce.ltc_1.value=k.state.rectAreaLTC1,Ce.ltc_2.value=k.state.rectAreaLTC2,Ce.pointLights.value=k.state.point,Ce.pointLightShadows.value=k.state.pointShadow,Ce.hemisphereLights.value=k.state.hemi,Ce.directionalShadowMap.value=k.state.directionalShadowMap,Ce.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ce.spotShadowMap.value=k.state.spotShadowMap,Ce.spotLightMatrix.value=k.state.spotLightMatrix,Ce.spotLightMap.value=k.state.spotLightMap,Ce.pointShadowMap.value=k.state.pointShadowMap,Ce.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Oe,X.uniformsList=null,Oe}function ja(T){if(T.uniformsList===null){const G=T.currentProgram.getUniforms();T.uniformsList=Us.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function Qa(T,G){const W=Le.get(T);W.outputColorSpace=G.outputColorSpace,W.batching=G.batching,W.batchingColor=G.batchingColor,W.instancing=G.instancing,W.instancingColor=G.instancingColor,W.instancingMorph=G.instancingMorph,W.skinning=G.skinning,W.morphTargets=G.morphTargets,W.morphNormals=G.morphNormals,W.morphColors=G.morphColors,W.morphTargetsCount=G.morphTargetsCount,W.numClippingPlanes=G.numClippingPlanes,W.numIntersection=G.numClipIntersection,W.vertexAlphas=G.vertexAlphas,W.vertexTangents=G.vertexTangents,W.toneMapping=G.toneMapping}function nc(T,G,W,X,k){G.isScene!==!0&&(G=fe),R.resetTextureUnits();const oe=G.fog,pe=X.isMeshStandardMaterial?G.environment:null,be=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:pn,Te=(X.isMeshStandardMaterial?H:b).get(X.envMap||pe),Ne=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Oe=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ce=!!W.morphAttributes.position,et=!!W.morphAttributes.normal,at=!!W.morphAttributes.color;let lt=Dn;X.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(lt=x.toneMapping);const It=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,$e=It!==void 0?It.length:0,De=Le.get(X),Mt=g.state.lights;if(q===!0&&(Z===!0||T!==I)){const Bt=T===I&&X.id===A;ae.setState(X,T,Bt)}let je=!1;X.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Mt.state.version||De.outputColorSpace!==be||k.isBatchedMesh&&De.batching===!1||!k.isBatchedMesh&&De.batching===!0||k.isBatchedMesh&&De.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&De.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&De.instancing===!1||!k.isInstancedMesh&&De.instancing===!0||k.isSkinnedMesh&&De.skinning===!1||!k.isSkinnedMesh&&De.skinning===!0||k.isInstancedMesh&&De.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&De.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&De.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&De.instancingMorph===!1&&k.morphTexture!==null||De.envMap!==Te||X.fog===!0&&De.fog!==oe||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ae.numPlanes||De.numIntersection!==ae.numIntersection)||De.vertexAlphas!==Ne||De.vertexTangents!==Oe||De.morphTargets!==Ce||De.morphNormals!==et||De.morphColors!==at||De.toneMapping!==lt||De.morphTargetsCount!==$e)&&(je=!0):(je=!0,De.__version=X.version);let Vt=De.currentProgram;je===!0&&(Vt=ts(X,G,k));let Zn=!1,Ut=!1,Js=!1;const ht=Vt.getUniforms(),gn=De.uniforms;if(Ae.useProgram(Vt.program)&&(Zn=!0,Ut=!0,Js=!0),X.id!==A&&(A=X.id,Ut=!0),Zn||I!==T){Ue.reverseDepthBuffer?(j.copy(T.projectionMatrix),Jc(j),Zc(j),ht.setValue(P,"projectionMatrix",j)):ht.setValue(P,"projectionMatrix",T.projectionMatrix),ht.setValue(P,"viewMatrix",T.matrixWorldInverse);const Bt=ht.map.cameraPosition;Bt!==void 0&&Bt.setValue(P,Re.setFromMatrixPosition(T.matrixWorld)),Ue.logarithmicDepthBuffer&&ht.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ht.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),I!==T&&(I=T,Ut=!0,Js=!0)}if(k.isSkinnedMesh){ht.setOptional(P,k,"bindMatrix"),ht.setOptional(P,k,"bindMatrixInverse");const Bt=k.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),ht.setValue(P,"boneTexture",Bt.boneTexture,R))}k.isBatchedMesh&&(ht.setOptional(P,k,"batchingTexture"),ht.setValue(P,"batchingTexture",k._matricesTexture,R),ht.setOptional(P,k,"batchingIdTexture"),ht.setValue(P,"batchingIdTexture",k._indirectTexture,R),ht.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&ht.setValue(P,"batchingColorTexture",k._colorsTexture,R));const Zs=W.morphAttributes;if((Zs.position!==void 0||Zs.normal!==void 0||Zs.color!==void 0)&&ze.update(k,W,Vt),(Ut||De.receiveShadow!==k.receiveShadow)&&(De.receiveShadow=k.receiveShadow,ht.setValue(P,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(gn.envMap.value=Te,gn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&G.environment!==null&&(gn.envMapIntensity.value=G.environmentIntensity),Ut&&(ht.setValue(P,"toneMappingExposure",x.toneMappingExposure),De.needsLights&&ic(gn,Js),oe&&X.fog===!0&&ue.refreshFogUniforms(gn,oe),ue.refreshMaterialUniforms(gn,X,V,D,g.state.transmissionRenderTarget[T.id]),Us.upload(P,ja(De),gn,R)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Us.upload(P,ja(De),gn,R),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ht.setValue(P,"center",k.center),ht.setValue(P,"modelViewMatrix",k.modelViewMatrix),ht.setValue(P,"normalMatrix",k.normalMatrix),ht.setValue(P,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Bt=X.uniformsGroups;for(let $s=0,rc=Bt.length;$s<rc;$s++){const eo=Bt[$s];B.update(eo,Vt),B.bind(eo,Vt)}}return Vt}function ic(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function sc(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return m},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,G,W){Le.get(T.texture).__webglTexture=G,Le.get(T.depthTexture).__webglTexture=W;const X=Le.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,G){const W=Le.get(T);W.__webglFramebuffer=G,W.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,W=0){w=T,C=G,m=W;let X=!0,k=null,oe=!1,pe=!1;if(T){const Te=Le.get(T);if(Te.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(Te.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Te.__hasExternalTextures)R.rebindTextures(T,Le.get(T.texture).__webglTexture,Le.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ce=T.depthTexture;if(Te.__boundDepthTexture!==Ce){if(Ce!==null&&Le.has(Ce)&&(T.width!==Ce.image.width||T.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const Ne=T.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(pe=!0);const Oe=Le.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Oe[G])?k=Oe[G][W]:k=Oe[G],oe=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?k=Le.get(T).__webglMultisampledFramebuffer:Array.isArray(Oe)?k=Oe[W]:k=Oe,_.copy(T.viewport),S.copy(T.scissor),z=T.scissorTest}else _.copy(se).multiplyScalar(V).floor(),S.copy(ne).multiplyScalar(V).floor(),z=ve;if(Ae.bindFramebuffer(P.FRAMEBUFFER,k)&&X&&Ae.drawBuffers(T,k),Ae.viewport(_),Ae.scissor(S),Ae.setScissorTest(z),oe){const Te=Le.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,Te.__webglTexture,W)}else if(pe){const Te=Le.get(T.texture),Ne=G||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Te.__webglTexture,W||0,Ne)}A=-1},this.readRenderTargetPixels=function(T,G,W,X,k,oe,pe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pe!==void 0&&(be=be[pe]),be){Ae.bindFramebuffer(P.FRAMEBUFFER,be);try{const Te=T.texture,Ne=Te.format,Oe=Te.type;if(!Ue.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-X&&W>=0&&W<=T.height-k&&P.readPixels(G,W,X,k,Be.convert(Ne),Be.convert(Oe),oe)}finally{const Te=w!==null?Le.get(w).__webglFramebuffer:null;Ae.bindFramebuffer(P.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(T,G,W,X,k,oe,pe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pe!==void 0&&(be=be[pe]),be){const Te=T.texture,Ne=Te.format,Oe=Te.type;if(!Ue.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=T.width-X&&W>=0&&W<=T.height-k){Ae.bindFramebuffer(P.FRAMEBUFFER,be);const Ce=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ce),P.bufferData(P.PIXEL_PACK_BUFFER,oe.byteLength,P.STREAM_READ),P.readPixels(G,W,X,k,Be.convert(Ne),Be.convert(Oe),0);const et=w!==null?Le.get(w).__webglFramebuffer:null;Ae.bindFramebuffer(P.FRAMEBUFFER,et);const at=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Kc(P,at,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ce),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,oe),P.deleteBuffer(Ce),P.deleteSync(at),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,G=null,W=0){T.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1]);const X=Math.pow(2,-W),k=Math.floor(T.image.width*X),oe=Math.floor(T.image.height*X),pe=G!==null?G.x:0,be=G!==null?G.y:0;R.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,pe,be,k,oe),Ae.unbindTexture()},this.copyTextureToTexture=function(T,G,W=null,X=null,k=0){T.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],G=arguments[2],k=arguments[3]||0,W=null);let oe,pe,be,Te,Ne,Oe;W!==null?(oe=W.max.x-W.min.x,pe=W.max.y-W.min.y,be=W.min.x,Te=W.min.y):(oe=T.image.width,pe=T.image.height,be=0,Te=0),X!==null?(Ne=X.x,Oe=X.y):(Ne=0,Oe=0);const Ce=Be.convert(G.format),et=Be.convert(G.type);R.setTexture2D(G,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);const at=P.getParameter(P.UNPACK_ROW_LENGTH),lt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),It=P.getParameter(P.UNPACK_SKIP_PIXELS),$e=P.getParameter(P.UNPACK_SKIP_ROWS),De=P.getParameter(P.UNPACK_SKIP_IMAGES),Mt=T.isCompressedTexture?T.mipmaps[k]:T.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,Mt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Mt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,be),P.pixelStorei(P.UNPACK_SKIP_ROWS,Te),T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,k,Ne,Oe,oe,pe,Ce,et,Mt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,k,Ne,Oe,Mt.width,Mt.height,Ce,Mt.data):P.texSubImage2D(P.TEXTURE_2D,k,Ne,Oe,oe,pe,Ce,et,Mt),P.pixelStorei(P.UNPACK_ROW_LENGTH,at),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,lt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,It),P.pixelStorei(P.UNPACK_SKIP_ROWS,$e),P.pixelStorei(P.UNPACK_SKIP_IMAGES,De),k===0&&G.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),Ae.unbindTexture()},this.copyTextureToTexture3D=function(T,G,W=null,X=null,k=0){T.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,T=arguments[2],G=arguments[3],k=arguments[4]||0);let oe,pe,be,Te,Ne,Oe,Ce,et,at;const lt=T.isCompressedTexture?T.mipmaps[k]:T.image;W!==null?(oe=W.max.x-W.min.x,pe=W.max.y-W.min.y,be=W.max.z-W.min.z,Te=W.min.x,Ne=W.min.y,Oe=W.min.z):(oe=lt.width,pe=lt.height,be=lt.depth,Te=0,Ne=0,Oe=0),X!==null?(Ce=X.x,et=X.y,at=X.z):(Ce=0,et=0,at=0);const It=Be.convert(G.format),$e=Be.convert(G.type);let De;if(G.isData3DTexture)R.setTexture3D(G,0),De=P.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)R.setTexture2DArray(G,0),De=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);const Mt=P.getParameter(P.UNPACK_ROW_LENGTH),je=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Vt=P.getParameter(P.UNPACK_SKIP_PIXELS),Zn=P.getParameter(P.UNPACK_SKIP_ROWS),Ut=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,lt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,lt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Te),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ne),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Oe),T.isDataTexture||T.isData3DTexture?P.texSubImage3D(De,k,Ce,et,at,oe,pe,be,It,$e,lt.data):G.isCompressedArrayTexture?P.compressedTexSubImage3D(De,k,Ce,et,at,oe,pe,be,It,lt.data):P.texSubImage3D(De,k,Ce,et,at,oe,pe,be,It,$e,lt),P.pixelStorei(P.UNPACK_ROW_LENGTH,Mt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,je),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Vt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Zn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ut),k===0&&G.generateMipmaps&&P.generateMipmap(De),Ae.unbindTexture()},this.initRenderTarget=function(T){Le.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),Ae.unbindTexture()},this.resetState=function(){C=0,m=0,w=null,Ae.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Ia?"display-p3":"srgb",t.unpackColorSpace=Qe.workingColorSpace===Vs?"display-p3":"srgb"}}class Ga{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=n}clone(){return new Ga(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Es extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jt,this.environmentIntensity=1,this.environmentRotation=new jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class kl extends At{constructor(e=null,t=1,n=1,s,r,o,l,a,c=Dt,u=Dt,d,f){super(null,o,l,a,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ya extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ui=new nt,Jo=new nt,bs=[],Zo=new Jn,lm=new nt,Ii=new xt,Ui=new Ji;class Hl extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ya(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ui),Zo.copy(e.boundingBox).applyMatrix4(ui),this.boundingBox.union(Zo)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ui),Ui.copy(e.boundingSphere).applyMatrix4(ui),this.boundingSphere.union(Ui)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ii.geometry=this.geometry,Ii.material=this.material,Ii.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ui.copy(this.boundingSphere),Ui.applyMatrix4(n),e.ray.intersectsSphere(Ui)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ui),Jo.multiplyMatrices(n,ui),Ii.matrixWorld=Jo,Ii.raycast(e,bs);for(let o=0,l=bs.length;o<l;o++){const a=bs[o];a.instanceId=r,a.object=this,t.push(a)}bs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kl(new Float32Array(s*this.count),s,this.count,Ca,nn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;r[a]=l,r.set(n,a+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class mn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,h=(o-u)/f;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),l=this.getPoint(r),a=t||(o.isVector2?new _e:new N);return a.copy(l).sub(o).normalize(),a}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new N,s=[],r=[],o=[],l=new N,a=new nt;for(let h=0;h<=e;h++){const v=h/e;s[h]=this.getTangentAt(v,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),l.crossVectors(s[h-1],s[h]),l.length()>Number.EPSILON){l.normalize();const v=Math.acos(dt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(a.makeRotationAxis(l,v))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(dt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(h=-h);for(let v=1;v<=e;v++)r[v].applyMatrix4(a.makeRotationAxis(s[v],h*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Vl extends mn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(e,t=new _e){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const l=this.aStartAngle+e*r;let a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=a-this.aX,h=c-this.aY;a=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return n.set(a,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class cm extends Vl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ka(){let i=0,e=0,t=0,n=0;function s(r,o,l,a){i=r,e=l,t=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,u,d){let f=(o-r)/c-(l-r)/(c+u)+(l-o)/u,h=(l-o)/u-(a-o)/(u+d)+(a-l)/d;f*=u,h*=u,s(o,l,f,h)},calc:function(r){const o=r*r,l=o*r;return i+e*r+t*o+n*l}}}const ws=new N,Rr=new ka,Cr=new ka,Pr=new ka;class Wl extends mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(ws.subVectors(s[0],s[1]).add(s[0]),c=ws);const d=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(ws.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ws),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(d),h),y=Math.pow(d.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(u),h);y<1e-4&&(y=1),v<1e-4&&(v=y),g<1e-4&&(g=y),Rr.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,v,y,g),Cr.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,v,y,g),Pr.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,v,y,g)}else this.curveType==="catmullrom"&&(Rr.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Cr.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Pr.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(Rr.calc(a),Cr.calc(a),Pr.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function $o(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,l=i*i,a=i*l;return(2*t-2*n+r+o)*a+(-3*t+3*n-2*r-o)*l+r*i+t}function hm(i,e){const t=1-i;return t*t*e}function um(i,e){return 2*(1-i)*i*e}function fm(i,e){return i*i*e}function ki(i,e,t,n){return hm(i,e)+um(i,t)+fm(i,n)}function dm(i,e){const t=1-i;return t*t*t*e}function pm(i,e){const t=1-i;return 3*t*t*i*e}function mm(i,e){return 3*(1-i)*i*i*e}function gm(i,e){return i*i*i*e}function Hi(i,e,t,n,s){return dm(i,e)+pm(i,t)+mm(i,n)+gm(i,s)}class _m extends mn{constructor(e=new _e,t=new _e,n=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _e){const n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Hi(e,s.x,r.x,o.x,l.x),Hi(e,s.y,r.y,o.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vm extends mn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){const n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Hi(e,s.x,r.x,o.x,l.x),Hi(e,s.y,r.y,o.y,l.y),Hi(e,s.z,r.z,o.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xm extends mn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mm extends mn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ym extends mn{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ki(e,s.x,r.x,o.x),ki(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xl extends mn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ki(e,s.x,r.x,o.x),ki(e,s.y,r.y,o.y),ki(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sm extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set($o(l,a.x,c.x,u.x,d.x),$o(l,a.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new _e().fromArray(s))}return this}}var Em=Object.freeze({__proto__:null,ArcCurve:cm,CatmullRomCurve3:Wl,CubicBezierCurve:_m,CubicBezierCurve3:vm,EllipseCurve:Vl,LineCurve:xm,LineCurve3:Mm,QuadraticBezierCurve:ym,QuadraticBezierCurve3:Xl,SplineCurve:Sm});class Xs extends yt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=dt(s,0,Math.PI*2);const r=[],o=[],l=[],a=[],c=[],u=1/t,d=new N,f=new _e,h=new N,v=new N,y=new N;let g=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,h.x=p*1,h.y=-g,h.z=p*0,y.copy(h),h.normalize(),a.push(h.x,h.y,h.z);break;case e.length-1:a.push(y.x,y.y,y.z);break;default:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,h.x=p*1,h.y=-g,h.z=p*0,v.copy(h),h.x+=y.x,h.y+=y.y,h.z+=y.z,h.normalize(),a.push(h.x,h.y,h.z),y.copy(v)}for(let M=0;M<=t;M++){const x=n+M*u*s,E=Math.sin(x),C=Math.cos(x);for(let m=0;m<=e.length-1;m++){d.x=e[m].x*E,d.y=e[m].y,d.z=e[m].x*C,o.push(d.x,d.y,d.z),f.x=M/t,f.y=m/(e.length-1),l.push(f.x,f.y);const w=a[3*m+0]*E,A=a[3*m+1],I=a[3*m+0]*C;c.push(w,A,I)}}for(let M=0;M<t;M++)for(let x=0;x<e.length-1;x++){const E=x+M*e.length,C=E,m=E+e.length,w=E+e.length+1,A=E+1;r.push(C,m,A),r.push(w,A,m)}this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(l,2)),this.setAttribute("normal",new it(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.points,e.segments,e.phiStart,e.phiLength)}}class ql extends yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],l=[],a=[],c=new N,u=new _e;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const h=n+d/t*s;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,a.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ql(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ji extends yt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],f=[],h=[];let v=0;const y=[],g=n/2;let p=0;M(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(h,2));function M(){const E=new N,C=new N;let m=0;const w=(t-e)/n;for(let A=0;A<=r;A++){const I=[],_=A/r,S=_*(t-e)+e;for(let z=0;z<=s;z++){const U=z/s,F=U*a+l,O=Math.sin(F),D=Math.cos(F);C.x=S*O,C.y=-_*n+g,C.z=S*D,d.push(C.x,C.y,C.z),E.set(O,w,D).normalize(),f.push(E.x,E.y,E.z),h.push(U,1-_),I.push(v++)}y.push(I)}for(let A=0;A<s;A++)for(let I=0;I<r;I++){const _=y[I][A],S=y[I+1][A],z=y[I+1][A+1],U=y[I][A+1];e>0&&(u.push(_,S,U),m+=3),t>0&&(u.push(S,z,U),m+=3)}c.addGroup(p,m,0),p+=m}function x(E){const C=v,m=new _e,w=new N;let A=0;const I=E===!0?e:t,_=E===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,g*_,0),f.push(0,_,0),h.push(.5,.5),v++;const S=v;for(let z=0;z<=s;z++){const F=z/s*a+l,O=Math.cos(F),D=Math.sin(F);w.x=I*D,w.y=g*_,w.z=I*O,d.push(w.x,w.y,w.z),f.push(0,_,0),m.x=O*.5+.5,m.y=D*.5*_+.5,h.push(m.x,m.y),v++}for(let z=0;z<s;z++){const U=C+z,F=S+z;E===!0?u.push(F,F+1,U):u.push(F+1,F,U),A+=3}c.addGroup(p,A,E===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ji(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qs extends ji{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,e,t,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new qs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ha extends yt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];l(s),c(n),u(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){const x=new N,E=new N,C=new N;for(let m=0;m<t.length;m+=3)h(t[m+0],x),h(t[m+1],E),h(t[m+2],C),a(x,E,C,M)}function a(M,x,E,C){const m=C+1,w=[];for(let A=0;A<=m;A++){w[A]=[];const I=M.clone().lerp(E,A/m),_=x.clone().lerp(E,A/m),S=m-A;for(let z=0;z<=S;z++)z===0&&A===m?w[A][z]=I:w[A][z]=I.clone().lerp(_,z/S)}for(let A=0;A<m;A++)for(let I=0;I<2*(m-A)-1;I++){const _=Math.floor(I/2);I%2===0?(f(w[A][_+1]),f(w[A+1][_]),f(w[A][_])):(f(w[A][_+1]),f(w[A+1][_+1]),f(w[A+1][_]))}}function c(M){const x=new N;for(let E=0;E<r.length;E+=3)x.x=r[E+0],x.y=r[E+1],x.z=r[E+2],x.normalize().multiplyScalar(M),r[E+0]=x.x,r[E+1]=x.y,r[E+2]=x.z}function u(){const M=new N;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const E=g(M)/2/Math.PI+.5,C=p(M)/Math.PI+.5;o.push(E,1-C)}v(),d()}function d(){for(let M=0;M<o.length;M+=6){const x=o[M+0],E=o[M+2],C=o[M+4],m=Math.max(x,E,C),w=Math.min(x,E,C);m>.9&&w<.1&&(x<.2&&(o[M+0]+=1),E<.2&&(o[M+2]+=1),C<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function h(M,x){const E=M*3;x.x=e[E+0],x.y=e[E+1],x.z=e[E+2]}function v(){const M=new N,x=new N,E=new N,C=new N,m=new _e,w=new _e,A=new _e;for(let I=0,_=0;I<r.length;I+=9,_+=6){M.set(r[I+0],r[I+1],r[I+2]),x.set(r[I+3],r[I+4],r[I+5]),E.set(r[I+6],r[I+7],r[I+8]),m.set(o[_+0],o[_+1]),w.set(o[_+2],o[_+3]),A.set(o[_+4],o[_+5]),C.copy(M).add(x).add(E).divideScalar(3);const S=g(C);y(m,_+0,M,S),y(w,_+2,x,S),y(A,_+4,E,S)}}function y(M,x,E,C){C<0&&M.x===1&&(o[x]=M.x-1),E.x===0&&E.z===0&&(o[x]=C/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ha(e.vertices,e.indices,e.radius,e.details)}}class Va extends Ha{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Va(e.radius,e.detail)}}class Xn extends yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const a=Math.min(o+l,Math.PI);let c=0;const u=[],d=new N,f=new N,h=[],v=[],y=[],g=[];for(let p=0;p<=n;p++){const M=[],x=p/n;let E=0;p===0&&o===0?E=.5/t:p===n&&a===Math.PI&&(E=-.5/t);for(let C=0;C<=t;C++){const m=C/t;d.x=-e*Math.cos(s+m*r)*Math.sin(o+x*l),d.y=e*Math.cos(o+x*l),d.z=e*Math.sin(s+m*r)*Math.sin(o+x*l),v.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),g.push(m+E,1-x),M.push(c++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const x=u[p][M+1],E=u[p][M],C=u[p+1][M],m=u[p+1][M+1];(p!==0||o>0)&&h.push(x,E,m),(p!==n-1||a<Math.PI)&&h.push(E,C,m)}this.setIndex(h),this.setAttribute("position",new it(v,3)),this.setAttribute("normal",new it(y,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Yi extends yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],l=[],a=[],c=[],u=new N,d=new N,f=new N;for(let h=0;h<=n;h++)for(let v=0;v<=s;v++){const y=v/s*r,g=h/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(y),d.y=(e+t*Math.cos(g))*Math.sin(y),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(d,u).normalize(),a.push(f.x,f.y,f.z),c.push(v/s),c.push(h/n)}for(let h=1;h<=n;h++)for(let v=1;v<=s;v++){const y=(s+1)*h+v-1,g=(s+1)*(h-1)+v-1,p=(s+1)*(h-1)+v,M=(s+1)*h+v;o.push(y,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Wa extends yt{constructor(e=new Xl(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const l=new N,a=new N,c=new _e;let u=new N;const d=[],f=[],h=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(h,2));function y(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),M(),p()}function g(x){u=e.getPointAt(x/t,u);const E=o.normals[x],C=o.binormals[x];for(let m=0;m<=s;m++){const w=m/s*Math.PI*2,A=Math.sin(w),I=-Math.cos(w);a.x=I*E.x+A*C.x,a.y=I*E.y+A*C.y,a.z=I*E.z+A*C.z,a.normalize(),f.push(a.x,a.y,a.z),l.x=u.x+n*a.x,l.y=u.y+n*a.y,l.z=u.z+n*a.z,d.push(l.x,l.y,l.z)}}function p(){for(let x=1;x<=t;x++)for(let E=1;E<=s;E++){const C=(s+1)*(x-1)+(E-1),m=(s+1)*x+(E-1),w=(s+1)*x+E,A=(s+1)*(x-1)+E;v.push(C,m,A),v.push(m,w,A)}}function M(){for(let x=0;x<=t;x++)for(let E=0;E<=s;E++)c.x=x/t,c.y=E/s,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Wa(new Em[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Sa extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vi extends Sa{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Yl extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class bm extends Yl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Lr=new nt,jo=new N,Qo=new N;class wm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fa,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;jo.setFromMatrixPosition(e.matrixWorld),t.position.copy(jo),Qo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qo),t.updateMatrixWorld(),Lr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Tm extends wm{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Am extends Yl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new Tm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Rm extends yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const el=new nt;class Cm{constructor(e,t,n=0,s=1/0){this.ray=new Cl(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return el.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(el),this}intersectObject(e,t=!0,n=[]){return Ea(e,this,n,t),n.sort(tl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ea(e[s],this,n,t);return n.sort(tl),n}}function tl(i,e){return i.distance-e.distance}function Ea(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,l=r.length;o<l;o++)Ea(r[o],e,t,!0)}}class a0{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class o0 extends Kn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wa);function Wi(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const We=Math.PI*2,ct=(i,e,t)=>Math.max(e,Math.min(t,i)),Je=(i,e,t)=>i+(e-i)*t,Pm=["wall","cube1","cube2","cube3","cube4"],Ni={width:10,height:10,agents:16,flora:5,plankton:220,participants:1,heroSize:1.9,sizeScale:1.45,floraScale:.8,prewarm:20,compliance:.45,maxCompliance:.95,rewardGain:.12,punishGain:.05,heroCompliance:.55,heroMaxCompliance:.97,heroRewardGain:.14,zoned:!1,sync:1.5,noise:.5,ghostFan:!1},Oi={mood:[.8,.9,0,0],trailDecay:[.85,.6,.9,.9],lattice:!1,latticeLow:.03,latticeHigh:.25,markers:!1,threads:!1,hideStates:!1,doubles:!0,doubleScale:1,doubleOpacity:.42,doubleEmission:.25,pathGlow:.05,pathTrail:0,beadCount:1,beadSize:1,growth:!0,growthCount:1,growthSize:1,accentBase:1,accentGrow:.7,spores:!0,embers:!0,tags:!1,paths:!1,conformity:!1,gaps:!1,pulses:!1},Ts=()=>({elongation:1,girth:1,taper:0,twist:0,bend:0,lobes:0,lobeDepth:0,surfaceAmp:0,surfaceFreq:6,asymmetry:0,accentScale:1,accentLift:0,appendage:"tendrils",appCount:0,appLength:.5,appWidth:.05,appCurl:.6,appHeight:.6,appOn:"accent"}),Fi=(i,e,t,n=[0,1,0])=>({pos:i,target:e,up:n,fov:t,ortho:!1,orthoSize:12,near:.5,far:400,motion:{mode:"static",speed:.02,distance:3,direction:0,heightDrift:0,targetFollow:.7}}),l0=["static","lateral","forward","wander"];function Kl(){return{version:1,pace:1,palette:{IVORY:[.86,.78,.62],FLESH:[.8,.42,.38],CORAL:[.85,.2,.14],JADE:[.06,.42,.24],TURQ:[.04,.42,.5],LAV:[.36,.28,.8],GOLD:[1,.62,.16],CRIMSON:[.6,.02,.05],ASH:[.1,.09,.11],BLUE:[.03,.12,.42]},look:{size:1,sizeVariation:1,heroSize:1,paleMix:.4,forms:[Ts(),Ts(),Ts(),Ts()],body:{roughness:.32,metalness:0,clearcoat:.8,clearcoatRoughness:.25,iridescence:.55,iridescenceIOR:1.6,sheen:.6,sheenColor:[1,.7,.7],opacity:1,emissive:[0,0,0],emissiveIntensity:1,envMapIntensity:1},accent:{roughness:.18,metalness:.05,clearcoat:1,clearcoatRoughness:.08,iridescence:.35,iridescenceIOR:1.3,sheen:0,sheenColor:[0,0,0],opacity:1,emissive:[0,0,0],emissiveIntensity:1,envMapIntensity:1},motion:{hop:1,breatheAmp:0,breatheSpeed:1.5,sway:0,swaySpeed:1,accentSpin:.6,glide:.12}},states:{smoothing:0,reward:{color:[1,.62,.16],bodyTint:.35,accentTint:.6,grow:1,glow:0},punish:{color:[.6,.02,.05],bodyTint:.6,accentColor:[.1,.09,.11],accentTint:.7,shrink:.4,squash:.45,swell:.3,wobble:.7,wobbleSpeed:9,glow:0},starve:{color:[.1,.09,.11],gain:1.7}},prediction:{pending:[.86,.78,.62],followed:[1,.62,.16],broken:[.6,.02,.05],appear:3,followedSwell:.5,bob:.04,glass:{roughness:.05,metalness:0,clearcoat:1,iridescence:1,iridescenceIOR:1.3,envMapIntensity:2.2,emissive:[1,.8,.5],wireframe:!1},beadColor:[1,.62,.16],beadGain:2.2,beadBase:.25,beadArc:.9,beadSpeed:.6,beadsHero:16,beadsOther:7},mech:{tagSize:.06,tagHeight:.5,tagGain:2,pathLength:80,pathSize:.03,pathGain:1.2,ringRadius:1,ringSize:.03,ringGain:1.6,tallyCount:10,tallySize:.035,tallyGain:2,embody:0,gapGain:2.5,gapSize:.04,tickCount:8,tickLife:20,tickGain:1.2,pulseGain:2,pulseSize:.035,pulseLife:1,pulseReach:1},markers:{count:14,size:.035,gain:1.8,spin:.6,radius:1,threadSize:1,threadGain:1,threadLength:46},growth:{perStrong:7,perWeak:2,lifeMin:30,lifeRange:30,growTime:3,witherTime:2.5,sizeMin:.22,sizeRange:.5,max:2600,tint:[1,.62,.16],tintMix:.25,withered:[.1,.09,.11],sporeColor:[1,.62,.16],sporeGain:2.4,emberColor:[.6,.02,.05],emberGain:3,memoryDeposit:1,rewardDeposit:1,punishDeposit:1,motes:1,capacity:0,capRadius:1,transform:!0,levelMax:3,levelGrowth:.35,levelLife:20,ageFade:0,efficiency:1,budget:0,localBudget:0,spacing:0,cooldownAgent:0,cooldownPlace:0,maxSize:0,levelDecay:0,lifeMax:0,fallow:0,retain:0,relicLife:120,relicSize:.45,bloom:0,bloomLife:2.5,witherReach:1},env:{undergrowth:1,giantFruit:1,farBank:1,landmarkScale:1,relief:1,hills:1,river:1,poolDepth:1,meadowA:[.05,.22,.1],meadowB:[.26,.3,.06],sand:[.55,.36,.26],distance:[.16,.2,.36],ember:[.05,.015,.012],water:[.01,.1,.16],waterRoughness:.06,waterMetalness:.2,groundRoughness:.92,groundBump:1.5,groundGlow:1,landmark:{roughness:.3,clearcoat:.9,clearcoatRoughness:.2,iridescence:.5,sheen:.5,glassOpacity:.3,orbGlow:1}},light:{sun:[1,.82,.62],sunDark:[1,.25,.1],sunIntensity:3,sunOffset:[-6,14,6],shadows:!0,hemiSky:[.9,.7,.75],hemiSkyDark:[.5,.1,.05],hemiGround:[.05,.2,.18],hemiIntensity:.9,envIntensity:.9,fog:[.55,.36,.34],fogDark:[.08,.02,.02],fogNear:1,fogFar:1,skyTop:[.03,.13,.22],skyMid:[.3,.34,.42],skyHorizon:[.85,.52,.42]},post:{bloom:.4,bloomWide:.3,bloomLow:.55,bloomHigh:1.4,exposure:.95,gamma:2.2,contrast:.35,saturation:1,aberration:.0022,grain:.018},sim:{prediction:!0,reward:!0,punishment:!0,conditioning:!0,energy:!0,death:!0,entrainment:!0,flocking:!0,landmarks:!0,current:!0,ritual:!0,earlyRefusal:!0,speed:1,period:1,turnSmoothing:5,noise:1,habitStrength:1,announceAt:.45,horizon:1,minObservations:1,forgetting:.94,tolerance:.3,errorScale:.8,energyGain:.13,energyLoss:.22,energyDrain:.004,deathBelow:.06,flourishDecay:.45,fractureDecay:.5,rewardGain:1,punishGain:1,brokenLife:1.3,rebornKeepsMobility:!1,toleranceByStep:0,stillNoVerdict:!1,stillBelow:.1,complianceDecay:0,ceilingSpread:0,learningSpread:0,explore:0,exploreSpread:0,resistFraction:0,resistStrength:1,speedMin:.5,speedMax:1.1,periodMin:1.1,periodMax:1.9,stillFraction:.14},worlds:{wall:{...Ni,width:10*(8640/2448),height:10,agents:230,floraScale:1,flora:17,plankton:1800,participants:7,heroSize:1.15,sizeScale:1,prewarm:45,zoned:!0,sync:2.5},cube1:{...Ni,agents:34,ghostFan:!0,heroCompliance:.6},cube2:{...Ni,agents:34,ghostFan:!0,heroCompliance:.6},cube3:{...Ni,agents:34,compliance:.9,maxCompliance:.99,heroCompliance:.93,heroMaxCompliance:.995,sync:4,noise:.25},cube4:{...Ni,agents:34,compliance:.06,maxCompliance:.25,rewardGain:.02,punishGain:.01,heroCompliance:.1,heroMaxCompliance:.3,heroRewardGain:.03,sync:0,noise:1.6}},views:{wall:{...Oi,mood:[1,.8,0,0],trailDecay:[.9,.55,.9,.93]},cube1:{...Oi,mood:[2.6,0,0,0],trailDecay:[.996,.5,.9,.9],lattice:!0,markers:!0,threads:!0,hideStates:!0,doubles:!1,growth:!1,spores:!1,embers:!1},cube2:{...Oi,mood:[.8,1.6,0,0],trailDecay:[.85,.8,.9,.9],doubleScale:1.45,doubleOpacity:.5,doubleEmission:.45,pathGlow:.08,pathTrail:.03,beadCount:2,beadSize:1.5,growthCount:0,spores:!1},cube3:{...Oi,mood:[.8,.9,.9,0],trailDecay:[.85,.6,.8,.975],doubles:!1,growthCount:2,growthSize:1.7,accentBase:1.15,accentGrow:.8},cube4:{...Oi,mood:[.8,.9,0,.9],trailDecay:[.85,.6,.975,.8]}},cameras:{wall:Fi([0,9.5,21],[0,1.6,-3],25),cube1:Fi([0,25,0],[0,0,0],24,[0,0,-1]),cube2:Fi([0,10.5,10.5],[0,.3,-1.2],38),cube3:Fi([0,6.6,13.2],[0,1.3,-2.5],38),cube4:Fi([6.5,5.6,11.2],[-.8,1.2,-2.2],38)}}}const Lm=Kl(),Pe=Kl(),Dr=i=>!!i&&typeof i=="object"&&!Array.isArray(i);function ks(i,e){if(Dr(e))for(const t of Object.keys(i)){if(!(t in e))continue;const n=i[t],s=e[t];if(Dr(n))ks(n,s);else if(Array.isArray(n)){if(Array.isArray(s))if(Dr(n[0]))n.forEach((r,o)=>ks(r,s[o]));else for(let r=0;r<n.length;r++)s[r]!==void 0&&(n[r]=s[r])}else typeof s==typeof n&&(i[t]=s)}}const Dm=i=>JSON.parse(JSON.stringify(i));function nl(i){ks(Pe,Dm(Lm)),ks(Pe,i)}const Im="garden.exhibition",c0="garden.params";function h0(){try{const i=globalThis.__preset;if(i)return nl(i);const e=localStorage.getItem(Im);e&&nl(JSON.parse(e))}catch{}}class Jl{constructor(e,t){re(this,"isParticipant",!1);re(this,"compliance");re(this,"traits",[.5,.5,.5,1]);re(this,"step",0);this.rng=e,this.o=t,this.compliance=t.compliance}intent(e){if(e.mustReturn)return e.steerTurn;const t=this.o.habit[this.step%this.o.habit.length];return this.rng()<this.o.habitStrength*Pe.sim.habitStrength?t:e.steerTurn}decide(e){const t=this.intent(e);if(this.step++,e.predictedTurn===null)return t;const n=Pe.sim.explore*Math.max(0,1+Pe.sim.exploreSpread*(2*this.traits[2]-1));return n>0&&!e.mustReturn&&this.rng()<n?t!==e.predictedTurn?t:(e.predictedTurn+(this.rng()<.5?1:7))%8:!e.mustReturn&&this.rng()<this.compliance?e.predictedTurn:t!==e.predictedTurn||e.mustReturn||this.rng()<.5+.5*this.compliance?t:(e.predictedTurn+(this.rng()<.5?1:7))%8}feedback(e){const t=Pe.sim,[n,s,,r]=this.traits;let o=e==="reward"?this.o.rewardGain*t.rewardGain:this.o.punishGain*t.punishGain;o*=Math.max(0,1+t.learningSpread*(2*s-1)),e==="punish"&&r<t.resistFraction&&(o=-Math.abs(o)*t.resistStrength);const l=this.o.maxCompliance*(1-t.ceilingSpread*n);this.compliance=Math.min(1,Math.max(0,this.compliance+(o>=0?o*(l-this.compliance):o*this.compliance)))}decay(e){this.compliance+=(this.o.compliance-this.compliance)*(1-Math.exp(-Pe.sim.complianceDecay*e))}}class Um extends Jl{constructor(t,n,s=!0){super(t,n);re(this,"isParticipant",!0);re(this,"predictedSeen",0);re(this,"deviated",!1);this.forceEarlyDeviation=s}decide(t){if(t.predictedTurn!==null&&!t.mustReturn&&(this.predictedSeen++,this.forceEarlyDeviation&&Pe.sim.earlyRefusal&&this.predictedSeen===3&&!this.deviated))return this.deviated=!0,this.step++,(t.predictedTurn+(this.rng()<.5?2:6))%8;const n=super.decide(t);return t.predictedTurn!==null&&n!==t.predictedTurn&&(this.deviated=!0),n}}class Nm{constructor(e=4){re(this,"counts",new Float32Array(64));re(this,"observations",0);re(this,"habit",new Float32Array(8));this.minObservations=e}observe(e,t){for(let n=0;n<8;n++)this.counts[e*8+n]*=Pe.sim.forgetting;this.counts[e*8+t]+=1;for(let n=0;n<8;n++)this.habit[n]*=.9;this.habit[t]+=.1,this.observations++}predict(e){if(this.observations<this.minObservations*Pe.sim.minObservations)return null;const t=new Float32Array(8);let n=0;for(let r=0;r<8;r++)t[r]=this.counts[e*8+r]+.6*this.habit[r]+.02,n+=t[r];let s=0;for(let r=0;r<8;r++)t[r]/=n,t[r]>t[s]&&(s=r);return{turn:s,confidence:t[s],dist:t}}}const vt={RADIOLARIAN:0,MEDUSA:1,ZOOID:2,CILIATE:3,FLORA:4,PARTICLE:5,FILAMENT:6,RING:7},kt=Array.from({length:8},(i,e)=>[Math.cos(e*We/8),Math.sin(e*We/8)]),il=48,pi=120;class Om{constructor(e){re(this,"time",0);re(this,"agents",[]);re(this,"ghosts",[]);re(this,"flora",[]);re(this,"sites",[]);re(this,"particles",[]);re(this,"plankton",[]);re(this,"rings",[]);re(this,"heroes",[]);re(this,"stats",{rewards:0,punishments:0,rebirths:0,unpredicted:0,unjudged:0});re(this,"rng");re(this,"nextId",0);this.cfg=e,this.rng=Wi(e.seed);const t=this.rng,{width:n,height:s}=e,r=e.zoned?5:1;for(let c=0;c<r;c++)this.sites.push(e.zoned?{x:((c+.5+(t()-.5)*.3)/r-.5)*n,y:(t()-.5)*s*.25,r:n/r*.34}:{x:n*(t()-.5)*.5,y:s*(.02+.2*t()),r:n*.5});const o=e.floraScale*(s/10);this.sites.forEach((c,u)=>{const d=e.zoned?Je(1.7,2.5,t()):1.9;if(this.flora.push({x:c.x,y:c.y,size:d*o,seed:t(),variant:2,rot:Math.PI/2+(t()-.5)*.5,glow:.3,eye:0,depth:.12,aspect:1}),!e.zoned||u%2===1){const h=c.x+(t()-.5)*c.r*(e.zoned?1:.3)-(e.zoned?0:Math.sign(c.x||1)*n*.3);this.flora.push({x:h,y:-s*(.2+.08*t()),size:(e.zoned?3.4:2.6)*o,seed:t(),variant:4,rot:0,glow:.3,eye:0,depth:.55,aspect:.3})}const f=e.zoned?3:1;for(let h=0;h<f;h++){const v=t()*We,y=c.r*(.5+.5*t());this.flora.push({x:c.x+Math.cos(v)*y,y:ct(c.y+Math.sin(v)*y*.6,-s*.3,s*.34),size:Je(.4,.8,t())*o,seed:t(),variant:2,rot:t()*We,glow:.3,eye:0,depth:.3+.4*t(),aspect:1})}});for(let c=0;c<e.flora;c++){let u=(c+.5+(t()-.5)*.7)/e.flora;if(e.zoned){let y=this.sites[0];for(const g of this.sites)Math.abs(g.x-(u-.5)*n)<Math.abs(y.x-(u-.5)*n)&&(y=g);u=Je(u,y.x/n+.5,.5)}const d=c%5===2,f=c%3===1,h=(d?Je(2.4,3.4,t()):Je(.7,1.9,t()*t()))*e.floraScale*(s/10),v=f?1:c%3===0?0:3;this.flora.push({x:(u-.5)*n,y:f?s/2-h*.8:-s/2+h*.8,size:h,seed:t(),variant:v,rot:f?-Math.PI/2:Math.PI/2,glow:.3,eye:0,depth:d?0:t()*.5,aspect:1})}for(let c=0;c<e.agents;c++)this.agents.push(this.spawn(!1));this.flora.filter(c=>c.variant===2&&c.depth<.2).forEach((c,u)=>{const d=e.zoned?9+u%3*2:7,f=this.agents.filter(h=>!h.ritual&&h.baseSize<.62*e.sizeScale).sort((h,v)=>Math.hypot(h.x-c.x,h.y-c.y)-Math.hypot(v.x-c.x,v.y-c.y)).slice(0,d);f.forEach((h,v)=>{h.ritual=c,h.slot=v/f.length,h.depth=.05,h.baseSize=.36*e.sizeScale})});const a=1/30;for(let c=0;c<e.prewarm;c+=a)this.step(a);this.time=0;for(let c=0;c<e.participants;c++){const u=this.spawn(!0);e.participants===1?(u.x=-n*.2,u.y=-s*.12):(u.x=((c+.5)/e.participants-.5)*n*.9,u.y=(t()-.5)*s*.4),this.agents.push(u),this.heroes.push(u)}for(let c=0;c<e.plankton;c++)this.plankton.push({x:(t()-.5)*n,y:(t()-.5)*s,vx:0,vy:0,age:t()*10,life:1e9,size:Je(.02,.07,t()*t())*(s/10),type:2,seed:t(),tx:0,ty:0})}zone(e){return this.cfg.zoned?ct(e/(this.cfg.width*.5),-1,1):0}spawn(e){const t=this.rng,n=this.cfg,s=t(),r=e?vt.MEDUSA:s<.3?vt.RADIOLARIAN:s<.48?vt.MEDUSA:s<.72?vt.CILIATE:vt.ZOOID,o=t(),l=e?n.heroSize:(o>.97&&n.zoned?Je(1.3,1.9,t()):o>.75?Je(.6,1,t()):Je(.22,.5,t()))*n.sizeScale,a=this.sites[Math.floor(t()*this.sites.length)],c=!e&&n.zoned&&t()<.72,u=c?ct(a.x+(t()+t()-1)*a.r*1.2,-n.width*.48,n.width*.48):(t()-.5)*n.width*.96,d=(t()-.5)*n.height*.8,f=this.zone(u),h=2+Math.floor(t()*3),v=[0,0,0,1,7,2,6,1,7],y=e?[0,2]:Array.from({length:h},()=>v[Math.floor(t()*v.length)]),g=n.zoned?f>.3?.08:f<-.3?.4:.8:n.compliance,p=n.zoned?f>.3?.3:.97:n.maxCompliance,M={compliance:e?n.heroCompliance:g,maxCompliance:e?n.heroMaxCompliance:p,rewardGain:e?n.heroRewardGain:n.rewardGain,punishGain:n.punishGain,habit:y,habitStrength:e?.9:.55},x=Wi(Math.floor(t()*1e9)),E=e?new Um(x,M):new Jl(x,M),C=A=>{const I=Math.sin((this.nextId+1)*A)*43758.5453;return I-Math.floor(I)};E.traits=[C(12.9898),C(78.233),C(37.719),C(94.673)];const m=e?1.5:Je(Pe.sim.periodMin,Pe.sim.periodMax,t())*(.8+l*.4),w=Math.floor(t()*8);return{id:this.nextId++,kind:r,seed:e?.4242:t(),x:u,y:d,heading:w,angle:w*We/8,turnRate:0,baseSize:l,speed:e?1*(n.height/10):Je(Pe.sim.speedMin,Pe.sim.speedMax,t())*(.6+.5*l)*(r===vt.RADIOLARIAN?.55:1)*(!e&&t()<Pe.sim.stillFraction?.05:1),phase:e?0:t(),period:m,lastTurn:0,predictor:new Nm(e?4:5),source:E,predicted:null,energy:e?.55:Je(.35,.7,t()),flourish:0,fracture:0,alive:!0,fade:e?1:0,respawn:0,hero:e,depth:e?-.8:n.zoned?l>.55*n.sizeScale?.15+t()*.3:.35+t()*.6:.2+.55*t(),error:0,homeX:c?a.x:NaN,homeR:a.r,ritual:null,slot:0,form:e?-1:r===vt.CILIATE&&t()<.6?2:r===vt.RADIOLARIAN&&t()<.45?0:r===vt.MEDUSA&&t()<.5?3:-1,hist:new Float32Array(il*2).fill(NaN),histHead:0,histTimer:0,announced:!1,log:[],path:new Float32Array(pi*2).fill(NaN),pathHead:0,pathTimer:0,rewards:0,punishments:0}}steer(e){const t=this.cfg,n=t.width/2,s=t.height/2;let r=0,o=0;const l=e.hero?.28:.12;let a=!1;if(e.x>n*(1-l)?(r-=3,a=!0):e.x<-n*(1-l)&&(r+=3,a=!0),e.y>s*(1-l*1.6)?(o-=3,a=!0):e.y<-s*(1-l*1.6)&&(o+=3,a=!0),a)return[r,o,!0];const c=this.zone(e.x),u=e.source.compliance;let d=0,f=0,h=0,v=0,y=0;const g=2.6*t.sizeScale+e.baseSize*2;for(const x of this.agents){if(x===e||!x.alive)continue;const E=x.x-e.x,C=x.y-e.y,m=E*E+C*C;if(m>g*g||m<1e-6)continue;const w=Math.sqrt(m),A=(e.baseSize+x.baseSize)*1.25;w<A&&(r-=E/w*(A-w)*7,o-=C/w*(A-w)*7),(x.kind===e.kind||x.source.compliance>.6)&&(d+=E,f+=C,h+=kt[x.heading][0],v+=kt[x.heading][1],y++),x.fracture>.3&&(r-=E/w*1.5,o-=C/w*1.5)}if(y>0&&Pe.sim.flocking){const x=.15+.9*u,E=y>5?-.25:.14;r+=d/y*E*x+h/y*1.6*x,o+=f/y*E*x+v/y*1.6*x}e.homeX===e.homeX&&Math.abs(e.x-e.homeX)>e.homeR*1.3&&(r+=Math.sign(e.homeX-e.x)*1.2);for(const x of Pe.sim.landmarks?this.flora:[]){const E=x.x-e.x,C=x.y-e.y,m=Math.hypot(E,C)+.001,w=x.size*1.1+e.baseSize;if(x.variant===2||x.variant===4){!e.hero&&m<x.size*2.4&&(r+=E/m*.45-C/m*.5,o+=C/m*.45+E/m*.5);continue}m<w?(r-=E/m*3,o-=C/m*3):m<w*2.5&&(r+=-C/m*.8+E/m*.2,o+=E/m*.8+C/m*.2)}const p=this.time*.15;Pe.sim.current&&(r+=Math.sin(e.y*.6+p+e.x*.13)*.6+.25,o+=Math.cos(e.x*.45-p)*.6);const M=(t.noise+(c>0?c*2.2:0)+e.fracture*2)*Pe.sim.noise;return r+=(this.rng()-.5)*M*2,o+=(this.rng()-.5)*M*2,[r,o,!1]}event(e,t){const n=this.rng,s=e.baseSize;if(t==="reward"){this.rings.push({x:e.x,y:e.y,age:0,life:2.2*Pe.mech.pulseLife,size:s*2.6,type:0,seed:n(),strength:e.hero?1:.45,src:e.id});const r=e.hero?22:4;for(let o=0;o<r;o++){const l=n()*We,a=(.4+n()*1.2)*s;this.particles.push({x:e.x,y:e.y,vx:Math.cos(l)*a,vy:Math.sin(l)*a,age:0,life:1.8+n()*2.2,size:s*(.05+.07*n()),type:0,seed:n(),tx:NaN,ty:0})}}else{this.rings.push({x:e.x,y:e.y,age:0,life:1.6*Pe.mech.pulseLife,size:s*2.2,type:1,seed:n(),strength:e.hero?1:.6});let r=null,o=1e9;for(const a of this.flora){const c=Math.hypot(a.x-e.x,a.y-e.y);c<o&&(o=c,r=a)}const l=e.hero?20:5;for(let a=0;a<l;a++){const c=n()*We,u=(.8+n()*1.6)*s;this.particles.push({x:e.x,y:e.y,vx:Math.cos(c)*u,vy:Math.sin(c)*u,age:0,life:2.4+n()*2,size:s*(.06+.1*n()),type:1,seed:n(),tx:r?r.x:NaN,ty:r?r.y-Math.sin(r.rot)*r.size*.55:0})}}}futurePos(e,t){const n=e.speed*e.period*Pe.sim.speed*Pe.sim.period,s=(1-e.phase)*n,r=n*Pe.sim.horizon,o=(e.heading+t)%8;return[e.x+kt[e.heading][0]*s+kt[o][0]*r,e.y+kt[e.heading][1]*s+kt[o][1]*r,o*We/8]}step(e){this.time+=e;const t=this.cfg,n=Pe.sim;for(const a of this.agents){if(!a.alive){if(a.fade=Math.max(0,a.fade-e*.8),a.respawn-=e,a.respawn<=0){const p=this.flora[Math.floor(this.rng()*this.flora.length)],M=this.spawn(!1);M.id=a.id,M.kind=a.kind,n.rebornKeepsMobility&&(M.speed=a.speed),this.stats.rebirths++,p&&(M.x=p.x+(this.rng()-.5)*p.size,M.y=p.y+Math.sin(p.rot)*p.size*.4),Object.assign(a,M)}continue}a.fade=Math.min(1,a.fade+e*.7),n.complianceDecay>0&&a.source.decay(e);let c=e/(a.period*n.period);if(n.entrainment&&t.sync>0&&a.flourish>.05){let p=0,M=0;for(const x of this.agents){if(x===a||!x.alive)continue;const E=x.x-a.x,C=x.y-a.y;E*E+C*C<9*t.sizeScale*t.sizeScale&&(p+=Math.sin((x.phase-a.phase)*We),M++)}M&&(c+=t.sync*a.flourish*(p/M)*e/(a.period*n.period))}const u=a.phase;if(a.phase+=Math.max(0,c),!a.announced&&u<n.announceAt&&a.phase>=n.announceAt){a.announced=!0;const p=n.prediction?a.predictor.predict(a.lastTurn):null;if(a.predicted=p?p.turn:null,p){const[M,x,E]=this.futurePos(a,p.turn);if(this.ghosts.push({agent:a,x:M,y:x,angle:E,turn:p.turn,weight:1,state:"pending",age:0,life:1e9,primary:!0}),t.ghostFan&&a.hero)for(let C=0;C<8;C++){if(C===p.turn||p.dist[C]<.12)continue;const[m,w,A]=this.futurePos(a,C);this.ghosts.push({agent:a,x:m,y:w,angle:A,turn:C,weight:p.dist[C]/p.confidence,state:"pending",age:0,life:1e9,primary:!1})}}}if(a.phase>=1){a.phase-=1,a.announced=!1;const[p,M,x]=this.steer(a);let C=((Math.round(Math.atan2(M,p)/(We/8))-a.heading)%8+8)%8;x||(C===3||C===4?C=2:C===5&&(C=6));const m=a.source.decide({time:this.time,lastTurn:a.lastTurn,steerTurn:C,mustReturn:x,predictedTurn:a.predicted}),w=n.stillNoVerdict&&!a.hero&&a.speed<n.stillBelow;if(w)this.ghosts=this.ghosts.filter(A=>A.agent!==a||A.state!=="pending"),this.stats.unjudged++;else if(a.predicted!==null){const A=(a.heading+m)%8,I=a.speed*a.period*n.speed*n.period,_=this.ghosts.find(D=>D.agent===a&&D.primary&&D.state==="pending"),S=_?_.x:a.x+kt[(a.heading+a.predicted)%8][0]*I,z=_?_.y:a.y+kt[(a.heading+a.predicted)%8][1]*I,U=Math.hypot(a.x+kt[A][0]*I-S,a.y+kt[A][1]*I-z),F=ct(U/Je(n.errorScale*t.height/10,Math.max(I,1e-4),n.toleranceByStep),0,1);a.error=Je(a.error,F,.5);const O=F<n.tolerance;a.log.push({t:this.time,predicted:a.predicted,turn:m,error:F,followed:O,compliance:a.source.compliance,x:a.x+kt[A][0]*I,y:a.y+kt[A][1]*I,px:S,py:z}),a.log.length>40&&a.log.shift(),O?(a.rewards++,this.stats.rewards++):(a.punishments++,this.stats.punishments++);for(const D of this.ghosts)D.agent!==a||D.state!=="pending"||(D.age=0,D.primary&&O?(D.state="followed",D.life=a.period*n.period):(D.state="broken",D.life=D.primary?n.brokenLife:.5));n.energy&&(a.energy=ct(a.energy+n.energyGain*(1-F)-n.energyLoss*F,0,1)),O?n.reward&&(a.flourish=1-F,n.conditioning&&a.source.feedback("reward")):n.punishment&&(a.fracture=Math.max(a.fracture,F),a.flourish*=.2,n.conditioning&&a.source.feedback("punish"),this.event(a,"punish"))}a.predicted===null&&!w&&this.stats.unpredicted++,a.predictor.observe(a.lastTurn,m),a.lastTurn=m,a.heading=(a.heading+m)%8,a.predicted=null,a.energy<n.deathBelow&&(a.hero||!n.death?a.energy=Math.max(a.energy,.12):(a.alive=!1,a.respawn=2.5+this.rng()*3,this.ghosts=this.ghosts.filter(A=>A.agent!==a)))}let f=a.heading*We/8-a.angle;for(;f>Math.PI;)f-=We;for(;f<-Math.PI;)f+=We;const h=Math.min(1,e*n.turnSmoothing);a.turnRate=Je(a.turnRate,f,Math.min(1,e*4)),a.angle+=f*h;const v=Math.sin(Math.PI*a.phase)**2,y=a.kind===vt.MEDUSA?.4+1.6*v*v:a.kind===vt.RADIOLARIAN?1:a.kind===vt.CILIATE?1+.3*Math.sin(this.time*7+a.seed*40):.6+.8*v,g=a.speed*n.speed*y*(1-.5*a.fracture);if(a.x+=Math.cos(a.angle)*g*e,a.y+=Math.sin(a.angle)*g*e,a.ritual&&n.ritual){const p=a.ritual,M=a.slot*We+this.time*.22*(p.seed<.5?1:-1),x=p.size*(1.25+.12*Math.sin(this.time*.5+p.seed*9)),E=(1-Math.exp(-e*1.6))*ct(.25+a.source.compliance-a.fracture,0,1);a.x+=(p.x+Math.cos(M)*x-a.x)*E,a.y+=(p.y+Math.sin(M)*x*.8-a.y)*E}a.flourish=Math.max(0,a.flourish-e*n.flourishDecay),a.fracture=Math.max(0,a.fracture-e*n.fractureDecay),n.stillNoVerdict&&!a.hero&&a.speed<n.stillBelow||(a.energy=Math.max(0,a.energy-e*n.energyDrain)),a.histTimer-=e,a.histTimer<=0&&(a.histTimer=.1,a.histHead=(a.histHead+1)%il,a.hist[a.histHead*2]=a.x,a.hist[a.histHead*2+1]=a.y),a.pathTimer-=e,a.pathTimer<=0&&(a.pathTimer=.5,a.pathHead=(a.pathHead+1)%pi,a.path[a.pathHead*2]=a.x,a.path[a.pathHead*2+1]=a.y)}for(const a of this.ghosts){a.age+=e;const c=a.agent;if(a.state==="pending"){const[u,d]=this.futurePos(c,a.turn);a.x=Je(a.x,u,Math.min(1,e*6)),a.y=Je(a.y,d,Math.min(1,e*6))}else a.state==="followed"&&a.age>=a.life&&Pe.sim.reward&&this.event(c,"reward")}this.ghosts=this.ghosts.filter(a=>a.age<a.life&&a.agent.alive);for(const a of this.flora)a.glow=Math.max(.25,a.glow-e*.12);const s=this.heroes[0];for(const a of this.flora){let c=s,u=1e9;for(const d of this.heroes){const f=Math.hypot(d.x-a.x,d.y-a.y);f<u&&(u=f,c=d)}if(c){let f=Math.atan2(c.y-a.y,c.x-a.x)-a.rot-a.eye;for(;f>Math.PI;)f-=We;for(;f<-Math.PI;)f+=We;a.eye+=f*Math.min(1,e*2.5)}else a.eye=Math.sin(this.time*.3+a.seed*20)*1.2}for(const a of this.particles){if(a.age+=e,a.type===1&&!Number.isNaN(a.tx)){const u=ct(a.age/a.life,0,1),d=a.tx-a.x,f=a.ty-a.y,h=Math.hypot(d,f)+.001,v=.5+6*u*u;if(a.vx+=d/h*v*e,a.vy+=f/h*v*e,h<.25*t.sizeScale+.1){a.age=a.life;for(const y of this.flora)Math.abs(y.x-a.tx)<.001&&(y.glow=Math.min(1.6,y.glow+.12))}}else a.type===0&&(a.vy+=.25*e*(t.height/10));const c=Math.exp(-e*1.4);a.vx*=c,a.vy*=c,a.x+=a.vx*e,a.y+=a.vy*e}this.particles=this.particles.filter(a=>a.age<a.life);for(const a of this.rings)a.age+=e;this.rings=this.rings.filter(a=>a.age<a.life);const r=t.width/2,o=t.height/2,l=this.time*.1;for(const a of this.plankton)a.age+=e,a.x+=(Math.sin(a.y*.7+l+a.seed*6)*.12+.05)*e*(t.height/10),a.y+=Math.cos(a.x*.5-l+a.seed*9)*.1*e*(t.height/10),a.x>r&&(a.x-=t.width),a.x<-r&&(a.x+=t.width),a.y>o&&(a.y-=t.height),a.y<-o&&(a.y+=t.height)}}const Qi=`
float hash11(float n){ return fract(sin(n*127.1)*43758.5453123); }
float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
vec2 hash22(vec2 p){ float n = hash21(p); return vec2(n, hash21(p+n*31.7)); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash21(i), hash21(i+vec2(1,0)), f.x), mix(hash21(i+vec2(0,1)), hash21(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){ float a = 0.5, s = 0.0; for(int i=0;i<5;i++){ s += a*vnoise(p); p = p*2.03+vec2(17.1,9.2); a *= 0.5; } return s; }
const vec3 JADE = vec3(0.14,0.70,0.50);
const vec3 TURQ = vec3(0.12,0.74,0.80);
const vec3 CORAL = vec3(1.0,0.40,0.33);
const vec3 FLESH = vec3(1.0,0.70,0.66);
const vec3 LAV = vec3(0.68,0.58,1.0);
const vec3 IVORY = vec3(1.0,0.94,0.82);
const vec3 GOLD = vec3(1.0,0.74,0.28);
const vec3 CRIMSON = vec3(0.85,0.07,0.16);
const vec3 BRUISE = vec3(0.30,0.10,0.42);
`,Fm=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,u0=`
precision highp float;
varying vec2 vUv;
uniform vec4 uView; // centre xy, half extent zw
uniform float uTime;
uniform vec4 uMood;
uniform float uZoned;
uniform sampler2D uTrail;
uniform vec3 uSites[6];
${Qi}
float voronoiEdge(vec2 p){
  vec2 i = floor(p), f = fract(p); float d1 = 8.0, d2 = 8.0;
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){
    vec2 g = vec2(float(x),float(y)); vec2 o = hash22(i+g);
    float d = length(g+o-f); if(d<d1){ d2=d1; d1=d; } else if(d<d2) d2=d;
  }
  return d2-d1;
}
void main(){
  vec2 w = uView.xy + (vUv*2.0-1.0)*uView.zw;
  float z = w.x/uView.z;
  float warm = uMood.z + uZoned*exp(-z*z*5.0)*0.8;
  float turb = uMood.w + uZoned*smoothstep(0.25,0.95,z);
  float calm = uZoned*smoothstep(-0.25,-0.95,z);
  float t = uTime;
  vec2 q = w*0.21;
  vec2 wp = q + (0.7+1.6*turb)*vec2(fbm(q*1.3+vec2(0.0,t*0.035)), fbm(q*1.3+vec2(5.2,-t*0.03)));
  float f1 = fbm(wp*1.6+t*0.012);
  float f2 = fbm(wp*3.1-t*0.02+f1*1.5);
  vec3 col = mix(vec3(0.006,0.026,0.032), vec3(0.018,0.105,0.098), f1);
  col = mix(col, vec3(0.055,0.06,0.17), smoothstep(0.42,0.8,f2)*0.65);
  col += JADE*0.07*smoothstep(0.25,0.6,f1*f2*2.0);
  col += FLESH*0.035*calm*f2;
  float inter = sin(length(wp-vec2(3.0,1.0))*9.0-t*0.3)*sin(length(wp+vec2(4.0,2.0))*7.0+t*0.2);
  col += TURQ*0.035*smoothstep(0.55, 1.0, inter)*(1.0-clamp(turb, 0.0, 1.0));
  // caustic / mycelial filaments
  float n1 = vnoise(wp*4.2+f1*2.0);
  float rid = pow(1.0-abs(2.0*n1-1.0), 14.0);
  float rid2 = pow(1.0-abs(2.0*vnoise(wp*9.5-f2*3.0+t*0.03)-1.0), 18.0);
  col += (TURQ*0.13*rid + LAV*0.07*rid2)*(0.35+f2);
  col += vec3(0.16,0.075,0.02)*warm*f2*f2*1.6 + GOLD*0.08*warm*rid;
  col = mix(col, vec3(0.11,0.016,0.06)*(0.45+1.3*f1), clamp(turb,0.0,1.0)*0.55);
  col += CRIMSON*0.10*rid*turb;
  // flow-field isolines: the whole field is a moving current
  float iso = pow(1.0-abs(2.0*fract(f1*8.0+f2*1.5+t*0.02)-1.0), 9.0);
  float iso2 = pow(1.0-abs(2.0*fract(f2*11.0-t*0.03)-1.0), 12.0);
  col += mix(TURQ, LAV, f2)*iso*0.075*(1.0-0.6*clamp(turb,0.0,1.0))+mix(GOLD, FLESH, f1)*iso2*0.035;
  // terraced garden: three registers receding upward, each a lit ridge with contour terraces
  float topRidge = 0.0;
  for(int i=2;i>=0;i--){
    float fi = float(i);
    float ry = uView.w*(-0.50+0.36*fi)+uView.w*0.16*(fbm(vec2(w.x*0.21+fi*7.3, fi*3.1))-0.5)*2.0+0.12*sin(w.x*0.9+t*0.1+fi*2.0);
    if(i==2) topRidge = ry;
    float dd = ry-w.y;
    float below = smoothstep(-0.04, 0.06, dd);
    vec3 tint = i==2 ? mix(LAV, TURQ, 0.45) : i==1 ? mix(JADE, TURQ, 0.3) : mix(JADE, GOLD, 0.35+0.4*warm);
    tint = mix(tint, mix(BRUISE, CRIMSON, 0.35), clamp(turb,0.0,1.0)*0.7);
    float lines = pow(1.0-abs(2.0*fract(dd*2.6+0.5*f1-t*0.025)-1.0), 7.0)*exp(-dd*0.75);
    col = mix(col, col*0.62+tint*(0.035+0.07*f2), below*0.75);
    col += (tint*lines*0.26+mix(tint, IVORY, 0.5)*exp(-abs(dd)*7.0)*0.20)*below;
    col += tint*0.05*exp(-max(-dd, 0.0)*2.5)*(1.0-below);
  }
  // sites: every chamber radiates ripples, an aura and a column of light
  float wave = 0.0, aura = 0.0, beam = 0.0;
  for(int i=0;i<6;i++){
    vec3 s = uSites[i]; if(s.z <= 0.0) continue;
    vec2 dS = w-s.xy; float r = length(dS);
    wave += sin(r*5.5-t*0.9+float(i)*1.7)*exp(-r/(s.z*1.6));
    aura += exp(-r*r/(s.z*s.z)*1.4);
    beam += exp(-dS.x*dS.x*2.2)*smoothstep(0.0, 1.5, dS.y)*(0.55+0.45*vnoise(vec2(dS.x*7.0, w.y*0.6-t*0.35)));
  }
  float il = pow(1.0-abs(clamp(wave, -1.0, 1.0)), 5.0)*smoothstep(0.02, 0.25, abs(wave)+aura);
  vec3 siteC = mix(mix(TURQ, IVORY, 0.35), CRIMSON, clamp(turb,0.0,1.0)*0.6);
  col += siteC*il*0.10*(0.4+aura)+mix(GOLD, FLESH, 0.4)*aura*(0.045+0.05*warm)+mix(LAV, IVORY, 0.4)*beam*0.07;
  // floor reef and ceiling veil: shared environmental motif
  float hF = -uView.w + uView.w*(0.20+0.22*fbm(vec2(w.x*0.33, 3.0)));
  float reef = smoothstep(hF+0.15, hF-uView.w*0.12, w.y);
  float lat = pow(1.0-abs(2.0*vnoise(w*2.6+vec2(0.0,t*0.02))-1.0), 6.0);
  col = mix(col, vec3(0.004,0.02,0.022)+mix(JADE,GOLD,warm*0.5)*0.16*lat, reef*0.85);
  col += TURQ*0.08*exp(-abs(w.y-hF)*5.0)*(0.5+0.5*sin(w.x*3.0+t*0.5));
  float hC = uView.w - uView.w*(0.10+0.2*fbm(vec2(w.x*0.4, 11.0)));
  float veil = smoothstep(hC-0.1, hC+uView.w*0.12, w.y);
  float strands = pow(1.0-abs(2.0*vnoise(vec2(w.x*5.0+sin(w.y*2.0+t*0.4)*0.5, w.y*0.7))-1.0), 5.0);
  col = mix(col, vec3(0.02,0.025,0.06)+LAV*0.15*strands, veil*0.8);

  vec4 tr = texture2D(uTrail, vUv);
  // behavioural traces: where bodies have been
  float th = 1.0-exp(-tr.r*uMood.x*1.6);
  float grain = 0.65+0.35*vnoise(w*26.0);
  vec3 thC = mix(mix(mix(TURQ, LAV, f2), FLESH, smoothstep(0.2, 0.7, th)), IVORY, smoothstep(0.6, 1.0, th));
  col += mix(thC, GOLD, warm*0.35)*th*(0.34+0.9*iso+0.5*iso2)*grain;
  // where the system expected them to be
  col += GOLD*(1.0-exp(-tr.g*1.6))*0.45*uMood.y*grain;
  // reward residue: the substrate grows
  float g = (1.0-exp(-tr.a*0.8))*0.55;
  vec2 gp = w*7.0+2.5*vec2(fbm(w*1.7), fbm(w*1.7+7.3));
  float pat = smoothstep(0.22,0.0,abs(sin(gp.x)*sin(gp.y)));
  col += (JADE*0.55+GOLD*0.45)*g*(0.06+0.5*pat+0.6*iso);
  // punishment residue: the substrate cracks and darkens
  float b = (1.0-exp(-tr.b*1.3))*(0.3+0.7*clamp(turb, 0.0, 1.0));
  float crack = smoothstep(0.07,0.0,voronoiEdge(w*2.3+fbm(w*3.0)*0.8));
  col = mix(col, col*0.22+CRIMSON*0.5*crack+BRUISE*0.10, b);
  // far plankton
  vec2 mp = w*3.3+vec2(t*0.05,0.0); vec2 mi = floor(mp); vec2 mo = hash22(mi);
  float mote = smoothstep(0.06,0.0,length(fract(mp)-0.15-0.7*mo))*step(0.72,hash21(mi+3.1));
  col += IVORY*0.16*mote*(0.5+0.5*sin(t*1.5+mo.x*40.0));
  vec2 vv = vUv*2.0-1.0;
  col *= 1.0-0.32*pow(abs(vv.y),3.0)-(1.0-uZoned)*0.32*pow(abs(vv.x),3.0);
  gl_FragColor = vec4(col, 1.0);
}
`,f0=`
attribute vec4 iA; // x, y, size, rotation
attribute vec4 iB; // kind, seed, phase, alpha
attribute vec4 iC; // energy, flourish, fracture, ghost
attribute vec4 iD; // aux0, aux1, depth, aspect
uniform vec4 uView;
varying vec2 vP; varying vec4 vB; varying vec4 vC; varying vec4 vD; varying float vPx;
void main(){
  vP = position.xy; vB = iB; vC = iC; vD = iD;
  vec2 s = vec2(iA.z, iA.z*iD.w);
  float c = cos(iA.w), sn = sin(iA.w);
  vec2 w = iA.xy + mat2(c, sn, -sn, c)*(position.xy*s);
  gl_Position = vec4((w-uView.xy)/uView.zw, 0.0, 1.0);
}
`,d0=`
precision highp float;
varying vec2 vP; varying vec4 vB; varying vec4 vC; varying vec4 vD;
uniform float uTime;
uniform vec4 uMood;
${Qi}
float px; float lw; float gD;
float stroke(float d, float w){ return 1.0-smoothstep(w*lw, w*lw+px, abs(d)); }
float fillS(float d){ return 1.0-smoothstep(-px, px, d); }
// S = (soft body density, primary luminous structure, secondary structure, hot core)
float gl(float d, float w){ float k = max(w, px*0.8); return exp(-d*d/(k*k)); }
float edgeFade(vec2 p){ return smoothstep(1.0, 0.7, length(p)); }
// knot of filaments: superposed rose curves, each precessing at its own rate
vec4 radiolarian(vec2 p, float seed, float e, float fl, float t){
  float r = length(p), a = atan(p.y, p.x);
  float fil = 0.0, fil2 = 0.0;
  for(int k=0;k<5;k++){
    float fk = float(k);
    float n = 2.0+floor(hash11(seed*7.3+fk)*5.0);
    float w = (hash11(seed*3.1+fk)-0.5)*1.4;
    float rr = (0.26+0.07*fk+0.14*e)*(0.70+0.30*sin(a*n+t*w+seed*20.0+fk*2.1));
    float g = gl(r-rr, 0.020);
    if(k<3) fil += g; else fil2 += g;
  }
  float halo = fl*gl(r-0.82, 0.02)*(0.5+0.5*cos(a*8.0+t));
  gD = r-0.55;
  return vec4(exp(-r*r*5.0)*0.5, fil*0.8+halo, fil2*0.8, exp(-r*r*60.0)*(0.7+0.3*sin(t*2.0+seed*30.0)))*edgeFade(p);
}
// iridescent membrane: a deforming lens of thin-film light with a wake behind it
vec4 medusa(vec2 p, float seed, float e, float fl, float t, float phase, float curve){
  float pulse = 0.5+0.5*sin(phase*6.2832);
  vec2 q = p; q.x = q.x < 0.0 ? q.x*0.6 : q.x*1.15; q.y -= curve*q.x*q.x*0.3;
  float r = length(q), a = atan(q.y, q.x);
  float R = (0.36+0.05*pulse)*(1.0+0.22*(vnoise(vec2(cos(a), sin(a))*1.6+seed*9.0+t*0.4)-0.5)*2.0+0.08*sin(a*3.0-t*1.3));
  float d = r-R;
  float body = smoothstep(0.04, -0.25, d);
  float film = 0.5+0.5*sin(d*36.0+vnoise(q*4.0+t*0.3)*5.0-t*1.5);
  float fringe = film*film*smoothstep(-0.36, -0.02, d)*step(d, 0.0);
  float rim = gl(d, 0.028);
  float wake = 0.0; float sx = -p.x-0.12;
  for(int k=0;k<4;k++){
    float fk = float(k)-1.5;
    float yk = fk*0.13*(1.0+1.2*sx)+0.05*sin(sx*8.0-t*3.0+fk*2.0+seed*10.0)*sx*3.0+curve*sx*sx*0.5;
    wake += gl(p.y-yk, 0.016+0.03*sx)*smoothstep(0.0, 0.15, sx)*exp(-sx*(2.6-1.2*e));
  }
  vec2 c = q-vec2(0.08, 0.0);
  gD = d;
  return vec4(body*0.8, rim*0.9+wake*0.7, fringe*0.8, exp(-dot(c,c)*40.0))*edgeFade(p);
}
// bead of luminous matter; chained along a body's own history it becomes a string
vec4 zooid(vec2 p, float seed, float e, float fl, float t){
  float r = length(p), a = atan(p.y, p.x);
  float sh = gl(r-0.42*(1.0+0.12*sin(a*3.0+t*1.5+seed*20.0)), 0.06)*(0.5+0.5*sin(a*2.0+t*1.1+seed*30.0))*0.6;
  float sh2 = exp(-r*r*14.0)*(0.5+0.5*sin(a*5.0-t*2.0+seed*9.0))*0.6;
  gD = r-0.45;
  return vec4(exp(-r*r*6.0)*0.6, sh*0.8+fl*gl(r-0.62, 0.02), sh2, exp(-r*r*45.0))*edgeFade(p);
}
// evolving geometry: nested polygons counter-rotating into moire
vec4 ciliate(vec2 p, float seed, float e, float fl, float t){
  float r = length(p), a = atan(p.y, p.x);
  float n = 3.0+floor(hash11(seed*5.3)*4.0); float sec = 6.2832/n;
  float s1 = 0.0, s2 = 0.0;
  for(int j=1;j<=4;j++){
    float fj = float(j);
    float aa = a+t*(0.15+0.1*fj)*(mod(fj, 2.0) < 0.5 ? 1.0 : -1.0)+seed*10.0;
    float rp = cos(sec*0.5)/cos(mod(aa, sec)-sec*0.5);
    float g = gl(r/rp-(0.16*fj+0.04*sin(t*0.8+fj*1.3+seed*7.0))*(0.8+0.3*e), 0.02);
    if(j<3) s1 += g; else s2 += g;
  }
  gD = r-0.6;
  return vec4(exp(-r*r*4.0)*0.5, s1*0.8, s2*0.8+fl*gl(r-0.82, 0.015), exp(-r*r*70.0))*edgeFade(p);
}
// attractor: a slow vortex of matter that bodies orbit, feed and are watched by
vec4 flora(vec2 p, float seed, float e, float fl, float t, float eye, float variant){
  float r = length(p), a = atan(p.y, p.x);
  float m = 2.0+floor(mod(variant, 3.0)+hash11(seed*3.0)*2.0);
  float tw = 3.0+3.0*hash11(seed*5.0);
  float dir = hash11(seed*9.0) < 0.5 ? 1.0 : -1.0;
  float warp = vnoise(p*3.0+seed*20.0+t*0.1)*1.4;
  float lr = log(r+0.04);
  float arms = pow(0.5+0.5*sin(a*m+dir*(lr*tw-t*0.35)+warp), 3.0);
  float fine = pow(0.5+0.5*sin(a*m*4.0-dir*(lr*tw*2.5+t*0.6)+warp*2.0), 6.0);
  if(variant > 3.5){ arms = pow(0.5+0.5*sin(r*14.0-t*0.5+warp*2.0), 3.0); fine *= 0.5; }
  float env = exp(-r*r*3.2);
  float shells = gl(fract(r*5.0-t*0.08)-0.5, 0.10)*exp(-r*2.0)*0.5;
  vec2 ep = p-0.12*vec2(cos(eye), sin(eye));
  float core = exp(-r*r*40.0)*(0.5+e)+exp(-dot(ep,ep)*160.0)*0.8;
  gD = r-0.5;
  return vec4(env*0.5, arms*env*0.75+shells*0.6, fine*env*0.8, core*0.45)*edgeFade(p);
}
void main(){
  vec2 p = vP;
  px = fwidth(p.x)*1.4; lw = vB.x > 3.5 && vB.x < 4.5 ? 0.42 : 1.0;
  float kind = vB.x, seed = vB.y, phase = vB.z, alpha = vB.w;
  float e = clamp(vC.x, 0.0, 1.5), fl = vC.y, fr = vC.z, ghost = vC.w;
  float t = uTime;
  vec3 emis = vec3(0.0); float a = 0.0; vec3 body = vec3(0.0);

  if(kind > 4.5){
    float r = length(p);
    if(kind < 5.5){
      // particles: spores (gold), shards (crimson), plankton (pale)
      float ty = vD.x;
      if(ty < 0.5){
        float star = exp(-abs(p.x*p.y)*90.0)*exp(-r*3.0);
        emis = GOLD*(exp(-r*r*14.0)*1.3+star*0.9)+IVORY*exp(-r*r*90.0);
      } else if(ty < 1.5){
        emis = mix(CRIMSON, CORAL, 0.3)*exp(-(p.x*p.x*2.5+p.y*p.y*38.0))*1.1+CRIMSON*exp(-r*r*6.0)*0.3;
      } else {
        emis = mix(IVORY, TURQ, hash11(seed*3.0))*exp(-r*r*18.0)*0.6;
      }
      emis *= alpha;
    } else if(kind < 6.5){
      // filament between a body and its predicted future / its observers
      float ty = vD.x;
      float line = exp(-p.y*p.y*9.0);
      float dash = 0.35+0.65*smoothstep(0.2, 0.8, 0.5+0.5*sin(p.x*vD.y*9.0-t*7.0));
      float ends = smoothstep(1.0, 0.82, abs(p.x));
      vec3 c = ty < 0.5 ? GOLD : ty < 1.5 ? LAV : ty < 2.5 ? CRIMSON : mix(TURQ, IVORY, 0.55);
      if(ty > 2.5) dash = 1.0;
      emis = c*line*dash*ends*alpha;
    } else {
      // consequence ripples
      float u = vD.x, ty = vD.y, an = atan(p.y, p.x);
      if(ty < 0.5){
        float rr = r*(1.0+0.05*cos(an*12.0+seed*6.0));
        float rg = gl(rr-u*0.92, 0.03)*0.8;
        float petals = pow(0.5+0.5*sin(an*6.0+seed*6.0+r*9.0-t), 2.0)*exp(-pow((r-u*0.7)*5.0, 2.0))*0.6;
        emis = mix(GOLD, IVORY, 0.35)*(rg+petals)*(1.0-u)*(1.0-u)*1.3;
      } else {
        float jag = (vnoise(vec2(an*5.0, seed*20.0))-0.5)*0.22;
        float brk = step(0.42, vnoise(vec2(an*9.0+seed*9.0, u*3.0)));
        float rg = gl(r+jag-u*0.9, 0.03)*brk+gl(r-jag-u*0.55, 0.02)*(1.0-brk);
        emis = CRIMSON*rg*(1.0-u)*1.6;
      }
      emis *= alpha;
    }
    gl_FragColor = vec4(emis*0.6*smoothstep(1.0, 0.8, max(abs(p.x), abs(p.y))), 0.0);
    return;
  }

  // punishment: the body is cut into drifting shards
  float gap = 1.0;
  if(fr > 0.002){
    // loss of coherence: the form is torn along a turbulent field and drops out in patches
    vec2 tq = p*2.6+seed*17.0+t*0.4;
    p += (vec2(vnoise(tq), vnoise(tq+7.7))-0.5)*fr*1.1;
    gap = mix(1.0, smoothstep(0.30, 0.62, vnoise(p*5.0+seed*31.0-t*0.6)), clamp(fr*1.4, 0.0, 1.0));
  }
  vec4 S;
  if(kind < 0.5) S = radiolarian(p, seed, e, fl, t);
  else if(kind < 1.5) S = medusa(p, seed, e, fl, t, phase, vD.x);
  else if(kind < 2.5) S = zooid(p, seed, e, fl, t);
  else if(kind < 3.5) S = ciliate(p, seed, e, fl, t);
  else S = flora(p, seed, e, fl, t, vD.x, vD.y);
  S.yzw *= gap; S.x *= mix(1.0, gap, 0.8);

  float hsel = hash11(seed*3.17+kind);
  vec3 base = hsel < 0.2 ? JADE : hsel < 0.4 ? TURQ : hsel < 0.6 ? FLESH : hsel < 0.8 ? LAV : CORAL;
  float h2 = hash11(seed*5.71);
  vec3 det = h2 < 0.33 ? IVORY : h2 < 0.66 ? TURQ : FLESH;
  float iph = 6.2832*(length(p)*1.6+seed*4.0+t*0.04);
  vec3 irid = mix(mix(TURQ, LAV, 0.5+0.5*sin(iph)), FLESH, 0.5+0.5*sin(iph*1.7+2.0));
  vec3 rimC = mix(base, irid, 0.38)+IVORY*0.15;
  float vit = 0.30+0.95*clamp(e, 0.0, 1.0);
  float fill = max(S.x, 0.0);
  emis = rimC*S.y*0.66+det*S.z*0.6+mix(CORAL, GOLD, 0.4+0.6*fl)*S.w*1.5+base*fill*0.10;
  // translucent membrane: brightens toward its edge, pearlescent mottling inside
  float edge = fill*exp(min(gD, 0.0)*15.0);
  float pearl = fill*(0.35+0.65*vnoise(p*8.0+seed*31.0+t*0.05));
  emis += mix(base, IVORY, 0.4)*edge*0.38+mix(irid, IVORY, 0.3)*pearl*0.07;
  // luminous volume: lit from inside, with a soft halo into the surrounding medium
  emis += mix(base, IVORY, 0.25)*fill*smoothstep(0.0, -0.28, gD)*0.22+base*exp(-max(gD, 0.0)*11.0)*(1.0-fill)*0.10*step(gD, 0.4);
  float lum = dot(emis, vec3(0.3, 0.5, 0.2));
  emis = mix(mix(BRUISE, vec3(0.6,0.62,0.7), 0.4)*lum*1.2, emis, clamp(e*1.6, 0.0, 1.0))*vit;
  emis += GOLD*(S.y*0.9+S.z*0.7+fill*0.12)*fl*0.28;
  emis = mix(emis, mix(CRIMSON, CORAL, 0.25)*(lum*1.6+fill*0.1), clamp(fr*1.1, 0.0, 1.0)*0.85);
  emis += CRIMSON*uMood.w*0.10*S.y;
  a = clamp(fill*0.20+S.w*0.4, 0.0, 1.0);
  body = mix(vec3(0.02,0.05,0.06), base*0.22, 0.6)*fill*(1.0+min(S.x,0.0));
  if(ghost > 0.001){
    // the predicted body: contour only, ivory while pending, gold once obeyed
    float scan = 0.5+0.5*sin(p.x*70.0-t*9.0);
    float flick = 0.75+0.25*sin(t*17.0+seed*50.0);
    vec3 gc = mix(IVORY, GOLD, clamp(fl, 0.0, 1.0));
    gc = mix(gc, CRIMSON, clamp(fr*1.5, 0.0, 1.0));
    emis = gc*(S.y*0.95+S.z*0.22+fill*(0.05+0.10*scan)+S.w*0.3)*flick*uMood.y;
    a = fill*0.06; body = vec3(0.0);
  }
  float dim = mix(1.0, 0.16, clamp(vD.z, 0.0, 1.0))*(ghost > 0.001 ? 1.0 : 0.55);
  gl_FragColor = vec4((body*0.5+emis)*alpha*dim, a*alpha*dim);
}
`,zm=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uPrev; uniform vec2 uTexel; uniform vec4 uDecay; uniform float uT;
void main(){
  // feedback advection: memory drifts along a slow flow field
  vec2 fq = vec2(vUv.x*uTexel.y/uTexel.x, vUv.y)*7.0;
  // divergence-free flow from a stream function, slowly evolving
  vec2 fv = vec2(cos(fq.y*1.7+sin(fq.x*0.9+uT*0.07)*1.5)*1.7-sin(fq.x*2.3+fq.y*1.1-uT*0.05), -cos(fq.x*1.3+sin(fq.y*1.1-uT*0.06)*1.5)*1.3+sin(fq.x*2.3+fq.y*1.1-uT*0.05)*2.3)*0.5;
  vec2 uv = vUv-fv*uTexel*0.55;
  vec4 c = texture2D(uPrev, uv);
  vec4 n = texture2D(uPrev, vUv+vec2(uTexel.x,0.0))+texture2D(uPrev, vUv-vec2(uTexel.x,0.0))+texture2D(uPrev, vUv+vec2(0.0,uTexel.y))+texture2D(uPrev, vUv-vec2(0.0,uTexel.y));
  gl_FragColor = mix(c, n*0.25, 0.10)*uDecay;
}
`,Bm=`
attribute vec4 iA; attribute vec4 iB; uniform vec4 uView; varying vec2 vP; varying vec4 vCol;
void main(){ vP = position.xy; vCol = iB; gl_Position = vec4((iA.xy+position.xy*iA.z-uView.xy)/uView.zw, 0.0, 1.0); }
`,Gm=`
precision highp float; varying vec2 vP; varying vec4 vCol;
void main(){ float r = length(vP); gl_FragColor = vCol*exp(-r*r*5.0)*step(r, 1.0); }
`,p0=`
precision highp float; varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uTexel;
void main(){
  vec3 c = vec3(0.0);
  for(int y=0;y<2;y++) for(int x=0;x<2;x++) c += texture2D(uTex, vUv+(vec2(float(x),float(y))-0.5)*2.0*uTexel).rgb;
  c *= 0.25;
  float l = max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c*smoothstep(0.55, 1.4, l), 1.0);
}
`,km=`
precision highp float; varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uDir;
void main(){
  vec3 c = texture2D(uTex, vUv).rgb*0.227;
  c += (texture2D(uTex, vUv+uDir*1.385).rgb+texture2D(uTex, vUv-uDir*1.385).rgb)*0.316;
  c += (texture2D(uTex, vUv+uDir*3.231).rgb+texture2D(uTex, vUv-uDir*3.231).rgb)*0.070;
  gl_FragColor = vec4(c, 1.0);
}
`,m0=`
precision highp float; varying vec2 vUv; uniform sampler2D uTex; uniform sampler2D uBloom; uniform sampler2D uBloom2; uniform float uTime; uniform vec2 uRes;
${Qi}
void main(){
  vec2 d = (vUv-0.5)*vec2(uRes.y/uRes.x, 1.0)*0.0022;
  vec3 c = vec3(texture2D(uTex, vUv+d).r, texture2D(uTex, vUv).g, texture2D(uTex, vUv-d).b);
  c += texture2D(uBloom, vUv).rgb*0.4+texture2D(uBloom2, vUv).rgb*0.3;
  c = 1.0-exp(-c*0.95);
  c = pow(c, vec3(1.0/2.2));
  c = mix(c, c*c*(3.0-2.0*c), 0.35);
  c += (hash21(vUv*uRes+fract(uTime)*91.7)-0.5)*0.018;
  gl_FragColor = vec4(c, 1.0);
}
`;function Hm(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new yt;let c=0;for(let u=0;u<i.length;++u){const d=i[u];let f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in d.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(d.attributes[h]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in d.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(d.morphAttributes[h])}if(e){let h;if(t)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,h,u),c+=h}}if(t){let u=0;const d=[];for(let f=0;f<i.length;++f){const h=i[f].index;for(let v=0;v<h.count;++v)d.push(h.getX(v)+u);u+=i[f].attributes.position.count}a.setIndex(d)}for(const u in r){const d=sl(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,d)}for(const u in o){const d=o[u][0].length;if(d===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let f=0;f<d;++f){const h=[];for(let y=0;y<o[u].length;++y)h.push(o[u][y][f]);const v=sl(h);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(v)}}return a}function sl(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),l=new zt(o,t,n);let a=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const d=a/t;for(let f=0,h=u.count;f<h;f++)for(let v=0;v<t;v++){const y=u.getComponent(f,v);l.setComponent(f+d,v,y)}}else o.set(u.array,a);a+=u.count*t}return s!==void 0&&(l.gpuType=s),l}function Vm(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let o=0;const l=Object.keys(i.attributes),a={},c={},u=[],d=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let M=0,x=l.length;M<x;M++){const E=l[M],C=i.attributes[E];a[E]=new C.constructor(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);const m=i.morphAttributes[E];m&&(c[E]||(c[E]=[]),m.forEach((w,A)=>{const I=new w.array.constructor(w.count*w.itemSize);c[E][A]=new w.constructor(I,w.itemSize,w.normalized)}))}const h=e*.5,v=Math.log10(1/e),y=Math.pow(10,v),g=h*y;for(let M=0;M<r;M++){const x=n?n.getX(M):M;let E="";for(let C=0,m=l.length;C<m;C++){const w=l[C],A=i.getAttribute(w),I=A.itemSize;for(let _=0;_<I;_++)E+=`${~~(A[d[_]](x)*y+g)},`}if(E in t)u.push(t[E]);else{for(let C=0,m=l.length;C<m;C++){const w=l[C],A=i.getAttribute(w),I=i.morphAttributes[w],_=A.itemSize,S=a[w],z=c[w];for(let U=0;U<_;U++){const F=d[U],O=f[U];if(S[O](o,A[F](x)),I)for(let D=0,V=I.length;D<V;D++)z[D][O](o,I[D][F](x))}}t[E]=o,u.push(o),o++}}const p=i.clone();for(const M in i.attributes){const x=a[M];if(p.setAttribute(M,new x.constructor(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),M in c)for(let E=0;E<c[M].length;E++){const C=c[M][E];p.morphAttributes[M][E]=new C.constructor(C.array.slice(0,o*C.itemSize),C.itemSize,C.normalized)}}return p.setIndex(u),p}const tt=(i,e,t)=>new Ie(i,e,t),Tn=tt(.86,.78,.62),Ys=tt(.8,.42,.38),Xa=tt(.85,.2,.14),Xi=tt(.06,.42,.24),mi=tt(.04,.42,.5),Zl=tt(.36,.28,.8),Wm=tt(1,.62,.16),$l=tt(.6,.02,.05),jl=tt(.1,.09,.11),qa=tt(.03,.12,.42),Ft=[Xa,mi,Zl,Ys,Xi,qa],rl={IVORY:Tn,FLESH:Ys,CORAL:Xa,JADE:Xi,TURQ:mi,LAV:Zl,GOLD:Wm,CRIMSON:$l,ASH:jl,BLUE:qa},Ve=(i,e)=>i.setRGB(e[0],e[1],e[2]),En=i=>new Ie(i[0],i[1],i[2]);function Xm(){for(const i in rl)Ve(rl[i],Pe.palette[i])}const Qt=(i,e,t)=>{const n=ct((t-i)/(e-i),0,1);return n*n*(3-2*n)},qm=`
precision highp float; varying vec2 vUv; uniform sampler2D uTrail; uniform vec4 uView; uniform vec4 uMood; uniform float uTime; uniform float uObserve; uniform vec2 uLattice;
${Qi}
void main(){
  vec4 tr = texture2D(uTrail, vUv);
  vec2 w = (vUv*2.0-1.0)*uView.zw;
  float f = fbm(w*0.9+uTime*0.03);
  float th = 1.0-exp(-tr.r*uMood.x*1.6);
  vec3 col = mix(mix(TURQ, LAV, f), IVORY, smoothstep(0.5, 1.0, th))*th*0.6*(0.6+0.4*vnoise(w*14.0));
  col += GOLD*(1.0-exp(-tr.g*1.6))*0.9*uMood.y;
  float g = 1.0-exp(-tr.a*0.9);
  float pat = pow(0.5+0.5*sin(w.x*9.0+f*9.0)*sin(w.y*9.0-f*7.0+uTime*0.2), 2.0);
  col += mix(JADE, GOLD, 0.55)*g*(0.04+0.32*pat);
  float b = 1.0-exp(-tr.b*1.3);
  float crack = pow(1.0-abs(2.0*vnoise(w*3.5+f*2.0)-1.0), 8.0);
  col += CRIMSON*b*(0.25+1.6*crack);
  if(uObserve > 0.5){
    // the system's reading of the same traces: a lattice cell lights once a body has crossed it
    vec2 cell = floor(w/0.42)+0.5; vec2 cuv = (cell*0.42/uView.zw)*0.5+0.5;
    float seen = smoothstep(uLattice.x, uLattice.y, texture2D(uTrail, cuv).r);
    vec2 f = abs(fract(w/0.42)-0.5);
    float box = smoothstep(0.40, 0.46, max(f.x, f.y))*smoothstep(0.5, 0.47, max(f.x, f.y));
    float dot_ = smoothstep(0.07, 0.03, length(f));
    col += mix(TURQ, IVORY, seen)*(box*seen*0.55+dot_*(0.10+0.5*seen));
  }
  vec2 ed = min(vUv, 1.0-vUv);
  gl_FragColor = vec4(col*smoothstep(0.0, 0.04, min(ed.x, ed.y)), 1.0);
}`,Ql=`
precision highp float; varying vec3 vDir; uniform float uTurb; uniform float uWarm; uniform float uZoned; uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHor;
void main(){
  vec3 d = normalize(vDir);
  float h = clamp(d.y, -0.2, 1.0);
  vec3 top = uTop, mid = uMid, hor = uHor;
  vec3 c = mix(hor, mid, smoothstep(0.0, 0.22, h)); c = mix(c, top, smoothstep(0.15, 0.75, h));
  c += vec3(0.5, 0.3, 0.1)*uWarm*exp(-h*6.0);
  float tb = clamp(uTurb+uZoned*smoothstep(0.1, 0.6, d.x), 0.0, 1.0);
  vec3 e = mix(vec3(0.5, 0.10, 0.03), vec3(0.015, 0.012, 0.02), smoothstep(0.0, 0.3, h));
  gl_FragColor = vec4(mix(c, e, tb*0.9), 1.0);
}`,ec="varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }",Ym=`
precision highp float; varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uTexel; uniform vec2 uRange;
void main(){
  vec3 c = vec3(0.0);
  for(int y=0;y<2;y++) for(int x=0;x<2;x++) c += texture2D(uTex, vUv+(vec2(float(x),float(y))-0.5)*2.0*uTexel).rgb;
  c *= 0.25;
  float l = max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c*smoothstep(uRange.x, uRange.y, l), 1.0);
}`,Km=`
precision highp float; varying vec2 vUv; uniform sampler2D uTex; uniform sampler2D uBloom; uniform sampler2D uBloom2; uniform float uTime; uniform vec2 uRes;
uniform vec4 uPost; uniform vec4 uPost2; // bloom, wide bloom, exposure, gamma | contrast, saturation, aberration, grain
${Qi}
void main(){
  vec2 d = (vUv-0.5)*vec2(uRes.y/uRes.x, 1.0)*uPost2.z;
  vec3 c = vec3(texture2D(uTex, vUv+d).r, texture2D(uTex, vUv).g, texture2D(uTex, vUv-d).b);
  c += texture2D(uBloom, vUv).rgb*uPost.x+texture2D(uBloom2, vUv).rgb*uPost.y;
  c = 1.0-exp(-c*uPost.z);
  c = pow(c, vec3(1.0/uPost.w));
  c = mix(c, c*c*(3.0-2.0*c), uPost2.x);
  if(uPost2.y != 1.0) c = max(mix(vec3(dot(c, vec3(0.299, 0.587, 0.114))), c, uPost2.y), 0.0);
  c += (hash21(vUv*uRes+fract(uTime)*91.7)-0.5)*uPost2.w;
  gl_FragColor = vec4(c, 1.0);
}`;class fi{constructor(e,t,n,s,r=!0){re(this,"mesh");re(this,"n",0);this.cap=n,this.mesh=new Hl(e,t,n),this.mesh.instanceMatrix.setUsage(wl),this.mesh.setColorAt(0,new Ie(1,1,1)),this.mesh.castShadow=r,this.mesh.receiveShadow=!1,this.mesh.frustumCulled=!1,s.add(this.mesh)}add(e,t){this.n>=this.cap||(this.mesh.setMatrixAt(this.n,e),this.mesh.setColorAt(this.n,t),this.n++)}flush(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.n=0}}const An=(i,e=1,t=28,n=32)=>new Xs(Array.from({length:t+1},(s,r)=>new _e(Math.max(5e-4,i(r/t)),r/t*e)),n),ba=i=>Math.sin(Math.PI*Math.pow(i,.75)),tc=(i,e=28)=>new Xs(i.map(t=>new _e(t[0],t[1])),e),bt=(i,e,t,n,s=1,r=s,o=s,l=0,a=0)=>{const c=new nt().compose(new N(e,t,n),new wi().setFromEuler(new jt(l,0,a)),new N(s,r,o)),u=i.index?i.toNonIndexed():i.clone();return u.applyMatrix4(c),u},Kt=i=>Hm(i.map(e=>e.index?e.toNonIndexed():e),!1);function al(i,e){if(e.elongation===1&&e.girth===1&&!e.taper&&!e.twist&&!e.bend&&!(e.lobes&&e.lobeDepth)&&!e.surfaceAmp&&!e.asymmetry)return i;let t=i.clone();t.deleteAttribute("normal"),t.deleteAttribute("uv"),t=Vm(t,1e-4);const n=t.getAttribute("position"),s=Math.max(1,Math.round(e.surfaceFreq/2));for(let r=0;r<n.count;r++){let o=n.getX(r),l=n.getY(r),a=n.getZ(r),c=Math.hypot(o,a),u=Math.atan2(a,o);c*=Math.max(.05,1-e.taper*l),e.lobes>0&&(c*=1+e.lobeDepth*Math.cos(Math.round(e.lobes)*u)),e.surfaceAmp&&(c*=1+e.surfaceAmp*Math.sin(e.surfaceFreq*l*Math.PI+1.7*Math.sin(u*2))*Math.cos(s*u+l*3)),u+=e.twist*l,o=c*Math.cos(u)+e.bend*l*l+e.asymmetry*.15*Math.sin(l*7+1),a=c*Math.sin(u)+e.asymmetry*.15*Math.cos(l*5),n.setXYZ(r,o*e.girth,l*e.elongation,a*e.girth)}return t.computeVertexNormals(),t}function Jm(i){const e=Math.round(i.appCount),t=[];if(e<=0)return t;const n=(r,o,l)=>{const a=[];let c=0,u=0;for(let d=0;d<=8;d++){a.push(new N(c*Math.cos(o),u,c*Math.sin(o)));const f=l-i.appCurl*2.6*(d/8);c+=Math.cos(f)*r/8,u+=Math.sin(f)*r/8}return{geo:new Wa(new Wl(a),16,Math.max(.004,i.appWidth*.5),6),tip:a[8]}},s=[];if(i.appendage==="petals"){const r=new Xn(1,14,8);r.scale(i.appLength*.5,.012+i.appWidth*.25,Math.max(.01,i.appWidth*2)),r.translate(i.appLength*.5,0,0),r.rotateZ(.9-i.appCurl*1.5),s.push(r)}else{const r=n(i.appLength,0,.7);if(s.push(r.geo),i.appendage==="branches")for(const o of[-.7,.7]){const l=n(i.appLength*.55,o,.5);l.geo.translate(r.tip.x,r.tip.y,r.tip.z),s.push(l.geo)}}for(let r=0;r<e;r++)for(const o of s){const l=o.clone();l.translate(.1,i.appHeight,0),l.rotateY(r*We/e),t.push(l)}return t}function Zm(){const i=new Xn(1,24,16),e=new qs(1,1,16),t=new ji(1,1,1,10),n=new Yi(1,.18,10,28),s=An(p=>.05+.2*Math.pow(Math.sin(Math.PI*Math.pow(p,.8)),1.4)+.07*Math.exp(-(((p-.93)/.05)**2))+.09*Math.exp(-(((p-.02)/.04)**2)),.88),r=An(p=>.16*ba(p)*(1-.75*p)+.012,1,20,20),o=An(p=>.42*Math.pow(ba(p),.7)*(.75+.25*Math.cos(p*9)),.84,24,24),l=Kt([bt(o,0,.84,0,.6),bt(r,0,1.3,0,.5,.4,.5),bt(e,.1,1.3,0,.03,.2,.03,0,-.5),bt(e,-.1,1.3,0,.03,.2,.03,0,.5)]),a=tc([[0,1],[.16,.97],[.32,.84],[.4,.62],[.36,.52],[.3,.56],[0,.62]]),c=[0,1,2].map(p=>bt(t,Math.cos(p*We/3)*.2,.28,Math.sin(p*We/3)*.2,.025,.56,.025)),u=Kt([a,...c]),d=Kt([bt(r,0,.98,0,.7,.42,.7),bt(n,0,.72,0,.44,.44,.44,Math.PI/2),bt(i,0,.36,0,.14)]),f=Kt([o]),h=Kt([bt(r,0,.8,0,1.1,.6,1.1),bt(i,0,1.42,0,.06)]),v=Kt([bt(i,0,.22,0,.62,.22,.3),bt(t,.05,.6,0,.02,.8,.02)]),y=Kt([bt(r,.05,.36,0,2.2,.7,.22),bt(i,.05,1.08,0,.08)]);return[{body:s,accent:l},{body:u,accent:d},{body:f,accent:h},{body:v,accent:y}].map((p,M)=>{const x=Pe.look.forms[M],E=Jm(x);let C=p.body,m=p.accent;(x.accentScale!==1||x.accentLift)&&(m=bt(m,0,x.accentLift,0,x.accentScale)),E.length&&(x.appOn==="body"?C=Kt([C,...E]):m=Kt([m,...E])),C=al(C,x),m=al(m,x);for(const w of[C,m])w.deleteAttribute("uv");return{body:C,accent:m}})}function $m(i,e,t,n,s,r,o,l,a){const c=Pe.states,u=jm;l.copy(n<.5?Tn:Ys).lerp(Tn,Pe.look.paleMix).lerp(Ve(u,c.starve.color),1-ct(i*c.starve.gain,0,1)).lerp(Ve(u,c.reward.color),e*c.reward.bodyTint).lerp(Ve(u,c.punish.color),t*c.punish.bodyTint),a.copy(s?Xa:Ft[Math.floor(n*89)%Ft.length]).lerp(Ve(u,c.reward.color),e*c.reward.accentTint).lerp(Ve(u,c.punish.accentColor),t*c.punish.accentTint);const d=1+c.reward.glow*e+c.punish.glow*t;return d!==1&&(l.multiplyScalar(d),a.multiplyScalar(d)),{accentScale:r+o*c.reward.grow*e-c.punish.shrink*t,squash:1-c.punish.squash*t,swell:1+c.punish.swell*t}}const jm=new Ie,Qm=["roughness","metalness","clearcoat","clearcoatRoughness","iridescence","iridescenceIOR","sheen","emissiveIntensity","envMapIntensity"];function Ir(i,e){for(const t of Qm)t in e&&(i[t]=e[t]);if(e.sheenColor&&Ve(i.sheenColor,e.sheenColor),e.emissive&&Ve(i.emissive,e.emissive),e.wireframe!==void 0&&i.wireframe!==e.wireframe&&(i.wireframe=e.wireframe,i.needsUpdate=!0),e.opacity!==void 0){const t=e.opacity<1;i.transparent!==t&&(i.transparent=t,i.depthWrite=!t,i.needsUpdate=!0),i.opacity=e.opacity}}const e0=()=>new Vi({color:tt(1,1,1),roughness:.32,metalness:0,clearcoat:.8,clearcoatRoughness:.25,iridescence:.55,iridescenceIOR:1.6,sheen:.6,sheenColor:tt(1,.7,.7)}),ol=()=>new Vi({color:tt(1,1,1),roughness:.18,metalness:.05,clearcoat:1,clearcoatRoughness:.08,iridescence:.35}),g0={vert:ec,frag:Ql};class _0{constructor(e,t,n=1){re(this,"renderer");re(this,"world");re(this,"id");re(this,"w");re(this,"h");re(this,"scene",new Es);re(this,"camera");re(this,"persp");re(this,"orthoCam",new za);re(this,"fsCam",new Oa);re(this,"fsScene",new Es);re(this,"fsMesh");re(this,"depScene",new Es);re(this,"depGeo");re(this,"dA",new Float32Array(4e3*4));re(this,"dB",new Float32Array(4e3*4));re(this,"nd",0);re(this,"mats",{});re(this,"rtScene");re(this,"rtOut");re(this,"rtGlow");re(this,"trail");re(this,"bl",[]);re(this,"view");re(this,"bodies",[]);re(this,"accents",[]);re(this,"doubles",[]);re(this,"beads");re(this,"bubbles");re(this,"sprouts");re(this,"orbs",[]);re(this,"grown",[]);re(this,"biomass",0);re(this,"denied",0);re(this,"blocked",[]);re(this,"agentCool",new Map);re(this,"rng",Wi(99));re(this,"pools",[]);re(this,"U");re(this,"d",new pt);re(this,"col",new Ie);re(this,"frame",0);re(this,"urlPace",1);re(this,"land",new Gi);re(this,"skyMat");re(this,"envScene",new Es);re(this,"pm");re(this,"envTex",null);re(this,"fog");re(this,"hemi");re(this,"sun");re(this,"ground",null);re(this,"water",null);re(this,"ntex");re(this,"pearl",[]);re(this,"gloss",[]);re(this,"glass",[]);re(this,"keys",{env:"",land:"",agents:""});re(this,"dirty",{land:0,agents:0});re(this,"smooth",new Map);re(this,"selected",null);re(this,"isolate",0);this.surface=t,this.id=t.id,this.w=Math.round(t.width*n),this.h=Math.round(t.height*n);const s=this.world=new Om(t.world),r=s.cfg.width,o=s.cfg.height,l=s.cfg.zoned;this.U=o/10,this.urlPace=Number(new URLSearchParams(location.search).get("pace")||1);const a=this.renderer=new om({canvas:e,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});a.setPixelRatio(1),a.setSize(this.w,this.h,!1),a.outputColorSpace=pn,a.autoClear=!1,a.shadowMap.enabled=!0,a.shadowMap.type=hl;const{w:c,h:u}=this,d=(F,O,D=Yn,V={})=>new Un(Math.max(2,Math.round(F)),Math.max(2,Math.round(O)),{type:D,minFilter:Lt,magFilter:Lt,depthBuffer:!1,...V});this.rtScene=d(c,u,Yn,{depthBuffer:!0,samples:l?0:4}),this.rtOut=d(c,u,sn);const f=l?2048:1024,h=Math.round(f*o/r);this.trail=[d(f,h),d(f,h)],this.rtGlow=d(f,h),this.bl=[d(c/4,u/4),d(c/4,u/4),d(c/12,u/12),d(c/12,u/12)],this.view=new st(0,0,r/2,o/2);const v=(F,O)=>new $t({vertexShader:Fm,fragmentShader:F,uniforms:O,depthTest:!1,depthWrite:!1});this.mats.decay=v(zm,{uPrev:{value:null},uTexel:{value:new _e(1/f,1/h)},uDecay:{value:new st},uT:{value:0}}),this.mats.colorize=v(qm,{uTrail:{value:null},uView:{value:this.view},uMood:{value:new st},uTime:{value:0},uObserve:{value:0},uLattice:{value:new _e(.03,.25)}}),this.mats.bright=v(Ym,{uTex:{value:null},uTexel:{value:new _e(1/c,1/u)},uRange:{value:new _e(.55,1.4)}}),this.mats.blur=v(km,{uTex:{value:null},uDir:{value:new _e}}),this.mats.comp=v(Km,{uTex:{value:null},uBloom:{value:null},uBloom2:{value:null},uTime:{value:0},uRes:{value:new _e(c,u)},uPost:{value:new st},uPost2:{value:new st}}),this.fsMesh=new xt(new Pn(2,2),this.mats.decay),this.fsMesh.frustumCulled=!1,this.fsScene.add(this.fsMesh);const y=new Pn(2,2),g=this.depGeo=new Rm;g.index=y.index,g.setAttribute("position",y.getAttribute("position")),g.setAttribute("uv",y.getAttribute("uv"));for(const[F,O]of[["iA",this.dA],["iB",this.dB]]){const D=new ya(O,4);D.setUsage(wl),g.setAttribute(F,D)}const p=new xt(g,new $t({vertexShader:Bm,fragmentShader:Gm,uniforms:{uView:{value:this.view}},depthTest:!1,depthWrite:!1,transparent:!0,blending:ul,blendSrc:zi,blendDst:zi,blendSrcAlpha:zi,blendDstAlpha:zi}));p.frustumCulled=!1,this.depScene.add(p);const M=this.scene;this.skyMat=new $t({vertexShader:ec,fragmentShader:Ql,side:Tt,depthWrite:!1,fog:!1,uniforms:{uTurb:{value:0},uWarm:{value:0},uZoned:{value:l?1:0},uTop:{value:new Ie},uMid:{value:new Ie},uHor:{value:new Ie}}});const x=new xt(new Xn(150,32,16),this.skyMat);M.add(x),this.envScene.add(new xt(x.geometry,this.skyMat)),this.pm=new xa(a),M.fog=this.fog=new Ga(0,1,2),this.hemi=new bm,M.add(this.hemi);const E=this.sun=new Am;E.target.position.set(0,0,-1),M.add(E,E.target),E.castShadow=!0,E.shadow.mapSize.set(4096,l?2048:4096),E.shadow.bias=-4e-4,E.shadow.normalBias=.03;const C=E.shadow.camera;C.left=-r/2-6,C.right=r/2+6,C.top=14,C.bottom=-12,C.near=1,C.far=60,C.updateProjectionMatrix(),this.camera=this.persp=new Ht(38,c/u,.5,400),M.add(this.land);const m=512,w=new Uint8Array(m*m*4),A=Wi(3),I=new Float32Array(m*m);for(let F=0;F<m*m;F++)I[F]=A();for(let F=0;F<m;F++)for(let O=0;O<m;O++){let D=0,V=.5;for(let se=1;se<=16;se*=2){const ne=m/(se*8),ve=O/ne,xe=F/ne,q=Math.floor(ve),Z=Math.floor(xe),j=ve-q,le=xe-Z,Re=se*8,ce=(ie,P)=>I[(P%Re*37+ie%Re*11+se*101)%(m*m)],fe=j*j*(3-2*j),ee=le*le*(3-2*le);D+=V*Je(Je(ce(q,Z),ce(q+1,Z),fe),Je(ce(q,Z+1),ce(q+1,Z+1),fe),ee),V*=.5}const L=Math.round(ct(.35+D*.9,0,1)*255),te=(F*m+O)*4;w[te]=w[te+1]=w[te+2]=L,w[te+3]=255}const _=this.ntex=new kl(w,m,m);_.wrapS=_.wrapT=Ns,_.repeat.set(r/5,o/5),_.magFilter=Lt,_.minFilter=Cn,_.generateMipmaps=!0,_.anisotropy=8,_.needsUpdate=!0,this.rtGlow.texture.wrapS=this.rtGlow.texture.wrapT=Rn;const S=()=>new Vi({color:tt(1,1,1),roughness:.05,metalness:0,transparent:!0,opacity:.42,clearcoat:1,iridescence:1,iridescenceIOR:1.3,envMapIntensity:2.2,depthWrite:!1,emissive:tt(1,.8,.5),emissiveIntensity:.25}),z=s.cfg.agents*8+64,U=new yt;for(let F=0;F<4;F++)this.pearl.push(e0()),this.gloss.push(ol()),this.glass.push(S()),this.bodies.push(new fi(U,this.pearl[F],z,M)),this.accents.push(new fi(U,this.gloss[F],z,M)),this.doubles.push(new fi(U,this.glass[F],256,M,!1));this.beads=new fi(new Va(1,1),new Na({color:tt(1,1,1),fog:!1}),48e3,M,!1),this.glass.push(S()),this.bubbles=new fi(new Xn(1,32,20),this.glass[4],64,M,!1),this.gloss.push(ol()),this.sprouts=new fi(Kt([tc([[0,0],[.05,.02],[.03,.5],[.22,.7],[.26,.86],[.12,1],[0,1.02]],12)]),this.gloss[4],6e3,M),this.applyLive(!0)}get V(){return Pe.views[this.id]}applyLive(e=!1){var w;const t=Pe.light,n=Pe.env,s=this.V,r=s.mood[3],o=s.mood[2],l=this.world.cfg.zoned,a=this.world.cfg.width,{w:c,h:u}=this;Xm(),Object.assign(this.world.cfg,Pe.worlds[this.id],{width:a,height:this.world.cfg.height,agents:this.world.cfg.agents,zoned:l});const d=this.skyMat.uniforms;d.uTurb.value=r,d.uWarm.value=o,Ve(d.uTop.value,t.skyTop),Ve(d.uMid.value,t.skyMid),Ve(d.uHor.value,t.skyHorizon);const f=JSON.stringify([r,o,t.skyTop,t.skyMid,t.skyHorizon]);f!==this.keys.env&&(this.keys.env=f,(w=this.envTex)==null||w.dispose(),this.envTex=this.pm.fromScene(this.envScene,.02),this.scene.environment=this.envTex.texture),this.scene.environmentIntensity=t.envIntensity,Ve(this.fog.color,t.fog).lerp(En(t.fogDark),r*.9),this.fog.near=(l?30:20)*t.fogNear,this.fog.far=(l?85:60)*t.fogFar,Ve(this.hemi.color,t.hemiSky).lerp(En(t.hemiSkyDark),r),Ve(this.hemi.groundColor,t.hemiGround),this.hemi.intensity=t.hemiIntensity,Ve(this.sun.color,t.sun).lerp(En(t.sunDark),r*.8),this.sun.intensity=Math.max(0,t.sunIntensity-1.4*r),this.sun.position.set(-a*.3+t.sunOffset[0],t.sunOffset[1],t.sunOffset[2]),this.sun.castShadow=t.shadows;const h=Pe.cameras[this.id];if(h.ortho){const A=this.orthoCam,I=c/u;A.left=-h.orthoSize*I/2,A.right=h.orthoSize*I/2,A.top=h.orthoSize/2,A.bottom=-h.orthoSize/2,A.near=h.near,A.far=h.far,A.updateProjectionMatrix(),this.camera=A}else{const A=this.persp;A.fov=h.fov,A.aspect=c/u,A.near=h.near,A.far=h.far,A.updateProjectionMatrix(),this.camera=A}const v=h.motion;let y=0,g=0,p=0;if(v.mode!=="static"&&v.distance>0){const A=this.world.time*v.speed/v.distance,I=v.distance;let _=h.target[0]-h.pos[0],S=h.target[2]-h.pos[2];const z=Math.hypot(_,S);z>1e-6?(_/=z,S/=z):(_=0,S=-1);const U=-S,F=_;let O=0,D=0;v.mode==="lateral"?O=I*Math.sin(A):v.mode==="forward"?D=I*Math.sin(A):(O=I*(.62*Math.sin(A)+.38*Math.sin(A*.371)),D=I*.5*Math.sin(A*.613));const V=v.direction*Math.PI/180,L=Math.cos(V),te=Math.sin(V),se=O*L-D*te,ne=O*te+D*L;y=U*se+_*ne,p=F*se+S*ne,g=v.heightDrift*Math.sin(A*.447)}const M=v.targetFollow;this.camera.up.set(h.up[0],h.up[1],h.up[2]),this.camera.position.set(h.pos[0]+y,h.pos[1]+g,h.pos[2]+p),this.camera.lookAt(h.target[0]+y*M,h.target[1]+g*M,h.target[2]+p*M);for(let A=0;A<this.pearl.length;A++)Ir(this.pearl[A],Pe.look.body);for(let A=0;A<this.gloss.length;A++)Ir(this.gloss[A],A<4?Pe.look.accent:{...Pe.look.accent,opacity:1});for(const A of this.glass)Ir(A,Pe.prediction.glass),A.opacity=s.doubleOpacity,A.emissiveIntensity=s.doubleEmission;this.glass[4].opacity=.42,this.glass[4].emissiveIntensity=.25,this.ground&&(this.ground.roughness=n.groundRoughness,this.ground.bumpScale=n.groundBump,this.ground.emissiveIntensity=n.groundGlow),this.water&&(Ve(this.water.color,n.water).lerp(tt(.05,0,0),r),this.water.roughness=n.waterRoughness,this.water.metalness=n.waterMetalness),this.mats.colorize.uniforms.uMood.value.set(s.mood[0],s.mood[1],s.mood[2],s.mood[3]),this.mats.colorize.uniforms.uObserve.value=s.lattice?1:0,this.mats.colorize.uniforms.uLattice.value.set(s.latticeLow,Math.max(s.latticeLow+1e-4,s.latticeHigh));const x=Pe.post;this.mats.bright.uniforms.uRange.value.set(x.bloomLow,x.bloomHigh),this.mats.comp.uniforms.uPost.value.set(x.bloom,x.bloomWide,x.exposure,x.gamma),this.mats.comp.uniforms.uPost2.value.set(x.contrast,x.saturation,x.aberration,x.grain);const E=performance.now(),C=JSON.stringify([n,Pe.palette,r,o]),m=JSON.stringify(Pe.look.forms);C!==this.keys.land&&(this.keys.land=C,this.dirty.land=E),m!==this.keys.agents&&(this.keys.agents=m,this.dirty.agents=E),this.dirty.land&&(e||E-this.dirty.land>250)&&(this.dirty.land=0,this.rebuildLandscape()),this.dirty.agents&&(e||E-this.dirty.agents>150)&&(this.dirty.agents=0,this.rebuildAgents())}rebuildAgents(){Zm().forEach((e,t)=>{for(const[n,s]of[[this.bodies[t],e.body],[this.accents[t],e.accent],[this.doubles[t],Kt([e.body,e.accent])]])n.mesh.geometry.dispose(),n.mesh.geometry=s})}rebuildLandscape(){const e=this.world,t=e.cfg.width,n=e.cfg.height,s=e.cfg.zoned,r=Pe.env,o=this.V.mood[3],l=this.V.mood[2],a=this.land;a.traverse(I=>{const _=I;_.geometry&&_.geometry.dispose();const S=_.material;S&&S.dispose&&S.dispose()}),a.clear(),this.orbs=[],this.pools=[];for(const I of e.flora)I.variant===4&&this.pools.push({x:I.x,z:-I.y,rx:I.size*.8,rz:I.size*.5});const c=t+60,u=70,d=-18,f=new Pn(c,u,Math.round(c*3),u*3);f.rotateX(-Math.PI/2),f.translate(0,0,d);const h=f.getAttribute("position"),v=f.getAttribute("uv"),y=new Float32Array(h.count*3),g=En(r.meadowA),p=En(r.meadowB),M=En(r.sand),x=En(r.distance),E=En(r.ember),C=new Ie;for(let I=0;I<h.count;I++){const _=h.getX(I),S=h.getZ(I),z=this.height(_,S);h.setY(I,z),v.setXY(I,(_+t/2)/t,(-S+n/2)/n);const U=.5+.5*Math.sin(_*.7+Math.sin(S*.9)*1.7)*Math.cos(S*.6+Math.sin(_*.5)*1.3);C.copy(g).lerp(p,U*(.6+.4*l)).lerp(M,Qt(.1,0,z)).lerp(x,Qt(-12,-30,S)),C.lerp(E,ct(o*.85+(s?Qt(.25,.9,_/(t/2))*.85:0),0,1)),y[I*3]=C.r,y[I*3+1]=C.g,y[I*3+2]=C.b}f.setAttribute("color",new zt(y,3)),f.computeVertexNormals();const m=this.ntex;this.ground=new Sa({vertexColors:!0,roughness:.92,metalness:0,map:m,bumpMap:m,bumpScale:1.5,emissive:tt(1,1,1),emissiveMap:this.rtGlow.texture,emissiveIntensity:1});const w=new xt(f,this.ground);w.receiveShadow=!0,a.add(w),this.water=new Vi({color:tt(.01,.1,.16).lerp(tt(.05,0,0),o),roughness:.06,metalness:.2,clearcoat:1,envMapIntensity:1.6});const A=new xt(new Pn(c,u).rotateX(-Math.PI/2).translate(0,-.02,d),this.water);A.receiveShadow=!0,a.add(A),this.buildLandmarks(o),m.needsUpdate=!0}pick(e,t){const n=new Cm;n.setFromCamera(new _e(e,t),this.camera);const s=new N;if(!n.ray.intersectPlane(new bn(new N(0,1,0),-.4),s))return null;let r=null,o=1e9;for(const l of this.world.agents){if(!l.alive)continue;const a=Math.hypot(l.x-s.x,-l.y-s.z)-l.baseSize*.5;a<o&&(o=a,r=l)}return r&&o<1.5?r:null}clearTraces(){this.grown=[],this.blocked=[],this.agentCool.clear(),this.biomass=0;for(const e of[...this.trail,this.rtGlow])this.renderer.setRenderTarget(e),this.renderer.clear();this.renderer.setRenderTarget(null)}dispose(){var e;for(const t of[this.rtScene,this.rtOut,this.rtGlow,...this.trail,...this.bl])t.dispose();(e=this.envTex)==null||e.dispose(),this.pm.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}height(e,t){const n=Pe.env;let s=.32+n.relief*(.16*Math.sin(e*.55+1.3)*Math.cos(t*.45)+.09*Math.sin(e*1.3+t*.9));s+=2.6*n.hills*Qt(-15,-30,t)*(.6+.4*Math.sin(e*.23+2)),s-=.55*n.river*Math.exp(-(((t+9.5)/1.6)**2))*(.75+.25*Math.sin(e*.4));for(const r of this.pools){const o=Math.hypot((e-r.x)/r.rx,(t-r.z)/r.rz);s=Je(s,-.22*n.poolDepth,Qt(1.35,.75,o))}return s}buildLandmarks(e){const t=this.land,n=this.world,s=n.cfg.width,r=n.cfg.zoned,o=Wi(n.cfg.seed*7+5),l=Pe.env,a=l.landmark,c=(O,D={})=>new Vi({color:O,roughness:a.roughness,clearcoat:a.clearcoat,clearcoatRoughness:a.clearcoatRoughness,iridescence:a.iridescence,sheen:a.sheen,sheenColor:tt(1,.8,.8),...D}),u=new Xn(1,40,24),d=new qs(1,1,20),f=new ji(1,1,1,20),h=new Yi(1,.09,12,40,Math.PI),v=new Yi(1,.05,10,48),y=An(O=>(.05+.26*Math.pow(Math.abs(Math.sin(O*Math.PI*3.2+.5)),1.6))*(1-.86*O)+.004,2.4,80,40),g=An(O=>.5*Math.pow(ba(O),.8)*(1-.35*O)+.01,1.1,32,40),p=An(O=>.5*Math.pow(Math.sin(Math.PI*Math.pow(O,.6)),.8)*(r?1+.05*Math.sin(O*40):1),1,40,40),M=(O,D,V,L,te,se,ne=se,ve=se,xe=0,q=0,Z=0)=>{const j=new xt(O,D);return j.position.set(V,L,te),j.scale.set(se,ne,ve),j.rotation.set(xe,q,Z),j.castShadow=!D.transparent,j.receiveShadow=!0,t.add(j),j},x=c(tt(1,1,1),{transparent:!0,opacity:a.glassOpacity,roughness:.04,iridescence:1,iridescenceIOR:1.3,envMapIntensity:2.5,depthWrite:!1}),E=(O,D,V,L,te,se)=>{L*=l.landmarkScale;const ne=ct(e+(r?Qt(.25,.9,D/(s/2)):0),0,1)>.5,ve=Math.max(this.height(D,V),-.05),xe=c(ne?tt(.55,.5,.44):te<.5?Ys:tt(.82,.3,.36)),q=c(ne?tt(.03,.03,.05):te<.7?qa:mi,{roughness:.2}),Z=c(Tn),j=c(ne?$l:Ft[Math.floor(te*97)%Ft.length]),le=new Sa({color:tt(.2,.15,.1),emissive:ne?tt(1,.12,.03):tt(1,.62,.25),emissiveIntensity:.7,roughness:.3});se&&this.orbs.push({mat:le,f:se});const Re=te*We;if(O===5){M(p,j,D,ve-.1*L,V,L,L*.9,L,.15,Re,.1);for(let ce=0;ce<6;ce++){const fe=ce*We/6;M(d,c(Xi),D+Math.cos(fe)*.14*L,ve+.86*L,V+Math.sin(fe)*.14*L,.07*L,.4*L,.025*L,Math.sin(fe)*.9,0,-Math.cos(fe)*.9)}M(u,x,D+.3*L,ve+.95*L,V+.2*L,.3*L);return}if(O===0){M(u,q,D,ve+.36*L,V,.5*L,.42*L,.5*L),M(v,Z,D,ve+.4*L,V,.62*L,.62*L,.62*L,Math.PI/2),M(y,xe,D,ve+.66*L,V,L,L*(.9+.5*te),L),M(f,Z,D,ve+1.28*L,V,.5*L,.025*L,.5*L);for(let ce=0;ce<3;ce++){const fe=Re+ce*We/3,ee=Math.cos(fe),ie=Math.sin(fe);M(h,xe,D+ee*.42*L,ve+1.3*L,V+ie*.42*L,.34*L,.34*L,.34*L,0,-fe,0),M(u,le,D+ee*.76*L,ve+1.26*L,V+ie*.76*L,.085*L)}M(u,le,D,ve+(.66+2.4*(.9+.5*te))*L,V,.07*L)}else if(O===1){const ce=ve+(1.6+1.4*te)*L;M(g,j,D,ce,V,.9*L,.9*L,.9*L,Math.PI),M(u,x,D,ce+.25*L,V,.62*L),M(u,le,D,ce+.25*L,V,.16*L);for(let fe=0;fe<5;fe++){const ee=fe*We/5+Re;M(d,Z,D+Math.cos(ee)*.2*L,ce-(1.3+.5*o())*L,V+Math.sin(ee)*.2*L,.03*L,1.2*L,.03*L,Math.PI)}}else if(O===2){const ce=L>1?6:4;for(let ee=0;ee<ce;ee++){const ie=Re+ee*We/ce;M(h,ee%2?xe:Z,D+Math.cos(ie)*.72*L,ve,V+Math.sin(ie)*.72*L,.36*L,.62*L,.36*L,0,-ie+Math.PI/2,0)}M(g,q,D,ve,V,.36*L,.5*L,.36*L),M(f,Z,D,ve+.56*L,V,.34*L,.02*L,.34*L);const fe=ve+(1.25+.1*te)*L;M(u,x,D,fe,V,.56*L),M(u,j,D,fe-.08*L,V,.33*L,.3*L,.33*L),M(u,le,D,fe+.3*L,V,.09*L);for(let ee=0;ee<5;ee++){const ie=ee*We/5;M(d,c(Xi),D+Math.cos(ie)*.12*L,fe+.3*L,V+Math.sin(ie)*.12*L,.05*L,.34*L,.02*L,Math.sin(ie)*.7,0,-Math.cos(ie)*.7)}}else{const ce=(fe,ee,ie,P,He,Me,Ue,Ae,qe)=>{const Le=fe+P*Ue,R=ee+He*Ue,b=ie+Me*Ue;if(M(f,Z,(fe+Le)/2,(ee+R)/2,(ie+b)/2,Ae,Ue,Ae).quaternion.setFromUnitVectors(new N(0,1,0),new N(P,He,Me)),qe===0){M(g,j,Le,R-.1*L,b,.26*L*(.7+.6*o())),o()<.4&&M(u,le,Le,R+.28*L,b,.05*L);return}for(let J=0;J<3;J++){const Q=o()*We,K=.55+.3*o(),we=new N(P+Math.cos(Q)*K,He+.25,Me+Math.sin(Q)*K).normalize();ce(Le,R,b,we.x,we.y,we.z,Ue*.68,Ae*.62,qe-1)}};ce(D,ve-.05,V,0,1,0,1.1*L,.05*L,2)}};for(const O of n.flora)O.variant!==4&&E(O.variant>3?3:O.variant,O.x,-O.y,O.size*(O.variant===0?.62:O.variant===3?.6:.8),O.seed,O);const C=Math.round((r?9:2)*l.giantFruit);for(let O=0;O<C;O++){const D=n.sites[O%n.sites.length],V=o()*We,L=D.r*(.7+.5*o());E(5,ct(D.x+Math.cos(V)*L,-s/2,s/2),ct(-D.y+Math.sin(V)*L*.6,-4.2,4.2)*this.U,(.7+.9*o())*this.U,o(),null)}const m=An(O=>.035*(1-O)+.05*Math.exp(-(((O-.86)/.07)**2)),1,14,8),w=An(O=>O<.7?.05:.05+.4*Math.sin((O-.7)/.3*Math.PI),1,20,14),A=(O,D)=>{const V=new Hl(O,c(tt(1,1,1),{roughness:.4}),D);return V.castShadow=!0,V.receiveShadow=!0,V.frustumCulled=!1,t.add(V),V},I=Math.max(1,Math.round((r?2600:260)*l.undergrowth)),_=[A(m,I),A(w,I),A(g,I)],S=new pt,z=new Ie,U=[0,0,0];for(let O=0;O<I*3;O++){const D=n.sites[Math.floor(o()*n.sites.length)],V=o()<.35,L=V?(o()-.5)*(s+16):D.x+(o()+o()+o()-1.5)*D.r*1.3,te=V?6-o()*16:-D.y+(o()+o()+o()-1.5)*5*this.U,se=this.height(L,te);if(se<.02)continue;const ne=O%3,ve=(ne===0?.25+.5*o():ne===1?.12+.3*o()*o():.08+.16*o())*this.U,xe=ct(e+(r?Qt(.25,.9,L/(s/2)):0),0,1);S.position.set(L,se-.01,te),S.rotation.set((o()-.5)*.3,o()*We,(o()-.5)*.3),S.scale.set(ve,ve*(.7+.8*o()),ve),S.updateMatrix(),z.copy(ne===0?Xi:Ft[Math.floor(o()*5)]).lerp(Tn,o()*.5).lerp(jl,xe*.8),U[ne]<I&&(_[ne].setMatrixAt(U[ne],S.matrix),_[ne].setColorAt(U[ne],z),U[ne]++)}_.forEach((O,D)=>{O.count=U[D]});const F=Math.round((r?15:5)*l.farBank);for(let O=0;O<F;O++){const D=((O+.5+(o()-.5)*.6)/F-.5)*(s+14),V=-11.5-o()*7;E(O%4===1?1:O%4===2?3:O%4===3?5:0,D,V,(1.6+1.8*o())*this.U*(O%3===2?1.4:1),o(),null)}}pass(e,t){this.fsMesh.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.fsScene,this.fsCam)}dep(e,t,n,s,r,o,l){if(this.nd>=4e3)return;const a=this.nd++*4;this.dA[a]=e,this.dA[a+1]=t,this.dA[a+2]=n,this.dA[a+3]=0,this.dB[a]=s,this.dB[a+1]=r,this.dB[a+2]=o,this.dB[a+3]=l}place(e,t,n,s,r,o,l,a,c,u=0){const d=this.d;d.position.set(t,Math.max(this.height(t,-n),-.12)+s,-n),d.rotation.set(0,r,u),d.scale.set(o,l,a),d.updateMatrix(),e.add(d.matrix,c)}bead(e,t,n,s,r,o){const l=this.d;l.position.set(e,t,-n),l.rotation.set(0,0,0),l.scale.setScalar(s),l.updateMatrix(),this.beads.add(l.matrix,this.col.copy(r).multiplyScalar(o))}build(e){const t=this.world,n=this.U,s=t.time,r=new Ie,o=new Ie,l=new Ie,a=Pe.mech,c=this.selected,u=this.isolate>0&&c!==null,d=t.cfg.zoned?3:1,f=this.V,h=Pe.growth,v=Pe.prediction,y=Pe.markers,g=Pe.look.motion,p=Pe.states,M=Pe.look;this.nd=0;for(const m of this.orbs)m.mat.emissiveIntensity=(.35+1.1*m.f.glow)*Pe.env.landmark.orbGlow;const x=f.hideStates;for(const m of t.rings)if(!(!f.growth||m.age>e*1.5))if(m.type===0){const w=Math.round((m.strength>.9?h.perStrong:h.perWeak)*f.growthCount),A=h.capacity>0||h.localBudget>0||h.spacing>0,I=h.capRadius*n,_=h.spacing*n,S=(O,D)=>{let V=(h.sizeMin+h.sizeRange*O*O)*(1+h.levelGrowth*D);return h.maxSize>0&&(V=Math.min(V,h.maxSize)),V*V},z=h.cooldownAgent>0&&m.src!==void 0&&s<(this.agentCool.get(m.src)??-1e9);let U=0,F=0;for(let O=0;O<w;O++){const D=this.rng()*We,V=m.size*(.25+.6*this.rng()),L=m.x+Math.cos(D)*V,te=m.y+Math.sin(D)*V;if(z||h.efficiency<1&&this.rng()>=h.efficiency){F++;continue}let se=!1,ne=!1;for(const j of this.blocked)s<j.until&&Math.hypot(j.x-L,j.y-te)<j.r&&(j.all?se=!0:ne=!0);if(se){F++;continue}let ve=!1,xe=null;if(A){let j=0,le=0,Re=1e9,ce=1e9;for(const fe of this.grown){if(fe.eph||s>=fe.die)continue;const ee=Math.hypot(fe.x-L,fe.y-te);ee<ce&&(ce=ee),ee<I&&(j++,le+=fe.relic?S(fe.seed,0)*h.relicSize*h.relicSize:S(fe.seed,fe.lvl),ee<Re&&(fe.relic||fe.lvl<h.levelMax)&&(Re=ee,xe=fe))}h.capacity>0&&this.rng()>=1-j/h.capacity&&(ve=!0),!ve&&h.localBudget>0&&this.rng()<le/h.localBudget&&(ve=!0),!ve&&_>0&&ce<_&&(ve=!0)}if(ve){if(!xe||!h.transform){(h.capacity<=0||!h.transform||h.bloom>0)&&F++;continue}if(xe.relic){if(h.budget>0&&this.biomass+S(xe.seed,0)>h.budget){F++;continue}xe.relic=!1,xe.lvl=0,xe.lvT=s,xe.die=s+h.lifeMin,this.biomass+=S(xe.seed,0)}else{const j=S(xe.seed,xe.lvl+1)-S(xe.seed,xe.lvl);if(h.maxSize>0&&j<=1e-9||h.budget>0&&this.biomass+j>h.budget){F++;continue}xe.lvl++,xe.lvT=s,xe.die=Math.max(xe.die,s+h.levelLife),h.lifeMax>0&&(xe.die=Math.min(xe.die,Math.max(xe.born+h.lifeMax,s+1))),this.biomass+=j}U++,h.cooldownPlace>0&&this.blocked.push({x:xe.x,y:xe.y,until:s+h.cooldownPlace,r:Math.max(_,.3*n),all:!0});continue}if(ne){F++;continue}const q=s+h.lifeMin+h.lifeRange*this.rng(),Z=this.rng();if(h.budget>0&&this.biomass+S(Z,0)>h.budget){F++;continue}this.grown.push({x:L,y:te,born:s,die:q,seed:Z,lvl:0,lv:0}),this.biomass+=S(Z,0),U++,h.cooldownPlace>0&&this.blocked.push({x:L,y:te,until:s+h.cooldownPlace,r:Math.max(_,.3*n),all:!0})}U&&h.cooldownAgent>0&&m.src!==void 0&&this.agentCool.set(m.src,s+h.cooldownAgent),this.denied+=F,!U&&F&&h.bloom>0&&this.grown.push({x:m.x,y:m.y,born:s,die:s+h.bloomLife*.5,seed:this.rng(),lvl:0,lv:0,eph:!0})}else for(const w of this.grown)!w.relic&&Math.hypot(w.x-m.x,w.y-m.y)<m.size*1.3*h.witherReach&&(w.die=Math.min(w.die,s+.2),w.killed=!0);if(this.grown.length>h.max&&this.grown.splice(0,this.grown.length-h.max),h.levelDecay>0||h.retain>0||h.fallow>0)for(const m of this.grown)m.eph||(h.levelDecay>0&&m.lvl>0&&!m.relic&&s-(m.lvT??m.born)>h.levelDecay&&(m.lvl--,m.lvT=s),s>=m.die&&!m.relic&&m.rk===void 0&&(m.rk=0,h.retain>0&&this.rng()<h.retain?(m.relic=!0,m.lvl=0,m.die=s+h.relicLife):h.fallow>0&&!m.killed&&this.blocked.push({x:m.x,y:m.y,until:s+h.witherTime+h.fallow,r:Math.max(h.spacing,.5*h.capRadius)*n,all:!1})));this.blocked.length&&(this.blocked=this.blocked.filter(m=>s<m.until)),this.grown=this.grown.filter(m=>s<m.die+(m.eph?h.bloomLife*.5:h.witherTime));{let m=0;for(const w of this.grown)if(!w.eph&&s<w.die){let A=(h.sizeMin+h.sizeRange*w.seed*w.seed)*(w.relic?h.relicSize:1+h.levelGrowth*w.lvl);h.maxSize>0&&(A=Math.min(A,h.maxSize)),m+=A*A}this.biomass=m}for(const m of this.grown){if(m.eph){const S=h.bloomLife*.5,z=Qt(0,S,s-m.born)*(1-ct((s-m.die)/S,0,1)),U=(h.sizeMin+h.sizeRange*m.seed*m.seed)*n*z*f.growthSize*h.bloom;r.copy(Ft[Math.floor(m.seed*61)%4]).lerp(Ve(l,h.tint),.6),this.place(this.sprouts,m.x,m.y,0,m.seed*9,U,U,U,r);continue}const w=ct((s-m.die)/h.witherTime,0,1),A=Qt(0,h.growTime,s-m.born)*(1-w),I=(h.sizeMin+h.sizeRange*m.seed*m.seed)*n*A*f.growthSize;if(r.copy(Ft[Math.floor(m.seed*61)%4]).lerp(Ve(l,h.tint),h.tintMix).lerp(Ve(l,h.withered),w),h.ageFade>0){const S=ct((s-m.born)/Math.max(1,m.die-m.born),0,1);r.lerp(Ve(l,h.withered),h.ageFade*S*S)}m.lv+=(m.lvl-m.lv)*Math.min(1,e*.6);let _=I*(1+h.levelGrowth*m.lv);h.maxSize>0&&(_=Math.min(_,h.maxSize*n*A*f.growthSize)),m.relic&&(m.rk=Math.min(1,(m.rk??0)+e/Math.max(.2,h.witherTime)),_*=Je(1,h.relicSize,m.rk),r.lerp(Ve(l,h.withered),.55*m.rk)),this.place(this.sprouts,m.x,m.y,0,m.seed*9,_,_*(1-.6*w),_,r,w*.9);for(let S=1;S<=Math.ceil(m.lv-.05);S++){const z=Math.min(1,m.lv-(S-1))*Math.pow(.72,S)*(1-w);this.place(this.sprouts,m.x,m.y,_*(.62+.5*(S-1)),m.seed*9+S*1.3,_*z,_*z,_*z,r.lerp(Ve(l,h.tint),.25))}}for(const m of t.agents){if(m.fade<=.001)continue;const w=x?.7:ct(m.energy,0,1);let A=x?0:m.flourish,I=x?0:ct(m.fracture,0,1);if(p.smoothing>0){const ee=this.smooth.get(m.id)??[A,I],ie=1-Math.exp(-e/p.smoothing);ee[0]+=(A-ee[0])*ie,ee[1]+=(I-ee[1])*ie,this.smooth.set(m.id,ee),A=ee[0],I=ee[1]}const _=.6*t.cfg.sizeScale,S=(m.hero?m.baseSize*M.heroSize:_+(m.baseSize-_)*M.sizeVariation)*M.size,z=g.breatheAmp?1+g.breatheAmp*Math.sin(s*g.breatheSpeed*We/4+m.seed*40):1,U=S*(.6+.5*w)*m.fade*(m.hero?.55:.8)*z,F=m.kind===vt.RADIOLARIAN?0:m.kind===vt.MEDUSA?1:m.kind===vt.ZOOID?2:3,O=Math.abs(Math.sin(m.phase*Math.PI)),D=(F===3?.02:F===1?.22:.1)*O*U*g.hop,V=I*p.punish.wobble*Math.sin(m.seed*50+s*p.punish.wobbleSpeed)+(F===3?g.glide*Math.sin(s*2+m.seed*20):0)+(g.sway?g.sway*Math.sin(s*g.swaySpeed+m.seed*30):0),L=$m(w,A,I,m.seed,m.hero,f.accentBase,f.accentGrow,r,o),te=U*L.squash*(F===1?.9+.2*O:1),se=U*L.swell;let ne=L.accentScale;const ve=L.squash,xe=L.swell,q=m.id===c,Z=!u||q,j=m.log.length,le=j>=4?m.log.reduce((ee,ie)=>ee+(ie.followed?1:0),0)/j:.5;if(a.embody>0&&!x&&(ne*=1+a.embody*(le-.5)*1.2,r.lerp(Ve(l,p.punish.accentColor),a.embody*(1-le)*.6)),u&&!q&&(r.multiplyScalar(1-.9*this.isolate),o.multiplyScalar(1-.9*this.isolate)),F===2)for(let ee=6;ee>=0;ee--){let ie=m.x,P=m.y,He=m.angle;if(ee>0){const Ae=((m.histHead-ee*3)%48+48)%48,qe=((m.histHead-ee*3+2)%48+48)%48;ie=m.hist[Ae*2],P=m.hist[Ae*2+1];const Le=m.hist[qe*2],R=m.hist[qe*2+1];if(Number.isNaN(ie)||Number.isNaN(Le)||Math.hypot(ie-m.x,P-m.y)>U*9)continue;He=Math.atan2(R-P,Le-ie)}const Me=U*(.75-ee*.06),Ue=.12*U*Math.abs(Math.sin(m.phase*Math.PI+ee*.9));this.place(this.bodies[2],ie,P,Ue,He,Me*xe,Me*ve,Me*xe,r,V),ee%2===0&&this.place(this.accents[2],ie,P,Ue,He,Me*ne,Me*ne,Me*ne,o,V)}else this.place(this.bodies[F],m.x,m.y,D,m.angle,se,te,se,r,V),this.place(this.accents[F],m.x,m.y,D+(te-U)*.9,m.angle+(F===0?s*g.accentSpin*(.3+A):0),U*ne,U*ne,U*ne,o,V);if(m.hero&&this.place(this.bubbles,m.x,m.y,D+U*.62,0,U*.78*(1-.3*I),U*.78*(1-.3*I),U*.78*(1-.3*I),r.copy(Tn).lerp(Ve(l,p.reward.color),A).lerp(Ve(l,p.punish.color),I)),f.markers){const ee=Qt(0,1,s-.5-m.id%37*.22);if(ee>0){const ie=Ft[m.id%Ft.length],P=(.3+m.baseSize*.5)*(2-ee)*y.radius,He=Math.max(this.height(m.x,-m.y),0)+.06,Me=Math.round(y.count);for(let Ue=0;Ue<Me;Ue++){const Ae=Ue*We/Me+s*y.spin+m.id;this.bead(m.x+Math.cos(Ae)*P,He,m.y+Math.sin(Ae)*P,y.size*n,ie,y.gain*ee)}}}if(m.id===this.selected){const ee=.5+m.baseSize*.6,ie=Math.max(this.height(m.x,-m.y),0)+.08;for(let P=0;P<28;P++){const He=P*We/28-s*1.2;this.bead(m.x+Math.cos(He)*ee,ie+P%2*.05,m.y+Math.sin(He)*ee,.05*n,l.setRGB(1,1,1),3)}}const Re=Ft[m.id%Ft.length],ce=(ee,ie)=>Math.max(this.height(ee,-ie),0)+.06;if(f.tags&&Z||u&&q){const ee=ce(m.x,m.y)+D+U*1.5,ie=a.tagHeight*n;for(let P=1;P<=5;P++)this.bead(m.x,ee+ie*(P/6),m.y,a.tagSize*.3*n,Re,a.tagGain*.7);this.bead(m.x,ee+ie,m.y,a.tagSize*n*(1+.15*Math.sin(s*3+m.id)),Re,a.tagGain)}if(f.paths&&Z||u&&q){const ee=Math.min(pi-1,Math.round(a.pathLength));for(let ie=0;ie<ee;ie+=q?1:d){const P=((m.pathHead-ie)%pi+pi)%pi,He=m.path[P*2],Me=m.path[P*2+1];if(Number.isNaN(He))break;this.bead(He,ce(He,Me),Me,a.pathSize*n*(1-.6*ie/ee),Re,a.pathGain)}}if(f.conformity&&Z||u&&q){const ee=ct(m.source.compliance,0,1),ie=(.35+m.baseSize*.55)*a.ringRadius,P=28,He=Math.round(ee*P),Me=ce(m.x,m.y);l.copy(mi).lerp(Ve(r,p.reward.color),ee);const Ue=o.copy(l);for(let R=0;R<He;R+=q?1:d){const b=R*We/P+s*.25+m.id;this.bead(m.x+Math.cos(b)*ie,Me,m.y+Math.sin(b)*ie,a.ringSize*n,Ue,a.ringGain)}const Ae=Math.min(j,Math.round(a.tallyCount)),qe=Me+D+U*1.2,Le=.3*U+.12;for(let R=0;R<Ae;R++){const b=m.log[j-1-R],H=R*We/Math.max(Ae,6)-s*.5+m.id;this.bead(m.x+Math.cos(H)*Le,qe+.03*Math.sin(H*2+s),m.y+Math.sin(H)*Le,a.tallySize*n*(1-.04*R),Ve(l,b.followed?p.reward.color:p.punish.color),a.tallyGain)}}if((f.gaps&&Z||u&&q)&&!x){const ee=Math.min(j,Math.round(a.tickCount));for(let ie=0;ie<ee;ie++){const P=m.log[j-1-ie],He=1-(s-P.t)/a.tickLife;if(!(He<=0||P.t>s)){Ve(l,P.followed?p.reward.color:v.broken);for(let Me=0;Me<=4;Me++)this.bead(Je(P.x,P.px,Me/4),ce(Je(P.x,P.px,Me/4),Je(P.y,P.py,Me/4)),Je(P.y,P.py,Me/4),a.gapSize*.6*n*(P.followed?.6:1),l,a.tickGain*He)}}}if(m.hero||f.threads||m.id===this.selected){const ee=(ie,P)=>Math.max(this.height(ie,-P),-.02)+.05*n;for(let ie=1;ie<Math.min(47,y.threadLength);ie++){const P=((m.histHead-ie)%48+48)%48,He=m.hist[P*2],Me=m.hist[P*2+1];if(Number.isNaN(He))break;this.bead(He,ee(He,Me),Me,(m.hero?.05:.03)*n*(1-ie/60)*y.threadSize,m.hero?Tn:f.markers?Ft[m.id%Ft.length]:mi,(m.hero?1.6:1.1)*y.threadGain)}}const fe=.05*n+.05*m.baseSize;this.dep(m.x,m.y,fe*1.3,(m.hero?.9:.34)*m.fade*h.memoryDeposit,0,0,0),A>.15&&this.dep(m.x,m.y,m.baseSize*.9,0,0,0,(m.hero?.05:.02)*A*h.rewardDeposit),I>.15&&this.dep(m.x,m.y,m.baseSize*1.1,0,0,.07*I*h.punishDeposit,0)}for(const m of f.doubles||u?t.ghosts:[]){if(u&&m.agent.id!==c)continue;const w=m.agent,A=w.kind===vt.RADIOLARIAN?0:w.kind===vt.MEDUSA?1:w.kind===vt.ZOOID?2:3,I=Math.min(1,m.age/m.life);let _=w.baseSize*(.6+.5*ct(w.energy,0,1))*(w.hero?.55:.8)*(m.primary?1:.55+.4*m.weight)*f.doubleScale;if(Ve(r,v.pending),m.state==="pending"?_*=Math.min(1,m.age*v.appear):m.state==="followed"?(Ve(r,v.followed),_*=(1+v.followedSwell*I)*(1-I*I*I)):(Ve(r,v.broken),_*=1-I),this.place(this.doubles[A],m.x,m.y,v.bob*Math.sin(s*3+w.seed*9)*_,m.angle,_,_*(m.state==="broken"?1-.6*I:1),_,r,m.state==="broken"?I*1.2:0),m.state==="broken"&&m.primary&&(f.gaps||u))for(let z=0;z<=10;z++){const U=z/10,F=Je(w.x,m.x,U),O=Je(w.y,m.y,U);this.bead(F,Math.max(this.height(F,-O),0)+.08+.25*Math.sin(U*Math.PI)*_,O,a.gapSize*n,Ve(l,v.broken),a.gapGain*(1-I))}if(m.state==="pending"&&m.primary){if(this.dep(m.x,m.y,w.baseSize*.8,0,f.pathGlow,0,0),f.pathTrail>0)for(let z=1;z<6;z++)this.dep(Je(w.x,m.x,z/6),Je(w.y,m.y,z/6),.07*n+w.baseSize*.08,0,f.pathTrail,0,0);const S=Math.round((w.hero?v.beadsHero:v.beadsOther)*f.beadCount);for(let z=1;z<S;z++){const U=z/S,F=Je(w.x,m.x,U),O=Je(w.y,m.y,U),D=(U-s*v.beadSpeed)%1;this.bead(F,Math.max(this.height(F,-O),0)+(v.beadBase+v.beadArc*Math.sin(U*Math.PI))*_,O,(w.hero?.045:.028)*f.beadSize*n*(.6+.6*Math.abs(Math.sin(D*We))),Ve(l,v.beadColor),v.beadGain)}}}if(f.pulses||u)for(const m of t.rings){const w=m.age/m.life,A=(m.type===0?m.size*(.25+1.1*w):m.size*(1.1-.7*w))*a.pulseReach,I=m.type===0?26:18;Ve(l,m.type===0?p.reward.color:p.punish.color);for(let _=0;_<I;_+=d){const S=_*We/I+m.seed*9+(m.type===1?.4*Math.sin(w*20+_):0),z=m.x+Math.cos(S)*A,U=m.y+Math.sin(S)*A;this.bead(z,Math.max(this.height(z,-U),0)+.07,U,a.pulseSize*n*(.5+m.strength),l,a.pulseGain*(1-w)*(1-w))}}for(const m of t.particles){const w=m.age/m.life,A=Math.max(this.height(m.x,-m.y),0);(m.type===0?!f.spores:!f.embers)||(m.type===0?this.bead(m.x,A+(.3+m.age*.55+.2*Math.sin(m.age*3+m.seed*20))*n,m.y,m.size*.7*(1-w*w),Ve(l,h.sporeColor),h.sporeGain):this.bead(m.x,A+(.5+.6*Math.sin(w*Math.PI))*n,m.y,m.size*.6*(1-w*w),Ve(l,h.emberColor),h.emberGain))}for(const m of t.plankton)m.seed>.45||this.bead(m.x,(.6+6*m.seed+.3*Math.sin(m.age*.7+m.seed*40))*n,m.y,m.size*.55,m.seed<.2?Tn:mi,(.9+.5*Math.sin(m.age*2+m.seed*30))*h.motes);for(const m of[...this.bodies,...this.accents,...this.doubles,this.beads,this.bubbles,this.sprouts])m.flush();const E=this.depGeo.getAttribute("iA"),C=this.depGeo.getAttribute("iB");E.needsUpdate=!0,C.needsUpdate=!0,this.depGeo.instanceCount=this.nd}renderFrame(e,t=!1){e*=this.urlPace*Pe.pace,this.applyLive(),e>0&&this.world.step(e),this.frame++,this.build(e),e===0&&(this.depGeo.instanceCount=0);const n=this.renderer,s=this.world.time,r=this.V.trailDecay;this.mats.decay.uniforms.uPrev.value=this.trail[0].texture,this.mats.decay.uniforms.uT.value=s,this.mats.decay.uniforms.uDecay.value.set(r[0]**e,r[1]**e,r[2]**e,r[3]**e),this.pass(this.mats.decay,this.trail[1]),n.render(this.depScene,this.fsCam),this.trail.reverse(),this.mats.colorize.uniforms.uTrail.value=this.trail[0].texture,this.mats.colorize.uniforms.uTime.value=s,this.pass(this.mats.colorize,this.rtGlow),n.setRenderTarget(this.rtScene),n.clear(),n.render(this.scene,this.camera);const[o,l,a,c]=this.bl;this.mats.bright.uniforms.uTex.value=this.rtScene.texture,this.pass(this.mats.bright,o);const u=(f,h,v,y)=>{this.mats.blur.uniforms.uTex.value=f.texture,this.mats.blur.uniforms.uDir.value.set(v,y),this.pass(this.mats.blur,h)};u(o,l,1/o.width,0),u(l,o,0,1/o.height),u(o,c,1.5/a.width,0),u(c,a,0,1.5/a.height),u(a,c,2.5/a.width,0),u(c,a,0,2.5/a.height);const d=this.mats.comp.uniforms;d.uTex.value=this.rtScene.texture,d.uBloom.value=o.texture,d.uBloom2.value=a.texture,d.uTime.value=s,this.pass(this.mats.comp,t?this.rtOut:null),n.setRenderTarget(null)}readPixels(e){this.renderer.readRenderTargetPixels(this.rtOut,0,0,this.w,this.h,e)}get size(){return{width:this.w,height:this.h}}}const t0={wall:["garden_wall","Entrance wall — the garden",8640,2448],cube1:["garden_cube_01","Cube 1 — Observation",1280,1280],cube2:["garden_cube_02","Cube 2 — Prediction",1280,1280],cube3:["garden_cube_03","Cube 3 — Reward",1280,1280],cube4:["garden_cube_04","Cube 4 — Punishment",1280,1280]};function v0(i){const e={};for(const t of Pm){const[n,s,r,o]=t0[t],l=Pe.views[t];e[t]={id:t,file:n,title:s,width:r,height:o,world:{...Pe.worlds[t],seed:i+(t==="wall"?1:3)},mood:[...l.mood],trailDecay:[...l.trailDecay],observerLinks:l.threads,observeOnly:l.hideStates}}return e}const Yt={sim:{rebornKeepsMobility:!0,stillNoVerdict:!0,energyLoss:.1,energyGain:.16,complianceDecay:.01,ceilingSpread:.6,learningSpread:.8,explore:.08,exploreSpread:1,resistFraction:.3,resistStrength:4},growth:{capacity:5,capRadius:1.1,transform:!0,levelMax:3,levelGrowth:.35,levelLife:25,lifeMin:40,lifeRange:40,ageFade:.5},views:{cube1:{trailDecay:[.975,.5,.9,.9],latticeLow:.12,latticeHigh:.6}}};var ll;const x0={"Mechanism — immersive (experimental)":{sim:{announceAt:.2,brokenLife:2.5},states:{smoothing:.8},growth:{growTime:6,witherTime:6,lifeMin:60,lifeRange:60},mech:{embody:.7,tagSize:.05,tagGain:1.1,pathLength:100,pathSize:.026,pathGain:.8,ringSize:.024,ringGain:.8,tallyCount:8,tallySize:.032,tallyGain:1,gapGain:1.6,gapSize:.04,tickCount:6,tickLife:25,tickGain:.7,pulseGain:1,pulseSize:.03,pulseLife:1.6},prediction:{pending:[.62,.8,1],glass:{emissive:[.55,.75,1]}},views:{wall:{pulses:!0,gaps:!0,doubleEmission:.6,trailDecay:[.95,.6,.97,.975]},cube1:{tags:!0,paths:!0},cube2:{gaps:!0,doubleEmission:.9,doubleOpacity:.6},cube3:{pulses:!0,conformity:!0,doubles:!0,doubleEmission:.6,trailDecay:[.85,.6,.8,.99]},cube4:{pulses:!0,gaps:!0,trailDecay:[.85,.6,.99,.8]}}},"Mechanism — explanatory (experimental)":{sim:{announceAt:.08,brokenLife:4},states:{smoothing:1.2},growth:{growTime:8,witherTime:8,lifeMin:90,lifeRange:60},mech:{embody:1,tagSize:.06,tagGain:1.4,pathLength:119,pathSize:.03,pathGain:.9,ringSize:.028,ringGain:1,tallyCount:10,tallySize:.04,tallyGain:1.3,gapGain:2,gapSize:.045,tickCount:10,tickLife:40,tickGain:1,pulseGain:1.2,pulseSize:.035,pulseLife:2,pulseReach:1.2},prediction:{pending:[.5,.78,1],glass:{wireframe:!0,emissive:[.5,.75,1]}},views:{wall:{pulses:!0,gaps:!0,doubleEmission:1.2,doubleOpacity:.8,doubleScale:1.2,trailDecay:[.97,.6,.98,.98]},cube1:{tags:!0,paths:!0,conformity:!0,markers:!1},cube2:{gaps:!0,doubleEmission:1.4,doubleOpacity:.85},cube3:{pulses:!0,conformity:!0,doubles:!0,doubleEmission:1.2,doubleOpacity:.8,trailDecay:[.85,.6,.8,.992]},cube4:{pulses:!0,gaps:!0,conformity:!0,doubleEmission:1.2,doubleOpacity:.8,trailDecay:[.85,.6,.992,.8]}}},"Long duration (experimental)":Yt,"Growth — sparse (experimental)":{...Yt,growth:{...Yt.growth,perWeak:3,perStrong:7,efficiency:.5,capacity:3,capRadius:1.4,spacing:.6,budget:12,localBudget:.6,cooldownAgent:6,cooldownPlace:10,levelMax:2,levelGrowth:.5,levelLife:30,maxSize:1.1,levelDecay:60,lifeMin:60,lifeRange:60,lifeMax:240,fallow:30,retain:.3,relicLife:180,relicSize:.45,bloom:.8,bloomLife:2.5}},"Growth — balanced (experimental)":{...Yt,growth:{...Yt.growth,perWeak:10,perStrong:18,efficiency:.6,capacity:10,capRadius:1.2,spacing:.3,budget:80,localBudget:3,sizeRange:.9,cooldownAgent:2,cooldownPlace:4,levelMax:3,levelGrowth:.7,levelLife:30,maxSize:2,levelDecay:90,lifeMin:50,lifeRange:70,lifeMax:300,fallow:15,retain:.65,relicLife:240,relicSize:.6,bloom:.7,bloomLife:2.5}},"Growth — abundant (experimental)":{...Yt,growth:{...Yt.growth,perWeak:20,perStrong:30,efficiency:.9,capacity:24,capRadius:1,spacing:.2,budget:220,localBudget:6,cooldownAgent:0,cooldownPlace:1,levelMax:3,levelGrowth:.4,levelLife:30,maxSize:2,levelDecay:120,lifeMin:60,lifeRange:90,lifeMax:420,fallow:5,retain:.85,relicLife:400,relicSize:.85,bloom:.6,bloomLife:2.5}},"Observation — fading traces (experimental)":{...Yt,views:{cube1:{trailDecay:[.9,.5,.9,.9],latticeLow:.35,latticeHigh:1.2}}},"Prediction — legible doubles (experimental)":{...Yt,views:{...Yt.views,cube2:{...(ll=Yt.views)==null?void 0:ll.cube2,mood:[.8,.5,0,0],trailDecay:[.85,.5,.9,.9],pathTrail:.012,doubleEmission:1.1,doubleOpacity:.85,gaps:!0,pulses:!0}}},get Exhibition(){const i=this["Growth — balanced (experimental)"],e=this["Observation — fading traces (experimental)"],t=this["Prediction — legible doubles (experimental)"];return{...i,views:{...i.views,cube1:e.views.cube1,cube2:t.views.cube2}}},get"Exhibition — wall camera wander"(){const i=this.Exhibition,e=this["Wall camera wander (experimental)"];return{...i,cameras:e.cameras}},"Wall camera wander (experimental)":{cameras:{wall:{motion:{mode:"wander",speed:.03,distance:3,direction:0,heightDrift:.3,targetFollow:.7}}}},"Gentle motion (experimental)":{sim:{speed:.6,period:1.4,turnSmoothing:2.5,noise:.6},states:{smoothing:1.5},growth:{growTime:8,witherTime:8},look:{motion:{breatheAmp:.04,hop:.7}}}};export{ks as $,i0 as A,u0 as B,ul as C,Gm as D,s0 as E,Fm as F,a0 as G,Yn as H,Rm as I,bn as J,vt as K,pn as L,xt as M,r0 as N,Nr as O,Pn as P,wi as Q,Cl as R,$t as S,zm as T,sn as U,st as V,Om as W,Pm as X,Lm as Y,Dm as Z,Ht as _,om as a,Ie as a0,Gi as a1,bm as a2,Am as a3,Tt as a4,g0 as a5,Xn as a6,xa as a7,ql as a8,Sa as a9,yt as aa,e0 as ab,ol as ac,Xm as ad,Zm as ae,Ir as af,$m as ag,l0 as ah,Im as ai,N as b,zi as c,d0 as d,f0 as e,Bm as f,Oa as g,Es as h,We as i,Un as j,Rn as k,Lt as l,_e as m,p0 as n,km as o,m0 as p,ya as q,wl as r,c0 as s,nl as t,v0 as u,_0 as v,h0 as w,x0 as x,Pe as y,o0 as z};
