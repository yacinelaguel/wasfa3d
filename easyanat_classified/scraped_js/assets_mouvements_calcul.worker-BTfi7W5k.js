(function(){
/**
* @license
* Copyright 2010-2024 Three.js Authors
* SPDX-License-Identifier: MIT
*/
let e=1e3,t=1001,n=1002,r=2300,i=2301,a=2302,o=2400,s=2401,c=2402,l=`srgb`,u=`srgb-linear`,d=`linear`,f=2e3;var p=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}};let m=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`);Math.PI/180,180/Math.PI;function h(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(m[e&255]+m[e>>8&255]+m[e>>16&255]+m[e>>24&255]+`-`+m[t&255]+m[t>>8&255]+`-`+m[t>>16&15|64]+m[t>>24&255]+`-`+m[n&63|128]+m[n>>8&255]+`-`+m[n>>16&255]+m[n>>24&255]+m[r&255]+m[r>>8&255]+m[r>>16&255]+m[r>>24&255]).toLowerCase()}function g(e,t,n){return Math.max(t,Math.min(n,e))}function _(e,t){return(e%t+t)%t}function v(e,t,n){return(1-n)*e+n*t}function y(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function b(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var x=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(g(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},S=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(C.makeScale(e,t)),this}rotate(e){return this.premultiply(C.makeRotation(-e)),this}translate(e,t){return this.premultiply(C.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};let C=new S;function w(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function T(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}let E={enabled:!0,workingColorSpace:u,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=D(e.r),e.g=D(e.g),e.b=D(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=O(e.r),e.g=O(e.g),e.b=O(e.b)),e)},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?d:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function D(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function O(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let k=[.64,.33,.3,.6,.15,.06],A=[.2126,.7152,.0722],j=[.3127,.329],M=new S().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),N=new S().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);E.define({[u]:{primaries:k,whitePoint:j,transfer:d,toXYZ:M,fromXYZ:N,luminanceCoefficients:A,workingColorSpaceConfig:{unpackColorSpace:l},outputColorSpaceConfig:{drawingBufferColorSpace:l}},[l]:{primaries:k,whitePoint:j,transfer:`srgb`,toXYZ:M,fromXYZ:N,luminanceCoefficients:A,outputColorSpaceConfig:{drawingBufferColorSpace:l}}});let P;var F=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{P===void 0&&(P=T(`canvas`)),P.width=e.width,P.height=e.height;let n=P.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=P}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=T(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=D(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(D(t[e]/255)*255):t[e]=D(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let I=0;var ee=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:I++}),this.uuid=h(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(te(r[t].image)):e.push(te(r[t]))}else e=te(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?F.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}let ne=0;var L=class r extends p{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,o=1006,s=1008,c=1023,l=1009,u=r.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ne++}),this.uuid=h(),this.name=``,this.source=new ee(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new x(0,0),this.repeat=new x(1,1),this.center=new x(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new S,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};L.DEFAULT_IMAGE=null,L.DEFAULT_MAPPING=300,L.DEFAULT_ANISOTROPY=1;var R=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0){e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(g(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ie.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ie.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return re.copy(this).projectOnVector(e),this.sub(re)}reflect(e){return this.sub(re.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(g(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};let re=new z,ie=new R;var ae=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(B.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(B.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=B.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,B):B.fromBufferAttribute(r,t),B.applyMatrix4(e.matrixWorld),this.expandByPoint(B);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),se.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),se.copy(e.boundingBox)),se.applyMatrix4(e.matrixWorld),this.union(se)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,B),B.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(me),he.subVectors(this.max,me),ce.subVectors(e.a,me),le.subVectors(e.b,me),ue.subVectors(e.c,me),de.subVectors(le,ce),fe.subVectors(ue,le),pe.subVectors(ce,ue);let t=[0,-de.z,de.y,0,-fe.z,fe.y,0,-pe.z,pe.y,de.z,0,-de.x,fe.z,0,-fe.x,pe.z,0,-pe.x,-de.y,de.x,0,-fe.y,fe.x,0,-pe.y,pe.x,0];return!ve(t,ce,le,ue,he)||(t=[1,0,0,0,1,0,0,0,1],!ve(t,ce,le,ue,he))?!1:(ge.crossVectors(de,fe),t=[ge.x,ge.y,ge.z],ve(t,ce,le,ue,he))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,B).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(B).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oe),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};let oe=[new z,new z,new z,new z,new z,new z,new z,new z],B=new z,se=new ae,ce=new z,le=new z,ue=new z,de=new z,fe=new z,pe=new z,me=new z,he=new z,ge=new z,_e=new z;function ve(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_e.fromArray(e,a);let o=i.x*Math.abs(_e.x)+i.y*Math.abs(_e.y)+i.z*Math.abs(_e.z),s=t.dot(_e),c=n.dot(_e),l=r.dot(_e);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}let ye=new ae,be=new z,xe=new z;var Se=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ye.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;be.subVectors(e,this.center);let t=be.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(be,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xe.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(be.copy(e.center).add(xe)),this.expandByPoint(be.copy(e.center).sub(xe))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ce=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/we.setFromMatrixColumn(e,0).length(),i=1/we.setFromMatrixColumn(e,1).length(),a=1/we.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ee,e,De)}lookAt(e,t,n){let r=this.elements;return Ae.subVectors(e,t),Ae.lengthSq()===0&&(Ae.z=1),Ae.normalize(),Oe.crossVectors(n,Ae),Oe.lengthSq()===0&&(Math.abs(n.z)===1?Ae.x+=1e-4:Ae.z+=1e-4,Ae.normalize(),Oe.crossVectors(n,Ae)),Oe.normalize(),ke.crossVectors(Ae,Oe),r[0]=Oe.x,r[4]=ke.x,r[8]=Ae.x,r[1]=Oe.y,r[5]=ke.y,r[9]=Ae.y,r[2]=Oe.z,r[6]=ke.z,r[10]=Ae.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=we.set(r[0],r[1],r[2]).length(),a=we.set(r[4],r[5],r[6]).length(),o=we.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],Te.copy(this);let s=1/i,c=1/a,l=1/o;return Te.elements[0]*=s,Te.elements[1]*=s,Te.elements[2]*=s,Te.elements[4]*=c,Te.elements[5]*=c,Te.elements[6]*=c,Te.elements[8]*=l,Te.elements[9]*=l,Te.elements[10]*=l,t.setFromRotationMatrix(Te),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=f){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),p,m;if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=p,s[14]=m,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=f){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,p=(n+r)*l,m,h;if(o===2e3)m=(a+i)*u,h=-2*u;else if(o===2001)m=i*u,h=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-p,s[2]=0,s[6]=0,s[10]=h,s[14]=-m,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};let we=new z,Te=new Ce,Ee=new z(0,0,0),De=new z(1,1,1),Oe=new z,ke=new z,Ae=new z,je=new Ce,Me=new R;var Ne=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(g(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-g(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(g(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-g(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(g(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-g(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return je.makeRotationFromQuaternion(e),this.setFromRotationMatrix(je,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Me.setFromEuler(this),this.setFromQuaternion(Me,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ne.DEFAULT_ORDER=`XYZ`;var Pe=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}};let Fe=0,Ie=new z,Le=new R,Re=new Ce,ze=new z,Be=new z,Ve=new z,He=new R,Ue=new z(1,0,0),We=new z(0,1,0),Ge=new z(0,0,1),Ke={type:`added`},qe={type:`removed`},Je={type:`childadded`,child:null},Ye={type:`childremoved`,child:null};var Xe=class e extends p{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fe++}),this.uuid=h(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new Ne,r=new R,i=new z(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ce},normalMatrix:{value:new S}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pe,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Le.setFromAxisAngle(e,t),this.quaternion.multiply(Le),this}rotateOnWorldAxis(e,t){return Le.setFromAxisAngle(e,t),this.quaternion.premultiply(Le),this}rotateX(e){return this.rotateOnAxis(Ue,e)}rotateY(e){return this.rotateOnAxis(We,e)}rotateZ(e){return this.rotateOnAxis(Ge,e)}translateOnAxis(e,t){return Ie.copy(e).applyQuaternion(this.quaternion),this.position.add(Ie.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ue,e)}translateY(e){return this.translateOnAxis(We,e)}translateZ(e){return this.translateOnAxis(Ge,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Re.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ze.copy(e):ze.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Be.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Re.lookAt(Be,ze,this.up):Re.lookAt(ze,Be,this.up),this.quaternion.setFromRotationMatrix(Re),r&&(Re.extractRotation(r.matrixWorld),Le.setFromRotationMatrix(Re),this.quaternion.premultiply(Le.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ke),Je.child=e,this.dispatchEvent(Je),Je.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qe),Ye.child=e,this.dispatchEvent(Ye),Ye.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Re.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Re.multiply(e.parent.matrixWorld)),e.applyMatrix4(Re),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ke),Je.child=e,this.dispatchEvent(Je),Je.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Be,e,Ve),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Be,He,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Xe.DEFAULT_UP=new z(0,1,0),Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0,Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;let Ze={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qe={h:0,s:0,l:0},$e={h:0,s:0,l:0};function et(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=l){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,E.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=E.workingColorSpace){return this.r=e,this.g=t,this.b=n,E.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=E.workingColorSpace){if(e=_(e,1),t=g(t,0,1),n=g(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=et(i,r,e+1/3),this.g=et(i,r,e),this.b=et(i,r,e-1/3)}return E.toWorkingColorSpace(this,r),this}setStyle(e,t=l){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=l){let n=Ze[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=D(e.r),this.g=D(e.g),this.b=D(e.b),this}copyLinearToSRGB(e){return this.r=O(e.r),this.g=O(e.g),this.b=O(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=l){return E.fromWorkingColorSpace(H.copy(this),e),Math.round(g(H.r*255,0,255))*65536+Math.round(g(H.g*255,0,255))*256+Math.round(g(H.b*255,0,255))}getHexString(e=l){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=E.workingColorSpace){E.fromWorkingColorSpace(H.copy(this),t);let n=H.r,r=H.g,i=H.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=E.workingColorSpace){return E.fromWorkingColorSpace(H.copy(this),t),e.r=H.r,e.g=H.g,e.b=H.b,e}getStyle(e=l){E.fromWorkingColorSpace(H.copy(this),e);let t=H.r,n=H.g,r=H.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Qe),this.setHSL(Qe.h+e,Qe.s+t,Qe.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qe),e.getHSL($e);let n=v(Qe.h,$e.h,t),r=v(Qe.s,$e.s,t),i=v(Qe.l,$e.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};let H=new V;V.NAMES=Ze;let U=new z,tt=new x;var nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tt.fromBufferAttribute(this,t),tt.applyMatrix3(e),this.setXY(t,tt.x,tt.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)U.fromBufferAttribute(this,t),U.applyMatrix3(e),this.setXYZ(t,U.x,U.y,U.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)U.fromBufferAttribute(this,t),U.applyMatrix4(e),this.setXYZ(t,U.x,U.y,U.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)U.fromBufferAttribute(this,t),U.applyNormalMatrix(e),this.setXYZ(t,U.x,U.y,U.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)U.fromBufferAttribute(this,t),U.transformDirection(e),this.setXYZ(t,U.x,U.y,U.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=y(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=b(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=y(t,this.array)),t}setX(e,t){return this.normalized&&(t=b(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=y(t,this.array)),t}setY(e,t){return this.normalized&&(t=b(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=y(t,this.array)),t}setZ(e,t){return this.normalized&&(t=b(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=y(t,this.array)),t}setW(e,t){return this.normalized&&(t=b(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=b(t,this.array),n=b(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=b(t,this.array),n=b(n,this.array),r=b(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=b(t,this.array),n=b(n,this.array),r=b(r,this.array),i=b(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},rt=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},it=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},at=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}};let ot=0,st=new Ce,ct=new Xe,lt=new z,ut=new ae,dt=new ae,W=new z;var ft=class e extends p{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ot++}),this.uuid=h(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(w(e)?it:rt)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new S().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return st.makeRotationFromQuaternion(e),this.applyMatrix4(st),this}rotateX(e){return st.makeRotationX(e),this.applyMatrix4(st),this}rotateY(e){return st.makeRotationY(e),this.applyMatrix4(st),this}rotateZ(e){return st.makeRotationZ(e),this.applyMatrix4(st),this}translate(e,t,n){return st.makeTranslation(e,t,n),this.applyMatrix4(st),this}scale(e,t,n){return st.makeScale(e,t,n),this.applyMatrix4(st),this}lookAt(e){return ct.lookAt(e),ct.updateMatrix(),this.applyMatrix4(ct.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lt).negate(),this.translate(lt.x,lt.y,lt.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new at(t,3))}else{for(let n=0,r=t.count;n<r;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ae);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ut.setFromBufferAttribute(n),this.morphTargetsRelative?(W.addVectors(this.boundingBox.min,ut.min),this.boundingBox.expandByPoint(W),W.addVectors(this.boundingBox.max,ut.max),this.boundingBox.expandByPoint(W)):(this.boundingBox.expandByPoint(ut.min),this.boundingBox.expandByPoint(ut.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Se);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(ut.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dt.setFromBufferAttribute(n),this.morphTargetsRelative?(W.addVectors(ut.min,dt.min),ut.expandByPoint(W),W.addVectors(ut.max,dt.max),ut.expandByPoint(W)):(ut.expandByPoint(dt.min),ut.expandByPoint(dt.max))}ut.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)W.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(W));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)W.fromBufferAttribute(a,t),o&&(lt.fromBufferAttribute(e,t),W.add(lt)),r=Math.max(r,n.distanceToSquared(W))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new nt(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let c=new z,l=new z,u=new z,d=new x,f=new x,p=new x,m=new z,h=new z;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new z,y=new z,b=new z,S=new z;function C(e){b.fromBufferAttribute(r,e),S.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(S,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)C(e.getX(t+0)),C(e.getX(t+1)),C(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new nt(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)W.fromBufferAttribute(e,t),W.normalize(),e.setXYZ(t,W.x,W.y,W.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new nt(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}};function pt(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function mt(e){let t={};for(let n=0;n<e.length;n++){let r=pt(e[n]);for(let e in r)t[e]=r[e]}return t}let G={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},K={common:{diffuse:{value:new V(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new S},alphaMap:{value:null},alphaMapTransform:{value:new S},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new S}},envmap:{envMap:{value:null},envMapRotation:{value:new S},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new S}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new S}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new S},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new S},normalScale:{value:new x(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new S},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new S}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new S}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new S}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new V(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new S},alphaTest:{value:0},uvTransform:{value:new S}},sprite:{diffuse:{value:new V(16777215)},opacity:{value:1},center:{value:new x(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new S},alphaMap:{value:null},alphaMapTransform:{value:new S},alphaTest:{value:0}}},ht={basic:{uniforms:mt([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:mt([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new V(0)}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:mt([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:mt([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:mt([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new V(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:mt([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:mt([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:mt([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:mt([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:mt([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:mt([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new S},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new S}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distanceRGBA:{uniforms:mt([K.common,K.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distanceRGBA_vert,fragmentShader:G.distanceRGBA_frag},shadow:{uniforms:mt([K.lights,K.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};ht.physical={uniforms:mt([ht.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new S},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new S},clearcoatNormalScale:{value:new x(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new S},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new S},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new S},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new S},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new S},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new S},transmissionSamplerSize:{value:new x},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new S},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new S},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new S},anisotropyVector:{value:new x},anisotropyMap:{value:null},anisotropyMapTransform:{value:new S}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};let gt=(1+Math.sqrt(5))/2,_t=1/gt;-gt,-_t,-_t;function vt(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function yt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var bt=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},xt=class extends bt{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:o,endingEnd:o}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case s:i=e,o=2*t-n;break;case c:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case s:a=e,l=2*n-t;break;case c:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let u=(n-t)*.5,d=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=i*d,this._offsetNext=a*d}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},St=class extends bt{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ct=class extends bt{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wt=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vt(t,this.TimeBufferType),this.values=vt(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vt(e.times,Array),values:vt(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ct(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new St(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xt(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case r:t=this.InterpolantFactoryMethodDiscrete;break;case i:t=this.InterpolantFactoryMethodLinear;break;case a:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return r;case this.InterpolantFactoryMethodLinear:return i;case this.InterpolantFactoryMethodSmooth:return a}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&yt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===a,i=e.length-1,o=1;for(let a=1;a<i;++a){let i=!1,s=e[a];if(s!==e[a+1]&&(a!==1||s!==e[0]))if(r)i=!0;else{let e=a*n,r=e-n,o=e+n;for(let a=0;a!==n;++a){let n=t[e+a];if(n!==t[r+a]||n!==t[o+a]){i=!0;break}}}if(i){if(a!==o){e[o]=e[a];let r=a*n,i=o*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++o}}if(i>0){e[o]=e[i];for(let e=i*n,r=o*n,a=0;a!==n;++a)t[r+a]=t[e+a];++o}return o===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,o),this.values=t.slice(0,o*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};wt.prototype.TimeBufferType=Float32Array,wt.prototype.ValueBufferType=Float32Array,wt.prototype.DefaultInterpolation=i;var Tt=class extends wt{constructor(e,t,n){super(e,t,n)}};Tt.prototype.ValueTypeName=`bool`,Tt.prototype.ValueBufferType=Array,Tt.prototype.DefaultInterpolation=r,Tt.prototype.InterpolantFactoryMethodLinear=void 0,Tt.prototype.InterpolantFactoryMethodSmooth=void 0;var Et=class extends wt{};Et.prototype.ValueTypeName=`color`;var Dt=class extends wt{};Dt.prototype.ValueTypeName=`number`;var Ot=class extends bt{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)R.slerpFlat(i,0,a,c-o,a,c,s);return i}},kt=class extends wt{InterpolantFactoryMethodLinear(e){return new Ot(this.times,this.values,this.getValueSize(),e)}};kt.prototype.ValueTypeName=`quaternion`,kt.prototype.InterpolantFactoryMethodSmooth=void 0;var At=class extends wt{constructor(e,t,n){super(e,t,n)}};At.prototype.ValueTypeName=`string`,At.prototype.ValueBufferType=Array,At.prototype.DefaultInterpolation=r,At.prototype.InterpolantFactoryMethodLinear=void 0,At.prototype.InterpolantFactoryMethodSmooth=void 0;var jt=class extends wt{};jt.prototype.ValueTypeName=`vector`;let Mt=RegExp(`[\\[\\]\\.:\\/]`,`g`),Nt=RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),Pt=[`material`,`materials`,`bones`,`map`];var Ft=class{constructor(e,t,n){let r=n||q.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},q=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Mt,``)}static parseTrackName(e){let t=Nt.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Pt.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};q.Composite=Ft,q.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},q.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},q.prototype.GetterByBindingType=[q.prototype._getValue_direct,q.prototype._getValue_array,q.prototype._getValue_arrayElement,q.prototype._getValue_toArray],q.prototype.SetterByBindingTypeAndVersioning=[[q.prototype._setValue_direct,q.prototype._setValue_direct_setNeedsUpdate,q.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[q.prototype._setValue_array,q.prototype._setValue_array_setNeedsUpdate,q.prototype._setValue_array_setMatrixWorldNeedsUpdate],[q.prototype._setValue_arrayElement,q.prototype._setValue_arrayElement_setNeedsUpdate,q.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[q.prototype._setValue_fromArray,q.prototype._setValue_fromArray_setNeedsUpdate,q.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`170`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`170`);let It=Math.PI/180;function Lt(e){let t=e.m.geometry.index.array,n=new Float32Array(t.length),r=e.repos,i=new z,a=i.clone(),o=i.clone(),s=i.clone(),c=0;for(let l=0;l<t.length;l+=3)for(let u=0;u<3;u++){o.fromArray(r,3*t[l+u]),i.fromArray(r,3*t[l+(u+1)%3]).sub(o),a.fromArray(r,3*t[l+(u+2)%3]).sub(o);let d=s.crossVectors(i,a).length();if(u===0&&e.reposN){let n=3*t[l];c+=s.x*e.reposN[n]+s.y*e.reposN[n+1]+s.z*e.reposN[n+2]}d>1e-10&&(n[l+u]=Math.atan2(d,i.dot(a))/d)}if(c<0)for(let e=0;e<n.length;e++)n[e]*=-1;return n}function Rt(e,t,n){let r=e.m.geometry.index.array,i=e.W,a=e.NW;a.fill(0);for(let e=0;e<r.length;e+=3){let n=3*r[e],o=3*r[e+1],s=3*r[e+2],c=i[o]-i[n],l=i[o+1]-i[n+1],u=i[o+2]-i[n+2],d=i[s]-i[n],f=i[s+1]-i[n+1],p=i[s+2]-i[n+2],m=l*p-u*f,h=u*d-c*p,g=c*f-l*d;for(let n=e;n<e+3;n++){let e=3*r[n],i=t[n];a[e]+=i*m,a[e+1]+=i*h,a[e+2]+=i*g}}for(let t=0;t<a.length;t+=3){let r=Math.sqrt(a[t]**2+a[t+1]**2+a[t+2]**2),i=Math.min(1,n),o=r>1e-7?i*i*(3-2*i):0,s=o?o/r:0;for(let n=t;n<t+3;n++)a[n]=a[n]*s+e.reposN[n]*(1-o);if(o>0&&o<1){let e=Math.sqrt(a[t]**2+a[t+1]**2+a[t+2]**2)||1;for(let n=t;n<t+3;n++)a[n]/=e}}}function zt(e,t,n,r=!1){let i=e.m.geometry.index.array,a=e.W.length,o=new Uint8Array(e.nv),s=[],c=[],l=t.BYTES_PER_ELEMENT===1,u=Math.cos(8*It),d=32767**2*u;for(let e=r?0:a;e<t.length;e+=a)for(let n=0;n<a;n+=3){let r=n+e,i=r-a+(e===0?t.length:0),s=t[r]*t[i]+t[r+1]*t[i+1]+t[r+2]*t[i+2];if(l){let e=t[r]**2+t[r+1]**2+t[r+2]**2,a=t[i]**2+t[i+1]**2+t[i+2]**2;(s<=0||s*s<u*u*e*a)&&(o[n/3]=1)}else s<d&&(o[n/3]=1)}for(let e=0;e<o.length;e++)o[e]&&s.push(3*e);for(let e=0;e<i.length;e++)if(o[i[e]]){let t=e-e%3;c.push(3*i[e],3*i[t+(e+1)%3],3*i[t+(e+2)%3],n[e])}return{indices:Uint32Array.from(s),coins:Float32Array.from(c)}}function Bt(e,t,n,r,{indices:i,coins:a}){for(let e=0;e<i.length;e++){let n=i[e];t[n]=t[n+1]=t[n+2]=0}for(let n=0;n<a.length;n+=4){let r=a[n]|0,i=a[n+1]|0,o=a[n+2]|0,s=a[n+3],c=e[i]-e[r],l=e[i+1]-e[r+1],u=e[i+2]-e[r+2],d=e[o]-e[r],f=e[o+1]-e[r+1],p=e[o+2]-e[r+2];t[r]+=(l*p-u*f)*s,t[r+1]+=(u*d-c*p)*s,t[r+2]+=(c*f-l*d)*s}for(let e=0;e<i.length;e++){let a=i[e],o=Math.sqrt(t[a]**2+t[a+1]**2+t[a+2]**2),s=o>1e-7?r:0;for(let e=a;e<a+3;e++)t[e]=t[e]*(s?s/o:0)+(1-s)*n[e]}}function Vt(e,t,n,r=-1,i){let a=t-1,o=Math.min(n?a:a-1,Math.floor(e)),s=e-o,c=o,l=c===a?0:c+1,u=c===r?c:c?c-1:n?a:0,d=l===r?l:l<a?l+1:n?0:l,f=i?i[l]-i[c]:1,p=s*(1-s)**2,m=-s*s*(1-s),h=0,g=0,_=1-s*s*(3-2*s);if(u!==c){let e=i?(i[c]-i[u])/f:1,t=1/(e*(1+e));h=-p*t,_+=p*(1/e-1),l===r&&(h+=m*t,_-=m*(1+1/e))}else(c!==r||l===d)&&(_-=p);if(d!==l){let e=i?(i[d]-i[l])/f:1,t=1/(e*(1+e));g=m*t,_-=m*e/(1+e),c===r&&(g-=p*t,_-=p*(1+1/(1+e)))}else(l!==r||c===u)&&(_-=m);return{p:u,a:c,b:l,q:d,wp:h,wa:_,wb:1-h-_-g,wq:g}}function Ht({W:e,NW:t,repos:n,reposN:r},{positions:i,normalesPose:a,plis:o,boucle:s,origine:c=0,pasLocal:l=0},u,d){if(u===c){e.set(n),t.set(r);return}let f=e.length,p=d||Vt(u,i.length/f,s),{wp:m,wa:h,wb:g,wq:_}=p,v=p.a*f,y=p.b*f,b=p.p*f,x=p.q*f;if(l)for(let t=0;t<f;t++)e[t]=n[t]+l*(m*i[b+t]+h*i[v+t]+g*i[y+t]+_*i[x+t]);else for(let t=0;t<f;t++)e[t]=m*i[b+t]+h*i[v+t]+g*i[y+t]+_*i[x+t];let S=Math.abs(u-c),C=S<1?S*S*(3-2*S):1,w=C/(l?127:32767);if(C===1)for(let e=0;e<f;e++)t[e]=(m*a[b+e]+h*a[v+e]+g*a[y+e]+_*a[x+e])*w;else for(let e=0;e<f;e++){let n=m*a[b+e]+h*a[v+e]+g*a[y+e]+_*a[x+e];t[e]=n*w+(1-C)*r[e]}Bt(e,t,r,C,o)}let Ut=Math.PI/180;function Wt(e,t){let n=Math.min(e.length-2,Math.floor(t)),r=t-n,i=e[n],a=e[n+1],o=(a-(e[n-1]??2*i-a))/2,s=((e[n+2]??2*a-i)-i)/2;return i+r*(o+r*(3*(a-i)-2*o-s+r*(o+s-2*(a-i))))}let Gt=[0,-.2,0,.4,1,1.9,3,4,4.2,3.4,1.6,-.9,-3.3,-5.7,-8];function Kt(e,t){if(!t)return[];let n=e.axeGenou,r=t*Ut,i=r*2/3,a=new z(0,1,0).addScaledVector(n,-n.y).normalize(),o=a.clone().multiplyScalar(-.028).addScaledVector(n.clone().cross(a),.041),s=e.tub.clone().sub(e.genou),c=o.clone().sub(s).applyAxisAngle(n,r-Wt(Gt,Math.min(Gt.length-1,t/10))*Ut).add(s.applyAxisAngle(n,r)).sub(o.clone().applyAxisAngle(n,i)),l=e.genou.clone().addScaledVector(c,.5).addScaledVector(n.clone().cross(c),.5/Math.tan(i/2));return[{id:`genou`,niveau:1,pivot:e.genou,axe:n,angle:r},{id:`genou`,pour:`patella`,niveau:1,pivot:l,axe:n,angle:i}]}function qt(e,t){if(e?.nv!==t.n||!e.m.geometry.index)return!1;let n=2166136261;for(let t of e.m.geometry.index.array)n=Math.imul(n^t,16777619);if(n>>>0!==t.h)return!1;let r=Math.ceil(e.nv/11);return t.sample.length===33&&t.sample.every((t,n)=>Math.abs(e.repos[3*Math.floor(n/3)*r+n%3]*1e5-t)<2)}function Jt(e,t,n=!1){if(!e)return null;try{let r=new DataView(e),i=e.byteLength-4,a=2166136261,o=new Uint8Array(e,0,i);for(let e=0;e<i;e++)a=Math.imul(a^o[e],16777619);if(a>>>0!==r.getUint32(i,!0))return null;let s=r.getUint32(0,!0);if(s>256e3||s%4)return null;let c=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,s)));if(c.version!==1||c.meshes.length!==17)return null;let l={},u=new Map;for(let e of[`genou`,`axeGenou`,`tub`]){let t=c.axes[e];if(t.length!==3||!t.every(Number.isFinite))return null;l[e]=new z(...t)}let d=s+4;for(let n of c.meshes){let r=t.liste.find(e=>e.m.userData.base===n.base);if(!qt(r,n)||!n.modes.length||n.modes.length>28)return null;let i=[];for(let[t,...a]of n.modes){if(![1,2].includes(t)||a.length!==28||!a.every(Number.isFinite))return null;d+=d%2;let n=new(t===1?Int8Array:Int16Array)(e,d,r.repos.length);d+=n.byteLength,i.push({valeurs:n,courbe:[0,...a]})}let a=[];for(let e=0;e<r.nv;e++)(r.ventre==null||Math.abs(r.kv[e]-r.ventre)<=1)&&a.push(3*e);u.set(r,{modes:i,indices:a,poids:Lt(r)})}if(d!==i||u.size!==c.meshes.length)return null;if(n){let e=[];for(let[t,n]of u){let r=t.W.length,i=new Float32Array(29*r),a=new Int16Array(29*r);for(let e=0;e<=28;e++){t.W.set(t.repos);for(let{valeurs:i,courbe:a}of n.modes){let n=a[e];for(let e=0;e<r;e++)t.W[e]+=i[e]*n}Rt(t,n.poids,1),i.set(t.W,e*r);for(let n=0;n<r;n++)a[e*r+n]=Math.round(t.NW[n]*32767)}let o=zt(t,a,n.poids);e.push({x:t,indices:n.indices,positions:i,normalesPose:a,plis:o})}return{axes:l,tables:e}}return Yt(l,u)}catch{return null}}function Yt(e,t){return{operations:t=>Kt(e,Math.max(0,Math.min(140,t))),ancre(e){let n=t.get(e)?.indices;if(!n?.length)return null;let r=new z;for(let t of n)r.x+=e.W[t],r.y+=e.W[t+1],r.z+=e.W[t+2];return r.multiplyScalar(1/n.length)},poser(e,n){let r=t.get(e);if(!r)return!1;let i=Math.min(28,Math.max(0,n/5));if(r.positions)return Ht(e,r,i),!0;let a=e.W;if(a.set(e.repos),i===0)e.NW.set(e.reposN);else{for(let{valeurs:e,courbe:t}of r.modes){let n=Wt(t,i);for(let t=0;t<a.length;t++)a[t]+=e[t]*n}Rt(e,r.poids,i)}return!0}}}let Xt=.02;function Zt(e){return{points:e,arbre:null}}function Qt(e,t,n){let r=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0];for(let a=t;a<n;++a){let{x:t,y:n,z:o}=e[a];r[0]=Math.min(r[0],t),i[0]=Math.max(i[0],t),r[1]=Math.min(r[1],n),i[1]=Math.max(i[1],n),r[2]=Math.min(r[2],o),i[2]=Math.max(i[2],o)}let a={min:r,max:i,debut:t,fin:n,gauche:null,droite:null,cle:`x`,seuil:0};if(n-t<=16)return a;let o=0;for(let e=1;e<3;e++)i[e]-r[e]>i[o]-r[o]&&(o=e);if(i[o]-r[o]<1e-10)return a;let s=a.cle=[`x`,`y`,`z`][o],c=a.seuil=(r[o]+i[o])*.5,l=t;for(let r=t;r<n;r++){if(e[r][s]>=c)continue;let t=e[l];e[l++]=e[r],e[r]=t}return a.gauche=Qt(e,t,l),a.droite=Qt(e,l,n),a}function $t(e,t,n){let{p:r,points:i}=e,{min:a,max:o}=t,s=Math.max(a[0]-r.x,0,r.x-o[0]),c=Math.max(a[1]-r.y,0,r.y-o[1]),l=Math.max(a[2]-r.z,0,r.z-o[2]);if(s*s+c*c+l*l>=n||n>=.12**2&&(a[0]>e.x1||o[0]<e.x0||a[1]>e.y1||o[1]<e.y0||a[2]>e.z1||o[2]<e.z0))return n;if(t.gauche){let i=r[t.cle]<t.seuil;return n=$t(e,i?t.gauche:t.droite,n),$t(e,i?t.droite:t.gauche,n)}for(let a=t.debut;a<t.fin;a++){let t=i[a],o=t.x-r.x,s=t.y-r.y,c=t.z-r.z,l=o*o+s*s+c*c;l>=n||l>=.12**2&&(Math.abs(Math.floor(t.x/Xt)-e.x)>6||Math.abs(Math.floor(t.y/Xt)-e.y)>6||Math.abs(Math.floor(t.z/Xt)-e.z)>6)||(n=l)}return n}function en(e,t,n=1/0){e.arbre||=(e.points=e.points.slice(),Qt(e.points,0,e.points.length));let r=Math.floor(t.x/Xt),i=Math.floor(t.y/Xt),a=Math.floor(t.z/Xt),o=$t({p:t,points:e.points,x:r,y:i,z:a,x0:(r-6)*Xt-1e-10,x1:(r+7)*Xt+1e-10,y0:(i-6)*Xt-1e-10,y1:(i+7)*Xt+1e-10,z0:(a-6)*Xt-1e-10,z1:(a+7)*Xt+1e-10},e.arbre,n*n);return o===1/0?.14:Math.sqrt(o)}let tn=.001,nn=(e,t)=>{let n=.75*t;return e<=n?e:n+(t-n)*(1-Math.exp(-(e-n)/(t-n)))},J=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},rn=(e,t)=>J(.2,.8,t/(t+e+1e-9)),an=new z;function on(e){let t=e.geometry,n=t.attributes.position,r=t.index,i=new z,a=[];e.updateWorldMatrix(!0,!1);for(let t=0;t<n.count;t++)a.push(i.fromBufferAttribute(n,t).applyMatrix4(e.matrixWorld).clone());let o=(r?r.count:n.count)/3;for(let e=0;e<o;e++){let t=a[r?r.getX(e*3):e*3],n=a[r?r.getX(e*3+1):e*3+1],i=a[r?r.getX(e*3+2):e*3+2];t&&n&&i&&a.push(new z((t.x+n.x+i.x)/3,(t.y+n.y+i.y)/3,(t.z+n.z+i.z)/3))}return a}function Y(e,t,n,r,i,a,o,s){let c=Math.cos(s),l=Math.sin(s),u=n-a.x,d=r-a.y,f=i-a.z,p=o.x*u+o.y*d+o.z*f;e[t]=a.x+u*c+(o.y*f-o.z*d)*l+o.x*p*(1-c),e[t+1]=a.y+d*c+(o.z*u-o.x*f)*l+o.y*p*(1-c),e[t+2]=a.z+f*c+(o.x*d-o.y*u)*l+o.z*p*(1-c)}function sn(e,t,n,r,i,a,o,s,c,l,u,d){let f=Math.cos(d),p=Math.sin(d),m=1-f,h=r-l.x,g=i-l.y,_=a-l.z,v=(u.x*h+u.y*g+u.z*_)*m,y=(u.x*o+u.y*s+u.z*c)*m;e[n]=l.x+h*f+(u.y*_-u.z*g)*p+u.x*v,e[n+1]=l.y+g*f+(u.z*h-u.x*_)*p+u.y*v,e[n+2]=l.z+_*f+(u.x*g-u.y*h)*p+u.z*v,t[n]=o*f+(u.y*c-u.z*s)*p+u.x*y,t[n+1]=s*f+(u.z*o-u.x*c)*p+u.y*y,t[n+2]=c*f+(u.x*s-u.y*o)*p+u.z*y}function cn(e,t){let n=Array(12);for(let r=0;r<3;r++){for(let i=0;i<3;i++)n[r*3+i]=t[r*3]*e[i]+t[r*3+1]*e[3+i]+t[r*3+2]*e[6+i];n[9+r]=t[r*3]*e[9]+t[r*3+1]*e[10]+t[r*3+2]*e[11]+t[9+r]}return n}function ln(e){let t=[e[0],e[3],e[6],e[1],e[4],e[7],e[2],e[5],e[8]];return t.push(-(t[0]*e[9]+t[1]*e[10]+t[2]*e[11]),-(t[3]*e[9]+t[4]*e[10]+t[5]*e[11]),-(t[6]*e[9]+t[7]*e[10]+t[8]*e[11])),t}let un=[1,0,0,0,1,0,0,0,1,0,0,0];function dn(e){let t=Math.cos(e.angle),n=Math.sin(e.angle),r=1-t,{x:i,y:a,z:o}=e.axe,s=e.pivot,c=[t+i*i*r,i*a*r-o*n,i*o*r+a*n,a*i*r+o*n,t+a*a*r,a*o*r-i*n,o*i*r-a*n,o*a*r+i*n,t+o*o*r];return c.push(s.x-(c[0]*s.x+c[1]*s.y+c[2]*s.z),s.y-(c[3]*s.x+c[4]*s.y+c[5]*s.z),s.z-(c[6]*s.x+c[7]*s.y+c[8]*s.z)),c}function fn(e,t,n,r,i,a,o){let s=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=2*(c*o-l*a),f=2*(l*i-s*o),p=2*(s*a-c*i);e[t]=i+u*d+(c*p-l*f),e[t+1]=a+u*f+(l*d-s*p),e[t+2]=o+u*p+(s*f-c*d)}function pn(e,t,n,r,i,a,o,s,c,l){let u=Math.sin(r/2),d=n.x*u,f=n.y*u,p=n.z*u,m=Math.cos(r/2),h=a*l-o*c,g=o*s-i*l,_=i*c-a*s,v=1+i*s+a*c+o*l;v<1e-5&&(h=n.x,g=n.y,_=n.z,v=0);let y=1/Math.hypot(h,g,_,v);h*=y,g*=y,_*=y,v*=y,e[t]=v*d+h*m+g*p-_*f,e[t+1]=v*f-h*p+g*m+_*d,e[t+2]=v*p+h*f-g*d+_*m,e[t+3]=v*m-h*d-g*f-_*p}function mn(e,t,n,r,i,a,o,s,c,l,u,d,f=1){let p=0,m=0,h=0,g=1;if(r){let e=Math.sin(r/2);p=n.x*e,m=n.y*e,h=n.z*e,g=Math.cos(r/2)}if(a){let e=Math.sin(a/2),t=i.x*e,n=i.y*e,r=i.z*e,o=Math.cos(a/2),s=o*p+t*g+n*h-r*m,c=o*m-t*h+n*g+r*p,l=o*h+t*m-n*p+r*g,u=o*g-t*p-n*m-r*h;p=s,m=c,h=l,g=u}let _=2*(m*c-h*s),v=2*(h*o-p*c),y=2*(p*s-m*o),b=o+g*_+(m*y-h*v),x=s+g*v+(h*_-p*y),S=c+g*y+(p*v-m*_);if(f<1){l=b+(l-b)*f,u=x+(u-x)*f,d=S+(d-S)*f;let e=1/(Math.hypot(l,u,d)||1);l*=e,u*=e,d*=e}let C=x*d-S*u,w=S*l-b*d,T=b*u-x*l,E=1+b*l+x*u+S*d;E<1e-5&&(C=i.x,w=i.y,T=i.z,E=0);let D=1/Math.hypot(C,w,T,E);C*=D,w*=D,T*=D,E*=D,e[t]=E*p+C*g+w*h-T*m,e[t+1]=E*m-C*h+w*g+T*p,e[t+2]=E*h+C*m-w*p+T*g,e[t+3]=E*g-C*p-w*m-T*h}function hn(e){let t=e[0]+e[4]+e[8],n,r,i,a;if(t>0){let o=Math.sqrt(t+1)*2;a=o/4,n=(e[7]-e[5])/o,r=(e[2]-e[6])/o,i=(e[3]-e[1])/o}else if(e[0]>e[4]&&e[0]>e[8]){let t=Math.sqrt(1+e[0]-e[4]-e[8])*2;a=(e[7]-e[5])/t,n=t/4,r=(e[1]+e[3])/t,i=(e[2]+e[6])/t}else if(e[4]>e[8]){let t=Math.sqrt(1+e[4]-e[0]-e[8])*2;a=(e[2]-e[6])/t,n=(e[1]+e[3])/t,r=t/4,i=(e[5]+e[7])/t}else{let t=Math.sqrt(1+e[8]-e[0]-e[4])*2;a=(e[3]-e[1])/t,n=(e[2]+e[6])/t,r=(e[5]+e[7])/t,i=t/4}a<0&&(n=-n,r=-r,i=-i,a=-a);let o=Math.hypot(n,r,i);return o<1e-9?null:{axe:new z(n/o,r/o,i/o),angle:2*Math.atan2(o,a)}}var gn=class{constructor(e,t=.003,n=.009,r=!1){let i=e.geometry,a=i.attributes.position,o=i.attributes.normal,s=i.index;e.updateWorldMatrix(!0,!1);let c=e.matrixWorld,l=new S().getNormalMatrix(c),u=new z,d=a.count,f=new Float32Array(d*3),p=new Float32Array(d*3),m=[1e9,1e9,1e9],h=[-1e9,-1e9,-1e9];for(let e=0;e<d;e++)u.fromBufferAttribute(a,e).applyMatrix4(c),f[e*3]=u.x,f[e*3+1]=u.y,f[e*3+2]=u.z,m[0]=Math.min(m[0],u.x),m[1]=Math.min(m[1],u.y),m[2]=Math.min(m[2],u.z),h[0]=Math.max(h[0],u.x),h[1]=Math.max(h[1],u.y),h[2]=Math.max(h[2],u.z),o&&(u.fromBufferAttribute(o,e).applyMatrix3(l).normalize(),p[e*3]=u.x,p[e*3+1]=u.y,p[e*3+2]=u.z);let g=.02;this.pas=t,this.ox=m[0]-g,this.oy=m[1]-g,this.oz=m[2]-g;let _=this.nx=Math.ceil((h[0]-m[0]+2*g)/t)+1,v=this.ny=Math.ceil((h[1]-m[1]+2*g)/t)+1,y=this.nz=Math.ceil((h[2]-m[2]+2*g)/t)+1;this.min=new z(this.ox,this.oy,this.oz),this.max=new z(this.ox+(_-1)*t,this.oy+(v-1)*t,this.oz+(y-1)*t);let b=_*v*y,x=new Float32Array(b).fill(1/0),C=new Int8Array(b),w=n*n,T=(s?s.count:d)/3;for(let e=0;e<T;e++){let r=(s?s.getX(e*3):e*3)*3,i=(s?s.getX(e*3+1):e*3+1)*3,a=(s?s.getX(e*3+2):e*3+2)*3,c=f[r],l=f[r+1],u=f[r+2],d=f[i],m=f[i+1],h=f[i+2],g=f[a],b=f[a+1],S=f[a+2],T=d-c,E=m-l,D=h-u,O=g-c,k=b-l,A=S-u,j=E*A-D*k,M=D*O-T*A,N=T*k-E*O,P=Math.max(0,Math.floor((Math.min(c,d,g)-n-this.ox)/t)),F=Math.min(_-1,Math.ceil((Math.max(c,d,g)+n-this.ox)/t)),I=Math.max(0,Math.floor((Math.min(l,m,b)-n-this.oy)/t)),ee=Math.min(v-1,Math.ceil((Math.max(l,m,b)+n-this.oy)/t)),te=Math.max(0,Math.floor((Math.min(u,h,S)-n-this.oz)/t)),ne=Math.min(y-1,Math.ceil((Math.max(u,h,S)+n-this.oz)/t));for(let e=te;e<=ne;e++)for(let n=I;n<=ee;n++)for(let s=P;s<=F;s++){let f=this.ox+s*t,y=this.oy+n*t,P=this.oz+e*t,F=f-c,I=y-l,ee=P-u,te=T*F+E*I+D*ee,ne=O*F+k*I+A*ee,L=1,R=0,z=0;if(!(te<=0&&ne<=0)){let e=f-d,t=y-m,n=P-h,r=T*e+E*t+D*n,i=O*e+k*t+A*n;if(r>=0&&i<=r)L=0,R=1;else{let e=te*i-r*ne;if(e<=0&&te>=0&&r<=0)R=te/(te-r),L=1-R;else{let t=f-g,n=y-b,a=P-S,o=T*t+E*n+D*a,s=O*t+k*n+A*a;if(s>=0&&o<=s)L=0,z=1;else{let t=o*ne-te*s;if(t<=0&&ne>=0&&s<=0)z=ne/(ne-s),L=1-z;else{let n=r*s-o*i;if(n<=0&&i-r>=0&&o-s>=0)z=(i-r)/(i-r+(o-s)),R=1-z,L=0;else{let r=1/(n+t+e);R=t*r,z=e*r,L=1-R-z}}}}}}let re=L*c+R*d+z*g,ie=L*l+R*m+z*b,ae=L*u+R*h+z*S,oe=f-re,B=y-ie,se=P-ae,ce=oe*oe+B*B+se*se;if(ce>w)continue;let le=s+n*_+e*_*v;if(ce>=x[le])continue;let ue=j,de=M,fe=N;o&&(ue=L*p[r]+R*p[i]+z*p[a],de=L*p[r+1]+R*p[i+1]+z*p[a+1],fe=L*p[r+2]+R*p[i+2]+z*p[a+2]),x[le]=ce,C[le]=oe*ue+B*de+se*fe<0?-1:1}}let E=this.D=new Float32Array(b);for(let e=0;e<b;e++)E[e]=x[e]<1/0?C[e]*Math.sqrt(x[e]):1/0;let D=_*v,O=[-1,1,-_,_,-D,D],k=(e,n,r,i)=>{if(x[e]<1/0)return;let a=Math.abs(E[e]),o=E[e];for(let s=0;s<6;s++){if(s===0&&!n||s===1&&n===_-1||s===2&&!r||s===3&&r===v-1||s===4&&!i||s===5&&i===y-1)continue;let c=E[e+O[s]],l=Math.abs(c)+t;l<a&&(a=l,o=c<0?-l:l)}E[e]=o},A=(e,n,r,i)=>{if(x[e]<1/0)return;let a=1/0,o=1/0,s=1/0,c=1,l=1,u=1,d;if(n>0&&Math.abs(d=E[e-1])<a&&(a=Math.abs(d),c=d<0?-1:1),n<_-1&&Math.abs(d=E[e+1])<a&&(a=Math.abs(d),c=d<0?-1:1),r>0&&Math.abs(d=E[e-_])<o&&(o=Math.abs(d),l=d<0?-1:1),r<v-1&&Math.abs(d=E[e+_])<o&&(o=Math.abs(d),l=d<0?-1:1),i>0&&Math.abs(d=E[e-D])<s&&(s=Math.abs(d),u=d<0?-1:1),i<y-1&&Math.abs(d=E[e+D])<s&&(s=Math.abs(d),u=d<0?-1:1),a>o&&(d=a,a=o,o=d,d=c,c=l,l=d),o>s&&(d=o,o=s,s=d,l=u),a>o&&(d=a,a=o,o=d,c=l),a===1/0)return;let f=a+t;if(f>o&&(f=(a+o+Math.sqrt(Math.max(0,2*t*t-(a-o)*(a-o))))/2,f>s)){let e=a+o+s;f=(e+Math.sqrt(Math.max(0,e*e-3*(a*a+o*o+s*s-t*t))))/3}f<Math.abs(E[e])&&(E[e]=c*f)};if(r)for(let e=0;e<2;e++)for(let e=0;e<8;e++){let t=e&1?-1:1,n=e&2?-1:1,r=e&4?-1:1;for(let e=0;e<y;e++){let i=r>0?e:y-1-e;for(let e=0;e<v;e++){let r=n>0?e:v-1-e;for(let e=0;e<_;e++){let n=t>0?e:_-1-e;A(n+r*_+i*D,n,r,i)}}}}else for(let e=0;e<2;e++){for(let e=0,t=0;e<y;e++)for(let n=0;n<v;n++)for(let r=0;r<_;r++,t++)k(t,r,n,e);for(let e=y-1,t=b-1;e>=0;e--)for(let n=v-1;n>=0;n--)for(let r=_-1;r>=0;r--,t--)k(t,r,n,e)}for(let e=0;e<b;e++)E[e]=Math.max(-.05,Math.min(.05,E[e]));let j=new Float32Array(b),M=(e,t,n,r,i)=>{for(let a=0,o=0;a<y;a++)for(let s=0;s<v;s++)for(let c=0;c<_;c++,o++){let l=i===0?c:i===1?s:a;t[o]=(e[l>0?o-n:o]+2*e[o]+e[l<r-1?o+n:o])/4}};for(let e=0;e<2;e++)M(E,j,1,_,0),M(j,E,_,v,1),M(E,j,D,y,2),E.set(j)}lire(e,t,n,r){let i=(e-this.ox)/this.pas,a=(t-this.oy)/this.pas,o=(n-this.oz)/this.pas;if(!(i>=0&&a>=0&&o>=0&&i<this.nx-1&&a<this.ny-1&&o<this.nz-1))return .05;let s=i|0,c=a|0,l=o|0,u=i-s,d=a-c,f=o-l,p=this.D,m=this.nx,h=m*this.ny,g=s+c*m+l*h,_=p[g],v=p[g+1],y=p[g+m],b=p[g+m+1],x=p[g+h],S=p[g+h+1],C=p[g+h+m],w=p[g+h+m+1],T=_+(v-_)*u,E=y+(b-y)*u,D=x+(S-x)*u,O=C+(w-C)*u,k=T+(E-T)*d,A=D+(O-D)*d;return r&&(r[0]=((v-_)*(1-d)+(b-y)*d)*(1-f)+((S-x)*(1-d)+(w-C)*d)*f,r[1]=(E-T)*(1-f)+(O-D)*f,r[2]=A-k),k+(A-k)*f}};function _n(e,t,n,r){let i=(e,t)=>e?Array.from({length:t},(n,r)=>e[0]+(e[1]-e[0])*r/(t-1)):[0],a=i(t&&e.charniere,17),o=i(n&&e.torsion,6),s=[];if(e.poses)for(let t of e.poses)s.push(t.filter(e=>e&&e.angle));else for(let e of o)for(let i of a){let a=[];r?a=r(i,e).filter(e=>e.angle):(n&&e&&a.push({id:n.id,niveau:n.niveau,pivot:n.pivot,axe:n.axe,angle:e}),t&&i&&a.push({id:t.id,niveau:t.niveau,pivot:t.pivot,axe:t.axe,angle:i})),s.push(a)}return s}var vn=class{constructor(e,t,n,r={}){if(this.liste=[],r.piste){this.piste=r.piste;for(let n of e){let e=t.find(e=>e.re.test(n.userData.base));if(!e)continue;let r=this.surface(n,e);if(!r)continue;let i=n.geometry.attributes.aTendon;r.centre=new z;let a=0;for(let e=0;e<r.nv;e++)(!i||i.getX(e)<.55)&&(r.centre.x+=r.repos[e*3],r.centre.y+=r.repos[e*3+1],r.centre.z+=r.repos[e*3+2],a++);a?r.centre.divideScalar(a):r.centre.fromArray(r.repos,3*Math.floor(r.nv/2)),this.liste.push(r)}return}this.gonflement=r.gonflement??1,this.contact={plein:.0035,fond:.008,pente:.75,passes:1,sur:.002,jamais:.005};let i=r.articulations||[];this.H=i.find(e=>e.type===`charniere`)||null,this.T=i.find(e=>e.type===`torsion`)||null,this.S=i.find(e=>e.type===`rotule`)||null,this.oS=this.mS=null,this.B=i.find(e=>e.type===`ceinture`)||null,this.oB=this.mB=null,this.tous=e,this.opsDe=r.ops||null,this.oHs={},this.mHs={};let a={};for(let[e,t]of Object.entries(n))a[e]=t.flatMap(e=>on(e));let o=this.nuages={};for(let e of Object.keys(a))o[e]=Zt(a[e]);if(this.T&&(this.fixes=Zt(Object.keys(a).filter(e=>+e<this.T.niveau).flatMap(e=>a[e])),this.mobiles=Zt(Object.keys(a).filter(e=>+e>=this.T.niveau).flatMap(e=>a[e]))),this.H){let e=a[this.H.niveau]||[],n=new z;for(let t of e)n.add(t);n.divideScalar(Math.max(1,e.length));let r=this.H.axe.clone().normalize();this.H.axe=r;let i=this.H.distal?this.H.distal.clone():n.sub(this.H.pivot);this.H.distal=i.addScaledVector(r,-i.dot(r)).normalize(),t.some(e=>e.proche)&&(this.fixesH=Zt(Object.keys(a).filter(e=>+e<this.H.niveau).flatMap(e=>a[e])),this.mobilesH=Zt(Object.keys(a).filter(e=>+e>=this.H.niveau).flatMap(e=>a[e])))}if(this.T){this.T.axe=this.T.axe.clone().normalize();let e=Object.keys(a).filter(e=>+e>=this.T.niveau).flatMap(e=>a[e]),t=new z;for(let n of e)t.add(n);t.divideScalar(Math.max(1,e.length)),this.T.sens=t.sub(this.T.pivot).dot(this.T.axe)<0?-1:1}if(this.S){let e=this.S,t=a[e.niveau]||[],n=new z;for(let e of t)n.add(e);n.divideScalar(Math.max(1,t.length)),e.distal=(e.distal?e.distal.clone():n.sub(e.pivot)).normalize(),this.fixesS=Zt(Object.keys(a).filter(t=>+t<e.niveau).flatMap(e=>a[e])),this.mobilesS=Zt(Object.keys(a).filter(t=>+t>=e.niveau).flatMap(e=>a[e]))}if(this.B&&(this.S&&(this.fixesSB=Zt(Object.keys(a).filter(e=>+e>=this.B.niveau&&+e<this.S.niveau).flatMap(e=>a[e]))),this.fixesB=Zt(Object.keys(a).filter(e=>+e<this.B.niveau).flatMap(e=>a[e])),this.mobilesB=Zt(Object.keys(a).filter(e=>+e>=this.B.niveau).flatMap(e=>a[e]))),this.champs=[],r.collision)for(let[e,t]of Object.entries(n))for(let n of t)r.collision.test(n.userData.name||n.name)&&this.champs.push({niveau:+e,nom:n.userData.name||n.name,champ:new gn(n,.003,.009,!!r.champLoin)});for(let n of[!1,!0])for(let r of e){let e=t.find(e=>e.re.test(r.userData.base));if(!e||!!e.guide!==n)continue;let i=this.preparer(r,e,o);i&&this.liste.push(i)}this.nuages=this.fixes=this.mobiles=this.fixesH=this.mobilesH=null,this.fixesS=this.fixesSB=this.mobilesS=this.fixesB=this.mobilesB=null,this.tous=null,this.calibrer(r.amplitudes),this.opsDe=null;for(let e of this.liste){e.guide&&(e.guide.porteur=!0);let t=(e,t)=>!t||e===1;e.rigide=!e.trajet&&!e.sat&&!e.col.length&&![`pli`,`main`].includes(e.s.mode)&&t(e.tMin,e.tMax)&&t(e.hMin,e.hMax)&&t(e.sMin,e.sMax)&&t(e.bMin,e.bMax)}}get maillages(){return this.liste.map(e=>e.m)}hauteur(e){let t=this.H;return(e.x-t.pivot.x)*t.distal.x+(e.y-t.pivot.y)*t.distal.y+(e.z-t.pivot.z)*t.distal.z}poidsCharniere(e,t){let n=this.H;if(!n||t.i<n.niveau)return 0;if(t.o>=n.niveau)return 1;let r=t.bande??.012,i=this.hauteur(e);return t.proche?rn(en(this.mobilesH,e),en(this.fixesH,e)):J(-r,r,i)}poidsTorsion(e,t,n){let r=this.T;if(!r||t.i<r.niveau)return 0;let i=r.sens*((e.x-r.pivot.x)*r.axe.x+(e.y-r.pivot.y)*r.axe.y+(e.z-r.pivot.z)*r.axe.z);if(t.tors)return t.tors[0]+(t.tors[1]-t.tors[0])*(t.torsion?J(t.torsion[0],t.torsion[1],i):1);if(t.o>=r.niveau)return 1;if(t.mode===`sommets`)return rn(en(n[t.i],e),en(n[t.o],e));let a=t.torsion||(this.H&&t.o<this.H.niveau?[.02,.2]:null),o=a?J(a[0],a[1],i):1;if(o<=0)return 0;if(t.mode===`rampe`)return o;let s=rn(en(this.mobiles,e),en(this.fixes,e));return Math.min(o,s)}hauteurS(e){let t=this.S;return(e.x-t.pivot.x)*t.distal.x+(e.y-t.pivot.y)*t.distal.y+(e.z-t.pivot.z)*t.distal.z}poidsRotule(e,t){let n=this.S;if(!n||t.i<n.niveau)return 0;if(t.o>=n.niveau)return 1;let r=t.rotule||{},i=r.rampe?J(r.rampe[0],r.rampe[1],this.hauteurS(e)):1;if(r.rampe&&!r.part)return i;let a=en(this.mobilesS,e),o=en(this.fixesSB&&t.o>=this.B.niveau?this.fixesSB:this.fixesS,e),s=r.part||[.2,.8],c=J(s[0],s[1],o/(o+a+1e-9));return r.loin&&(c=Math.max(c,J(r.loin[0],r.loin[1],o))),Math.min(i,c)}poidsCeinture(e,t){let n=this.B;if(!n||t.i<n.niveau)return 0;if(t.o>=n.niveau)return 1;let r=t.ceinture||{},i=en(this.mobilesB,e),a=en(this.fixesB,e),o=r.part||[.2,.8],s=J(o[0],o[1],a/(a+i+1e-9));return r.loin&&(s=Math.max(s,J(r.loin[0],r.loin[1],a))),s}surface(e,t){let n=e.geometry,r=n.attributes.position,i=n.attributes.normal,a=r.count;if(!a)return null;e.updateWorldMatrix(!0,!1);let o=e.matrixWorld.clone(),s=o.clone().invert(),c=new S().getNormalMatrix(o),l=new S().getNormalMatrix(s),u=new Float32Array(a*3),d=new Float32Array(a*3),f=new z,p=new z;for(let e=0;e<a;e++)f.fromBufferAttribute(r,e).applyMatrix4(o).toArray(u,e*3),i&&p.fromBufferAttribute(i,e).applyMatrix3(c).normalize().toArray(d,e*3);n.attributes.aRepos||n.setAttribute(`aRepos`,new nt(u.slice(0),3));let m={m:e,s:t,inv:s.elements,nmi:l.elements,repos:u,reposN:d,nv:a,o:t.o,i:t.i,nor:!!i,sat:t.sat||null,posOrig:r.array.slice(0),norOrig:i?i.array.slice(0):null,W:new Float32Array(a*3),NW:new Float32Array(a*3)};{let e=this.B||this.S||this.H||this.T,t=this.piste?.centre||e?.pivot||new z(u[0],u[1],u[2]),n=0;for(let e=0;e<a;e++)n=Math.max(n,(u[e*3]-t.x)**2+(u[e*3+1]-t.y)**2+(u[e*3+2]-t.z)**2);let r=Math.cbrt(Math.abs(s.determinant()))||1;m.sphere=new Se(t.clone().applyMatrix4(s),(Math.sqrt(n)+(this.piste?.marge??.06)+(this.B&&this.S?this.B.pivot.distanceTo(this.S.pivot):0))*r)}return m}preparer(e,t,n){let r=this.surface(e,t);if(!r)return;let{repos:i,nv:a}=r,o=new z,s=r.wT=new Float32Array(a),c=1,l=0;for(let e=0;e<a;e++){let r=this.poidsTorsion(o.fromArray(i,e*3),t,n);s[e]=r,r<c&&(c=r),r>l&&(l=r)}r.tMin=c,r.tMax=l;let u=!!(this.H&&t.o<this.H.niveau&&t.i>=this.H.niveau),d=!!(this.S&&t.o<this.S.niveau&&t.i>=this.S.niveau&&t.rotule?.mode),f=t.guide?this.preparerSuivi(r,t):t.trajet&&u||d?this.preparerTrajet(r,t,n):!1;if(this.S&&!r.rot&&!r.guide?.rot){let e=r.wS=new Float32Array(a),n=1,s=0;for(let r=0;r<a;r++){let a=this.poidsRotule(o.fromArray(i,r*3),t);e[r]=a,a<n&&(n=a),a>s&&(s=a)}r.sMin=n,r.sMax=s}if(this.B){let e=r.wB=new Float32Array(a),n=1,s=0;for(let r=0;r<a;r++){let a=this.poidsCeinture(o.fromArray(i,r*3),t);e[r]=a,a<n&&(n=a),a>s&&(s=a)}r.bMin=n,r.bMax=s}if(this.B&&f&&r.rot&&t.o<this.B.niveau){let e=r.wB,{jA:t,jB:n}=r.rot,i=1,o=0;for(let s=0;s<a;s++){let a=J(t,n,r.kv[s]);e[s]=a,a<i&&(i=a),a>o&&(o=a)}r.bMin=i,r.bMax=o}if(f)this.B&&(r.wAncreB=r.guide?0:this.poidsCeinture(o.set(r.C0[r.ventre*3],r.C0[r.ventre*3+1],r.C0[r.ventre*3+2]),t));else{let e=r.wH=new Float32Array(a),s=1,c=0;for(let n=0;n<a;n++){let r=this.poidsCharniere(o.fromArray(i,n*3),t);e[n]=r,r<s&&(s=r),r>c&&(c=r)}r.hMin=s,r.hMax=c;let l=0,u=0,d=0;for(let e=0;e<a;e++)l+=i[e*3],u+=i[e*3+1],d+=i[e*3+2];r.centre=new z(l/a,u/a,d/a),r.wCentre=[this.poidsTorsion(r.centre,t,n),this.poidsCharniere(r.centre,t)],this.S&&r.wCentre.push(this.poidsRotule(r.centre,t)),this.B&&(r.wAncreB=this.poidsCeinture(r.centre,t))}if(f&&r.wS&&(r.wAncreS=r.guide?0:this.poidsRotule(o.set(r.C0[r.ventre*3],r.C0[r.ventre*3+1],r.C0[r.ventre*3+2]),t)),f&&t.attache){let e=this.champs.filter(e=>e.niveau===(t.oH??t.o)),n=r.att=new Float32Array(a);for(let r=0;r<a;r++){o.fromArray(i,r*3);let a=1;for(let t of e)a=Math.min(a,t.champ.lire(o.x,o.y,o.z));n[r]=(1-J(.0015,t.attache[2]??.011,a))*(1-J(t.attache[0],t.attache[1],this.hauteur(o)))}}if(f&&r.rot&&r.sansH&&t.rotule.colle){let e=this.champs.filter(e=>e.niveau===this.S.niveau),n=r.attS=new Float32Array(a);for(let r=0;r<a;r++){o.fromArray(i,r*3);let a=1;for(let t of e)a=Math.min(a,t.champ.lire(o.x,o.y,o.z));n[r]=1-J(t.rotule.colle[0],t.rotule.colle[1],a)}}return this.preparerCollisions(r),r}preparerTrajet(e,t,n){let{repos:r,nv:i}=e,a=new z,o=n[t.o],s=n[t.i];if(!o||!s||i<60)return!1;let c=r,l=i;if(t.prolonge){let n=[];for(let r of this.tous){if(r===e.m||!t.prolonge.test(r.userData.base))continue;let i=r.geometry.attributes.position;r.updateWorldMatrix(!0,!1);for(let e=0;e<i.count;e++)a.fromBufferAttribute(i,e).applyMatrix4(r.matrixWorld),n.push(a.x,a.y,a.z)}n.length&&(c=new Float32Array(i*3+n.length),c.set(r),c.set(n,i*3),l=c.length/3)}let u=0,d=0,f=0;for(let e=0;e<l;e++)u+=c[e*3],d+=c[e*3+1],f+=c[e*3+2];let p=new z(u/l,d/l,f/l),m=0,h=0,g=0,_=0,v=0,y=0;for(let e=0;e<l;e++){let t=c[e*3]-p.x,n=c[e*3+1]-p.y,r=c[e*3+2]-p.z;m+=t*t,h+=t*n,g+=t*r,_+=n*n,v+=n*r,y+=r*r}let b=new z(.1,1,.1).normalize(),x=new z;for(let e=0;e<30;e++)x.set(m*b.x+h*b.y+g*b.z,h*b.x+_*b.y+v*b.z,g*b.x+v*b.y+y*b.z),b.copy(x).normalize();let S=new Float32Array(l),C=1/0,w=-1/0;for(let e=0;e<l;e++)a.fromArray(c,e*3).sub(p),S[e]=a.dot(b),C=Math.min(C,S[e]),w=Math.max(w,S[e]);let T=Array.from({length:48},()=>new z),E=new Float32Array(48),D=e=>Math.min(47,Math.max(0,(e-C)/(w-C)*48-.5));for(let e=0;e<l;e++){let t=Math.round(D(S[e]));T[t].add(a.fromArray(c,e*3)),E[t]++}let O=T.map((e,t)=>E[t]?e.divideScalar(E[t]):null);for(let e=0;e<48;e++)if(!O[e]){let t=e-1;for(;t>=0&&!O[t];)t--;let n=e+1;for(;n<48&&!O[n];)n++;let r=C+(e+.5)/48*(w-C),i=p.clone().add(b.clone().multiplyScalar(r));O[e]=t>=0&&n<48?O[t].clone().lerp(O[n],(e-t)/(n-t)):t>=0?O[t].clone().add(b.clone().multiplyScalar(r-(C+(t+.5)/48*(w-C)))):n<48?O[n].clone().add(b.clone().multiplyScalar(r-(C+(n+.5)/48*(w-C)))):i}for(let e=0;e<14;e++)O=O.map((e,t)=>t===0||t===47?e:e.clone().multiplyScalar(.5).add(O[t-1].clone().add(O[t+1]).multiplyScalar(.25)));let k=new Float32Array(48),A=new Float32Array(48);for(let e=0;e<l;e++){let t=Math.round(D(S[e]));k[t]+=a.fromArray(c,e*3).distanceTo(O[t]),A[t]++}for(let e=0;e<48;e++)k[e]=A[e]?k[e]/A[e]:0;for(let e=0;e<3;e++){let e=k.slice(0);for(let t=1;t<47;t++)k[t]=.5*e[t]+.25*(e[t-1]+e[t+1])}let j=Math.max(...k)||1,M=e=>en(s,O[e])-en(o,O[e]);if(M(0)<M(47)){O.reverse(),k.reverse();for(let e=0;e<l;e++)S[e]=C+w-S[e]}let N=Float32Array.from(k,e=>J(.3,.68,e/j)),P=e.kv=new Float32Array(i);for(let e=0;e<i;e++){a.fromArray(r,e*3);let t=0,n=1/0,i=Math.round(D(S[e]));for(let e=Math.max(0,i-6);e<=Math.min(47,i+6);e++){let r=a.distanceToSquared(O[e]);r<n&&(n=r,t=e)}let o=t;for(let e of[t-1,t]){if(e<0||e+1>=48)continue;let t=O[e],r=O[e+1].clone().sub(t),i=r.lengthSq();if(!i)continue;let s=a.clone().sub(t).dot(r)/i;if(s>=0&&s<=1){let i=t.clone().add(r.multiplyScalar(s));i.distanceToSquared(a)<=n+1e-12&&(o=e+s,n=i.distanceToSquared(a))}}P[e]=Math.min(46.9999,Math.max(0,o))}let F=new Float32Array(48);for(let e=1;e<48;e++)F[e]=F[e-1]+O[e].distanceTo(O[e-1]);let I=new Float32Array(48);for(let e=1;e<48;e++)I[e]=I[e-1]+N[e]*(F[e]-F[e-1]);t.trajet&&this.H&&t.o<this.H.niveau&&t.i>=this.H.niveau||(e.sansH=!0);let ee=this.H?O.map(e=>this.hauteur(e)):O.map(()=>0),te=1;for(let e=1;e<44;e++)ee[e]<=(t.depart??-.03)&&(te=e);let ne=46;if(t.arrivee!=null){ne=46;for(let e=46;e>te+2;e--)ee[e]>=t.arrivee&&(ne=e)}ne=Math.max(te+2,ne);let L=F[47],R=t.lissage??.011,re=new Float32Array(142);for(let e=0;e<142;e++){let t=e/3,n=Math.min(46,Math.floor(t)),r=F[n]+(F[n+1]-F[n])*(t-n);re[e]=Math.min(J(0,3*R,r),J(0,3*R,L-r))}let ie=Math.max(1,Math.round(2*R/(L/141))),ae=new Float32Array(ie+1),oe=ie/2||1;for(let e=0;e<=ie;e++)ae[e]=Math.exp(-(e*e)/(2*oe*oe));let B=new Float32Array(144);if(O.forEach((e,t)=>B.set([e.x,e.y,e.z],t*3)),t.appui){let n=this.champs.filter(e=>e.niveau===(t.oH??t.o)),r=(e,t,r)=>{let i=.05;for(let a of n)i=Math.min(i,a.champ.lire(e,t,r));return i},i=new Float32Array(48);for(let e=0;e<48;e++){let n=r(O[e].x,O[e].y,O[e].z),a=t.serre?J(t.serre[0],t.serre[1],this.hauteur(O[e])):0;i[e]=Math.max(.003,n-a*Math.max(0,n-(t.serre?.[2]??.007)))}for(let e=0;e<2;e++){let e=i.slice(0);for(let t=1;t<47;t++)i[t]=.5*e[t]+.25*(e[t-1]+e[t+1])}e.appui={hS:i,champs:n,plan:!!t.serre,l:t.largeur??(t.serre?.012:0)}}if(this.S&&t.rotule?.mode&&t.o<this.S.niveau&&t.i>=this.S.niveau){let n=t.rotule,r=O.map((e,t)=>n.unite===`ligne`?F[t]/L:this.hauteurS(e)),i=1;for(let e=1;e<44;e++)r[e]<=(n.depart??-.03)&&(i=e);let a=46;if(n.arrivee!=null)for(let e=46;e>i+2;e--)r[e]>=n.arrivee&&(a=e);e.rot={mode:n.mode,jA:i,jB:Math.max(i+2,a),corde:n.corde||0,eventail:!!n.eventail,effile:n.effile||0},e.Ws=new Float32Array(142),n.eventail&&(e.Wl=new Float32Array(142),e.wJ=new Float32Array(48))}let se=k.indexOf(j);if(t.ancre===`propre`){let e=0;for(let t=0;t<i;t++)e+=P[t];se=Math.min(47,Math.max(0,Math.round(e/i)))}return Object.assign(e,{trajet:t.trajet||`rotule`,C0:B,R:k,Rmax:j,souple:N,A0:F,Wc:I,L0:L,jA:te,jB:ne,masque:re,noyau:ae,ventre:se,wTs:Float32Array.from(O,e=>this.poidsTorsion(e,t,n)),Ct:new Float32Array(144),T0:new Float32Array(144),G:new Float32Array(426),U:new Float32Array(426),Wg:new Float32Array(142),SG:new Float32Array(142),Pj:new Float32Array(144),Qj:new Float32Array(192),ej:new Float32Array(48).fill(1)}),!0}preparerSuivi(e,t){let n=this.liste.find(e=>e.trajet&&!e.guide&&t.guide.test(e.m.userData.base));if(!n)return!1;let r=n.C0,i=e.repos,a=e.kv=new Float32Array(e.nv);for(let t=0,n=0;t<e.nv;t++,n+=3){let e=1/0,o=0;for(let t=0,a=0;t<47;t++,a+=3){let s=r[a+3]-r[a],c=r[a+4]-r[a+1],l=r[a+5]-r[a+2],u=s*s+c*c+l*l||1e-12,d=Math.min(1,Math.max(0,((i[n]-r[a])*s+(i[n+1]-r[a+1])*c+(i[n+2]-r[a+2])*l)/u)),f=(i[n]-r[a]-s*d)**2+(i[n+1]-r[a+1]-c*d)**2+(i[n+2]-r[a+2]-l*d)**2;f<e&&(e=f,o=t+d)}a[t]=Math.min(46.9999,o)}return e.guide=n,e.trajet=n.trajet,!0}preparerCollisions(e){e.col=[];let t=this.H,n=t?.pivot,r=e.repos,i=this.S,a=i?.pivot,o=(i?.portee??.24)**2;for(let s of this.champs){if(e.s.contact&&!e.s.contact.test(s.nom)||!e.trajet&&e.o===e.i&&e.o===s.niveau)continue;let c=s.champ,l=(e.trajet?.15:.085)**2,u=t&&s.niveau<t.niveau,d=[],f=[],p=!!i&&!(e.wS&&e.sMin===1&&s.niveau>=i.niveau)&&!(e.wS&&e.sMax===0&&s.niveau<i.niveau),m=!!this.B&&e.bMin!==e.bMax;for(let t=0;t<e.nv;t++){let i=r[t*3],s=r[t*3+1],h=r[t*3+2],g=n?(i-n.x)**2+(s-n.y)**2+(h-n.z)**2<l:!1,_=p&&(i-a.x)**2+(s-a.y)**2+(h-a.z)**2<o,v=i>c.min.x&&i<c.max.x&&s>c.min.y&&s<c.max.y&&h>c.min.z&&h<c.max.z,y=m&&v;if(!(g||_||y||v&&(e.trajet||!u)))continue;let b=c.lire(i,s,h);!e.trajet&&!u&&!_&&!y&&b>.025||(d.push(t),f.push(Math.min(6e-4,b)))}d.length&&e.col.push({c:s,ind:Int32Array.from(d),tol:Float32Array.from(f)})}}poserBloc(e,t){let n=e.m;if(e.bloc||(n.updateWorldMatrix(!0,!1),e.bloc={auto:n.matrixAutoUpdate,local:n.matrix.clone(),monde:n.matrixWorld.clone(),parent:n.parent?n.parent.matrixWorld.clone().invert():new Ce},n.matrixAutoUpdate=!1),t){n.matrix.copy(e.bloc.parent).multiply(t).multiply(e.bloc.monde),n.matrixWorldNeedsUpdate=!0;return}let r=e.tMax&&this.mT||un;e.hMax&&this.mH&&(r=cn(r,this.mH)),e.sMax&&this.mS&&(r=cn(r,this.mS)),e.bMax&&this.mB&&(r=cn(r,this.mB)),n.matrix.set(r[0],r[1],r[2],r[9],r[3],r[4],r[5],r[10],r[6],r[7],r[8],r[11],0,0,0,1).premultiply(e.bloc.parent).multiply(e.bloc.monde),n.matrixWorldNeedsUpdate=!0}aActualiser(){return this.liste.some(e=>e.differe&&e.m.visible)}poser(e,t=null,n=!1){this.piste||this.preparerPose(e),this.flexion=t;let r=(this.oH?.angle??0)*180/Math.PI;for(let e of this.liste)if(e.differe=n&&!e.m.visible&&!e.porteur,!e.differe){if(this.piste){let n=t?.rigides.get(e);n?(e.modifie&&this.reposer(e),this.poserBloc(e,n)):(e.bloc&&this.reposer(e),t?.poser(e)?(this.ecrire(e),e.modifie=!0):e.modifie&&this.reposer(e));continue}if(n&&e.rigide){this.poserBloc(e,t?.rigides?.get(e));continue}if(t?.poser(e,r)){this.ecrire(e);continue}e.trajet?this.poserTrajet(e):this.poserSommets(e),this.oS&&e.wS&&this.poserRotule(e),this.oB&&e.bMax&&this.poserCeinture(e),this.collisions(e),this.ecrire(e)}}preparerPose(e){this.ops=e;let t=(e,t)=>(e.id?t.id===e.id:t.niveau===e.niveau)&&!!t.angle;if(this.oT=this.T&&e.find(e=>!e.pour&&t(this.T,e))||null,this.oH=this.H&&e.find(e=>!e.pour&&t(this.H,e))||null,this.mT=this.oT&&dn(this.oT),this.mH=this.oH&&dn(this.oH),this.oHs={},this.mHs={},this.H)for(let n of e)n.pour&&t(this.H,n)&&(this.oHs[n.pour]=n,this.mHs[n.pour]=dn(n));let n=this.B;this.oB=n&&e.find(e=>!e.pour&&e.id===n.id&&!!e.angle)||null,this.mB=this.oB&&dn(this.oB);let r=this.S,i=r?e=>!!e.angle&&!e.pour&&(r.ids?r.ids.includes(e.id):e.niveau===r.niveau&&e!==this.oH&&e!==this.oT&&e!==this.oB):null;if(this.oS=this.mS=null,r){let t=un;for(let n of e)i(n)&&(t=cn(t,dn(n)));let n=t===un?null:hn(t);n&&n.angle>1e-7&&(this.oS={pivot:r.pivot,axe:n.axe,angle:n.angle},this.mS=dn(this.oS))}for(let t of this.champs){let n=un;for(let r of e)r.angle&&!r.pour&&t.niveau>=r.niveau&&(n=cn(n,dn(r)));t.direct=n,t.inverse=n===un?un:ln(n),t.fixe=n===un,t.fixeH=r?!e.some(e=>e.angle&&!e.pour&&t.niveau>=e.niveau&&!i(e)&&e!==this.oB):t.fixe}}calibrer(e){let t=this.H,n=this.T;if(!this.champs.length||!e)return;for(let e of this.liste)for(let t of e.col)t.pmax=new Float32Array(t.ind.length).fill(-1);let r=_n(e,t,n,this.opsDe);for(let e of r)if(e.length){this.preparerPose(e);for(let e of this.liste){e.trajet?this.poserTrajet(e):this.poserSommets(e),this.oS&&e.wS&&this.poserRotule(e),this.oB&&e.bMax&&this.poserCeinture(e);let t=e.W;for(let n of e.col){let e=n.c.champ,r=n.ind,i=n.tol,a=n.pmax,o=n.c.fixe,s=n.c.inverse;for(let n=0;n<r.length;n++){let c=r[n]*3,l=t[c],u=t[c+1],d=t[c+2];if(!o){let e=l,t=u;l=s[0]*e+s[1]*t+s[2]*d+s[9],u=s[3]*e+s[4]*t+s[5]*d+s[10],d=s[6]*e+s[7]*t+s[8]*d+s[11]}let f=i[n]-e.lire(l,u,d);f>a[n]&&(a[n]=f)}}}}let{sur:i,jamais:a}=this.contact;for(let e of this.liste)e.col=e.col.map(e=>{let t=[],n=[],r=[];for(let o=0;o<e.ind.length;o++){let s=e.pmax[o];s<=-.001||s>=a||(t.push(e.ind[o]),n.push(e.tol[o]),r.push(1-J(i,a,s)))}return{c:e.c,ind:Int32Array.from(t),tol:Float32Array.from(n),w:Float32Array.from(r)}}).filter(e=>e.ind.length);this.ops=null,this.oT=this.oH=null,this.oHs={},this.mHs={},this.oS=this.mS=null,this.oB=this.mB=null}charniereDe(e){return e.sansH?null:e.sat?this.oHs[e.sat]||null:this.oH}poserRotule(e){if(!e.sMax)return;let{oS:t,mS:n}=this,r=e.W,i=e.NW,a=e.wS,o=e.nv,s=t.angle,c=e.sMin===1,l=e.s.rotule?.corde||0;for(let e=0,u=0;e<o;e++,u+=3){let o=c?1:a[e];if(!o)continue;let d=r[u],f=r[u+1],p=r[u+2],m=i[u],h=i[u+1],g=i[u+2];if(o===1)r[u]=n[0]*d+n[1]*f+n[2]*p+n[9],r[u+1]=n[3]*d+n[4]*f+n[5]*p+n[10],r[u+2]=n[6]*d+n[7]*f+n[8]*p+n[11],i[u]=n[0]*m+n[1]*h+n[2]*g,i[u+1]=n[3]*m+n[4]*h+n[5]*g,i[u+2]=n[6]*m+n[7]*h+n[8]*g;else if(sn(r,i,u,d,f,p,m,h,g,t.pivot,t.axe,o*s),l){let e=d+(n[0]*d+n[1]*f+n[2]*p+n[9]-d)*o,t=f+(n[3]*d+n[4]*f+n[5]*p+n[10]-f)*o,i=p+(n[6]*d+n[7]*f+n[8]*p+n[11]-p)*o;r[u]+=l*(e-r[u]),r[u+1]+=l*(t-r[u+1]),r[u+2]+=l*(i-r[u+2])}}}poserCeinture(e){let{oB:t,mB:n}=this,r=e.W,i=e.NW,a=e.wB,o=e.nv,s=t.angle,c=e.bMin===1;for(let e=0,l=0;e<o;e++,l+=3){let o=c?1:a[e];if(!o)continue;let u=r[l],d=r[l+1],f=r[l+2],p=i[l],m=i[l+1],h=i[l+2];o===1?(r[l]=n[0]*u+n[1]*d+n[2]*f+n[9],r[l+1]=n[3]*u+n[4]*d+n[5]*f+n[10],r[l+2]=n[6]*u+n[7]*d+n[8]*f+n[11],i[l]=n[0]*p+n[1]*m+n[2]*h,i[l+1]=n[3]*p+n[4]*m+n[5]*h,i[l+2]=n[6]*p+n[7]*m+n[8]*h):sn(r,i,l,u,d,f,p,m,h,t.pivot,t.axe,o*s)}}poserSommets(e){let{oT:t}=this,n=this.charniereDe(e),r=e.repos,i=e.reposN,a=e.W,o=e.NW,s=e.wT,c=e.wH,l=e.nv,u=t?t.angle:0,d=n?n.angle:0,f=this.mT,p=e.sat?this.mHs[e.sat]:this.mH;for(let e=0,m=0;e<l;e++,m+=3){let l=r[m],h=r[m+1],g=r[m+2],_=i[m],v=i[m+1],y=i[m+2],b;if(u&&(b=s[e]))if(b===1){let e=l,t=h,n=_,r=v;l=f[0]*e+f[1]*t+f[2]*g+f[9],h=f[3]*e+f[4]*t+f[5]*g+f[10],g=f[6]*e+f[7]*t+f[8]*g+f[11],_=f[0]*n+f[1]*r+f[2]*y,v=f[3]*n+f[4]*r+f[5]*y,y=f[6]*n+f[7]*r+f[8]*y}else sn(a,o,m,l,h,g,_,v,y,t.pivot,t.axe,b*u),l=a[m],h=a[m+1],g=a[m+2],_=o[m],v=o[m+1],y=o[m+2];if(d&&(b=c[e]))if(b===1){let e=l,t=h,n=_,r=v;l=p[0]*e+p[1]*t+p[2]*g+p[9],h=p[3]*e+p[4]*t+p[5]*g+p[10],g=p[6]*e+p[7]*t+p[8]*g+p[11],_=p[0]*n+p[1]*r+p[2]*y,v=p[3]*n+p[4]*r+p[5]*y,y=p[6]*n+p[7]*r+p[8]*y}else sn(a,o,m,l,h,g,_,v,y,n.pivot,n.axe,b*d),l=a[m],h=a[m+1],g=a[m+2],_=o[m],v=o[m+1],y=o[m+2];a[m]=l,a[m+1]=h,a[m+2]=g,o[m]=_,o[m+1]=v,o[m+2]=y}}poserTrajet(e){e.guide?(e.dL=e.guide.dL,e.lambdaVentre=e.guide.lambdaVentre):this.poserLigne(e),this.poserSurLigne(e,e.guide||e)}poserLigne(e){let{oT:t}=this,n=this.charniereDe(e),r=t?t.angle:0,i=n?n.angle:0,{C0:a,Ct:o,T0:s,G:c,U:l,Wg:u,SG:d,Pj:f,Qj:p,ej:m,A0:h,jA:g,jB:_}=e,v=e.P3||=new Float32Array(6);if(r)for(let n=0;n<48;n++)Y(o,n*3,a[n*3],a[n*3+1],a[n*3+2],t.pivot,t.axe,e.wTs[n]*r);else o.set(a);for(let e=0;e<48;e++){let t=Math.max(0,e-1)*3,n=Math.min(47,e+1)*3,r=o[n]-o[t],i=o[n+1]-o[t+1],a=o[n+2]-o[t+2],c=1/(Math.hypot(r,i,a)||1);s[e*3]=r*c,s[e*3+1]=i*c,s[e*3+2]=a*c}let y=e.trajet===`pont`,b=0,x=1,S=n?n.axe.x:0,C=n?n.axe.y:0,w=n?n.axe.z:0,T=g*3,E=_*3;if(i&&y){Y(v,0,o[E],o[E+1],o[E+2],n.pivot,n.axe,i);let e=o[E]-o[T],t=o[E+1]-o[T+1],r=o[E+2]-o[T+2],a=v[0]-o[T],s=v[1]-o[T+1],c=v[2]-o[T+2],l=e*S+t*C+r*w;e-=l*S,t-=l*C,r-=l*w,l=a*S+s*C+c*w,a-=l*S,s-=l*C,c-=l*w;let u=Math.hypot(e,t,r)||1e-6,d=Math.hypot(a,s,c),f=a/(d||1e-6),p=s/(d||1e-6),m=c/(d||1e-6),h=e/u,g=t/u,_=r/u;b=Math.atan2((g*m-_*p)*S+(_*f-h*m)*C+(h*p-g*f)*w,h*f+g*p+_*m),x=d/u}for(let e=0,t=0;e<142;e++,t+=3){let r=e/3,a=Math.min(46,Math.floor(r)),s=r-a,d=a*3,f=o[d]+(o[d+3]-o[d])*s,p=o[d+1]+(o[d+4]-o[d+1])*s,m=o[d+2]+(o[d+5]-o[d+2])*s;if(!i||r<=g)c[t]=f,c[t+1]=p,c[t+2]=m,u[e]=0;else if(r>=_)Y(c,t,f,p,m,n.pivot,n.axe,i),u[e]=1;else{let a=(r-g)/(_-g),s=a*a*(3-2*a);if(u[e]=s,!y)Y(c,t,f,p,m,n.pivot,n.axe,s*i);else{let e=f-o[T],r=p-o[T+1],i=m-o[T+2],a=e*S+r*C+i*w;e-=a*S,r-=a*C,i-=a*w,Y(v,3,e,r,i,an,n.axe,b),c[t]=o[T]+a*S+v[3]*x,c[t+1]=o[T+1]+a*C+v[4]*x,c[t+2]=o[T+2]+a*w+v[5]*x}}l[t]=c[t]-f,l[t+1]=c[t+1]-p,l[t+2]=c[t+2]-m}if(i&&e.appui&&e.appui.champs.length){this.tendre(e,i);for(let e=g*3+1,t=e*3;e<_*3;e++,t+=3){let n=e/3,r=Math.min(46,Math.floor(n)),i=n-r,a=r*3;l[t]=c[t]-(o[a]+(o[a+3]-o[a])*i),l[t+1]=c[t+1]-(o[a+1]+(o[a+4]-o[a+1])*i),l[t+2]=c[t+2]-(o[a+2]+(o[a+5]-o[a+2])*i)}}let D=e.rot?this.oS:null,O=D?D.angle:0;if(O&&this.passerRotule(e,D),i||O){let t=e.noyau,n=t.length-1,r=e.masque;for(let e=0,i=0;e<142;e++,i+=3){if(r[e]<=0)continue;let a=0,o=0,s=0,u=0;for(let r=-n;r<=n;r++){let n=Math.min(141,Math.max(0,e+r))*3,i=t[r<0?-r:r];a+=l[n]*i,o+=l[n+1]*i,s+=l[n+2]*i,u+=i}let d=r[e];c[i]+=(a/u-l[i])*d,c[i+1]+=(o/u-l[i+1])*d,c[i+2]+=(s/u-l[i+2])*d}}let k=()=>{d[0]=0;for(let e=1,t=3;e<142;e++,t+=3)d[e]=d[e-1]+Math.hypot(c[t]-c[t-3],c[t+1]-c[t-2],c[t+2]-c[t-1])};k();let A=e.L0,j=e.Wc[47];if(i&&y){let e=A-.44999999999999996*j-.12*(A-j)-d[141],t=e>0?e*e/(e+.004):0;if(t>1e-6){let e=g*3,r=_*3,i=e*3,a=r*3,o=d[r]-d[e],s=.47*Math.sqrt((o+t)*(o+t)-o*o),l=c[a]-c[i],u=c[a+1]-c[i+1],f=c[a+2]-c[i+2],p=Math.hypot(l,u,f)||1e-6;l/=p,u/=p,f/=p;let m=(c[i]+c[a])/2-n.pivot.x,h=(c[i+1]+c[a+1])/2-n.pivot.y,v=(c[i+2]+c[a+2])/2-n.pivot.z,y=m*S+h*C+v*w;m-=y*S,h-=y*C,v-=y*w;let b=m*l+h*u+v*f;m-=b*l,h-=b*u,v-=b*f;let x=Math.hypot(m,h,v)||1e-6,T=.5*Math.sign(y),E=m/x+T*S,D=h/x+T*C,O=v/x+T*w,A=Math.hypot(E,D,O)||1;E/=A,D/=A,O/=A;for(let t=e+1,n=i+3;t<r;t++,n+=3){let i=Math.sin(Math.PI*(t-e)/(r-e)),a=s*i*i;c[n]+=E*a,c[n+1]+=D*a,c[n+2]+=O*a}k()}}let M=d[141]-A,N=j>1e-5?M<0?-nn(-M,.44999999999999996*j):nn(M,.5*j):0,P=M-N;e.dL=M,e.lambdaVentre=1+(j>1e-5?N/j:0);let F=e.TG||=new Float32Array(426);for(let e=0,t=0;e<142;e++,t+=3){let n=Math.max(0,e-1)*3,r=Math.min(141,e+1)*3,i=c[r]-c[n],a=c[r+1]-c[n+1],o=c[r+2]-c[n+2],s=1/(Math.hypot(i,a,o)||1);F[t]=i*s,F[t+1]=a*s,F[t+2]=o*s}let I=0;for(let t=0,a=0;t<48;t++,a+=3){let o=e.s.glisse===!1?d[t*3]:Math.min(d[141],Math.max(0,h[t]+(j>1e-5?N*e.Wc[t]/j:0)+P*h[t]/A));for(;I<140&&d[I+1]<o;)I++;let l=d[I+1]-d[I],g=l>1e-9?Math.min(1,Math.max(0,(o-d[I])/l)):0,_=I*3;f[a]=c[_]+(c[_+3]-c[_])*g,f[a+1]=c[_+1]+(c[_+4]-c[_+1])*g,f[a+2]=c[_+2]+(c[_+5]-c[_+2])*g;let y=F[_]+(F[_+3]-F[_])*g,b=F[_+1]+(F[_+4]-F[_+1])*g,x=F[_+2]+(F[_+5]-F[_+2])*g,S=1/(Math.hypot(y,b,x)||1);y*=S,b*=S,x*=S;let C=u[I]+(u[I+1]-u[I])*g,w=1;if(O){let r=e.Ws,o=r[I]+(r[I+1]-r[I])*g,c=e.masque;if(w=Math.min(1,c[I]+(c[I+1]-c[I])*g),mn(p,t*4,i?n.axe:null,i?C*i:0,D.axe,o*O,s[a],s[a+1],s[a+2],y,b,x,w),e.wJ){let n=e.Wl;e.wJ[t]=n[I]+(n[I+1]-n[I])*g}}else i?(Y(v,0,s[a],s[a+1],s[a+2],an,n.axe,C*i),pn(p,t*4,n.axe,C*i,v[0],v[1],v[2],y,b,x)):r?pn(p,t*4,(this.H||this.T).axe,0,s[a],s[a+1],s[a+2],y,b,x):(p[t*4]=p[t*4+1]=p[t*4+2]=0,p[t*4+3]=1);let T=1+(j>1e-5?N*e.souple[t]/j:0);m[t]=Math.min(1.42,Math.max(.8,T**(-.5*this.gonflement*(e.s.gonfle??1)))),O&&e.rot.effile&&I<142/2&&(m[t]*=1-e.rot.effile*(1-w)*J(0,.8,O))}}passerRotule(e,t){let{G:n,U:r,Ct:i,Ws:a,Wl:o}=e,{jA:s,jB:c,mode:l}=e.rot,u=t.angle,d=t.axe,f=t.pivot,p=e.P3,m=e.QS||=new Float32Array(4),h=l===`pont`,g=e.rot.corde||0,_=s*3*3,v=c*3*3,y=n[_],b=n[_+1],x=n[_+2],S=1;if(h){Y(p,0,n[v],n[v+1],n[v+2],f,d,u);let e=n[v]-y,t=n[v+1]-b,r=n[v+2]-x,i=p[0]-y,a=p[1]-b,o=p[2]-x,s=Math.hypot(e,t,r)||1e-6,c=Math.hypot(i,a,o)||1e-6;pn(m,0,d,0,e/s,t/s,r/s,i/c,a/c,o/c),S=c/s}for(let e=0,t=0;e<142;e++,t+=3){let r=e/3;if(r<=s)a[e]=0,o&&(o[e]=0);else if(r>=c)Y(n,t,n[t],n[t+1],n[t+2],f,d,u),a[e]=1,o&&(o[e]=1);else{let i=(r-s)/(c-s),l=i*i*(3-2*i);if(a[e]=l,o&&(o[e]=i),h)fn(p,3,m,0,n[t]-y,n[t+1]-b,n[t+2]-x),n[t]=y+p[3]*S,n[t+1]=b+p[4]*S,n[t+2]=x+p[5]*S;else{let e=n[t],r=n[t+1],i=n[t+2];Y(n,t,e,r,i,f,d,l*u),g&&(Y(p,3,e,r,i,f,d,u),n[t]+=g*(e+(p[3]-e)*l-n[t]),n[t+1]+=g*(r+(p[4]-r)*l-n[t+1]),n[t+2]+=g*(i+(p[5]-i)*l-n[t+2]))}}}for(let e=0,t=0;e<142;e++,t+=3){let a=e/3,o=Math.min(46,Math.floor(a)),s=a-o,c=o*3;r[t]=n[t]-(i[c]+(i[c+3]-i[c])*s),r[t+1]=n[t+1]-(i[c+1]+(i[c+4]-i[c+1])*s),r[t+2]=n[t+2]-(i[c+2]+(i[c+5]-i[c+2])*s)}}tendre(e,t){let n=e.appui,{G:r,SG:i,A0:a,Wc:o}=e,s=e.jA*3,c=e.jB*3;if(c-s<2)return;let l=1.6*J(0,.35,Math.abs(t)),u=this.H.axe,d=this.G3||=new Float32Array(3),f=n.l,p=n.hS,m=n.plan,h=n.champs.filter(e=>e.fixeH),g=e.HQ||=new Float32Array(142),_=l/1.6;i[0]=0;for(let e=1,t=3;e<142;e++,t+=3)i[e]=i[e-1]+Math.hypot(r[t]-r[t-3],r[t+1]-r[t-2],r[t+2]-r[t-1]);{let t=e.L0,n=o[47],r=i[141]-t,c=n>1e-5?r<0?-nn(-r,.44999999999999996*n):nn(r,.5*n):0,l=r-c,u=e=>a[e]+(n>1e-5?c*o[e]/n:0)+l*a[e]/t,d=0,f=u(0),m=u(1);for(let e=s;e<142;e++){for(;d<46&&m<i[e];)d++,f=m,m=u(d+1);let t=m>f?Math.min(1,Math.max(0,(i[e]-f)/(m-f))):0;g[e]=p[d]+(p[d+1]-p[d])*t}}for(let e=0;e<60;e++)for(let e=s+1,t=e*3;e<c;e++,t+=3){let n=g[e],i=r[t]+l*((r[t-3]+r[t+3])/2-r[t]),a=r[t+1]+l*((r[t-2]+r[t+4])/2-r[t+1]),o=r[t+2]+l*((r[t-1]+r[t+5])/2-r[t+2]);for(let e of h){let t=1,r=0,s=0,c=0;for(let n=f?-1:0;n<=+!!f;n++){let l=e.champ.lire(i+n*f*u.x,a+n*f*u.y,o+n*f*u.z,d);l<t&&(t=l,r=d[0],s=d[1],c=d[2])}if(t>=n)continue;if(m){let e=r*u.x+s*u.y+c*u.z;r-=e*u.x,s-=e*u.y,c-=e*u.z}let l=Math.hypot(r,s,c);if(l<1e-12)continue;let p=_*(n-t)/l;i+=r*p,a+=s*p,o+=c*p}r[t]=i,r[t+1]=a,r[t+2]=o}}poserSurLigne(e,t){let{oT:n}=this,r=n?n.angle:0,{Ct:i,Pj:a,Qj:o,ej:s}=t,c=e.P3||=new Float32Array(6),l=e.N3||=new Float32Array(3),u=e.repos,d=e.reposN,f=e.W,p=e.NW,m=e.wT,h=e.kv,g=e.nv,_=e.att,v=this.mS?e.attS:null,y=this.mS,b=y&&t.rot&&t.rot.eventail?t.wJ:null;for(let e=0,t=0;e<g;e++,t+=3){let g=u[t],x=u[t+1],S=u[t+2],C=d[t],w=d[t+1],T=d[t+2];r&&m[e]&&(sn(c,l,0,g,x,S,C,w,T,n.pivot,n.axe,m[e]*r),g=c[0],x=c[1],S=c[2],C=l[0],w=l[1],T=l[2]);let E=h[e],D=E|0,O=E-D,k=D*3,A=s[D]+(s[D+1]-s[D])*O,j=(g-(i[k]+(i[k+3]-i[k])*O))*A,M=(x-(i[k+1]+(i[k+4]-i[k+1])*O))*A,N=(S-(i[k+2]+(i[k+5]-i[k+2])*O))*A;if(b){let e=b[D]+(b[D+1]-b[D])*O,n=1-e,r=1-O;f[t]=a[k]*r+a[k+3]*O+j*n+(y[0]*j+y[1]*M+y[2]*N)*e,f[t+1]=a[k+1]*r+a[k+4]*O+M*n+(y[3]*j+y[4]*M+y[5]*N)*e,f[t+2]=a[k+2]*r+a[k+5]*O+N*n+(y[6]*j+y[7]*M+y[8]*N)*e,p[t]=C*n+(y[0]*C+y[1]*w+y[2]*T)*e,p[t+1]=w*n+(y[3]*C+y[4]*w+y[5]*T)*e,p[t+2]=T*n+(y[6]*C+y[7]*w+y[8]*T)*e}else{fn(c,0,o,D*4,j,M,N),fn(c,3,o,D*4+4,j,M,N);let e=1-O;f[t]=(a[k]+c[0])*e+(a[k+3]+c[3])*O,f[t+1]=(a[k+1]+c[1])*e+(a[k+4]+c[4])*O,f[t+2]=(a[k+2]+c[2])*e+(a[k+5]+c[5])*O,fn(p,t,o,(O<.5?D:D+1)*4,C,w,T)}if(_&&_[e]>0){let n=_[e],r=1-n;f[t]=f[t]*r+g*n,f[t+1]=f[t+1]*r+x*n,f[t+2]=f[t+2]*r+S*n,p[t]=p[t]*r+C*n,p[t+1]=p[t+1]*r+w*n,p[t+2]=p[t+2]*r+T*n}if(v&&v[e]>0){let n=v[e],r=1-n;f[t]=f[t]*r+(y[0]*g+y[1]*x+y[2]*S+y[9])*n,f[t+1]=f[t+1]*r+(y[3]*g+y[4]*x+y[5]*S+y[10])*n,f[t+2]=f[t+2]*r+(y[6]*g+y[7]*x+y[8]*S+y[11])*n,p[t]=p[t]*r+(y[0]*C+y[1]*w+y[2]*T)*n,p[t+1]=p[t+1]*r+(y[3]*C+y[4]*w+y[5]*T)*n,p[t+2]=p[t+2]*r+(y[6]*C+y[7]*w+y[8]*T)*n}}}collisions(e){let{oT:t,oS:n,oB:r}=this,i=this.charniereDe(e);if(!t&&!i&&!n&&!r||!e.col.length)return;let a=e.W,o=this.G3||=new Float32Array(3),s=e.dC||=new Float32Array(e.nv*3),c=e.touches||=new Int32Array(e.nv),{plein:l,fond:u,pente:d,passes:f}=this.contact;for(let p=0,m=1;p<f&&m;p++){m=0;for(let f of e.col){let p=f.c.niveau,h=f.c.champ;if(!e.trajet){let a=!t||e.tMin===e.tMax&&e.tMin===+(p>=t.niveau),o=!i||e.hMin===e.hMax&&e.hMin===+(p>=i.niveau),s=!n||e.sMin===e.sMax&&e.sMin===+(p>=this.S.niveau),c=!r||e.bMin===e.bMax&&e.bMin===+(p>=this.B.niveau);if(a&&o&&s&&c)continue}let g=f.ind,_=f.tol,v=f.w,y=f.c.fixe,b=f.c.inverse,x=f.c.direct;for(let e=0;e<g.length;e++){let t=g[e],n=t*3,r=a[n],i=a[n+1],f=a[n+2];if(!y){let e=r,t=i;r=b[0]*e+b[1]*t+b[2]*f+b[9],i=b[3]*e+b[4]*t+b[5]*f+b[10],f=b[6]*e+b[7]*t+b[8]*f+b[11]}let p=h.lire(r,i,f,o),S=_[e]-p;if(S<=-.001||S>=u)continue;let C=S<tn?(S+tn)*(S+tn)/(4*tn):S;if(S>l){let e=(S-l)/(u-l);C*=1-e*e*(3-2*e)}v&&(C*=v[e]);let w=Math.hypot(o[0],o[1],o[2]);if(w<1e-12)continue;let T=w/h.pas;C*=(T<d?T/d:1)/w;let E=o[0]*C,D=o[1]*C,O=o[2]*C;if(!y){let e=E,t=D;E=x[0]*e+x[1]*t+x[2]*O,D=x[3]*e+x[4]*t+x[5]*O,O=x[6]*e+x[7]*t+x[8]*O}!s[n]&&!s[n+1]&&!s[n+2]&&(c[m++]=t),s[n]+=E,s[n+1]+=D,s[n+2]+=O}}for(let e=0;e<m;e++){let t=c[e]*3;a[t]+=s[t],a[t+1]+=s[t+1],a[t+2]+=s[t+2],s[t]=s[t+1]=s[t+2]=0}}}ecrire(e){let t=e.m.geometry,n=t.attributes.position,r=t.attributes.normal,i=n.array,a=e.W,o=e.inv,s=e.nv;for(let e=0,t=0;e<s;e++,t+=3){let e=a[t],n=a[t+1],r=a[t+2];i[t]=o[0]*e+o[4]*n+o[8]*r+o[12],i[t+1]=o[1]*e+o[5]*n+o[9]*r+o[13],i[t+2]=o[2]*e+o[6]*n+o[10]*r+o[14]}if(r){let t=r.array,n=e.NW,i=e.nmi;for(let e=0,r=0;e<s;e++,r+=3){let e=n[r],a=n[r+1],o=n[r+2],s=i[0]*e+i[3]*a+i[6]*o,c=i[1]*e+i[4]*a+i[7]*o,l=i[2]*e+i[5]*a+i[8]*o,u=1/(Math.sqrt(s*s+c*c+l*l)||1);t[r]=s*u,t[r+1]=c*u,t[r+2]=l*u}r.needsUpdate=!0}n.needsUpdate=!0,t.boundingSphere!==e.sphere&&(t.boundingSphere=e.sphere),t.boundingBox=null}ancre(e){let t=this.liste.find(t=>t.m===e);if(!t)return null;let n=this.flexion?.ancre(t);if(n)return n;if(this.piste){let e=this.flexion?.rigides.get(t);return e?t.centre.clone().applyMatrix4(e):t.centre.clone()}if(t.guide)return this.ancre(t.guide.m);let r=this.ops?this.oS:null,i=this.ops?this.oB:null;if(t.trajet){let e=t.ventre*3;if(!this.ops)return new z(t.C0[e],t.C0[e+1],t.C0[e+2]);let n=new z(t.Pj[e],t.Pj[e+1],t.Pj[e+2]);if(r&&t.wAncreS){let e=new Float32Array(3);Y(e,0,n.x,n.y,n.z,r.pivot,r.axe,t.wAncreS*r.angle),n.set(e[0],e[1],e[2])}if(i&&t.wAncreB){let e=new Float32Array(3);Y(e,0,n.x,n.y,n.z,i.pivot,i.axe,t.wAncreB*i.angle),n.set(e[0],e[1],e[2])}return n}let a=new Float32Array([t.centre.x,t.centre.y,t.centre.z]),{oT:o}=this,s=this.charniereDe(t);return o&&t.wCentre[0]&&Y(a,0,a[0],a[1],a[2],o.pivot,o.axe,t.wCentre[0]*o.angle),s&&t.wCentre[1]&&Y(a,0,a[0],a[1],a[2],s.pivot,s.axe,t.wCentre[1]*s.angle),r&&t.wCentre[2]&&Y(a,0,a[0],a[1],a[2],r.pivot,r.axe,t.wCentre[2]*r.angle),i&&t.wAncreB&&Y(a,0,a[0],a[1],a[2],i.pivot,i.axe,t.wAncreB*i.angle),new z(a[0],a[1],a[2])}restaurer(){this.flexion=null,this.ops=null,this.oT=this.oH=null,this.oHs={},this.mHs={},this.oS=this.mS=null,this.oB=this.mB=null;for(let e of this.liste)e.differe=!1,(!this.piste||e.bloc||e.modifie)&&this.reposer(e)}reposer(e){if(e.bloc){e.m.matrix.copy(e.bloc.local),e.m.matrixAutoUpdate=e.bloc.auto,e.m.matrixWorldNeedsUpdate=!0,e.bloc=null;return}let t=e.m.geometry;t.attributes.position.array.set(e.posOrig),t.attributes.position.needsUpdate=!0,e.norOrig&&(t.attributes.normal.array.set(e.norOrig),t.attributes.normal.needsUpdate=!0),t.boundingSphere=null,t.computeBoundingSphere(),t.boundingBox=null,e.modifie=!1}};new Set(`musculus nervus ramus plexus sinus nucleus gyrus sulcus lobus lobulus pulmo ren bronchus ventriculus truncus ductus canalis meniscus discus condylus epicondylus processus margo tendo humerus radius talus calcaneus hallux pollex digitus pes dens pons thalamus hypothalamus epithalamus hippocampus cuneus precuneus uncus fornix nodus ureter testis oculus larynx pharynx thorax cortex apex colliculus pedunculus tractus fasciculus lemniscus funiculus sphincter globus malleolus trochanter hamulus arcus circulus recessus hiatus meatus angulus anulus annulus porus splen lien venter vermis torus limbus conus sulcus clivus axis atlas index ductulus folliculus canaliculus tubulus bulbus culmen? flocculus nodulus pyramis? semilunaris lateralis medialis caudatus ruber claustrum? pallidus locus tuber? hilum? sacculus utriculus uterus fundus isthmus? vomer carpus tarsus metacarpus metatarsus coccyx`.replace(/\S+\?/g,``).split(/\s+/).filter(Boolean)),new Set(`arteria vena tibia fibula ulna patella clavicula scapula costa vertebra phalanx glandula bursa capsula fossa crista incisura facies linea spina tuberositas cartilago cervix radix regio pars tuba mamma auris insula membrana fascia vagina valva valvula cisterna commissura area stria lamina eminentia fissura flexura aorta trachea vesica vesicula urethra lingua tonsilla hypophysis epiphysis diaphysis metaphysis apophysis symphysis articulatio junctura tela cauda manus mandibula maxilla concha tunica medulla substantia formatio taenia tela radiatio corona fovea foveola fimbria papilla prostata vallecula epiglottis cornea retina sclera choroidea iris lens? pupilla cochlea helix pelvis cutis naris basis amygdala uvula trochlea fascia lacuna ampulla plica cellula aponeurosis tuberositas sutura synchondrosis syndesmosis trabecula columna crus? arcade? lunula`.replace(/\S+\?/g,``).split(/\s+/).filter(Boolean)),new Set(`os femur sternum sacrum ligamentum corpus caput collum cornu tuberculum foramen labrum segmentum atrium ganglion hemispherium cerebellum cerebrum encephalon mesencephalon diencephalon telencephalon rhombencephalon metencephalon myelencephalon claustrum putamen septum tegmentum tectum velum omentum mesenterium peritoneum pericardium diaphragma cor hepar ovarium colon duodenum jejunum ileum caecum rectum infundibulum operculum splenium genu rostrum crus tentorium filum retinaculum frenulum pancreas acetabulum manubrium acromion olecranon capitulum cuboideum ilium ischium pubis? chiasma stroma latus pectus viscus tempus calvaria? cranium neurocranium viscerocranium labium mediastinum epicardium endocardium myocardium tuber hilum vas lumen abdomen tegmen pericranium periosteum perineum pudendum promontorium sinciput occiput vestibulum palatum frenum`.replace(/\S+\?/g,``).split(/\s+/).filter(Boolean)),new Set(`ossa ligamenta foramina corpora capita cornua segmenta tubercula vasa labia ganglia retinacula crura colla genua`.split(` `));let yn=()=>typeof window<`u`&&window.__EA_LANGUE||`fr`,bn=new Set([`fr`,`es`,`pt`,`de`]),xn=(e,t=1)=>{let n=Number(e).toFixed(t);return bn.has(yn())?n.replace(`.`,`,`):n};new Set(`يد عين أذن اذن ساق قدم رجل سن كف`.split(` `)),new Set(`धमनी शिरा तंत्रिका नस हड्डी मांसपेशी पसली कशेरुका ग्रंथि नली नलिका वाहिका कोशिका कोहनी कलाई आँख जांघ प्लीहा त्वचा उंगली अंगुली बाँह अग्रबाहु टांग पिंडली आंत मेरुरज्जु खोपड़ी रीढ़ जीभ नाक गुहा झिल्ली थैली शाखा सतह दीवार परत जड़ रेखा सीमा ग्रीवा श्रोणि संधि`.split(` `)),new Map(Object.entries({m:`musculus nervus ramus plexus truncus sinus sulcus gyrus lobus lobulus ductus tractus fasciculus meniscus meniskus condylus epicondylus malleolus trochanter humerus radius talus calcaneus atlas axis vomer thalamus hypothalamus hippocampus pons cortex thorax larynx pharynx nucleus processus canalis arcus angulus margo discus funiculus pedunculus ventriculus recessus hiatus cuneus precuneus uncus fornix vermis globus colliculus lemniscus anulus annulus bulbus limbus porus meatus tarsus carpus hamulus apex`,f:`arteria vena tibia fibula ulna patella scapula clavicula mandibula maxilla phalanx concha fossa bursa glandula capsula tuberositas incisura spina crista facies linea lamina ala pars vertebra costa cartilago medulla insula fascia aponeurosis membrana valva vagina cisterna amygdala hypophyse tuba aorta trachea pleura cornea retina lingula fissura fovea eminentia commissura stria area substantia cauda radix`,n:`os ligamentum femur sternum acetabulum tuberculum foramen caput collum corpus labrum putamen claustrum cerebellum ganglion segmentum septum tentorium mesencephalon diencephalon telencephalon velum infundibulum chiasma cornu splenium genu rostrum tegmentum tectum retinaculum cranium sacrum olecranon acromion manubrium promontorium operculum pulvinar cingulum frenulum hilum centrum ovar kolon colon pankreas pancreas jejunum ileum zäkum caecum`}).flatMap(([e,t])=>t.split(` `).map(t=>[t,e]))),Object.entries({m:`knochen muskel nerv lappen ventrikel vorhof knöchel fuß arm wirbel ast stamm kopf hals bauch strang kern spalt kanal bogen fortsatz höcker zahn finger daumen magen darm hoden eierstock rand winkel hügel schenkel ring sack gang körper kiefer knorpel nabel muskelbauch`,f:`niere lunge leber milz hand sehne arterie vene schlagader ader kammer hemisphäre rippe drüse blase haut wand höhle grube furche linie fläche wurzel brust zunge nase schulter hüfte ferse röhre scheibe membran kapsel klappe pforte pfanne platte rinne leiste spitze hälfte region zone kuppel tonsille mandel ung heit keit ion ität ie ik ur e`,n:`band gelenk auge ohr bein herz hirn mark becken knie kinn gesicht segment ganglion septum fenster dach fell polster loch feld zentrum gefäß gewebe organ bündel um chen lein ment`}).flatMap(([e,t])=>t.split(` `).map(t=>[t,e])).sort((e,t)=>t[0].length-e[0].length),RegExp(`^\\s*(${[`오른쪽`,`왼쪽`].flatMap(e=>[e,e.normalize(`NFD`)]).join(`|`)})\\s*`),Math.PI/180;let Sn=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};var Cn=class extends vn{preparerTrajet(e,t,n){let r=super.preparerTrajet(e,t,n);if(r&&t.ventre===`masque`&&this.ventreMasque(e),r&&e.appui&&t.ventre===`masque`&&this.appuiDeRepos(e),r){let n=e.C0.length/3,r=new z,i=t.etiqTendon??-.035,a=1/0;for(let t=0;t<n;t++){let n=Math.abs(this.hauteur(r.fromArray(e.C0,t*3))-i);n<a&&(a=n,e.jT=t)}}return r}ancre(e){let t=super.ancre(e),n=this.liste.find(t=>t.m===e);n?.guide&&(n=n.guide);let r=window.__atlas?.camera;if(!t||!n?.trajet||n.jT==null||!r)return t;let i=t.clone().project(r);if(i.z<1&&Math.abs(i.x)<.92&&i.y<.72&&i.y>-.9)return t;if(this.flexion)return this.flexion.ancre(n,n.jT)||t;let a=this.ops?n.Pj:n.C0,o=n.jT*3;return new z(a[o],a[o+1],a[o+2])}appuiDeRepos(e){let t=e.appui.hS,n=t.length;for(let r=0;r<n;r++){let n=.05;for(let t of e.appui.champs)n=Math.min(n,t.champ.lire(e.C0[r*3],e.C0[r*3+1],e.C0[r*3+2]));t[r]=Math.min(n,.004)}for(let e=0;e<2;e++){let e=t.slice(0);for(let r=1;r<n-1;r++)t[r]=.5*e[r]+.25*(e[r-1]+e[r+1])}}ventreMasque(e){let t=e.C0.length/3,n=e.m.geometry.attributes.aTendon;if(!n)return;let r=new Float32Array(t),i=new Float32Array(t),a=new z;for(let t=0;t<e.nv;t++){let a=Math.round(e.kv[t]);r[a]+=1-n.getX(t),i[a]++}for(let e=0;e<t;e++)r[e]=i[e]?r[e]/i[e]:0;for(let n=0;n<t;n++)r[n]*=1-Sn(-.04,-.02,this.hauteur(a.fromArray(e.C0,n*3)));for(let e=0;e<2;e++){let e=r.slice(0);for(let n=1;n<t-1;n++)r[n]=.5*e[n]+.25*(e[n-1]+e[n+1])}let o=0;for(let n=1;n<t;n++)o+=r[n]*(e.A0[n]-e.A0[n-1]);if(o<.02)return;e.souple=r,e.Wc=new Float32Array(t);for(let n=1;n<t;n++)e.Wc[n]=e.Wc[n-1]+r[n]*(e.A0[n]-e.A0[n-1]);let s=0;for(let n=1;n<t;n++)if(s+=r[n]*(e.A0[n]-e.A0[n-1]),s>=o/2){e.ventre=n;break}}};let wn={mode:`rampe`,torsion:[.01,-.06]},Tn={o:0,i:2,trajet:`pont`,prolonge:/^Calcaneal tendon$/,depart:-.15,arrivee:.008,etiqTendon:-.06,...wn},En={o:0,i:2,trajet:`pont`,depart:-.04,arrivee:-.015,appui:!0,mode:`sommets`,ventre:`masque`},Dn={o:0,i:2,trajet:`pont`,appui:!0,mode:`sommets`,ventre:`masque`};({...Tn}),{...wn},{...Tn},{...Tn},{...wn},{...En},{...En},{...Dn},{...Dn},{...Dn},{...Dn};let On={TS:{nom:`Triceps sural`,court:`Triceps`,re:/^((Lateral|Medial) head of gastrocnemius|Soleus muscle|Calcaneal tendon)$/,data:[`gaslat`,`gasmed`,`soleus`],etiq:/^Medial head of gastrocnemius/},GAS:{nom:`Gastrocnémien`,court:`Gastrocn.`,re:/^((Lateral|Medial) head of gastrocnemius|Calcaneal tendon)$/,data:[`gaslat`,`gasmed`],etiq:/^Medial head of gastrocnemius/},SOL:{nom:`Soléaire`,court:`Soléaire`,re:/^(Soleus muscle|Calcaneal tendon)$/,data:[`soleus`],etiq:/^Soleus/},PLA:{nom:`Plantaire`,court:`Plantaire`,re:/^Plantaris muscle$/,data:[],etiq:/^Plantaris/},TA:{nom:`Tibial antérieur`,court:`Tib. ant.`,re:/^Tibialis anterior muscle$/,data:[`tibant`],etiq:/^Tibialis anterior/},EHL:{nom:`Long extenseur de l'hallux`,bref:`Long ext. de l'hallux`,court:`Ext. hallux`,re:/^Extensor hallucis longus$/,data:[`ehl`],etiq:/^Extensor hallucis longus/},EDL:{nom:`Long extenseur des orteils`,bref:`Long ext. des orteils`,court:`Ext. orteils`,re:/^(Extensor digitorum longus|Tendon of extensor digitorum longus)$/,data:[`edl`],etiq:/^Extensor digitorum longus/},FT:{nom:`Troisième fibulaire`,bref:`3e fibulaire`,court:`3e fib.`,re:/^Fibularis tertius muscle$/,data:[],etiq:/^Fibularis tertius/},FL:{nom:`Long fibulaire`,court:`Long fib.`,re:/^Fibularis longus muscle$/,data:[`perlong`],etiq:/^Fibularis longus/},FB:{nom:`Court fibulaire`,court:`Court fib.`,re:/^Fibularis brevis muscle$/,data:[`perbrev`],etiq:/^Fibularis brevis/},TP:{nom:`Tibial postérieur`,court:`Tib. post.`,re:/^Tibialis posterior muscle$/,data:[`tibpost`],etiq:/^Tibialis posterior/},FDL:{nom:`Long fléchisseur des orteils`,bref:`Long fléch. des orteils`,court:`Fl. orteils`,re:/^Flexor digitorum longus$/,data:[`fdl`],etiq:/^Flexor digitorum longus/},FHL:{nom:`Long fléchisseur de l'hallux`,bref:`Long fléch. de l'hallux`,court:`Fl. hallux`,re:/^Flexor hallucis longus$/,data:[`fhl`],etiq:/^Flexor hallucis longus/}};function kn(e,t,n){return On[e],null}function An(e,t,n=0){return On[e],null}let jn=/^(Talus|Calcaneus)\./,Mn=/^(Talus|Calcaneus|Navicular|Cuboid|.*cuneiform|.*metatarsal)/,Nn=`Longueurs et bras de levier : modèle MyoLeg (MyoSuite), dérivé du modèle corps entier de Rajagopal et al. 2016 (Stanford) ; au-delà de 40° de flexion plantaire, valeurs extrapolées.`,Pn=`Bras de levier autour de la sous-talienne : ordres de grandeur, modèle MyoLeg (limité à 20° ; au-delà, valeurs extrapolées).`,Fn=e=>xn(e);function In(){let e=An(`GAS`,`genou0`,0),t=An(`GAS`,`genou90`,0);return!e||!t?``:`<div class="mv-sur">Longueur du gastrocnémien, cheville à 0°</div>`+[[`Genou tendu`,e],[`Genou fléchi à 90°`,t]].map(([n,r])=>`<div class="mv-d"><span>${n}</span><span class="mv-m-barre"><b style="width:${r/Math.max(e,t)*100}%"></b></span><b>${Fn(r)} cm</b></div>`).join(``)+`<p>Genou fléchi, il est plus court de ${Fn(e-t)} cm : détendu, il ne limite plus la flexion dorsale et perd de sa force.</p>`}function Ln(){let e=e=>kn(e,`inversion`)?.r[0]??null,t=[`TP`,`FDL`,`FHL`,`TA`,`EDL`,`FL`,`FB`].map(t=>[t,e(t)]).filter(e=>e[1]!=null);if(!t.length)return``;let n=Math.max(...t.map(e=>Math.abs(e[1]))),r=([e,t])=>`<div class="mv-d"><span>${On[e].court}</span><span class="mv-m-barre"><b style="width:${Math.abs(t)/n*100}%"></b></span><b>${Fn(Math.abs(t))} cm</b></div>`;return`<div class="mv-sur">Inverseurs (en dedans de l'axe de Henke)</div>`+t.filter(e=>e[1]>0).sort((e,t)=>t[1]-e[1]).map(r).join(``)+`<div class="mv-sur">Éverseurs (en dehors de l'axe)</div>`+t.filter(e=>e[1]<0).sort((e,t)=>e[1]-t[1]).map(r).join(``)+`<p>Bras de levier autour de la sous-talienne, pied à plat.</p>`}let Rn={dorsale:{amp:20,source:Nn,chapitres:[{titre:`Les fléchisseurs dorsaux`,vue:`anterolateral`,agonistes:[`TA`,`EHL`,`EDL`,`FT`],antagonistes:[`TS`],texte:`Quatre muscles de la <b>loge antérieure</b> de la jambe relèvent le pied : le <b>tibial antérieur</b>, le <b>long extenseur de l'hallux</b>, le <b>long extenseur des orteils</b> et le <b>troisième fibulaire</b>. Leurs tendons passent en avant de la cheville, plaqués par les rétinaculums des extenseurs. En arrière, le <b>triceps sural</b> s'allonge : c'est l'antagoniste. Nerf <b>fibulaire profond</b> pour les quatre.`},{titre:`Tibial antérieur, le releveur`,vue:`face`,agonistes:[`TA`],focus:[`TA`],texte:`Il naît du condyle latéral et des deux tiers supérieurs de la face latérale du tibia, longe la crête tibiale, puis croise la cheville vers le dedans : il se termine sur le <b>cunéiforme médial</b> et la base du <b>premier métatarsien</b>. C'est le fléchisseur dorsal le plus puissant, et aussi un <b>inverseur</b> du pied. Son tendon est le plus médial et le plus saillant en avant de la cheville.`},{titre:`Les extenseurs des orteils`,vue:`anterolateral`,agonistes:[`EHL`,`EDL`,`FT`],focus:[`EHL`,`EDL`,`FT`],texte:`Le <b>long extenseur de l'hallux</b> naît de la fibula et de la membrane interosseuse et se termine sur la phalange distale du gros orteil. Le <b>long extenseur des orteils</b> naît du condyle latéral du tibia et de la fibula ; son tendon se divise en quatre, pour les orteils 2 à 5. Le <b>troisième fibulaire</b>, inconstant, s'en détache et se fixe sur la base du cinquième métatarsien. Ils étendent les orteils, puis fléchissent la cheville.`},{titre:`Le triceps sural, le frein`,vue:`posterolateral`,agonistes:[],antagonistes:[`GAS`,`SOL`],focus:[`GAS`,`SOL`],donnee:In,texte:`En arrière de l'axe, le triceps sural s'étire pendant la flexion dorsale : c'est lui qui la limite. Le <b>gastrocnémien</b> croise aussi le genou : genou tendu, il est déjà étiré et la flexion dorsale s'arrête plus tôt ; <b>genou fléchi</b>, il se détend et la cheville gagne quelques degrés. Le <b>soléaire</b>, lui, ne dépend pas du genou.`},{titre:`Le bras de levier`,vue:`lateral`,agonistes:[`TA`,`EHL`,`EDL`],antagonistes:[`TS`],graphe:!0,texte:`Distance entre l'axe de la cheville et la ligne de traction du tendon. Les tendons antérieurs passent à environ <b>4 cm</b> en avant de l'axe : les rétinaculums les y maintiennent, et leur bras de levier varie peu pendant le mouvement. Celui du tibial antérieur est le plus grand.`}]},plantaire:{amp:50,source:Nn,chapitres:[{titre:`Les fléchisseurs plantaires`,vue:`posterolateral`,agonistes:[`TS`,`TP`,`FDL`,`FHL`,`FL`,`FB`],antagonistes:[`TA`],texte:`Le <b>triceps sural</b> fournit l'essentiel de la force : il se termine par le tendon calcanéen, loin en arrière de l'axe. Cinq muscles l'aident, dont les tendons passent juste derrière les malléoles : le <b>tibial postérieur</b> et les deux <b>longs fléchisseurs</b> en dedans, les deux <b>fibulaires</b> en dehors. En avant, la loge antérieure s'allonge.`},{titre:`Gastrocnémien et soléaire`,vue:`dos`,agonistes:[`GAS`,`SOL`],focus:[`GAS`,`SOL`],texte:`Trois chefs pour un seul tendon. Les deux chefs du <b>gastrocnémien</b> naissent au-dessus des condyles fémoraux : ils croisent le genou et la cheville. Le <b>soléaire</b>, plus profond, naît de la tête et du quart supérieur de la fibula et de la ligne du muscle soléaire du tibia : il ne croise que la cheville. Ils se réunissent en <b>tendon calcanéen</b>. Nerf tibial.`},{titre:`Le tendon calcanéen`,vue:`lateral`,agonistes:[`TS`],focus:[`TS`],cadreOs:jn,marge:3.2,texte:`C'est le tendon le plus épais et le plus résistant du corps. Long d'environ 15 cm, il descend librement en arrière de la cheville, sans poulie, et s'insère sur la moitié inférieure de la face postérieure du <b>calcanéus</b> ; une bourse le sépare du haut de la tubérosité. Le calcanéus lui sert de bras de levier : c'est ce qui rend le triceps si efficace.`},{titre:`Genou fléchi : le soléaire`,vue:`posterolateral`,agonistes:[`SOL`,`GAS`],focus:[`SOL`,`GAS`],donnee:In,texte:`Genou fléchi, le gastrocnémien est raccourci : il perd de sa force. Le <b>soléaire</b>, indifférent au genou, assure alors la flexion plantaire. Riche en fibres lentes, c'est le muscle de la station debout et de la marche lente. Genou tendu (course, saut), le gastrocnémien ajoute sa puissance.`},{titre:`Les fléchisseurs accessoires`,vue:`dos`,agonistes:[`TP`,`FDL`,`FHL`,`FL`,`FB`],focus:[`TP`,`FDL`,`FHL`,`FL`,`FB`],cadreOs:jn,marge:2,texte:`Cinq tendons passent derrière les malléoles, dans des coulisses. En dedans, de l'avant vers l'arrière : <b>tibial postérieur</b>, <b>long fléchisseur des orteils</b>, puis <b>long fléchisseur de l'hallux</b>, qui glisse derrière le talus. En dehors : <b>long</b> et <b>court fibulaires</b>, réunis dans une même gouttière derrière la malléole latérale. Proches de l'axe, ils fléchissent peu la cheville : ils agissent surtout sur le pied et les orteils.`},{titre:`Le bras de levier`,vue:`lateral`,agonistes:[`TS`,`FHL`,`TP`,`FL`,`FDL`,`FB`],antagonistes:[`TA`],graphe:!0,texte:`Le tendon calcanéen passe à plus de <b>4 cm</b> en arrière de l'axe ; les tendons rétro-malléolaires à 1 cm environ. À force égale, le triceps produit quatre fois plus de couple, et il est beaucoup plus gros : il fournit à lui seul l'essentiel de la flexion plantaire.`}]},inversion:{amp:30,source:Pn,chapitres:[{titre:`Sous-talienne et axe de Henke`,vue:`dos`,agonistes:[`TP`,`FDL`,`FHL`,`TA`],antagonistes:[`FL`,`FB`],cadreOs:Mn,marge:1.5,donnee:Ln,texte:`L'inversion ne se fait pas dans la cheville mais <b>sous le talus</b> : le calcanéus et le reste du pied tournent autour d'un axe oblique, l'<b>axe de Henke</b>, qui entre par le col du talus et sort en arrière et en dehors du calcanéus. La plante du pied regarde en dedans. Les muscles qui passent <b>en dedans</b> de cet axe sont inverseurs ; les fibulaires, en dehors, s'allongent.`},{titre:`Tibial postérieur, l'inverseur`,vue:`chevilleDedansArriere`,agonistes:[`TP`],focus:[`TP`],cadreOs:jn,marge:2.2,texte:`C'est le muscle le plus profond de la jambe : il naît de la membrane interosseuse, du tibia et de la fibula. Son tendon contourne la <b>malléole médiale</b>, qui lui sert de poulie, et se termine sur le tubercule de l'<b>os naviculaire</b>, avec des expansions vers la plante. Inverseur le plus puissant, il soutient aussi l'arche médiale du pied. Nerf tibial.`},{titre:`Les autres inverseurs`,vue:`anteromedial`,agonistes:[`TA`,`FDL`,`FHL`,`TS`],focus:[`TA`,`FDL`,`FHL`,`TS`],cadreOs:Mn,marge:1.5,texte:`Le <b>tibial antérieur</b> passe en dedans de l'axe de Henke : fléchisseur dorsal, il est aussi inverseur. Avec le tibial postérieur, il donne une inversion pure : leurs actions sur la cheville s'annulent. Les <b>longs fléchisseurs</b> des orteils et de l'hallux, eux aussi médiaux, participent. Le <b>triceps sural</b>, par le tendon calcanéen, tire le talon un peu en dedans : il est faiblement inverseur.`},{titre:`L'entorse latérale de cheville`,vue:`anterolateral`,agonistes:[],antagonistes:[`FL`,`FB`],focus:[`FL`,`FB`],cadreOs:Mn,marge:1.5,texte:`C'est le traumatisme le plus fréquent de l'appareil locomoteur. Le pied part en <b>inversion forcée</b>, souvent en flexion plantaire : le ligament collatéral latéral s'étire, en commençant par son faisceau antérieur, le <b>ligament talo-fibulaire antérieur</b>. Les <b>fibulaires</b>, étirés, sont les principaux muscles capables de retenir le pied : leur rééducation prévient les récidives.`}]},eversion:{amp:15,source:Pn,chapitres:[{titre:`L'éversion et ses moteurs`,vue:`posterolateral`,agonistes:[`FL`,`FB`,`FT`,`EDL`],antagonistes:[`TP`,`TA`],cadreOs:Mn,marge:1.5,texte:`Mouvement inverse, deux fois moins ample : la plante du pied regarde en dehors. Les muscles qui passent <b>en dehors</b> de l'axe de Henke sont éverseurs : le <b>long</b> et le <b>court fibulaires</b> surtout, aidés du troisième fibulaire et du long extenseur des orteils. Le tibial postérieur et le tibial antérieur s'allongent.`},{titre:`Long et court fibulaires`,vue:`lateral`,agonistes:[`FL`,`FB`],focus:[`FL`,`FB`],cadreOs:Mn,marge:1.5,texte:`Ils naissent de la face latérale de la <b>fibula</b> et descendent derrière la <b>malléole latérale</b>, tenus par le rétinaculum des fibulaires. Le <b>court</b> se termine sur la tubérosité du cinquième métatarsien. Le <b>long</b> s'engage sous le cuboïde, traverse la plante en diagonale et se fixe sur le cunéiforme médial et la base du premier métatarsien : il abaisse le bord médial du pied. Nerf <b>fibulaire superficiel</b>.`},{titre:`Les éverseurs accessoires`,vue:`anterolateral`,agonistes:[`EDL`,`FT`],focus:[`EDL`,`FT`],cadreOs:Mn,marge:1.5,texte:`Deux muscles de la loge antérieure passent en dehors de l'axe de Henke : le <b>long extenseur des orteils</b> et le <b>troisième fibulaire</b>. Fléchisseurs dorsaux, ils sont aussi éverseurs : ils permettent une éversion en flexion dorsale, alors que les fibulaires, qui passent derrière la malléole, l'associent à une flexion plantaire. Nerf fibulaire profond.`}]}},X={kamina:`Kamina, <i>Anatomie clinique</i>, tome 1 (membres)`,gray:`<i>Gray's Anatomie pour les étudiants</i>`,kapandji:`Kapandji, <i>Anatomie fonctionnelle</i>, tome 2 (membre inférieur)`,inman:`Inman. <i>The Joints of the Ankle</i>. Williams &amp; Wilkins, 1976`,manter:`Manter. <i>Anat Rec</i> 1941;80:397-410`,stiell:`Stiell et al. <i>Ann Emerg Med</i> 1992;21:384-90`,thompson:`Thompson, Doherty. <i>J Trauma</i> 1962;2:126-9`,maganaris:`Maganaris, Baltzopoulos, Sargeant. <i>J Physiol</i> 1998;510:977-85`,silfverskiold:`Silfverskiöld. <i>Acta Chir Scand</i> 1924;56:315-30`,modele:`Modèle MyoLeg (MyoSuite), dérivé de Rajagopal et al. 2016 (Stanford)`},zn={dorsale:[{plus:[{t:`Amplitudes`,x:`Flexion dorsale de <b>20 à 30°</b>, flexion plantaire de 30 à 50°. La marche n'en demande qu'une partie : environ 10° de flexion dorsale et 20° de flexion plantaire.`},{t:`Axe`,x:`L'axe de la talo-crurale passe par les deux malléoles. La malléole latérale est plus basse et plus postérieure : l'axe est oblique en bas, en arrière et en dehors.`},{t:`À la marche`,x:`Les fléchisseurs dorsaux relèvent la pointe du pied pendant le pas ; à l'attaque du talon, ils freinent la chute de l'avant-pied.`}],s:[X.kapandji,X.kamina]},{plus:[{t:`Clinique`,x:`<b>Pied tombant</b> : atteinte du nerf fibulaire commun au col de la fibula, ou de la racine L5. Le patient lève haut le genou pour ne pas accrocher la pointe du pied : c'est le steppage.`},{t:`Examen`,x:`La marche sur les talons teste les releveurs du pied (racines L4 et L5).`},{t:`Le modèle montre`,x:`Bras de levier ≈ <b>4,3 cm</b>, le plus grand des fléchisseurs dorsaux. Sur 20° de flexion dorsale, le tibial antérieur raccourcit d'environ 1,5 cm.`}],s:[X.kamina,X.gray,X.modele]},{plus:[{t:`Examen`,x:`L'extension du gros orteil contre résistance teste la racine <b>L5</b>.`},{t:`Rétinaculums`,x:`Le rétinaculum supérieur, au-dessus des malléoles, et le rétinaculum inférieur, en Y en avant de la cheville, empêchent les tendons de prendre la corde en flexion dorsale.`},{t:`Sous le talus`,x:`Le long extenseur des orteils et le troisième fibulaire, en dehors de l'axe de Henke, sont aussi éverseurs. Le long extenseur de l'hallux passe presque sur l'axe : inverseur faible dans les descriptions classiques, presque neutre dans le modèle.`}],s:[X.kamina,X.kapandji,X.modele]},{plus:[{t:`Examen`,x:`<b>Test de Silfverskiöld</b> : on mesure la flexion dorsale genou tendu, puis genou fléchi. Limitée seulement genou tendu : le gastrocnémien est court. Limitée dans les deux positions : le soléaire ou l'articulation.`},{t:`Clinique`,x:`Un triceps rétracté fixe le pied en flexion plantaire : c'est l'<b>équin</b>.`},{t:`Le modèle montre`,x:`Sur 20° de flexion dorsale, le triceps sural s'allonge d'environ 1,4 cm.`}],s:[X.silfverskiold,X.kapandji,X.modele]},{plus:[{t:`Ordres de grandeur`,x:`Cheville à 0° : tibial antérieur ≈ 4,3 cm, long extenseur de l'hallux ≈ 3,9 cm, long extenseur des orteils ≈ 3,6 cm. En face, le triceps sural tire à ≈ 4,3 cm en arrière de l'axe.`},{t:`Limite du modèle`,x:`Le troisième fibulaire n'y figure pas, et les orteils restent immobiles : pour les extenseurs des orteils, seule l'action sur la cheville est comptée.`}],s:[X.modele]}],plantaire:[{plus:[{t:`Amplitudes`,x:`Flexion plantaire de <b>30 à 50°</b>. En charge, c'est le mouvement de la montée sur la pointe des pieds.`},{t:`Propulsion`,x:`À chaque pas, le triceps sural soulève le poids du corps : c'est de loin le muscle le plus puissant de la jambe.`}],s:[X.kapandji,X.kamina]},{plus:[{t:`Réflexe`,x:`Réflexe calcanéen (achilléen) : racine <b>S1</b> (S1-S2), nerf tibial.`},{t:`Examen`,x:`La marche sur la pointe des pieds teste le triceps sural (racine S1).`},{t:`Pompe du mollet`,x:`Le soléaire contient de gros sinus veineux : sa contraction chasse le sang vers le haut. C'est aussi un siège fréquent de thrombose veineuse.`},{t:`Le modèle montre`,x:`Sur 50° de flexion plantaire, le triceps raccourcit d'environ <b>3,6 cm</b> : 8 % de la longueur du gastrocnémien, 11 % de celle du soléaire.`}],s:[X.kamina,X.gray,X.modele]},{plus:[{t:`Clinique`,x:`<b>Rupture du tendon calcanéen</b> : douleur brutale « en coup de fouet », souvent chez un sportif de 30 à 50 ans. La flexion plantaire active reste possible (fléchisseurs accessoires), mais pas l'appui sur la pointe d'un seul pied.`},{t:`Examen`,x:`<b>Signe de Thompson</b> : patient à plat ventre, la pression du mollet n'entraîne plus la flexion plantaire du pied.`},{t:`Zone fragile`,x:`Le tendon est peu vascularisé 2 à 6 cm au-dessus de son insertion : siège habituel des ruptures et des tendinopathies.`},{t:`Bras de levier`,x:`≈ 4,3 cm dans le modèle. Les mesures par IRM chez le vivant donnent plutôt 5 à 6 cm, davantage pendant la contraction.`}],s:[X.kamina,X.thompson,X.maganaris,X.modele]},{plus:[{t:`Examen`,x:`Flexion plantaire contre résistance, genou fléchi à 90° : on teste surtout le soléaire.`},{t:`Posture`,x:`Debout, la ligne de gravité passe en avant de la cheville : le soléaire travaille en permanence pour retenir le corps, qui basculerait en avant.`},{t:`Le modèle montre`,x:`Genou fléchi à 90°, le gastrocnémien est plus court de 3,7 cm.`}],s:[X.kapandji,X.modele]},{plus:[{t:`Canal tarsien`,x:`Derrière la malléole médiale, sous le rétinaculum des fléchisseurs, passent d'avant en arrière : tibial postérieur, long fléchisseur des orteils, artère tibiale postérieure, nerf tibial, long fléchisseur de l'hallux. La compression du nerf y donne le <b>syndrome du canal tarsien</b>.`},{t:`Le modèle montre`,x:`Bras de levier de flexion plantaire ≈ 1,4 cm pour le long fléchisseur de l'hallux, moins de 1 cm pour les quatre autres, contre plus de 4 cm pour le triceps.`},{t:`Clinique`,x:`Après une rupture du tendon calcanéen, ce sont eux qui conservent une flexion plantaire active, faible.`}],s:[X.kamina,X.gray,X.modele]},{plus:[{t:`Ordres de grandeur`,x:`Cheville à 0° : triceps sural ≈ 4,3 cm, long fléchisseur de l'hallux ≈ 1,4 cm, tibial postérieur ≈ 0,9 cm, long fibulaire ≈ 0,9 cm, long fléchisseur des orteils ≈ 0,8 cm, court fibulaire ≈ 0,6 cm.`},{t:`Limite du modèle`,x:`La talo-crurale du modèle s'arrête à 40° de flexion plantaire : au-delà, les valeurs sont extrapolées.`}],s:[X.modele]}],inversion:[{plus:[{t:`Composantes`,x:`L'inversion associe adduction, supination et flexion plantaire ; l'éversion associe abduction, pronation et flexion dorsale.`},{t:`Axe`,x:`Incliné d'environ <b>42°</b> au-dessus de l'horizontale et de 16 à 23° en dedans de l'axe du pied, avec de grandes variations d'un sujet à l'autre.`},{t:`Amplitudes`,x:`Inversion d'environ 30°, éversion d'environ 15°. L'articulation transverse du tarse (talo-naviculaire et calcanéo-cuboïdienne) prolonge le mouvement vers l'avant-pied.`}],s:[X.kapandji,X.inman,X.manter]},{plus:[{t:`Clinique`,x:`<b>Insuffisance du tibial postérieur</b> : première cause de pied plat valgus acquis de l'adulte. L'arche médiale s'affaisse, l'arrière-pied part en valgus ; vu de dos, on compte « trop d'orteils » en dehors du talon.`},{t:`Examen`,x:`Montée sur la pointe d'un seul pied : normalement le talon se met en varus. Si le tibial postérieur est déficient, il reste en valgus, ou la montée est impossible.`},{t:`Le modèle montre`,x:`Bras de levier d'inversion ≈ <b>1,7 cm</b>, stable sur tout le mouvement.`}],s:[X.kamina,X.gray,X.modele]},{plus:[{t:`Le modèle montre`,x:`Bras de levier d'inversion : long fléchisseur des orteils ≈ 1,7 cm, long fléchisseur de l'hallux ≈ 1,5 cm, tibial antérieur ≈ 0,9 cm.`},{t:`Triceps sural`,x:`Presque neutre dans le modèle (moins de 0,6 cm), et son effet s'inverse au cours du mouvement : à ne pas surinterpréter.`}],s:[X.kapandji,X.modele]},{plus:[{t:`Trois faisceaux`,x:`Talo-fibulaire antérieur (le premier lésé), calcanéo-fibulaire, talo-fibulaire postérieur (rarement atteint).`},{t:`Pourquoi en flexion plantaire`,x:`Le dôme du talus est plus étroit en arrière : en flexion plantaire il a du jeu dans la mortaise, la cheville est moins stable.`},{t:`Critères d'Ottawa`,x:`Radiographie de la cheville si douleur de la région malléolaire et : douleur à la palpation du bord postérieur ou de la pointe d'une malléole, ou impossibilité de faire quatre pas. Radiographie du pied si douleur du médio-pied et : douleur à la palpation de la base du 5<sup>e</sup> métatarsien ou de l'os naviculaire, ou impossibilité de faire quatre pas.`}],s:[X.kamina,X.kapandji,X.stiell]}],eversion:[{plus:[{t:`Amplitude`,x:`Environ <b>15°</b>. L'éversion est arrêtée par le ligament collatéral médial (deltoïde) et par la malléole latérale, plus basse que la médiale.`},{t:`Équilibre`,x:`Les inverseurs sont plus puissants que les éverseurs : au repos, le pied pend en légère inversion.`}],s:[X.kapandji]},{plus:[{t:`Clinique`,x:`<b>Fracture de la base du 5<sup>e</sup> métatarsien</b> : arrachement par le court fibulaire lors d'une inversion forcée. À rechercher devant toute entorse latérale.`},{t:`Clinique`,x:`<b>Luxation des tendons fibulaires</b> : rupture de leur rétinaculum (ski, flexion dorsale forcée) ; les tendons passent en avant de la malléole, avec un ressaut.`},{t:`L'étrier`,x:`Long fibulaire et tibial antérieur se terminent sur les mêmes os (cunéiforme médial, base du premier métatarsien), l'un par dehors, l'autre par dedans.`},{t:`Le modèle montre`,x:`Bras de levier d'éversion ≈ <b>2,5 cm</b> pour les deux fibulaires : les plus grands autour de la sous-talienne.`}],s:[X.kamina,X.gray,X.modele]},{plus:[{t:`Le modèle montre`,x:`Bras de levier d'éversion du long extenseur des orteils ≈ 1,5 cm. Le troisième fibulaire ne figure pas dans le modèle.`},{t:`Variante`,x:`Le troisième fibulaire manque chez environ un sujet sur dix.`}],s:[X.kamina,X.modele]}]};for(let[e,t]of Object.entries(zn))t.forEach((t,n)=>{let r=Rn[e]?.chapitres[n];r&&Object.assign(r,t)});let Bn={o:0,i:1,sat:`patella`,tors:[0,.3],torsion:[-.12,-.01]};({...Bn}),{...Bn},{...Bn},{...Bn};let Vn={BRA:{nom:`Brachial`,re:/^Brachialis muscle$/,data:[`BRA`],etiq:/^Brachialis/},BIC:{nom:`Biceps brachial`,re:/^(Long|Short) head of biceps brachii$/,data:[`BIClong`,`BICshort`],etiq:/^Long head of biceps/},BRD:{nom:`Brachio-radial`,re:/^Brachioradialis muscle$/,data:[`BRD`],etiq:/^Brachioradialis/},TRI:{nom:`Triceps brachial`,re:/head of triceps brachii$/,data:[`TRIlat`,`TRImed`],etiq:/^Lateral head of triceps/},ANC:{nom:`Anconé`,re:/^Anconeus muscle$/,data:[`ANC`],etiq:/^Anconeus/},PT:{nom:`Rond pronateur`,court:`Rond`,re:/head of pronator teres$/,data:[`PT`],etiq:/^Superficial head of pronator teres/},PQ:{nom:`Carré pronateur`,court:`Carré`,re:/^Pronator quadratus$/,data:[`PQ`],etiq:/^Pronator quadratus/},SUP:{nom:`Supinateur`,re:/^Supinator$/,data:[`SUP`],etiq:/^Supinator/}},Hn={flexion:{amp:140,avantBras:`supination`,chapitres:[{titre:`Les trois fléchisseurs`,vue:`lateral`,agonistes:[`BRA`,`BIC`,`BRD`],antagonistes:[`TRI`],texte:`Trois muscles fléchissent le coude : le <b>brachial</b>, le <b>biceps brachial</b> et le <b>brachio-radial</b>. En face, le <b>triceps brachial</b> s'allonge : c'est l'antagoniste, il ramène le coude en extension.`},{titre:`Brachial, le fléchisseur pur`,vue:`lateral`,agonistes:[`BRA`],focus:[`BRA`],voile:[`BIC`],texte:`De la moitié inférieure de la face antérieure de l'humérus au processus coronoïde de l'ulna. L'ulna ne tourne pas : le brachial fléchit le coude <b>quelle que soit la position de l'avant-bras</b>. Court et charnu, il perd environ un quart de sa longueur en flexion complète.`},{titre:`Biceps brachial, fléchisseur et supinateur`,vue:`lateral`,agonistes:[`BIC`],focus:[`BIC`],choixAvantBras:!0,texte:`Il se termine sur la tubérosité du radius. <b>En supination</b>, son tendon tire en ligne droite : le bras de levier est maximal. <b>En pronation</b>, le tendon s'enroule autour du radius et le biceps fléchit moins bien. Coude fléchi, c'est aussi le supinateur le plus puissant.`,donnee:`biceps`},{titre:`Brachio-radial, en position neutre`,vue:`lateral`,agonistes:[`BRD`],focus:[`BRD`],avantBras:`neutre`,texte:`Du bord latéral de l'humérus (crête supracondylaire latérale) au processus styloïde du radius. Loin de l'axe du coude, il a le plus grand bras de levier. Il travaille surtout <b>pouce en haut</b> (porter un verre). Piège classique : c'est un fléchisseur innervé par le <b>nerf radial</b>.`,donnee:`brd`},{titre:`Triceps brachial, l'antagoniste`,vue:`posterolateral`,agonistes:[],antagonistes:[`TRI`,`ANC`],focus:[`TRI`,`ANC`],texte:`Trois chefs (long, latéral, médial) sur l'olécrâne. Pendant la flexion, il s'allonge et s'enroule sur l'extrémité inférieure de l'humérus. C'est le seul extenseur puissant du coude, aidé de l'<b>anconé</b> (nerf radial pour les deux).`},{titre:`Le bras de levier`,vue:`lateral`,agonistes:[`BRA`,`BIC`,`BRD`],antagonistes:[`TRI`],graphe:!0,texte:`Distance entre l'axe du coude et la ligne de traction du muscle. Presque nul coude tendu, il augmente avec la flexion : maximal vers 100° pour le biceps, en fin de flexion pour le brachio-radial. Un muscle tire plus efficacement quand son bras de levier est grand.`}]},extension:{amp:130,avantBras:`supination`,chapitres:[{titre:`Du coude fléchi au bras tendu`,vue:`posterolateral`,agonistes:[`TRI`,`ANC`],antagonistes:[`BRA`,`BIC`],texte:`Le coude part de <b>130° de flexion</b>. Le triceps tire sur l’olécrâne et redresse l’avant-bras. En avant, le brachial et le biceps s’allongent.`},{titre:`Le tendon du triceps`,vue:`dos`,agonistes:[`TRI`],texte:`Les trois chefs du <b>triceps</b> convergent vers l’olécrâne, à l’arrière de l’ulna. Seul le chef long franchit aussi l’épaule.`},{titre:`L’anconé`,vue:`posterolateral`,agonistes:[`ANC`],texte:`Ce petit muscle relie l’épicondyle latéral de l’humérus à la partie haute de l’ulna. Il <b>assiste le triceps</b> pendant l’extension.`}]},pronation:{amp:85,chapitres:[{titre:`Les deux pronateurs`,vue:`avantbras`,agonistes:[`PT`,`PQ`],antagonistes:[`SUP`,`BIC`],texte:`Le radius tourne autour de l'ulna, qui reste fixe : la paume passe vers le bas (taper au clavier). Le <b>rond pronateur</b> en haut et le <b>carré pronateur</b> en bas enroulent le radius sur l'ulna. Le supinateur et le biceps s'allongent.`},{titre:`Rond pronateur`,vue:`avantbras`,agonistes:[`PT`],focus:[`PT`],texte:`De l'épicondyle médial (chef huméral) et du processus coronoïde (chef ulnaire) au milieu de la face latérale du radius. Pronateur rapide et puissant, accessoirement fléchisseur du coude. Le <b>nerf médian</b> passe entre ses deux chefs.`},{titre:`Carré pronateur`,vue:`avantbras`,agonistes:[`PQ`],focus:[`PQ`],texte:`Muscle profond et quadrilatère, tendu en travers entre le quart distal de l'ulna et celui du radius. C'est le <b>pronateur principal</b> : il agit dans toute pronation, même lente et sans résistance (nerf interosseux antérieur, branche du médian).`}]},curl:{amp:130,avantBras:`supination`,effort:!0,source:`Effort estimé : optimisation statique sur le modèle MyoArm (MyoSuite, dérivé de MoBL-ARMS, Stanford), haltère de 5 kg, mouvement lent.`,chapitres:[{titre:`Curl classique, paume vers le haut`,vue:`prise`,avantBras:`supination`,agonistes:[`BRA`,`BIC`,`BRD`],antagonistes:[`TRI`],graphe:`effort`,texte:`Haltère de 5 kg, bras le long du corps. L'effort au coude culmine vers <b>90°</b>, avant-bras horizontal (≈ 18 N·m), et s'effondre en haut du mouvement. Le <b>brachial</b> fournit près de la moitié du couple, le <b>biceps</b> environ un quart, le <b>brachio-radial</b> le reste. Le triceps se tait.`},{titre:`Curl marteau, pouce en haut`,vue:`prise`,avantBras:`neutre`,agonistes:[`BRA`,`BRD`,`BIC`,`PT`,`PQ`],antagonistes:[`TRI`],graphe:`effort`,texte:`En position neutre, le biceps tirerait aussi l'avant-bras en supination : les <b>pronateurs</b> devraient le retenir. Le modèle le met donc au repos (moins de 10 % du couple) et confie le travail au <b>brachial</b> et au <b>brachio-radial</b>, dont c'est la meilleure position.`},{titre:`Curl inversé, paume vers le bas`,vue:`prise`,avantBras:`pronation`,agonistes:[`BRA`,`BIC`,`BRD`],antagonistes:[`TRI`],graphe:`effort`,texte:`Paume vers le bas, le tendon du biceps s'enroule autour du radius et son bras de levier de flexion raccourcit. Le <b>brachial</b>, indifférent à la rotation de l'avant-bras, reste le moteur principal.`},{titre:`Comparer les trois prises`,vue:`prise`,choixAvantBras:!0,agonistes:[`BRA`,`BIC`,`BRD`],antagonistes:[`TRI`],donnee:`curl`,texte:`Change de prise et compare la part de chaque fléchisseur. Le <b>brachial</b> travaille dans toutes les prises. En marteau, le <b>biceps</b> décroche et le <b>brachio-radial</b> prend le relais. Paume vers le bas, le modèle garde le biceps actif ; les mesures sur de vrais sujets le trouvent moins actif qu'en supination.`}]},supination:{amp:90,chapitres:[{titre:`Les deux supinateurs`,vue:`avantbras`,agonistes:[`SUP`,`BIC`],antagonistes:[`PT`,`PQ`],texte:`Le radius se déroule autour de l'ulna : la paume regarde vers le haut (porter la soupe). Le <b>supinateur</b> et le <b>biceps brachial</b> se raccourcissent, les pronateurs s'allongent.`},{titre:`Supinateur`,vue:`avantbras`,agonistes:[`SUP`],focus:[`SUP`],texte:`Il s'enroule autour du col du radius, depuis l'épicondyle latéral et la crête du supinateur de l'ulna. Il assure seul la supination lente, coude tendu. La branche profonde du <b>nerf radial</b> le traverse (arcade de Frohse).`},{titre:`Biceps, la supination en force`,vue:`avantbras`,agonistes:[`BIC`],focus:[`BIC`],texte:`Coude fléchi à 90°, le biceps devient le <b>supinateur le plus puissant</b> : son tendon, enroulé autour du radius en pronation, se déroule en tirant sur la tubérosité. Coude tendu, il supine beaucoup moins.`,donnee:`biceps_sup`}]}},Un=`coude`,Wn={};function Gn(e,t,n){Wn[e]={charger:t,serie:n}}function Kn(e,t,n){if(n<=e[0])return t[0];if(n>=e[e.length-1])return t[t.length-1];let r=1;for(;e[r]<n;)r++;let i=(n-e[r-1])/(e[r]-e[r-1]);return t[r-1]+(t[r]-t[r-1])*i}function qn(e,t,n){return Wn[Un]?Wn[Un].serie(e,t,n):(Vn[e],null)}let Jn=e=>e===`extension`&&!0,Yn=(e,t)=>Jn(e)?130-t:e===`pronation`?-t:t;function Xn(e,t,n,r){let i=qn(e,t,r);if(!i)return null;let a=Yn(t,n),o=Kn(i.xs,i.L,Yn(t,0)),s=Kn(i.xs,i.L,a),c=Kn(i.xs,i.r,a);return(t===`pronation`||Jn(t))&&(c=-c),{dL:s/o-1,dLcm:s-o,r:c}}let Z={kamina:`Kamina, <i>Anatomie clinique</i>, tome 1 (membres)`,gray:`<i>Gray's Anatomie pour les étudiants</i>`,morrey81:`Morrey, Askew, Chao. <i>J Bone Joint Surg Am</i> 1981;63:872-7`,morrey85:`Morrey, Askew, An et al. <i>J Bone Joint Surg Am</i> 1985;67:418-21`,odriscoll:`O'Driscoll, Goncalves, Dietz. <i>Am J Sports Med</i> 2007;35:1865-9`,modele:`Modèle MyoArm (MyoSuite), dérivé de MoBL-ARMS (Stanford)`,marcolin:`Marcolin et al., <i>Sports</i> 2023 (curl de culturistes, trois prises)`,kleiber:`Kleiber et al., <i>Front Physiol</i> 2015;6:215`},Zn={flexion:[{plus:[{t:`Amplitudes`,x:`Flexion active d'environ <b>140°</b>, passive de 160°. La flexion s'arrête sur le contact des masses musculaires et les butées osseuses (tête radiale, processus coronoïde).`},{t:`Au quotidien`,x:`La plupart des gestes de la vie courante tiennent dans un arc de <b>30 à 130°</b> de flexion : un coude raide dans cet arc reste fonctionnel.`},{t:`Position de fonction`,x:`Coude fléchi à 90°, avant-bras en légère pronation (environ 20°) : c'est la position d'immobilisation.`},{t:`Angle de port`,x:`Coude tendu, le bras et l'avant-bras forment un angle de 160 à 170° ouvert en dehors (<i>cubitus valgus</i> physiologique), dû à l'obliquité de la trochlée.`}],s:[Z.kamina,Z.morrey81]},{plus:[{t:`Clinique`,x:`<b>Lésion du nerf musculo-cutané</b> : biceps et brachial paralysés, mais la flexion reste possible, plus faible, grâce au brachio-radial (nerf radial) et au rond pronateur (nerf médian).`},{t:`Le modèle montre`,x:`Son bras de levier (≈ 2,4 cm au maximum, vers 110°) est le même en supination, en position neutre et en pronation : c'est le fléchisseur « universel ».`}],s:[Z.kamina,Z.modele]},{plus:[{t:`Le modèle montre`,x:`Bras de levier maximal ≈ <b>4,3 cm</b> vers 80° en supination. Coude tendu en pronation, il devient même légèrement négatif : le biceps ne fléchit presque plus.`},{t:`Clinique`,x:`<b>Rupture du tendon distal</b> (souvent un homme de 40 à 60 ans, effort en charge) : sans réparation, environ <b>40 %</b> de force perdue en supination et 30 % en flexion (petite série historique).`},{t:`Examen`,x:`<b>Hook test</b> : coude fléchi à 90°, avant-bras en supination, on accroche le tendon du biceps au pli du coude avec l'index. Tendon absent : rupture probable. Un test négatif n'élimine pas une rupture partielle.`},{t:`Réflexe`,x:`Réflexe bicipital : racine C5 (C5-C6), nerf musculo-cutané.`}],s:[Z.kamina,Z.morrey85,Z.odriscoll,Z.modele]},{plus:[{t:`Deux rôles`,x:`Quand la main bouge librement, il stabilise surtout le coude. Main fixée (traction, grimper), sa composante de flexion devient nette.`},{t:`Le modèle montre`,x:`Le plus grand bras de levier des fléchisseurs : jusqu'à <b>8 à 9 cm</b> en fin de flexion. En prono-supination, il ramène l'avant-bras vers la position neutre, d'où qu'il parte.`},{t:`Réflexe`,x:`Réflexe stylo-radial : racine C6 (C5-C6), nerf radial.`}],s:[Z.kamina,Z.modele]},{plus:[{t:`Efficacité`,x:`Le triceps est le plus efficace en légère flexion (vers 30°). Au-delà, sa composante stabilisatrice prend le pas. Le modèle le confirme : bras de levier maximal vers 25°.`},{t:`Clinique`,x:`<b>Fracture de la diaphyse humérale</b> : le nerf radial, plaqué dans son sillon, peut être lésé. Main tombante et dos de la main insensible ; le triceps, innervé plus haut, est le plus souvent épargné.`},{t:`Réflexe`,x:`Réflexe tricipital : racine C7, nerf radial.`}],s:[Z.kamina,Z.gray,Z.modele]},{plus:[{t:`Ordres de grandeur`,x:`Coude à 90° : brachio-radial ≈ 6,5 cm, biceps ≈ 4 cm, brachial ≈ 2,3 cm, triceps ≈ 1,6 cm. Pour la même force, le brachio-radial produit le plus de couple ; le brachial compense par sa grosse section.`}],s:[Z.modele]}],pronation:[{plus:[{t:`Amplitudes`,x:`Coude fléchi à 90°, pouce en haut : <b>80°</b> de pronation et 85° de supination. On les mesure coude fléchi, bras au corps, pour que l'épaule n'ajoute pas sa rotation.`},{t:`Au quotidien`,x:`Environ <b>50° de pronation et 50° de supination</b> suffisent à la plupart des gestes.`},{t:`Axe`,x:`Il passe par la tête radiale et la tête ulnaire. Dans les gestes habituels, l'ulna bouge un peu et l'axe passe par le médius.`}],s:[Z.kamina,Z.morrey81]},{plus:[{t:`Clinique`,x:`Le nerf médian passe entre ses deux chefs : il peut y être comprimé (<b>syndrome du rond pronateur</b>).`},{t:`Le modèle montre`,x:`Bras de levier de pronation maximal en position neutre (≈ 1,2 cm). Il fléchit aussi un peu le coude (≈ 1,5 cm vers 105°).`}],s:[Z.kamina,Z.modele]},{plus:[{t:`Examen`,x:`Pronation contre résistance, <b>coude fléchi au maximum</b> : le rond pronateur, raccourci, ne peut plus aider ; on teste le carré pronateur.`},{t:`Clinique`,x:`<b>Atteinte du nerf interosseux antérieur</b> : aucun trouble sensitif ; le patient ne peut plus faire le « OK » (pouce-index en rond), et la pronation coude fléchi est affaiblie.`}],s:[Z.kamina]}],curl:[{plus:[{t:`Pourquoi 90°`,x:`Le couple de la charge vaut poids × distance horizontale entre l'haltère et le coude : nul bras tendu ou coude complètement fléchi, maximal avant-bras horizontal. C'est le « point dur » du mouvement.`},{t:`Méthode`,x:`Le modèle répartit le couple entre les muscles en minimisant la somme des activations au carré (optimisation statique). C'est une estimation sur un sujet moyen, pas une mesure de l'activité électrique (EMG).`}],s:[Z.modele]},{plus:[{t:`Mesures (EMG)`,x:`Chez des culturistes, le biceps est environ <b>12 % moins actif</b> en marteau qu'en supination : le modèle retrouve cette baisse.`}],s:[Z.marcolin,Z.modele]},{plus:[{t:`Mesures (EMG)`,x:`En curl inversé, le biceps est environ <b>19 % moins actif</b> qu'en supination. Le modèle, lui, le garde aussi actif : en pronation complète il ne lui prête plus d'effet de supination à freiner. Les études EMG ne s'accordent pas non plus sur le brachio-radial.`}],s:[Z.marcolin,Z.kleiber,Z.modele]},{plus:[{t:`À retenir`,x:`Pour cibler le biceps : paume vers le haut (c'est là que l'EMG le trouve le plus actif). Pour le brachio-radial et le brachial : pouce en haut. Le brachial travaille quelle que soit la prise.`}],s:[Z.marcolin,Z.modele]}],supination:[{plus:[{t:`Accessoire`,x:`Main en pronation, le brachio-radial aide à supiner jusqu'à la position neutre (le modèle le montre : son bras de levier change de signe au passage).`},{t:`Au quotidien`,x:`Visser, tourner une clé, une poignée : gestes de supination, plus puissants que la pronation grâce au biceps.`}],s:[Z.kamina,Z.modele]},{plus:[{t:`Toujours actif`,x:`Enroulé autour du col du radius, il agit quelle que soit la position du coude.`},{t:`Clinique`,x:`<b>Compression de la branche profonde du nerf radial</b> sous l'arcade du supinateur : extension des doigts impossible, sans trouble sensitif ; le poignet se relève encore (long extenseur radial du carpe innervé plus haut).`}],s:[Z.kamina]},{plus:[{t:`Le modèle montre`,x:`Coude à 90°, son bras de levier de supination atteint ≈ <b>1,7 cm</b>, soit deux fois celui du supinateur (≈ 0,8 cm), avec un maximum un peu au-delà de la position neutre.`},{t:`Clinique`,x:`C'est surtout la supination qui s'affaiblit après une rupture du tendon distal du biceps (environ 40 % de force perdue sans réparation).`}],s:[Z.kamina,Z.morrey85,Z.modele]}]};for(let[e,t]of Object.entries(Zn))t.forEach((t,n)=>{let r=Hn[e]?.chapitres[n];r&&Object.assign(r,t)});let Qn=`Longueurs et bras de levier : modèle MyoLeg (MyoSuite), dérivé du modèle corps entier de Rajagopal et al. 2016 (Stanford) ; flexion calculée jusqu'à 120°.`,$n=`Pas de chiffres pour les rotations : le modèle MyoLeg n'a pas de rotation axiale libre du genou.`,er={flexion:{amp:130,source:Qn,chapitres:[{titre:`Les fléchisseurs du genou`,vue:`posterolateral`,agonistes:[`SM`,`ST`,`BF`,`GRA`,`SAR`,`GAS`],antagonistes:[`QUA`],texte:`Les <b>ischio-jambiers</b> (semi-membraneux, semi-tendineux, biceps fémoral) sont les fléchisseurs principaux. Le <b>gracile</b>, le <b>sartorius</b>, le <b>gastrocnémien</b> et le <b>poplité</b> les aident. En avant, le <b>quadriceps</b> s'allonge : c'est l'antagoniste, seul extenseur du genou.`},{titre:`Ischio-jambiers, les fléchisseurs principaux`,vue:`dos`,agonistes:[`SM`,`ST`,`BF`],focus:[`SM`,`ST`,`BF`],donnee:`ischios`,texte:`Ils naissent de la <b>tubérosité ischiatique</b> (sauf le chef court du biceps, né de la ligne âpre) et croisent deux articulations : extenseurs de la hanche, fléchisseurs du genou. Semi-membraneux et semi-tendineux se terminent en dedans, sur le tibia ; le biceps en dehors, sur la <b>tête de la fibula</b>. Nerf ischiatique : contingent tibial, sauf le chef court (fibulaire commun).`},{titre:`La patte d'oie : trois muscles, trois nerfs`,vue:`anteromedial`,agonistes:[`SAR`,`GRA`,`ST`],focus:[`SAR`,`GRA`,`ST`],texte:`Sartorius, gracile et semi-tendineux se terminent ensemble sur la face médiale du tibia, sous le plateau : c'est la <b>patte d'oie</b>. Un muscle par loge de la cuisse, donc trois nerfs : <b>fémoral</b> (sartorius), <b>obturateur</b> (gracile), <b>ischiatique</b> (semi-tendineux). Ils fléchissent le genou, le tournent en dedans et le retiennent en dedans, contre le valgus.`},{titre:`Gastrocnémien et poplité`,vue:`dos`,agonistes:[`GAS`,`POP`],focus:[`GAS`,`POP`],texte:`Le <b>gastrocnémien</b> naît au-dessus des condyles fémoraux : il croise le genou et la cheville. Fléchisseur accessoire du genou, il est surtout fléchisseur plantaire. Le <b>poplité</b>, court et profond, va du condyle latéral du fémur à la face postérieure du tibia : il <b>déverrouille</b> le genou au début de la flexion. Nerf tibial pour les deux.`},{titre:`Quadriceps, l'antagoniste`,vue:`anterolateral`,agonistes:[],antagonistes:[`QUA`],focus:[`QUA`],texte:`Quatre chefs : le <b>droit fémoral</b>, bi-articulaire, né de l'os coxal, et trois vastes (médial, latéral, intermédiaire) nés du fémur. Ils se réunissent en un <b>tendon quadricipital</b> qui s'insère sur la patella ; le <b>ligament patellaire</b> le prolonge jusqu'à la tubérosité tibiale. Pendant la flexion, le quadriceps s'allonge et son tendon s'enroule sur la trochlée. Nerf fémoral.`},{titre:`La patella, une poulie`,vue:`lateral`,agonistes:[],antagonistes:[`QUA`],focus:[`QUA`],texte:`Os sésamoïde pris dans l'appareil extenseur, la patella éloigne le tendon de l'axe du genou : elle <b>augmente le bras de levier</b> du quadriceps. Le ligament patellaire ne s'allonge pas : la patella reste à distance fixe de la tubérosité tibiale. Elle glisse de haut en bas dans la <b>trochlée</b>, puis s'engage entre les condyles en flexion profonde.`},{titre:`Le bras de levier`,vue:`posterolateral`,agonistes:[`ST`,`SM`,`BF`,`GRA`,`SAR`,`GAS`],antagonistes:[`QUA`],graphe:!0,texte:`Distance entre l'axe du genou et la ligne de traction du muscle. Celui des ischio-jambiers est maximal vers <b>60°</b> de flexion, puis diminue : en flexion profonde, les tendons se rapprochent de l'axe. Le gastrocnémien, né tout près de l'axe, garde un petit bras de levier.`}]},extension:{amp:130,source:Qn,chapitres:[{titre:`Le quadriceps, seul extenseur`,vue:`anterolateral`,agonistes:[`QUA`],antagonistes:[`SM`,`ST`,`BF`],texte:`Le <b>quadriceps fémoral</b> est le seul extenseur du genou. Ses quatre chefs se raccourcissent et tirent sur la patella, que le ligament patellaire relie à la tubérosité tibiale : la jambe se redresse. En arrière, les <b>ischio-jambiers</b> s'allongent : ce sont les antagonistes.`},{titre:`Droit fémoral, le chef bi-articulaire`,vue:`anterolateral`,agonistes:[`DF`],focus:[`DF`],donnee:`droit_femoral`,texte:`C'est le seul chef né de l'os coxal (épine iliaque antéro-inférieure et rebord de l'acétabulum) : il croise la hanche et le genou. Fléchisseur de la hanche, extenseur du genou. <b>Hanche fléchie</b>, il est déjà raccourci et étend moins bien le genou ; <b>hanche en extension</b>, il est étiré et plus efficace : c'est l'armé de la frappe de balle.`},{titre:`Les trois vastes`,vue:`face`,agonistes:[`VL`,`VM`,`VI`],focus:[`VL`,`VM`,`VI`],texte:`Nés du fémur, ils ne croisent que le genou : ce sont des extenseurs purs. Le <b>vaste latéral</b> est le plus volumineux. Le <b>vaste médial</b> descend le plus bas ; ses fibres distales, obliques, retiennent la patella en dedans. Le <b>vaste intermédiaire</b>, profond, est caché sous le droit fémoral.`},{titre:`L'appareil extenseur`,vue:`lateral`,agonistes:[`QUA`],focus:[`QUA`],texte:`Quadriceps, <b>tendon quadricipital</b>, <b>patella</b>, <b>ligament patellaire</b>, tubérosité tibiale : une seule chaîne transmet la force à la jambe. La patella y joue le rôle d'une poulie : elle écarte le tendon de l'axe du genou. Une rupture à n'importe quel étage de cette chaîne supprime l'extension active.`},{titre:`Les derniers degrés`,vue:`anterolateral`,agonistes:[`QUA`],antagonistes:[`SM`,`ST`,`BF`],texte:`La fin de l'extension est la plus exigeante pour le quadriceps : c'est là qu'un quadriceps affaibli décroche en premier (déficit d'extension active). En toute fin de course, le tibia tourne de quelques degrés en dehors : le genou se <b>verrouille</b>, et la station debout ne demande presque plus d'effort musculaire.`}]},rot_lat:{amp:40,source:$n,chapitres:[{titre:`Une rotation réservée au genou fléchi`,vue:`dos`,agonistes:[`BF`],antagonistes:[`SM`,`ST`,`GRA`,`SAR`,`POP`],texte:`Genou tendu, les ligaments collatéraux et croisés sont tendus : aucune rotation n'est possible. Genou fléchi à 90°, ils se détendent et la jambe tourne autour de l'axe du tibia. Le <b>biceps fémoral</b> la tourne en dehors ; les muscles médiaux s'allongent.`},{titre:`Biceps fémoral, le rotateur latéral`,vue:`posterolateral`,agonistes:[`BF`],focus:[`BF`],texte:`C'est le seul ischio-jambier terminé en dehors, sur la <b>tête de la fibula</b> : il tourne la jambe en dehors. Son tendon se palpe au bord latéral du creux poplité. Le <b>nerf fibulaire commun</b> longe son bord médial, puis contourne le col de la fibula. Le tenseur du fascia lata, par le tractus ilio-tibial, l'aide un peu.`}]},rot_med:{amp:30,source:$n,chapitres:[{titre:`Les rotateurs médiaux`,vue:`dos`,agonistes:[`SM`,`ST`,`GRA`,`SAR`,`POP`],antagonistes:[`BF`],texte:`Cinq muscles tournent la jambe en dedans : les trois de la <b>patte d'oie</b> (sartorius, gracile, semi-tendineux), le <b>semi-membraneux</b> et le <b>poplité</b>. Tous se terminent sur le versant médial ou postérieur du tibia. Le biceps fémoral s'allonge.`},{titre:`Poplité, la clé du genou`,vue:`dos`,agonistes:[`POP`],focus:[`POP`],texte:`En fin d'extension, le tibia tourne de quelques degrés en dehors : le genou se <b>verrouille</b>. Pour fléchir à nouveau, le poplité tourne le tibia en dedans (ou le fémur en dehors, pied au sol) : il déverrouille le genou. Son tendon naît dans l'articulation, sur le condyle latéral, et passe sous le ligament collatéral fibulaire.`}]}},Q={kamina:Z.kamina,gray:Z.gray,kapandji:`Kapandji, <i>Anatomie fonctionnelle</i>, tome 2 (membre inférieur)`,kaufer:`Kaufer. <i>J Bone Joint Surg Am</i> 1971;53:1551-60`,modele:`Modèle MyoLeg (MyoSuite), dérivé de Rajagopal et al. 2016 (Stanford)`},tr={flexion:[{plus:[{t:`Amplitudes`,x:`Flexion active d'environ <b>140°</b> hanche fléchie, 120° hanche en extension ; passive jusqu'à 160° (le talon touche la fesse).`},{t:`Extension`,x:`C'est la position de référence (0°). Une hyperextension de 5 à 10° est fréquente : le <i>genu recurvatum</i>.`}],s:[Q.kapandji,Q.kamina]},{plus:[{t:`Le modèle montre`,x:`Du genou tendu au genou fléchi à 120°, ils raccourcissent de 8 à 11 cm, soit environ un cinquième de leur longueur.`},{t:`Deux articulations`,x:`Hanche fléchie, ils sont déjà étirés : c'est ce qui empêche de toucher ses pieds jambes tendues. Hanche en extension, ils sont raccourcis et fléchissent moins bien le genou.`},{t:`Clinique`,x:`<b>Lésion musculaire du sprinteur</b> : elle touche surtout le chef long du biceps fémoral, à la jonction entre muscle et tendon.`}],s:[Q.kamina,Q.kapandji,Q.modele]},{plus:[{t:`Clinique`,x:`<b>Tendino-bursite de la patte d'oie</b> : douleur de la face médiale du tibia, quelques centimètres sous l'interligne.`},{t:`Chirurgie`,x:`Les tendons du gracile et du semi-tendineux servent de greffe pour reconstruire le ligament croisé antérieur.`},{t:`Le modèle montre`,x:`Presque inefficace genou tendu (bras de levier ≈ 1,8 cm), le sartorius gagne en efficacité avec la flexion (≈ 4,7 cm à 90°).`}],s:[Q.kamina,Q.modele]},{plus:[{t:`Deux articulations`,x:`Genou fléchi, le gastrocnémien est détendu : la flexion dorsale de la cheville est plus ample, et la flexion plantaire repose davantage sur le soléaire.`},{t:`Clinique`,x:`<b>Kyste poplité</b> (de Baker) : distension de la bourse située entre le chef médial du gastrocnémien et le semi-membraneux.`},{t:`Variante`,x:`La <i>fabella</i> est un os sésamoïde inconstant, dans le chef latéral du gastrocnémien.`}],s:[Q.kamina,Q.gray]},{plus:[{t:`Le modèle montre`,x:`Entre 0 et 120° de flexion, le quadriceps s'allonge d'environ <b>7 cm</b> : près d'un quart de la longueur des vastes.`},{t:`Réflexe`,x:`Réflexe patellaire : racine L4 (L3-L4), nerf fémoral.`},{t:`Clinique`,x:`<b>Rupture de l'appareil extenseur</b> : extension active impossible. Tendon quadricipital surtout après 40 ans (patella basse), ligament patellaire surtout avant (patella haute).`}],s:[Q.kamina,Q.gray,Q.modele]},{plus:[{t:`Sans patella`,x:`Après ablation de la patella, le quadriceps doit développer nettement plus de force pour étendre le genou (jusqu'à 30 % de plus en fin d'extension).`},{t:`Contraintes`,x:`Plus le genou est fléchi en charge (escaliers, accroupissement), plus la patella est plaquée contre le fémur : c'est là que les douleurs fémoro-patellaires s'expriment.`}],s:[Q.kaufer,Q.kapandji]},{plus:[{t:`Ordres de grandeur`,x:`Genou à 60° : semi-tendineux ≈ 6,3 cm, gracile ≈ 5,4 cm, semi-membraneux ≈ 5,3 cm, biceps fémoral ≈ 4,5 cm, sartorius ≈ 4,2 cm, gastrocnémien ≈ 2,6 cm.`},{t:`Limite du modèle`,x:`Les valeurs du quadriceps ne sont pas affichées : dans ce modèle, son bras de levier est signalé comme imprécis.`}],s:[Q.modele]}],extension:[{plus:[{t:`Amplitudes`,x:`L'extension ramène le genou à <b>0°</b>. Au-delà, 5 à 10° d'hyperextension passive sont fréquents (<i>genu recurvatum</i>).`},{t:`Innervation`,x:`Nerf fémoral (racines L2 à L4) pour les quatre chefs.`}],s:[Q.kamina,Q.kapandji]},{plus:[{t:`Le modèle montre`,x:`Genou tendu, il mesure environ 51 cm hanche en rectitude et 44 cm hanche fléchie à 90° : 7 cm de moins.`},{t:`Clinique`,x:`<b>Lésion du droit fémoral</b> du footballeur : elle survient à la frappe, quand le muscle étiré par l'extension de la hanche se contracte brutalement.`}],s:[Q.kamina,Q.modele]},{plus:[{t:`Clinique`,x:`Après un traumatisme ou une chirurgie du genou, le quadriceps fond vite ; l'amyotrophie se voit d'abord sur le <b>vaste médial</b>.`},{t:`Patella`,x:`La traction du quadriceps tend à porter la patella en dehors ; le vaste médial et le rétinaculum médial la retiennent.`}],s:[Q.kamina,Q.kapandji]},{plus:[{t:`Examen`,x:`Appareil extenseur rompu : le patient ne peut pas décoller le talon du lit, jambe tendue.`},{t:`Réflexe`,x:`Réflexe patellaire : racine L4 (L3-L4), nerf fémoral.`}],s:[Q.kamina,Q.gray]},{plus:[{t:`Le modèle montre`,x:`De 120° de flexion à l'extension complète, le quadriceps raccourcit d'environ <b>7 cm</b>.`}],s:[Q.kapandji,Q.modele]}],rot_lat:[{plus:[{t:`Amplitudes`,x:`Genou fléchi à 90° : environ <b>40°</b> de rotation latérale et 30° de rotation médiale. Genou tendu : aucune.`},{t:`Rotation automatique`,x:`En fin d'extension, le tibia tourne de quelques degrés en dehors sans intervention volontaire : c'est le verrouillage du genou.`}],s:[Q.kapandji]},{plus:[{t:`Clinique`,x:`<b>Atteinte du nerf fibulaire commun</b> au col de la fibula (fracture, plâtre trop serré, jambes croisées) : pied tombant et steppage.`}],s:[Q.kamina]}],rot_med:[{plus:[{t:`Rapport de force`,x:`Les rotateurs médiaux sont plus nombreux et, ensemble, plus puissants que le rotateur latéral.`}],s:[Q.kapandji]},{plus:[{t:`Innervation`,x:`Nerf tibial.`},{t:`Stabilité`,x:`Le poplité fait partie des structures de l'angle postéro-latéral du genou, qui s'opposent à la rotation latérale excessive du tibia.`}],s:[Q.kamina,Q.gray]}]};for(let[e,t]of Object.entries(tr))t.forEach((t,n)=>{let r=er[e]?.chapitres[n];r&&Object.assign(r,t)});Math.PI/180;let nr=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},rr=(e,t)=>{let n=.75*t;return e<=n?e:n+(t-n)*(1-Math.exp(-(e-n)/(t-n)))};function ir(e,t,n,r,i){let a=Math.cos(i),o=Math.sin(i),s=e[t]-n.x,c=e[t+1]-n.y,l=e[t+2]-n.z,u=(r.x*s+r.y*c+r.z*l)*(1-a);e[t]=n.x+s*a+(r.y*l-r.z*c)*o+r.x*u,e[t+1]=n.y+c*a+(r.z*s-r.x*l)*o+r.y*u,e[t+2]=n.z+l*a+(r.x*c-r.y*s)*o+r.z*u}function ar(e,t,n,r){let i=Math.cos(r),a=Math.sin(r),o=e[t],s=e[t+1],c=e[t+2],l=(n.x*o+n.y*s+n.z*c)*(1-i);e[t]=o*i+(n.y*c-n.z*s)*a+n.x*l,e[t+1]=s*i+(n.z*o-n.x*c)*a+n.y*l,e[t+2]=c*i+(n.x*s-n.y*o)*a+n.z*l}function or(e,t,n,r,i,a,o,s,c,l){let u=Math.sin(r/2),d=n.x*u,f=n.y*u,p=n.z*u,m=Math.cos(r/2),h=a*l-o*c,g=o*s-i*l,_=i*c-a*s,v=1+i*s+a*c+o*l;v<1e-5&&(h=n.x,g=n.y,_=n.z,v=0);let y=1/Math.hypot(h,g,_,v);h*=y,g*=y,_*=y,v*=y,e[t]=v*d+h*m+g*p-_*f,e[t+1]=v*f-h*p+g*m+_*d,e[t+2]=v*p+h*f-g*d+_*m,e[t+3]=v*m-h*d-g*f-_*p}var sr=class extends vn{preparerTrajet(e,t,n){let r=super.preparerTrajet(e,t,n);return r&&t.trajet===`tendon`&&this.preparerTendon(e,t),r}preparerTendon(e,t){let n=e.C0.length/3,r=e.m.geometry.attributes.aTendon,i=new Float32Array(n),a=new Float32Array(n);for(let t=0;t<e.nv;t++){let n=Math.round(e.kv[t]);i[n]+=r?1-r.getX(t):1,a[n]++}for(let e=0;e<n;e++)i[e]=a[e]?i[e]/a[e]:0;for(let e=1;e<n-1;e++)a[e]||(i[e]=(i[e-1]+i[e+1])/2);let o=t.ventre??-.03,s=new z;for(let t=0;t<n;t++)i[t]*=1-nr(o-.02,o,this.hauteur(s.fromArray(e.C0,t*3)));for(let e=0;e<2;e++){let e=i.slice(0);for(let t=1;t<n-1;t++)i[t]=.5*e[t]+.25*(e[t-1]+e[t+1])}let c=0;for(let t=1;t<n;t++)c+=i[t]*(e.A0[t]-e.A0[t-1]);if(c>.02){e.souple=i,e.Wc=new Float32Array(n);for(let t=1;t<n;t++)e.Wc[t]=e.Wc[t-1]+i[t]*(e.A0[t]-e.A0[t-1]);let t=0;e.ventre=0;for(let r=1;r<n;r++)if(t+=i[r]*(e.A0[r]-e.A0[r-1]),t>=c/2){e.ventre=r;break}}let l=e.G.length/3,u=e.T0,d=e.C0;for(let e=0;e<n;e++){let t=Math.max(0,e-1)*3,r=Math.min(n-1,e+1)*3,i=d[r]-d[t],a=d[r+1]-d[t+1],o=d[r+2]-d[t+2],s=1/(Math.hypot(i,a,o)||1);u[e*3]=i*s,u[e*3+1]=a*s,u[e*3+2]=o*s}e.tendon={M:l,SUB:(l-1)/(n-1),K:n,PSI:new Float32Array(l),TG:new Float32Array(l*3),U:new Float32Array(l*3)}}preparerPose(e){super.preparerPose(e);let t=this.oH,n=this.oHs.rangee1||null,r=this.H.distal;if(this.plis=[],!t)return;let i=(e,t,n)=>{if(Math.abs(n)<1e-9)return;let i=r.clone().addScaledVector(t,-r.dot(t)).normalize();this.plis.push({O:e,n:t,a:n,u:i,e:new z().crossVectors(t,i),tg:Math.tan(n/2)})};if(i(this.H.pivot,t.axe,t.angle-(n?n.angle:0)),n){i(n.pivot,n.axe,n.angle);let e=this.plis[this.plis.length-1];e&&e.O===n.pivot&&(e.rc=!0)}}plier(e,t,n){let{O:r,n:i,a,u:o,e:s}=n,c=e[t]-r.x,l=e[t+1]-r.y,u=e[t+2]-r.z,d=c*o.x+l*o.y+u*o.z,f=c*s.x+l*s.y+u*s.z;if(f*a>0){let s=f*n.tg;if(d<=-s)return 0;if(d>=s)return ir(e,t,r,i,a),a;let c=-s-d;return e[t]+=c*o.x,e[t+1]+=c*o.y,e[t+2]+=c*o.z,a*(d+s)/(2*s)}let p=Math.max(.003,Math.min(.01,-f*Math.sign(a))),m=nr(-p,p,d);return m>0&&ir(e,t,r,i,m*a),m*a}poserLigne(e){if(!e.tendon)return super.poserLigne(e);let{C0:t,Ct:n,T0:r,G:i,SG:a,Pj:o,Qj:s,ej:c,A0:l,Wc:u,souple:d}=e,{M:f,SUB:p,K:m,PSI:h,TG:g,U:_}=e.tendon,v=this.plis,y=this.charniereDe(e);n.set(t);for(let e=0,n=0;e<f;e++,n+=3){let r=e/p,a=Math.min(m-2,Math.floor(r)),o=r-a,s=a*3,c=t[s]+(t[s+3]-t[s])*o,l=t[s+1]+(t[s+4]-t[s+1])*o,u=t[s+2]+(t[s+5]-t[s+2])*o;i[n]=c,i[n+1]=l,i[n+2]=u;let d=0;for(let e of v)d+=this.plier(i,n,e);h[e]=d,_[n]=i[n]-c,_[n+1]=i[n+1]-l,_[n+2]=i[n+2]-u}if(y){let t=e.noyau,n=t.length-1,r=e.masque;for(let e=0,a=0;e<f;e++,a+=3){if(r[e]<=0)continue;let o=0,s=0,c=0,l=0;for(let r=-n;r<=n;r++){let n=Math.min(f-1,Math.max(0,e+r))*3,i=t[r<0?-r:r];o+=_[n]*i,s+=_[n+1]*i,c+=_[n+2]*i,l+=i}let u=r[e];i[a]+=(o/l-_[a])*u,i[a+1]+=(s/l-_[a+1])*u,i[a+2]+=(c/l-_[a+2])*u}}a[0]=0;for(let e=1,t=3;e<f;e++,t+=3)a[e]=a[e-1]+Math.hypot(i[t]-i[t-3],i[t+1]-i[t-2],i[t+2]-i[t-1]);let b=e.L0,x=u[m-1],S=a[f-1]-b,C=x>1e-5?S<0?-rr(-S,.44999999999999996*x):rr(S,.5*x):0,w=S-C;e.dL=S,e.lambdaVentre=1+(x>1e-5?C/x:0);for(let e=0,t=0;e<f;e++,t+=3){let n=Math.max(0,e-1)*3,r=Math.min(f-1,e+1)*3,a=i[r]-i[n],o=i[r+1]-i[n+1],s=i[r+2]-i[n+2],c=1/(Math.hypot(a,o,s)||1);g[t]=a*c,g[t+1]=o*c,g[t+2]=s*c}let T=y?y.axe:this.H.axe,E=e.P3||=new Float32Array(6),D=0;for(let e=0,t=0;e<m;e++,t+=3){let n=Math.min(a[f-1],Math.max(0,l[e]+(x>1e-5?C*u[e]/x:0)+w*l[e]/b));for(;D<f-2&&a[D+1]<n;)D++;let p=a[D+1]-a[D],m=p>1e-9?Math.min(1,Math.max(0,(n-a[D])/p)):0,_=D*3;if(o[t]=i[_]+(i[_+3]-i[_])*m,o[t+1]=i[_+1]+(i[_+4]-i[_+1])*m,o[t+2]=i[_+2]+(i[_+5]-i[_+2])*m,y){let n=g[_]+(g[_+3]-g[_])*m,i=g[_+1]+(g[_+4]-g[_+1])*m,a=g[_+2]+(g[_+5]-g[_+2])*m,o=1/(Math.hypot(n,i,a)||1);n*=o,i*=o,a*=o;let c=h[D]+(h[D+1]-h[D])*m;E[0]=r[t],E[1]=r[t+1],E[2]=r[t+2],ar(E,0,T,c),or(s,e*4,T,c,E[0],E[1],E[2],n,i,a)}else s[e*4]=s[e*4+1]=s[e*4+2]=0,s[e*4+3]=1;let v=1+(x>1e-5?C*d[e]/x:0);c[e]=Math.min(1.42,Math.max(.8,v**(-.5*this.gonflement)))}}poserSommets(e){let t=e.s.mode;if(t!==`pli`&&t!==`main`||!this.plis.length)return super.poserSommets(e);let n=e.repos,r=e.reposN,i=e.W,a=e.NW,o=e.nv,s=this.plis,c=t===`main`;i.set(n),a.set(r);for(let e=0,t=0;e<o;e++,t+=3)for(let e of s){let n;c&&e.rc?(ir(i,t,e.O,e.n,e.a),n=e.a):n=this.plier(i,t,e),n&&ar(a,t,e.n,n)}}ancre(e){let t=this.liste.find(t=>t.m===e),n=t?.s.mode;if(this.flexion||!t||t.trajet||n!==`pli`&&n!==`main`||!this.ops||!this.plis?.length)return super.ancre(e);let r=[t.centre.x,t.centre.y,t.centre.z];for(let e of this.plis)n===`main`&&e.rc?ir(r,0,e.O,e.n,e.a):this.plier(r,0,e);return new z(r[0],r[1],r[2])}};let cr={o:0,i:1,trajet:`tendon`,lissage:.004};({...cr}),{...cr},{...cr},{...cr};let lr={FCR:{nom:`Fléchisseur radial du carpe`,bref:`Fléchisseur radial`,court:`Fl. radial`,re:/^Flexor carpi radialis$/,data:[`FCR`],etiq:/^Flexor carpi radialis/},FCU:{nom:`Fléchisseur ulnaire du carpe`,bref:`Fléchisseur ulnaire`,court:`Fl. ulnaire`,re:/head of flexor carpi ulnaris$/,data:[`FCU`],etiq:/^Humeral head of flexor carpi ulnaris/},PL:{nom:`Long palmaire`,court:`Palmaire`,re:/^Palmaris longus muscle$/,data:[`PL`],etiq:/^Palmaris longus/},FDS:{nom:`Fléchisseur superficiel des doigts`,bref:`Fléchisseur superficiel`,court:`Superf.`,re:/head of flexor digitorum superficialis$/,data:[`FDS2`,`FDS3`,`FDS4`,`FDS5`],etiq:/^Humero-ulnar head of flexor digitorum superficialis/},FDP:{nom:`Fléchisseur profond des doigts`,bref:`Fléchisseur profond`,court:`Profond`,re:/^Flexor digitorum profundus$/,data:[`FDP2`,`FDP3`,`FDP4`,`FDP5`],etiq:/^Flexor digitorum profundus/},FPL:{nom:`Long fléchisseur du pouce`,court:`Fl. pouce`,re:/^Flexor pollicis longus$/,data:[`FPL`],etiq:/^Flexor pollicis longus/},ECRL:{nom:`Long extenseur radial du carpe`,bref:`Long extenseur radial`,court:`Long rad.`,re:/^Extensor carpi radialis longus$/,data:[`ECRL`],etiq:/^Extensor carpi radialis longus/},ECRB:{nom:`Court extenseur radial du carpe`,bref:`Court extenseur radial`,court:`Court rad.`,re:/^Extensor carpi radialis brevis$/,data:[`ECRB`],etiq:/^Extensor carpi radialis brevis/},ECU:{nom:`Extenseur ulnaire du carpe`,bref:`Extenseur ulnaire`,court:`Ext. uln.`,re:/head of extensor carpi ulnaris$/,data:[`ECU`],etiq:/^Humeral head of extensor carpi ulnaris/},ED:{nom:`Extenseur des doigts`,court:`Doigts`,re:/^Extensor digitorum$/,data:[`EDC2`,`EDC3`,`EDC4`,`EDC5`],etiq:/^Extensor digitorum/},EI:{nom:`Extenseur de l'index`,court:`Ext. index`,re:/^Extensor indicis$/,data:[`EIP`],etiq:/^Extensor indicis/},EDM:{nom:`Extenseur du petit doigt`,court:`Ext. 5e`,re:/^Extensor digiti minimi$/,data:[`EDM`],etiq:/^Extensor digiti minimi/},APL:{nom:`Long abducteur du pouce`,court:`Abducteur`,re:/^Abductor pollicis longus$/,data:[`APL`],etiq:/^Abductor pollicis longus/},EPB:{nom:`Court extenseur du pouce`,court:`Court ext.`,re:/^Extensor pollicis brevis$/,data:[`EPB`],etiq:/^Extensor pollicis brevis/,sansLevier:!0},EPL:{nom:`Long extenseur du pouce`,court:`Long ext.`,re:/^Extensor pollicis longus$/,data:[`EPL`],etiq:/^Extensor pollicis longus/}},ur=null;async function dr(){if(!ur)try{let e=await fetch(`assets/mouvements/poignet_biomeca.json`);ur=e.ok?await e.json():null}catch{ur=null}return ur}function fr(e,t){let n=lr[e],r=ur?.mouvements?.[t];if(!n||!r)return null;let i=n.data.filter(e=>r.mesures[e]);if(!i.length)return null;let a=e=>r.angles.map((t,n)=>i.reduce((t,i)=>t+r.mesures[i][e][n],0)/i.length);return{xs:r.angles,L:a(`L`),r:a(`r`)}}Gn(`poignet`,dr,fr);let pr=/(Scaphoid|Lunate|Triquetrum|Pisiform|Trapezium|Trapezoid|Capitate|Hamate) bone/,mr=`Longueurs et bras de levier : modèle MyoArm (MyoSuite), dérivé de MoBL-ARMS (Stanford). Il n'est articulé que jusqu'à 45° : au-delà, les valeurs sont prolongées.`,hr=`Longueurs et bras de levier : modèle MyoArm (MyoSuite), dérivé de MoBL-ARMS (Stanford), réglé pour de petites inclinaisons.`,gr=e=>xn(Math.abs(e)),_r=(e,t,n)=>()=>`<div class="mv-sur">Part de chaque étage (schéma classique)</div>`+[[`Radio-carpienne`,e],[`Médio-carpienne`,t]].map(([n,r])=>`<div class="mv-d" style="grid-template-columns:108px 1fr 40px"><span>${n}</span><span class="mv-m-barre"><b style="width:${r/Math.max(e,t)*100}%"></b></span><b>${r}°</b></div>`).join(``)+`<p>${n}</p>`,vr=(e,t,n)=>()=>{let r=`grid-template-columns:1fr 88px 58px`;return`<div class="mv-sur">Bras de levier au repos (cm)</div><div class="mv-curl"><div class="mv-curl-l mv-curl-t" style="${r}"><span></span><b>De profil</b><b>Incline</b></div>`+e.map(e=>{let n=Xn(e,`flexion`,0)?.r??0,i=Xn(e,t,0)?.r??0;return`<div class="mv-curl-l" style="${r}"><span>${lr[e].court}</span><b>${n>=0?`fléchit`:`étend`} ${gr(n)}</b><b>${gr(i)}</b></div>`}).join(``)+`</div><p>${n}</p>`},yr={flexion:{amp:80,source:mr,chapitres:[{titre:`Les fléchisseurs du poignet`,vue:`paumeradiale`,agonistes:[`FCR`,`FCU`,`PL`],antagonistes:[`ECRL`,`ECRB`,`ECU`],texte:`Trois muscles de la loge antérieure de l'avant-bras fléchissent le poignet : le <b>fléchisseur radial du carpe</b>, le <b>fléchisseur ulnaire du carpe</b> et le <b>long palmaire</b>. Tous naissent de l'épicondyle médial de l'humérus. En arrière, les extenseurs du carpe s'allongent : ce sont les antagonistes.`},{titre:`Fléchisseur radial du carpe`,vue:`paumeradiale`,agonistes:[`FCR`],focus:[`FCR`],texte:`De l'épicondyle médial à la base du <b>2e métacarpien</b>. Au poignet, son tendon ne passe pas dans le canal carpien : il glisse dans une gouttière du <b>trapèze</b>, sous une lame du rétinaculum des fléchisseurs. Il fléchit le poignet et l'incline un peu du côté radial. Nerf <b>médian</b>.`},{titre:`Fléchisseur ulnaire du carpe`,vue:`paumeulnaire`,agonistes:[`FCU`],focus:[`FCU`],texte:`Deux chefs : huméral (épicondyle médial) et ulnaire (olécrâne et bord postérieur de l'ulna). Il se termine sur le <b>pisiforme</b>, os sésamoïde pris dans son tendon, que des ligaments prolongent jusqu'à l'hamatum et au 5e métacarpien. C'est le plus puissant des fléchisseurs du poignet, et le seul innervé par le <b>nerf ulnaire</b>.`},{titre:`Long palmaire, l'inconstant`,vue:`paumeulnaire`,agonistes:[`PL`],focus:[`PL`],texte:`Grêle et superficiel, il descend de l'épicondyle médial, passe <b>en avant</b> du rétinaculum des fléchisseurs et s'étale dans l'<b>aponévrose palmaire</b>. Fléchisseur accessoire du poignet, il tend cette aponévrose. Il manque chez environ une personne sur sept, sans aucune gêne. Nerf médian.`},{titre:`Les fléchisseurs des doigts`,vue:`paumeradiale`,agonistes:[`FDS`,`FDP`,`FPL`],focus:[`FDS`,`FDP`,`FPL`],texte:`Les fléchisseurs <b>superficiel</b> et <b>profond</b> des doigts et le <b>long fléchisseur du pouce</b> croisent le poignet dans le <b>canal carpien</b> : neuf tendons et le nerf médian, sous le rétinaculum des fléchisseurs. Ils fléchissent d'abord les doigts ; ils aident à fléchir le poignet quand les doigts sont tenus tendus ou serrés sur un objet.`},{titre:`Deux étages : radio-carpienne et médio-carpienne`,vue:`doscarpe`,cadreOs:pr,marge:2.3,agonistes:[],focus:[],donnee:_r(50,35,`Pour 85° de flexion. La rangée proximale tourne sous le radius, la rangée distale tourne en plus sous elle.`),texte:`Le poignet a deux articulations en série. La <b>radio-carpienne</b> unit le radius à la rangée proximale du carpe (scaphoïde, lunatum, triquetrum) ; la <b>médio-carpienne</b> unit les deux rangées, autour de la tête du capitatum. Les deux participent à chaque mouvement. Regarde la rangée proximale : elle ne fait qu'une partie du chemin.`},{titre:`Le bras de levier`,vue:`paumeradiale`,agonistes:[`PL`,`FCU`,`FCR`,`FDS`,`FDP`],antagonistes:[`ECRB`],graphe:!0,texte:`Distance entre l'axe de flexion du poignet et la ligne de traction du tendon. Ici les tendons sont plaqués contre le carpe par les rétinaculums : leurs bras de levier sont petits, 1 à 2,5 cm. Le <b>long palmaire</b>, le plus superficiel, a le plus grand. Le modèle s'arrête à 45° : au-delà, la courbe est prolongée à plat.`}]},extension:{amp:70,source:mr,chapitres:[{titre:`Les extenseurs du poignet`,vue:`dosradial`,agonistes:[`ECRL`,`ECRB`,`ECU`],antagonistes:[`FCR`,`FCU`,`PL`],texte:`Trois muscles de la loge postérieure étendent le poignet : le <b>long</b> et le <b>court extenseurs radiaux du carpe</b>, et l'<b>extenseur ulnaire du carpe</b>. Tous sont innervés par le <b>nerf radial</b>. En avant, les fléchisseurs du carpe s'allongent.`},{titre:`Long et court extenseurs radiaux du carpe`,vue:`dosradial`,agonistes:[`ECRL`,`ECRB`],focus:[`ECRL`,`ECRB`],texte:`Le <b>long</b> naît de la crête supracondylaire latérale de l'humérus et se termine sur la base du <b>2e métacarpien</b> ; le <b>court</b> naît de l'épicondyle latéral et se termine sur la base du <b>3e métacarpien</b>. Le court, dans l'axe de la main, est le meilleur extenseur ; le long incline aussi le poignet du côté radial.`},{titre:`Extenseur ulnaire du carpe`,vue:`dosdoigts`,agonistes:[`ECU`],focus:[`ECU`],texte:`De l'épicondyle latéral et du bord postérieur de l'ulna à la base du <b>5e métacarpien</b>. Son tendon glisse dans une gouttière de la tête de l'ulna. Extenseur modeste, c'est surtout l'<b>inclinateur ulnaire</b> le plus efficace. Nerf radial (branche profonde).`},{titre:`Les extenseurs des doigts`,vue:`dosdoigts`,agonistes:[`ED`,`EI`,`EDM`],focus:[`ED`,`EI`,`EDM`],texte:`L'<b>extenseur des doigts</b>, l'<b>extenseur de l'index</b> et l'<b>extenseur du petit doigt</b> croisent le dos du poignet. Ils étendent d'abord les doigts, et aident à étendre le poignet. Le <b>rétinaculum des extenseurs</b> plaque tous ces tendons contre le radius et l'ulna : sans lui, ils prendraient la corde dès que le poignet s'étend.`},{titre:`Poignet et doigts : une synergie`,vue:`bordradial`,agonistes:[`ECRL`,`ECRB`,`ECU`],antagonistes:[`FDS`,`FDP`],texte:`Étendre le poignet <b>tend les fléchisseurs des doigts</b> : les doigts se ferment d'eux-mêmes et la prise gagne en force. C'est pourquoi les extenseurs du poignet se contractent chaque fois que l'on serre le poing. Poignet légèrement étendu, la main est dans sa <b>position de fonction</b>.`},{titre:`Le bras de levier`,vue:`dosradial`,agonistes:[`ED`,`ECRB`,`ECRL`,`ECU`],antagonistes:[`FCR`],graphe:!0,texte:`Des trois extenseurs du carpe, le <b>court extenseur radial</b> a le meilleur bras de levier d'extension et l'extenseur ulnaire le plus petit. L'extenseur des doigts fait mieux encore, mais seulement si les doigts ne se referment pas. Le modèle s'arrête à 45° : au-delà, la courbe est prolongée à plat.`}]},radiale:{amp:20,source:hr,chapitres:[{titre:`Un fléchisseur et un extenseur du même côté`,vue:`paume`,agonistes:[`ECRL`,`FCR`,`APL`],antagonistes:[`ECU`,`FCU`],donnee:vr([`ECRL`,`FCR`,`APL`],`radiale`,`L'un étend, l'autre fléchit : ensemble, ces deux effets s'annulent et il ne reste que l'inclinaison.`),texte:`Aucun muscle n'incline le poignet à lui seul. Le <b>long extenseur radial du carpe</b> et le <b>fléchisseur radial du carpe</b>, tous deux du côté du pouce, se contractent ensemble : la flexion et l'extension s'annulent, l'inclinaison s'ajoute. Le <b>long abducteur du pouce</b> les aide.`},{titre:`Long abducteur et court extenseur du pouce`,vue:`dosradial`,agonistes:[`APL`,`EPB`],focus:[`APL`,`EPB`,`EPL`],texte:`Nés de la face postérieure de l'avant-bras, ils croisent en écharpe les extenseurs radiaux du carpe, puis passent ensemble sur le processus styloïde du radius. Ils vont au pouce (base du 1er métacarpien, base de la phalange proximale), mais passent si loin de l'axe qu'ils sont ici les mieux placés pour incliner le poignet. Nerf radial.`},{titre:`Pourquoi elle est si courte`,vue:`dosmain`,cadreOs:pr,marge:2.3,agonistes:[],focus:[],texte:`L'inclinaison radiale ne dépasse guère 15 à 20°, deux fois moins que l'inclinaison ulnaire. Le <b>processus styloïde du radius</b> descend plus bas que celui de l'ulna : le scaphoïde vient buter contre lui. Pour gagner un peu de place, le scaphoïde se couche vers l'avant pendant le mouvement.`}]},ulnaire:{amp:35,source:hr,chapitres:[{titre:`Le couple des deux ulnaires`,vue:`dosulnaire`,agonistes:[`ECU`,`FCU`],antagonistes:[`ECRL`,`FCR`,`APL`],donnee:vr([`ECU`,`FCU`],`ulnaire`,`L'un étend, l'autre fléchit : ensemble, il ne reste que l'inclinaison. L'extenseur ulnaire est le mieux placé des deux.`),texte:`Du côté de l'auriculaire, le <b>fléchisseur ulnaire du carpe</b> et l'<b>extenseur ulnaire du carpe</b> se contractent ensemble : la flexion et l'extension s'annulent, l'inclinaison s'ajoute. En face, les muscles du bord radial s'allongent.`},{titre:`Le geste du lancer de fléchettes`,vue:`dosmain`,agonistes:[`FCU`,`ECU`],antagonistes:[`ECRL`,`ECRB`],texte:`Dans la vie courante, le poignet bouge rarement dans un plan pur. Il va de l'<b>extension avec inclinaison radiale</b> (armer) à la <b>flexion avec inclinaison ulnaire</b> (frapper) : planter un clou, lancer, verser. Les extenseurs radiaux arment le geste, le fléchisseur ulnaire le termine.`},{titre:`Pourquoi elle est plus ample`,vue:`dosmain`,cadreOs:pr,marge:2.3,agonistes:[],focus:[],texte:`L'inclinaison ulnaire atteint 30 à 45°. Le processus styloïde de l'ulna est court et ne touche pas le carpe : entre l'ulna et le triquetrum, il n'y a qu'un <b>disque articulaire</b> souple. La rangée proximale glisse vers le radius, et le lunatum vient se placer tout entier sous lui.`}]}},$={kamina:`Kamina, <i>Anatomie clinique</i>, tome 1 (membres)`,gray:`<i>Gray's Anatomie pour les étudiants</i>`,kapandji:`Kapandji, <i>Anatomie fonctionnelle</i>, tome 1 (membre supérieur)`,palmer:`Palmer, Werner, Murphy, Glisson. <i>J Hand Surg Am</i> 1985;10:39-46`,ryu:`Ryu, Cooney, Askew, An, Chao. <i>J Hand Surg Am</i> 1991;16:409-19`,sarrafian:`Sarrafian, Melamed, Goshgarian. <i>Clin Orthop Relat Res</i> 1977;126:153-9`,brand:`Brand, Beach, Thompson. <i>J Hand Surg Am</i> 1981;6:209-19`,odriscoll:`O'Driscoll, Horii, Ness et al. <i>J Hand Surg Am</i> 1992;17:169-77`,moritomo:`Moritomo, Apergis, Herzberg et al. <i>J Hand Surg Am</i> 2007;32:1447-53`,modele:`Modèle MyoArm (MyoSuite), dérivé de MoBL-ARMS (Stanford)`},br={flexion:[{plus:[{t:`Amplitudes`,x:`Flexion active d'environ <b>80 à 85°</b>, un peu plus en passif. On la mesure avant-bras en pronation, à partir de la main dans l'axe de l'avant-bras.`},{t:`Au quotidien`,x:`La plupart des gestes tiennent dans un arc bien plus étroit : environ 40° de flexion et 40° d'extension suffisent à presque toutes les activités.`},{t:`Clinique`,x:`<b>Épicondylite médiale</b> (« golf elbow ») : douleur de l'épicondyle médial, réveillée par la flexion contrariée du poignet. C'est l'origine commune des fléchisseurs qui souffre.`},{t:`Le modèle montre`,x:`Au repos, bras de levier de flexion ≈ 1,8 cm pour les deux fléchisseurs du carpe, ≈ 2,5 cm pour le long palmaire.`}],s:[$.kapandji,$.kamina,$.palmer,$.ryu,$.modele]},{plus:[{t:`Repère`,x:`Au poignet, son tendon guide la prise du <b>pouls radial</b> : l'artère radiale se palpe juste en dehors de lui.`},{t:`Repère`,x:`Le <b>nerf médian</b> est juste en dedans de lui, entre son tendon et celui du long palmaire, avant d'entrer dans le canal carpien.`},{t:`Le modèle montre`,x:`À 45° de flexion, il a raccourci d'environ 1,2 cm. Il incline peu le poignet : bras de levier ≈ 0,4 cm du côté radial.`}],s:[$.kamina,$.gray,$.modele]},{plus:[{t:`Repère`,x:`Son tendon se palpe au bord médial du poignet, jusqu'au pisiforme. L'artère et le <b>nerf ulnaires</b> sont juste en dehors de lui, puis passent en dehors du pisiforme, dans le canal ulnaire (loge de Guyon).`},{t:`Clinique`,x:`Le nerf ulnaire passe entre ses deux chefs, derrière l'épicondyle médial : il peut y être comprimé (<b>syndrome du tunnel cubital</b>).`},{t:`Puissance`,x:`Par sa section, c'est le plus fort des moteurs du poignet : dans les mesures de Brand, il devance tous les autres fléchisseurs et extenseurs du carpe.`}],s:[$.kamina,$.gray,$.brand]},{plus:[{t:`Le rechercher`,x:`Opposer le pouce et l'auriculaire, poignet légèrement fléchi : son tendon saille au milieu du poignet. Il manque d'un côté ou des deux chez environ 15 % des personnes, avec de fortes variations selon les populations.`},{t:`Chirurgie`,x:`C'est le <b>greffon tendineux</b> le plus utilisé en chirurgie de la main : son prélèvement ne laisse aucun déficit.`},{t:`Clinique`,x:`<b>Maladie de Dupuytren</b> : l'aponévrose palmaire s'épaissit et se rétracte, les doigts (surtout le 4e et le 5e) se fléchissent sans pouvoir s'étendre.`},{t:`Dans l'animation`,x:`Son corps charnu ne se raccourcit pas : il est simplement plié au poignet, car son aponévrose, large et fixée à la paume, ne peut pas glisser.`}],s:[$.kamina,$.gray]},{plus:[{t:`Canal carpien`,x:`En arrière et sur les côtés, la gouttière des os du carpe ; en avant, le rétinaculum des fléchisseurs, tendu du scaphoïde et du trapèze au pisiforme et à l'hamatum.`},{t:`Clinique`,x:`<b>Syndrome du canal carpien</b> : le nerf médian y est comprimé. Fourmillements des trois premiers doigts, surtout la nuit ; plus tard, fonte des muscles de l'éminence thénar.`},{t:`Effet ténodèse`,x:`Poignet fléchi, les extenseurs des doigts sont tendus : les doigts s'ouvrent. Poignet étendu, ce sont les fléchisseurs qui se tendent : les doigts se ferment. Impossible de serrer fort le poing poignet fléchi.`},{t:`Innervation`,x:`Nerf médian pour le superficiel ; nerf interosseux antérieur (branche du médian) pour le long fléchisseur du pouce et la moitié latérale du profond ; <b>nerf ulnaire</b> pour la moitié médiale du profond.`}],s:[$.kamina,$.gray]},{plus:[{t:`Répartition`,x:`Schéma classique : en flexion, 50° dans la radio-carpienne et 35° dans la médio-carpienne ; en extension, l'inverse. C'est celui que suit l'animation.`},{t:`Débat`,x:`Les mesures radiographiques ne s'accordent pas toutes : une étude classique trouve au contraire la médio-carpienne plus mobile en flexion et la radio-carpienne en extension. À retenir : les deux étages travaillent toujours ensemble.`},{t:`L'ulna reste à l'écart`,x:`L'ulna ne s'articule pas avec le carpe : un disque articulaire la sépare du triquetrum. Le pisiforme, sésamoïde, est posé sur le triquetrum et ne participe pas à l'interligne.`}],s:[$.kapandji,$.sarrafian,$.kamina]},{plus:[{t:`Ordres de grandeur`,x:`Au repos : long palmaire ≈ 2,5 cm, fléchisseurs radial et ulnaire du carpe ≈ 1,8 cm, fléchisseur superficiel des doigts ≈ 1,5 cm, profond ≈ 1,2 cm.`},{t:`Limite du modèle`,x:`Il n'a qu'un étage au poignet et ne se plie que jusqu'à 45°. Le bras de levier des fléchisseurs des doigts y augmente avec la flexion (leurs tendons s'écartent de l'axe) : en réalité le rétinaculum les retient davantage.`}],s:[$.modele]}],extension:[{plus:[{t:`Amplitudes`,x:`Extension active d'environ <b>70 à 85°</b>. Elle est plus ample doigts fléchis : doigts tendus, les fléchisseurs des doigts la freinent.`},{t:`Au quotidien`,x:`Environ 30 à 40° d'extension suffisent à la plupart des gestes : c'est le secteur le plus utile du poignet.`},{t:`Origine commune`,x:`Court extenseur radial du carpe, extenseur des doigts, extenseur du petit doigt et extenseur ulnaire du carpe naissent ensemble de l'épicondyle latéral.`}],s:[$.kapandji,$.kamina,$.palmer,$.ryu]},{plus:[{t:`Clinique`,x:`<b>Épicondylite latérale</b> (« tennis elbow ») : tendinopathie de l'origine des extenseurs, surtout du court extenseur radial du carpe. Douleur de l'épicondyle latéral à l'extension contrariée du poignet.`},{t:`Innervation`,x:`Le long reçoit son nerf du tronc du nerf radial, au-dessus du coude. Dans une atteinte de la branche profonde, il est épargné : le poignet se relève encore, mais en partant du côté radial.`},{t:`Le modèle montre`,x:`Au repos, bras de levier d'extension ≈ 1,5 cm pour le court et ≈ 1,2 cm pour le long ; d'inclinaison radiale ≈ 1,4 cm pour le court et ≈ 2,4 cm pour le long.`}],s:[$.kamina,$.gray,$.modele]},{plus:[{t:`Selon la rotation`,x:`Avant-bras en supination, son tendon est franchement dorsal et il étend le poignet. En pronation, il se retrouve au bord ulnaire : il n'est presque plus extenseur et reste inclinateur.`},{t:`Stabilité`,x:`Sa gaine, fixée à la tête de l'ulna, contribue à stabiliser l'articulation radio-ulnaire distale.`},{t:`Le modèle montre`,x:`Au repos, bras de levier d'extension ≈ 0,8 cm seulement, mais ≈ 2,8 cm en inclinaison ulnaire : le plus grand de tous les moteurs du carpe dans ce plan.`}],s:[$.kamina,$.kapandji,$.modele]},{plus:[{t:`Six compartiments`,x:`Sous le rétinaculum, du radius vers l'ulna : 1. long abducteur et court extenseur du pouce ; 2. long et court extenseurs radiaux du carpe ; 3. long extenseur du pouce ; 4. extenseur des doigts et extenseur de l'index ; 5. extenseur du petit doigt ; 6. extenseur ulnaire du carpe.`},{t:`Une poulie osseuse`,x:`Le tendon du long extenseur du pouce contourne le tubercule dorsal du radius (tubercule de Lister), qui change sa direction.`},{t:`Innervation`,x:`Nerf radial, par sa branche profonde (nerf interosseux postérieur).`}],s:[$.kamina,$.gray]},{plus:[{t:`Position de fonction`,x:`Poignet en extension de 20 à 35°, légère inclinaison ulnaire : c'est là que le serrage est le plus fort, et c'est la position dans laquelle on immobilise un poignet.`},{t:`Clinique`,x:`<b>Paralysie radiale</b> : le poignet ne se relève plus (main tombante). Le serrage est très affaibli, alors que les fléchisseurs des doigts sont intacts : ils n'ont plus de poignet stable pour tirer.`},{t:`Le modèle montre`,x:`À 45° d'extension, les fléchisseurs des doigts sont étirés de 0,6 à 0,8 cm.`}],s:[$.kapandji,$.odriscoll,$.kamina,$.modele]},{plus:[{t:`Ordres de grandeur`,x:`Au repos : court extenseur radial ≈ 1,5 cm, long extenseur radial ≈ 1,2 cm, extenseur ulnaire ≈ 0,8 cm ; extenseur des doigts ≈ 1,6 cm.`},{t:`Limite du modèle`,x:`Il n'a qu'un étage au poignet et ne s'étend que jusqu'à 45° ; au-delà, les valeurs affichées sont prolongées.`}],s:[$.modele]}],radiale:[{plus:[{t:`Amplitudes`,x:`Environ <b>15 à 20°</b>. On la mesure main à plat, par l'angle entre l'axe de l'avant-bras et celui du 3e métacarpien.`},{t:`Autres noms`,x:`Abduction du poignet. L'inclinaison ulnaire est son adduction.`},{t:`Le modèle montre`,x:`Le fléchisseur radial du carpe incline peu (≈ 0,4 cm de bras de levier) : dans ce couple, il sert surtout à annuler l'extension du long extenseur radial.`}],s:[$.kapandji,$.kamina,$.modele]},{plus:[{t:`Tabatière anatomique`,x:`Dépression visible pouce écarté : en avant, les tendons du long abducteur et du court extenseur du pouce ; en arrière, celui du long extenseur du pouce. Au fond, le scaphoïde et le trapèze, croisés par l'<b>artère radiale</b>.`},{t:`Clinique`,x:`<b>Ténosynovite de De Quervain</b> : inflammation de la gaine commune de ces deux tendons, sur la styloïde radiale. La douleur est réveillée par l'inclinaison ulnaire du poignet, pouce replié dans la paume (manœuvre de Finkelstein).`},{t:`Clinique`,x:`Douleur à la pression de la tabatière anatomique après une chute sur la main : <b>fracture du scaphoïde</b> jusqu'à preuve du contraire.`},{t:`Le modèle montre`,x:`Bras de levier d'inclinaison radiale ≈ 2,7 cm pour le long abducteur du pouce, contre ≈ 2,4 cm pour le long extenseur radial du carpe. Le court extenseur du pouce suit le même trajet au poignet : son bras de levier est du même ordre.`}],s:[$.kamina,$.gray,$.modele]},{plus:[{t:`Deux étages, là aussi`,x:`La radio-carpienne et la médio-carpienne se partagent le mouvement. La rangée proximale glisse en sens inverse de la main, vers l'ulna.`},{t:`Limite de l'animation`,x:`La rangée proximale y tourne d'un bloc, dans le plan de la main. En réalité elle se fléchit en inclinaison radiale et s'étend en inclinaison ulnaire : c'est ce qui raccourcit ou allonge le scaphoïde vu de face.`}],s:[$.kapandji,$.kamina]}],ulnaire:[{plus:[{t:`Amplitudes`,x:`Environ <b>30 à 45°</b> selon le repère de mesure, soit à peu près le double de l'inclinaison radiale.`},{t:`Au repos`,x:`Main relâchée, le poignet se place de lui-même en légère inclinaison ulnaire.`},{t:`Le modèle montre`,x:`Au repos, bras de levier d'inclinaison ulnaire ≈ 2,8 cm pour l'extenseur ulnaire et ≈ 1,1 cm pour le fléchisseur ulnaire, valeur sans doute sous-estimée par le modèle. L'extenseur du petit doigt aide (≈ 1,5 cm).`}],s:[$.kapandji,$.kamina,$.modele]},{plus:[{t:`Un plan oblique`,x:`Ce trajet, dit du lanceur de fléchettes, se fait surtout dans la médio-carpienne : la rangée proximale y bouge peu.`},{t:`Rééducation`,x:`C'est pour cette raison qu'on mobilise parfois le poignet dans ce plan après une lésion des ligaments de la rangée proximale.`},{t:`Limite de l'animation`,x:`Les quatre mouvements sont joués ici dans des plans purs, un à la fois.`}],s:[$.moritomo,$.palmer]},{plus:[{t:`Clinique`,x:`<b>Lésion du complexe fibro-cartilagineux triangulaire</b> (le disque articulaire et ses ligaments) : douleur du bord ulnaire du poignet, réveillée par l'inclinaison ulnaire en appui.`},{t:`Variante`,x:`Une ulna trop longue par rapport au radius vient au contact du carpe en inclinaison ulnaire (conflit ulno-carpien).`}],s:[$.kamina,$.gray]}]};for(let[e,t]of Object.entries(br))t.forEach((t,n)=>{let r=yr[e]?.chapitres[n];r&&Object.assign(r,t)});function xr({attributs:e,index:t,monde:n,base:r,nom:i}){let a=new ft;for(let[t,n]of Object.entries(e))a.setAttribute(t,new nt(n.valeurs,n.taille,n.norme));return t&&a.setIndex(new nt(t,1)),{geometry:a,userData:{base:r,name:i},matrixWorld:new Ce().fromArray(n),updateWorldMatrix(){}}}function Sr(e,t,n){if(!(!e||typeof e!=`object`||t.has(e)))if(t.add(e),ArrayBuffer.isView(e))n.add(e.buffer);else for(let r of Object.values(e))Sr(r,t,n)}self.onmessage=({data:{id:e,spec:t,os:n,muscles:r,opts:i,flexion:a}})=>{for(let e of i.articulations)for(let t of[`pivot`,`axe`,`distal`])e[t]&&(e[t]=new z().copy(e[t]));for(let e of Object.keys(n))n[e]=n[e].map(xr);let o=r.map(xr),s=new(e===`cheville`?Cn:e===`poignet`?sr:vn)(o,t,n,i);a&&(s.tablesFlexion=Jt(a,s,!0));for(let e of s.liste)e.m=o.indexOf(e.m);let c=new Set;Sr(s,new Set,c),self.postMessage(s,[...c])}})();