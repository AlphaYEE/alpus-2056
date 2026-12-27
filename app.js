(()=>{var ai=(i,e,t)=>i+(e-i)*t,Bf=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));function Hf(i){let e=i.sampleRate,t=(V,N)=>{let X=i.createGain();return X.gain.value=V,N&&X.connect(N),X},n=(V,N,X,ee,pe)=>{let Ae=i.createBiquadFilter();return Ae.type=V,Ae.frequency.value=N,Ae.Q.value=X,pe!=null&&(Ae.gain.value=pe),ee&&Ae.connect(ee),Ae},s=11,r=()=>(s=s*16807%2147483647,s/10737418235e-1-1),a=t(0,i.destination),o=i.createWaveShaper();{let N=new Float32Array(2049);for(let X=0;X<2049;X++)N[X]=Math.tanh((X/2048*2-1)*1.2)/Math.tanh(1.2)*.88;o.curve=N,o.oversample="2x",o.connect(a)}let l=n("highpass",30,.6,o),u=t(0,l),c=i.createConvolver();{let V=e*.45|0,N=i.createBuffer(2,V,e);for(let X=0;X<2;X++){let ee=N.getChannelData(X),pe=0;for(let Ae=0;Ae<V;Ae++){let K=Ae/V;pe+=(r()-pe)*ai(.5,.08,K),ee[Ae]=pe*Math.pow(1-K,2.6)*Math.min(1,Ae/60)}}c.buffer=N}c.connect(t(.55,l)),u.connect(t(.16,c));let f=(V,N)=>{let X=i.createBufferSource();return X.buffer=V,X.loop=!0,X.connect(N),X.start(),X},d=((V,N)=>{let X=e*V|0,ee=e*.6|0,pe=i.createBuffer(N,X,e);for(let Ae=0;Ae<N;Ae++){let K=pe.getChannelData(Ae),te=new Float32Array(X+ee),ae=0,ge=0,de=0;for(let Te=0;Te<e*.2;Te++)r();for(let Te=0;Te<X+ee;Te++){let Ve=r();ae=.99765*ae+Ve*.099,ge=.963*ge+Ve*.2965,de=.57*de+Ve*1.0527,te[Te]=(ae+ge+de+Ve*.1848)*.16}for(let Te=0;Te<X;Te++){let Ve=Te<ee?Te/ee:1;K[Te]=Te<ee?te[Te]*Math.sqrt(Ve)+te[X+Te]*Math.sqrt(1-Ve):te[Te]}}return pe})(7,2),A=i.createBuffer(2,e*5|0,e);{let V=A.length,N=[1,.82,.6,.5,.33,.36,.2,.25,.12,.1,.08,.13,.06,.05,.05,.07,.03,.03,.03,.04,.02,.02,.02,.02],X=4096,ee=new Float32Array(X+1);for(let ae=0;ae<=X;ae++)ee[ae]=Math.sin(ae/X*2*Math.PI);let pe=(ae,ge,de)=>Array.from({length:ae},()=>[Math.round(ai(ge,de,Math.abs(r()))*5),r()*Math.PI,.5+.5*Math.abs(r())]),Ae=(ae,ge)=>{let de=0;for(let[Te,Ve,F]of ae)de+=F*Math.sin(2*Math.PI*Te*ge+Ve);return de/ae.length},K=pe(5,.4,4.5),te=new Float32Array(V);for(let ae=0;ae<V;ae++){let ge=ae/V;te[ae]=400*ge+.055*Ae(K,ge)}for(let ae=0;ae<2;ae++){let ge=A.getChannelData(ae),de=d.getChannelData(ae);N.forEach((Te,Ve)=>{let F=pe(4,.5,6),xe=r()*.5+.5+(ae?.09*Math.sin(Ve*2.1):0),he=64,le=1,ue=1;for(let Re=0;Re<V;Re++){Re%he===0&&(le=1+.55*Ae(F,Re/V),ue=1+.55*Ae(F,(Re+he)%V/V));let we=te[Re]*(Ve+1)+xe*(Ve?1:0),Ie=(we-Math.floor(we))*X,He=Ie|0;ge[Re]+=Te*.17*(le+(ue-le)*(Re%he)/he)*(ee[He]+(ee[He+1]-ee[He])*(Ie-He))}});for(let Te=0;Te<V;Te++){let Ve=.5+.5*ee[(te[Te]-Math.floor(te[Te]))*X|0],F=Math.min(1,Te/2400,(V-Te)/2400);ge[Te]+=de[Te]*Ve*Ve*.45*F}}}let v=t(0,u),g=n("lowpass",220,.55,v),p=n("peaking",980,.9,g,2.5),M=n("peaking",430,1,p,3.5),y=n("peaking",150,.9,M,3),x=f(A,y),_=t(0,u),w=n("lowpass",95,.6,_);x.connect(w);let E=t(0,u),P=n("lowpass",300,.35,E),S=t(0,u),T=n("bandpass",900,.35,S),D=f(d,P);D.connect(T);let B=t(0,l),Z=n("bandpass",500,.45,B);D.connect(Z),B.connect(t(.35,c));let q=(V,N,X,ee)=>V.setTargetAtTime(N,X,ee),Y=0,H=0,I=-9,U=0,k=0;return{out:a,set(V,N,X=1/60){let ee=V.me,pe=Bf(V.v/62),Ae=Bf(V.brk);Y+=(V.rev-Y)*(1-Math.exp(-X/.16)),V.gear!==H&&(H=V.gear,I=N),k-=X,k<0&&(k=.6+Math.abs(r())*1.5,U=r());let K=V.blip||0;q(u.gain,Math.max(V.go,Math.min(1,K*1.6))*.42,N,V.go>.5?.45:K>.03?.12:.28);let te=ai(73.42,ai(73.42,110,Y),ee)*(1+.002*U)*(1+.75*K);q(x.playbackRate,te/80,N,.09);let ae=N-I<.16?.9:1;q(v.gain,ai(.12+.05*pe,.34+.1*V.thr,ee)*ae*1*(1-.3*Ae),N,.12),q(g.frequency,(ai(230,330+240*Y+170*V.thr,ee)+420*K)*(1-.3*Ae),N,.14),q(_.gain,ai(.3,.42,ee)*ae,N,.12),q(P.frequency,ai(190,430,pe)*(1+.1*U),N,.5),q(E.gain,(.16+.66*pe)*ai(1,.66,ee)*(1+.12*U),N,.5),q(T.frequency,ai(620,1500,pe)*(1+.12*U+.08*V.steer),N,.5),q(S.gain,(.02+.2*pe*pe)*ai(1,.7,ee)*(1+.2*U),N,.5)},ev(V,N=i.currentTime){let X=B.gain,ee=Z.frequency;X.cancelScheduledValues(N),ee.cancelScheduledValues(N),V==="take"?(ee.setTargetAtTime(260,N,.05),ee.setTargetAtTime(1150,N+2.2,.75),X.setTargetAtTime(.05,N,.7),X.setTargetAtTime(.2,N+2.6,.6),X.setTargetAtTime(0,N+4.15,.22)):V==="back"&&(ee.setTargetAtTime(800,N,.03),ee.setTargetAtTime(240,N+.3,.6),X.setTargetAtTime(.13,N,.2),X.setTargetAtTime(0,N+.55,.6))}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var xd=0,uh=1,yd=2;var hh=1,$l=2,Ni=3,ei=0,cn=1,ht=2,mi=0,Ks=1,Ai=2,fh=3,dh=4,Md=5,xs=100,bd=101,_d=102,Sd=103,Td=104,wd=200,Ed=201,Rd=202,Pd=203,Tl=204,wl=205,Cd=206,Id=207,Ld=208,Dd=209,Ud=210,Nd=211,Fd=212,zd=213,Od=214,ec=0,tc=1,nc=2,Qs=3,ic=4,sc=5,rc=6,ac=7,ph=0,kd=1,Bd=2,gi=0,oc=1,lc=2,cc=3,ra=4,uc=5,hc=6,fc=7;var mh=300,rr=301,ar=302,dc=303,pc=304,Cs=306,El=1e3,vs=1001,Rl=1002,nn=1003,Hd=1004;var To=1005;var gn=1006,mc=1007;var Is=1008;var vi=1009,Ah=1010,gh=1011,aa=1012,Ac=1013,Ls=1014,xi=1015,fn=1016,gc=1017,vc=1018,oa=1020,vh=35902,xh=35899,yh=1021,Mh=1022,Fn=1023,Xr=1026,la=1027,xc=1028,yc=1029,bh=1030,Mc=1031;var bc=1033,wo=33776,Eo=33777,Ro=33778,Po=33779,_c=35840,Sc=35841,Tc=35842,wc=35843,Ec=36196,Rc=37492,Pc=37496,Cc=37808,Ic=37809,Lc=37810,Dc=37811,Uc=37812,Nc=37813,Fc=37814,zc=37815,Oc=37816,kc=37817,Bc=37818,Hc=37819,Vc=37820,Gc=37821,Wc=36492,Xc=36494,qc=36495,Zc=36283,jc=36284,Yc=36285,Jc=36286;var Ka=2300,Pl=2301,_l=2302,$u=2400,eh=2401,th=2402;var Vd=3200,Gd=3201;var _h=0,Wd=1,es="",hn="srgb",ji="srgb-linear",Qa="linear",Et="srgb";var Js=7680;var nh=519,Xd=512,qd=513,Zd=514,Sh=515,jd=516,Yd=517,Jd=518,Kd=519,Cl=35044,Th=35048;var ca="300 es",hi=2e3,$a=2001;var Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vf=1234567,Za=Math.PI/180,qr=180/Math.PI;function Ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function wh(i,e){return(i%e+e)%e}function o0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function l0(i,e,t){return i!==e?(t-i)/(e-i):0}function ja(i,e,t){return(1-t)*i+t*e}function c0(i,e,t,n){return ja(i,e,1-Math.exp(-t*n))}function u0(i,e=1){return e-Math.abs(wh(i,e*2)-e)}function h0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function f0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function d0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function p0(i,e){return i+Math.random()*(e-i)}function m0(i){return i*(.5-Math.random())}function A0(i){i!==void 0&&(Vf=i);let e=Vf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function g0(i){return i*Za}function v0(i){return i*qr}function x0(i){return(i&i-1)===0&&i!==0}function y0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function M0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function b0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),u=r((e+n)/2),c=a((e+n)/2),f=r((e-n)/2),m=a((e-n)/2),d=r((n-e)/2),A=a((n-e)/2);switch(s){case"XYX":i.set(o*c,l*f,l*m,o*u);break;case"YZY":i.set(l*m,o*c,l*f,o*u);break;case"ZXZ":i.set(l*f,l*m,o*c,o*u);break;case"XZX":i.set(o*c,l*A,l*d,o*u);break;case"YXY":i.set(l*d,o*c,l*A,o*u);break;case"ZYZ":i.set(l*A,l*d,o*c,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ui(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function It(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Eh={DEG2RAD:Za,RAD2DEG:qr,generateUUID:Ii,clamp:ct,euclideanModulo:wh,mapLinear:o0,inverseLerp:l0,lerp:ja,damp:c0,pingpong:u0,smoothstep:h0,smootherstep:f0,randInt:d0,randFloat:p0,randFloatSpread:m0,seededRandom:A0,degToRad:g0,radToDeg:v0,isPowerOfTwo:x0,ceilPowerOfTwo:y0,floorPowerOfTwo:M0,setQuaternionFromProperEuler:b0,normalize:It,denormalize:ui},me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],c=n[s+2],f=n[s+3],m=r[a+0],d=r[a+1],A=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=c,e[t+3]=f;return}if(o===1){e[t+0]=m,e[t+1]=d,e[t+2]=A,e[t+3]=v;return}if(f!==v||l!==m||u!==d||c!==A){let g=1-o,p=l*m+u*d+c*A+f*v,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let _=Math.sqrt(y),w=Math.atan2(_,p*M);g=Math.sin(g*w)/_,o=Math.sin(o*w)/_}let x=o*M;if(l=l*g+m*x,u=u*g+d*x,c=c*g+A*x,f=f*g+v*x,g===1-o){let _=1/Math.sqrt(l*l+u*u+c*c+f*f);l*=_,u*=_,c*=_,f*=_}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],c=n[s+3],f=r[a],m=r[a+1],d=r[a+2],A=r[a+3];return e[t]=o*A+c*f+l*d-u*m,e[t+1]=l*A+c*m+u*f-o*d,e[t+2]=u*A+c*d+o*m-l*f,e[t+3]=c*A-o*f-l*m-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),c=o(s/2),f=o(r/2),m=l(n/2),d=l(s/2),A=l(r/2);switch(a){case"XYZ":this._x=m*c*f+u*d*A,this._y=u*d*f-m*c*A,this._z=u*c*A+m*d*f,this._w=u*c*f-m*d*A;break;case"YXZ":this._x=m*c*f+u*d*A,this._y=u*d*f-m*c*A,this._z=u*c*A-m*d*f,this._w=u*c*f+m*d*A;break;case"ZXY":this._x=m*c*f-u*d*A,this._y=u*d*f+m*c*A,this._z=u*c*A+m*d*f,this._w=u*c*f-m*d*A;break;case"ZYX":this._x=m*c*f-u*d*A,this._y=u*d*f+m*c*A,this._z=u*c*A-m*d*f,this._w=u*c*f+m*d*A;break;case"YZX":this._x=m*c*f+u*d*A,this._y=u*d*f+m*c*A,this._z=u*c*A-m*d*f,this._w=u*c*f-m*d*A;break;case"XZY":this._x=m*c*f-u*d*A,this._y=u*d*f-m*c*A,this._z=u*c*A+m*d*f,this._w=u*c*f+m*d*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],c=t[6],f=t[10],m=n+o+f;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-u)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(c-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+u)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-u)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+u)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,c=t._w;return this._x=n*c+a*o+s*u-r*l,this._y=s*c+a*l+r*o-n*u,this._z=r*c+a*u+n*l-s*o,this._w=a*c-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),c=Math.atan2(u,o),f=Math.sin((1-t)*c)/u,m=Math.sin(t*c)/u;return this._w=a*f+this._w*m,this._x=n*f+this._x*m,this._y=s*f+this._y*m,this._z=r*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),c=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*u+a*f-o*c,this.y=n+l*c+o*u-r*f,this.z=s+l*f+r*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wu.copy(this).projectOnVector(e),this.sub(wu)}reflect(e){return this.sub(wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wu=new L,Gf=new ti,ut=class i{constructor(e,t,n,s,r,a,o,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],c=n[4],f=n[7],m=n[2],d=n[5],A=n[8],v=s[0],g=s[3],p=s[6],M=s[1],y=s[4],x=s[7],_=s[2],w=s[5],E=s[8];return r[0]=a*v+o*M+l*_,r[3]=a*g+o*y+l*w,r[6]=a*p+o*x+l*E,r[1]=u*v+c*M+f*_,r[4]=u*g+c*y+f*w,r[7]=u*p+c*x+f*E,r[2]=m*v+d*M+A*_,r[5]=m*g+d*y+A*w,r[8]=m*p+d*x+A*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return t*a*c-t*o*u-n*r*c+n*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],f=c*a-o*u,m=o*l-c*r,d=u*r-a*l,A=t*f+n*m+s*d;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/A;return e[0]=f*v,e[1]=(s*u-c*n)*v,e[2]=(o*n-s*a)*v,e[3]=m*v,e[4]=(c*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-u*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Eu.makeScale(e,t)),this}rotate(e){return this.premultiply(Eu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Eu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eu=new ut;function Rh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qd(){let i=Zr("canvas");return i.style.display="block",i}var Wf={};function jr(i){i in Wf||(Wf[i]=!0,console.warn(i))}function $d(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Xf=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qf=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _0(){let i={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?Qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return jr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return jr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ji]:{primaries:e,whitePoint:n,transfer:Qa,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var Mt=_0();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wr,Il=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=Zr("canvas")),wr.width=e.width,wr.height=e.height;let s=wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},S0=0,Yr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ru(s[a].image)):r.push(Ru(s[a]))}else r=Ru(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ru(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Il.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var T0=0,Pu=new L,vn=class i extends Yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vs,s=vs,r=gn,a=Is,o=Fn,l=vi,u=i.DEFAULT_ANISOTROPY,c=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Ii(),this.name="",this.source=new Yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pu).x}get height(){return this.source.getSize(Pu).y}get depth(){return this.source.getSize(Pu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case El:e.x=e.x-Math.floor(e.x);break;case vs:e.x=e.x<0?0:1;break;case Rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case El:e.y=e.y-Math.floor(e.y);break;case vs:e.y=e.y<0?0:1;break;case Rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=mh;vn.DEFAULT_ANISOTROPY=1;var wt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],c=l[4],f=l[8],m=l[1],d=l[5],A=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(c-m)<.01&&Math.abs(f-v)<.01&&Math.abs(A-g)<.01){if(Math.abs(c+m)<.1&&Math.abs(f+v)<.1&&Math.abs(A+g)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(u+1)/2,x=(d+1)/2,_=(p+1)/2,w=(c+m)/4,E=(f+v)/4,P=(A+g)/4;return y>x&&y>_?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=E/n):x>_?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=P/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=E/r,s=P/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-A)*(g-A)+(f-v)*(f-v)+(m-c)*(m-c));return Math.abs(M)<.001&&(M=1),this.x=(g-A)/M,this.y=(f-v)/M,this.z=(m-c)/M,this.w=Math.acos((u+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends Yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new vn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Yr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends Ll{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},eo=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qo.copy(n.boundingBox)),Qo.applyMatrix4(e.matrixWorld),this.union(Qo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),$o.subVectors(this.max,Fa),Er.subVectors(e.a,Fa),Rr.subVectors(e.b,Fa),Pr.subVectors(e.c,Fa),fs.subVectors(Rr,Er),ds.subVectors(Pr,Rr),qs.subVectors(Er,Pr);let t=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-qs.z,qs.y,fs.z,0,-fs.x,ds.z,0,-ds.x,qs.z,0,-qs.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-qs.y,qs.x,0];return!Cu(t,Er,Rr,Pr,$o)||(t=[1,0,0,0,1,0,0,0,1],!Cu(t,Er,Rr,Pr,$o))?!1:(el.crossVectors(fs,ds),t=[el.x,el.y,el.z],Cu(t,Er,Rr,Pr,$o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new L,new L,new L,new L,new L,new L,new L,new L],oi=new L,Qo=new Qt,Er=new L,Rr=new L,Pr=new L,fs=new L,ds=new L,qs=new L,Fa=new L,$o=new L,el=new L,Zs=new L;function Cu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zs.fromArray(i,r);let o=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=e.dot(Zs),u=t.dot(Zs),c=n.dot(Zs);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var w0=new Qt,za=new L,Iu=new L,ys=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):w0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);let t=za.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(za,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Iu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(Iu)),this.expandByPoint(za.copy(e.center).sub(Iu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vi=new L,Lu=new L,tl=new L,ps=new L,Du=new L,nl=new L,Uu=new L,to=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Lu.copy(e).add(t).multiplyScalar(.5),tl.copy(t).sub(e).normalize(),ps.copy(this.origin).sub(Lu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(tl),o=ps.dot(this.direction),l=-ps.dot(tl),u=ps.lengthSq(),c=Math.abs(1-a*a),f,m,d,A;if(c>0)if(f=a*l-o,m=a*o-l,A=r*c,f>=0)if(m>=-A)if(m<=A){let v=1/c;f*=v,m*=v,d=f*(f+a*m+2*o)+m*(a*f+m+2*l)+u}else m=r,f=Math.max(0,-(a*m+o)),d=-f*f+m*(m+2*l)+u;else m=-r,f=Math.max(0,-(a*m+o)),d=-f*f+m*(m+2*l)+u;else m<=-A?(f=Math.max(0,-(-a*r+o)),m=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+m*(m+2*l)+u):m<=A?(f=0,m=Math.min(Math.max(-r,-l),r),d=m*(m+2*l)+u):(f=Math.max(0,-(a*r+o)),m=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+m*(m+2*l)+u);else m=a>0?-r:r,f=Math.max(0,-(a*m+o)),d=-f*f+m*(m+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Lu).addScaledVector(tl,m),d}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,m=this.origin;return u>=0?(n=(e.min.x-m.x)*u,s=(e.max.x-m.x)*u):(n=(e.max.x-m.x)*u,s=(e.min.x-m.x)*u),c>=0?(r=(e.min.y-m.y)*c,a=(e.max.y-m.y)*c):(r=(e.max.y-m.y)*c,a=(e.min.y-m.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-m.z)*f,l=(e.max.z-m.z)*f):(o=(e.max.z-m.z)*f,l=(e.min.z-m.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,s,r){Du.subVectors(t,e),nl.subVectors(n,e),Uu.crossVectors(Du,nl);let a=this.direction.dot(Uu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ps.subVectors(this.origin,e);let l=o*this.direction.dot(nl.crossVectors(ps,nl));if(l<0)return null;let u=o*this.direction.dot(Du.cross(ps));if(u<0||l+u>a)return null;let c=-o*ps.dot(Uu);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class i{constructor(e,t,n,s,r,a,o,l,u,c,f,m,d,A,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,c,f,m,d,A,v,g)}set(e,t,n,s,r,a,o,l,u,c,f,m,d,A,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=u,p[6]=c,p[10]=f,p[14]=m,p[3]=d,p[7]=A,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Cr.setFromMatrixColumn(e,0).length(),r=1/Cr.setFromMatrixColumn(e,1).length(),a=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let m=a*c,d=a*f,A=o*c,v=o*f;t[0]=l*c,t[4]=-l*f,t[8]=u,t[1]=d+A*u,t[5]=m-v*u,t[9]=-o*l,t[2]=v-m*u,t[6]=A+d*u,t[10]=a*l}else if(e.order==="YXZ"){let m=l*c,d=l*f,A=u*c,v=u*f;t[0]=m+v*o,t[4]=A*o-d,t[8]=a*u,t[1]=a*f,t[5]=a*c,t[9]=-o,t[2]=d*o-A,t[6]=v+m*o,t[10]=a*l}else if(e.order==="ZXY"){let m=l*c,d=l*f,A=u*c,v=u*f;t[0]=m-v*o,t[4]=-a*f,t[8]=A+d*o,t[1]=d+A*o,t[5]=a*c,t[9]=v-m*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let m=a*c,d=a*f,A=o*c,v=o*f;t[0]=l*c,t[4]=A*u-d,t[8]=m*u+v,t[1]=l*f,t[5]=v*u+m,t[9]=d*u-A,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let m=a*l,d=a*u,A=o*l,v=o*u;t[0]=l*c,t[4]=v-m*f,t[8]=A*f+d,t[1]=f,t[5]=a*c,t[9]=-o*c,t[2]=-u*c,t[6]=d*f+A,t[10]=m-v*f}else if(e.order==="XZY"){let m=a*l,d=a*u,A=o*l,v=o*u;t[0]=l*c,t[4]=-f,t[8]=u*c,t[1]=m*f+v,t[5]=a*c,t[9]=d*f-A,t[2]=A*f-d,t[6]=o*c,t[10]=v*f+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(E0,e,R0)}lookAt(e,t,n){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ms.crossVectors(n,Bn),ms.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ms.crossVectors(n,Bn)),ms.normalize(),il.crossVectors(Bn,ms),s[0]=ms.x,s[4]=il.x,s[8]=Bn.x,s[1]=ms.y,s[5]=il.y,s[9]=Bn.y,s[2]=ms.z,s[6]=il.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],c=n[1],f=n[5],m=n[9],d=n[13],A=n[2],v=n[6],g=n[10],p=n[14],M=n[3],y=n[7],x=n[11],_=n[15],w=s[0],E=s[4],P=s[8],S=s[12],T=s[1],D=s[5],B=s[9],Z=s[13],q=s[2],Y=s[6],H=s[10],I=s[14],U=s[3],k=s[7],V=s[11],N=s[15];return r[0]=a*w+o*T+l*q+u*U,r[4]=a*E+o*D+l*Y+u*k,r[8]=a*P+o*B+l*H+u*V,r[12]=a*S+o*Z+l*I+u*N,r[1]=c*w+f*T+m*q+d*U,r[5]=c*E+f*D+m*Y+d*k,r[9]=c*P+f*B+m*H+d*V,r[13]=c*S+f*Z+m*I+d*N,r[2]=A*w+v*T+g*q+p*U,r[6]=A*E+v*D+g*Y+p*k,r[10]=A*P+v*B+g*H+p*V,r[14]=A*S+v*Z+g*I+p*N,r[3]=M*w+y*T+x*q+_*U,r[7]=M*E+y*D+x*Y+_*k,r[11]=M*P+y*B+x*H+_*V,r[15]=M*S+y*Z+x*I+_*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],c=e[2],f=e[6],m=e[10],d=e[14],A=e[3],v=e[7],g=e[11],p=e[15];return A*(+r*l*f-s*u*f-r*o*m+n*u*m+s*o*d-n*l*d)+v*(+t*l*d-t*u*m+r*a*m-s*a*d+s*u*c-r*l*c)+g*(+t*u*f-t*o*d-r*a*f+n*a*d+r*o*c-n*u*c)+p*(-s*o*c-t*l*f+t*o*m+s*a*f-n*a*m+n*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],f=e[9],m=e[10],d=e[11],A=e[12],v=e[13],g=e[14],p=e[15],M=f*g*u-v*m*u+v*l*d-o*g*d-f*l*p+o*m*p,y=A*m*u-c*g*u-A*l*d+a*g*d+c*l*p-a*m*p,x=c*v*u-A*f*u+A*o*d-a*v*d-c*o*p+a*f*p,_=A*f*l-c*v*l-A*o*m+a*v*m+c*o*g-a*f*g,w=t*M+n*y+s*x+r*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=M*E,e[1]=(v*m*r-f*g*r-v*s*d+n*g*d+f*s*p-n*m*p)*E,e[2]=(o*g*r-v*l*r+v*s*u-n*g*u-o*s*p+n*l*p)*E,e[3]=(f*l*r-o*m*r-f*s*u+n*m*u+o*s*d-n*l*d)*E,e[4]=y*E,e[5]=(c*g*r-A*m*r+A*s*d-t*g*d-c*s*p+t*m*p)*E,e[6]=(A*l*r-a*g*r-A*s*u+t*g*u+a*s*p-t*l*p)*E,e[7]=(a*m*r-c*l*r+c*s*u-t*m*u-a*s*d+t*l*d)*E,e[8]=x*E,e[9]=(A*f*r-c*v*r-A*n*d+t*v*d+c*n*p-t*f*p)*E,e[10]=(a*v*r-A*o*r+A*n*u-t*v*u-a*n*p+t*o*p)*E,e[11]=(c*o*r-a*f*r-c*n*u+t*f*u+a*n*d-t*o*d)*E,e[12]=_*E,e[13]=(c*v*s-A*f*s+A*n*m-t*v*m-c*n*g+t*f*g)*E,e[14]=(A*o*s-a*v*s-A*n*l+t*v*l+a*n*g-t*o*g)*E,e[15]=(a*f*s-c*o*s+c*n*l-t*f*l-a*n*m+t*o*m)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,c=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,c*o+n,c*l-s*a,0,u*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,c=a+a,f=o+o,m=r*u,d=r*c,A=r*f,v=a*c,g=a*f,p=o*f,M=l*u,y=l*c,x=l*f,_=n.x,w=n.y,E=n.z;return s[0]=(1-(v+p))*_,s[1]=(d+x)*_,s[2]=(A-y)*_,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(m+p))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(A+y)*E,s[9]=(g-M)*E,s[10]=(1-(m+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Cr.set(s[0],s[1],s[2]).length(),a=Cr.set(s[4],s[5],s[6]).length(),o=Cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],li.copy(this);let u=1/r,c=1/a,f=1/o;return li.elements[0]*=u,li.elements[1]*=u,li.elements[2]*=u,li.elements[4]*=c,li.elements[5]*=c,li.elements[6]*=c,li.elements[8]*=f,li.elements[9]*=f,li.elements[10]*=f,t.setFromRotationMatrix(li),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=hi,l=!1){let u=this.elements,c=2*r/(t-e),f=2*r/(n-s),m=(t+e)/(t-e),d=(n+s)/(n-s),A,v;if(l)A=r/(a-r),v=a*r/(a-r);else if(o===hi)A=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===$a)A=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=f,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=A,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=hi,l=!1){let u=this.elements,c=2/(t-e),f=2/(n-s),m=-(t+e)/(t-e),d=-(n+s)/(n-s),A,v;if(l)A=1/(a-r),v=a/(a-r);else if(o===hi)A=-2/(a-r),v=-(a+r)/(a-r);else if(o===$a)A=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=m,u[1]=0,u[5]=f,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=A,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cr=new L,li=new xt,E0=new L(0,0,0),R0=new L(1,1,1),ms=new L,il=new L,Bn=new L,Zf=new xt,jf=new ti,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],c=s[9],f=s[2],m=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jf.setFromEuler(this),this.setFromQuaternion(jf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},P0=0,Yf=new L,Ir=new ti,Gi=new xt,sl=new L,Oa=new L,C0=new L,I0=new ti,Jf=new L(1,0,0),Kf=new L(0,1,0),Qf=new L(0,0,1),$f={type:"added"},L0={type:"removed"},Lr={type:"childadded",child:null},Nu={type:"childremoved",child:null},tn=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new fi,n=new ti,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new ut}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(Jf,e)}rotateY(e){return this.rotateOnAxis(Kf,e)}rotateZ(e){return this.rotateOnAxis(Qf,e)}translateOnAxis(e,t){return Yf.copy(e).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jf,e)}translateY(e){return this.translateOnAxis(Kf,e)}translateZ(e){return this.translateOnAxis(Qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sl.copy(e):sl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Oa,sl,this.up):Gi.lookAt(sl,Oa,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(Gi),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($f),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(L0),Nu.child=e,this.dispatchEvent(Nu),Nu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($f),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,e,C0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,I0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let f=l[u];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),c=a(e.images),f=a(e.shapes),m=a(e.skeletons),d=a(e.animations),A=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),A.length>0&&(n.nodes=A)}return n.object=s,n;function a(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};tn.DEFAULT_UP=new L(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new L,Wi=new L,Fu=new L,Xi=new L,Dr=new L,Ur=new L,ed=new L,zu=new L,Ou=new L,ku=new L,Bu=new wt,Hu=new wt,Vu=new wt,qi=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ci.subVectors(s,t),Wi.subVectors(n,t),Fu.subVectors(e,t);let a=ci.dot(ci),o=ci.dot(Wi),l=ci.dot(Fu),u=Wi.dot(Wi),c=Wi.dot(Fu),f=a*u-o*o;if(f===0)return r.set(0,0,0),null;let m=1/f,d=(u*l-o*c)*m,A=(a*c-o*l)*m;return r.set(1-d-A,A,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Bu.setScalar(0),Hu.setScalar(0),Vu.setScalar(0),Bu.fromBufferAttribute(e,t),Hu.fromBufferAttribute(e,n),Vu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Bu,r.x),a.addScaledVector(Hu,r.y),a.addScaledVector(Vu,r.z),a}static isFrontFacing(e,t,n,s){return ci.subVectors(n,t),Wi.subVectors(e,t),ci.cross(Wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),ci.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Dr.subVectors(s,n),Ur.subVectors(r,n),zu.subVectors(e,n);let l=Dr.dot(zu),u=Ur.dot(zu);if(l<=0&&u<=0)return t.copy(n);Ou.subVectors(e,s);let c=Dr.dot(Ou),f=Ur.dot(Ou);if(c>=0&&f<=c)return t.copy(s);let m=l*f-c*u;if(m<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(n).addScaledVector(Dr,a);ku.subVectors(e,r);let d=Dr.dot(ku),A=Ur.dot(ku);if(A>=0&&d<=A)return t.copy(r);let v=d*u-l*A;if(v<=0&&u>=0&&A<=0)return o=u/(u-A),t.copy(n).addScaledVector(Ur,o);let g=c*A-d*f;if(g<=0&&f-c>=0&&d-A>=0)return ed.subVectors(r,s),o=(f-c)/(f-c+(d-A)),t.copy(s).addScaledVector(ed,o);let p=1/(g+v+m);return a=v*p,o=m*p,t.copy(n).addScaledVector(Dr,a).addScaledVector(Ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Gu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=wh(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Gu(a,r,e+1/3),this.g=Gu(a,r,e),this.b=Gu(a,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=ep[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return Mt.workingToColorSpace(An.copy(this),e),Math.round(ct(An.r*255,0,255))*65536+Math.round(ct(An.g*255,0,255))*256+Math.round(ct(An.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,c=(o+a)/2;if(o===a)l=0,u=0;else{let f=a-o;switch(u=c<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=hn){Mt.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(rl);let n=ja(As.h,rl.h,t),s=ja(As.s,rl.s,t),r=ja(As.l,rl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Oe;Oe.NAMES=ep;var D0=0,Ji=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=Ks,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=wl,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tl&&(n.blendSrc=this.blendSrc),this.blendDst!==wl&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},sn=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var en=new L,al=new me,U0=0,Rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)al.fromBufferAttribute(this,t),al.applyMatrix3(e),this.setXY(t,al.x,al.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cl&&(e.usage=this.usage),e}};var no=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var io=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Be=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},N0=0,Qn=new xt,Wu=new tn,Nr=new L,Hn=new Qt,ka=new Qt,on=new L,at=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rh(e)?io:no)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return Wu.lookAt(e),Wu.updateMatrix(),this.applyMatrix4(Wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Be(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ka.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(Hn.min,ka.min),Hn.expandByPoint(on),on.addVectors(Hn.max,ka.max),Hn.expandByPoint(on)):(Hn.expandByPoint(ka.min),Hn.expandByPoint(ka.max))}Hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)on.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(on));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)on.fromBufferAttribute(o,u),l&&(Nr.fromBufferAttribute(e,u),on.add(Nr)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new L,l[P]=new L;let u=new L,c=new L,f=new L,m=new me,d=new me,A=new me,v=new L,g=new L;function p(P,S,T){u.fromBufferAttribute(n,P),c.fromBufferAttribute(n,S),f.fromBufferAttribute(n,T),m.fromBufferAttribute(r,P),d.fromBufferAttribute(r,S),A.fromBufferAttribute(r,T),c.sub(u),f.sub(u),d.sub(m),A.sub(m);let D=1/(d.x*A.y-A.x*d.y);isFinite(D)&&(v.copy(c).multiplyScalar(A.y).addScaledVector(f,-d.y).multiplyScalar(D),g.copy(f).multiplyScalar(d.x).addScaledVector(c,-A.x).multiplyScalar(D),o[P].add(v),o[S].add(v),o[T].add(v),l[P].add(g),l[S].add(g),l[T].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,S=M.length;P<S;++P){let T=M[P],D=T.start,B=T.count;for(let Z=D,q=D+B;Z<q;Z+=3)p(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let y=new L,x=new L,_=new L,w=new L;function E(P){_.fromBufferAttribute(s,P),w.copy(_);let S=o[P];y.copy(S),y.sub(_.multiplyScalar(_.dot(S))).normalize(),x.crossVectors(w,S);let D=x.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,D)}for(let P=0,S=M.length;P<S;++P){let T=M[P],D=T.start,B=T.count;for(let Z=D,q=D+B;Z<q;Z+=3)E(e.getX(Z+0)),E(e.getX(Z+1)),E(e.getX(Z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,u=new L,c=new L,f=new L;if(e)for(let m=0,d=e.count;m<d;m+=3){let A=e.getX(m+0),v=e.getX(m+1),g=e.getX(m+2);s.fromBufferAttribute(t,A),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),o.fromBufferAttribute(n,A),l.fromBufferAttribute(n,v),u.fromBufferAttribute(n,g),o.add(c),l.add(c),u.add(c),n.setXYZ(A,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let m=0,d=t.count;m<d;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),n.setXYZ(m+0,c.x,c.y,c.z),n.setXYZ(m+1,c.x,c.y,c.z),n.setXYZ(m+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(o,l){let u=o.array,c=o.itemSize,f=o.normalized,m=new u.constructor(l.length*c),d=0,A=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*c;for(let p=0;p<c;p++)m[A++]=u[d++]}return new Rt(m,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let c=0,f=u.length;c<f;c++){let m=u[c],d=e(m,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let f=0,m=u.length;f<m;f++){let d=u[f];c.push(d.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let u in s){let c=s[u];this.setAttribute(u,c.clone(t))}let r=e.morphAttributes;for(let u in r){let c=[],f=r[u];for(let m=0,d=f.length;m<d;m++)c.push(f[m].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,c=a.length;u<c;u++){let f=a[u];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},td=new xt,js=new to,ol=new ys,nd=new L,ll=new L,cl=new L,ul=new L,Xu=new L,hl=new L,id=new L,fl=new L,tt=class extends tn{constructor(e=new at,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){hl.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let c=o[l],f=r[l];c!==0&&(Xu.fromBufferAttribute(f,e),a?hl.addScaledVector(Xu,c):hl.addScaledVector(Xu.sub(t),c))}t.add(hl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(r),js.copy(e.ray).recast(e.near),!(ol.containsPoint(js.origin)===!1&&(js.intersectSphere(ol,nd)===null||js.origin.distanceToSquared(nd)>(e.far-e.near)**2))&&(td.copy(r).invert(),js.copy(e.ray).applyMatrix4(td),!(n.boundingBox!==null&&js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,m=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let A=0,v=m.length;A<v;A++){let g=m[A],p=a[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=M,_=y;x<_;x+=3){let w=o.getX(x),E=o.getX(x+1),P=o.getX(x+2);s=dl(this,p,e,n,u,c,f,w,E,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let A=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=A,p=v;g<p;g+=3){let M=o.getX(g),y=o.getX(g+1),x=o.getX(g+2);s=dl(this,a,e,n,u,c,f,M,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let A=0,v=m.length;A<v;A++){let g=m[A],p=a[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=M,_=y;x<_;x+=3){let w=x,E=x+1,P=x+2;s=dl(this,p,e,n,u,c,f,w,E,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let A=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=A,p=v;g<p;g+=3){let M=g,y=g+1,x=g+2;s=dl(this,a,e,n,u,c,f,M,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function F0(i,e,t,n,s,r,a,o){let l;if(e.side===cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ei,o),l===null)return null;fl.copy(o),fl.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(fl);return u<t.near||u>t.far?null:{distance:u,point:fl.clone(),object:i}}function dl(i,e,t,n,s,r,a,o,l,u){i.getVertexPosition(o,ll),i.getVertexPosition(l,cl),i.getVertexPosition(u,ul);let c=F0(i,e,t,n,ll,cl,ul,id);if(c){let f=new L;qi.getBarycoord(id,ll,cl,ul,f),s&&(c.uv=qi.getInterpolatedAttribute(s,o,l,u,f,new me)),r&&(c.uv1=qi.getInterpolatedAttribute(r,o,l,u,f,new me)),a&&(c.normal=qi.getInterpolatedAttribute(a,o,l,u,f,new L),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let m={a:o,b:l,c:u,normal:new L,materialIndex:0};qi.getNormal(ll,cl,ul,m.normal),c.face=m,c.barycoord=f}return c}var Vn=class i extends at{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],c=[],f=[],m=0,d=0;A("z","y","x",-1,-1,n,t,e,a,r,0),A("z","y","x",1,-1,n,t,-e,a,r,1),A("x","z","y",1,1,e,n,t,s,a,2),A("x","z","y",1,-1,e,n,-t,s,a,3),A("x","y","z",1,-1,e,t,n,s,r,4),A("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(f,2));function A(v,g,p,M,y,x,_,w,E,P,S){let T=x/E,D=_/P,B=x/2,Z=_/2,q=w/2,Y=E+1,H=P+1,I=0,U=0,k=new L;for(let V=0;V<H;V++){let N=V*D-Z;for(let X=0;X<Y;X++){let ee=X*T-B;k[v]=ee*M,k[g]=N*y,k[p]=q,u.push(k.x,k.y,k.z),k[v]=0,k[g]=0,k[p]=w>0?1:-1,c.push(k.x,k.y,k.z),f.push(X/E),f.push(1-V/P),I+=1}}for(let V=0;V<P;V++)for(let N=0;N<E;N++){let X=m+N+Y*V,ee=m+N+Y*(V+1),pe=m+(N+1)+Y*(V+1),Ae=m+(N+1)+Y*V;l.push(X,ee,Ae),l.push(ee,pe,Ae),U+=6}o.addGroup(d,U,S),d+=U,m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=or(i[t]);for(let s in n)e[s]=n[s]}return e}function z0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ph(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var yi={clone:or,merge:Mn},O0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ft=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O0,this.fragmentShader=k0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},$s=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new L,sd=new me,rd=new me,Kt=class extends $s{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,sd,rd),t.subVectors(rd,sd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Za*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fr=-90,zr=1,Ul=class extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Fr,zr,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Fr,zr,e,t);r.layers=this.layers,this.add(r);let a=new Kt(Fr,zr,e,t);a.layers=this.layers,this.add(a);let o=new Kt(Fr,zr,e,t);o.layers=this.layers,this.add(o);let l=new Kt(Fr,zr,e,t);l.layers=this.layers,this.add(l);let u=new Kt(Fr,zr,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$a)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,c]=this.children,f=e.getRenderTarget(),m=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(f,m,d),e.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},so=class extends vn{constructor(e=[],t=rr,n,s,r,a,o,l,u,c){super(e,t,n,s,r,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nl=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new so(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new ft({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:mi});r.uniforms.tEquirect.value=t;let a=new tt(s,r),o=t.minFilter;return t.minFilter===Is&&(t.minFilter=gn),new Ul(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},rt=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},B0={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(u,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],m=c.position.distanceTo(f.position),d=.02,A=.005;u.inputState.pinching&&m>d+A?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&m<=d-A&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ms=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ro=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cl,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new L,Qr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array),r=It(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$r=class extends Ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Or,Ba=new L,kr=new L,Br=new L,Hr=new me,Ha=new me,tp=new xt,pl=new L,Va=new L,ml=new L,ad=new me,qu=new me,od=new me,ao=class extends tn{constructor(e=new $r){if(super(),this.isSprite=!0,this.type="Sprite",Or===void 0){Or=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ro(t,5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute("position",new Qr(n,3,0,!1)),Or.setAttribute("uv",new Qr(n,2,3,!1))}this.geometry=Or,this.material=e,this.center=new me(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kr.setFromMatrixScale(this.matrixWorld),tp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Br.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Br.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Al(pl.set(-.5,-.5,0),Br,a,kr,s,r),Al(Va.set(.5,-.5,0),Br,a,kr,s,r),Al(ml.set(.5,.5,0),Br,a,kr,s,r),ad.set(0,0),qu.set(1,0),od.set(1,1);let o=e.ray.intersectTriangle(pl,Va,ml,!1,Ba);if(o===null&&(Al(Va.set(-.5,.5,0),Br,a,kr,s,r),qu.set(0,1),o=e.ray.intersectTriangle(pl,ml,Va,!1,Ba),o===null))return;let l=e.ray.origin.distanceTo(Ba);l<e.near||l>e.far||t.push({distance:l,point:Ba.clone(),uv:qi.getInterpolation(Ba,pl,Va,ml,ad,qu,od,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Al(i,e,t,n,s,r){Hr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ha.x=r*Hr.x-s*Hr.y,Ha.y=s*Hr.x+r*Hr.y):Ha.copy(Hr),i.copy(e),i.x+=Ha.x,i.y+=Ha.y,i.applyMatrix4(tp)}var er=class extends vn{constructor(e=null,t=1,n=1,s,r,a,o,l,u=nn,c=nn,f,m){super(null,a,o,l,u,c,s,r,f,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class extends Rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vr=new xt,ld=new xt,gl=[],cd=new Qt,H0=new xt,Ga=new tt,Wa=new ys,bs=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,H0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),cd.copy(e.boundingBox).applyMatrix4(Vr),this.boundingBox.union(cd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),Wa.copy(e.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(Wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ga.geometry=this.geometry,Ga.material=this.material,Ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(n),e.ray.intersectsSphere(Wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),ld.multiplyMatrices(n,Vr),Ga.matrixWorld=ld,Ga.raycast(e,gl);for(let a=0,o=gl.length;a<o;a++){let l=gl[a];l.instanceId=r,l.object=this,t.push(l)}gl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new er(new Float32Array(s*this.count),s,this.count,xc,xi));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zu=new L,V0=new L,G0=new ut,$n=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zu.subVectors(n,t).cross(V0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Zu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||G0.getNormalMatrix(e),s=this.coplanarPoint(Zu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ys=new ys,W0=new me(.5,.5),vl=new L,Li=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,a=new $n){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],u=r[3],c=r[4],f=r[5],m=r[6],d=r[7],A=r[8],v=r[9],g=r[10],p=r[11],M=r[12],y=r[13],x=r[14],_=r[15];if(s[0].setComponents(u-a,d-c,p-A,_-M).normalize(),s[1].setComponents(u+a,d+c,p+A,_+M).normalize(),s[2].setComponents(u+o,d+f,p+v,_+y).normalize(),s[3].setComponents(u-o,d-f,p-v,_-y).normalize(),n)s[4].setComponents(l,m,g,x).normalize(),s[5].setComponents(u-l,d-m,p-g,_-x).normalize();else if(s[4].setComponents(u-l,d-m,p-g,_-x).normalize(),t===hi)s[5].setComponents(u+l,d+m,p+g,_+x).normalize();else if(t===$a)s[5].setComponents(l,m,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);let t=W0.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(vl.x=s.normal.x>0?e.max.x:e.min.x,vl.y=s.normal.y>0?e.max.y:e.min.y,vl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var di=class extends vn{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},oo=class extends vn{constructor(e,t,n=Ls,s,r,a,o=nn,l=nn,u,c=Xr,f=1){if(c!==Xr&&c!==la)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:f};super(m,s,r,a,o,l,c,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},lo=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var _s=class i extends at{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],u=new L,c=new me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,m=3;f<=t;f++,m+=3){let d=n+f/t*s;u.x=e*Math.cos(d),u.y=e*Math.sin(d),a.push(u.x,u.y,u.z),o.push(0,0,1),c.x=(a[m]/e+1)/2,c.y=(a[m+1]/e+1)/2,l.push(c.x,c.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(o,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ss=class i extends at{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],m=[],d=[],A=0,v=[],g=n/2,p=0;M(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new Be(f,3)),this.setAttribute("normal",new Be(m,3)),this.setAttribute("uv",new Be(d,2));function M(){let x=new L,_=new L,w=0,E=(t-e)/n;for(let P=0;P<=r;P++){let S=[],T=P/r,D=T*(t-e)+e;for(let B=0;B<=s;B++){let Z=B/s,q=Z*l+o,Y=Math.sin(q),H=Math.cos(q);_.x=D*Y,_.y=-T*n+g,_.z=D*H,f.push(_.x,_.y,_.z),x.set(Y,E,H).normalize(),m.push(x.x,x.y,x.z),d.push(Z,1-T),S.push(A++)}v.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let T=v[S][P],D=v[S+1][P],B=v[S+1][P+1],Z=v[S][P+1];(e>0||S!==0)&&(c.push(T,D,Z),w+=3),(t>0||S!==r-1)&&(c.push(D,B,Z),w+=3)}u.addGroup(p,w,0),p+=w}function y(x){let _=A,w=new me,E=new L,P=0,S=x===!0?e:t,T=x===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,g*T,0),m.push(0,T,0),d.push(.5,.5),A++;let D=A;for(let B=0;B<=s;B++){let q=B/s*l+o,Y=Math.cos(q),H=Math.sin(q);E.x=S*H,E.y=g*T,E.z=S*Y,f.push(E.x,E.y,E.z),m.push(0,T,0),w.x=Y*.5+.5,w.y=H*.5*T+.5,d.push(w.x,w.y),A++}for(let B=0;B<s;B++){let Z=_+B,q=D+B;x===!0?c.push(q,q+1,Z):c.push(q+1,q,Z),P+=3}u.addGroup(p,P,x===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],m=n[s+1]-c,d=(a-c)/m;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new xt;for(let d=0;d<=e;d++){let A=d/e;s[d]=this.getTangentAt(A,new L)}r[0]=new L,a[0]=new L;let u=Number.MAX_VALUE,c=Math.abs(s[0].x),f=Math.abs(s[0].y),m=Math.abs(s[0].z);c<=u&&(u=c,n.set(1,0,0)),f<=u&&(u=f,n.set(0,1,0)),m<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let A=Math.acos(ct(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,A))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ct(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let A=1;A<=e;A++)r[A].applyMatrix4(l.makeRotationAxis(s[A],d*A)),a[A].crossVectors(s[A],r[A])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ea=class extends Cn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=l-this.aX,d=u-this.aY;l=m*c-d*f+this.aX,u=m*f+d*c+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fl=class extends ea{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,c,f){let m=(a-r)/u-(o-r)/(u+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+f)+(l-o)/f;m*=c,d*=c,s(a,o,m,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var xl=new L,ju=new Ch,Yu=new Ch,Ju=new Ch,pi=class extends Cn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,c;this.closed||o>0?u=s[(o-1)%r]:(xl.subVectors(s[0],s[1]).add(s[0]),u=xl);let f=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(xl.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=xl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,A=Math.pow(u.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(m),d),g=Math.pow(m.distanceToSquared(c),d);v<1e-4&&(v=1),A<1e-4&&(A=v),g<1e-4&&(g=v),ju.initNonuniformCatmullRom(u.x,f.x,m.x,c.x,A,v,g),Yu.initNonuniformCatmullRom(u.y,f.y,m.y,c.y,A,v,g),Ju.initNonuniformCatmullRom(u.z,f.z,m.z,c.z,A,v,g)}else this.curveType==="catmullrom"&&(ju.initCatmullRom(u.x,f.x,m.x,c.x,this.tension),Yu.initCatmullRom(u.y,f.y,m.y,c.y,this.tension),Ju.initCatmullRom(u.z,f.z,m.z,c.z,this.tension));return n.set(ju.calc(l),Yu.calc(l),Ju.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ud(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function X0(i,e){let t=1-i;return t*t*e}function q0(i,e){return 2*(1-i)*i*e}function Z0(i,e){return i*i*e}function Ya(i,e,t,n){return X0(i,e)+q0(i,t)+Z0(i,n)}function j0(i,e){let t=1-i;return t*t*t*e}function Y0(i,e){let t=1-i;return 3*t*t*i*e}function J0(i,e){return 3*(1-i)*i*i*e}function K0(i,e){return i*i*i*e}function Ja(i,e,t,n,s){return j0(i,e)+Y0(i,t)+J0(i,n)+K0(i,s)}var co=class extends Cn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ja(e,s.x,r.x,a.x,o.x),Ja(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ta=class extends Cn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ja(e,s.x,r.x,a.x,o.x),Ja(e,s.y,r.y,a.y,o.y),Ja(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uo=class extends Cn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zl=class extends Cn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends Cn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ya(e,s.x,r.x,a.x),Ya(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ki=class extends Cn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ya(e,s.x,r.x,a.x),Ya(e,s.y,r.y,a.y),Ya(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tr=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],u=s[a],c=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(ud(o,l.x,u.x,c.x,f.x),ud(o,l.y,u.y,c.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},Ol=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:pi,CubicBezierCurve:co,CubicBezierCurve3:ta,EllipseCurve:ea,LineCurve:uo,LineCurve3:zl,QuadraticBezierCurve:ho,QuadraticBezierCurve3:Ki,SplineCurve:tr}),kl=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ol[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let c=l[u];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ol[s.type]().fromJSON(s))}return this}},Di=class extends kl{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new uo(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ho(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new co(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new tr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let u=new ea(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=u.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(u);let c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ln=class extends Di{constructor(e){super(e),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Di().fromJSON(s))}return this}};function Q0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=np(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,u;if(n&&(r=iA(i,e,r,t)),i.length>80*t){o=1/0,l=1/0;let c=-1/0,f=-1/0;for(let m=t;m<s;m+=t){let d=i[m],A=i[m+1];d<o&&(o=d),A<l&&(l=A),d>c&&(c=d),A>f&&(f=A)}u=Math.max(c-o,f-l),u=u!==0?32767/u:0}return fo(r,a,t,o,l,u,0),a}function np(i,e,t,n,s){let r;if(s===pA(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=hd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=hd(a/n|0,i[a],i[a+1],r);return r&&na(r,r.next)&&(mo(r),r=r.next),r}function nr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(na(t,t.next)||Xt(t.prev,t,t.next)===0)){if(mo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function fo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&lA(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,u=i.next;if(r?eA(i,n,s,r):$0(i)){e.push(l.i,i.i,u.i),mo(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=tA(nr(i),e),fo(i,e,t,n,s,r,2)):a===2&&nA(i,e,t,n,s,r):fo(nr(i),e,t,n,s,r,1);break}}}function $0(i){let e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,u=n.y,c=Math.min(s,r,a),f=Math.min(o,l,u),m=Math.max(s,r,a),d=Math.max(o,l,u),A=n.next;for(;A!==e;){if(A.x>=c&&A.x<=m&&A.y>=f&&A.y<=d&&qa(s,o,r,l,a,u,A.x,A.y)&&Xt(A.prev,A,A.next)>=0)return!1;A=A.next}return!0}function eA(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Xt(s,r,a)>=0)return!1;let o=s.x,l=r.x,u=a.x,c=s.y,f=r.y,m=a.y,d=Math.min(o,l,u),A=Math.min(c,f,m),v=Math.max(o,l,u),g=Math.max(c,f,m),p=ih(d,A,e,t,n),M=ih(v,g,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=M;){if(y.x>=d&&y.x<=v&&y.y>=A&&y.y<=g&&y!==s&&y!==a&&qa(o,c,l,f,u,m,y.x,y.y)&&Xt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=v&&x.y>=A&&x.y<=g&&x!==s&&x!==a&&qa(o,c,l,f,u,m,x.x,x.y)&&Xt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=v&&y.y>=A&&y.y<=g&&y!==s&&y!==a&&qa(o,c,l,f,u,m,y.x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=v&&x.y>=A&&x.y<=g&&x!==s&&x!==a&&qa(o,c,l,f,u,m,x.x,x.y)&&Xt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function tA(i,e){let t=i;do{let n=t.prev,s=t.next.next;!na(n,s)&&sp(n,t,t.next,s)&&po(n,s)&&po(s,n)&&(e.push(n.i,t.i,s.i),mo(t),mo(t.next),t=i=s),t=t.next}while(t!==i);return nr(t)}function nA(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hA(a,o)){let l=rp(a,o);a=nr(a,a.next),l=nr(l,l.next),fo(a,e,t,n,s,r,0),fo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function iA(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,u=np(i,o,l,n,!1);u===u.next&&(u.steiner=!0),s.push(uA(u))}s.sort(sA);for(let r=0;r<s.length;r++)t=rA(s[r],t);return t}function sA(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function rA(i,e){let t=aA(i,e);if(!t)return e;let n=rp(t,i);return nr(n,n.next),nr(t,t.next)}function aA(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(na(i,t))return t;do{if(na(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,u=a.y,c=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ip(s<u?n:r,s,l,u,s<u?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);po(t,i)&&(f<c||f===c&&(t.x>a.x||t.x===a.x&&oA(a,t)))&&(a=t,c=f)}t=t.next}while(t!==o);return a}function oA(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function lA(i,e,t,n){let s=i;do s.z===0&&(s.z=ih(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cA(s)}function cA(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let u=0;u<t&&(o++,a=a.nextZ,!!a);u++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ih(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function uA(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ip(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function qa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ip(i,e,t,n,s,r,a,o)}function hA(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!fA(i,e)&&(po(i,e)&&po(e,i)&&dA(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||na(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function na(i,e){return i.x===e.x&&i.y===e.y}function sp(i,e,t,n){let s=Ml(Xt(i,e,t)),r=Ml(Xt(i,e,n)),a=Ml(Xt(t,n,i)),o=Ml(Xt(t,n,e));return!!(s!==r&&a!==o||s===0&&yl(i,t,e)||r===0&&yl(i,n,e)||a===0&&yl(t,i,n)||o===0&&yl(t,e,n))}function yl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ml(i){return i>0?1:i<0?-1:0}function fA(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&sp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function po(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function dA(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function rp(i,e){let t=sh(i.i,i.x,i.y),n=sh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function hd(i,e,t,n){let s=sh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pA(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var rh=class{static triangulate(e,t,n=2){return Q0(e,t,n)}},Ci=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];fd(e),dd(n,e);let a=e.length;t.forEach(fd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,dd(n,t[l]);let o=rh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function fd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function dd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Gn=class i extends at{constructor(e=new ln([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o];a(u)}this.setAttribute("position",new Be(s,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals();function a(o){let l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,A=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:mA,y,x=!1,_,w,E,P;p&&(y=p.getSpacedPoints(c),x=!0,m=!1,_=p.computeFrenetFrames(c,!1),w=new L,E=new L,P=new L),m||(g=0,d=0,A=0,v=0);let S=o.extractPoints(u),T=S.shape,D=S.holes;if(!Ci.isClockWise(T)){T=T.reverse();for(let xe=0,he=D.length;xe<he;xe++){let le=D[xe];Ci.isClockWise(le)&&(D[xe]=le.reverse())}}function Z(xe){let le=10000000000000001e-36,ue=xe[0];for(let Re=1;Re<=xe.length;Re++){let we=Re%xe.length,Ie=xe[we],He=Ie.x-ue.x,J=Ie.y-ue.y,R=He*He+J*J,b=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(ue.x),Math.abs(ue.y)),z=le*b*b;if(R<=z){xe.splice(we,1),Re--;continue}ue=Ie}}Z(T),D.forEach(Z);let q=D.length,Y=T;for(let xe=0;xe<q;xe++){let he=D[xe];T=T.concat(he)}function H(xe,he,le){return he||console.error("THREE.ExtrudeGeometry: vec does not exist"),xe.clone().addScaledVector(he,le)}let I=T.length;function U(xe,he,le){let ue,Re,we,Ie=xe.x-he.x,He=xe.y-he.y,J=le.x-xe.x,R=le.y-xe.y,b=Ie*Ie+He*He,z=Ie*R-He*J;if(Math.abs(z)>Number.EPSILON){let W=Math.sqrt(b),G=Math.sqrt(J*J+R*R),j=he.x-He/W,ve=he.y+Ie/W,se=le.x-R/G,be=le.y+J/G,ye=((se-j)*R-(be-ve)*J)/(Ie*R-He*J);ue=j+Ie*ye-xe.x,Re=ve+He*ye-xe.y;let ne=ue*ue+Re*Re;if(ne<=2)return new me(ue,Re);we=Math.sqrt(ne/2)}else{let W=!1;Ie>Number.EPSILON?J>Number.EPSILON&&(W=!0):Ie<-Number.EPSILON?J<-Number.EPSILON&&(W=!0):Math.sign(He)===Math.sign(R)&&(W=!0),W?(ue=-He,Re=Ie,we=Math.sqrt(b)):(ue=Ie,Re=He,we=Math.sqrt(b/2))}return new me(ue/we,Re/we)}let k=[];for(let xe=0,he=Y.length,le=he-1,ue=xe+1;xe<he;xe++,le++,ue++)le===he&&(le=0),ue===he&&(ue=0),k[xe]=U(Y[xe],Y[le],Y[ue]);let V=[],N,X=k.concat();for(let xe=0,he=q;xe<he;xe++){let le=D[xe];N=[];for(let ue=0,Re=le.length,we=Re-1,Ie=ue+1;ue<Re;ue++,we++,Ie++)we===Re&&(we=0),Ie===Re&&(Ie=0),N[ue]=U(le[ue],le[we],le[Ie]);V.push(N),X=X.concat(N)}let ee;if(g===0)ee=Ci.triangulateShape(Y,D);else{let xe=[],he=[];for(let le=0;le<g;le++){let ue=le/g,Re=d*Math.cos(ue*Math.PI/2),we=A*Math.sin(ue*Math.PI/2)+v;for(let Ie=0,He=Y.length;Ie<He;Ie++){let J=H(Y[Ie],k[Ie],we);ge(J.x,J.y,-Re),ue===0&&xe.push(J)}for(let Ie=0,He=q;Ie<He;Ie++){let J=D[Ie];N=V[Ie];let R=[];for(let b=0,z=J.length;b<z;b++){let W=H(J[b],N[b],we);ge(W.x,W.y,-Re),ue===0&&R.push(W)}ue===0&&he.push(R)}}ee=Ci.triangulateShape(xe,he)}let pe=ee.length,Ae=A+v;for(let xe=0;xe<I;xe++){let he=m?H(T[xe],X[xe],Ae):T[xe];x?(E.copy(_.normals[0]).multiplyScalar(he.x),w.copy(_.binormals[0]).multiplyScalar(he.y),P.copy(y[0]).add(E).add(w),ge(P.x,P.y,P.z)):ge(he.x,he.y,0)}for(let xe=1;xe<=c;xe++)for(let he=0;he<I;he++){let le=m?H(T[he],X[he],Ae):T[he];x?(E.copy(_.normals[xe]).multiplyScalar(le.x),w.copy(_.binormals[xe]).multiplyScalar(le.y),P.copy(y[xe]).add(E).add(w),ge(P.x,P.y,P.z)):ge(le.x,le.y,f/c*xe)}for(let xe=g-1;xe>=0;xe--){let he=xe/g,le=d*Math.cos(he*Math.PI/2),ue=A*Math.sin(he*Math.PI/2)+v;for(let Re=0,we=Y.length;Re<we;Re++){let Ie=H(Y[Re],k[Re],ue);ge(Ie.x,Ie.y,f+le)}for(let Re=0,we=D.length;Re<we;Re++){let Ie=D[Re];N=V[Re];for(let He=0,J=Ie.length;He<J;He++){let R=H(Ie[He],N[He],ue);x?ge(R.x,R.y+y[c-1].y,y[c-1].x+le):ge(R.x,R.y,f+le)}}}K(),te();function K(){let xe=s.length/3;if(m){let he=0,le=I*he;for(let ue=0;ue<pe;ue++){let Re=ee[ue];de(Re[2]+le,Re[1]+le,Re[0]+le)}he=c+g*2,le=I*he;for(let ue=0;ue<pe;ue++){let Re=ee[ue];de(Re[0]+le,Re[1]+le,Re[2]+le)}}else{for(let he=0;he<pe;he++){let le=ee[he];de(le[2],le[1],le[0])}for(let he=0;he<pe;he++){let le=ee[he];de(le[0]+I*c,le[1]+I*c,le[2]+I*c)}}n.addGroup(xe,s.length/3-xe,0)}function te(){let xe=s.length/3,he=0;ae(Y,he),he+=Y.length;for(let le=0,ue=D.length;le<ue;le++){let Re=D[le];ae(Re,he),he+=Re.length}n.addGroup(xe,s.length/3-xe,1)}function ae(xe,he){let le=xe.length;for(;--le>=0;){let ue=le,Re=le-1;Re<0&&(Re=xe.length-1);for(let we=0,Ie=c+g*2;we<Ie;we++){let He=I*we,J=I*(we+1),R=he+ue+He,b=he+Re+He,z=he+Re+J,W=he+ue+J;Te(R,b,z,W)}}}function ge(xe,he,le){l.push(xe),l.push(he),l.push(le)}function de(xe,he,le){Ve(xe),Ve(he),Ve(le);let ue=s.length/3,Re=M.generateTopUV(n,s,ue-3,ue-2,ue-1);F(Re[0]),F(Re[1]),F(Re[2])}function Te(xe,he,le,ue){Ve(xe),Ve(he),Ve(ue),Ve(he),Ve(le),Ve(ue);let Re=s.length/3,we=M.generateSideWallUV(n,s,Re-6,Re-3,Re-2,Re-1);F(we[0]),F(we[1]),F(we[3]),F(we[1]),F(we[2]),F(we[3])}function Ve(xe){s.push(l[xe*3+0]),s.push(l[xe*3+1]),s.push(l[xe*3+2])}function F(xe){r.push(xe.x),r.push(xe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return AA(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ol[s.type]().fromJSON(s)),new i(n,e.options)}},mA={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],u=e[s*3],c=e[s*3+1];return[new me(r,a),new me(o,l),new me(u,c)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],u=e[n*3],c=e[n*3+1],f=e[n*3+2],m=e[s*3],d=e[s*3+1],A=e[s*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-c)<Math.abs(a-u)?[new me(a,1-l),new me(u,1-f),new me(m,1-A),new me(v,1-p)]:[new me(o,1-l),new me(c,1-f),new me(d,1-A),new me(g,1-p)]}};function AA(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ir=class i extends at{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],u=[],c=1/t,f=new L,m=new me,d=new L,A=new L,v=new L,g=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-g,d.z=p*0,A.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(A)}for(let M=0;M<=t;M++){let y=n+M*c*s,x=Math.sin(y),_=Math.cos(y);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*x,f.y=e[w].y,f.z=e[w].x*_,a.push(f.x,f.y,f.z),m.x=M/t,m.y=w/(e.length-1),o.push(m.x,m.y);let E=l[3*w+0]*x,P=l[3*w+1],S=l[3*w+0]*_;u.push(E,P,S)}}for(let M=0;M<t;M++)for(let y=0;y<e.length-1;y++){let x=y+M*e.length,_=x,w=x+e.length,E=x+e.length+1,P=x+1;r.push(_,w,P),r.push(E,P,w)}this.setIndex(r),this.setAttribute("position",new Be(a,3)),this.setAttribute("uv",new Be(o,2)),this.setAttribute("normal",new Be(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var xn=class i extends at{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,c=l+1,f=e/o,m=t/l,d=[],A=[],v=[],g=[];for(let p=0;p<c;p++){let M=p*m-a;for(let y=0;y<u;y++){let x=y*f-r;A.push(x,-M,0),v.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let y=M+u*p,x=M+u*(p+1),_=M+1+u*(p+1),w=M+1+u*p;d.push(y,x,w),d.push(x,_,w)}this.setIndex(d),this.setAttribute("position",new Be(A,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ao=class i extends at{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],u=[],c=[],f=e,m=(t-e)/s,d=new L,A=new me;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let p=r+g/n*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),u.push(0,0,1),A.x=(d.x/t+1)/2,A.y=(d.y/t+1)/2,c.push(A.x,A.y)}f+=m}for(let v=0;v<s;v++){let g=v*(n+1);for(let p=0;p<n;p++){let M=p+g,y=M,x=M+n+1,_=M+n+2,w=M+1;o.push(y,x,w),o.push(x,_,w)}}this.setIndex(o),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ts=class i extends at{constructor(e=new ln([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(r,3)),this.setAttribute("uv",new Be(a,2));function u(c){let f=s.length/3,m=c.extractPoints(t),d=m.shape,A=m.holes;Ci.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=A.length;g<p;g++){let M=A[g];Ci.isClockWise(M)===!0&&(A[g]=M.reverse())}let v=Ci.triangulateShape(d,A);for(let g=0,p=A.length;g<p;g++){let M=A[g];d=d.concat(M)}for(let g=0,p=d.length;g<p;g++){let M=d[g];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let g=0,p=v.length;g<p;g++){let M=v[g],y=M[0]+f,x=M[1]+f,_=M[2]+f;n.push(y,x,_),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return gA(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function gA(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Qi=class i extends at{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,c=[],f=new L,m=new L,d=[],A=[],v=[],g=[];for(let p=0;p<=n;p++){let M=[],y=p/n,x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let _=0;_<=t;_++){let w=_/t;f.x=-e*Math.cos(s+w*r)*Math.sin(a+y*o),f.y=e*Math.cos(a+y*o),f.z=e*Math.sin(s+w*r)*Math.sin(a+y*o),A.push(f.x,f.y,f.z),m.copy(f).normalize(),v.push(m.x,m.y,m.z),g.push(w+x,1-y),M.push(u++)}c.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let y=c[p][M+1],x=c[p][M],_=c[p+1][M],w=c[p+1][M+1];(p!==0||a>0)&&d.push(y,x,w),(p!==n-1||l<Math.PI)&&d.push(x,_,w)}this.setIndex(d),this.setAttribute("position",new Be(A,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ui=class i extends at{constructor(e=new Ki(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,u=new me,c=new L,f=[],m=[],d=[],A=[];v(),this.setIndex(A),this.setAttribute("position",new Be(f,3)),this.setAttribute("normal",new Be(m,3)),this.setAttribute("uv",new Be(d,2));function v(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),M(),p()}function g(y){c=e.getPointAt(y/t,c);let x=a.normals[y],_=a.binormals[y];for(let w=0;w<=s;w++){let E=w/s*Math.PI*2,P=Math.sin(E),S=-Math.cos(E);l.x=S*x.x+P*_.x,l.y=S*x.y+P*_.y,l.z=S*x.z+P*_.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=c.x+n*l.x,o.y=c.y+n*l.y,o.z=c.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){let _=(s+1)*(y-1)+(x-1),w=(s+1)*y+(x-1),E=(s+1)*y+x,P=(s+1)*(y-1)+x;A.push(_,w,P),A.push(w,E,P)}}function M(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)u.x=y/t,u.y=x/s,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ol[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var go=class extends ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ia=class extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_h,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends ia{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Bl=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hl=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vA(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var sr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vl=class extends sr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$u,endingEnd:$u}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case eh:r=e,o=2*t-n;break;case th:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case eh:a=e,l=2*n-t;break;case th:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,c=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,d=this._weightNext,A=(n-t)/(s-t),v=A*A,g=v*A,p=-m*g+2*m*v-m*A,M=(1+m)*g+(-1.5-2*m)*v+(-.5+m)*A+1,y=(-1-d)*g+(1.5+d)*v+.5*A,x=d*g-d*v;for(let _=0;_!==o;++_)r[_]=p*a[c+_]+M*a[u+_]+y*a[l+_]+x*a[f+_];return r}},Gl=class extends sr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=(n-t)/(s-t),f=1-c;for(let m=0;m!==o;++m)r[m]=a[u+m]*f+a[l+m]*c;return r}},Wl=class extends sr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bl(t,this.TimeBufferType),this.values=bl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bl(e.times,Array),values:bl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ka:t=this.InterpolantFactoryMethodDiscrete;break;case Pl:t=this.InterpolantFactoryMethodLinear;break;case _l:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ka;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return _l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&vA(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_l,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],c=e[o+1];if(u!==c&&(o!==1||u!==e[0]))if(s)l=!0;else{let f=o*n,m=f-n,d=f+n;for(let A=0;A!==n;++A){let v=t[f+A];if(v!==t[m+A]||v!==t[d+A]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,m=a*n;for(let d=0;d!==n;++d)t[m+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Pl;var ws=class extends Wn{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Ka;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Xl.prototype.ValueTypeName="color";var ql=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};ql.prototype.ValueTypeName="number";var Zl=class extends sr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),u=e*o;for(let c=u+o;u!==c;u+=4)ti.slerpFlat(r,0,a,u-o,a,u,l);return r}},vo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Wn{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Ka;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};jl.prototype.ValueTypeName="vector";var Sl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Yl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return u.push(c,f),this},this.removeHandler=function(c){let f=u.indexOf(c);return f!==-1&&u.splice(f,2),this},this.getHandler=function(c){for(let f=0,m=u.length;f<m;f+=2){let d=u[f],A=u[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return A}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ap=new Yl,sa=class{constructor(e){this.manager=e!==void 0?e:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=new WeakMap,Jl=class extends sa{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Sl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Gr.get(a);f===void 0&&(f=[],Gr.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Zr("img");function l(){c(),t&&t(this);let f=Gr.get(this)||[];for(let m=0;m<f.length;m++){let d=f[m];d.onLoad&&d.onLoad(this)}Gr.delete(this),r.manager.itemEnd(e)}function u(f){c(),s&&s(f),Sl.remove(`image:${e}`);let m=Gr.get(this)||[];for(let d=0;d<m.length;d++){let A=m[d];A.onError&&A.onError(f)}Gr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sl.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var xo=class extends sa{constructor(e){super(e)}load(e,t,n,s){let r=new vn,a=new Jl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},yo=class extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Ku=new xt,pd=new L,md=new L,Kl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(pd),md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(md),t.updateMatrixWorld(),Ku.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ku,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ku)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ad=new xt,Xa=new L,Qu=new L,ah=class extends Kl{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Xa),Qu.copy(n.position),Qu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Qu),n.updateMatrixWorld(),s.makeTranslation(-Xa.x,-Xa.y,-Xa.z),Ad.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ad,n.coordinateSystem,n.reversedDepth)}},Mo=class extends yo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$i=class extends $s{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends Kl{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bo=class extends yo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Rs=class extends at{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ql=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},_o=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Ih="\\[\\]\\.:\\/",xA=new RegExp("["+Ih+"]","g"),Lh="[^"+Ih+"]",yA="[^"+Ih.replace("\\.","")+"]",MA=/((?:WC+[\/:])*)/.source.replace("WC",Lh),bA=/(WCOD+)?/.source.replace("WCOD",yA),_A=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),SA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),TA=new RegExp("^"+MA+bA+_A+SA+"$"),wA=["material","materials","bones","map"],lh=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xA,"")}static parseTrackName(e){let t=TA.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wA.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=lh;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pM=new Float32Array(1);var gd=new xt,So=class{constructor(e,t,n=0,s=1/0){this.ray=new to(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gd),this}intersectObject(e,t=!0,n=[]){return ch(e,this,n,t),n.sort(vd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ch(e[s],this,n,t);return n.sort(vd),n}};function vd(i,e){return i.distance-e.distance}function ch(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ch(r[a],e,t,!0)}}var Ps=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ct(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};function Dh(i,e,t,n){let s=EA(n);switch(t){case yh:return i*e;case xc:return i*e/s.components*s.byteLength;case yc:return i*e/s.components*s.byteLength;case bh:return i*e*2/s.components*s.byteLength;case Mc:return i*e*2/s.components*s.byteLength;case Mh:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case bc:return i*e*4/s.components*s.byteLength;case wo:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sc:case wc:return Math.max(i,16)*Math.max(e,8)/4;case _c:case Tc:return Math.max(i,8)*Math.max(e,8)/2;case Ec:case Rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zc:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yc:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function EA(i){switch(i){case vi:case Ah:return{byteLength:1,components:1};case aa:case gh:case fn:return{byteLength:2,components:1};case gc:case vc:return{byteLength:2,components:4};case Ls:case Ac:case xi:return{byteLength:4,components:1};case vh:case xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function LA(i){let e=new WeakMap;function t(o,l){let u=o.array,c=o.usage,f=u.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,u,c),o.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,u){let c=l.array,f=l.updateRanges;if(i.bindBuffer(u,o),f.length===0)i.bufferSubData(u,0,c);else{f.sort((d,A)=>d.start-A.start);let m=0;for(let d=1;d<f.length;d++){let A=f[m],v=f[d];v.start<=A.start+A.count+1?A.count=Math.max(A.count,v.start+v.count-A.start):(++m,f[m]=v)}f.length=m+1;for(let d=0,A=f.length;d<A;d++){let v=f[d];i.bufferSubData(u,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:s,remove:r,update:a}}var DA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,UA=`#ifdef USE_ALPHAHASH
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
#endif`,NA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,FA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,OA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kA=`#ifdef USE_AOMAP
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
#endif`,BA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,HA=`#ifdef USE_BATCHING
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
#endif`,VA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,GA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,WA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,XA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qA=`#ifdef USE_IRIDESCENCE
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
#endif`,ZA=`#ifdef USE_BUMPMAP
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
#endif`,jA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,YA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,KA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,QA=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$A=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,Mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sg=`uniform bool receiveShadow;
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
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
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
#endif`,Ig=`struct PhysicalMaterial {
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
}`,Lg=`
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tv=`#ifdef USE_NORMALMAP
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
#endif`,nv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,av=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ov=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Av=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gv=`float getShadowMask() {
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
}`,vv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,yv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mv=`#ifdef USE_SKINNING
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
#endif`,bv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Ev=`#ifdef USE_TRANSMISSION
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dv=`uniform sampler2D t2D;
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
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`#include <common>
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
}`,kv=`#if DEPTH_PACKING == 3200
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
}`,Bv=`#define DISTANCE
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
}`,Hv=`#define DISTANCE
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`uniform float scale;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,qv=`#include <common>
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
}`,Zv=`uniform vec3 diffuse;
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
}`,jv=`#define LAMBERT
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
}`,Yv=`#define LAMBERT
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
}`,Jv=`#define MATCAP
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
}`,Kv=`#define MATCAP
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
}`,Qv=`#define NORMAL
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
}`,$v=`#define NORMAL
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
}`,e1=`#define PHONG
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
}`,t1=`#define PHONG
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
}`,n1=`#define STANDARD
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
}`,i1=`#define STANDARD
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
}`,s1=`#define TOON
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
}`,r1=`#define TOON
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
}`,a1=`uniform float size;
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
}`,o1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 color;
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
}`,u1=`uniform float rotation;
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
}`,h1=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:DA,alphahash_pars_fragment:UA,alphamap_fragment:NA,alphamap_pars_fragment:FA,alphatest_fragment:zA,alphatest_pars_fragment:OA,aomap_fragment:kA,aomap_pars_fragment:BA,batching_pars_vertex:HA,batching_vertex:VA,begin_vertex:GA,beginnormal_vertex:WA,bsdfs:XA,iridescence_fragment:qA,bumpmap_pars_fragment:ZA,clipping_planes_fragment:jA,clipping_planes_pars_fragment:YA,clipping_planes_pars_vertex:JA,clipping_planes_vertex:KA,color_fragment:QA,color_pars_fragment:$A,color_pars_vertex:eg,color_vertex:tg,common:ng,cube_uv_reflection_fragment:ig,defaultnormal_vertex:sg,displacementmap_pars_vertex:rg,displacementmap_vertex:ag,emissivemap_fragment:og,emissivemap_pars_fragment:lg,colorspace_fragment:cg,colorspace_pars_fragment:ug,envmap_fragment:hg,envmap_common_pars_fragment:fg,envmap_pars_fragment:dg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Tg,envmap_vertex:mg,fog_vertex:Ag,fog_pars_vertex:gg,fog_fragment:vg,fog_pars_fragment:xg,gradientmap_pars_fragment:yg,lightmap_pars_fragment:Mg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:_g,lights_pars_begin:Sg,lights_toon_fragment:wg,lights_toon_pars_fragment:Eg,lights_phong_fragment:Rg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Cg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Lg,lights_fragment_maps:Dg,lights_fragment_end:Ug,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:zg,logdepthbuf_vertex:Og,map_fragment:kg,map_pars_fragment:Bg,map_particle_fragment:Hg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:Zg,morphtarget_pars_vertex:jg,morphtarget_vertex:Yg,normal_fragment_begin:Jg,normal_fragment_maps:Kg,normal_pars_fragment:Qg,normal_pars_vertex:$g,normal_vertex:ev,normalmap_pars_fragment:tv,clearcoat_normal_fragment_begin:nv,clearcoat_normal_fragment_maps:iv,clearcoat_pars_fragment:sv,iridescence_pars_fragment:rv,opaque_fragment:av,packing:ov,premultiplied_alpha_fragment:lv,project_vertex:cv,dithering_fragment:uv,dithering_pars_fragment:hv,roughnessmap_fragment:fv,roughnessmap_pars_fragment:dv,shadowmap_pars_fragment:pv,shadowmap_pars_vertex:mv,shadowmap_vertex:Av,shadowmask_pars_fragment:gv,skinbase_vertex:vv,skinning_pars_vertex:xv,skinning_vertex:yv,skinnormal_vertex:Mv,specularmap_fragment:bv,specularmap_pars_fragment:_v,tonemapping_fragment:Sv,tonemapping_pars_fragment:Tv,transmission_fragment:wv,transmission_pars_fragment:Ev,uv_pars_fragment:Rv,uv_pars_vertex:Pv,uv_vertex:Cv,worldpos_vertex:Iv,background_vert:Lv,background_frag:Dv,backgroundCube_vert:Uv,backgroundCube_frag:Nv,cube_vert:Fv,cube_frag:zv,depth_vert:Ov,depth_frag:kv,distanceRGBA_vert:Bv,distanceRGBA_frag:Hv,equirect_vert:Vv,equirect_frag:Gv,linedashed_vert:Wv,linedashed_frag:Xv,meshbasic_vert:qv,meshbasic_frag:Zv,meshlambert_vert:jv,meshlambert_frag:Yv,meshmatcap_vert:Jv,meshmatcap_frag:Kv,meshnormal_vert:Qv,meshnormal_frag:$v,meshphong_vert:e1,meshphong_frag:t1,meshphysical_vert:n1,meshphysical_frag:i1,meshtoon_vert:s1,meshtoon_frag:r1,points_vert:a1,points_frag:o1,shadow_vert:l1,shadow_frag:c1,sprite_vert:u1,sprite_frag:h1},De={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Fi={basic:{uniforms:Mn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Mn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Oe(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Mn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Mn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Mn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Oe(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Mn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Mn([De.points,De.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Mn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Mn([De.common,De.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Mn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Mn([De.sprite,De.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:Mn([De.common,De.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:Mn([De.lights,De.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Fi.physical={uniforms:Mn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Kc={r:0,b:0,g:0},lr=new fi,f1=new xt;function d1(i,e,t,n,s,r,a){let o=new Oe(0),l=r===!0?0:1,u,c,f=null,m=0,d=null;function A(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,_=A(y);_===null?p(o,l):_&&_.isColor&&(p(_,1),x=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,x){let _=A(x);_&&(_.isCubeTexture||_.mapping===Cs)?(c===void 0&&(c=new tt(new Vn(1,1,1),new ft({name:"BackgroundCubeMaterial",uniforms:or(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),lr.copy(x.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(f1.makeRotationFromEuler(lr)),c.material.toneMapped=Mt.getTransfer(_.colorSpace)!==Et,(f!==_||m!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,m=_.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(u===void 0&&(u=new tt(new xn(2,2),new ft({name:"BackgroundMaterial",uniforms:or(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=_,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=Mt.getTransfer(_.colorSpace)!==Et,_.matrixAutoUpdate===!0&&_.updateMatrix(),u.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||m!==_.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=_,m=_.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function p(y,x){y.getRGB(Kc,Ph(i)),n.buffers.color.setClear(Kc.r,Kc.g,Kc.b,x,a)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:g,dispose:M}}function p1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(T,D,B,Z,q){let Y=!1,H=f(Z,B,D);r!==H&&(r=H,u(r.object)),Y=d(T,Z,B,q),Y&&A(T,Z,B,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,x(T,D,B,Z),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function u(T){return i.bindVertexArray(T)}function c(T){return i.deleteVertexArray(T)}function f(T,D,B){let Z=B.wireframe===!0,q=n[T.id];q===void 0&&(q={},n[T.id]=q);let Y=q[D.id];Y===void 0&&(Y={},q[D.id]=Y);let H=Y[Z];return H===void 0&&(H=m(l()),Y[Z]=H),H}function m(T){let D=[],B=[],Z=[];for(let q=0;q<t;q++)D[q]=0,B[q]=0,Z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:Z,object:T,attributes:{},index:null}}function d(T,D,B,Z){let q=r.attributes,Y=D.attributes,H=0,I=B.getAttributes();for(let U in I)if(I[U].location>=0){let V=q[U],N=Y[U];if(N===void 0&&(U==="instanceMatrix"&&T.instanceMatrix&&(N=T.instanceMatrix),U==="instanceColor"&&T.instanceColor&&(N=T.instanceColor)),V===void 0||V.attribute!==N||N&&V.data!==N.data)return!0;H++}return r.attributesNum!==H||r.index!==Z}function A(T,D,B,Z){let q={},Y=D.attributes,H=0,I=B.getAttributes();for(let U in I)if(I[U].location>=0){let V=Y[U];V===void 0&&(U==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),U==="instanceColor"&&T.instanceColor&&(V=T.instanceColor));let N={};N.attribute=V,V&&V.data&&(N.data=V.data),q[U]=N,H++}r.attributes=q,r.attributesNum=H,r.index=Z}function v(){let T=r.newAttributes;for(let D=0,B=T.length;D<B;D++)T[D]=0}function g(T){p(T,0)}function p(T,D){let B=r.newAttributes,Z=r.enabledAttributes,q=r.attributeDivisors;B[T]=1,Z[T]===0&&(i.enableVertexAttribArray(T),Z[T]=1),q[T]!==D&&(i.vertexAttribDivisor(T,D),q[T]=D)}function M(){let T=r.newAttributes,D=r.enabledAttributes;for(let B=0,Z=D.length;B<Z;B++)D[B]!==T[B]&&(i.disableVertexAttribArray(B),D[B]=0)}function y(T,D,B,Z,q,Y,H){H===!0?i.vertexAttribIPointer(T,D,B,q,Y):i.vertexAttribPointer(T,D,B,Z,q,Y)}function x(T,D,B,Z){v();let q=Z.attributes,Y=B.getAttributes(),H=D.defaultAttributeValues;for(let I in Y){let U=Y[I];if(U.location>=0){let k=q[I];if(k===void 0&&(I==="instanceMatrix"&&T.instanceMatrix&&(k=T.instanceMatrix),I==="instanceColor"&&T.instanceColor&&(k=T.instanceColor)),k!==void 0){let V=k.normalized,N=k.itemSize,X=e.get(k);if(X===void 0)continue;let ee=X.buffer,pe=X.type,Ae=X.bytesPerElement,K=pe===i.INT||pe===i.UNSIGNED_INT||k.gpuType===Ac;if(k.isInterleavedBufferAttribute){let te=k.data,ae=te.stride,ge=k.offset;if(te.isInstancedInterleavedBuffer){for(let de=0;de<U.locationSize;de++)p(U.location+de,te.meshPerAttribute);T.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let de=0;de<U.locationSize;de++)g(U.location+de);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let de=0;de<U.locationSize;de++)y(U.location+de,N/U.locationSize,pe,V,ae*Ae,(ge+N/U.locationSize*de)*Ae,K)}else{if(k.isInstancedBufferAttribute){for(let te=0;te<U.locationSize;te++)p(U.location+te,k.meshPerAttribute);T.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let te=0;te<U.locationSize;te++)g(U.location+te);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let te=0;te<U.locationSize;te++)y(U.location+te,N/U.locationSize,pe,V,N*Ae,N/U.locationSize*te*Ae,K)}}else if(H!==void 0){let V=H[I];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(U.location,V);break;case 3:i.vertexAttrib3fv(U.location,V);break;case 4:i.vertexAttrib4fv(U.location,V);break;default:i.vertexAttrib1fv(U.location,V)}}}}M()}function _(){P();for(let T in n){let D=n[T];for(let B in D){let Z=D[B];for(let q in Z)c(Z[q].object),delete Z[q];delete D[B]}delete n[T]}}function w(T){if(n[T.id]===void 0)return;let D=n[T.id];for(let B in D){let Z=D[B];for(let q in Z)c(Z[q].object),delete Z[q];delete D[B]}delete n[T.id]}function E(T){for(let D in n){let B=n[D];if(B[T.id]===void 0)continue;let Z=B[T.id];for(let q in Z)c(Z[q].object),delete Z[q];delete B[T.id]}}function P(){S(),a=!0,r!==s&&(r=s,u(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function m1(i,e,t){let n;function s(u){n=u}function r(u,c){i.drawArrays(n,u,c),t.update(c,n,1)}function a(u,c,f){f!==0&&(i.drawArraysInstanced(n,u,c,f),t.update(c,n,f))}function o(u,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,c,0,f);let d=0;for(let A=0;A<f;A++)d+=c[A];t.update(d,n,1)}function l(u,c,f,m){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let A=0;A<u.length;A++)a(u[A],c[A],m[A]);else{d.multiDrawArraysInstancedWEBGL(n,u,0,c,0,m,0,f);let A=0;for(let v=0;v<f;v++)A+=c[v]*m[v];t.update(A,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function A1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Fn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let P=E===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==vi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==xi&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",c=l(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let f=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=A>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:d,maxVertexTextures:A,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:_,maxSamples:w}}function g1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new $n,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let d=f.length!==0||m||n!==0||s;return s=m,n=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){t=c(f,m,0)},this.setState=function(f,m,d){let A=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||A===null||A.length===0||r&&!g)r?c(null):u();else{let M=r?0:n,y=M*4,x=p.clippingState||null;l.value=x,x=c(A,m,y,d);for(let _=0;_!==y;++_)x[_]=t[_];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(f,m,d,A){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,A!==!0||g===null){let p=d+v*4,M=m.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=d;y!==v;++y,x+=4)a.copy(f[y]).applyMatrix4(M,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function v1(i){let e=new WeakMap;function t(a,o){return o===dc?a.mapping=rr:o===pc&&(a.mapping=ar),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===dc||o===pc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let u=new Nl(l.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ha=4,op=[.125,.215,.35,.446,.526,.582],hr=20,Uh=new $i,lp=new Oe,Nh=null,Fh=0,zh=0,Oh=!1,ur=(1+Math.sqrt(5))/2,ua=1/ur,cp=[new L(-ur,ua,0),new L(ur,ua,0),new L(-ua,0,ur),new L(ua,0,ur),new L(0,ur,-ua),new L(0,ur,ua),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],x1=new L,da=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=x1}=r;Nh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nh,Fh,zh),this._renderer.xr.enabled=Oh,e.scissorTest=!1,Qc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:fn,format:Fn,colorSpace:ji,depthBuffer:!1},s=up(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=up(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y1(r)),this._blurMaterial=M1(r,e,t)}return s}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Uh)}_sceneToCubeUV(e,t,n,s,r){let l=new Kt(90,1,t,n),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,d=f.toneMapping;f.getClearColor(lp),f.toneMapping=gi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let v=new sn({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new tt(new Vn,v),p=!1,M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,p=!0):(v.color.copy(lp),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(l.up.set(0,u[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+c[y],r.y,r.z)):x===1?(l.up.set(0,0,u[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+c[y],r.z)):(l.up.set(0,u[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+c[y]));let _=this._cubeSize;Qc(s,x*_,y>2?_:0,_,_),f.setRenderTarget(s),p&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=m,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===rr||e.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Qc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Uh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=cp[(s-r-1)%cp.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new tt(this._lodPlanes[s],u),m=u.uniforms,d=this._sizeLods[n]-1,A=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hr-1),v=r/A,g=isFinite(r)?1+Math.floor(c*v):hr;g>hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hr}`);let p=[],M=0;for(let E=0;E<hr;++E){let P=E/v,S=Math.exp(-P*P/2);p.push(S),E===0?M+=S:E<g&&(M+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;m.envMap.value=e.texture,m.samples.value=g,m.weights.value=p,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);let{_lodMax:y}=this;m.dTheta.value=A,m.mipInt.value=y-n;let x=this._sizeLods[s],_=3*x*(s>y-ha?s-y+ha:0),w=4*(this._cubeSize-x);Qc(t,_,w,3*x,2*x),l.setRenderTarget(t),l.render(f,Uh)}};function y1(i){let e=[],t=[],n=[],s=i,r=i-ha+1+op.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ha?l=op[a-i+ha-1]:a===0&&(l=0),n.push(l);let u=1/(o-2),c=-u,f=1+u,m=[c,c,f,c,f,f,c,c,f,f,c,f],d=6,A=6,v=3,g=2,p=1,M=new Float32Array(v*A*d),y=new Float32Array(g*A*d),x=new Float32Array(p*A*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,P=w>2?0:-1,S=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];M.set(S,v*A*w),y.set(m,g*A*w);let T=[w,w,w,w,w,w];x.set(T,p*A*w)}let _=new at;_.setAttribute("position",new Rt(M,v)),_.setAttribute("uv",new Rt(y,g)),_.setAttribute("faceIndex",new Rt(x,p)),e.push(_),s>ha&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function up(i,e,t){let n=new qt(i,e,t);return n.texture.mapping=Cs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function M1(i,e,t){let n=new Float32Array(hr),s=new L(0,1,0);return new ft({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jh(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function hp(){return new ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jh(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function fp(){return new ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function jh(){return`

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
	`}function b1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===dc||l===pc,c=l===rr||l===ar;if(u||c){let f=e.get(o),m=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return t===null&&(t=new da(i)),f=u?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return u&&d&&d.height>0||c&&d&&s(d)?(t===null&&(t=new da(i)),f=u?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,u=6;for(let c=0;c<u;c++)o[c]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&jr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function S1(i,e,t,n){let s={},r=new WeakMap;function a(f){let m=f.target;m.index!==null&&e.remove(m.index);for(let A in m.attributes)e.remove(m.attributes[A]);m.removeEventListener("dispose",a),delete s[m.id];let d=r.get(m);d&&(e.remove(d),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(f,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,t.memory.geometries++),m}function l(f){let m=f.attributes;for(let d in m)e.update(m[d],i.ARRAY_BUFFER)}function u(f){let m=[],d=f.index,A=f.attributes.position,v=0;if(d!==null){let M=d.array;v=d.version;for(let y=0,x=M.length;y<x;y+=3){let _=M[y+0],w=M[y+1],E=M[y+2];m.push(_,w,w,E,E,_)}}else if(A!==void 0){let M=A.array;v=A.version;for(let y=0,x=M.length/3-1;y<x;y+=3){let _=y+0,w=y+1,E=y+2;m.push(_,w,w,E,E,_)}}else return;let g=new(Rh(m)?io:no)(m,1);g.version=v;let p=r.get(f);p&&e.remove(p),r.set(f,g)}function c(f){let m=r.get(f);if(m){let d=f.index;d!==null&&m.version<d.version&&u(f)}else u(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:c}}function T1(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,d){i.drawElements(n,d,r,m*a),t.update(d,n,1)}function u(m,d,A){A!==0&&(i.drawElementsInstanced(n,d,r,m*a,A),t.update(d,n,A))}function c(m,d,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,A);let g=0;for(let p=0;p<A;p++)g+=d[p];t.update(g,n,1)}function f(m,d,A,v){if(A===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<m.length;p++)u(m[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,m,0,v,0,A);let p=0;for(let M=0;M<A;M++)p+=d[M]*v[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function w1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function E1(i,e,t){let n=new WeakMap,s=new wt;function r(a,o,l){let u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0,m=n.get(o);if(m===void 0||m.count!==f){let S=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",S)};m!==void 0&&m.texture.dispose();let d=o.morphAttributes.position!==void 0,A=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;d===!0&&(y=1),A===!0&&(y=2),v===!0&&(y=3);let x=o.attributes.position.count*y,_=1;x>e.maxTextureSize&&(_=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*_*4*f),E=new eo(w,x,_,f);E.type=xi,E.needsUpdate=!0;let P=y*4;for(let T=0;T<f;T++){let D=g[T],B=p[T],Z=M[T],q=x*_*4*T;for(let Y=0;Y<D.count;Y++){let H=Y*P;d===!0&&(s.fromBufferAttribute(D,Y),w[q+H+0]=s.x,w[q+H+1]=s.y,w[q+H+2]=s.z,w[q+H+3]=0),A===!0&&(s.fromBufferAttribute(B,Y),w[q+H+4]=s.x,w[q+H+5]=s.y,w[q+H+6]=s.z,w[q+H+7]=0),v===!0&&(s.fromBufferAttribute(Z,Y),w[q+H+8]=s.x,w[q+H+9]=s.y,w[q+H+10]=s.z,w[q+H+11]=Z.itemSize===4?s.w:1)}}m={count:f,texture:E,size:new me(x,_)},n.set(o,m),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<u.length;v++)d+=u[v];let A=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",A),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function R1(i,e,t,n){let s=new WeakMap;function r(l){let u=n.render.frame,c=l.geometry,f=e.get(l,c);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return f}function a(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var Ip=new vn,dp=new oo(1,1),Lp=new eo,Dp=new Dl,Up=new so,pp=[],mp=[],Ap=new Float32Array(16),gp=new Float32Array(9),vp=new Float32Array(4);function pa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pp[s];if(r===void 0&&(r=new Float32Array(s),pp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tu(i,e){let t=mp[e];t===void 0&&(t=new Int32Array(e),mp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function P1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function D1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;vp.set(n),i.uniformMatrix2fv(this.addr,!1,vp),an(t,n)}}function U1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;gp.set(n),i.uniformMatrix3fv(this.addr,!1,gp),an(t,n)}}function N1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Ap.set(n),i.uniformMatrix4fv(this.addr,!1,Ap),an(t,n)}}function F1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function B1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function W1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(dp.compareFunction=Sh,r=dp):r=Ip,t.setTexture2D(e||r,s)}function X1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dp,s)}function q1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Up,s)}function Z1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lp,s)}function j1(i){switch(i){case 5126:return P1;case 35664:return C1;case 35665:return I1;case 35666:return L1;case 35674:return D1;case 35675:return U1;case 35676:return N1;case 5124:case 35670:return F1;case 35667:case 35671:return z1;case 35668:case 35672:return O1;case 35669:case 35673:return k1;case 5125:return B1;case 36294:return H1;case 36295:return V1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Z1}}function Y1(i,e){i.uniform1fv(this.addr,e)}function J1(i,e){let t=pa(e,this.size,2);i.uniform2fv(this.addr,t)}function K1(i,e){let t=pa(e,this.size,3);i.uniform3fv(this.addr,t)}function Q1(i,e){let t=pa(e,this.size,4);i.uniform4fv(this.addr,t)}function $1(i,e){let t=pa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ex(i,e){let t=pa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tx(i,e){let t=pa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nx(i,e){i.uniform1iv(this.addr,e)}function ix(i,e){i.uniform2iv(this.addr,e)}function sx(i,e){i.uniform3iv(this.addr,e)}function rx(i,e){i.uniform4iv(this.addr,e)}function ax(i,e){i.uniform1uiv(this.addr,e)}function ox(i,e){i.uniform2uiv(this.addr,e)}function lx(i,e){i.uniform3uiv(this.addr,e)}function cx(i,e){i.uniform4uiv(this.addr,e)}function ux(i,e,t){let n=this.cache,s=e.length,r=tu(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ip,r[a])}function hx(i,e,t){let n=this.cache,s=e.length,r=tu(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dp,r[a])}function fx(i,e,t){let n=this.cache,s=e.length,r=tu(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Up,r[a])}function dx(i,e,t){let n=this.cache,s=e.length,r=tu(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lp,r[a])}function px(i){switch(i){case 5126:return Y1;case 35664:return J1;case 35665:return K1;case 35666:return Q1;case 35674:return $1;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}var Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=j1(t.type)}},Hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=px(t.type)}},Vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function xp(i,e){i.seq.push(e),i.map[e.id]=e}function mx(i,e,t){let n=i.name,s=n.length;for(kh.lastIndex=0;;){let r=kh.exec(n),a=kh.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){xp(t,u===void 0?new Bh(o,i,e):new Hh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Vh(o),xp(t,f)),t=f}}}var fa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);mx(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function yp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ax=37297,gx=0;function vx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Mp=new ut;function xx(i){Mt._getMatrix(Mp,Mt.workingColorSpace,i);let e=`mat3( ${Mp.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case Qa:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+vx(i.getShaderSource(e),o)}else return r}function yx(i,e){let t=xx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mx(i,e){let t;switch(e){case oc:t="Linear";break;case lc:t="Reinhard";break;case cc:t="Cineon";break;case ra:t="ACESFilmic";break;case hc:t="AgX";break;case fc:t="Neutral";break;case uc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $c=new L;function bx(){Mt.getLuminanceCoefficients($c);let i=$c.x.toFixed(4),e=$c.y.toFixed(4),t=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function Sx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Co(i){return i!==""}function _p(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(i){return i.replace(wx,Rx)}var Ex=new Map;function Rx(i,e){let t=mt[e];if(t===void 0){let n=Ex.get(e);if(n!==void 0)t=mt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gh(t)}var Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tp(i){return i.replace(Px,Cx)}function Cx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ix(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ni&&(e="SHADOWMAP_TYPE_VSM"),e}function Lx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rr:case ar:e="ENVMAP_TYPE_CUBE";break;case Cs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ar&&(e="ENVMAP_MODE_REFRACTION"),e}function Ux(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ph:e="ENVMAP_BLENDING_MULTIPLY";break;case kd:e="ENVMAP_BLENDING_MIX";break;case Bd:e="ENVMAP_BLENDING_ADD";break}return e}function Nx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Fx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ix(t),u=Lx(t),c=Dx(t),f=Ux(t),m=Nx(t),d=_x(t),A=Sx(r),v=s.createProgram(),g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Co).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Co).join(`
`),p.length>0&&(p+=`
`)):(g=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),p=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?mt.tonemapping_pars_fragment:"",t.toneMapping!==gi?Mx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,yx("linearToOutputTexel",t.outputColorSpace),bx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),a=Gh(a),a=_p(a,t),a=Sp(a,t),o=Gh(o),o=_p(o,t),o=Sp(o,t),a=Tp(a),o=Tp(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ca?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ca?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=M+g+a,x=M+p+o,_=yp(s,s.VERTEX_SHADER,y),w=yp(s,s.FRAGMENT_SHADER,x);s.attachShader(v,_),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(D){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(v)||"",Z=s.getShaderInfoLog(_)||"",q=s.getShaderInfoLog(w)||"",Y=B.trim(),H=Z.trim(),I=q.trim(),U=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,_,w);else{let V=bp(s,_,"vertex"),N=bp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+V+`
`+N)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(H===""||I==="")&&(k=!1);k&&(D.diagnostics={runnable:U,programLog:Y,vertexShader:{log:H,prefix:g},fragmentShader:{log:I,prefix:p}})}s.deleteShader(_),s.deleteShader(w),P=new fa(s,v),S=Tx(s,v)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(v,Ax)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=w,this}var zx=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xh(e),t.set(e,n)),n}},Xh=class{constructor(e){this.id=zx++,this.code=e,this.usedTimes=0}};function Ox(i,e,t,n,s,r,a){let o=new Jr,l=new Wh,u=new Set,c=[],f=s.logarithmicDepthBuffer,m=s.vertexTextures,d=s.precision,A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return u.add(S),S===0?"uv":`uv${S}`}function g(S,T,D,B,Z){let q=B.fog,Y=Z.geometry,H=S.isMeshStandardMaterial?B.environment:null,I=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),U=I&&I.mapping===Cs?I.image.height:null,k=A[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let V=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,N=V!==void 0?V.length:0,X=0;Y.morphAttributes.position!==void 0&&(X=1),Y.morphAttributes.normal!==void 0&&(X=2),Y.morphAttributes.color!==void 0&&(X=3);let ee,pe,Ae,K;if(k){let _t=Fi[k];ee=_t.vertexShader,pe=_t.fragmentShader}else ee=S.vertexShader,pe=S.fragmentShader,l.update(S),Ae=l.getVertexShaderID(S),K=l.getFragmentShaderID(S);let te=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),ge=Z.isInstancedMesh===!0,de=Z.isBatchedMesh===!0,Te=!!S.map,Ve=!!S.matcap,F=!!I,xe=!!S.aoMap,he=!!S.lightMap,le=!!S.bumpMap,ue=!!S.normalMap,Re=!!S.displacementMap,we=!!S.emissiveMap,Ie=!!S.metalnessMap,He=!!S.roughnessMap,J=S.anisotropy>0,R=S.clearcoat>0,b=S.dispersion>0,z=S.iridescence>0,W=S.sheen>0,G=S.transmission>0,j=J&&!!S.anisotropyMap,ve=R&&!!S.clearcoatMap,se=R&&!!S.clearcoatNormalMap,be=R&&!!S.clearcoatRoughnessMap,ye=z&&!!S.iridescenceMap,ne=z&&!!S.iridescenceThicknessMap,Me=W&&!!S.sheenColorMap,ke=W&&!!S.sheenRoughnessMap,Pe=!!S.specularMap,Se=!!S.specularColorMap,Xe=!!S.specularIntensityMap,O=G&&!!S.transmissionMap,fe=G&&!!S.thicknessMap,Ee=!!S.gradientMap,Ue=!!S.alphaMap,oe=S.alphaTest>0,ce=!!S.alphaHash,Ne=!!S.extensions,Qe=gi;S.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let St={shaderID:k,shaderType:S.type,shaderName:S.name,vertexShader:ee,fragmentShader:pe,defines:S.defines,customVertexShaderID:Ae,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:de,batchingColor:de&&Z._colorsTexture!==null,instancing:ge,instancingColor:ge&&Z.instanceColor!==null,instancingMorph:ge&&Z.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ji,alphaToCoverage:!!S.alphaToCoverage,map:Te,matcap:Ve,envMap:F,envMapMode:F&&I.mapping,envMapCubeUVHeight:U,aoMap:xe,lightMap:he,bumpMap:le,normalMap:ue,displacementMap:m&&Re,emissiveMap:we,normalMapObjectSpace:ue&&S.normalMapType===Wd,normalMapTangentSpace:ue&&S.normalMapType===_h,metalnessMap:Ie,roughnessMap:He,anisotropy:J,anisotropyMap:j,clearcoat:R,clearcoatMap:ve,clearcoatNormalMap:se,clearcoatRoughnessMap:be,dispersion:b,iridescence:z,iridescenceMap:ye,iridescenceThicknessMap:ne,sheen:W,sheenColorMap:Me,sheenRoughnessMap:ke,specularMap:Pe,specularColorMap:Se,specularIntensityMap:Xe,transmission:G,transmissionMap:O,thicknessMap:fe,gradientMap:Ee,opaque:S.transparent===!1&&S.blending===Ks&&S.alphaToCoverage===!1,alphaMap:Ue,alphaTest:oe,alphaHash:ce,combine:S.combine,mapUv:Te&&v(S.map.channel),aoMapUv:xe&&v(S.aoMap.channel),lightMapUv:he&&v(S.lightMap.channel),bumpMapUv:le&&v(S.bumpMap.channel),normalMapUv:ue&&v(S.normalMap.channel),displacementMapUv:Re&&v(S.displacementMap.channel),emissiveMapUv:we&&v(S.emissiveMap.channel),metalnessMapUv:Ie&&v(S.metalnessMap.channel),roughnessMapUv:He&&v(S.roughnessMap.channel),anisotropyMapUv:j&&v(S.anisotropyMap.channel),clearcoatMapUv:ve&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ke&&v(S.sheenRoughnessMap.channel),specularMapUv:Pe&&v(S.specularMap.channel),specularColorMapUv:Se&&v(S.specularColorMap.channel),specularIntensityMapUv:Xe&&v(S.specularIntensityMap.channel),transmissionMapUv:O&&v(S.transmissionMap.channel),thicknessMapUv:fe&&v(S.thicknessMap.channel),alphaMapUv:Ue&&v(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ue||J),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!Y.attributes.uv&&(Te||Ue),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ae,skinning:Z.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:X,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Te&&S.map.isVideoTexture===!0&&Mt.getTransfer(S.map.colorSpace)===Et,decodeVideoTextureEmissive:we&&S.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(S.emissiveMap.colorSpace)===Et,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ht,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ne&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&S.extensions.multiDraw===!0||de)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return St.vertexUv1s=u.has(1),St.vertexUv2s=u.has(2),St.vertexUv3s=u.has(3),u.clear(),St}function p(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)T.push(D),T.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(M(T,S),y(T,S),T.push(i.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function M(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function y(S,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){let T=A[S.type],D;if(T){let B=Fi[T];D=yi.clone(B.uniforms)}else D=S.uniforms;return D}function _(S,T){let D;for(let B=0,Z=c.length;B<Z;B++){let q=c[B];if(q.cacheKey===T){D=q,++D.usedTimes;break}}return D===void 0&&(D=new Fx(i,T,S,r),c.push(D)),D}function w(S){if(--S.usedTimes===0){let T=c.indexOf(S);c[T]=c[c.length-1],c.pop(),S.destroy()}}function E(S){l.remove(S)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:_,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:P}}function kx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Bx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ep(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,m,d,A,v,g){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:m,material:d,groupOrder:A,renderOrder:f.renderOrder,z:v,group:g},i[e]=p):(p.id=f.id,p.object=f,p.geometry=m,p.material=d,p.groupOrder=A,p.renderOrder=f.renderOrder,p.z=v,p.group=g),e++,p}function o(f,m,d,A,v,g){let p=a(f,m,d,A,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(f,m,d,A,v,g){let p=a(f,m,d,A,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function u(f,m){t.length>1&&t.sort(f||Bx),n.length>1&&n.sort(m||Ep),s.length>1&&s.sort(m||Ep)}function c(){for(let f=e,m=i.length;f<m;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:u}}function Hx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Rp,i.set(n,[a])):s>=r.length?(a=new Rp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Oe};break;case"SpotLight":t={position:new L,direction:new L,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Gx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wx=0;function Xx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qx(i){let e=new Vx,t=Gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new L);let s=new L,r=new xt,a=new xt;function o(u){let c=0,f=0,m=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,A=0,v=0,g=0,p=0,M=0,y=0,x=0,_=0,w=0,E=0;u.sort(Xx);for(let S=0,T=u.length;S<T;S++){let D=u[S],B=D.color,Z=D.intensity,q=D.distance,Y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=B.r*Z,f+=B.g*Z,m+=B.b*Z;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],Z);E++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let I=D.shadow,U=t.get(D);U.shadowIntensity=I.intensity,U.shadowBias=I.bias,U.shadowNormalBias=I.normalBias,U.shadowRadius=I.radius,U.shadowMapSize=I.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=D.shadow.matrix,M++}n.directional[d]=H,d++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(B).multiplyScalar(Z),H.distance=q,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[v]=H;let I=D.shadow;if(D.map&&(n.spotLightMap[_]=D.map,_++,I.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[v]=I.matrix,D.castShadow){let U=t.get(D);U.shadowIntensity=I.intensity,U.shadowBias=I.bias,U.shadowNormalBias=I.normalBias,U.shadowRadius=I.radius,U.shadowMapSize=I.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=Y,x++}v++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(B).multiplyScalar(Z),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=H,g++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let I=D.shadow,U=t.get(D);U.shadowIntensity=I.intensity,U.shadowBias=I.bias,U.shadowNormalBias=I.normalBias,U.shadowRadius=I.radius,U.shadowMapSize=I.mapSize,U.shadowCameraNear=I.camera.near,U.shadowCameraFar=I.camera.far,n.pointShadow[A]=U,n.pointShadowMap[A]=Y,n.pointShadowMatrix[A]=D.shadow.matrix,y++}n.point[A]=H,A++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(Z),H.groundColor.copy(D.groundColor).multiplyScalar(Z),n.hemi[p]=H,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=f,n.ambient[2]=m;let P=n.hash;(P.directionalLength!==d||P.pointLength!==A||P.spotLength!==v||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==y||P.numSpotShadows!==x||P.numSpotMaps!==_||P.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=A,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+_-w,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,P.directionalLength=d,P.pointLength=A,P.spotLength=v,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=_,P.numLightProbes=E,n.version=Wx++)}function l(u,c){let f=0,m=0,d=0,A=0,v=0,g=c.matrixWorldInverse;for(let p=0,M=u.length;p<M;p++){let y=u[p];if(y.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(y.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let x=n.rectArea[A];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),A++}else if(y.isPointLight){let x=n.point[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),m++}else if(y.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function Pp(i){let e=new qx(i),t=[],n=[];function s(c){u.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}let u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Zx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Pp(i),e.set(s,[o])):r>=a.length?(o=new Pp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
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
}`;function Jx(i,e,t){let n=new Li,s=new me,r=new me,a=new wt,o=new Bl({depthPacking:Gd}),l=new Hl,u={},c=t.maxTextureSize,f={[ei]:cn,[cn]:ei,[ht]:ht},m=new ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:jx,fragmentShader:Yx}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let A=new at;A.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new tt(A,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hh;let p=this.type;this.render=function(w,E,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(mi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let Z=p!==Ni&&this.type===Ni,q=p===Ni&&this.type!==Ni;for(let Y=0,H=w.length;Y<H;Y++){let I=w[Y],U=I.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let k=U.getFrameExtents();if(s.multiply(k),r.copy(U.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/k.x),s.x=r.x*k.x,U.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/k.y),s.y=r.y*k.y,U.mapSize.y=r.y)),U.map===null||Z===!0||q===!0){let N=this.type!==Ni?{minFilter:nn,magFilter:nn}:{};U.map!==null&&U.map.dispose(),U.map=new qt(s.x,s.y,N),U.map.texture.name=I.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let V=U.getViewportCount();for(let N=0;N<V;N++){let X=U.getViewport(N);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),B.viewport(a),U.updateMatrices(I,N),n=U.getFrustum(),x(E,P,U.camera,I,this.type)}U.isPointLightShadow!==!0&&this.type===Ni&&M(U,P),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,T,D)};function M(w,E){let P=e.update(v);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new qt(s.x,s.y)),m.uniforms.shadow_pass.value=w.map.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,P,m,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,P,d,v,null)}function y(w,E,P,S){let T=null,D=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)T=D;else if(T=P.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let B=T.uuid,Z=E.uuid,q=u[B];q===void 0&&(q={},u[B]=q);let Y=q[Z];Y===void 0&&(Y=T.clone(),q[Z]=Y,E.addEventListener("dispose",_)),T=Y}if(T.visible=E.visible,T.wireframe=E.wireframe,S===Ni?T.side=E.shadowSide!==null?E.shadowSide:E.side:T.side=E.shadowSide!==null?E.shadowSide:f[E.side],T.alphaMap=E.alphaMap,T.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,T.map=E.map,T.clipShadows=E.clipShadows,T.clippingPlanes=E.clippingPlanes,T.clipIntersection=E.clipIntersection,T.displacementMap=E.displacementMap,T.displacementScale=E.displacementScale,T.displacementBias=E.displacementBias,T.wireframeLinewidth=E.wireframeLinewidth,T.linewidth=E.linewidth,P.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let B=i.properties.get(T);B.light=P}return T}function x(w,E,P,S,T){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===Ni)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let Z=e.update(w),q=w.material;if(Array.isArray(q)){let Y=Z.groups;for(let H=0,I=Y.length;H<I;H++){let U=Y[H],k=q[U.materialIndex];if(k&&k.visible){let V=y(w,k,S,T);w.onBeforeShadow(i,w,E,P,Z,V,U),i.renderBufferDirect(P,null,Z,V,w,U),w.onAfterShadow(i,w,E,P,Z,V,U)}}}else if(q.visible){let Y=y(w,q,S,T);w.onBeforeShadow(i,w,E,P,Z,Y,null),i.renderBufferDirect(P,null,Z,Y,w,null),w.onAfterShadow(i,w,E,P,Z,Y,null)}}let B=w.children;for(let Z=0,q=B.length;Z<q;Z++)x(B[Z],E,P,S,T)}function _(w){w.target.removeEventListener("dispose",_);for(let P in u){let S=u[P],T=w.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}var Kx={[ec]:tc,[nc]:rc,[ic]:ac,[Qs]:sc,[tc]:ec,[rc]:nc,[ac]:ic,[sc]:Qs};function Qx(i,e){function t(){let O=!1,fe=new wt,Ee=null,Ue=new wt(0,0,0,0);return{setMask:function(oe){Ee!==oe&&!O&&(i.colorMask(oe,oe,oe,oe),Ee=oe)},setLocked:function(oe){O=oe},setClear:function(oe,ce,Ne,Qe,St){St===!0&&(oe*=Qe,ce*=Qe,Ne*=Qe),fe.set(oe,ce,Ne,Qe),Ue.equals(fe)===!1&&(i.clearColor(oe,ce,Ne,Qe),Ue.copy(fe))},reset:function(){O=!1,Ee=null,Ue.set(-1,0,0,0)}}}function n(){let O=!1,fe=!1,Ee=null,Ue=null,oe=null;return{setReversed:function(ce){if(fe!==ce){let Ne=e.get("EXT_clip_control");ce?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),fe=ce;let Qe=oe;oe=null,this.setClear(Qe)}},getReversed:function(){return fe},setTest:function(ce){ce?te(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(ce){Ee!==ce&&!O&&(i.depthMask(ce),Ee=ce)},setFunc:function(ce){if(fe&&(ce=Kx[ce]),Ue!==ce){switch(ce){case ec:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case nc:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case ic:i.depthFunc(i.EQUAL);break;case sc:i.depthFunc(i.GEQUAL);break;case rc:i.depthFunc(i.GREATER);break;case ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=ce}},setLocked:function(ce){O=ce},setClear:function(ce){oe!==ce&&(fe&&(ce=1-ce),i.clearDepth(ce),oe=ce)},reset:function(){O=!1,Ee=null,Ue=null,oe=null,fe=!1}}}function s(){let O=!1,fe=null,Ee=null,Ue=null,oe=null,ce=null,Ne=null,Qe=null,St=null;return{setTest:function(_t){O||(_t?te(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(_t){fe!==_t&&!O&&(i.stencilMask(_t),fe=_t)},setFunc:function(_t,wn,Ot){(Ee!==_t||Ue!==wn||oe!==Ot)&&(i.stencilFunc(_t,wn,Ot),Ee=_t,Ue=wn,oe=Ot)},setOp:function(_t,wn,Ot){(ce!==_t||Ne!==wn||Qe!==Ot)&&(i.stencilOp(_t,wn,Ot),ce=_t,Ne=wn,Qe=Ot)},setLocked:function(_t){O=_t},setClear:function(_t){St!==_t&&(i.clearStencil(_t),St=_t)},reset:function(){O=!1,fe=null,Ee=null,Ue=null,oe=null,ce=null,Ne=null,Qe=null,St=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,u=new WeakMap,c={},f={},m=new WeakMap,d=[],A=null,v=!1,g=null,p=null,M=null,y=null,x=null,_=null,w=null,E=new Oe(0,0,0),P=0,S=!1,T=null,D=null,B=null,Z=null,q=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,I=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(U)[1]),H=I>=1):U.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),H=I>=2);let k=null,V={},N=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),ee=new wt().fromArray(N),pe=new wt().fromArray(X);function Ae(O,fe,Ee,Ue){let oe=new Uint8Array(4),ce=i.createTexture();i.bindTexture(O,ce),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<Ee;Ne++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(fe+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return ce}let K={};K[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc(Qs),le(!1),ue(uh),te(i.CULL_FACE),xe(mi);function te(O){c[O]!==!0&&(i.enable(O),c[O]=!0)}function ae(O){c[O]!==!1&&(i.disable(O),c[O]=!1)}function ge(O,fe){return f[O]!==fe?(i.bindFramebuffer(O,fe),f[O]=fe,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=fe),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function de(O,fe){let Ee=d,Ue=!1;if(O){Ee=m.get(fe),Ee===void 0&&(Ee=[],m.set(fe,Ee));let oe=O.textures;if(Ee.length!==oe.length||Ee[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Ne=oe.length;ce<Ne;ce++)Ee[ce]=i.COLOR_ATTACHMENT0+ce;Ee.length=oe.length,Ue=!0}}else Ee[0]!==i.BACK&&(Ee[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Ee)}function Te(O){return A!==O?(i.useProgram(O),A=O,!0):!1}let Ve={[xs]:i.FUNC_ADD,[bd]:i.FUNC_SUBTRACT,[_d]:i.FUNC_REVERSE_SUBTRACT};Ve[Sd]=i.MIN,Ve[Td]=i.MAX;let F={[wd]:i.ZERO,[Ed]:i.ONE,[Rd]:i.SRC_COLOR,[Tl]:i.SRC_ALPHA,[Ud]:i.SRC_ALPHA_SATURATE,[Ld]:i.DST_COLOR,[Cd]:i.DST_ALPHA,[Pd]:i.ONE_MINUS_SRC_COLOR,[wl]:i.ONE_MINUS_SRC_ALPHA,[Dd]:i.ONE_MINUS_DST_COLOR,[Id]:i.ONE_MINUS_DST_ALPHA,[Nd]:i.CONSTANT_COLOR,[Fd]:i.ONE_MINUS_CONSTANT_COLOR,[zd]:i.CONSTANT_ALPHA,[Od]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(O,fe,Ee,Ue,oe,ce,Ne,Qe,St,_t){if(O===mi){v===!0&&(ae(i.BLEND),v=!1);return}if(v===!1&&(te(i.BLEND),v=!0),O!==Md){if(O!==g||_t!==S){if((p!==xs||x!==xs)&&(i.blendEquation(i.FUNC_ADD),p=xs,x=xs),_t)switch(O){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ai:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,y=null,_=null,w=null,E.set(0,0,0),P=0,g=O,S=_t}return}oe=oe||fe,ce=ce||Ee,Ne=Ne||Ue,(fe!==p||oe!==x)&&(i.blendEquationSeparate(Ve[fe],Ve[oe]),p=fe,x=oe),(Ee!==M||Ue!==y||ce!==_||Ne!==w)&&(i.blendFuncSeparate(F[Ee],F[Ue],F[ce],F[Ne]),M=Ee,y=Ue,_=ce,w=Ne),(Qe.equals(E)===!1||St!==P)&&(i.blendColor(Qe.r,Qe.g,Qe.b,St),E.copy(Qe),P=St),g=O,S=!1}function he(O,fe){O.side===ht?ae(i.CULL_FACE):te(i.CULL_FACE);let Ee=O.side===cn;fe&&(Ee=!Ee),le(Ee),O.blending===Ks&&O.transparent===!1?xe(mi):xe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ue=O.stencilWrite;o.setTest(Ue),Ue&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),we(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(O){T!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),T=O)}function ue(O){O!==xd?(te(i.CULL_FACE),O!==D&&(O===uh?i.cullFace(i.BACK):O===yd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),D=O}function Re(O){O!==B&&(H&&i.lineWidth(O),B=O)}function we(O,fe,Ee){O?(te(i.POLYGON_OFFSET_FILL),(Z!==fe||q!==Ee)&&(i.polygonOffset(fe,Ee),Z=fe,q=Ee)):ae(i.POLYGON_OFFSET_FILL)}function Ie(O){O?te(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function He(O){O===void 0&&(O=i.TEXTURE0+Y-1),k!==O&&(i.activeTexture(O),k=O)}function J(O,fe,Ee){Ee===void 0&&(k===null?Ee=i.TEXTURE0+Y-1:Ee=k);let Ue=V[Ee];Ue===void 0&&(Ue={type:void 0,texture:void 0},V[Ee]=Ue),(Ue.type!==O||Ue.texture!==fe)&&(k!==Ee&&(i.activeTexture(Ee),k=Ee),i.bindTexture(O,fe||K[O]),Ue.type=O,Ue.texture=fe)}function R(){let O=V[k];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Me(O){ee.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ee.copy(O))}function ke(O){pe.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),pe.copy(O))}function Pe(O,fe){let Ee=u.get(fe);Ee===void 0&&(Ee=new WeakMap,u.set(fe,Ee));let Ue=Ee.get(O);Ue===void 0&&(Ue=i.getUniformBlockIndex(fe,O.name),Ee.set(O,Ue))}function Se(O,fe){let Ue=u.get(fe).get(O);l.get(fe)!==Ue&&(i.uniformBlockBinding(fe,Ue,O.__bindingPointIndex),l.set(fe,Ue))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},k=null,V={},f={},m=new WeakMap,d=[],A=null,v=!1,g=null,p=null,M=null,y=null,x=null,_=null,w=null,E=new Oe(0,0,0),P=0,S=!1,T=null,D=null,B=null,Z=null,q=null,ee.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:ae,bindFramebuffer:ge,drawBuffers:de,useProgram:Te,setBlending:xe,setMaterial:he,setFlipSided:le,setCullFace:ue,setLineWidth:Re,setPolygonOffset:we,setScissorTest:Ie,activeTexture:He,bindTexture:J,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:z,texImage2D:ye,texImage3D:ne,updateUBOMapping:Pe,uniformBlockBinding:Se,texStorage2D:se,texStorage3D:be,texSubImage2D:W,texSubImage3D:G,compressedTexSubImage2D:j,compressedTexSubImage3D:ve,scissor:Me,viewport:ke,reset:Xe}}function $x(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new me,c=new WeakMap,f,m=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(R,b){return d?new OffscreenCanvas(R,b):Zr("canvas")}function v(R,b,z){let W=1,G=J(R);if((G.width>z||G.height>z)&&(W=z/Math.max(G.width,G.height)),W<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let j=Math.floor(W*G.width),ve=Math.floor(W*G.height);f===void 0&&(f=A(j,ve));let se=b?A(j,ve):f;return se.width=j,se.height=ve,se.getContext("2d").drawImage(R,0,0,j,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+j+"x"+ve+")."),se}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,b,z,W,G=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=b;if(b===i.RED&&(z===i.FLOAT&&(j=i.R32F),z===i.HALF_FLOAT&&(j=i.R16F),z===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.R8UI),z===i.UNSIGNED_SHORT&&(j=i.R16UI),z===i.UNSIGNED_INT&&(j=i.R32UI),z===i.BYTE&&(j=i.R8I),z===i.SHORT&&(j=i.R16I),z===i.INT&&(j=i.R32I)),b===i.RG&&(z===i.FLOAT&&(j=i.RG32F),z===i.HALF_FLOAT&&(j=i.RG16F),z===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RG8UI),z===i.UNSIGNED_SHORT&&(j=i.RG16UI),z===i.UNSIGNED_INT&&(j=i.RG32UI),z===i.BYTE&&(j=i.RG8I),z===i.SHORT&&(j=i.RG16I),z===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGB8UI),z===i.UNSIGNED_SHORT&&(j=i.RGB16UI),z===i.UNSIGNED_INT&&(j=i.RGB32UI),z===i.BYTE&&(j=i.RGB8I),z===i.SHORT&&(j=i.RGB16I),z===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),z===i.UNSIGNED_INT&&(j=i.RGBA32UI),z===i.BYTE&&(j=i.RGBA8I),z===i.SHORT&&(j=i.RGBA16I),z===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let ve=G?Qa:Mt.getTransfer(W);z===i.FLOAT&&(j=i.RGBA32F),z===i.HALF_FLOAT&&(j=i.RGBA16F),z===i.UNSIGNED_BYTE&&(j=ve===Et?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(R,b){let z;return R?b===null||b===Ls||b===oa?z=i.DEPTH24_STENCIL8:b===xi?z=i.DEPTH32F_STENCIL8:b===aa&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ls||b===oa?z=i.DEPTH_COMPONENT24:b===xi?z=i.DEPTH_COMPONENT32F:b===aa&&(z=i.DEPTH_COMPONENT16),z}function _(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==nn&&R.minFilter!==gn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function w(R){let b=R.target;b.removeEventListener("dispose",w),P(b),b.isVideoTexture&&c.delete(b)}function E(R){let b=R.target;b.removeEventListener("dispose",E),T(b)}function P(R){let b=n.get(R);if(b.__webglInit===void 0)return;let z=R.source,W=m.get(z);if(W){let G=W[b.__cacheKey];G.usedTimes--,G.usedTimes===0&&S(R),Object.keys(W).length===0&&m.delete(z)}n.remove(R)}function S(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let z=R.source,W=m.get(z);delete W[b.__cacheKey],a.memory.textures--}function T(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(b.__webglFramebuffer[W]))for(let G=0;G<b.__webglFramebuffer[W].length;G++)i.deleteFramebuffer(b.__webglFramebuffer[W][G]);else i.deleteFramebuffer(b.__webglFramebuffer[W]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[W])}else{if(Array.isArray(b.__webglFramebuffer))for(let W=0;W<b.__webglFramebuffer.length;W++)i.deleteFramebuffer(b.__webglFramebuffer[W]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let W=0;W<b.__webglColorRenderbuffer.length;W++)b.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[W]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=R.textures;for(let W=0,G=z.length;W<G;W++){let j=n.get(z[W]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(z[W])}n.remove(R)}let D=0;function B(){D=0}function Z(){let R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function q(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function Y(R,b){let z=n.get(R);if(R.isVideoTexture&&Ie(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let W=R.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,R,b);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function H(R,b){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){K(z,R,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function I(R,b){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){K(z,R,b);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function U(R,b){let z=n.get(R);if(R.version>0&&z.__version!==R.version){te(z,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}let k={[El]:i.REPEAT,[vs]:i.CLAMP_TO_EDGE,[Rl]:i.MIRRORED_REPEAT},V={[nn]:i.NEAREST,[Hd]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[mc]:i.LINEAR_MIPMAP_NEAREST,[Is]:i.LINEAR_MIPMAP_LINEAR},N={[Xd]:i.NEVER,[Kd]:i.ALWAYS,[qd]:i.LESS,[Sh]:i.LEQUAL,[Zd]:i.EQUAL,[Jd]:i.GEQUAL,[jd]:i.GREATER,[Yd]:i.NOTEQUAL};function X(R,b){if(b.type===xi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===gn||b.magFilter===mc||b.magFilter===To||b.magFilter===Is||b.minFilter===gn||b.minFilter===mc||b.minFilter===To||b.minFilter===Is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,k[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,k[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,k[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,V[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,V[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,N[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===nn||b.minFilter!==To&&b.minFilter!==Is||b.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ee(R,b){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",w));let W=b.source,G=m.get(W);G===void 0&&(G={},m.set(W,G));let j=q(b);if(j!==R.__cacheKey){G[j]===void 0&&(G[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),G[j].usedTimes++;let ve=G[R.__cacheKey];ve!==void 0&&(G[R.__cacheKey].usedTimes--,ve.usedTimes===0&&S(b)),R.__cacheKey=j,R.__webglTexture=G[j].texture}return z}function pe(R,b,z){return Math.floor(Math.floor(R/z)/b)}function Ae(R,b,z,W){let j=R.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,z,W,b.data);else{j.sort((ne,Me)=>ne.start-Me.start);let ve=0;for(let ne=1;ne<j.length;ne++){let Me=j[ve],ke=j[ne],Pe=Me.start+Me.count,Se=pe(ke.start,b.width,4),Xe=pe(Me.start,b.width,4);ke.start<=Pe+1&&Se===Xe&&pe(ke.start+ke.count-1,b.width,4)===Se?Me.count=Math.max(Me.count,ke.start+ke.count-Me.start):(++ve,j[ve]=ke)}j.length=ve+1;let se=i.getParameter(i.UNPACK_ROW_LENGTH),be=i.getParameter(i.UNPACK_SKIP_PIXELS),ye=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ne=0,Me=j.length;ne<Me;ne++){let ke=j[ne],Pe=Math.floor(ke.start/4),Se=Math.ceil(ke.count/4),Xe=Pe%b.width,O=Math.floor(Pe/b.width),fe=Se,Ee=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Xe,O,fe,Ee,z,W,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function K(R,b,z){let W=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(W=i.TEXTURE_3D);let G=ee(R,b),j=b.source;t.bindTexture(W,R.__webglTexture,i.TEXTURE0+z);let ve=n.get(j);if(j.version!==ve.__version||G===!0){t.activeTexture(i.TEXTURE0+z);let se=Mt.getPrimaries(Mt.workingColorSpace),be=b.colorSpace===es?null:Mt.getPrimaries(b.colorSpace),ye=b.colorSpace===es||se===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let ne=v(b.image,!1,s.maxTextureSize);ne=He(b,ne);let Me=r.convert(b.format,b.colorSpace),ke=r.convert(b.type),Pe=y(b.internalFormat,Me,ke,b.colorSpace,b.isVideoTexture);X(W,b);let Se,Xe=b.mipmaps,O=b.isVideoTexture!==!0,fe=ve.__version===void 0||G===!0,Ee=j.dataReady,Ue=_(b,ne);if(b.isDepthTexture)Pe=x(b.format===la,b.type),fe&&(O?t.texStorage2D(i.TEXTURE_2D,1,Pe,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Pe,ne.width,ne.height,0,Me,ke,null));else if(b.isDataTexture)if(Xe.length>0){O&&fe&&t.texStorage2D(i.TEXTURE_2D,Ue,Pe,Xe[0].width,Xe[0].height);for(let oe=0,ce=Xe.length;oe<ce;oe++)Se=Xe[oe],O?Ee&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Se.width,Se.height,Me,ke,Se.data):t.texImage2D(i.TEXTURE_2D,oe,Pe,Se.width,Se.height,0,Me,ke,Se.data);b.generateMipmaps=!1}else O?(fe&&t.texStorage2D(i.TEXTURE_2D,Ue,Pe,ne.width,ne.height),Ee&&Ae(b,ne,Me,ke)):t.texImage2D(i.TEXTURE_2D,0,Pe,ne.width,ne.height,0,Me,ke,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){O&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,Pe,Xe[0].width,Xe[0].height,ne.depth);for(let oe=0,ce=Xe.length;oe<ce;oe++)if(Se=Xe[oe],b.format!==Fn)if(Me!==null)if(O){if(Ee)if(b.layerUpdates.size>0){let Ne=Dh(Se.width,Se.height,b.format,b.type);for(let Qe of b.layerUpdates){let St=Se.data.subarray(Qe*Ne/Se.data.BYTES_PER_ELEMENT,(Qe+1)*Ne/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Qe,Se.width,Se.height,1,Me,St)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Se.width,Se.height,ne.depth,Me,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Pe,Se.width,Se.height,ne.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Se.width,Se.height,ne.depth,Me,ke,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Pe,Se.width,Se.height,ne.depth,0,Me,ke,Se.data)}else{O&&fe&&t.texStorage2D(i.TEXTURE_2D,Ue,Pe,Xe[0].width,Xe[0].height);for(let oe=0,ce=Xe.length;oe<ce;oe++)Se=Xe[oe],b.format!==Fn?Me!==null?O?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Se.width,Se.height,Me,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Pe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Ee&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Se.width,Se.height,Me,ke,Se.data):t.texImage2D(i.TEXTURE_2D,oe,Pe,Se.width,Se.height,0,Me,ke,Se.data)}else if(b.isDataArrayTexture)if(O){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,Pe,ne.width,ne.height,ne.depth),Ee)if(b.layerUpdates.size>0){let oe=Dh(ne.width,ne.height,b.format,b.type);for(let ce of b.layerUpdates){let Ne=ne.data.subarray(ce*oe/ne.data.BYTES_PER_ELEMENT,(ce+1)*oe/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,ne.width,ne.height,1,Me,ke,Ne)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Me,ke,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,ne.width,ne.height,ne.depth,0,Me,ke,ne.data);else if(b.isData3DTexture)O?(fe&&t.texStorage3D(i.TEXTURE_3D,Ue,Pe,ne.width,ne.height,ne.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Me,ke,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,ne.width,ne.height,ne.depth,0,Me,ke,ne.data);else if(b.isFramebufferTexture){if(fe)if(O)t.texStorage2D(i.TEXTURE_2D,Ue,Pe,ne.width,ne.height);else{let oe=ne.width,ce=ne.height;for(let Ne=0;Ne<Ue;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,Pe,oe,ce,0,Me,ke,null),oe>>=1,ce>>=1}}else if(Xe.length>0){if(O&&fe){let oe=J(Xe[0]);t.texStorage2D(i.TEXTURE_2D,Ue,Pe,oe.width,oe.height)}for(let oe=0,ce=Xe.length;oe<ce;oe++)Se=Xe[oe],O?Ee&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Me,ke,Se):t.texImage2D(i.TEXTURE_2D,oe,Pe,Me,ke,Se);b.generateMipmaps=!1}else if(O){if(fe){let oe=J(ne);t.texStorage2D(i.TEXTURE_2D,Ue,Pe,oe.width,oe.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,ke,ne)}else t.texImage2D(i.TEXTURE_2D,0,Pe,Me,ke,ne);g(b)&&p(W),ve.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function te(R,b,z){if(b.image.length!==6)return;let W=ee(R,b),G=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let j=n.get(G);if(G.version!==j.__version||W===!0){t.activeTexture(i.TEXTURE0+z);let ve=Mt.getPrimaries(Mt.workingColorSpace),se=b.colorSpace===es?null:Mt.getPrimaries(b.colorSpace),be=b.colorSpace===es||ve===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ye=b.isCompressedTexture||b.image[0].isCompressedTexture,ne=b.image[0]&&b.image[0].isDataTexture,Me=[];for(let ce=0;ce<6;ce++)!ye&&!ne?Me[ce]=v(b.image[ce],!0,s.maxCubemapSize):Me[ce]=ne?b.image[ce].image:b.image[ce],Me[ce]=He(b,Me[ce]);let ke=Me[0],Pe=r.convert(b.format,b.colorSpace),Se=r.convert(b.type),Xe=y(b.internalFormat,Pe,Se,b.colorSpace),O=b.isVideoTexture!==!0,fe=j.__version===void 0||W===!0,Ee=G.dataReady,Ue=_(b,ke);X(i.TEXTURE_CUBE_MAP,b);let oe;if(ye){O&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Xe,ke.width,ke.height);for(let ce=0;ce<6;ce++){oe=Me[ce].mipmaps;for(let Ne=0;Ne<oe.length;Ne++){let Qe=oe[Ne];b.format!==Fn?Pe!==null?O?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne,0,0,Qe.width,Qe.height,Pe,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne,Xe,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne,0,0,Qe.width,Qe.height,Pe,Se,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne,Xe,Qe.width,Qe.height,0,Pe,Se,Qe.data)}}}else{if(oe=b.mipmaps,O&&fe){oe.length>0&&Ue++;let ce=J(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Xe,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(ne){O?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Me[ce].width,Me[ce].height,Pe,Se,Me[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Xe,Me[ce].width,Me[ce].height,0,Pe,Se,Me[ce].data);for(let Ne=0;Ne<oe.length;Ne++){let St=oe[Ne].image[ce].image;O?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne+1,0,0,St.width,St.height,Pe,Se,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne+1,Xe,St.width,St.height,0,Pe,Se,St.data)}}else{O?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Pe,Se,Me[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Xe,Pe,Se,Me[ce]);for(let Ne=0;Ne<oe.length;Ne++){let Qe=oe[Ne];O?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne+1,0,0,Pe,Se,Qe.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne+1,Xe,Pe,Se,Qe.image[ce])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),j.__version=G.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ae(R,b,z,W,G,j){let ve=r.convert(z.format,z.colorSpace),se=r.convert(z.type),be=y(z.internalFormat,ve,se,z.colorSpace),ye=n.get(b),ne=n.get(z);if(ne.__renderTarget=b,!ye.__hasExternalTextures){let Me=Math.max(1,b.width>>j),ke=Math.max(1,b.height>>j);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?t.texImage3D(G,j,be,Me,ke,b.depth,0,ve,se,null):t.texImage2D(G,j,be,Me,ke,0,ve,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),we(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,G,ne.__webglTexture,0,Re(b)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,G,ne.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(R,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let W=b.depthTexture,G=W&&W.isDepthTexture?W.type:null,j=x(b.stencilBuffer,G),ve=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=Re(b);we(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,j,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,R)}else{let W=b.textures;for(let G=0;G<W.length;G++){let j=W[G],ve=r.convert(j.format,j.colorSpace),se=r.convert(j.type),be=y(j.internalFormat,ve,se,j.colorSpace),ye=Re(b);z&&we(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,be,b.width,b.height):we(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,be,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,be,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(b.depthTexture);W.__renderTarget=b,(!W.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let G=W.__webglTexture,j=Re(b);if(b.depthTexture.format===Xr)we(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,G,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,G,0);else if(b.depthTexture.format===la)we(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,G,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function Te(R){let b=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let W=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),W){let G=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,W.removeEventListener("dispose",G)};W.addEventListener("dispose",G),b.__depthDisposeCallback=G}b.__boundDepthTexture=W}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let W=R.texture.mipmaps;W&&W.length>0?de(b.__webglFramebuffer[0],R):de(b.__webglFramebuffer,R)}else if(z){b.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[W]),b.__webglDepthbuffer[W]===void 0)b.__webglDepthbuffer[W]=i.createRenderbuffer(),ge(b.__webglDepthbuffer[W],R,!1);else{let G=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,j)}}else{let W=R.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ge(b.__webglDepthbuffer,R,!1);else{let G=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(R,b,z){let W=n.get(R);b!==void 0&&ae(W.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Te(R)}function F(R){let b=R.texture,z=n.get(R),W=n.get(b);R.addEventListener("dispose",E);let G=R.textures,j=R.isWebGLCubeRenderTarget===!0,ve=G.length>1;if(ve||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=b.version,a.memory.textures++),j){z.__webglFramebuffer=[];for(let se=0;se<6;se++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[se]=[];for(let be=0;be<b.mipmaps.length;be++)z.__webglFramebuffer[se][be]=i.createFramebuffer()}else z.__webglFramebuffer[se]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let se=0;se<b.mipmaps.length;se++)z.__webglFramebuffer[se]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ve)for(let se=0,be=G.length;se<be;se++){let ye=n.get(G[se]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&we(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let se=0;se<G.length;se++){let be=G[se];z.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[se]);let ye=r.convert(be.format,be.colorSpace),ne=r.convert(be.type),Me=y(be.internalFormat,ye,ne,be.colorSpace,R.isXRRenderTarget===!0),ke=Re(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Me,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,z.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),X(i.TEXTURE_CUBE_MAP,b);for(let se=0;se<6;se++)if(b.mipmaps&&b.mipmaps.length>0)for(let be=0;be<b.mipmaps.length;be++)ae(z.__webglFramebuffer[se][be],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,be);else ae(z.__webglFramebuffer[se],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);g(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let se=0,be=G.length;se<be;se++){let ye=G[se],ne=n.get(ye),Me=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Me=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,ne.__webglTexture),X(Me,ye),ae(z.__webglFramebuffer,R,ye,i.COLOR_ATTACHMENT0+se,Me,0),g(ye)&&p(Me)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,W.__webglTexture),X(se,b),b.mipmaps&&b.mipmaps.length>0)for(let be=0;be<b.mipmaps.length;be++)ae(z.__webglFramebuffer[be],R,b,i.COLOR_ATTACHMENT0,se,be);else ae(z.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,se,0);g(b)&&p(se),t.unbindTexture()}R.depthBuffer&&Te(R)}function xe(R){let b=R.textures;for(let z=0,W=b.length;z<W;z++){let G=b[z];if(g(G)){let j=M(R),ve=n.get(G).__webglTexture;t.bindTexture(j,ve),p(j),t.unbindTexture()}}}let he=[],le=[];function ue(R){if(R.samples>0){if(we(R)===!1){let b=R.textures,z=R.width,W=R.height,G=i.COLOR_BUFFER_BIT,j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(R),se=b.length>1;if(se)for(let ye=0;ye<b.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let be=R.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ye=0;ye<b.length;ye++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ye]);let ne=n.get(b[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,z,W,0,0,z,W,G,i.NEAREST),l===!0&&(he.length=0,le.length=0,he.push(i.COLOR_ATTACHMENT0+ye),R.depthBuffer&&R.resolveDepthBuffer===!1&&(he.push(j),le.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let ye=0;ye<b.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ye]);let ne=n.get(b[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Re(R){return Math.min(s.maxSamples,R.samples)}function we(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ie(R){let b=a.render.frame;c.get(R)!==b&&(c.set(R,b),R.update())}function He(R,b){let z=R.colorSpace,W=R.format,G=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==ji&&z!==es&&(Mt.getTransfer(z)===Et?(W!==Fn||G!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function J(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=Z,this.resetTextureUnits=B,this.setTexture2D=Y,this.setTexture2DArray=H,this.setTexture3D=I,this.setTextureCube=U,this.rebindTextures=Ve,this.setupRenderTarget=F,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=we}function ey(i,e){function t(n,s=es){let r,a=Mt.getTransfer(s);if(n===vi)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return i.BYTE;if(n===gh)return i.SHORT;if(n===aa)return i.UNSIGNED_SHORT;if(n===Ac)return i.INT;if(n===Ls)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===Fn)return i.RGBA;if(n===Xr)return i.DEPTH_COMPONENT;if(n===la)return i.DEPTH_STENCIL;if(n===xc)return i.RED;if(n===yc)return i.RED_INTEGER;if(n===bh)return i.RG;if(n===Mc)return i.RG_INTEGER;if(n===bc)return i.RGBA_INTEGER;if(n===wo||n===Eo||n===Ro||n===Po)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===Sc||n===Tc||n===wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Rc||n===Pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===Rc)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cc||n===Ic||n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===zc||n===Oc||n===kc||n===Bc||n===Hc||n===Vc||n===Gc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wc||n===Xc||n===qc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wc)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===jc||n===Yc||n===Jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ft({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends Yi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,c=null,f=null,m=null,d=null,A=null,v=typeof XRWebGLBinding<"u",g=new qh,p={},M=t.getContextAttributes(),y=null,x=null,_=[],w=[],E=new me,P=null,S=new Kt;S.viewport=new wt;let T=new Kt;T.viewport=new wt;let D=[S,T],B=new Ql,Z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=_[K];return te===void 0&&(te=new Kr,_[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=_[K];return te===void 0&&(te=new Kr,_[K]=te),te.getGripSpace()},this.getHand=function(K){let te=_[K];return te===void 0&&(te=new Kr,_[K]=te),te.getHandSpace()};function Y(K){let te=w.indexOf(K.inputSource);if(te===-1)return;let ae=_[te];ae!==void 0&&(ae.update(K.inputSource,K.frame,u||a),ae.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",I);for(let K=0;K<_.length;K++){let te=w[K];te!==null&&(w[K]=null,_[K].disconnect(te))}Z=null,q=null,g.reset();for(let K in p)delete p[K];e.setRenderTarget(y),d=null,m=null,f=null,s=null,x=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",I),M.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ge=null,de=null;M.depth&&(de=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=M.stencil?la:Xr,ge=M.stencil?oa:Ls);let Te={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};f=this.getBinding(),m=f.createProjectionLayer(Te),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),x=new qt(m.textureWidth,m.textureHeight,{format:Fn,type:vi,depthTexture:new oo(m.textureWidth,m.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let ae={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new qt(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function I(K){for(let te=0;te<K.removed.length;te++){let ae=K.removed[te],ge=w.indexOf(ae);ge>=0&&(w[ge]=null,_[ge].disconnect(ae))}for(let te=0;te<K.added.length;te++){let ae=K.added[te],ge=w.indexOf(ae);if(ge===-1){for(let Te=0;Te<_.length;Te++)if(Te>=w.length){w.push(ae),ge=Te;break}else if(w[Te]===null){w[Te]=ae,ge=Te;break}if(ge===-1)break}let de=_[ge];de&&de.connect(ae)}}let U=new L,k=new L;function V(K,te,ae){U.setFromMatrixPosition(te.matrixWorld),k.setFromMatrixPosition(ae.matrixWorld);let ge=U.distanceTo(k),de=te.projectionMatrix.elements,Te=ae.projectionMatrix.elements,Ve=de[14]/(de[10]-1),F=de[14]/(de[10]+1),xe=(de[9]+1)/de[5],he=(de[9]-1)/de[5],le=(de[8]-1)/de[0],ue=(Te[8]+1)/Te[0],Re=Ve*le,we=Ve*ue,Ie=ge/(-le+ue),He=Ie*-le;if(te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(He),K.translateZ(Ie),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),de[10]===-1)K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let J=Ve+Ie,R=F+Ie,b=Re-He,z=we+(ge-He),W=xe*F/R*J,G=he*F/R*J;K.projectionMatrix.makePerspective(b,z,W,G,J,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function N(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let te=K.near,ae=K.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),B.near=T.near=S.near=te,B.far=T.far=S.far=ae,(Z!==B.near||q!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),Z=B.near,q=B.far),B.layers.mask=K.layers.mask|6,S.layers.mask=B.layers.mask&3,T.layers.mask=B.layers.mask&5;let ge=K.parent,de=B.cameras;N(B,ge);for(let Te=0;Te<de.length;Te++)N(de[Te],ge);de.length===2?V(B,S,T):B.projectionMatrix.copy(S.projectionMatrix),X(K,B,ge)};function X(K,te,ae){ae===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(ae.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=qr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(m===null&&d===null))return l},this.setFoveation=function(K){l=K,m!==null&&(m.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(K){return p[K]};let ee=null;function pe(K,te){if(c=te.getViewerPose(u||a),A=te,c!==null){let ae=c.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ge=!1;ae.length!==B.cameras.length&&(B.cameras.length=0,ge=!0);for(let F=0;F<ae.length;F++){let xe=ae[F],he=null;if(d!==null)he=d.getViewport(xe);else{let ue=f.getViewSubImage(m,xe);he=ue.viewport,F===0&&(e.setRenderTargetTextures(x,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(x))}let le=D[F];le===void 0&&(le=new Kt,le.layers.enable(F),le.viewport=new wt,D[F]=le),le.matrix.fromArray(xe.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(xe.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(he.x,he.y,he.width,he.height),F===0&&(B.matrix.copy(le.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ge===!0&&B.cameras.push(le)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let F=f.getDepthInformation(ae[0]);F&&F.isValid&&F.texture&&g.init(F,s.renderState)}if(de&&de.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let F=0;F<ae.length;F++){let xe=ae[F].camera;if(xe){let he=p[xe];he||(he=new lo,p[xe]=he);let le=f.getCameraImage(xe);he.sourceTexture=le}}}}for(let ae=0;ae<_.length;ae++){let ge=w[ae],de=_[ae];ge!==null&&de!==void 0&&de.update(ge,te,u||a)}ee&&ee(K,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),A=null}let Ae=new Cp;Ae.setAnimationLoop(pe),this.setAnimationLoop=function(K){ee=K},this.dispose=function(){}}},cr=new fi,iy=new xt;function sy(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ph(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),c(g,p)):p.isMeshStandardMaterial?(r(g,p),m(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),A(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,y):p.isSpriteMaterial?u(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),y=M.envMap,x=M.envMapRotation;y&&(g.envMap.value=y,cr.copy(x),cr.x*=-1,cr.y*=-1,cr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),g.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(cr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function m(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function A(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ry(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){let x=y.program;n.uniformBlockBinding(M,x)}function u(M,y){let x=s[M.id];x===void 0&&(A(M),x=c(M),s[M.id]=x,M.addEventListener("dispose",g));let _=y.program;n.updateUBOMapping(M,_);let w=e.render.frame;r[M.id]!==w&&(m(M),r[M.id]=w)}function c(M){let y=f();M.__bindingPointIndex=y;let x=i.createBuffer(),_=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(M){let y=s[M.id],x=M.uniforms,_=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,E=x.length;w<E;w++){let P=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,T=P.length;S<T;S++){let D=P[S];if(d(D,w,S,_)===!0){let B=D.__offset,Z=Array.isArray(D.value)?D.value:[D.value],q=0;for(let Y=0;Y<Z.length;Y++){let H=Z[Y],I=v(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,B+q,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,q),q+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,x,_){let w=M.value,E=y+"_"+x;if(_[E]===void 0)return typeof w=="number"||typeof w=="boolean"?_[E]=w:_[E]=w.clone(),!0;{let P=_[E];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return _[E]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function A(M){let y=M.uniforms,x=0,_=16;for(let E=0,P=y.length;E<P;E++){let S=Array.isArray(y[E])?y[E]:[y[E]];for(let T=0,D=S.length;T<D;T++){let B=S[T],Z=Array.isArray(B.value)?B.value:[B.value];for(let q=0,Y=Z.length;q<Y;q++){let H=Z[q],I=v(H),U=x%_,k=U%I.boundary,V=U+k;x+=k,V!==0&&_-V<I.storage&&(x+=_-V),B.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=I.storage}}}let w=x%_;return w>0&&(x+=_-w),M.__size=x,M.__cache={},this}function v(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){let y=M.target;y.removeEventListener("dispose",g);let x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:u,dispose:p}}var eu=class{constructor(e={}){let{canvas:t=Qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let A=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,_=!1;this._outputColorSpace=hn;let w=0,E=0,P=null,S=-1,T=null,D=new wt,B=new wt,Z=null,q=new Oe(0),Y=0,H=t.width,I=t.height,U=1,k=null,V=null,N=new wt(0,0,H,I),X=new wt(0,0,H,I),ee=!1,pe=new Li,Ae=!1,K=!1,te=new xt,ae=new L,ge=new wt,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ve(){return P===null?U:1}let F=n;function xe(C,Q){return t.getContext(C,Q)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",oe,!1),F===null){let Q="webgl2";if(F=xe(Q,C),F===null)throw xe(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let he,le,ue,Re,we,Ie,He,J,R,b,z,W,G,j,ve,se,be,ye,ne,Me,ke,Pe,Se,Xe;function O(){he=new _1(F),he.init(),Pe=new ey(F,he),le=new A1(F,he,e,Pe),ue=new Qx(F,he),le.reversedDepthBuffer&&m&&ue.buffers.depth.setReversed(!0),Re=new w1(F),we=new kx,Ie=new $x(F,he,ue,we,le,Pe,Re),He=new v1(x),J=new b1(x),R=new LA(F),Se=new p1(F,R),b=new S1(F,R,Re,Se),z=new R1(F,b,R,Re),ne=new E1(F,le,Ie),se=new g1(we),W=new Ox(x,He,J,he,le,Se,se),G=new sy(x,we),j=new Hx,ve=new Zx(he),ye=new d1(x,He,J,ue,z,d,l),be=new Jx(x,z,le),Xe=new ry(F,Re,le,ue),Me=new m1(F,he,Re),ke=new T1(F,he,Re),Re.programs=W.programs,x.capabilities=le,x.extensions=he,x.properties=we,x.renderLists=j,x.shadowMap=be,x.state=ue,x.info=Re}O();let fe=new Zh(x,F);this.xr=fe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let C=he.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=he.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(C){C!==void 0&&(U=C,this.setSize(H,I,!1))},this.getSize=function(C){return C.set(H,I)},this.setSize=function(C,Q,ie=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,I=Q,t.width=Math.floor(C*U),t.height=Math.floor(Q*U),ie===!0&&(t.style.width=C+"px",t.style.height=Q+"px"),this.setViewport(0,0,C,Q)},this.getDrawingBufferSize=function(C){return C.set(H*U,I*U).floor()},this.setDrawingBufferSize=function(C,Q,ie){H=C,I=Q,U=ie,t.width=Math.floor(C*ie),t.height=Math.floor(Q*ie),this.setViewport(0,0,C,Q)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(N)},this.setViewport=function(C,Q,ie,re){C.isVector4?N.set(C.x,C.y,C.z,C.w):N.set(C,Q,ie,re),ue.viewport(D.copy(N).multiplyScalar(U).round())},this.getScissor=function(C){return C.copy(X)},this.setScissor=function(C,Q,ie,re){C.isVector4?X.set(C.x,C.y,C.z,C.w):X.set(C,Q,ie,re),ue.scissor(B.copy(X).multiplyScalar(U).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(C){ue.setScissorTest(ee=C)},this.setOpaqueSort=function(C){k=C},this.setTransparentSort=function(C){V=C},this.getClearColor=function(C){return C.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(C=!0,Q=!0,ie=!0){let re=0;if(C){let $=!1;if(P!==null){let Ce=P.texture.format;$=Ce===bc||Ce===Mc||Ce===yc}if($){let Ce=P.texture.type,ze=Ce===vi||Ce===Ls||Ce===aa||Ce===oa||Ce===gc||Ce===vc,qe=ye.getClearColor(),We=ye.getClearAlpha(),it=qe.r,ot=qe.g,Je=qe.b;ze?(A[0]=it,A[1]=ot,A[2]=Je,A[3]=We,F.clearBufferuiv(F.COLOR,0,A)):(v[0]=it,v[1]=ot,v[2]=Je,v[3]=We,F.clearBufferiv(F.COLOR,0,v))}else re|=F.COLOR_BUFFER_BIT}Q&&(re|=F.DEPTH_BUFFER_BIT),ie&&(re|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),ye.dispose(),j.dispose(),ve.dispose(),we.dispose(),He.dispose(),J.dispose(),z.dispose(),Se.dispose(),Xe.dispose(),W.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Ot),fe.removeEventListener("sessionend",jn),Yn.stop()};function Ee(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let C=Re.autoReset,Q=be.enabled,ie=be.autoUpdate,re=be.needsUpdate,$=be.type;O(),Re.autoReset=C,be.enabled=Q,be.autoUpdate=ie,be.needsUpdate=re,be.type=$}function oe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ce(C){let Q=C.target;Q.removeEventListener("dispose",ce),Ne(Q)}function Ne(C){Qe(C),we.remove(C)}function Qe(C){let Q=we.get(C).programs;Q!==void 0&&(Q.forEach(function(ie){W.releaseProgram(ie)}),C.isShaderMaterial&&W.releaseShaderCache(C))}this.renderBufferDirect=function(C,Q,ie,re,$,Ce){Q===null&&(Q=de);let ze=$.isMesh&&$.matrixWorld.determinant()<0,qe=t0(C,Q,ie,re,$);ue.setMaterial(re,ze);let We=ie.index,it=1;if(re.wireframe===!0){if(We=b.getWireframeAttribute(ie),We===void 0)return;it=2}let ot=ie.drawRange,Je=ie.attributes.position,vt=ot.start*it,Ft=(ot.start+ot.count)*it;Ce!==null&&(vt=Math.max(vt,Ce.start*it),Ft=Math.min(Ft,(Ce.start+Ce.count)*it)),We!==null?(vt=Math.max(vt,0),Ft=Math.min(Ft,We.count)):Je!=null&&(vt=Math.max(vt,0),Ft=Math.min(Ft,Je.count));let jt=Ft-vt;if(jt<0||jt===1/0)return;Se.setup($,re,qe,ie,We);let Bt,kt=Me;if(We!==null&&(Bt=R.get(We),kt=ke,kt.setIndex(Bt)),$.isMesh)re.wireframe===!0?(ue.setLineWidth(re.wireframeLinewidth*Ve()),kt.setMode(F.LINES)):kt.setMode(F.TRIANGLES);else if($.isLine){let $e=re.linewidth;$e===void 0&&($e=1),ue.setLineWidth($e*Ve()),$.isLineSegments?kt.setMode(F.LINES):$.isLineLoop?kt.setMode(F.LINE_LOOP):kt.setMode(F.LINE_STRIP)}else $.isPoints?kt.setMode(F.POINTS):$.isSprite&&kt.setMode(F.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)jr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),kt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))kt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let $e=$._multiDrawStarts,Gt=$._multiDrawCounts,Tt=$._multiDrawCount,On=We?R.get(We).bytesPerElement:1,Tr=we.get(re).currentProgram.getUniforms();for(let kn=0;kn<Tt;kn++)Tr.setValue(F,"_gl_DrawID",kn),kt.render($e[kn]/On,Gt[kn])}else if($.isInstancedMesh)kt.renderInstances(vt,jt,$.count);else if(ie.isInstancedBufferGeometry){let $e=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Gt=Math.min(ie.instanceCount,$e);kt.renderInstances(vt,jt,Gt)}else kt.render(vt,jt)};function St(C,Q,ie){C.transparent===!0&&C.side===ht&&C.forceSinglePass===!1?(C.side=cn,C.needsUpdate=!0,Ko(C,Q,ie),C.side=ei,C.needsUpdate=!0,Ko(C,Q,ie),C.side=ht):Ko(C,Q,ie)}this.compile=function(C,Q,ie=null){ie===null&&(ie=C),p=ve.get(ie),p.init(Q),y.push(p),ie.traverseVisible(function($){$.isLight&&$.layers.test(Q.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),C!==ie&&C.traverseVisible(function($){$.isLight&&$.layers.test(Q.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let re=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ce=$.material;if(Ce)if(Array.isArray(Ce))for(let ze=0;ze<Ce.length;ze++){let qe=Ce[ze];St(qe,ie,$),re.add(qe)}else St(Ce,ie,$),re.add(Ce)}),p=y.pop(),re},this.compileAsync=function(C,Q,ie=null){let re=this.compile(C,Q,ie);return new Promise($=>{function Ce(){if(re.forEach(function(ze){we.get(ze).currentProgram.isReady()&&re.delete(ze)}),re.size===0){$(C);return}setTimeout(Ce,10)}he.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let _t=null;function wn(C){_t&&_t(C)}function Ot(){Yn.stop()}function jn(){Yn.start()}let Yn=new Cp;Yn.setAnimationLoop(wn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(C){_t=C,fe.setAnimationLoop(C),C===null?Yn.stop():Yn.start()},fe.addEventListener("sessionstart",Ot),fe.addEventListener("sessionend",jn),this.render=function(C,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(Q),Q=fe.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,Q,P),p=ve.get(C,y.length),p.init(Q),y.push(p),te.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),pe.setFromProjectionMatrix(te,hi,Q.reversedDepth),K=this.localClippingEnabled,Ae=se.init(this.clippingPlanes,K),g=j.get(C,M.length),g.init(),M.push(g),fe.enabled===!0&&fe.isPresenting===!0){let Ce=x.xr.getDepthSensingMesh();Ce!==null&&Pi(Ce,Q,-1/0,x.sortObjects)}Pi(C,Q,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(k,V),Te=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Te&&ye.addToRenderList(g,C),this.info.render.frame++,Ae===!0&&se.beginShadows();let ie=p.state.shadowsArray;be.render(ie,C,Q),Ae===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=g.opaque,$=g.transmissive;if(p.setupLights(),Q.isArrayCamera){let Ce=Q.cameras;if($.length>0)for(let ze=0,qe=Ce.length;ze<qe;ze++){let We=Ce[ze];Ff(re,$,C,We)}Te&&ye.render(C);for(let ze=0,qe=Ce.length;ze<qe;ze++){let We=Ce[ze];Ua(g,C,We,We.viewport)}}else $.length>0&&Ff(re,$,C,Q),Te&&ye.render(C),Ua(g,C,Q);P!==null&&E===0&&(Ie.updateMultisampleRenderTarget(P),Ie.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(x,C,Q),Se.resetDefaultState(),S=-1,T=null,y.pop(),y.length>0?(p=y[y.length-1],Ae===!0&&se.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Pi(C,Q,ie,re){if(C.visible===!1)return;if(C.layers.test(Q.layers)){if(C.isGroup)ie=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Q);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||pe.intersectsSprite(C)){re&&ge.setFromMatrixPosition(C.matrixWorld).applyMatrix4(te);let ze=z.update(C),qe=C.material;qe.visible&&g.push(C,ze,qe,ie,ge.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||pe.intersectsObject(C))){let ze=z.update(C),qe=C.material;if(re&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ge.copy(C.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),ge.copy(ze.boundingSphere.center)),ge.applyMatrix4(C.matrixWorld).applyMatrix4(te)),Array.isArray(qe)){let We=ze.groups;for(let it=0,ot=We.length;it<ot;it++){let Je=We[it],vt=qe[Je.materialIndex];vt&&vt.visible&&g.push(C,ze,vt,ie,ge.z,Je)}}else qe.visible&&g.push(C,ze,qe,ie,ge.z,null)}}let Ce=C.children;for(let ze=0,qe=Ce.length;ze<qe;ze++)Pi(Ce[ze],Q,ie,re)}function Ua(C,Q,ie,re){let $=C.opaque,Ce=C.transmissive,ze=C.transparent;p.setupLightsView(ie),Ae===!0&&se.setGlobalState(x.clippingPlanes,ie),re&&ue.viewport(D.copy(re)),$.length>0&&Jo($,Q,ie),Ce.length>0&&Jo(Ce,Q,ie),ze.length>0&&Jo(ze,Q,ie),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Ff(C,Q,ie,re){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[re.id]===void 0&&(p.state.transmissionRenderTarget[re.id]=new qt(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?fn:vi,minFilter:Is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));let Ce=p.state.transmissionRenderTarget[re.id],ze=re.viewport||D;Ce.setSize(ze.z*x.transmissionResolutionScale,ze.w*x.transmissionResolutionScale);let qe=x.getRenderTarget(),We=x.getActiveCubeFace(),it=x.getActiveMipmapLevel();x.setRenderTarget(Ce),x.getClearColor(q),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),Te&&ye.render(ie);let ot=x.toneMapping;x.toneMapping=gi;let Je=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),p.setupLightsView(re),Ae===!0&&se.setGlobalState(x.clippingPlanes,re),Jo(C,ie,re),Ie.updateMultisampleRenderTarget(Ce),Ie.updateRenderTargetMipmap(Ce),he.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Ft=0,jt=Q.length;Ft<jt;Ft++){let Bt=Q[Ft],kt=Bt.object,$e=Bt.geometry,Gt=Bt.material,Tt=Bt.group;if(Gt.side===ht&&kt.layers.test(re.layers)){let On=Gt.side;Gt.side=cn,Gt.needsUpdate=!0,zf(kt,ie,re,$e,Gt,Tt),Gt.side=On,Gt.needsUpdate=!0,vt=!0}}vt===!0&&(Ie.updateMultisampleRenderTarget(Ce),Ie.updateRenderTargetMipmap(Ce))}x.setRenderTarget(qe,We,it),x.setClearColor(q,Y),Je!==void 0&&(re.viewport=Je),x.toneMapping=ot}function Jo(C,Q,ie){let re=Q.isScene===!0?Q.overrideMaterial:null;for(let $=0,Ce=C.length;$<Ce;$++){let ze=C[$],qe=ze.object,We=ze.geometry,it=ze.group,ot=ze.material;ot.allowOverride===!0&&re!==null&&(ot=re),qe.layers.test(ie.layers)&&zf(qe,Q,ie,We,ot,it)}}function zf(C,Q,ie,re,$,Ce){C.onBeforeRender(x,Q,ie,re,$,Ce),C.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(x,Q,ie,re,C,Ce),$.transparent===!0&&$.side===ht&&$.forceSinglePass===!1?($.side=cn,$.needsUpdate=!0,x.renderBufferDirect(ie,Q,re,$,C,Ce),$.side=ei,$.needsUpdate=!0,x.renderBufferDirect(ie,Q,re,$,C,Ce),$.side=ht):x.renderBufferDirect(ie,Q,re,$,C,Ce),C.onAfterRender(x,Q,ie,re,$,Ce)}function Ko(C,Q,ie){Q.isScene!==!0&&(Q=de);let re=we.get(C),$=p.state.lights,Ce=p.state.shadowsArray,ze=$.state.version,qe=W.getParameters(C,$.state,Ce,Q,ie),We=W.getProgramCacheKey(qe),it=re.programs;re.environment=C.isMeshStandardMaterial?Q.environment:null,re.fog=Q.fog,re.envMap=(C.isMeshStandardMaterial?J:He).get(C.envMap||re.environment),re.envMapRotation=re.environment!==null&&C.envMap===null?Q.environmentRotation:C.envMapRotation,it===void 0&&(C.addEventListener("dispose",ce),it=new Map,re.programs=it);let ot=it.get(We);if(ot!==void 0){if(re.currentProgram===ot&&re.lightsStateVersion===ze)return kf(C,qe),ot}else qe.uniforms=W.getUniforms(C),C.onBeforeCompile(qe,x),ot=W.acquireProgram(qe,We),it.set(We,ot),re.uniforms=qe.uniforms;let Je=re.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Je.clippingPlanes=se.uniform),kf(C,qe),re.needsLights=i0(C),re.lightsStateVersion=ze,re.needsLights&&(Je.ambientLightColor.value=$.state.ambient,Je.lightProbe.value=$.state.probe,Je.directionalLights.value=$.state.directional,Je.directionalLightShadows.value=$.state.directionalShadow,Je.spotLights.value=$.state.spot,Je.spotLightShadows.value=$.state.spotShadow,Je.rectAreaLights.value=$.state.rectArea,Je.ltc_1.value=$.state.rectAreaLTC1,Je.ltc_2.value=$.state.rectAreaLTC2,Je.pointLights.value=$.state.point,Je.pointLightShadows.value=$.state.pointShadow,Je.hemisphereLights.value=$.state.hemi,Je.directionalShadowMap.value=$.state.directionalShadowMap,Je.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Je.spotShadowMap.value=$.state.spotShadowMap,Je.spotLightMatrix.value=$.state.spotLightMatrix,Je.spotLightMap.value=$.state.spotLightMap,Je.pointShadowMap.value=$.state.pointShadowMap,Je.pointShadowMatrix.value=$.state.pointShadowMatrix),re.currentProgram=ot,re.uniformsList=null,ot}function Of(C){if(C.uniformsList===null){let Q=C.currentProgram.getUniforms();C.uniformsList=fa.seqWithValue(Q.seq,C.uniforms)}return C.uniformsList}function kf(C,Q){let ie=we.get(C);ie.outputColorSpace=Q.outputColorSpace,ie.batching=Q.batching,ie.batchingColor=Q.batchingColor,ie.instancing=Q.instancing,ie.instancingColor=Q.instancingColor,ie.instancingMorph=Q.instancingMorph,ie.skinning=Q.skinning,ie.morphTargets=Q.morphTargets,ie.morphNormals=Q.morphNormals,ie.morphColors=Q.morphColors,ie.morphTargetsCount=Q.morphTargetsCount,ie.numClippingPlanes=Q.numClippingPlanes,ie.numIntersection=Q.numClipIntersection,ie.vertexAlphas=Q.vertexAlphas,ie.vertexTangents=Q.vertexTangents,ie.toneMapping=Q.toneMapping}function t0(C,Q,ie,re,$){Q.isScene!==!0&&(Q=de),Ie.resetTextureUnits();let Ce=Q.fog,ze=re.isMeshStandardMaterial?Q.environment:null,qe=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ji,We=(re.isMeshStandardMaterial?J:He).get(re.envMap||ze),it=re.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,ot=!!ie.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Je=!!ie.morphAttributes.position,vt=!!ie.morphAttributes.normal,Ft=!!ie.morphAttributes.color,jt=gi;re.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(jt=x.toneMapping);let Bt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,kt=Bt!==void 0?Bt.length:0,$e=we.get(re),Gt=p.state.lights;if(Ae===!0&&(K===!0||C!==T)){let En=C===T&&re.id===S;se.setState(re,C,En)}let Tt=!1;re.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Gt.state.version||$e.outputColorSpace!==qe||$.isBatchedMesh&&$e.batching===!1||!$.isBatchedMesh&&$e.batching===!0||$.isBatchedMesh&&$e.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&$e.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&$e.instancing===!1||!$.isInstancedMesh&&$e.instancing===!0||$.isSkinnedMesh&&$e.skinning===!1||!$.isSkinnedMesh&&$e.skinning===!0||$.isInstancedMesh&&$e.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&$e.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&$e.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&$e.instancingMorph===!1&&$.morphTexture!==null||$e.envMap!==We||re.fog===!0&&$e.fog!==Ce||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==se.numPlanes||$e.numIntersection!==se.numIntersection)||$e.vertexAlphas!==it||$e.vertexTangents!==ot||$e.morphTargets!==Je||$e.morphNormals!==vt||$e.morphColors!==Ft||$e.toneMapping!==jt||$e.morphTargetsCount!==kt)&&(Tt=!0):(Tt=!0,$e.__version=re.version);let On=$e.currentProgram;Tt===!0&&(On=Ko(re,Q,$));let Tr=!1,kn=!1,Na=!1,Wt=On.getUniforms(),Jn=$e.uniforms;if(ue.useProgram(On.program)&&(Tr=!0,kn=!0,Na=!0),re.id!==S&&(S=re.id,kn=!0),Tr||T!==C){ue.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Wt.setValue(F,"projectionMatrix",C.projectionMatrix),Wt.setValue(F,"viewMatrix",C.matrixWorldInverse);let Nn=Wt.map.cameraPosition;Nn!==void 0&&Nn.setValue(F,ae.setFromMatrixPosition(C.matrixWorld)),le.logarithmicDepthBuffer&&Wt.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Wt.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,kn=!0,Na=!0)}if($.isSkinnedMesh){Wt.setOptional(F,$,"bindMatrix"),Wt.setOptional(F,$,"bindMatrixInverse");let En=$.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Wt.setValue(F,"boneTexture",En.boneTexture,Ie))}$.isBatchedMesh&&(Wt.setOptional(F,$,"batchingTexture"),Wt.setValue(F,"batchingTexture",$._matricesTexture,Ie),Wt.setOptional(F,$,"batchingIdTexture"),Wt.setValue(F,"batchingIdTexture",$._indirectTexture,Ie),Wt.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&Wt.setValue(F,"batchingColorTexture",$._colorsTexture,Ie));let Kn=ie.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&ne.update($,ie,On),(kn||$e.receiveShadow!==$.receiveShadow)&&($e.receiveShadow=$.receiveShadow,Wt.setValue(F,"receiveShadow",$.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Jn.envMap.value=We,Jn.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&Q.environment!==null&&(Jn.envMapIntensity.value=Q.environmentIntensity),kn&&(Wt.setValue(F,"toneMappingExposure",x.toneMappingExposure),$e.needsLights&&n0(Jn,Na),Ce&&re.fog===!0&&G.refreshFogUniforms(Jn,Ce),G.refreshMaterialUniforms(Jn,re,U,I,p.state.transmissionRenderTarget[C.id]),fa.upload(F,Of($e),Jn,Ie)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(fa.upload(F,Of($e),Jn,Ie),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Wt.setValue(F,"center",$.center),Wt.setValue(F,"modelViewMatrix",$.modelViewMatrix),Wt.setValue(F,"normalMatrix",$.normalMatrix),Wt.setValue(F,"modelMatrix",$.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let En=re.uniformsGroups;for(let Nn=0,Tu=En.length;Nn<Tu;Nn++){let Xs=En[Nn];Xe.update(Xs,On),Xe.bind(Xs,On)}}return On}function n0(C,Q){C.ambientLightColor.needsUpdate=Q,C.lightProbe.needsUpdate=Q,C.directionalLights.needsUpdate=Q,C.directionalLightShadows.needsUpdate=Q,C.pointLights.needsUpdate=Q,C.pointLightShadows.needsUpdate=Q,C.spotLights.needsUpdate=Q,C.spotLightShadows.needsUpdate=Q,C.rectAreaLights.needsUpdate=Q,C.hemisphereLights.needsUpdate=Q}function i0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,Q,ie){let re=we.get(C);re.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),we.get(C.texture).__webglTexture=Q,we.get(C.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ie,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Q){let ie=we.get(C);ie.__webglFramebuffer=Q,ie.__useDefaultFramebuffer=Q===void 0};let s0=F.createFramebuffer();this.setRenderTarget=function(C,Q=0,ie=0){P=C,w=Q,E=ie;let re=!0,$=null,Ce=!1,ze=!1;if(C){let We=we.get(C);if(We.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(F.FRAMEBUFFER,null),re=!1;else if(We.__webglFramebuffer===void 0)Ie.setupRenderTarget(C);else if(We.__hasExternalTextures)Ie.rebindTextures(C,we.get(C.texture).__webglTexture,we.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Je=C.depthTexture;if(We.__boundDepthTexture!==Je){if(Je!==null&&we.has(Je)&&(C.width!==Je.image.width||C.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(C)}}let it=C.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(ze=!0);let ot=we.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ot[Q])?$=ot[Q][ie]:$=ot[Q],Ce=!0):C.samples>0&&Ie.useMultisampledRTT(C)===!1?$=we.get(C).__webglMultisampledFramebuffer:Array.isArray(ot)?$=ot[ie]:$=ot,D.copy(C.viewport),B.copy(C.scissor),Z=C.scissorTest}else D.copy(N).multiplyScalar(U).floor(),B.copy(X).multiplyScalar(U).floor(),Z=ee;if(ie!==0&&($=s0),ue.bindFramebuffer(F.FRAMEBUFFER,$)&&re&&ue.drawBuffers(C,$),ue.viewport(D),ue.scissor(B),ue.setScissorTest(Z),Ce){let We=we.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Q,We.__webglTexture,ie)}else if(ze){let We=Q;for(let it=0;it<C.textures.length;it++){let ot=we.get(C.textures[it]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+it,ot.__webglTexture,ie,We)}}else if(C!==null&&ie!==0){let We=we.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,We.__webglTexture,ie)}S=-1},this.readRenderTargetPixels=function(C,Q,ie,re,$,Ce,ze,qe=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=we.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(We=We[ze]),We){ue.bindFramebuffer(F.FRAMEBUFFER,We);try{let it=C.textures[qe],ot=it.format,Je=it.type;if(!le.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=C.width-re&&ie>=0&&ie<=C.height-$&&(C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+qe),F.readPixels(Q,ie,re,$,Pe.convert(ot),Pe.convert(Je),Ce))}finally{let it=P!==null?we.get(P).__webglFramebuffer:null;ue.bindFramebuffer(F.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(C,Q,ie,re,$,Ce,ze,qe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=we.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(We=We[ze]),We)if(Q>=0&&Q<=C.width-re&&ie>=0&&ie<=C.height-$){ue.bindFramebuffer(F.FRAMEBUFFER,We);let it=C.textures[qe],ot=it.format,Je=it.type;if(!le.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,vt),F.bufferData(F.PIXEL_PACK_BUFFER,Ce.byteLength,F.STREAM_READ),C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+qe),F.readPixels(Q,ie,re,$,Pe.convert(ot),Pe.convert(Je),0);let Ft=P!==null?we.get(P).__webglFramebuffer:null;ue.bindFramebuffer(F.FRAMEBUFFER,Ft);let jt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await $d(F,jt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,vt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ce),F.deleteBuffer(vt),F.deleteSync(jt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Q=null,ie=0){let re=Math.pow(2,-ie),$=Math.floor(C.image.width*re),Ce=Math.floor(C.image.height*re),ze=Q!==null?Q.x:0,qe=Q!==null?Q.y:0;Ie.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,ie,0,0,ze,qe,$,Ce),ue.unbindTexture()};let r0=F.createFramebuffer(),a0=F.createFramebuffer();this.copyTextureToTexture=function(C,Q,ie=null,re=null,$=0,Ce=null){Ce===null&&($!==0?(jr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=$,$=0):Ce=0);let ze,qe,We,it,ot,Je,vt,Ft,jt,Bt=C.isCompressedTexture?C.mipmaps[Ce]:C.image;if(ie!==null)ze=ie.max.x-ie.min.x,qe=ie.max.y-ie.min.y,We=ie.isBox3?ie.max.z-ie.min.z:1,it=ie.min.x,ot=ie.min.y,Je=ie.isBox3?ie.min.z:0;else{let Kn=Math.pow(2,-$);ze=Math.floor(Bt.width*Kn),qe=Math.floor(Bt.height*Kn),C.isDataArrayTexture?We=Bt.depth:C.isData3DTexture?We=Math.floor(Bt.depth*Kn):We=1,it=0,ot=0,Je=0}re!==null?(vt=re.x,Ft=re.y,jt=re.z):(vt=0,Ft=0,jt=0);let kt=Pe.convert(Q.format),$e=Pe.convert(Q.type),Gt;Q.isData3DTexture?(Ie.setTexture3D(Q,0),Gt=F.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Ie.setTexture2DArray(Q,0),Gt=F.TEXTURE_2D_ARRAY):(Ie.setTexture2D(Q,0),Gt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Q.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Q.unpackAlignment);let Tt=F.getParameter(F.UNPACK_ROW_LENGTH),On=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Tr=F.getParameter(F.UNPACK_SKIP_PIXELS),kn=F.getParameter(F.UNPACK_SKIP_ROWS),Na=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Bt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Bt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,it),F.pixelStorei(F.UNPACK_SKIP_ROWS,ot),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Je);let Wt=C.isDataArrayTexture||C.isData3DTexture,Jn=Q.isDataArrayTexture||Q.isData3DTexture;if(C.isDepthTexture){let Kn=we.get(C),En=we.get(Q),Nn=we.get(Kn.__renderTarget),Tu=we.get(En.__renderTarget);ue.bindFramebuffer(F.READ_FRAMEBUFFER,Nn.__webglFramebuffer),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,Tu.__webglFramebuffer);for(let Xs=0;Xs<We;Xs++)Wt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.get(C).__webglTexture,$,Je+Xs),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.get(Q).__webglTexture,Ce,jt+Xs)),F.blitFramebuffer(it,ot,ze,qe,vt,Ft,ze,qe,F.DEPTH_BUFFER_BIT,F.NEAREST);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||we.has(C)){let Kn=we.get(C),En=we.get(Q);ue.bindFramebuffer(F.READ_FRAMEBUFFER,r0),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,a0);for(let Nn=0;Nn<We;Nn++)Wt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kn.__webglTexture,$,Je+Nn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Kn.__webglTexture,$),Jn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,En.__webglTexture,Ce,jt+Nn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,En.__webglTexture,Ce),$!==0?F.blitFramebuffer(it,ot,ze,qe,vt,Ft,ze,qe,F.COLOR_BUFFER_BIT,F.NEAREST):Jn?F.copyTexSubImage3D(Gt,Ce,vt,Ft,jt+Nn,it,ot,ze,qe):F.copyTexSubImage2D(Gt,Ce,vt,Ft,it,ot,ze,qe);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Jn?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(Gt,Ce,vt,Ft,jt,ze,qe,We,kt,$e,Bt.data):Q.isCompressedArrayTexture?F.compressedTexSubImage3D(Gt,Ce,vt,Ft,jt,ze,qe,We,kt,Bt.data):F.texSubImage3D(Gt,Ce,vt,Ft,jt,ze,qe,We,kt,$e,Bt):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ce,vt,Ft,ze,qe,kt,$e,Bt.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ce,vt,Ft,Bt.width,Bt.height,kt,Bt.data):F.texSubImage2D(F.TEXTURE_2D,Ce,vt,Ft,ze,qe,kt,$e,Bt);F.pixelStorei(F.UNPACK_ROW_LENGTH,Tt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,On),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Tr),F.pixelStorei(F.UNPACK_SKIP_ROWS,kn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Na),Ce===0&&Q.generateMipmaps&&F.generateMipmap(Gt),ue.unbindTexture()},this.initRenderTarget=function(C){we.get(C).__webglFramebuffer===void 0&&Ie.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ie.setTextureCube(C,0):C.isData3DTexture?Ie.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ie.setTexture2DArray(C,0):Ie.setTexture2D(C,0),ue.unbindTexture()},this.resetState=function(){w=0,E=0,P=null,ue.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var ma={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ay=new $i(-1,1,1,-1,0,1),Yh=class extends at{constructor(){super(),this.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Be([0,2,0,0,2,0],2))}},oy=new Yh,Ds=class{constructor(e){this._mesh=new tt(oy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ay)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var nu=class extends Xn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=yi.clone(e.uniforms),this.material=new ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ds(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Io=class extends Xn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},iu=class extends Xn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var su=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new me);this._width=n.width,this._height=n.height,t=new qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nu(ma),this.copyPass.material.blending=mi,this.clock=new _o}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Io!==void 0&&(a instanceof Io?n=!0:a instanceof iu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ru=class extends Xn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Oe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Np={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Oe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Aa=class i extends Xn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new Oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new qt(r,a,{type:fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let f=new qt(r,a,{type:fn});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let m=new qt(r,a,{type:fn});m.texture.name="UnrealBloomPass.v"+c,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}let o=Np;this.highPassUniforms=yi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ft({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new me(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=yi.clone(ma.uniforms),this.blendMaterial=new ft({uniforms:this.copyUniforms,vertexShader:ma.vertexShader,fragmentShader:ma.fragmentShader,blending:Ai,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Oe,this._oldClearAlpha=1,this._basic=new sn,this._fsQuad=new Ds(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new me(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ft({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new ft({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Aa.BlurDirectionX=new me(1,0);Aa.BlurDirectionY=new me(0,1);var Lo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var au=class extends Xn{constructor(){super(),this.uniforms=yi.clone(Lo.uniforms),this.material=new go({name:Lo.name,uniforms:this.uniforms,vertexShader:Lo.vertexShader,fragmentShader:Lo.fragmentShader}),this._fsQuad=new Ds(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Mt.getTransfer(this._outputColorSpace)===Et&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===oc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ra?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===uc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Do=class i extends tt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Kt;let n=this,s=t.color!==void 0?new Oe(t.color):new Oe(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,u=t.multisample!==void 0?t.multisample:4,c=new $n,f=new L,m=new L,d=new L,A=new xt,v=new L(0,0,-1),g=new wt,p=new L,M=new L,y=new wt,x=new xt,_=this.camera,w=new qt(r,a,{samples:u,type:fn}),E=new ft({name:l.name!==void 0?l.name:"unspecified",uniforms:yi.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=w.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=x,this.material=E,this.onBeforeRender=function(P,S,T){if(m.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(T.matrixWorld),A.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(A),p.subVectors(m,d),p.dot(f)>0===!0&&this.forceUpdate===!1)return;p.reflect(f).negate(),p.add(m),A.extractRotation(T.matrixWorld),v.set(0,0,-1),v.applyMatrix4(A),v.add(d),M.subVectors(m,v),M.reflect(f).negate(),M.add(m),_.position.copy(p),_.up.set(0,1,0),_.up.applyMatrix4(A),_.up.reflect(f),_.lookAt(M),_.far=T.far,_.updateMatrixWorld(),_.projectionMatrix.copy(T.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(_.projectionMatrix),x.multiply(_.matrixWorldInverse),x.multiply(n.matrixWorld),c.setFromNormalAndCoplanarPoint(f,m),c.applyMatrix4(_.matrixWorldInverse),g.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let B=_.projectionMatrix;y.x=(Math.sign(g.x)+B.elements[8])/B.elements[0],y.y=(Math.sign(g.y)+B.elements[9])/B.elements[5],y.z=-1,y.w=(1+B.elements[10])/B.elements[14],g.multiplyScalar(2/g.dot(y)),B.elements[2]=g.x,B.elements[6]=g.y,B.elements[10]=g.z+1-o,B.elements[14]=g.w,n.visible=!1;let Z=P.getRenderTarget(),q=P.xr.enabled,Y=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(w),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(S,_),P.xr.enabled=q,P.shadowMap.autoUpdate=Y,P.setRenderTarget(Z);let H=T.viewport;H!==void 0&&P.state.viewport(H),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};Do.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Jh={A:[100,[0,0,0,-2,-8,46,108],[0,0,0,60,108,104,-8],[0,30,0,36,24,74,24]],B:[98,[0,0,0,7.5,-5,7.5,105],[0,0,20,21,92.5,86,92.5,86,50,58,50],[0,0,20,21,50,91,50,91,7.5,21,7.5]],C:[96,[62,62,30,98,92.5,7.5,92.5,7.5,7.5,98,7.5]],D:[100,[0,0,0,7.5,-5,7.5,105],[0,0,34,21,92.5,93,92.5,93,7.5,21,7.5]],E:[90,[58,58,26,94,92.5,7.5,92.5,7.5,7.5,94,7.5],[0,46,0,24,50,82,50]],F:[88,[58,0,22,94,92.5,7.5,92.5,7.5,-5],[0,46,0,24,46,82,46]],G:[100,[62,0,30,98,92.5,7.5,92.5,7.5,7.5,92,7.5,92,44,58,44]],H:[98,[0,0,0,7.5,-5,7.5,105],[0,0,0,91,-5,91,105],[0,46,0,21,50,80,50]],I:[15,[0,0,0,7.5,-5,7.5,105]],J:[72,[0,50,28,65,105,65,7.5,0,7.5]],K:[94,[0,0,0,7.5,-5,7.5,105],[0,0,0,94,108,26,52],[0,0,0,43,54,98,-8]],L:[82,[0,58,22,7.5,105,7.5,7.5,86,7.5]],M:[118,[0,0,26,7.5,-5,7.5,92.5,111,92.5,111,-5],[0,44,0,59,80,59,14]],N:[100,[0,0,0,7.5,-5,7.5,105],[0,0,0,16,110,85,-10],[0,0,0,93,-5,93,105]],O:[104,[0,0,32,74,92.5,7.5,92.5,7.5,7.5,24,7.5],[0,0,32,30,7.5,97,7.5,97,92.5,80,92.5]],P:[94,[0,0,0,7.5,-5,7.5,105],[0,46,24,21,92.5,87,92.5,87,38,21,38]],Q:[104,[0,0,32,74,92.5,7.5,92.5,7.5,7.5,24,7.5],[0,0,32,30,7.5,97,7.5,97,92.5,80,92.5],[0,0,0,62,34,100,-14]],R:[96,[0,0,0,7.5,-5,7.5,105],[0,0,24,21,92.5,87,92.5,87,40,21,40],[0,0,0,54,33,95,-8]],S:[94,[58,58,21,94,92.5,7.5,92.5,7.5,50,87,50,87,7.5,0,7.5]],T:[92,[40,40,0,-2,92.5,94,92.5],[0,0,0,46,79,46,-5]],U:[98,[0,0,30,7.5,105,7.5,7.5,91,7.5,91,105]],V:[98,[0,0,0,-3,108,44,-8],[0,0,0,57,-8,101,108]],W:[118,[0,0,26,7.5,105,7.5,7.5,111,7.5,111,105],[0,44,0,59,20,59,86]],X:[98,[0,0,0,-3,108,101,-8],[0,0,0,101,108,61,62],[0,0,0,37,38,-3,-8]],Y:[96,[0,0,0,-3,108,42,46],[0,0,0,99,108,54,46],[0,0,0,48,36,48,-5]],Z:[94,[46,46,7,0,92.5,86,92.5,8,7.5,96,7.5]],0:[94,[0,0,30,66,92.5,7.5,92.5,7.5,7.5,22,7.5],[0,0,30,28,7.5,87,7.5,87,92.5,72,92.5]],1:[44,[36,0,8,-2,92.5,36.5,92.5,36.5,-5]],2:[90,[50,58,22,2,92.5,83,92.5,83,50,7.5,50,7.5,7.5,92,7.5]],3:[90,[50,50,26,2,92.5,83,92.5,83,7.5,0,7.5],[0,40,0,69,50,20,50]],4:[94,[0,30,16,7.5,105,7.5,34,96,34],[0,0,0,72,72,72,-5]],5:[90,[50,0,3,90,92.5,14,92.5,9,54],[0,50,24,9,54,84,54,84,7.5,0,7.5]],6:[92,[58,0,26,88,92.5,7.5,92.5,7.5,7.5,85,7.5,85,52,22,52]],7:[86,[50,0,14,-2,92.5,80,92.5,36,-8]],8:[94,[0,0,20,52,92.5,14,92.5,14,50,80,50,80,92.5,60,92.5],[0,0,21,40,50,7.5,50,7.5,7.5,87,7.5,87,50,48,50]],9:[92,[58,0,26,4,7.5,85,7.5,85,92.5,7.5,92.5,7.5,48,70,48]],"#":[92,[0,0,0,26,-4,26,104],[0,0,0,64,-4,64,104],[0,0,0,-4,68,94,68],[0,0,0,-4,32,94,32]],"?":[88,[50,0,20,2,92.5,81,92.5,81,50,42,50,42,28],"d",42],".":[14,"d",7],",":[14,"d",7],"'":[14,[0,0,0,7.5,105,7.5,78]],"-":[50,[0,36,0,2,50,48,50]]," ":[44]},ly=(i,e)=>{let t=[],n=i.length/2,s=o=>[i[o*2],i[o*2+1]],r=(o,l)=>{let u=t[t.length-1];(!u||Math.hypot(u[0]-o,u[1]-l)>.4)&&t.push([o,l])};for(let o=0;o<n;o++){let l=s(o);if(!o||o===n-1||!e){r(...l);continue}let u=s(o-1),c=s(o+1),f=Math.hypot(u[0]-l[0],u[1]-l[1]),m=Math.hypot(c[0]-l[0],c[1]-l[1]),d=Math.min(e,f*.5,m*.5),A=[l[0]+(u[0]-l[0])/f*d,l[1]+(u[1]-l[1])/f*d],v=[l[0]+(c[0]-l[0])/m*d,l[1]+(c[1]-l[1])/m*d];for(let g=0;g<=9;g++){let p=g/9,M=1-p,y=.62,x=[A[0]+(l[0]-A[0])*y,A[1]+(l[1]-A[1])*y],_=[v[0]+(l[0]-v[0])*y,v[1]+(l[1]-v[1])*y];r(M*M*M*A[0]+3*M*M*p*x[0]+3*M*p*p*_[0]+p*p*p*v[0],M*M*M*A[1]+3*M*M*p*x[1]+3*M*p*p*_[1]+p*p*p*v[1])}}let a=[t[0]];for(let o=1;o<t.length;o++){let l=t[o-1],u=t[o],c=Math.hypot(u[0]-l[0],u[1]-l[1]),f=Math.ceil(c/9);for(let m=1;m<=f;m++)a.push([l[0]+(u[0]-l[0])*m/f,l[1]+(u[1]-l[1])*m/f])}return a};function Kh(i,e=14,t=.2){let n=Jh[i];if(!n)return[];let s=[],r=(a,o)=>[a+o*t,o];for(let a=1;a<n.length;a++){if(n[a]==="d"){let v=n[++a],g=e*.62;s.push([[r(v,e*1.15),r(v,e*1.15)],[r(v-g,0),r(v+g,0)]]);continue}let[o,l,u,...c]=n[a],f=ly(c,u),m=[0];for(let v=1;v<f.length;v++)m.push(m[v-1]+Math.hypot(f[v][0]-f[v-1][0],f[v][1]-f[v-1][1]));let d=m[m.length-1],A=[];f.forEach(([v,g],p)=>{let M=f[Math.max(0,p-1)],y=f[Math.min(f.length-1,p+1)],x=Math.hypot(y[0]-M[0],y[1]-M[1])||1,_=-(y[1]-M[1])/x,w=(y[0]-M[0])/x,E=Math.min(o?.12+.88*Math.min(1,m[p]/o):1,l?.12+.88*Math.min(1,(d-m[p])/l):1),P=e/2,S=E<1&&Math.abs(w)>.9?(g>50?1:g<50?-1:0)*Math.sign(w):0,T=P*E,D=P*E;S>0?(T=P,D=P*(2*E-1)):S<0&&(D=P,T=P*(2*E-1));let B=(Z,q)=>{let Y=Math.max(0,Math.min(100,q));return Y!==q&&Math.abs(y[1]-M[1])>1&&(Z+=(Y-q)*(y[0]-M[0])/(y[1]-M[1])),r(Z,Y)};A.push([B(v+_*T,g+w*T),B(v-_*D,g-w*D)])}),s.push(A)}return s}var Fp=20;function ga(i){let e=0,t=[];for(let n of String(i).toUpperCase()){let s=Jh[n]||Jh[" "];t.push([n,e]),e+=s[0]+Fp}return{a:t,w:Math.max(0,e-Fp)}}var ns=(i,e)=>ga(i).w*e/100,cy={};function Qh(i,e,t){let n=i+e+"|"+t;return cy[n]||=Kh(i,e,t).map(s=>[...s.map(r=>r[0]),...s.map(r=>r[1]).reverse()])}function is(i,e,t,n,s,r=14,a=.2){let o=s/100;r=Math.round(r*2)/2,i.beginPath();for(let[l,u]of ga(e).a)for(let c of Qh(l,r,a))c.forEach(([f,m],d)=>d?i.lineTo(t+(u+f)*o,n-m*o):i.moveTo(t+(u+f)*o,n-m*o)),i.closePath();i.fill("nonzero")}var D2=(()=>{let i=(v,g=0,p=1)=>v<g?g:v>p?p:v,e=(v,g,p)=>(p=i((p-v)/(g-v)),p*p*(3-2*p)),t=(v,g,p)=>v+(g-v)*p,n=(v,g)=>{let p=Math.sin(v*127.1+g*311.7)*43758.5453;return p-Math.floor(p)},s=[[38,92,116],[126,222,216],[166,180,255],[244,238,255]],r=[[120,6,26],[232,20,46],[255,92,64],[255,232,214]],a=(v,g)=>{g=i(g,0,.9999)*3;let p=g|0,M=g-p,y=v[p],x=v[p+1];return[y[0]+(x[0]-y[0])*M,y[1]+(x[1]-y[1])*M,y[2]+(x[2]-y[2])*M]},o='"Alpus Num","Noto Sans TC",sans-serif',l='Bahnschrift,"Noto Sans TC","Microsoft JhengHei","PingFang TC",sans-serif',u=12,c=Math.PI/3,f=null,m={t:0,wake:1,me:0,gl:0,gr:0,v:27,steer:0,thr:0,brk:0,rev:.5,flap:0,flow:0,beat:0,burst:-1,shT:-1,shD:1,tuck:0,line:null,L:"",R:"",ML:"",MR:"",MA:0};function d(v,g){let p=g.beat,M=.42-1.02*Math.sin(Math.pow(v,.72)*2.25)+.5*v*v*v+.05*Math.sin(g.t*c-v*1.6),y=g.flap-v*1.25,x=Math.sin(y),_=.26-(.42+.62*x)*Math.sin(Math.pow(v,.8)*1.9)+.34*(1-x)*v*v-.05;return[t(M,_,p),(.62*Math.pow(1-v,.75)+.07)*(1-.22*p*x*v)]}function A(v,g,p,M){let y={...m,...M},x=p/2,_=g/2,w=g/2,E=p*.9/u,P=E*1.1547,S=Math.ceil(w/(P/2)),T=y.out;T&&(T.n=0),v.save(),T||(v.fillStyle="#000",v.fillRect(0,0,g,p));let D=String(Math.round(y.v*3.6)),B=y.me>.98?600:300,Z=p*t(.56,.6,y.me),q=t(7,17,y.me);v.textBaseline="alphabetic";let Y=Math.max(ns(D,Z),ns("100",Z)*.9)+Z*.2,H=[[_-Y/2,p*.1,_+Y/2,p*.9,p*.2,y.wake>.5?1:0]],I=[],U=(ae,ge,de,Te,Ve,F,xe,he)=>{if(!ae||xe<=0)return;let le=ns(ae,Ve)+Ve*.2,ue=ge==="l"?de:ge==="r"?de-le:de-le/2;H.push([ge==="l"?-p:ue,Te-Ve*.86,ge==="r"?g+p:ue+le,ge==="c"?Te+Ve*.12:p*2,p*.11,xe]),I.push([ae,ue,Te,Ve,xe,he])},k=y.me>.5?"#ffd9d6":"#dff8f5",V=e(.85,1,y.wake);U(y.L,"l",p*.2,p*.86,p*.15,700,V,k),U(y.R,"r",g-p*.2,p*.86,p*.15,700,V,k);let N=(Y/2+w)/2;U(y.ML,"c",_-N,p*.63,p*.26,700,y.MA,"#fff"),U(y.MR,"c",_+N,p*.63,p*.26,700,y.MA,"#fff");let X=t(1.02,.56,y.tuck)*(1-.05*y.brk),ee=y.line,pe=ee?ee.w:0,Ae=1-pe*.94,K=(Y/2+p*.12)/w;for(let ae=-S;ae<=S;ae++){let ge=_+ae*P/2,de=(ge-_)/w,Te=Math.abs(de),Ve=de<0?-1:1;if(Te>1-.028)continue;let F=i((Te-K*.7)/(X-K*.7)),[xe,he]=d(F,y),le=xe+de*y.steer*.62,ue=Te>X?e(X+.05,X,Te):1,Re=ee?ee.f(de):0,we=ee&&(de+1)/2<=ee.k?1:0,Ie=ee?Math.exp(-(((de+1)/2-ee.k)**2)*900)*(ee.k<.995?1:0):0;for(let He=0;He<u;He++){let J=p*.05+E*(He+.5),R=(J-x)/x,b=n(Math.abs(ae),He),z=ae+He&1,W=(R-le)/he,G=W<0?1+(R-le)/.21:1-W/(2+.9*y.beat*y.rev);G=i(G)*ue;let j=W<0?i(1+(R-le)/.2):i(1-W*.75),ve=((F*10+i(W,0,3)*.55)%1+1)%1,se=W>.12?t(1,.25+.9*e(0,.35,ve)*(1-.35*ve),i((W-.12)*3)):1;G*=t(1,se,.8);let be=.5+.5*Math.sin(Te*26-y.flow*2+He*2.1+b*2)*Math.sin(Te*11-y.flow+He*1.3);G*=t(1,.45+.75*be,i(W*.8)*.8),G=i(G-(b-.5)*.28*(1-j))*Ae;let ye=.18+.5*j*j+.3*(.5+.5*Math.sin(Te*6-y.t*c+R*2+(z?.9:0)))+(z?.07:-.05),ne=.34+.3*se+.42*j,Me=(.14+.1*Math.sin(y.t*c-Te*5+He*.5))*(.5+b*.8);if(G<Me&&(G=Me,ye=.12,ne=.3),ee){let oe=Math.exp(-(((R-Re)/.17)**2))*we*pe;if(oe>G*.6&&(G=Math.max(G,i(oe*1.25)),ye=.45+.4*oe,ne=Math.max(ne*.4,oe)),Ie){let ce=Ie*Math.exp(-(((R-Re)/.45)**2))*pe;G=Math.max(G,ce),ye+=ce*.5,ne=Math.max(ne,ce)}}let ke=1-y.me*(1.02+.1)+(b-.5)*.1,Pe=y.me>0&&(y.me>=1||Te>ke)?1:0;if(y.me>0&&y.me<1){let oe=Math.exp(-(((Te-ke)/.045)**2));G=Math.max(G,oe*.95),ye+=oe*.7,ne=Math.max(ne,oe)}let Se=Ve<0?y.gl:y.gr;if(Se>0&&y.me<1){let oe=e(1-.3*Se-.12,.98,Te)*Se*(.75+.25*Math.sin(y.t*7-Te*24));G=Math.max(G,oe*(.55+.45*b+.2)),ye=Math.max(ye,.35+oe*.55),ne=Math.max(ne,oe)}if(y.beat>0){let oe=i((y.rev*1.12-F)*7)*j*j*y.beat;ye+=oe*.42,ne=Math.max(ne,oe)}if(y.shT>=0&&y.shT<.5){let oe=y.shT/.42,ce=Math.exp(-(((Te-(y.shD>0?oe:1-oe))/.07)**2))*(1-y.shT/.5);G=Math.max(G,ce*i(.35+j)),ye+=ce*.6,ne=Math.max(ne,ce)}if(y.burst>=0&&y.burst<1.1){let oe=Math.exp(-(((Te-y.burst*1.35)/.13)**2))*(1-y.burst/1.1);G=Math.max(G,oe),ye+=oe*.8,ne=Math.max(ne,oe)}if(y.wake<1){let oe=y.wake*1.3-Te+(b-.5)*.16,ce=i(oe*6),Ne=Math.exp(-((oe/.07)**2));G=Math.max(G*ce,Ne*.9),ye+=Ne*.6,ne=Math.max(ne*ce,Ne)}for(let oe of H){let ce=Math.max(oe[0]-ge,ge-oe[2],0),Ne=Math.max(oe[1]-J,J-oe[3],0),Qe=e(0,oe[4],Math.hypot(ce,Ne)-E*.3);G*=1-(1-Qe)*oe[5]}if(G<.07)continue;G=i(G,0,1);let Xe=a(Pe?r:s,ye),O=E*.655*Math.sqrt(G)*.94,fe=J+(z?1:-1)*E/6,Ee=i(ne*1.1,.12,1);if(T){let oe=z?-1:1,ce=Xe[0]*Ee,Ne=Xe[1]*Ee,Qe=Xe[2]*Ee;if(T.tri(ge,fe+oe*O,ge+O*.866,fe-oe*O*.5,ge-O*.866,fe-oe*O*.5,ce,Ne,Qe),G>.5&&E>16){let St=.05+.16*j*n(ae,He+40);T.tri(ge,fe+oe*O,ge+O*.866,fe-oe*O*.5,ge,fe,ce+(255-ce)*St,Ne+(255-Ne)*St,Qe+(255-Qe)*St)}continue}v.fillStyle=`rgb(${Xe[0]*Ee|0},${Xe[1]*Ee|0},${Xe[2]*Ee|0})`;let Ue=z?-1:1;v.beginPath(),v.moveTo(ge,fe+Ue*O),v.lineTo(ge+O*.866,fe-Ue*O*.5),v.lineTo(ge-O*.866,fe-Ue*O*.5),v.closePath(),v.fill(),G>.5&&E>16&&(v.fillStyle=`rgba(255,255,255,${(.05+.16*j*n(ae,He+40)).toFixed(3)})`,v.beginPath(),v.moveTo(ge,fe+Ue*O),v.lineTo(ge+O*.866,fe-Ue*O*.5),v.lineTo(ge,fe),v.closePath(),v.fill())}}if(T){let ae=y.burst>=0?Math.exp(-y.burst*3):0,ge=[D,y.wake,y.me,ae>.02?ae.toFixed(2):0,I.map(de=>de[0]+de[4])].join("|");if(T.text=ge!==T.key,!T.text){v.restore();return}T.key=ge,v.clearRect(0,0,g,p)}if(!T){let ae=Math.max(8,g/16|0),ge=Math.max(2,p/16|0);f=f||document.createElement("canvas"),(f.width!==ae||f.height!==ge)&&(f.width=ae,f.height=ge);let de=f.getContext("2d");de.globalCompositeOperation="copy",de.imageSmoothingQuality="high",de.drawImage(v.canvas,0,0,v.canvas.width,v.canvas.height,0,0,ae,ge),v.globalCompositeOperation="lighter",v.globalAlpha=.34,v.imageSmoothingQuality="high",v.drawImage(f,0,0,g,p),v.globalAlpha=1,v.globalCompositeOperation="source-over"}let te=e(.45,.8,y.wake);if(te>0){v.save(),v.translate(_,p*.815),v.globalAlpha=te;let ae=y.burst>=0?Math.exp(-y.burst*3):0;ae>.02&&(v.shadowColor="#ff5a5a",v.shadowBlur=p*.5*ae*(v.getTransform().a||1)),v.fillStyle="#fff",is(v,D,-ns(D,Z)/2-Z*.1,-p*.015,Z,q),v.restore()}v.textAlign="left";for(let[ae,ge,de,Te,Ve,F]of I)v.globalAlpha=Ve,v.fillStyle=F,is(v,ae,ge,de,Te,14);v.restore()}return{draw:A,ratio:7.84,sm:e,cl:i,mx:t}})();var ss={ext:{name:"Body",zh:"\u6574\u8ECA",pos:[4.3,.62,-4.415],tgt:[0,.04,.235],fov:28,reveal:0,spin:.075,air:1,min:3.2},show:{pos:[4.7,.74,-3.865],tgt:[0,.67,.235],fov:33,reveal:0,spin:.2,air:0,min:5,max:1.56},sky:{pos:[6.6,.76,-3.165],tgt:[0,.41,.235],fov:32,reveal:1,flock:1,air:0,min:3},side:{pos:[7.6,.45,.235],tgt:[0,.4,.235],fov:31,reveal:0,air:1,min:3.2,go:1,drift:.1},end:{pos:[3.45,.17,6.285],tgt:[0,.38,.235],fov:31,reveal:0,air:0,min:3.2,go:1,tail:1},front:{pos:[2.9,.18,-3.1],tgt:[.45,-.04,-1.05],fov:27,reveal:0,air:.7,min:1.6},rear:{pos:[-3.9,.75,4.785],tgt:[0,.05,.235],fov:28,reveal:0,air:1,min:3.2},open:{park:1,pos:[3.15,2.15,-2.9],tgt:[0,.02,.235],fov:32,reveal:1,flock:.06,min:1.4,max:1.45},int:{park:1,name:"Cabin",zh:"\u5EA7\u8259",pos:[2.05,1.95,-1.95],tgt:[0,.08,.235],fov:32,reveal:1,spin:.05,min:.7,max:1.45},eye:{name:"Driver",zh:"\u99D5\u99DB\u8996\u89D2",pos:[0,.53,.6],tgt:[0,.405,-.4],fov:50,reveal:1,eye:1,wheel:1},strip:{name:"Strip",zh:"\u65B9\u5411\u76E4\u87A2\u5E55",pos:[0,.415,.375],tgt:[0,.347,.03],fov:29,reveal:1,close:1,yoke:1,wheel:0,sway:.2,min:.12,max:1.6,far:.56,yaw:.9},grip:{pos:[0,.452,.5],tgt:[0,.345,.02],fov:40,reveal:1,close:1,yoke:1,wheel:0,sway:.14,min:.12,max:1.4,far:.6,yaw:.9},bone:{park:1,drift:.05,name:"Bone",zh:"\u4E2D\u592E\u9AA8\u67B6",pos:[.62,.86,.12],tgt:[0,.27,-.4],fov:36,reveal:1,close:1,min:.25,max:1.22,far:1.15,yaw:1.15},blur:{pos:[3.55,.16,-2.05],tgt:[.8,-.15,-1],fov:26,reveal:0,air:.7,min:1.4,go:1,drift:.07},dyn:{pos:[-2.7,.62,5.3],tgt:[-.05,0,1.35],fov:30,reveal:0,air:.4,min:1.8},flow:{pos:[3.35,.3,3.15],tgt:[.55,.04,1.4],fov:27,reveal:0,air:1,min:1.6},size:{pos:[6.1,3.5,-5.6],tgt:[.18,-.42,.02],fov:31,reveal:0,min:4},tour:{pos:[.04,.398,-.575],tgt:[.002,.35,-.7],fov:28,reveal:1,close:1,min:.05,max:1},pod:{pos:[.46,.6,-1.1],tgt:[0,.345,-.8],fov:32,reveal:1,close:1,min:.15,max:1.6},clock:{drift:.05,name:"Tourbillon",zh:"\u9640\u98DB\u8F2A",pos:[.098,.404,-.505],tgt:[-.01,.354,-.712],fov:27,reveal:1,close:1,min:.15,max:1.5,far:.45,yaw:1.1},bay:{park:1,drift:.045,name:"Bay",zh:"\u5F8C\u7F6E\u7269\u5340",path:1,pos:[.66,.98,1.02],tgt:[-.03,-.1,.87],fov:36,reveal:1,close:1,min:.35,max:1.5}},Ct=[{n:"Why drive",sec:"Exterior",view:"sky",dark:1,intro:1,beat:!1,h:"Why still drive?",cls:"big",z:`\u81EA\u52D5\u99D5\u99DB\u6210\u70BA\u65E5\u5E38\uFF0C\u79FB\u52D5\u4E0D\u518D\u9700\u8981\u99D5\u99DB\u6280\u8853\u3002
\u4F46\u662F\u4EBA\u4ECD\u7136\u70BA\u4E86\u65C5\u884C / \u63A2\u7D22 / \u64CD\u63A7 / \u9AD4\u9A57
\u800C\u4E3B\u52D5\u99D5\u99DB\u3002`,film:{t:12,d:2.6,a:[-.16,.1],p:[.02,-.04],z:[1.06,.9]}},{n:"Alpus",view:"side",beat:!1,d:4.6,logo:1,h:"",cls:"slogan",z:"\u56DE\u6B78\u8207\u9053\u8DEF\u7684\u5C0D\u8A71",film:{t:6.4,d:2.6,a:[-.16,.12],p:[.02,-.02],z:[1.02,.94]}},{n:"Exterior",view:"ext",beat:!1,d:4,chips:1,h:"EXTERIOR",cls:"sec",z:`\u7531\u96E8\u71D5\u7FC5\u8180\u70BA\u51FA\u767C\uFF0C\u6574\u9AD4\u59FF\u614B\u5411\u5F8C\u5C55\u7FC5\uFF0C
\u5411\u524D\u4E2D\u5FC3\u6536\u675F\u7684\u6D41\u7DDA\u8207\u76F4\u7DDA\u5171\u4EAB\u8996\u89BA\uFF0C
\u5404\u7A2E\u65B9\u5411\u5448\u73FE\u4E0D\u540C\u6548\u679C\u3002`,film:{t:8.2,d:2.4,a:[.22,-.3],p:[.02,-.1],z:[1.07,.99]}},{n:"Blurry",view:"blur",beat:!1,d:3,h:"Blurry",film:{t:2.8,cut:1,a:[.22,-.16],p:[0,-.03],z:[1.1,.9]}},{n:"Dynamism",view:"dyn",beat:!1,d:4.2,h:"Dynamism",film:{t:2.6,cut:1,a:[-.26,.14],p:[-.1,.04],z:[1.08,.92]}},{n:"Flow",view:"flow",beat:!1,d:3.8,h:"Flow",film:{t:2.6,cut:1,a:[-.24,.16],p:[.02,-.06],z:[.92,1.06]}},{n:"Interior",sec:"Interior",view:"open",beat:!1,d:3.4,h:"INTERIOR",cls:"sec",z:`\u53D6\u81EA\u96E8\u71D5\u5C55\u7FC5\u7684\u8F2A\u5ED3\uFF0C
\u4EE5\u6D41\u7DDA\u7FFC\u9762\u67B6\u69CB\u51FA\u7684\u55AE\u5EA7\u5EA7\u8259\u3002`,film:{t:5.8,d:2.7,a:[.3,-.24],p:[-.06,.06],z:[1.1,.86]}},{n:"Apus",view:"bone",beat:!1,d:3,h:"Apus",z:`Apus\uFF0C\u4E00\u5207\u81EA\u7531\u7684\u8C61\u5FB5\u3002
\u64C1\u6709\u9CE5\u9AA8\u822C\u7684\u8F15\u76C8\uFF0C\u53C8\u6709\u6A5F\u68B0\u822C\u7684\u7CBE\u5BC6`,film:{t:4.4,cut:1,a:[-.34,.22],p:[-.08,.04],z:[1.08,.88]}},{n:"Tourbillon",view:"clock",beat:!1,flip:1,d:2.6,h:"Tourbillon",z:`\u628A\u9762\u76E4\u6316\u7A7A\uFF0C\u9F52\u8F2A\u76F4\u63A5\u9732\u51FA\u4F86
\u5E73\u5E38\u770B\u6642\u9593\uFF0C\u5207\u5230 Beat \u5C31\u770B\u8ECA\u901F`,film:{t:8,cut:1,a:[.22,-.18],p:[-.05,.03],z:[1.2,.92]}},{n:"Bay",view:"bay",beat:!1,d:3.6,h:"Bay",z:`\u53EF\u62C6\u5F0F\u5F8C\u9694\u677F\uFF0C
\u96A8\u7F6E\u7269\u9700\u6C42\u5207\u63DB\u5EA7\u8259\u683C\u5C40\u3002`,film:{t:7,cut:1,a:[0,0],p:[0,0],z:[1,1]}},{n:"Roadtrip",view:"eye",beat:!1,d:3.2,h:"Roadtrip",z:`\u4E00\u6BB5\u5047\u671F / \u4E00\u6BB5\u9053\u8DEF
\u771F\u6B63\u7684\u653E\u9B06 \u4F86\u81EA\u611F\u5B98\u7684\u9AD4\u9A57
\u9053\u8DEF\u7684\u56DE\u994B\u8207\u7A97\u5916\u7684\u98A8\u666F`,z2:`\u624B\u653E\u5728\u6276\u624B\u4E0A\u6ED1\u4E00\u4E0B
\u5C31\u80FD\u8ABF\u97F3\u6A02\u3001\u6EAB\u5EA6\u548C\u71C8\u5149`,film:{t:10.6,own:1,cut:1,a:[0,0],p:[.012,-.012],z:[1.05,.97]}},{n:"Glide",sec:"Wheel",view:"strip",own:1,beat:!1,d:3.2,h:"Glide",z:`\u8ECA\u5B50\u81EA\u5DF1\u958B
\u65B9\u5411\u76E4\u7684\u87A2\u5E55\u6703\u9000\u6210\u900F\u660E`,film:{t:6,d:2.4,a:[.14,-.1],p:[0,0],z:[1.06,.96]}},{n:"Wheel",view:"grip",own:1,beat:!0,d:2.2,wait:500,h:"WHEEL",cls:"sec",z:`\u63E1\u628A\u5E73\u6642\u6536\u7D0D\u65BC\u4E2D\u63A7\u4E0B\u65B9\uFF0C
\u4F9D\u99D5\u99DB\u9700\u6C42\u81EA\u7531\u6536\u5408
\u5C07\u6CB9\u9580\u8207\u524E\u8ECA\u6574\u5408\u5728\u65B9\u5411\u76E4\u4E0A\uFF0C\u64CD\u4F5C\u66F4\u76F4\u89BA\u3002`,film:{t:7.9,d:2.4,wait:500,a:[-.1,.08],p:[-.02,.02],z:[1.02,.94]}},{n:"Beat",view:"strip",own:1,beat:!0,d:2.4,h:"Beat",z:`\u624B\u8F49\u9336\u4E0D\u8F49\uFF0C
\u5E6B\u52A9\u99D5\u99DB\u5FEB\u901F\u9396\u5B9A\u65B9\u5411\u76E4\u8F49\u5411\u65B9\u4F4D\u3002`,film:{t:10.8,d:1.8,a:[.08,-.2],p:[0,-.05],z:[.92,1.02]}},{n:"Alpus",view:"end",beat:!0,d:4,logo:1,h:"",cls:"slogan",z:"\u56DE\u6B78\u8207\u9053\u8DEF\u7684\u5C0D\u8A71",film:{t:16.5,own:1,cut:1,a:[0,0],p:[0,0],z:[1,1]}}];function zp(i,e,t=22e3){let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*4),a=7,o=()=>(a=a*16807%2147483647,a/2147483647),l=0,u=i.length>3?[.6,.16,.12,.12]:i.length>2?[.68,.18,.14]:[.86,.14],c=new Float32Array(t);i.forEach((A,v)=>{let g=A.name.startsWith("roof")?1:0,p=A.geometry,M=p.attributes.position,y=p.attributes.normal,x=p.attributes.aAO,_=p.index.array,w=_.length/3,E=new Float32Array(w),P=0;for(let T=0;T<w;T++){let D=_[T*3],B=_[T*3+1],Z=_[T*3+2],q=M.getX(B)-M.getX(D),Y=M.getY(B)-M.getY(D),H=M.getZ(B)-M.getZ(D),I=M.getX(Z)-M.getX(D),U=M.getY(Z)-M.getY(D),k=M.getZ(Z)-M.getZ(D),V=Math.hypot(Y*k-H*U,H*I-q*k,q*U-Y*I);P+=x.getX(D)>.22?V:0,E[T]=P}let S=v===i.length-1?t:Math.min(t,l+Math.round(t*u[v]));for(;l<S;l++){c[l]=g;let T=o()*P,D=0,B=w-1;for(;D<B;){let U=D+B>>1;E[U]<T?D=U+1:B=U}let Z=o(),q=o();Z+q>1&&(Z=1-Z,q=1-q);let Y=1-Z-q,H=[_[D*3],_[D*3+1],_[D*3+2]],I=(U,k)=>U[k](H[0])*Y+U[k](H[1])*Z+U[k](H[2])*q;n[l*3]=I(M,"getX"),n[l*3+1]=I(M,"getY"),n[l*3+2]=I(M,"getZ"),s[l*3]=I(y,"getX"),s[l*3+1]=I(y,"getY"),s[l*3+2]=I(y,"getZ")}});for(let A=0;A<t*4;A++)r[A]=o();let f=new Rs;f.setAttribute("position",new Be([0,0,-.3,-1,0,.34,0,0,.06,1,0,.34],3)),f.setIndex([0,1,2,0,2,3]),f.setAttribute("aT",new Pn(n,3)),f.setAttribute("aN",new Pn(s,3)),f.setAttribute("aR",new Pn(r,4)),f.setAttribute("aF",new Pn(c,1)),f.instanceCount=t;let m=new ft({side:ht,uniforms:{...e,uLo:{value:2},uWhole:{value:0},uFree:{value:1},uC:{value:new L}},vertexShader:`attribute vec3 aT,aN;attribute vec4 aR;attribute float aF;uniform float uWhole;uniform float uT,uLo,uFree,uMe,uFlap;varying float vK,vS;varying vec3 vN2;
    vec3 fl(float t){float a=aR.x*6.2832,z=aR.y*2.-1.,q=pow(aR.z,.45);vec3 p=vec3(cos(a)*sqrt(1.-z*z),z,sin(a)*sqrt(1.-z*z))*q*vec3(1.9,.72,2.5);
      p+=.85*sin(p.yzx*1.25+vec3(.62,.83,.51)*t+vec3(0.,1.7,3.1));p+=.36*sin(p.zxy*2.4-vec3(.9,.6,1.1)*t);float w=t*.32+p.y*.35;p.xz=mat2(cos(w),-sin(w),sin(w),cos(w))*p.xz;
      return p*vec3(1.,.62,1.)+vec3(.5*sin(t*.31),.82+.18*sin(t*.47),.5*cos(t*.27));}
    void main(){float d=(aT.z+2.05)/4.6-abs(aT.x)*.22+aT.y*.10,e=d-uLo+(aR.w-.5)*.16;
      float k=smoothstep(-.50,-.05,e);vK=k;float t=uT*.62+aR.w*.05;vec3 a=fl(t),b=fl(t+.03);
      vec3 ff=normalize(b-a+1e-5);vec3 lf=normalize(vec3(0.,.02,-1.)-aN*dot(vec3(0.,.02,-1.),aN)+1e-4);
      float pz=clamp(abs(aT.z-.15)/2.35,0.,1.),pk=uMe*1.16-pz,bump=exp(-pow((pk-.06)/.055,2.))*step(.01,uMe)*step(uMe,.995)*(.35+.65*aR.x)*step(.45,aR.y);
      vec3 c=mix(a,aT+aN*(.012+.20*bump),k);c+=vec3(sin(k*3.1416)*.5*(aR.x-.5),sin(k*3.1416)*.45*aR.y,sin(k*3.1416)*.7);
      vec3 f=normalize(mix(ff,lf,smoothstep(.55,1.,k))),up=normalize(mix(vec3(0.,1.,0.),aN,smoothstep(.55,1.,k))+.001),r=normalize(cross(f,up));up=cross(r,f);
      float fp=sin(uT*(9.+7.*aR.x)+aR.y*40.)*.5*(1.-k)+bump*.9*sin(uFlap*3.+aR.x*9.);
      float sz=mix(.030+.026*aR.x,.034,k)*mix(min(1.,uFree*3.)*step(fract(aR.w*37.),uFree),1.,smoothstep(.22,.62,k))*(1.-smoothstep(.02,.16,e))+.045*bump;sz*=mix(aF,1.,smoothstep(.25,.6,uWhole));
      vec3 q=position*sz;q.y+=abs(position.x)*fp*sz;vec3 w=c+r*q.x+up*q.y-f*q.z;vS=sz;vN2=up;gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);if(sz<.0015)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:"uniform vec3 uAcc;uniform float uMe;varying float vK;varying vec3 vN2;void main(){float l=.35+.65*abs(vN2.y);vec3 c=mix(vec3(.68,.67,.68)*l,uAcc*1.25,smoothstep(.15,.8,vK)*.8);c=mix(c,uAcc*1.9,step(.99,vK)*step(.01,uMe));gl_FragColor=vec4(c,1.);}"}),d=new tt(f,m);return d.frustumCulled=!1,d}function Op(i,e){let n=new rt,s=e.map(([r,a,o])=>{let l=[],u=[],c=[],{a:f,w:m}=ga(r),d=1/100,A=0;for(let[M,y]of f)for(let x of Kh(M,a)){let _=l.length/3,w=Math.abs(Math.sin(++A*78.23)*43758.5)%1;x.forEach((E,P)=>{for(let S of[0,1])l.push((y+E[S][0]-m/2-10)*d,(E[S][1]-50)*d,0),u.push(P/(x.length-1),w,(y+E[0][0])/m,S);if(P){let S=_+P*2;c.push(S-2,S-1,S,S-1,S+1,S)}})}let v=new at;v.setAttribute("position",new Be(l,3)),v.setAttribute("aS",new Be(u,4)),v.setIndex(c);let g=new ft({transparent:!0,depthWrite:!1,side:ht,uniforms:{...i,uAcc:{value:new Oe(o).convertSRGBToLinear().multiplyScalar(1)},uO:{value:0},uDir:{value:1}},vertexShader:`attribute vec4 aS;uniform float uO,uDir,uT,uFlap,uMe;varying float vK,vE,vH;void main(){float k=clamp(uO*1.9-aS.z*.6-aS.y*.3,0.,1.);k=1.-pow(1.-k,4.);vK=k;vE=aS.x;vH=aS.y;vec3 p=position;float o=1.-k;
        p.x+=o*uDir*(1.3+aS.y*1.6);p.y+=o*(aS.y-.35)*1.1;p.z+=o*(aS.y*2.6-.6)+(aS.y-.5)*.10;
        float ph=mix(uT*1.1,uFlap,uMe)-aS.z*4.5;p.z+=sin(ph+aS.x)*mix(.02,.085,uMe)*aS.x;p.y+=sin(ph)*mix(.004,.016,uMe);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:"uniform vec3 uAcc;uniform float uT,uFlap,uMe;varying float vK,vE,vH;void main(){float sh=.5+.5*sin(mix(uT*.9,uFlap,uMe)-vE*2.4-vH*2.);vec3 c=uAcc*mix(.42,1.05,smoothstep(0.,1.,vE*.6+sh*.5));gl_FragColor=vec4(c,smoothstep(.1,.75,vK));}"}),p=new tt(v,g);return p.renderOrder=1,p.frustumCulled=!1,p.visible=!1,n.add(p),g});return n.userData={H:1,set(r,a){let o=!1;s.forEach((l,u)=>{let c=u===r,f=l.uniforms;f.uDir.value=c||f.uDir.value>0&&f.uO.value<=0?1:-1,f.uO.value=Math.max(0,Math.min(1,f.uO.value+(c?a/1.9:-a/.9))),n.children[u].visible=f.uO.value>.002,o=o||f.uO.value>.002}),n.visible=o}},n}function kp(i,e){let t=new xo().load(e);t.anisotropy=8;let n=5.7,s=n*960/1680,r=new ft({transparent:!0,depthWrite:!1,side:ht,uniforms:{map:{value:t},uO:{value:0},uT:i.uT},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D map;uniform float uO,uT;varying vec2 v;void main(){float a=texture2D(map,v).a,w=max(fwidth(a)*.7,.02);a=smoothstep(.5-w,.5+w,a);float k=v.x+(v.y-.5)*.22;a*=smoothstep(0.,.10,uO*1.42-.16-k);float s=fract(uT*.07)*2.6-.5;float g=exp(-pow((k-s)*6.,2.));gl_FragColor=vec4(vec3(.86,.006,.026)*(.92+.55*g),a);}"}),a=new tt(new xn(n,s),r);return a.renderOrder=1,a.visible=!1,a.userData={h:s,set(o,l){let u=r.uniforms.uO;u.value=Math.max(0,Math.min(1,u.value+(o?l/2.2:-l/.7))),a.visible=u.value>.002}},a}function Bp(i,e){let t=i.getContext("2d"),n=0,s=0,r=0,a=(e-1)/2,o=new Float32Array(e);return{hit:l=>Math.max(0,Math.min(e-1,Math.round((l/i.clientWidth-.5)/(.423/a)+a))),draw(l){let u=devicePixelRatio||1,c=i.clientWidth,f=i.clientHeight;(c!==n||f!==s||u!==r)&&(i.width=c*u,i.height=f*u,n=c,s=f,r=u),t.setTransform(u,0,0,u,0,0),t.clearRect(0,0,c,f);let m=Math.max(.8,c/420),d=f/2;t.lineCap="butt";for(let A=0;A<e;A++){let v=Math.max(0,1-Math.abs(A-l.at));o[A]+=(v-o[A])*.2;let g=o[A],p=A<=l.at+.02,M=c/2+(A-a)*.423/a*c,y=(5+9*g+1.6*l.me*Math.sin(l.flap-Math.abs(A-a)*.5))*m;t.strokeStyle=p?l.col:"#fff",t.globalAlpha=g>.02?.6+.4*g:p?.75:.34,t.lineWidth=(1.1+1.1*g)*m,t.beginPath(),t.moveTo(M-y*.5,d+y),t.lineTo(M+y*.5,d-y),t.stroke()}t.globalAlpha=1}}}var Hp="data:image/png;base64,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";var uy=Math.PI/180,dt=(i,e,t,n,s,r)=>{let a=Math.max(3,Math.ceil(Math.abs(r-s)/11)),o=[];for(let l=0;l<=a;l++){let u=(s+(r-s)*l/a)*uy;o.push([i+t*Math.cos(u),e+n*Math.sin(u)])}return o},_e=(...i)=>{let e=[];for(let t=0;t<i.length;t+=2)e.push([i[t],i[t+1]]);return e},Pt=(...i)=>i.flat();function hy(i){let e=i.filter((c,f)=>!f||Math.hypot(c[0]-i[f-1][0],c[1]-i[f-1][1])>.05),t=e.length,n=Math.hypot(e[0][0]-e[t-1][0],e[0][1]-e[t-1][1])<.1&&t>4,s=c=>c.toFixed(1),r=c=>s(c[0])+" "+s(-c[1]),a=c=>{let f=e[c],m=e[c+1],d=Math.hypot(m[0]-f[0],m[1]-f[1]);return[(m[0]-f[0])/d,(m[1]-f[1])/d]},o=(c,f)=>{let m=c>0?a(c-1):a(n?t-2:0),d=c<t-1?a(c):a(n?0:t-2),A=-(m[1]+d[1]),v=m[0]+d[0],g=Math.hypot(A,v)||1;A/=g,v/=g;let p=Math.max(.42,A*-d[1]+v*d[0]);return[e[c][0]+A*2.85*f/p,e[c][1]+v*2.85*f/p]},l=[],u=[];for(let c=0;c<t;c++)l.push(o(c,1)),u.push(o(c,-1));return n?"M"+l.slice(0,-1).map(r).join("L")+"ZM"+u.slice(0,-1).reverse().map(r).join("L")+"Z":"M"+l.map(r).join("L")+`A${2.85} ${2.85} 0 0 1 ${r(u[t-1])}L`+u.slice(0,-1).reverse().map(r).join("L")+`A${2.85} ${2.85} 0 0 1 ${r(l[0])}Z`}var fy=i=>{let e=i.filter((s,r)=>!r||Math.hypot(s[0]-i[r-1][0],s[1]-i[r-1][1])>.05),t=[],n=0;for(let s=1;s<e.length-1;s++){let r=Math.atan2(e[s][1]-e[s-1][1],e[s][0]-e[s-1][0])-Math.atan2(e[s+1][1]-e[s][1],e[s+1][0]-e[s][0]);Math.abs(Math.atan2(Math.sin(r),Math.cos(r)))>1.75&&(t.push(e.slice(n,s+1)),n=s)}return t.push(e.slice(n)),t},$h={},Fe=(i,e,...t)=>{$h[i]=[+(e+31).toFixed(1),t.flatMap(fy).map(n=>hy(n.map(([s,r])=>[s+15.5,r]))).join("")]},fr=(i,e)=>_e(i,e,i,e+3.5),bn=(i,e,t,n,s)=>Pt(dt(i,n-s,e,s,0,180),dt(i,t+s,e,s,180,360),_e(i+e,n-s));Fe("A",62,_e(0,0,31,100,62,0),_e(10.5,34,51.5,34));Fe("B",54,Pt(_e(0,53,0,100,29,100),dt(29,76.5,22,23.5,90,-90),_e(0,53)),Pt(_e(0,53,0,0,28,0),dt(28,26.5,26,26.5,-90,90)));Fe("C",58,Pt(dt(30,69,30,31,28,180),dt(30,31,30,31,180,332)));Fe("D",58,Pt(_e(0,0,0,100,22,100),dt(22,64,36,36,90,0),dt(22,36,36,36,0,-90),_e(0,0,0,4)));Fe("E",48,_e(48,100,0,100,0,0,48,0),_e(0,53,40,53));Fe("F",46,_e(46,100,0,100,0,0),_e(0,53,38,53));Fe("G",60,Pt(dt(30,69,30,31,28,180),dt(30,31,30,31,180,360),_e(60,48,34,48)));Fe("H",56,_e(0,0,0,100),_e(56,0,56,100),_e(0,53,56,53));Fe("I",0,_e(0,0,0,100));Fe("J",38,Pt(_e(38,100,38,24),dt(19,22,19,22,0,-165)));Fe("K",52,_e(0,0,0,100),_e(50,100,0,40),_e(17,60,52,0));Fe("L",44,_e(0,100,0,0,44,0));Fe("M",68,_e(0,0,0,100,34,36,68,100,68,0));Fe("N",56,_e(0,0,0,100,56,0,56,100));Fe("O",60,bn(30,30,0,100,31));Fe("P",52,Pt(_e(0,0,0,100,28,100),dt(28,73,24,27,90,-90),_e(0,46)));Fe("Q",60,bn(30,30,0,100,31),_e(37,21,62,-4));Fe("R",54,Pt(_e(0,0,0,100,28,100),dt(28,74,24,26,90,-90),_e(0,48)),_e(28,48,54,0));Fe("S",54,Pt(dt(27,75,25,25,24,270),dt(27,25,27,25,90,-156)));Fe("T",56,_e(0,100,56,100),_e(28,100,28,0));Fe("U",56,Pt(_e(0,100,0,28),dt(28,28,28,28,180,360),_e(56,100)));Fe("V",58,_e(0,100,29,0,58,100));Fe("W",82,_e(0,100,20,0,41,84,62,0,82,100));Fe("X",56,_e(0,100,56,0),_e(56,100,0,0));Fe("Y",56,_e(0,100,28,48,56,100),_e(28,48,28,0));Fe("Z",54,_e(0,100,54,100,0,0,54,0));Fe("a",44,bn(22,22,0,70,24),_e(44,70,44,0));Fe("b",44,_e(0,100,0,0),bn(22,22,0,70,24));Fe("c",42,Pt(dt(22,46,22,24,32,180),dt(22,24,22,24,180,328)));Fe("d",44,_e(44,100,44,0),bn(22,22,0,70,24));Fe("e",44,Pt(_e(0,37,44,37,44,46),dt(22,46,22,24,0,180),dt(22,24,22,24,180,325)));Fe("f",26,Pt(dt(24,86,14,14,75,180),_e(10,0)),_e(0,70,26,70));Fe("g",44,bn(22,22,0,70,24),Pt(_e(44,70,44,-8),dt(22,-8,22,22,0,-150)));Fe("h",42,_e(0,0,0,100),Pt(_e(0,46),dt(21,47,21,23,180,0),_e(42,0)));Fe("i",0,_e(0,0,0,70),fr(0,91));Fe("j",14,Pt(_e(14,70,14,-16),dt(0,-16,14,14,0,-80)),fr(14,91));Fe("k",38,_e(0,0,0,100),_e(36,70,0,28),_e(13,43,38,0));Fe("l",0,_e(0,0,0,100));Fe("m",68,_e(0,0,0,70),Pt(_e(0,50),dt(17,52,17,18,180,0),_e(34,0)),Pt(_e(34,50),dt(51,52,17,18,180,0),_e(68,0)));Fe("n",42,_e(0,0,0,70),Pt(_e(0,46),dt(21,47,21,23,180,0),_e(42,0)));Fe("o",46,bn(23,23,0,70,24));Fe("p",44,_e(0,70,0,-30),bn(22,22,0,70,24));Fe("q",44,_e(44,70,44,-30),bn(22,22,0,70,24));Fe("r",26,_e(0,0,0,70),Pt(_e(0,44),dt(24,46,24,24,180,82)));Fe("s",40,Pt(dt(20,52.5,18,17.5,28,270),dt(20,17.5,20,17.5,90,-154)));Fe("t",28,Pt(_e(10,96,10,14),dt(24,14,14,14,180,280)),_e(0,70,26,70));Fe("u",42,Pt(_e(0,70,0,23),dt(21,23,21,23,180,360)),_e(42,70,42,0));Fe("v",44,_e(0,70,22,0,44,70));Fe("w",64,_e(0,70,16,0,32,58,48,0,64,70));Fe("x",42,_e(0,70,42,0),_e(42,70,0,0));Fe("y",44,_e(0,70,22,0),_e(44,70,14,-30));Fe("z",42,_e(0,70,42,70,0,0,42,0));Fe("0",52,bn(26,26,0,100,32));Fe("1",24,_e(0,76,24,100,24,0));Fe("2",52,Pt(dt(26,75,25,25,160,-32),_e(0,0,52,0)));Fe("3",52,Pt(dt(26,76,23,24,155,-90),dt(26,26,26,26,90,-155)));Fe("4",56,_e(38,0,38,100,0,28,56,28));Fe("5",52,Pt(_e(48,100,6,100,2,54),dt(25,32,27,32,128,-155)));Fe("6",52,bn(26,26,0,60,28),Pt(_e(0,30),dt(44,30,44,70,180,105)));Fe("7",50,_e(0,100,50,100,17,0));Fe("8",52,bn(26,22,53,100,23),bn(26,26,0,53,26));Fe("9",52,bn(26,26,40,100,28),Pt(_e(52,70),dt(8,70,44,70,0,-75)));$h[" "]=[42,""];Fe(".",0,fr(0,2));Fe(",",5,_e(5,3,0,-14));Fe("?",44,Pt(dt(22,77,22,23,165,-55),_e(22,46,22,28)),fr(22,2));Fe("!",0,_e(0,100,0,28),fr(0,2));Fe("'",0,_e(0,100,0,80));Fe("-",30,_e(0,40,30,40));Fe("/",40,_e(0,-8,40,108));Fe("#",56,_e(14,0,22,100),_e(36,0,44,100),_e(2,66,56,66),_e(0,34,54,34));Fe("+",48,_e(24,18,24,66),_e(0,42,48,42));Fe("%",74,bn(14,14,56,100,18),bn(60,14,0,44,18),_e(60,100,14,0));Fe("&",62,Pt(_e(62,0,14,66),dt(26,80,16,20,215,-20),_e(6,42),dt(24,24,24,24,140,315),_e(60,42)));Fe(":",0,fr(0,2),fr(0,56));var dr=$h;var Uo=9,Vp=(i,e)=>{let t=0;for(let n of String(i))t+=(dr[n]||dr[" "])[0]+Uo;return Math.max(0,t-Uo)*e/100},dy={};function Gp(i,e,t,n,s,r=0){i.save(),i.translate(t,n),i.scale(s/100,s/100),i.lineWidth=r,i.lineJoin="round";for(let a of String(e)){let o=dr[a]||dr[" "],l=dy[a]||=new Path2D(o[1]);r&&(i.strokeStyle=i.fillStyle,i.stroke(l)),i.fill(l),i.translate(o[0]+Uo,0)}i.restore()}var va=(i,e)=>i.split(`
`).map(t=>{let n=t.replace(/[A-Za-z0-9](?:[A-Za-z0-9 .\/]*[A-Za-z0-9])?/g,r=>`${r}`),s=r=>r.replace(/ *\u0001([^\u0002]*)\u0002 */g,(a,o,l)=>`<span class="la${l?"":" l0"}" role="img" aria-label="${o}">${Us(o,3)}</span>`);return e?`<span class="ln">${n.split(/(?<=[，、。])/).map(r=>`<span class="ph">${s(r)}</span>`).join("")}</span>`:s(n)}).join("");function Us(i,e=0){let t=0,n="";for(let s of String(i)){let r=dr[s]||dr[" "];r[1]&&(n+=`<path transform="translate(${t.toFixed(1)} 100)" d="${r[1]}"/>`),t+=r[0]+Uo}return t=Math.max(1,t-Uo),`<svg class="ty" viewBox="0 0 ${t.toFixed(0)} 100" style="--r:${(t/100).toFixed(3)}" stroke="currentColor" stroke-width="${e}" stroke-linejoin="round" aria-hidden="true">${n}</svg>`}var py={prev:"M15 4.5 7.5 12 15 19.5",next:"M9 4.5 16.5 12 9 19.5",play:"M7.5 5v14l11-7z",pause:"M8 5v14M16 5v14",on:"M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11",off:"M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5",full:"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",exit:"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5",idle:"M3.5 13.5c0-2 3.8-3.6 8.5-3.6s8.5 1.6 8.5 3.6-3.8 3.6-8.5 3.6M14.6 14.4 12 17.1l2.6 2.7M8 7.2h8",help:"M9 9.2a3 3 0 1 1 4.4 2.7c-1 .5-1.4 1-1.4 2.1M12 17.2v.3M12 3.2a8.8 8.8 0 1 1 0 17.6 8.8 8.8 0 0 1 0-17.6",ext:"M2.5 15.5c1.500-2.500 4-3 6.500-5.200C11 8.600 14 8.400 16.500 10.300c1.600 1.200 3.400 1.700 5 3v2.200h-2.200M7.300 15.500h7.400M7.300 15.500a2.100 2.100 0 1 1-4.200 0 2.100 2.100 0 0 1 4.200 0M19 15.500a2.100 2.100 0 1 1-4.200 0 2.100 2.100 0 0 1 4.200 0",int:"M8.500 3.500c-1.300 0-2 1-1.700 2.200L9 14.500h7.500c1.400 0 2.200.9 2.200 2.100v.9H8.800c-1.200 0-2-.7-2.300-1.800L4.800 9M9 17.500v3M17 17.500v3",eye:"M2.500 12S6 5.800 12 5.800 21.500 12 21.500 12 18 18.200 12 18.200 2.500 12 2.500 12M12 9.300a2.700 2.700 0 1 1 0 5.400 2.700 2.700 0 0 1 0-5.400",strip:"M2.500 9h19v6h-19zM5 13.200l2.200-2.400M8 13.200l1.600-1.800M14.400 11.400l1.600 1.800M16.800 10.800l2.200 2.400M11.200 10.800h1.600v2.400h-1.600z",bone:"M12 4.500 14 9l7.500 3.200-7 .8L12 19.500 9.500 13l-7-.8L10 9z",clock:"M12 3.500a8.500 8.500 0 1 1 0 17 8.500 8.500 0 0 1 0-17M12 7.500V12l3 2",bay:"M4 9.500 12 13l8-3.500M4 9.500v7L12 20l8-3.500v-7M4 9.500 12 6l8 3.500M12 13v7M12 2.500v3",glide:"M2.500 14.500c4-6 8-6.500 9.500-2 1.500-4.500 5.500-4 9.500 2-3.500-2-6.500-2-9.500 1.500-3-3.500-6-3.500-9.500-1.500z",beat:"M2.500 12.500h4l2.500-7 5 13 2.700-8 1.300 2h3.500",drag:"M9 11V5.700a1.500 1.500 0 0 1 3 0V10l5 1.200c1 .3 1.500 1 1.400 2L17.800 18c-.2 1.600-1.200 2.500-2.700 2.500h-2.600c-1 0-1.800-.4-2.400-1.200L6 14.300c-.9-1.300.6-2.700 1.800-1.800L9 13.400M3.500 6.500h3M14.500 6.500h5M5 4.700 3.200 6.500 5 8.300M18 4.700l1.800 1.800L18 8.300",zoom:"M10.500 4a6.500 6.500 0 1 1 0 13 6.500 6.500 0 0 1 0-13M15.200 15.200 20.500 20.500M7.800 10.500h5.400M10.500 7.800v5.400",clear:"M3 8h18v8H3zM6 16l5-8M11 16l5-8M16 16l5-8",steer:"M12 3.500a8.500 8.500 0 1 1 0 17 8.500 8.500 0 0 1 0-17M4 10.500h16M12 14v6.500M9.500 10.500 12 14l2.500-3.500"},ou=(i,e="")=>`<svg class="ic ${e}" viewBox="0 0 24 24" aria-hidden="true"><path d="${py[i]}"/></svg>`,my=i=>document.getElementById(i),Wp;function ef(i,e,t=2200){let n=my("toast");n.innerHTML=ou(i)+`<span class="zh">${va(e)}</span>`,n.classList.add("on"),clearTimeout(Wp),Wp=setTimeout(()=>n.classList.remove("on"),t)}addEventListener("pointerdown",i=>{let e=i.target.closest?.("button");e&&(e.classList.remove("hit"),e.offsetWidth,e.classList.add("hit"))},!0);function qp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new at,u=0;for(let c=0;c<i.length;++c){let f=i[c],m=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,d,c),u+=d}}if(t){let c=0,f=[];for(let m=0;m<i.length;++m){let d=i[m].index;for(let A=0;A<d.count;++A)f.push(d.getX(A)+c);c+=i[m].attributes.position.count}l.setIndex(f)}for(let c in r){let f=Xp(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(let c in a){let f=a[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let m=0;m<f;++m){let d=[];for(let v=0;v<a[c].length;++v)d.push(a[c][v][m]);let A=Xp(d);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(A)}}return l}function Xp(i){let e,t,n,s=-1,r=0;for(let u=0;u<i.length;++u){let c=i[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}let a=new e(r),o=new Rt(a,t,n),l=0;for(let u=0;u<i.length;++u){let c=i[u];if(c.isInterleavedBufferAttribute){let f=l/t;for(let m=0,d=c.count;m<d;m++)for(let A=0;A<t;A++){let v=c.getComponent(m,A);o.setComponent(m+f,A,v)}}else a.set(c.array,l);l+=c.count*t}return s!==void 0&&(o.gpuType=s),o}var Le=.0311,Mi=Math.PI/180,xa=-.7,No=13*Mi,tf=i=>(1.649-(-i/.195-3.6)*.0851)*.195,Ay=300,nf=-120,gy=120,rs=i=>(nf+(gy-nf)*Math.min(1,Math.max(0,i/Ay)))*Mi,Zp=.54,bi=[0,-.5,.325],jp=i=>{let e=Math.cos(i),t=Math.sin(i),n=e*bi[0]+t*bi[1],s=n*n-(bi[0]**2+bi[1]**2-bi[2]**2);return n>0&&s>=0?Math.max(Zp,n+Math.sqrt(s)):Zp};function vy(i,e=2048){let t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d"),s=e/2;if(n.translate(s,s),n.clearRect(-s,-s,e,e),i==="bg")return n.fillStyle="rgba(9,9,11,.66)",n.fillRect(-s,-s,e,e),n.fillStyle="rgba(9,9,11,.75)",n.beginPath(),n.arc(0,0,s,0,7),n.arc(0,0,s*.935,0,7,!0),n.fill(),n.strokeStyle="rgba(235,237,240,.35)",n.lineWidth=s*.0025,n.beginPath(),n.arc(0,0,s*.938,0,7),n.stroke(),t;let r=(o,l)=>[Math.sin(o)*s*l,-Math.cos(o)*s*l],a=(o,l,u,c,f)=>{n.strokeStyle=f,n.lineWidth=s*c,n.beginPath(),n.moveTo(...r(o,l)),n.lineTo(...r(o,u)),n.stroke()};if(i==="time"){for(let o=0;o<60;o++)o%5&&a(o*6*Mi,.95,.985,.006,"rgba(240,241,243,.8)");return t}for(let o=0;o<=300;o+=5){let l=rs(o),u=o%50===0,c=o%25===0,f=o>=250;u||a(l,c?.925:.945,.985,c?.01:.006,f?"#f8032e":"rgba(240,241,243,.85)")}return n.strokeStyle="#f8032e",n.lineWidth=s*.01,n.beginPath(),n.arc(0,0,s*.99,rs(250)-Math.PI/2,rs(300)-Math.PI/2),n.stroke(),t}function xy(i=768){let e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i/2;t.translate(n,n),t.fillStyle="#0c0c0d",t.beginPath(),t.arc(0,0,n,0,7),t.fill(),t.strokeStyle="rgba(235,237,240,.5)",t.lineWidth=n*.012;for(let s of[.44,.86])t.beginPath(),t.arc(0,0,n*s,0,7),t.stroke();t.lineWidth=n*.01,t.strokeStyle="rgba(235,237,240,.32)";for(let s=0;s<4;s++)t.save(),t.rotate(s*Math.PI/2),t.beginPath(),t.moveTo(0,-n*.12),t.lineTo(0,-n*.86),t.stroke(),t.restore();t.strokeStyle="#f4f5f6",t.lineWidth=n*.022;for(let s=0;s<12;s++)t.save(),t.rotate(s*Math.PI/6),t.beginPath(),t.moveTo(0,-n*(s%3?.8:.74)),t.lineTo(0,-n*.86),t.stroke(),t.restore();return t.fillStyle="#f4f5f6",is(t,"G",-n*.67,-n*.44,n*.17,14,0),e}function Yp(i,e){let t={sp:[],tm:[]},n=new rt,s=new rt,r=new L(0,tf(xa)+Le*1.022+.0062,xa);n.add(s),s.position.copy(r),s.rotation.x=-No;let a=new L(0,Math.sin(No),Math.cos(No)),o=new L(0,Math.cos(No),-Math.sin(No)),l=new yn({color:"#c9cbd0",metalness:.96,roughness:.2,clearcoat:.6,clearcoatRoughness:.15,side:ht}),u=new yn({color:"#131315",metalness:.2,roughness:.38,clearcoat:.8,clearcoatRoughness:.16,side:ht}),c=new yn({color:"#1a1a1c",metalness:.4,roughness:.5}),f=new yn({color:"#f8032e",emissive:"#f8032e",emissiveIntensity:.45,roughness:.4,clearcoat:.6,side:ht}),m=new ia({color:"#e9ebee",emissive:"#ffffff",emissiveIntensity:.35,roughness:.5}),d=(J,R,b=n)=>{let z=e(J,R);return z.receiveShadow=!0,b.add(z),z},A=(J,R,b)=>{let z=[],W=[];for(let j=0;j<=R;j++)for(let ve=0;ve<=b;ve++)z.push(...J(j/R,ve/b).toArray());for(let j=0;j<R;j++)for(let ve=0;ve<b;ve++){let se=j*(b+1)+ve,be=se+b+1;W.push(se,be,se+1,be,be+1,se+1)}let G=new at;return G.setAttribute("position",new Be(z,3)),G.setIndex(W),G.computeVertexNormals(),G};for(let J of[1,-1]){let R=(ne,Me)=>r.clone().addScaledVector(o,-Math.cos(ne)*Me).add(new L(J*Math.sin(ne)*Me,0,0)),b=ne=>new L(J*Math.cos(ne),0,0).addScaledVector(o,Math.sin(ne)),z=58*Mi,W=112*Mi,G=Le*1.012,j=-.09*Le,ve=R(z,G),se=new L(J*1.2*Le,tf(xa)-.011,xa-.004),be=new L(J*1.03*Le,tf(xa)+.004,xa-.002),ye=new ta(se,be,ve.clone().addScaledVector(b(z),-.34*Le),ve);d(A((ne,Me)=>{let ke=Me*2*Math.PI,Pe=.52,Se,Xe;if(ne<Pe)Se=ye.getPoint(ne/Pe),Xe=ye.getTangent(ne/Pe);else{let oe=z+(W-z)*(ne-Pe)/(1-Pe);Se=R(oe,G),Xe=b(oe)}let O=new L().crossVectors(a,Xe).normalize(),fe=Math.max(0,(ne-Pe)/(1-Pe)),Ee=Le*(.3-.13*Math.min(1,ne/Pe)+.12*Math.pow(1-Math.min(1,ne/Pe),2))*(1-.86*fe*fe),Ue=(.0016+.0011*Math.pow(1-Math.min(1,ne/Pe),1.5))*(1-.9*fe*fe);return Se.addScaledVector(a,j+Math.cos(ke)*Ee).addScaledVector(O,Math.sin(ke)*Ue)},90,40),i.alloy||l)}let v=(J,R,b=s)=>{let z=new ir(J.map(([W,G])=>new me(W*Le,G*Le)),128);return z.rotateX(Math.PI/2),d(z,R,b)};v([[.9,-.236],[.945,-.262],[.99,-.252],[1.014,-.215],[1.022,-.1],[1.018,.045],[.992,.08],[.965,.074]],l),v([[.965,.074],[.955,.066],[.862,.02],[.855,.01]],c);let g=new Vn(.0046*Le,.056*Le,.006*Le);for(let[J,R]of[[g,b=>1]]){let b=[...Array(120).keys()].filter(G=>R(G)?1:0),z=new bs(J,m,b.length),W=new tn;b.forEach((G,j)=>{let ve=G*3*Mi;W.position.set(Math.sin(ve)*Le*.909,Math.cos(ve)*Le*.909,.058*Le),W.rotation.set(0,0,-ve),W.rotateX(Math.atan(.073/.107)*.95),W.updateMatrix(),z.setMatrixAt(j,W.matrix)}),s.add(z)}let p=J=>{let R=new di(J);return R.colorSpace=hn,R.anisotropy=16,R},M=(J,R,b,z=0,W=0)=>{let G=p(b),j=new _s(J*Le,96),ve=d(j,new yn({map:G,emissiveMap:G,emissive:"#ffffff",emissiveIntensity:.75,roughness:.55,metalness:.1}),s);return ve.castShadow=!1,ve.position.set(z*Le,W*Le,R*Le),ve},y=(J,R,b=0)=>new L(J*Le,R*Le,b*Le),x=new yn({color:"#c6c3be",metalness:.85,roughness:.27,emissive:"#5e5b57",emissiveIntensity:.3,side:ht}),_=new yn({color:"#94918c",metalness:.88,roughness:.3,emissive:"#3e3c39",emissiveIntensity:.5}),w=(J,R,b,z=s)=>{let W=new rt;return W.position.copy(y(J,R,b)),z.add(W),W},E=J=>(J.castShadow=!1,J);{let J=new ln;J.absarc(0,0,.862,0,Math.PI*2);let R=new Di,b=[];for(let se=0;se<=360;se++){let be=-se*Mi,ye=jp(be);b.push([Math.cos(be)*ye,Math.sin(be)*ye])}R.setFromPoints(b.map(([se,be])=>new me(se,be))),J.holes.push(R);let z=new Ts(J,128),W=z.attributes.position,G=z.attributes.uv;for(let se=0;se<W.count;se++)G.setXY(se,W.getX(se)/1.76+.5,W.getY(se)/1.76+.5);z.scale(Le,Le,Le);let j=se=>{let be=p(vy(se)),ye=E(d(z,new yn({map:be,emissiveMap:be,emissive:"#ffffff",emissiveIntensity:.8,roughness:.12,metalness:0,transparent:!0,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04}),s));return ye.position.z=(se==="bg"?.01:.0125)*Le,ye.renderOrder=se==="bg"?3:4,ye};j("bg"),t.fs=j("speed"),t.ft=j("time");for(let se of[t.fs,t.ft])se.material.clearcoat=0,se.material.emissiveIntensity=1;let ve=[[0,-.05],[0,.02],[.007,.026],[.016,.024],[.02,.013]];E(d(A((se,be)=>{let ye=se*2*Math.PI,ne=jp(ye),Me=Math.min(3,Math.floor(be*4)),ke=be*4-Me,Pe=ve[Me][0]+(ve[Me+1][0]-ve[Me][0])*ke,Se=ve[Me][1]+(ve[Me+1][1]-ve[Me][1])*ke;return y(Math.cos(ye)*(ne+Pe),Math.sin(ye)*(ne+Pe),Se)},360,8),l,s))}E(v([[.9,.005],[.9,-.236]],u));{let J=E(d(new _s(.905*Le,96),new sn({color:"#08080a",transparent:!0,opacity:.46,depthWrite:!1,side:ht}),s));J.position.z=-.24*Le,J.renderOrder=1}{let J=new yn({color:"#f1f1ef",metalness:.35,roughness:.25,emissive:"#ffffff",emissiveIntensity:.42,side:ht}),R=.077;for(let b=0;b<=300;b+=50){let z=rs(b),W=String(b),{a:G,w:j}=ga(W),ve=R/100,se=[];for(let[Me,ke]of G)for(let Pe of Qh(Me,17,0))se.push(new ln(Pe.map(([Se,Xe])=>new me((ke+Se-j/2)*ve,(Xe-50)*ve))));let be=new Gn(se,{depth:.014,bevelEnabled:!0,bevelThickness:.004,bevelSize:.0025,bevelSegments:1});be.scale(Le,Le,Le);let ye=E(d(be,J,s));ye.position.copy(y(Math.sin(z)*.676,Math.cos(z)*.676,.016)),ye.renderOrder=4,t.sp.push([ye,b/300]);let ne=E(d(new Vn(.02*Le,.066*Le,.022*Le),b>=250?f:J,s));ne.position.copy(y(Math.sin(z)*.833,Math.cos(z)*.833,.024)),ne.rotation.z=-z,ne.renderOrder=4,t.sp.push([ne,b/300])}for(let b=0;b<12;b++){let z=b*30*Mi,W=b===6?.034:b%3?.105:.155,G=b===6?.846:.775+(b%3?.018:0);for(let j of b?[0]:[-.021,.021]){let ve=E(d(new Vn((b%3?.018:.026)*Le,W*Le,.024*Le),J,s));ve.position.copy(y(Math.sin(z)*G+j,Math.cos(z)*G,.026)),ve.rotation.z=-z,ve.renderOrder=4,t.tm.push([ve,b/12])}}}let P=new yn({color:"#d4002a",emissive:"#b00020",emissiveIntensity:.55,roughness:.05,clearcoat:1,clearcoatRoughness:.02}),S=(J,R,b,z,W)=>{let G=new rt;G.position.copy(y(R,b,z)),J.add(G),E(v([[W*.95,0],[W*.95,.012],[W*1.15,.016],[W*1.5,.013],[W*1.6,0]],l,G));let j=E(d(new Qi(W*Le,24,12,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2),P,G));return j.scale.z=.45,j.position.z=.006*Le,G},T=(J,R,b,z=.02,W=.6)=>{let G=w(J,R,b);E(v([[0,.016],[z*.85,.016],[z,.011],[z,0]],l,G));let j=E(d(new Vn(z*1.7*Le,z*.28*Le,.004*Le),u,G));j.position.z=.0165*Le,j.rotation.z=W},B=((J,R,b,z,W)=>{let G=new ln;G.absarc(0,0,R,0,Math.PI*2);let j=[];for(let be=0;be<b;be++){let ye=-be/b*2*Math.PI,ne=Math.PI/b;for(let[Me,ke]of[[.02,.95],[.01,.5],[-.014,.28],[-.014,-.28],[.01,-.5],[.02,-.95]])j.push(new me(Math.cos(ye+ne*ke)*(J+Me),Math.sin(ye+ne*ke)*(J+Me)))}G.holes.push(new Di(j));let ve=new Gn(G,{depth:.026,bevelEnabled:!0,bevelThickness:.003,bevelSize:.002,bevelSegments:1,curveSegments:96});ve.scale(Le,Le,Le);let se=w(0,0,z);return E(d(ve,W,se)),se})(.795,.862,108,-.046,x),Z=(J,R,b,z,W,G,j=5,ve=.03)=>{let se=new ln,be=[];for(let Pe=0;Pe<R;Pe++){let Se=Pe/R*2*Math.PI,Xe=Math.PI/R;for(let[O,fe]of[[-.022,-.95],[-.012,-.55],[.016,-.3],[.016,.3],[-.012,.55],[-.022,.95]])be.push(new me(Math.cos(Se+Xe*fe)*(J+O),Math.sin(Se+Xe*fe)*(J+O)))}se.setFromPoints(be);let ye=J-.052,ne=Math.max(.035,J*.24);if(j)for(let Pe=0;Pe<j;Pe++){let Se=(Pe+.5)/j*2*Math.PI,Xe=Math.PI/j,O=new Di,fe=.014/ye,Ee=.014/ne;O.absarc(0,0,ye,Se-Xe+fe,Se+Xe-fe,!1),O.absarc(0,0,ne,Se+Xe-Ee,Se-Xe+Ee,!0),O.closePath(),se.holes.push(O)}let Me=new Gn(se,{depth:ve,bevelEnabled:!0,bevelThickness:.004,bevelSize:.003,bevelSegments:1,curveSegments:10});Me.scale(Le,Le,Le);let ke=w(z,W,b);return E(d(Me,G,ke)),S(ke,0,0,ve+.004,.02),ke},q=Z(.185,24,-.2,0,0,x),Y=Z(.205,27,-.2,-.384,.068,_),H=Z(.205,27,-.2,.384,.068,_),I=Z(.315,41,-.2,bi[0],bi[1],_,6),U=[[33,.12],[147,.12],[-22,.12],[202,.12]].map(([J,R])=>{let b=.795-R;return Z(R,16,-.046,Math.cos(J*Mi)*b,Math.sin(J*Mi)*b,x,4,.026)}),k=(J,R,b,z=.03,W=.013)=>{let G=new Ki(y(...J),y(...R),y(...b));E(d(A((se,be)=>{let ye=G.getPoint(se),ne=G.getTangent(se),Me=new L(0,0,1),ke=new L().crossVectors(Me,ne).normalize(),Pe=(W+(z-W)*Math.pow(Math.abs(2*se-1),2.2))*Le,Se=be*2*Math.PI;return ye.addScaledVector(ke,Math.cos(Se)*Pe).addScaledVector(Me,Math.sin(Se)*Pe*.62)},22,12),x,s))},V=-.085;for(let J of[1,-1]){let R=(b,z,W=V)=>[J*b,z,W];k(R(.05,.03),R(.2,.2),R(.335,.255),.044,.019),k(R(.335,.255),R(.44,.29),R(.575,.225),.034,.014),k(R(.335,.255),R(.36,.38),R(.375,.48),.034,.014),k(R(.335,.255),R(.27,.33),R(.185,.36),.028,.011),k(R(.375,.48),R(.27,.47),R(.165,.45),.026,.01),k(R(.05,-.02),R(.24,-.03),R(.375,-.135),.038,.016),k(R(.375,-.135),R(.48,-.12),R(.585,-.055),.03,.013),k(R(.375,-.135),R(.42,-.24),R(.49,-.33),.03,.013),k(R(.575,.225),R(.52,.08),R(.585,-.055),.026,.01)}{let J=(R,b,z)=>[R,b,z];for(let R of[1,-1])k(J(R*.9,.1,-.055),J(R*.66,.02,-.235),J(R*.384,.068,-.232),.04,.02),k(J(R*.384,.068,-.232),J(R*.2,.1,-.236),J(0,0,-.232),.036,.017),k(J(R*.6,.67,-.055),J(R*.46,.34,-.235),J(R*.384,.068,-.232),.036,.015),k(J(R*.62,-.65,-.055),J(R*.34,-.6,-.235),J(0,bi[1],-.232),.04,.017);k(J(0,0,-.232),J(.05,-.25,-.236),J(0,bi[1],-.232),.036,.018)}for(let J of[1,-1])T(J*.335,.255,-.066,.022,J*.5),T(J*.375,-.135,-.066,.022,-J*.9),S(s,J*.575,.225,-.075,.016);v([[0,-.04],[.06,-.045],[.078,-.065],[.078,-.12]],l);let N=0,X=.33,ee=.18;M(ee,-.012,xy(),N,X);let pe=new rt;pe.position.set(N*Le,X*Le,0),s.add(pe),v([[ee-.008,-.012],[ee-.004,.008],[ee+.008,.012],[ee+.016,.004],[ee+.018,-.06]],l,pe);let Ae=d(new Qi(.024*Le,24,16),f,s),K=w(bi[0],bi[1],0),te=(J,R,b,z,W,G)=>{let j=new Gn(new ln(J.map(([se,be])=>new me(se,be))),{depth:G,bevelEnabled:!0,bevelThickness:.004,bevelSize:.003,bevelSegments:2});j.scale(Le,Le,Le),j.rotateZ(R);let ve=E(d(j,b,z));return ve.position.z=W*Le,ve};for(let[J,R]of[[.02,l],[-.135,x]])E(v([[.262,J-.01],[.262,J+.008],[.268,J+.012],[.284,J+.012],[.29,J+.008],[.29,J-.01],[.262,J-.01]],R,K));let ae=[[-.026,.02],[-.02,.1],[0,.19],[.034,.268],[.062,.262],[.034,.19],[.022,.1],[.026,.02]];{let J=R=>new tr(R.map(([b,z])=>new me(b,z))).getPoints(14).map(b=>[b.x,b.y]);ae.splice(0,8,...J(ae.slice(0,4)),...J(ae.slice(4)))}for(let J=0;J<3;J++){let R=J*2*Math.PI/3;te(ae,R,l,K,.01,.016),te(ae,R,x,K,-.14,.014);let b=E(d(new Ss(.011*Le,.011*Le,.15*Le,16).rotateX(Math.PI/2),l,K)),z=R-Math.atan2(.048,.262);b.position.copy(y(-Math.sin(z)*.274,Math.cos(z)*.274,-.06)),S(K,-Math.sin(z)*.274,Math.cos(z)*.274,.028,.013)}S(K,0,0,.034,.022),E(v([[.02,.03],[.04,.034],[.046,.026],[.046,.004]],l,K));let ge=new rt;K.add(ge),E(v([[.178,-.066],[.178,-.034],[.204,-.034],[.204,-.066],[.178,-.066]],f,ge));for(let J of[0,Math.PI/2])te([[-.18,-.01],[-.18,.01],[.18,.01],[.18,-.01]],J,f,ge,-.056,.01);for(let J=0;J<8;J++){let R=(J+.5)*Math.PI/4;E(d(new Ss(.009*Le,.009*Le,.014*Le,12).rotateX(Math.PI/2),x,ge)).position.copy(y(Math.cos(R)*.191,Math.sin(R)*.191,-.028))}{class J extends Cn{getPoint(b){let z=b*9*Math.PI,W=.034+.098*b;return y(Math.cos(z)*W,Math.sin(z)*W,-.02)}}E(d(new Ui(new J,260,.0026*Le,6),x,K))}{let J=Z(.066,15,0,0,0,x,4,.014);s.remove(J),K.add(J),J.position.copy(y(-.125,-.15,-.115)),t.esc=J}let de=new ln;de.moveTo(.012,.8),de.lineTo(-.002,.8),de.bezierCurveTo(-.012,.55,-.022,.25,-.03,0),de.lineTo(-.046,-.23),de.lineTo(0,-.165),de.lineTo(.046,-.23),de.lineTo(.03,0),de.bezierCurveTo(.026,.25,.018,.55,.012,.8);{let J=new Di;J.moveTo(-.014,.06),J.lineTo(-.006,.5),J.lineTo(.012,.5),J.lineTo(.014,.06),J.closePath(),de.holes.push(J)}let Te=new Gn(de,{depth:.012,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:2,curveSegments:20});Te.scale(Le,Le,Le);let Ve=new rt;Ve.position.z=.066*Le,s.add(Ve),d(Te,f,Ve);let F=new ln;F.moveTo(.01,.5),F.lineTo(-.004,.5),F.bezierCurveTo(-.016,.34,-.026,.16,-.026,0),F.lineTo(.026,0),F.bezierCurveTo(.024,.16,.02,.34,.01,.5);let xe=new Gn(F,{depth:.01,bevelEnabled:!0,bevelThickness:.004,bevelSize:.003,bevelSegments:2,curveSegments:16});xe.scale(Le,Le,Le);let he=new rt;he.position.z=.044*Le,s.add(he),d(xe,f,he),v([[0,.104],[.03,.102],[.052,.095],[.058,.082],[.058,.03]],l);let le=v([[.95,.068],[.8,.088],[.55,.104],[.28,.114],[0,.118]].reverse(),i.lens);le.castShadow=!1,le.renderOrder=5;let ue=[K,ge,t.esc,q,Y,H,I,B,Ve,he,t.fs,t.ft,...t.sp.map(J=>J[0]),...t.tm.map(J=>J[0]),...U],Re=J=>{J.updateMatrixWorld(!0);let R=J.matrixWorld.clone().invert(),b=new Map,z=W=>{for(let G of[...W.children])if(!ue.includes(G)){if(G.isMesh&&!G.isInstancedMesh&&G!==Ae){let j=[G.material.uuid,G.renderOrder,G.castShadow,G.receiveShadow].join();b.has(j)||b.set(j,[]),b.get(j).push(G)}z(G)}};z(J);for(let W of b.values()){if(W.length<2)continue;let G=W[0],j=["position","normal","aAO",...G.material.map?["uv"]:[]],ve=W.map(be=>{let ye=be.geometry.index?be.geometry.toNonIndexed():be.geometry.clone();for(let ne of Object.keys(ye.attributes))j.includes(ne)||ye.deleteAttribute(ne);return ye.applyMatrix4(R.clone().multiply(be.matrixWorld)),ye}),se=new tt(qp(ve),G.material);se.renderOrder=G.renderOrder,se.castShadow=G.castShadow,se.receiveShadow=G.receiveShadow;for(let be of W)be.removeFromParent();J.add(se)}};for(let J of[n,...ue])Re(J);let we=new Oe("#f4f3f4"),Ie=new Oe("#f8032e"),He=new tt(new Ao(.872*Le,.892*Le,160,1,0,Math.PI*2),new ft({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uA:{value:0},uN:{value:0}},vertexShader:"varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vP;uniform float uA,uN;void main(){float a=atan(vP.x,vP.y),d=uN-a;float on=smoothstep(0.,.02,d)*step("+nf*Mi+",a);gl_FragColor=vec4(vec3(1.9,.02,.10)*(1.+1.6*exp(-d*5.)),on*uA*(.40+.60*exp(-max(d,0.)*1.4)));}"}));return He.position.z=.03*Le,He.renderOrder=5,s.add(He),{group:n,dial:s,get rev(){return t.rv||0},get n(){return t.n},set(J,R,b,z=0,W=0,G=0){let j=Math.min(.05,Math.max(0,z-(t.t??z))),ve=new Date,se=ve.getMinutes()+ve.getSeconds()/60,be=Ot=>(Ot=Math.min(1,Math.max(0,Ot)),Ot*Ot*(3-2*Ot)),ye=2*Math.PI,ne=(Ot,jn)=>Ot+(((jn-Ot)%ye+ye*1.5)%ye-ye/2),Me=be(W),ke=ne(0,se/60*ye),Pe=ne(0,(ve.getHours()%12+se/60)/12*ye),Se=rs(J),Xe=ne(0,Pe),O=t.n===void 0||Math.abs(W-(t.me??W))>.5||z-(t.tl??z)>.5;t.tl=z,t.me=W,G!==t.up&&(t.up=G,t.t1=O?-9:z);let fe=z-t.t1,Ee=G&&fe>.18&&fe<1,Ue=G?fe<.18?t.n??Se:Ee?rs(296):Se:ke,oe=G?fe<1.15?10.5:fe<2.4?6.2:9:2.7,ce=G?fe<1?.85:fe<2.4?.5:1:1;if(O||t.tf===void 0?t.tf=Ue:t.tf+=(Ue-t.tf)*(1-Math.exp(-j*(G?17:6))),O)t.n=G?Se:ke,t.h=G?Se:Pe,t.nv=t.hv=0,t.rv=0,t.hi=G?1:0;else for(let Ot=0,jn=j/4;Ot<4;Ot++){t.nv+=(oe*oe*(t.tf-t.n)-2*ce*oe*t.nv)*jn,t.n+=t.nv*jn;let Yn=G?t.n:Pe,Pi=G?16:2.7;t.hv+=(Pi*Pi*(Yn-t.h)-2*Pi*t.hv)*jn,t.h+=t.hv*jn}let Ne=t.n;t.rv+=((Ee?1:0)-t.rv)*(1-Math.exp(-j*(Ee?4.5:1.5)));let Qe=(Ne-rs(0))/(rs(300)-rs(0));t.hi=G?Math.max(t.hi||0,Math.min(1,Qe+.02),fe>1.1?1:0):Math.max(0,(t.hi||0)-j/1.1),He.material.uniforms.uN.value=Ne,He.material.uniforms.uA.value+=((G?fe<2?1:.55:0)-He.material.uniforms.uA.value)*(1-Math.exp(-j*(G?8:3))),He.visible=He.material.uniforms.uA.value>.01,Ve.rotation.z=-Ne,he.rotation.z=-t.h,f.color.lerpColors(we,Ie,Me),f.emissive.copy(f.color),f.emissiveIntensity=.3+.15*Me;for(let[Ot,jn]of[[t.sp,t.hi],[t.tm,1-t.hi]])for(let[Yn,Pi]of Ot){let Ua=Ot===t.sp?be((jn-Pi*.94)/.06):be((jn-Pi*.6)/.4);Yn.visible=Ua>.01,Yn.scale.setScalar(Math.max(.01,Ua))}t.fs.material.opacity=Me,t.fs.visible=Me>.01,t.ft.material.opacity=1-Me,t.ft.visible=Me<.99,Ae.scale.setScalar(.5+.5*Me);let St=Math.hypot(R,b)||1,_t=Math.min(1,1/St)*.145;Ae.position.set((N+R*_t)*Le,(X+b*_t)*Le,.012*Le);let wn=t.w=(t.w||0)+j*(.3+1.15*W+8.5*t.rv);t.t=z,t.b=(t.b||0)+j*(4+8*W+7*t.rv),K.rotation.z=-wn,I.rotation.z=-wn,q.rotation.z=wn*41/24,Y.rotation.z=H.rotation.z=-wn*41/27,t.esc.rotation.z=wn*8,B.rotation.z=Ve.rotation.z;for(let Ot of U)Ot.rotation.z=Ve.rotation.z*108/16;ge.rotation.z=1.9*Math.sin(t.b)}}}var ya=i=>i/948.6,pr=Math.PI/180,Fo=(i,e)=>Math.sign(i)*Math.pow(Math.abs(i),e);function mr(i,e,t,n,s){let r=[],a=[],o=[],l=t+1;for(let c=0;c<=e;c++)for(let f=0;f<=t;f++){let m=i(c/e,n&&f===t?0:f/t);r.push(...m),a.push(s(m[1]))}for(let c=0;c<e;c++)for(let f=0;f<t;f++){let m=c*l+f,d=m+l;o.push(m,d,m+1,d,d+1,m+1)}let u=new at;if(u.setAttribute("position",new Be(r,3)),u.setIndex(o),u.computeVertexNormals(),n){let c=u.attributes.normal;for(let f=0;f<=e;f++){let m=f*l,d=m+t,A=c.getX(m)+c.getX(d),v=c.getY(m)+c.getY(d),g=c.getZ(m)+c.getZ(d),p=Math.hypot(A,v,g)||1;c.setXYZ(m,A/p,v/p,g/p),c.setXYZ(d,A/p,v/p,g/p)}}return[u,a]}function Jp(i,e){let t=new rt,n=(s,[r,a],o)=>{let l=e(r,o);return r.setAttribute("aAO",new Be(a,1)),l.receiveShadow=!0,s.add(l),l};{let s=new rt,r=ya(390)/2,a=ya(215)/2,o=ya(235)/2,l=c=>.3+.7*Math.min(1,Math.max(0,c/(o*1.5))),u=(c,f,m=0)=>{let d=c*2-1,A=Math.min(1,Math.abs(d)),v=Math.pow(Math.max(0,1-Math.pow(A,9)),.3),g=Math.cos(f),p=Math.sin(f),M=a*(1-.07*(d+1))*v,y=Fo(p,p<0?.3:.36),x=Fo(g,.36),_=d*5.2+Math.abs(x)*1.5,w=p>.2?.002*Math.exp(-Math.pow((_-Math.round(_))/.055,2))*Math.min(1,(p-.2)*4)*(A<.86?1:0):0,E=(M+m)*x,P=(o*(.8+.2*v)+m-w)*y;return[d*r+E*.2,Math.max(m?-.001:0,P+o),E]};n(s,mr((c,f)=>u(c,f*2*Math.PI),260,96,!0,l),i.bag);for(let c of[.29,.71])n(s,mr((f,m)=>u(c+(f-.5)*.055,(-.12+1.24*m)*Math.PI,.0035),6,60,!1,l),i.strap);for(let c of[.085,.915])n(s,mr((f,m)=>u(.03+.94*f,(c+(m-.5)*.016)*Math.PI,6e-4),80,3,!1,l),i.redbit);for(let c of[.055,.945])n(s,mr((f,m)=>u(c+(f-.5)*.012,m*2*Math.PI,.0018),4,72,!1,l),i.strap);for(let c of[1,-1]){let f=[],m=.5-c*.17;for(let[p,M]of[[.29,0],[.315,.016],[.38,.034],[.5,.041],[.62,.034],[.685,.016],[.71,0]]){let y=u(p,(m+c*.11*Math.min(1,M/.034))*Math.PI,.004);f.push(new L(y[0],y[1]+M*.72,y[2]))}let d=new Ui(new pi(f),48,.0052,10),A=e(d,i.strap);A.receiveShadow=!0,s.add(A);let v=new Ui(new pi(f.slice(2,5)),20,.0074,12),g=e(v,i.strap);s.add(g)}s.position.set(-.2,-.2655,.893),s.rotation.y=-1.5*pr,t.add(s)}{let s=new rt,r=ya(300)/2,a=ya(235)/2,o=ya(240)*.545,l=d=>.35+.65*Math.min(1,Math.max(0,d/.12)),u=o*.835,c=(d,A,v=0)=>{let g=Math.cos(d),p=Math.sin(d),M=Math.cos(A),y=Math.sin(A),x=Math.max(0,g),_=.085*Math.pow(x,3)*Math.exp(-Math.pow((A+.52)/.34,2)),w=-.045*Math.pow(x,2)*Math.exp(-Math.pow((A-.1)/.26,2)),E=.07*Math.pow(Math.max(0,-g),4)*Math.exp(-Math.pow((A-.3)/.3,2)),P=1+_+w+E,S=(r*P+v)*M*Fo(g,.94),T=(a*P+v)*M*Fo(p,.94),D=(o+v)*Fo(y,.96);return[S,Math.max(0,D+u),T]};n(s,mr((d,A)=>c(A*2*Math.PI,(-62+152*d)*pr),64,96,!0,l),i.helm);let f=(d,A,v,g,p,M,y=0,x=30)=>n(s,mr((_,w)=>{let E=w*2-1,P=y?Math.pow(Math.max(0,1-Math.pow(Math.abs(E),y)),.5):1,S=(v+g)/2,T=(g-v)/2*P;return c((d+(A-d)*w)*pr,(S+(_*2-1)*T)*pr,p)},14,x,!1,l),M);f(-82,82,-14,44,.0016,i.strap,6,60),f(-79,79,-11,41,.0034,i.visor,6,60);for(let d of[1,-1])f(d*84,d*171,13,16.5,.0012,i.redbit,3,36);f(-17,17,-41,-33,.0014,i.strap,4,16);let m=(d,A,v,g,p,M)=>n(s,mr((y,x)=>{let _=(d+(A-d)*y)*pr,w=g+(x-.5)*v*Math.pow(Math.max(0,1-Math.pow(Math.abs(y*2-1),4)),.5),E=Math.sqrt(Math.max(.05,1-w*w)),P=Math.asin(Math.sin(_)*E),S=Math.atan2(w,Math.cos(_)*E);return c(S,P,p)},40,8,!1,l),M);m(52,168,.2,0,.003,i.helm),m(54,166,.018,0,.0042,i.redbit),s.position.set(.215,-.2655,.893),s.rotation.set(0,-8*pr,20*pr),s.updateMatrixWorld(!0),s.position.y+=-.2655-new Qt().setFromObject(s,!0).min.y,t.add(s)}return t}function Kp(i,e,t,n){let s=i.length,r=[],a=[],o=[],l=0,u=i.map((A,v)=>v?l+=A.distanceTo(i[v-1]):0),c=new L(0,1,0),f=new L;i.forEach((A,v)=>{f.copy(i[Math.min(s-1,v+1)]).sub(i[Math.max(0,v-1)]).normalize().cross(c).normalize();for(let g of[-1,1])r.push(A.x+f.x*g*e/2,A.y+f.y*g*e/2,A.z+f.z*g*e/2),a.push(u[v]/l,g);v&&o.push(v*2-2,v*2-1,v*2,v*2-1,v*2+1,v*2)});let m=new at;m.setAttribute("position",new Be(r,3)),m.setAttribute("aS",new Be(a,2)),m.setIndex(o);let d=new tt(m,new ft({uniforms:n,transparent:!0,depthWrite:!1,side:ht,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec2 aS;varying vec2 vS;void main(){vS=aS;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vS;uniform float uH,uA,uL;uniform vec3 uC;void main(){"+t+"}"}));return d.renderOrder=4,d.visible=!1,d.userData.L=l,d}function Qp(i){let e=i.max.y+.0026,t=.0035,n=i.max.x+t,s=i.min.z-t,r=i.max.z-.004,a={uH:{value:0},uA:{value:0},uL:{value:1},uC:{value:new Oe("#f8032e")}},o=new rt;for(let l of[1,-1]){let u=[],c=(f,m)=>new L(f*l,e,m);for(let f=0;f<=20;f++)u.push(c((n-.012)*f/20,s));for(let f=1;f<=6;f++){let m=f/6*Math.PI/2;u.push(c(n-.012+.012*Math.sin(m),s+.012-.012*Math.cos(m)))}for(let f=1;f<=16;f++)u.push(c(n,s+.012+(r-s-.012)*f/16));o.add(Kp(u,.0044,"float q=uH*1.12-vS.x,on=smoothstep(0.,.03,q),hd=exp(-pow(max(q,0.)*16.,2.))*step(0.,q)*step(uH,.999);float w=1.-smoothstep(.45,1.,abs(vS.y));gl_FragColor=vec4(uC*(1.5+3.*hd)+hd*.7,uA*on*w);",a))}return{g:o,set(l,u){a.uH.value=l,a.uA.value=u;for(let c of o.children)c.visible=u>.003}}}function $p(i,e){let t=new So,n=new L(0,-1,0),s=[];e.updateWorldMatrix(!0,!0);let r=e.children.filter(N=>N.isMesh&&/^static\|/.test(N.name)),a=N=>{t.set(new L(N.x,N.y+.06,N.z),n),t.far=.14;let X=t.intersectObjects(r,!1)[0];return X?X.point.y:null},o=i.geometry.attributes.position,l=[];for(let N=0;N<o.count;N++)o.getX(N)>0&&l.push([o.getX(N),o.getY(N),o.getZ(N)]);let u=0,c=0,f=0,m=0,d=0;for(let N of l)u+=N[0],c+=N[2];u/=l.length,c/=l.length;for(let N of l){let X=N[0]-u,ee=N[2]-c;f+=X*X,m+=X*ee,d+=ee*ee}let A=.5*Math.atan2(2*m,f-d),v=Math.cos(A),g=Math.sin(A),p=g<0?-1:1,M=[v*p,g*p],y=[M[1],-M[0]],x=9,_=-9,w=l.map(N=>{let X=(N[0]-u)*M[0]+(N[2]-c)*M[1],ee=(N[0]-u)*y[0]+(N[2]-c)*y[1];return x=Math.min(x,X),_=Math.max(_,X),[X,ee,N[1]]}),E=[],P=28,S=[];for(let N=0;N<=P;N++){let X=x+(_-x)*(.16+.66*N/P),ee=-9,pe=9,Ae=-9;for(let K of w)Math.abs(K[0]-X)<(_-x)*.05&&(ee=Math.max(ee,K[1]),pe=Math.min(pe,K[1]),Ae=Math.max(Ae,K[2]));S.push([X,ee,pe,Ae])}let T=S.filter(N=>N[1]>-8),D=T[0],B=T.at(-1),Z=(N,X,ee)=>N+(X-N)*ee;for(let N=0;N<=P;N++){let X=N/P,ee=Z(D[0],B[0],X),pe=Z(D[1],B[1],X),Ae=Z(D[2],B[2],X),K=Ae-.012,te=Z(D[3],B[3],X)+.0016;E.push(new L(u+ee*M[0]+K*y[0],te,c+ee*M[1]+K*y[1]))}E.reverse(),E[0].z<E.at(-1).z&&E.reverse();for(let N of E){let X=a(N);X!==null&&(N.y=X)}for(let N=0;N<3;N++)for(let X=1;X<E.length-1;X++)E[X].y=Math.max(E[X].y,(E[X-1].y+E[X+1].y)/2);for(let N of E)N.y+=.0014;let q={uH:{value:0},uA:{value:0},uL:{value:1},uC:{value:new Oe("#f4f5f7")}},Y=new rt,H="float d=vS.x-uH,w=abs(vS.y),core=1.-smoothstep(.10,.34,w),rail=.16*(1.-smoothstep(.05,.14,w)),trail=smoothstep(-.55,0.,d)*step(d,0.),pt=exp(-pow(d*20.,2.)),halo=pt*exp(-w*w*3.)*.55,end=smoothstep(0.,.03,vS.x)*smoothstep(1.,.97,vS.x);gl_FragColor=vec4(uC*(1.+1.2*pt),uA*end*max(max(rail,core*max(trail*.9,pt)),halo));";for(let N of[1,-1]){let X=Kp(E.map(ee=>new L(ee.x*N,ee.y,ee.z)),.012,H,q);Y.add(X)}let I=[N=>{N.beginPath(),N.moveTo(46,88),N.lineTo(46,30),N.lineTo(88,22),N.lineTo(88,80),N.stroke();for(let[X,ee]of[[36,90],[78,82]])N.beginPath(),N.ellipse(X,ee,11,8,-.3,0,7),N.fill()},N=>{N.beginPath(),N.arc(64,88,15,-1.05,Math.PI+1.05),N.lineTo(56,30),N.arc(64,30,8,Math.PI,0),N.closePath(),N.stroke(),N.beginPath(),N.arc(64,88,7,0,7),N.fill(),N.beginPath(),N.moveTo(64,86),N.lineTo(64,52),N.stroke()},N=>{N.beginPath(),N.arc(64,64,17,0,7),N.stroke();for(let X=0;X<8;X++){let ee=X*Math.PI/4;N.beginPath(),N.moveTo(64+Math.cos(ee)*29,64+Math.sin(ee)*29),N.lineTo(64+Math.cos(ee)*42,64+Math.sin(ee)*42),N.stroke()}}],U=[],k=E.at(-1).clone().sub(E[0]).normalize(),V=new L().crossVectors(k,new L(0,1,0)).normalize();return I.forEach((N,X)=>{let ee=document.createElement("canvas");ee.width=ee.height=128;let pe=ee.getContext("2d");pe.strokeStyle=pe.fillStyle="#fff",pe.lineWidth=6,pe.lineCap=pe.lineJoin="round",N(pe);let Ae=new di(ee);Ae.anisotropy=8;let K=new sn({map:Ae,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,side:ht,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),te=new tt(new xn(.022,.022),K);te.position.copy(E[0]).lerp(E.at(-1),.28+.17*X).addScaledVector(V,-.0185);{let ae=a(te.position);ae!==null&&(te.position.y=ae+.002);let ge=te.position.clone().addScaledVector(V,-.01),de=te.position.clone().addScaledVector(V,.01),Te=a(ge),Ve=a(de);te.userData.t=Te!==null&&Ve!==null?Math.atan2(Ve-Te,.02):0}te.matrixAutoUpdate=!1;{let ae=V.clone().multiplyScalar(Math.cos(te.userData.t));ae.y+=Math.sin(te.userData.t),te.matrix.makeBasis(ae,k.clone(),ae.clone().cross(k)).setPosition(te.position)}te.renderOrder=4,te.visible=!1,Y.add(te),U.push(te)}),{g:Y,mid:E[P>>1].clone(),set(N,X,ee){q.uH.value=N,q.uA.value=X,ee&&q.uC.value.copy(ee);let pe=X>.003;for(let Ae of Y.children)Ae.visible=pe;U.forEach((Ae,K)=>{let te=Math.exp(-Math.pow((N-(.28+.17*K))/.08,2));Ae.material.opacity=X*(.42+.58*te)})}}}var dn=(i,e,t=0)=>new L(i,e,t),em={a:[0,1,2,3].map(i=>({p:[dn(.1178,.3622-.0093*i),dn(.1236,.3618-.0093*i),dn(.133,.3688-.0093*i)],w:.0054,lift:.0022,z:.0291+2e-4*i,t:.0016,out:.001})),b:[{p:[dn(.1258,.3318),dn(.1312,.3352),dn(.1332,.3448)],w:.003,lift:.001,z:.0306,t:.0016,out:4e-4},{p:[dn(.1212,.3312),dn(.129,.349),dn(.1326,.373)],w:.0034,lift:.0012,z:.0302,t:.0016,out:.0012},{p:[dn(.1196,.3306),dn(.125,.351),dn(.1272,.3752)],w:.0034,lift:.0012,z:.0296,t:.0016,out:8e-4},{p:[dn(.1182,.33),dn(.1208,.351),dn(.1214,.374)],w:.0033,lift:.0012,z:.029,t:.0016,out:4e-4}]};function tm(i){let e={},t=new rt;for(let a in em){let o=new rt,l=[];o.visible=!1,t.add(o),e[a]={G:o,un:l};for(let u of[1,-1])em[a].forEach((c,f)=>{let m=new Ki(...c.p),d=40,A=10,v=H=>c.w*Math.pow(Math.min(1,H/.16),.55)*Math.pow(Math.max(0,1-Math.pow(H,3.4)),.62),g=(H,I,U=0)=>{let k=m.getPoint(H),V=m.getTangent(H),N=-V.y,X=V.x,ee=v(H),pe=a==="a"?1:-1,Ae=Math.pow(Math.max(0,1-I*I*I*I),.5);return dn((k.x+N*ee*I*pe)*u,k.y+X*ee*I*pe,c.z+c.lift*(I*.5+.5)*Math.min(1,H*3)+c.out*H*H+c.t*Ae*Math.min(1,H*9)+U)},p=[],M=[],y=[];for(let H=0;H<=d;H++)for(let I=0;I<=A;I++){let U=.004+.994*Math.pow(H/d,.92),k=Math.sin((I/A*2-1)*Math.PI/2),V=g(U,k);if(p.push(V.x,V.y,V.z),y.push(1),H&&I){let N=H*(A+1)+I,X=N-A-2,ee=N-A-1,pe=N-1;u>0==(a==="a")?M.push(X,pe,ee,ee,pe,N):M.push(X,ee,pe,ee,N,pe)}}((H,I,U,k)=>{let V=new at;V.setAttribute("position",new Be(H,3)),V.setAttribute("aAO",new Be(U,1)),V.setIndex(I),V.computeVertexNormals();let N=new tt(V,k);return N.receiveShadow=!0,o.add(N),N})(p,M,y,i.feather);{let H=[];for(let U=0;U<=30;U++)H.push(g(.05+.945*U/30,.93,-1e-4));let I=new Ui(new pi(H),60,24e-5,6,!1);I.setAttribute("aAO",new Be(new Float32Array(I.attributes.position.count).fill(1),1)),o.add(new tt(I,f===0?i.featherred:i.featheredge))}let _=[],w=[],E=[],P=(H,I,U,k)=>{let V=_.length/3;for(let N of[-1,1])_.push(H.x+I.x*N*k,H.y+I.y*N*k,H.z),w.push(U,N);V&&E.push(V-2,V-1,V,V-1,V+1,V)},S=36;for(let H=0;H<=S;H++){let I=.95-.93*H/S,U=g(I,.12,12e-5),k=m.getTangent(I);P(U,dn(-k.y*u,k.x),H/S*.42,44e-5)}let T=g(.02,.12),D=a==="a"?T.y:.3655-.01*f,B=_.length/3;for(let H=0;H<=24;H++){let I=H/24,U=_.length/3;for(let k of[-1,1])_.push(u*(.1176-.046*I),D+k*44e-5,.0272),w.push(.42+.58*I,k);H&&E.push(U-2,U-1,U,U-1,U+1,U)}let Z=new at;Z.setAttribute("position",new Be(_,3)),Z.setAttribute("aS",new Be(w,2)),Z.setIndex(E);let q={uH:{value:0},uA:{value:0},uI:{value:0},uC:{value:new Oe("#dcdadd")}};l.push(q);let Y=new tt(Z,new ft({uniforms:q,transparent:!0,depthWrite:!1,side:ht,blending:Ai,toneMapped:!1,vertexShader:"attribute vec2 aS;varying vec2 vS;void main(){vS=aS;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vS;uniform float uH,uA,uI;uniform vec3 uC;void main(){float q=uH*1.15-vS.x,on=smoothstep(0.,.05,q),hd=exp(-pow(max(q,0.)*9.,2.))*step(0.,q)*step(uH,.995),w=1.-smoothstep(.35,1.,abs(vS.y)),en=1.-smoothstep(.55,1.,vS.x);vec3 r=vec3(.97,.012,.035);gl_FragColor=vec4((r*(2.2+3.*hd)*on*uA+vec3(1.,.35,.3)*hd*uA+uC*uI*step(vS.x,.42)*(1.-on*uA))*w*en,1.);}"}));Y.renderOrder=7,o.add(Y)})}let n=Array.from({length:8},()=>[0,0,0]),s=new Float32Array(8),r="a";return{g:t,get cur(){return r},use(a){r=a;for(let o in e)e[o].G.visible=o===a},set(a,o,l,u){for(let c=0;c<8;c++){let f=n[c],m=a[c];for(let A=0;A<3;A++)f[A]+=(m-f[A])*(1-Math.exp(-o*(a[c]?26:9))),m=f[A];s[c]=a[c]>.02?Math.min(1,s[c]+o/.42):f[2]<.02?0:s[c];let d=e[r]?.un[c];d&&(d.uH.value=s[c]*s[c]*(3-2*s[c]),d.uA.value=f[2],d.uI.value=l,d.uC.value.copy(u))}}}}async function nm(i){let e=atob(i.z),t=new Uint8Array(e.length);for(let a=0;a<t.length;a++)t[a]=e.charCodeAt(a);i.z="";let n=new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),s=0,r=(a,o,l,u,c,f=0)=>{let m=0;for(let d=0;d<a;d++){let A=0;for(let v=0;v<o;v++)A|=n[s+v*a+d]<<8*v;A>>>=0,m+=A>>>1^-(A&1),l[u+d*c]=m<<f}s+=a*o};return i.geo=i.parts.map(a=>{let o=new Uint16Array(a.nv*3),l=new Int16Array(a.nv*3),u=new Uint16Array(a.nv),c=new Uint32Array(a.ni);for(let f=0;f<3;f++)r(a.nv,3,o,f,3);for(let f=0;f<3;f++)r(a.nv,2,l,f,3,4);r(a.nv,2,u,0,1);for(let f=0;f<u.length;f++)u[f]*=257;return r(a.ni,3,c,0,1),{q:o,n:l,a:u,ix:c}}),i}var Ar=7.84,Ns=4.6,im=[1764,225],yy=`uniform vec3 uC;varying vec2 vQ;
vec4 glass(vec3 p){float t=uC.z/max(.5,uC.z-p.z);vec2 q=uC.xy+(p.xy-uC.xy)*t;vQ=q;vec4 o=projectionMatrix*modelViewMatrix*vec4(q,0.,1.);o.z-=(p.z+6.)*1.6e-6*o.w;return o;}`,sm=`varying vec2 vQ;float edge(){vec2 q=abs(vQ)-vec2(${Ar},1.);float c=(q.x+q.y+.16)*.7071;return max(max(q.x,q.y),c);}`,sf=`vec3 pal(float c,float hot){c=clamp(c,0.,.9999)*3.;vec3 a=vec3(88.,86.,92.),b=vec3(188.,186.,192.),d=vec3(224.,221.,225.),e=vec3(250.,247.,245.);if(hot>.5){a=vec3(120.,6.,26.);b=vec3(232.,20.,46.);d=vec3(255.,92.,64.);e=vec3(255.,232.,214.);}
 vec3 o=c<1.?mix(a,b,c):c<2.?mix(b,d,c-1.):mix(d,e,c-2.);return pow(o/255.,vec3(2.2));}`;function rm(){let i={uC:{value:new L(0,0,20)}};for(let c of["uT","uBeat","uRev","uFlap","uFlow","uSteer","uTuck","uMe","uGl","uGr","uShT","uShD","uBurst","uN","uClear","uFast","uOpen","uTh","uBk","uBst"])i[c]={value:0};i.uN.value=2,i.uBurst.value=i.uShT.value=-1;let e="uniform float uT,uBeat,uRev,uFlap,uFlow,uSteer,uTuck,uMe,uGl,uGr,uShT,uShD,uBurst,uN,uClear,uFast,uOpen,uTh,uBk,uBst;",t=new rt,n=(c,f,m)=>{let d=new tt(c,f);return d.frustumCulled=!1,d.renderOrder=m,t.add(d),d},s=(c,f,m={})=>new ft({uniforms:i,vertexShader:yy+e+sf+c,fragmentShader:sm+e+sf+f,transparent:!0,side:ht,toneMapped:!1,...m}),r=new ft({uniforms:i,vertexShader:"varying vec2 vQ;void main(){vQ=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:sm+e+sf+"void main(){float e=edge();if(e>0.)discard;float lc=clamp((uClear*1.5-abs(vQ.x)/7.84)/.5,0.,1.);lc=lc*lc*(3.-2.*lc);vec3 a=pal(.42,step(.5,uMe));float rim=smoothstep(-.05,0.,e);gl_FragColor=vec4(a*rim*(.25+.75*lc)+vec3(.02,.022,.026)*lc+a*.5*lc*(1.-lc),mix(1.,.10+.62*rim,lc));}",transparent:!0,depthWrite:!1,toneMapped:!1});n(new xn(Ar*2,2),r,4);{let d=Math.ceil(Ar*1.12/.0866025),A=[];for(let P=-d;P<=d;P++)for(let S=0;S<16;S++){let T=Math.sin(Math.abs(P)*127.1+S*311.7)*43758.5453,D=T-Math.floor(T);A.push(P*.173205/2,(S+.5-16/2)*.15,P+S&1?1:-1,D)}let v=A.length/4,g=new Float32Array(v*2),p=new Float32Array(v*8);p.set(A),p.set(A,v*4),g.fill(1,v);let M=new Rs,y=.866,x=[0,1],_=[[0,1],[-y,-.5],[y,-.5]],w=[],E=[];for(let P=0;P<3;P++){let S=_[P],T=_[(P+1)%3];w.push(...S,0,...T,0,0,0,1),E.push(P,P,P)}M.setAttribute("position",new Be(w,3)),M.setAttribute("aF",new Be(E,1)),M.setAttribute("aC",new Pn(p,4)),M.setAttribute("aK",new Pn(g,1)),M.instanceCount=v*2,n(M,s(`attribute vec4 aC;attribute float aK,aF;varying vec3 vCol;varying float vA;
  float gs(float x,float w){return exp(-x*x/(w*w));}
  void main(){float x=aC.x,v=-aC.y,hh=aC.w,up=step(0.,aC.z),U=x/${Ar},a=abs(U),j=aC.y*6.6;vec3 p;float d,c,br,z=0.,run=0.;
   float ed=1.-uMe*1.12+(hh-.5)*.1,hot=uMe>=1.||(uMe>0.&&a>ed)?1.:0.;
   if(aK>.5){d=(.20+.14*sin(uT*1.047-a*5.+j*.5))*(.5+hh*.9);c=.14;br=.42+.5*gs(fract(uT*.09+hh)-.5,.06);z=-${Ns};d*=1.-.75*uClear;float row=abs(aC.y);if(row>.95){float h2=fract(hh*57.31),f=fract(h2+uFlow*.13);d=hh<mix(.16,.62,uFast)?.30+.55*uFast*uBeat:0.;d*=smoothstep(0.,.12,f)*(1.-smoothstep(.88,1.,f));z=-${Ns}*(1.-f*1.04);br=(.35+.9*f)*(.55+.75*uFast);c=.25+.45*f+.2*uFast;run=1.;}}
   else{float c0=(uN+.12)/${Ar},span=1.02-.24*uFast*uBeat+.05*uOpen*uBeat,r=clamp((a-c0*.7)/(span-c0*.7),0.,1.);
    float gl=.42-1.02*sin(pow(r,.72)*2.25)+.5*r*r*r+.03*sin(uT*.8-r*1.6),bq=clamp((uFlap-r*.22)/1.4,0.,1.),bs=sin(bq*6.2832)*sin(bq*3.1416)*1.25,uq=.20-.34*uFast+.62*uOpen+.035*sin(uT*.9-r*1.4)+bs,fy=.26-(.42+.62*uq)*sin(pow(r,.8)*1.9)+.34*(1.-uq)*r*r-.05;
    float yc=mix(gl,fy,uBeat)+U*uSteer*.62,th=(.62*pow(max(0.,1.-r),.75)+.07)*(1.-uBeat*(.30*uFast-.30*uOpen+.18*bs*r)),e=(v-yc)/th;
    d=e<0.?1.+(v-yc)/.21:1.-e/(2.+.9*uBeat*uRev);d=clamp(d,0.,1.)*(a>span?1.-smoothstep(span,span+.05,a):1.);
    float lead=e<0.?clamp(1.+(v-yc)/.2,0.,1.):clamp(1.-e*.75,0.,1.),fe=fract(r*10.+clamp(e,0.,3.)*.55),fr=e>.12?mix(1.,.25+.9*smoothstep(0.,.35,fe)*(1.-.35*fe),clamp((e-.12)*3.,0.,1.)):1.;
    d*=mix(1.,fr,.8);float st=.5+.5*sin(a*26.-uFlow*2.+j*2.1+hh*2.)*sin(a*11.-uFlow+j*1.3);d*=mix(1.,.45+.75*st,clamp(e*.8,0.,1.)*.8);d=clamp(d-(hh-.5)*.28*(1.-lead),0.,1.);
    c=.18+.5*lead*lead+.3*(.5+.5*sin(a*6.-uT*1.047+v*2.+up*.9))+(up>.5?.07:-.05);br=.34+.3*fr+.42*lead;
    if(uMe>0.&&uMe<1.){float k=gs(a-ed,.045);d=max(d,k*.95);c+=k*.7;br=max(br,k);z+=k*.9;}
    float gp=U<0.?uGl:uGr;if(gp>0.&&uMe<1.){float k=smoothstep(1.-.3*gp-.12,.98,a)*gp*(.75+.25*sin(uT*7.-a*24.));d=max(d,k*(.65+.45*hh));c=max(c,.35+k*.55);br=max(br,k);}
    float ht=clamp((uRev*1.12-r)*7.,0.,1.)*lead*lead*uBeat;c+=ht*.42;br=max(br,ht);{float k=gs(fract(r*1.15-uFlow*.17)-.5,.10)*lead*lead*uBeat*smoothstep(.25,.9,uRev);c+=k*.35;br=max(br,k);z+=k*.25;}
    {float pd=(U>0.?uTh:uBk)*uBeat;if(pd>.01){float k=gs(fract(a*1.7+uT*1.35)-.5,.13)*pd*smoothstep(1.02,.8,a);d=max(d,k*clamp(.25+lead,0.,1.));c+=k*.5;br=max(br,k);z+=k*.7;}}
    if(uBst>.01){float k=gs(fract(a*1.2-uFlow*.42)-.5,.16)*uBst*uBeat;d=max(d,k*.75);c+=k*.5;br=max(br,k*1.1);z+=k*.9;}
    if(uShT>=0.&&uShT<.5){float q=uShT/.42,k=gs(a-(uShD>0.?q:1.-q),.07)*(1.-uShT*2.);d=max(d,k*clamp(.35+lead,0.,1.));c+=k*.6;br=max(br,k);z+=k*.8;}
    if(uBurst>=0.&&uBurst<1.1){float k=gs(a-uBurst*1.35,.13)*(1.-uBurst/1.1);d=max(d,k);c+=k*.8;br=max(br,k);z+=k*1.1;}
    /* the wing itself lies in space: root deep, tip towards the driver, feathers falling back from the leading edge */
    z+=mix(-2.5,-.2,smoothstep(0.,1.,r))-max(e,0.)*.40+.34*lead+mix(.10*sin(uT*.8-r*2.4),.35+.45*uOpen-1.5*uFast*r+.9*bs,uBeat)*r+U*uSteer*1.1;
    d*=smoothstep(-.10,.28,abs(x)-uN)*(1.-smoothstep(5.7,6.1,abs(x))*smoothstep(.2,.45,v));}
   if(d<.07){gl_Position=vec4(2.,2.,2.,1.);return;}
   float s=.112*sqrt(d);p=vec3(position.xy*s,position.z*s*1.25);p.y*=aC.z;if(run>.5){p=vec3(position.x*s*.8,position.z*s*.4,-position.y*s*(2.2+5.*uFast));p+=vec3(x,sign(aC.y)*.93,min(z,.3));}else p+=vec3(x,aC.y+aC.z*.0125,min(z,.75));
   float face=aF<.5?.62:aF<1.5?.86:1.16;face*=.82+.3*sin(aF*2.1+uT*.8+x*1.1+hh);float fog=mix(.6,1.15,smoothstep(-3.4,.3,p.z));
   vCol=pal(c,hot)*clamp(br*1.15,.12,1.1)*face*fog*(aK>.5?.55:1.7);vA=aK>.5?1.-.55*uClear:1.;gl_Position=glass(p);}`,"varying vec3 vCol;varying float vA;void main(){if(edge()>-.02)discard;gl_FragColor=vec4(vCol,vA);}"),5)}{let c=[],f=[],m=[],d=(x,_,w,E,P)=>{let S=c.length/3;c.push(...x,..._,...w,...E);for(let T=0;T<4;T++)f.push(P);m.push(S,S+1,S+2,S,S+2,S+3)},A=Ar-.05,v=.95,g=.15,p=[[-A+g,-v],[A-g,-v],[A,-v+g],[A,v-g],[A-g,v],[-A+g,v],[-A,v-g],[-A,-v+g]],M=.016;for(let x=0;x<7;x++)for(let _=0;_<8;_++){let w=p[_],E=p[(_+1)%8],P=S=>[S[0]*(1-M/A),S[1]*(1-M*1.2/v),0];d([...w,0],[...E,0],P(E),P(w),x/7)}for(let x of[-v,v])for(let _=-A+g;_<=A;_+=(2*A-2*g)/8)d([_-.009,x,-Ns],[_+.009,x,-Ns],[_+.009,x,0],[_-.009,x,0],2);for(let x of[-A,A])for(let _ of[-v+g,v-g])d([x,_-.009,-Ns],[x,_+.009,-Ns],[x,_+.009,0],[x,_-.009,0],2);let y=new at;y.setAttribute("position",new Be(c,3)),y.setAttribute("aQ",new Be(f,1)),y.setIndex(m),n(y,s(`attribute float aQ;varying float vB;void main(){vec3 p=position;if(aQ<1.5){float f=fract(aQ+uFlow*.045);p.z=-${Ns}*(1.-f);vB=smoothstep(0.,.25,f)*(1.-smoothstep(.86,1.,f))*(.35+.65*f);}else vB=.16+.30*smoothstep(-${Ns},0.,p.z);gl_Position=glass(p);}`,"varying float vB;void main(){if(edge()>-.015)discard;gl_FragColor=vec4(pal(.55,step(.5,uMe))*vB*mix(.8,1.25,uClear),1.);}",{blending:Ai,depthWrite:!1}),6)}{let c=[[0,0,.62],[.09,0,0],[-.09,0,0],[0,.05,-.1],[1.05,0,-.42],[.42,0,.12],[.3,0,-.16],[-1.05,0,-.42],[-.42,0,.12],[-.3,0,-.16],[.16,0,-.66],[-.16,0,-.66],[0,0,-.36]],f=[0,1,3,0,3,2,1,5,6,5,4,6,2,8,9,8,7,9,1,6,3,2,3,9,3,10,12,3,12,11],m=[];for(let A of f)m.push(...c[A]);let d=new at;d.setAttribute("position",new Be(m,3)),n(d,s(`varying float vS;void main(){vec3 q=position*.62;float w=abs(q.x);q.y+=w*w*(.30+.10*sin(uT*.9))+w*.10;float T=mod(uT,9.),k=T/4.6;if(k>1.){gl_Position=vec4(2.,2.,2.,1.);return;}
   float h=mix(1.05,1.9,k),bk=.55*sin(k*6.28);vec3 f=vec3(sin(h),.05,cos(h));vec3 r=normalize(cross(vec3(0.,1.,0.),f)),y=cross(f,r);vec3 rr=r*cos(bk)+y*sin(bk),yy=y*cos(bk)-r*sin(bk);
   vec3 p=rr*q.x+yy*q.y+f*q.z;p+=vec3(mix(-8.8,8.8,k),.12+.42*sin(k*3.1416+.3),mix(-3.4,.9,sin(k*3.1416)));vS=.5+.5*smoothstep(-3.,.8,p.z)+.25*q.y;gl_Position=glass(p);}`,"varying float vS;void main(){if(edge()>-.015)discard;gl_FragColor=vec4(mix(pal(.98,step(.5,uMe)),vec3(1.),.4)*vS,1.);}"),8)}let a=document.createElement("canvas");[a.width,a.height]=im;let o=a.getContext("2d"),l=new di(a);l.anisotropy=8,i.tT={value:l};let u="";{let f=new Rs,m=new xn(Ar*2,2);f.index=m.index,f.attributes={position:m.attributes.position,uv:m.attributes.uv},f.setAttribute("aL",new Pn(Float32Array.from({length:9},(d,A)=>A/8),1)),f.instanceCount=9,n(f,s("attribute float aL;varying vec2 vU;varying float vL;void main(){vU=uv;vL=aL;vec3 p=position;p.z=mix(-.70,.42,aL)*(abs(p.x)>-1.?1.:0.);gl_Position=glass(p);}","uniform sampler2D tT;varying vec2 vU;varying float vL;void main(){if(edge()>-.01)discard;float a=texture2D(tT,vU).r,f=step(.99,vL);if(abs(vU.x-.5)>.25)a*=f;if(a<.02)discard;gl_FragColor=vec4(mix(pal(.5,step(.5,uMe))*mix(.06,.30,vL),vec3(mix(.95,.74,step(.5,uMe))),f),a*mix(.75,1.,f));}",{depthWrite:!1}),9)}return{root:t,u:i,set(c,f){let m=(x,_)=>i[x].value=_;m("uT",c.t),m("uBeat",c.beat),m("uRev",c.rev),m("uFlap",c.flap),m("uFlow",c.flow),m("uSteer",c.steer),m("uTuck",c.tuck),m("uMe",c.me),m("uGl",c.gl),m("uGr",c.gr),m("uShT",c.shT),m("uShD",c.shD),m("uBurst",c.burst),m("uClear",c.clear),m("uFast",c.fast),m("uOpen",c.open),m("uTh",c.thr),m("uBk",c.brk),m("uBst",c.bst),t.worldToLocal(i.uC.value.copy(f.position)),i.uC.value.z<1&&(i.uC.value.z=1);let d=String(Math.round(c.v*3.6)),A=Math.round((7+10*c.me)*2)/2,v=d+A+c.L+c.R;if(v===u)return;u=v;let[g,p]=im,M=p*(.56+.04*c.me);o.fillStyle="#000",o.fillRect(0,0,g,p),o.fillStyle="#fff";let y=ns(d,M);is(o,d,g/2-y/2-M*.1,p*.79,M,A),m("uN",(Math.max(y,ns("100",M)*.9)/2+M*.12)/(p/2)),is(o,c.L,p*.24,p*.86,p*.14,14),c.R&&is(o,c.R,g-p*.3-ns(c.R,p*.14),p*.86,p*.14,14),l.needsUpdate=!0}}}async function am(i,e){let t=i.createGain();t.gain.value=.9;let n=i.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=3,n.attack.value=.02,n.release.value=.3,t.connect(n),n.connect(i.destination);let s={};await Promise.all(Object.entries(e).map(async([c,f])=>{let m=atob(f),d=new Uint8Array(m.length);for(let A=0;A<d.length;A++)d[A]=m.charCodeAt(A);s[c]=await i.decodeAudioData(d.buffer)}));let r={},a=i.currentTime+.08;for(let c of["pad","air","beat"]){r[c]=i.createGain(),r[c].gain.value=0,r[c].connect(t);let f=i.createBufferSource();f.buffer=s[c],f.loop=!0,f.loopStart=.5,f.loopEnd=.5+40,f.connect(r[c]),f.start(a,1)}let o="",l=null,u=(c,f,m,d)=>{let A=r[c].gain;A.cancelAndHoldAtTime?A.cancelAndHoldAtTime(m):A.cancelScheduledValues(m),A.setTargetAtTime(f,m,d)};return{out:t,set(c,f=i.currentTime){if(c===o)return;let m=o;o=c;let d=g=>a+Math.ceil(Math.max(0,f+.03-a)/(.625*g))*.625*g,A=d(c==="end"?4:1);if(l&&c!=="end"&&(l.gain.setTargetAtTime(0,A,.5),l=null),c==="end"){u("air",0,A,.25),u("beat",0,A,.18),u("pad",0,A,.35);let g=i.createBufferSource(),p=i.createGain();g.buffer=s.end,g.connect(p),p.connect(t),g.start(A),l=p,r.pad.gain.setTargetAtTime(.8,A+7.5,1.8);return}let v={open:[.8,.45,0],glide:[1,1,0],beat:[.72,.3,1]}[c];u("pad",v[0],A,m?.5:1.2),u("air",v[1],A,m?.6:1.6),u("beat",v[2],A,c==="beat"?.12:.45)}}}var om=1/948.6;function rf(i){let e=i.geometry.attributes.position,t=i.geometry.index.array,n=new Map,s=[],r=m=>{let d=Math.round(e.getX(m)*5e3)+","+Math.round(e.getY(m)*5e3)+","+Math.round(e.getZ(m)*5e3),A=n.get(d);return A===void 0&&(n.set(d,A=s.length),s.push(new L().fromBufferAttribute(e,m))),A},a=new Map;for(let m=0;m<t.length;m+=3){let d=[r(t[m]),r(t[m+1]),r(t[m+2])];for(let A=0;A<3;A++){let v=d[A],g=d[(A+1)%3];if(v!==g){let p=Math.min(v,g)*1e6+Math.max(v,g);a.set(p,(a.get(p)||0)+1)}}}let o=new Map,l=(m,d)=>{let A=o.get(m);A?A.push(d):o.set(m,[d])};for(let[m,d]of a)if(d===1){let A=Math.floor(m/1e6),v=m%1e6;l(A,v),l(v,A)}let u=new Set,c=[];for(let m of o.keys()){if(u.has(m))continue;let d=[],A=m;for(;A!==void 0;)u.add(A),d.push(s[A]),A=o.get(A).find(v=>!u.has(v));d.length>100&&c.push(d)}let f=m=>{let d=9,A=-9;for(let v of m)d=Math.min(d,v.z),A=Math.max(A,v.z);return A-d};return c.sort((m,d)=>f(d)-f(m))}function lm(i,e,t){let n=rf(i)[0],s=rf(e)[0];if(!n||!s)return null;let r=480,a=new pi(n,!0,"centripetal"),o=a.getSpacedPoints(r).slice(0,r),l=(A,v)=>{for(let g=0;g<v;g++){let p=A.map(M=>M.clone());for(let M=0;M<r;M++)A[M].copy(p[(M+r-1)%r]).add(p[(M+1)%r]).addScaledVector(p[M],2).multiplyScalar(.25)}};l(o,3);let u=o.map((A,v)=>o[(v+1)%r].clone().sub(o[(v+r-1)%r]).normalize()),c=o.map((A,v)=>{let g=9,p=null;for(let y of s){let x=y.distanceToSquared(A);x<g&&(g=x,p=y)}let M=p.clone().sub(A);return M.addScaledVector(u[v],-M.dot(u[v])).normalize()});l(c,12),c.forEach((A,v)=>A.addScaledVector(u[v],-A.dot(u[v])).normalize());let f=u.map((A,v)=>{let g=A.clone().cross(c[v]).normalize();return g.y<0?g.negate():g}),m=(A,v,g,p,M,y)=>{let _=r*10,w=new Float32Array(_*3),E=new Float32Array(_*3),P=new Float32Array(_).fill(y),S=[],T=new L;for(let q=0;q<r;q++)for(let Y=0;Y<10;Y++){let H=Y/10*2*Math.PI,I=Math.cos(H),U=Math.sin(H),k=q*10+Y;T.copy(o[q]).addScaledVector(c[q],(A+g*I)*om).addScaledVector(f[q],(v+p*U)*om),w.set([T.x,T.y,T.z],k*3),T.set(0,0,0).addScaledVector(c[q],I/g).addScaledVector(f[q],U/p).normalize(),E.set([T.x,T.y,T.z],k*3);let V=q*10+(Y+1)%10,N=(q+1)%r*10+Y,X=(q+1)%r*10+(Y+1)%10;S.push(k,V,N,V,X,N)}let D=new at;if(D.setAttribute("position",new Rt(w,3)),D.setAttribute("normal",new Rt(E,3)),D.setAttribute("aAO",new Rt(P,1)),new L().fromArray(w,S[1]*3).sub(new L().fromArray(w,S[0]*3)).cross(new L().fromArray(w,S[2]*3).sub(new L().fromArray(w,S[0]*3))).dot(new L().fromArray(E,0))<0)for(let q=0;q<S.length;q+=3){let Y=S[q+1];S[q+1]=S[q+2],S[q+2]=Y}D.setIndex(S);let Z=new tt(D,M);return Z.castShadow=!1,Z.receiveShadow=!0,Z},d=new rt;return d.add(m(-1,-1.5,7,5.5,t.alc_fog,.95),m(7.6,-.6,3.2,1.6,t.gap,.3),m(11.6,.6,2,2,t.trimline,1)),d.name="rim",d}function cm(i){let e=performance.now(),t=rf(i);if(t.length<2)return null;let n=i.geometry.attributes.position,s=720,r=.13,a=.5,o=(A,v)=>Math.atan2(Math.abs(A),-(v-r)*a),l=A=>{let v=s+1,g=[new Float32Array(v),new Float32Array(v),new Float32Array(v),new Float32Array(v)],p=A.length;for(let y=0;y<p;y++){let x=A[y],_=A[(y+1)%p];if(!(x.distanceTo(_)>.2))for(let w=0;w<12;w++){let E=w/12,P=Math.abs(x.x+(_.x-x.x)*E),S=x.y+(_.y-x.y)*E,T=x.z+(_.z-x.z)*E,D=Math.round(o(P,T)/Math.PI*s);g[0][D]+=P,g[1][D]+=S,g[2][D]+=T,g[3][D]++}}let M=-1;for(let y=0;y<v;y++)if(g[3][y]){for(let x=0;x<3;x++)if(g[x][y]/=g[3][y],M<0)for(let _=0;_<y;_++)g[x][_]=g[x][y];else for(let _=M+1;_<y;_++)g[x][_]=g[x][M]+(g[x][y]-g[x][M])*(_-M)/(y-M);M=y}for(let y=0;y<3;y++){for(let x=M+1;x<v;x++)g[y][x]=g[y][M];for(let x=0;x<24;x++){let _=g[y].slice();for(let w=1;w<s;w++)g[y][w]=(_[w-1]+2*_[w]+_[w+1])/4}}return g},u=l(t[0]),c=l(t[1]),f=new Float32Array(s+1),m=new Float32Array(s+1);for(let A=0;A<=s;A++)m[A]=Math.hypot(u[0][A]-c[0][A],u[1][A]-c[1][A],u[2][A]-c[2][A]),A&&(f[A]=f[A-1]+Math.hypot(u[0][A]-u[0][A-1],u[1][A]-u[1][A-1],u[2][A]-u[2][A-1]));let d=new Float32Array(n.count*2);for(let A=0;A<n.count;A++){let v=Math.abs(n.getX(A)),g=n.getY(A),p=n.getZ(A),M=o(v,p)/Math.PI*s,y=Math.min(s-1,M|0),x=M-y,_=P=>P[y]+(P[y+1]-P[y])*x,w=Math.hypot(v-_(u[0]),g-_(u[1]),p-_(u[2])),E=Math.hypot(v-_(c[0]),g-_(c[1]),p-_(c[2]));d[A*2]=w/(w+E||1),d[A*2+1]=_(f)}return i.geometry.setAttribute("aRg",new Rt(d,2)),{points:n.count,ms:performance.now()-e|0,front:m[0],mid:m[s>>1],rear:m[s]}}async function um(i){let e=await fetch(i);if(!e.ok)throw Error(i);let t=await e.json(),n=atob(t.z),s=new Uint8Array(n.length);for(let r=0;r<s.length;r++)s[r]=n.charCodeAt(r);return t.z="",t.bits=new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t}function hm(i,e){let t=[],{N:n,NA:s,NE:r,RE:a,C:o,B:l}=i,u=new Map(i.ids.map((p,M)=>[p,M]));for(let p of i.parts){let M=null;if(e.traverse(D=>{D.isMesh&&D.name===p.name&&D.geometry.index?.count===p.n*3&&(M=D)}),!M)continue;let y=M.geometry,x=p.name.startsWith("body"),_=x?y.index.array.slice():y.index.array,w=y.attributes.position.array,E=p.c1-p.c0,P=new Float32Array(E*4);for(let D=0;D<E;D++){let B=D*n*3,Z=Math.min(_.length,B+n*3),q=9,Y=9,H=9,I=-9,U=-9,k=-9;for(let V=B;V<Z;V++){let N=_[V]*3,X=w[N],ee=w[N+1],pe=w[N+2];X<q&&(q=X),X>I&&(I=X),ee<Y&&(Y=ee),ee>U&&(U=ee),pe<H&&(H=pe),pe>k&&(k=pe)}P[D*4]=(q+I)/2,P[D*4+1]=(Y+U)/2,P[D*4+2]=(H+k)/2,P[D*4+3]=Math.hypot(I-q,U-Y,k-H)/2}let S=new at;for(let D in y.attributes)S.setAttribute(D,y.attributes[D]);let T=new Rt(new Uint32Array(_.length),1);T.setUsage(Th),S.setIndex(T),S.boundingSphere=y.boundingSphere,S.boundingBox=y.boundingBox,S.setDrawRange(0,0),S.userData.view=1,x||(M.geometry=S),t.push({m:M,full:y,v:S,I:T,ix:_,sp:P,c0:p.c0,k:E,off:x})}let c={cell:-9,p:new L(1e3,0,0),d:new L,f:0,a:0},f=new Kt,m=new L,d=new xt,A=new Li,v=p=>{let M=p.x-o[0],y=p.y-o[1],x=p.z-o[2],_=Math.hypot(M,y,x);if(_>a[a.length-1])return-1;let w=0;for(;_>a[w];)w++;return w*s*r+Math.min(r-1,Math.acos(Math.max(-1,Math.min(1,y/Math.max(_,1e-6))))/Math.PI*r|0)*s+((Math.atan2(M,x)/(2*Math.PI)+1)*s|0)%s},g={n:0,tris:0,L:t,whole(p){for(let M of t)M.m.geometry=p||M.off?M.full:M.v},update(p,M,y){let x=M&&y?u.get(v(p.position))??-1:-1;for(let S of t){let T=!M||x<0;S.off!==T&&(S.off=T,S.m.geometry=T?S.full:S.v)}if(x<0){c.cell=-9;return}p.getWorldDirection(m);let _=Math.hypot(p.position.x-o[0],p.position.y-o[1],p.position.z-o[2]),w=.03+.04*_;if(x===c.cell&&p.position.distanceTo(c.p)<w&&m.dot(c.d)>.9903&&p.fov<c.f+3&&p.aspect===c.a)return;c.cell=x,c.p.copy(p.position),c.d.copy(m),c.f=p.fov,c.a=p.aspect,f.position.copy(p.position),f.quaternion.copy(p.quaternion),f.fov=Math.min(150,p.fov+26),f.aspect=p.aspect,f.near=p.near,f.far=p.far,f.updateProjectionMatrix(),f.updateMatrixWorld();let E=x*l,P=i.bits;g.n++,g.tris=0;for(let S of t){S.m.updateWorldMatrix(!0,!1),A.setFromProjectionMatrix(d.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse).multiply(S.m.matrixWorld));let T=A.planes,{sp:D,I:B,ix:Z,k:q,c0:Y}=S,H=B.array,I=0,U=-1;for(let k=0;k<=q;k++){let V=!1;if(k<q){let N=Y+k;if(P[E+(N>>3)]>>(N&7)&1){let X=D[k*4],ee=D[k*4+1],pe=D[k*4+2],Ae=D[k*4+3]+w;V=!0;for(let K=0;K<4;K++){let te=T[K],ae=te.normal;if(ae.x*X+ae.y*ee+ae.z*pe+te.constant<-Ae){V=!1;break}}}}if(V)U<0&&(U=k);else if(U>=0){let N=Z.subarray(U*n*3,Math.min(Z.length,k*n*3));H.set(N,I),I+=N.length,U=-1}}S.v.setDrawRange(0,I),B.clearUpdateRanges(),B.addUpdateRange(0,Math.max(3,I)),B.needsUpdate=!0,g.tris+=I/3}}};return g}var nt=i=>document.getElementById(i),gu=i=>new L(...i),Ke=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ge=(i,e,t)=>i+(e-i)*t,gt=(i,e,t)=>(t=Ke((t-i)/(e-i)),t*t*(3-2*t)),bt=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Os=(i,e,t,n)=>(i[0]=bt(i[0],e,t,n),i[1]=bt(i[1],i[0],t,n),i[2]=bt(i[2],i[1],t,n)),fm=i=>i**4*(i*(i-3)+2.5),Da=(i,e,t)=>{i=Ke(i);let n=.5*e+(t-e)+.5*(1-t),s=(i-t)/(1-t);return(i<e?e*fm(i/e):i<t?i-.5*e:t-.5*e+(1-t)*(s-fm(s)))/n},hf=new Oe("#dcdadd"),Cm=new Oe("#f8032e"),$t=new URLSearchParams(location.search),hs=matchMedia("(pointer:coarse)").matches,Pf=!$t.has("ipad")&&(()=>{try{let i=document.createElement("canvas").getContext("webgl2",{powerPreference:"high-performance"}),e=i.getExtension("WEBGL_debug_renderer_info"),t=e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):"";return i.getExtension("WEBGL_lose_context")?.loseContext(),/Intel|UHD|Iris|Radeon\(TM\) (Graphics|Vega)|SwiftShader|Basic Render/i.test(t)&&!/Arc\(TM\) [AB]\d/i.test(t)}catch{return!1}})(),Un=$t.has("lite")||(hs||Pf)&&!$t.has("heavy"),My=0,h={t:0,phase:"glide",p:0,me:0,v:27,s:0,x:0,steer:0,ideal:0,rev:.45,gear:3,thr:0,brk:0,flap:0,reveal:0,revealTo:0,view:null,step:-1,auto:!1,autoT:0,spin:0,light:0,drive:0,intro:1,shifted:-9,moved:-99,yoke:0,wheel:0},Dn={left:0,right:0,up:0,down:0},af=[62,98,138,180,228,280].map(i=>i/3.6),dm=1.42,ii=i=>.007*Math.sin(i/95)+.0046*Math.sin(i/43+.7),Ws=nt("c"),Ye=new eu({canvas:Ws,antialias:!1,powerPreference:"high-performance"});Ye.toneMapping=ra;Ye.toneMappingExposure=1;Ye.shadowMap.enabled=!0;Ye.shadowMap.type=$l;Ye.shadowMap.autoUpdate=!1;var Ut=new Ms,At=new Kt(30,16/9,.02,900),by=new qt(4,4,{type:fn,samples:+$t.get("aa")||(Pf?2:4)}),Bi=new su(Ye,by),Pa=new Aa(new me(4,4),.35,.55,1);Bi.addPass(new ru(Ut,At));Bi.addPass(Pa);var Im=new au;Bi.addPass(Im);{let i=Im.material;i.uniforms.tGlow={value:Pa.renderTargetsHorizontal[0].texture},i.fragmentShader=i.fragmentShader.replace("uniform sampler2D tDiffuse;","uniform sampler2D tDiffuse;uniform sampler2D tGlow;").replace("gl_FragColor = texture2D( tDiffuse, vUv );","gl_FragColor = texture2D( tDiffuse, vUv );gl_FragColor.rgb+=texture2D(tGlow,vUv).rgb;");let e=Pa._fsQuad,t=e.render.bind(e);e.render=n=>{e.material!==Pa.blendMaterial&&t(n)}}var Cf=0,If=0,ff=0,Vs=1,lu=0,Jt=1,ls=1,ba=null,df=!1,pf=0;function cs(){let i=innerWidth,e=innerHeight;Ye.setPixelRatio(Jt),Ye.setSize(i,e,!1),Bi.setPixelRatio(Jt),Bi.setSize(i,e),Un&&Pa.setSize(i*Jt*.5,e*Jt*.5),At.aspect=i/e,At.updateProjectionMatrix()}var Lm=()=>+$t.get("pr")||Math.min(devicePixelRatio||1,2,Math.sqrt((Pf?15e5:hs?22e5:Un?31e5:39e5)/(innerWidth*innerHeight)));Jt=ls=Lm();addEventListener("resize",()=>{let i=Lm();Math.abs(i-ls)>.02&&(Jt=ls=i,ba=null,df=!1,pf=0),cs()});var st={uT:{value:0},uMe:{value:0},uP:{value:0},uRev:{value:0},uFlap:{value:0},uReveal:{value:0},uShell:{value:0},uLampT:{value:null},uLamp:{value:0},uLampI:{value:1},uTq:{value:1},uKeyN:{value:1},uPadR:{value:0},uPadL:{value:0},uLampB:{value:0},uGo:{value:0},uRun:{value:0},uClear:{value:0},uRing:{value:-1},uCue:{value:0},uEnd:{value:0},uAcc:{value:hf.clone()},uAq:{value:hf},uRed:{value:Cm},uLight:{value:0},uV:{value:27},uS:{value:0}},_y=`
uniform float uRing,uCue;uniform float uT,uMe,uP,uRev,uFlap,uReveal,uShell,uClear,uLight,uLamp,uLampI,uLampB,uGo,uRun;uniform float uTq,uKeyN,uPadR,uPadL;uniform sampler2D uLampT;uniform vec3 uAcc,uAq,uRed;
float sH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float sN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sH(i),sH(i+vec2(1.,0.)),f.x),mix(sH(i+vec2(0.,1.)),sH(i+vec2(1.,1.)),f.x),f.y);}
 float triM(vec2 p,float s){vec2 q=vec2(p.x-p.y*.57735,p.y*1.1547)/s;vec2 f=fract(q);vec3 b=f.x+f.y<1.?vec3(f,1.-f.x-f.y):vec3(1.-f.x,1.-f.y,f.x+f.y-1.);return min(b.x,min(b.y,b.z))*3.;}
vec3 stateCol(float k){return mix(uAq,uRed,k);}
`,pm=i=>`if(uGo>.002){vec3 nw=inverseTransformDirection(normal,viewMatrix),rv=reflect(normalize(vC-cameraPosition),nw);float ry=max(rv.y,.08),hz=vC.z+rv.z/ry*2.6,hx=vC.x+rv.x/ry*2.6;float bd=abs(fract((hz-uRun)/9.)-.5)*9.;float lm=smoothstep(1.15,.15,bd)*smoothstep(4.2,2.2,abs(hx))*smoothstep(.06,.32,rv.y);totalEmissiveRadiance+=mix(vec3(1.,.985,.97),vec3(1.,.42,.40),uMe*.55)*lm*uGo*${i}*vAO;}`;function Sy(i,e,t={}){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,st),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aAO;varying float vAO;varying vec3 vL,vC;`+(t.rg?"attribute vec2 aRg;varying vec2 vRg;":"")+(t.vert?"uniform float uPadR,uPadL;":"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.rg?"vRg=aRg;":"")+"vAO=aAO;vL=position;vC=(modelMatrix*vec4(position,1.)).xyz;"+(t.vert||"")),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vAO;varying vec3 vL,vC;`+(t.rg?"varying vec2 vRg;":"")+_y).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(t.discard||"")).replace("#include <color_fragment>",`#include <color_fragment>
`+(t.color||"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(t.rough||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(t.norm||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(t.emit||"")).replace("#include <opaque_fragment>",(/^tail/.test(e)?`outgoingLight=mix(totalEmissiveRadiance,outgoingLight,uTq);
`:"")+`#include <opaque_fragment>
gl_FragColor=clamp(gl_FragColor,vec4(0.),vec4(60.,60.,60.,1.));`).replace("#include <aomap_fragment>",`float ao=${t.ao?`mix(1.,vAO,${t.ao})`:"vAO"};${t.grey?`{vec3 w=vec3(.2126,.7152,.0722);reflectedLight.directDiffuse=mix(reflectedLight.directDiffuse,vec3(dot(reflectedLight.directDiffuse,w)),${t.grey});reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,vec3(dot(reflectedLight.indirectDiffuse,w)),${t.grey});}`:""}reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=mix(ao*ao,1.,.08);reflectedLight.directDiffuse*=mix(ao,1.,.45);reflectedLight.directSpecular*=mix(ao,1.,.4);
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect*=mix(ao*ao,1.,.12);
#endif`)},i.customProgramCacheKey=()=>"alpus-"+e,i}var cu=i=>`{vec3 nw=inverseTransformDirection(normal,viewMatrix),rv=reflect(normalize(vC-cameraPosition),nw);float sil=smoothstep(.19,.10,vC.y)*(1.-uLight*.85);totalEmissiveRadiance+=vec3(.93,.93,1.)*sil*(smoothstep(.0,.10,rv.y)*smoothstep(.42,.14,rv.y)*${i}+(.35+.65*max(0.,-nw.y))*.0085)*(.45+.55*vAO);}`,je=(i,e,t)=>new Oe().setRGB(i/255,e/255,t/255,hn),Ty={vert:"if(abs(position.x)>.109&&position.z<-.0155&&position.z>-.0276)transformed.z+=.0045*(position.x>0.?uPadR:uPadL);",emit:"if(abs(vL.x)>.109&&vL.z<-.0100&&vL.z>-.0276){float pd=vL.x>0.?uPadR:uPadL,ed=max(smoothstep(.1312,.1318,abs(vL.x)),smoothstep(.0305,.0322,abs(vL.y-.3509)));totalEmissiveRadiance+=uRed*pd*(.06+1.5*ed);}"},Dm=new Map,Ze=(i,e,t,n,s={},r={})=>{let a=(l,u)=>Sy(new yn({color:e,roughness:t,metalness:n,...r}),l,u),o=a(i,s);return Un&&s.discard&&Dm.set(o,a(i+"S",{...s,discard:"float edgeGlow=0.,eg=0.;"})),o},mf="float cz=clamp((abs(vL.z+.02))/1.25,0.,1.);float k=smoothstep(cz-.06,cz+.02,uMe*1.14-.07);float wv=.5+.5*sin(uT*mix(1.2,5.5,uMe)+(vL.z<0.?1.:-1.)*vL.z*mix(4.,9.,uMe));",uu=i=>({color:"diffuseColor.rgb*=.12;",emit:mf+`totalEmissiveRadiance+=stateCol(k)*${i.toFixed(2)}*mix(.65+.35*wv,.45+.9*wv,uMe);`}),wy={color:`vec3 sp=vL.xyz;float fw=clamp(1.-length(fwidth(sp))*420.,0.,1.);vec2 su=vec2(atan(sp.x,-sp.z)*.62,sp.y*1.0+length(sp.xz));
float nap=sN(su*vec2(26.,48.))*.40+sN(su*vec2(61.,97.)+7.)*.33+sN(su*vec2(150.,210.)+3.)*.27;float fib=sN(su*vec2(620.,1500.))*.6+sN(su*vec2(1500.,700.)+11.)*.4;
diffuseColor.rgb*=.90+.17*nap;diffuseColor.rgb*=1.+(fib-.5)*.34*fw;
/* feather layers: each band rises slowly and ends in a soft step over the next one; bands follow the narrowing ring to the rear */
float ra=vRg.x,rs=sqrt(vRg.y*vRg.y+.03),ph=pow(ra,.72)*6.2+rs*.95,rf=fract(ph),pw=fwidth(ph),rk=smoothstep(.0,.05,ra)*smoothstep(1.,.95,ra)*smoothstep(.42,.12,pw);
float dn=smoothstep(.80,.88,rf)*smoothstep(1.0,.92,rf),lay=mix(.80,1.12,smoothstep(.0,.82,rf))*mix(1.,.50,dn);
diffuseColor.rgb*=mix(1.,lay,rk)*mix(1.,.74,smoothstep(.45,1.,ra))*mix(.86,1.,smoothstep(.0,.07,ra));`,rg:1,norm:"{float dh=(1.-smoothstep(.78,.84,rf))*1.2-dn*9.;vec2 dp=vec2(dFdx(ph),dFdy(ph))*dh*.0008*rk;vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float dt=dot(px,r1);normal=normalize(abs(dt)*normal-sign(dt)*(dp.x*r1+dp.y*r2));}",rough:"roughnessFactor=clamp(roughnessFactor-.10*(nap-.5),0.,1.);",ao:.62,grey:.85},of=i=>({color:"float n1=fract(sin(dot(floor(vL.xyz*900.),vec3(12.9,78.2,37.7)))*43758.5);diffuseColor.rgb*=.93+.14*n1;"}),Um=`float d=(vC.z+2.05)/4.6-abs(vC.x)*.22+vC.y*.10;float lo=uReveal*1.55-.38;float t=clamp((lo-d)/.30,0.,1.);
float mm=triM(vec2(vC.z,vC.y+abs(vC.x)*.75),.105);if(t>0.&&mm>1.-t*1.02)discard;float edgeGlow=t>0.?smoothstep(.16,0.,(1.-t*1.02)-mm):0.;edgeGlow+=smoothstep(.02,.0,abs(lo-d))*.6*step(.001,uReveal)*step(uReveal,.999);`,zi=Um.replace(/uReveal/g,"uShell"),Zt={seal:Ze("seal",je(12,12,14),.62,0,{discard:zi,emit:cu(".032")}),roof:Ze("roof",new Oe("#aeabb2"),.27,.92,{discard:Um,emit:"totalEmissiveRadiance+=uAcc*edgeGlow*2.2;"+pm(".55")},{clearcoat:.6,clearcoatRoughness:.16}),body:Ze("body",new Oe("#aeabb2"),.27,.92,{discard:zi,color:"float pz=clamp(abs(vL.z-.15)/2.35,0.,1.);float pk=uMe*1.16-pz;float pt=triM(vec2(vL.z,vL.y+abs(vL.x)*.75),.07);float kk=smoothstep(-.02,.02,pk-.10*(1.-pt));",emit:"totalEmissiveRadiance+=uAcc*edgeGlow*2.2+uRed*(1.-smoothstep(0.,.05,abs(pk-.05)))*step(.35,pt)*step(.01,uMe)*step(uMe,.99)*1.5;"+pm(".55")},{clearcoat:.6,clearcoatRoughness:.16,side:ht}),tail:Ze("tail",new Oe(.012,.0125,.014),.22,0,{discard:zi.replace(/edgeGlow/g,"eg"),emit:"float lpx=clamp(fwidth(vC.x)*3303.,.8,60.);if(vC.z>1.6&&uLamp>.001){vec2 lq=vec2(vC.x/.62+.5,(vC.y-.262)/.0581+.5);float fr=uLamp*1.62-.06-lq.x,on=smoothstep(0.,.56,fr),ht=.55*on*exp(-max(fr-.25,0.)*4.);vec3 la=vec3(0.);if(all(greaterThan(lq,vec2(0.)))&&all(lessThan(lq,vec2(1.)))){float sd=(texture2D(uLampT,lq).r-.5)*63.75,w=max(1.+1.5*uMe+2.*uLampB,min(12.,lpx*.62-5.5)),co=clamp(.5-(sd-w)/max(lpx,1.4),0.,1.),gl=max(0.,exp(-max(sd,0.)/10.)-.05);la=on*(mix(uRed,vec3(1.,.62,.56),min(1.,.10+.45*uLampB+.35*smoothstep(-2.,-6.,sd-w)+.40*ht))*co*on*(1.+.9*ht)+uRed*gl*(.24+.25*uLampB+.25*ht));}float pg=exp(-pow(vC.x/.40,2.)-pow((vC.y-.262)/.045,2.));totalEmissiveRadiance+=la*uLampI+uRed*pg*on*(.012+.08*uLampB)*uLampI;}"+cu(".075")},{side:ht,clearcoat:1,clearcoatRoughness:.06}),roofglass:Ze("roofglass",new Oe(.006,.0065,.008),.07,0,{discard:zi,emit:"totalEmissiveRadiance+=uAcc*edgeGlow*2.2;"},{side:ht,clearcoat:1,clearcoatRoughness:.03}),cover:Ze("cover",je(46,46,50),.56,0,{discard:zi.replace(/edgeGlow/g,"eg"),emit:cu(".046"),color:"diffuseColor.a=mix(.90,.98,pow(max(0.,1.-abs(dot(normalize(vNormal),normalize(vViewPosition)))),2.));"},{transparent:!0,depthWrite:!0,side:ei,clearcoat:.35,clearcoatRoughness:.6}),fog:Ze("fog",je(206,211,219),.42,0),graphite:Ze("graphite",je(46,46,49),.52,0),black:Ze("black",je(24,24,26),.48,0),feather:Ze("feather",je(21,21,24),.36,.25,{},{clearcoat:.5,clearcoatRoughness:.3,side:ht}),featheredge:Ze("featheredge",je(206,210,218),.22,.95),featherred:Ze("featherred",je(248,3,46),.4,.1,{emit:"totalEmissiveRadiance+=vec3(.5,.006,.02)*(.25+.75*uMe);"}),ykblack:Ze("ykblack",je(24,24,26),.48,0,{discard:"if(uKeyN>.5&&abs(vL.x)>.1214&&vL.z>.0292&&vL.y<.3695&&vL.y>.3295)discard;"}),slate:Ze("slate",je(80,81,87),.42,0),wing:Ze("wing",je(208,210,216),.21,.94,{color:"float ax=abs(vL.x)/.575;float w=smoothstep(0.,.10,uMe*1.18-ax);float gm=smoothstep(.05,.14,ax);",emit:"float fr=smoothstep(.10,0.,abs(uMe*1.18-ax))*step(.01,uMe)*step(uMe,.99);float tw=triM(vL.xz,.013);totalEmissiveRadiance+=uRed*fr*step(.35,tw)*1.6*gm;"},{clearcoat:.7,clearcoatRoughness:.18}),alc_ink:Ze("alc_ink",je(54,54,58),.95,0,of(),{sheen:.5,sheenRoughness:.7,sheenColor:je(130,130,138)}),alc_fog:Ze("alc_fog",je(138,138,143),.97,0,wy,{sheen:.55,sheenRoughness:.55,sheenColor:je(172,170,174)}),wine:Ze("wine",je(36,25,29),.95,0,of(),{sheen:.4,sheenRoughness:.7,sheenColor:je(120,60,80)}),gap:Ze("gap",je(4,4,5),.9,0),trimline:Ze("trimline",je(120,122,128),.34,.9),bag:Ze("bag",je(98,98,104),.93,0,of(),{sheen:.45,sheenRoughness:.7,sheenColor:je(150,150,158)}),strap:Ze("strap",je(30,30,33),.6,0),helm:Ze("helm",je(104,104,110),.34,.35,{},{clearcoat:.55,clearcoatRoughness:.22}),visor:Ze("visor",je(7,7,9),.3,0,{},{clearcoat:.5,clearcoatRoughness:.24}),redbit:Ze("redbit",je(248,3,46),.5,0),pearl:Ze("pearl",je(210,208,213),.22,.1,{},{iridescence:.3,iridescenceIOR:1.5}),alloy:Ze("alloy",je(196,201,210),.26,.95),tungsten:Ze("tungsten",je(92,96,106),.32,.9),vermilion:Ze("vermilion",je(248,3,46),.58,0),ceramic:Ze("ceramic",je(10,10,13),.25,0,{emit:`vec2 rp=vec2(vL.x,vL.y-.3569);float an=atan(rp.x,rp.y);float u=1.-abs(an)/3.14159;float rr=length(rp);float tm=triM(vec2(an*.076,rr),.0062);float h=fract(sin(floor(an*28.)*12.9)*437.5);
   float cb=smoothstep(u-.05,u+.02,uMe*1.1);float lit=mix(.55+.45*sin(uT*1.1-u*4.),.35+1.4*smoothstep(1.-uRev-.1,1.-uRev+.25,u),uMe);totalEmissiveRadiance+=stateCol(cb)*step(.42+.3*h,tm)*lit*.9*step(.9,normal.z*0.+1.);`}),mark:Ze("mark",je(225,225,225),.4,0,{emit:"float ang=clamp(atan(vL.x,vL.y-.3569)/1.2*.5+.5,0.,1.);totalEmissiveRadiance+=mix(uAq*.9,mix(vec3(1.),uRed*1.6,ang)*step(ang,uRev+.06)*1.6+.08,uMe);"}),light:Ze("light",je(222,220,224),.4,0,{color:"diffuseColor.rgb*=.2;",emit:"totalEmissiveRadiance+=mix(uAq,vec3(1.,.55,.52),uMe)*1.1;"}),edge:Ze("edge",je(255,120,116),.4,0,{color:"diffuseColor.rgb*=.12;",emit:mf+"totalEmissiveRadiance+=mix(uAq*.85,vec3(1.,.16,.17)*1.35,k)*(.75+.25*wv);"}),tballoy:Ze("tballoy",je(196,201,210),.34,.7,{emit:"totalEmissiveRadiance+=vec3(.085,.088,.095)*uMe;"}),tbtungsten:Ze("tbtungsten",je(176,180,188),.3,.75,{emit:"totalEmissiveRadiance+=vec3(.06,.062,.068)*uMe;"}),tbvermilion:Ze("tbvermilion",je(248,3,46),.5,0,{emit:"totalEmissiveRadiance+=vec3(.55,.004,.02)*uMe;"}),tbarmedge:Ze("tbarmedge",je(236,242,250),.35,0,{emit:"totalEmissiveRadiance+=vec3(.16)+vec3(.62)*uMe;"}),netcut:Ze("netcut",je(206,28,26),.5,0),cell:Ze("cell",je(58,62,72),.3,0,{emit:"{float ca=atan(vL.x,vL.y-.348075),aa=abs(ca),cu=abs(uCue),tr=step(0.,ca*uCue)*(1.-smoothstep(cu-.05,cu+.02,aa))*smoothstep(.02,.14,cu)*pow(clamp(aa/max(cu,.05),0.,1.),1.6);float f=1.-aa/3.14159,q=uRing*1.2-f,wv=uRing<0.?0.:exp(-pow(q/.07,2.))+.45*step(0.,q)*exp(-q*3.2)*(1.-smoothstep(.9,1.45,uRing));totalEmissiveRadiance+=vec3(1.,.012,.03)*(.42*tr+1.25*wv);}"}),cue:Ze("cue",je(255,20,24),.5,0,{color:"diffuseColor.rgb*=.2;",emit:"totalEmissiveRadiance+=vec3(1.,.012,.03)*.85;"}),armfrost:Ze("armfrost",je(214,222,232),.34,0,{},{transparent:!0,opacity:.78}),armglass:Ze("armglass",je(120,16,28),.16,0,{color:"diffuseColor.rgb*=.25;",emit:mf+"float at=smoothstep(.08,.16,triM(vL.zx,.035));totalEmissiveRadiance+=stateCol(k)*(.10+.42*at*(.55+.45*wv));"},{transparent:!0,opacity:.62,depthWrite:!1}),armedge:Ze("armedge",je(236,242,250),.35,0,{emit:"totalEmissiveRadiance+=vec3(.16,.17,.18);"}),tri1:Ze("tri1",je(112,14,28),.4,0,uu(.35)),tri2:Ze("tri2",je(168,14,30),.4,0,uu(.7)),tri3:Ze("tri3",je(205,8,20),.4,0,uu(1.15)),tri4:Ze("tri4",je(236,10,22),.4,0,uu(1.7)),screen:Ze("screen",je(6,6,9),.12,0,{},{clearcoat:1,clearcoatRoughness:.03}),clear:Ze("clear",je(224,244,248),.05,0,{},{transparent:!0,opacity:.22,depthWrite:!1}),lens:Ze("lens",je(240,250,252),.03,0,{},{transparent:!0,opacity:.1,depthWrite:!1}),wheel:Ze("wheel",new Oe(.03,.03,.033),.36,.58,{discard:zi.replace(/edgeGlow/g,"eg")}),disc:Ze("disc",je(138,138,144),.4,.85,{discard:zi.replace(/edgeGlow/g,"eg"),color:"{float br=length(vL.yz),ba=atan(vL.y,vL.z)/6.28318,bs=abs(fract((ba+(br-.14)*1.5)*14.)-.5)/14.*6.28318*br,on=smoothstep(.092,.097,br)*(1.-smoothstep(.193,.198,br));diffuseColor.rgb*=mix(1.,.16,on*(1.-smoothstep(.0012,.0022,bs)));}",emit:"{float br=length(vL.yz),q=abs(sin(atan(vL.y,vL.z)+.5));totalEmissiveRadiance+=diffuseColor.rgb*(.035+.16*pow(q,6.))*mix(.5,1.,smoothstep(.07,.10,br));}"},{side:ht}),brake:Ze("brake",je(58,58,63),.42,.35,{discard:zi.replace(/edgeGlow/g,"eg"),emit:"totalEmissiveRadiance+=diffuseColor.rgb*.10*vAO*vAO;"},{side:ht}),hub:Ze("hub",je(200,202,208),.4,.2,{discard:zi.replace(/edgeGlow/g,"eg")}),frost:Ze("frost",je(46,46,50),.56,0,{discard:zi.replace(/edgeGlow/g,"eg"),emit:cu(".046"),color:"float fz=pow(max(0.,1.-abs(dot(normalize(vNormal),normalize(vViewPosition)))),1.6);diffuseColor.a=mix(.90,.98,fz);"},{transparent:!0,depthWrite:!0,side:ei,clearcoat:.35,clearcoatRoughness:.6})};for(let i of Object.values(Zt))i.transparent||(i.side=ht);var vu={...st,uSkyA:{value:0},uRidge:{value:0},uYaw:{value:0}},Nm=`uniform float uLight,uMe,uRidge,uYaw,uT,uEnd;varying vec3 vD;
float tw(float x){return abs(fract(x)-.5)*2.;}float rid(float a,float f,float o){return tw(a*f*.42+o)*.62+tw(a*f*1.13+o*3.1)*.30+tw(a*f*2.9+o*1.7)*.12;}
vec3 sky(vec3 d){float h=d.y;vec3 lt=mix(vec3(.47,.465,.475),vec3(.052,.050,.055),smoothstep(-.02,.42,h));vec3 dk=mix(vec3(.010,.009,.010),vec3(.004,.004,.005),smoothstep(0.,.35,h));dk+=vec3(.40,.013,.028)*(exp(-abs(h)*55.)*.42*mix(.22,1.,uRidge)+exp(-abs(h)*9.)*.16*uRidge)*(.22+.78*pow(max(0.,-d.z),2.));
 lt+=vec3(.42,.41,.40)*exp(-abs(h)*16.)*pow(max(0.,-d.z),3.);/* closing scene: red light behind the parked car */if(uEnd>.001){float q=1.-dot(normalize(vec2(d.x,d.z)+1e-5),vec2(-.487,-.873));dk+=uEnd*vec3(.36,.006,.015)*(exp(-pow((h-.012)/.058,2.))*exp(-q*20.)+.10*exp(-pow(h/.12,2.))*exp(-q*7.));}vec3 c=mix(dk,lt,uLight);
 if(uRidge>.001&&d.z<.4){float a=atan(d.x,-d.z)+uYaw;for(int i=0;i<3;i++){float fi=float(i);float r=(rid(a*1.4,2.2+fi*1.3,fi*2.1)*.13-.012*fi)*(1.-fi*.28);float m=smoothstep(.0015,-.0015,h-r)*uRidge*smoothstep(.38,.05,d.z);vec3 rc=mix(mix(vec3(.10,.018,.03),vec3(.035,.012,.02),fi*.5),mix(vec3(.28,.27,.28),vec3(.05,.048,.052),fi*.5),uLight);c=mix(c,rc,m);}}
 return c;}`,Fm=new tt(new Qi(600,64,32),new ft({side:cn,depthWrite:!1,toneMapped:!1,uniforms:vu,vertexShader:"varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Nm+"void main(){vec3 c=sky(normalize(vD));float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor=vec4(max(c*(1.+n*.05)+n*.0010,0.),1.);}"}));Fm.renderOrder=-10;Ut.add(Fm);var zm=new da(Ye),Ho=new Ms,Sa=null,Af=-1,Ta=null,Yt=[];{let i=(n,s,r,a,o)=>{let l=new tt(new xn(...s),new sn({side:ht}));l.position.set(...n),l.lookAt(0,0,0),Ho.add(l),Yt.push([l.material,new Oe(r),a,o])},e=new tt(new Qi(40,24,16),new sn({side:cn}));Ho.add(e),Yt.push([e.material,new Oe("#b8b6ba"),.62,.022]);let t=new tt(new _s(40,24),new sn);t.rotation.x=-Math.PI/2,t.position.y=-2.2,Ho.add(t),Yt.push([t.material,new Oe("#acaaaf"),.45,.012]),i([0,11,0],[5,20],"#ffffff",3.6,3),i([-13,5,2],[14,1.6],"#eaf2ff",3.2,3.4),i([13,6,-3],[14,1.1],"#fff4ec",3.4,2.8),i([2,3.2,-16],[12,.7],"#ffffff",2.2,2.6),i([0,4,16],[13,.8],"#ffe9e6",1.8,2),i([-9,1.2,-10],[1,5],"#ffffff",1.5,1.6),i([-14,-.5,0],[22,2.3],"#f4f2f4",.5,1.15),i([14,-.5,0],[22,2.3],"#f4f2f4",.5,1.15),i([10,.6,10],[8,.35],"#ff3040",.2,5)}var mm=Yt.length-1;function Om(i,e,t=0,n=1,s=0){let r=i*50+e*3+t*7+n*90+s*31;if(!(Math.abs(r-Af)<.0015)){Af=r;for(let[a,o,l,u]of Yt)a.color.copy(o).multiplyScalar(Ge(u,l,i));if(i<.5&&Yt[mm][0].color.lerp(Ym.clone().multiplyScalar(.8),1-e),Yt[2][0].color.multiplyScalar(Ge(1,1.35,e*(1-i))),Yt[8][0].color.multiplyScalar(n),Yt[9][0].color.multiplyScalar(n),t>0)for(let a of[3,4,6,7,8,9])Yt[a][0].color.lerp(Am,t*(a>7?.8:.93)*(a===3||a===7?1:1-s));s>0&&(Yt[5][0].color.lerp(Am,.95*s),Yt[6][0].color.multiplyScalar(1-.55*s),Yt[9][0].color.multiplyScalar(1-.45*s),Yt[8][0].color.multiplyScalar(1-.8*s),Yt[mm][0].color.multiplyScalar(1-s)),Ry()}}function Ey(){let i="void main(){gl_Position=vec4(position,1.);}",e=new at;e.setAttribute("position",new Be([-1,-1,0,3,-1,0,-1,3,0],3));let t=new Ms,n=new tt(e);n.frustumCulled=!1,t.add(n);let s=new $i(-1,1,1,-1,0,1),r=Yt.map(A=>A[0].color.clone()),a=[],o=Math.ceil(Yt.length/4),l=0,u=0,c=A=>new qt(l,u,{type:fn,format:Fn,colorSpace:ji,depthBuffer:!1,generateMipmaps:!1,minFilter:gn,magFilter:gn,...A}),f=new ft({glslVersion:ca,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{a:{value:null},b:{value:null},c:{value:null},d:{value:null}},vertexShader:i,fragmentShader:"uniform sampler2D a,b,c,d;out vec4 o;void main(){ivec2 p=ivec2(gl_FragCoord.xy);o=vec4(texelFetch(a,p,0).r,texelFetch(b,p,0).r,texelFetch(c,p,0).r,texelFetch(d,p,0).r);}"});for(let A=0;A<o;A++){let v=[];for(let p=0;p<4;p++){let M=A*4+p;Yt.forEach((y,x)=>y[0].color.setScalar(x===M?1:0)),v.push(zm.fromScene(Ho,.012,.1,100))}l=v[0].width,u=v[0].height;let g=c({minFilter:nn,magFilter:nn});v.forEach((p,M)=>f.uniforms["abcd"[M]].value=p.texture),n.material=f,Ye.setRenderTarget(g),Ye.render(t,s),v.forEach(p=>p.dispose()),a.push(g)}Yt.forEach((A,v)=>A[0].color.copy(r[v])),f.dispose(),Sa=c({mapping:Cs}),Sa.texture.mapping=Cs;let m=Yt.length,d={col:{value:Yt.map(()=>new L)}};a.forEach((A,v)=>d["t"+v]={value:A.texture}),n.material=new ft({glslVersion:ca,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:d,vertexShader:i,fragmentShader:a.map((A,v)=>"uniform sampler2D t"+v+";").join("")+"uniform vec3 col["+m+"];out vec4 o;void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec3 c=vec3(0.);vec4 v;"+a.map((A,v)=>"v=texelFetch(t"+v+",p,0);"+[0,1,2,3].filter(g=>v*4+g<m).map(g=>"c+=col["+(v*4+g)+"]*v."+"xyzw"[g]+";").join("")).join("")+"o=vec4(c,1.);}"}),Ta={s:t,c:s,u:d},Ye.setRenderTarget(null)}function Ry(){if($t.has("oldenv")){let n=zm.fromScene(Ho,.012,.1,100);Ut.environment=n.texture,Sa?.dispose(),Sa=n;return}Ta||Ey(),Yt.forEach((n,s)=>{let r=n[0].color;Ta.u.col.value[s].set(r.r,r.g,r.b)});let i=Ye.getRenderTarget(),e=Ye.toneMapping,t=Ye.autoClear;Ye.toneMapping=gi,Ye.setRenderTarget(Sa),Ye.render(Ta.s,Ta.c),Ye.setRenderTarget(i),Ye.toneMapping=e,Ut.environment=Sa.texture}var un=new bo("#fff6ee",1.6);un.position.set(2.6,5,1.4);un.castShadow=!0;Object.assign(un.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:.5,far:12});un.shadow.mapSize.set(2048,2048);un.shadow.bias=-4e-4;un.shadow.normalBias=.008;un.shadow.radius=5;Ut.add(un);var Hs=[],Ti=new Mo("#fff",0,1.6,1.6),_i=Ti.clone();Ti.position.set(0,.05,-.45);_i.position.set(0,.22,.95);Ut.add(Ti,_i);var Am=new Oe(3.4,.05,.12),Tn=-2.35122795*.195,Py={color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uShadow:{value:null},uShSize:{value:new me(1,1)},uShPos:{value:new me},uRefl:{value:1},uRoad:{value:0},uK:{value:new me},uX:{value:0},uH:{value:0},uSh:{value:1},uShell:st.uShell,uGo:st.uGo,uRun:st.uRun},ri=new Do(new xn(1100,1100),{textureWidth:Un?768:1024,textureHeight:Un?432:576,clipBias:.001,multisample:0,shader:{name:"floor",uniforms:Py,vertexShader:"uniform mat4 textureMatrix;varying vec4 vUv4;varying vec3 vW;void main(){vUv4=textureMatrix*vec4(position,1.);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Nm.replace("varying vec3 vD;","")+`uniform sampler2D tDiffuse,uShadow;uniform vec2 uShSize,uShPos,uK;uniform float uRefl,uRoad,uX,uH,uSh,uS,uShell,uGo,uRun;uniform vec3 uAcc;varying vec4 vUv4;varying vec3 vW;
 float ln(float x,float c,float w){float f=fwidth(x)*1.2;return smoothstep(w+f,w-f,abs(x-c))*clamp(w/f*1.4,.25,1.);}
 void main(){vec3 dir=normalize(vW-cameraPosition);float dist=length(vW-cameraPosition);
  vec3 lt=vec3(.064,.062,.066),dk=vec3(.014,.012,.016);vec3 c=mix(dk,lt,uLight);
  float D=-vW.z+1.42;float cc=uK.x*D*D*.5+uK.y*D*D*D/6.-uH*D;float lx=vW.x-cc+uX;
  float inR=smoothstep(3.75,3.65,abs(lx))*uRoad;vec3 rd=mix(vec3(.020,.018,.024),vec3(.040,.039,.042),uLight);c=mix(c,rd,inR*.85);
  float pool=exp(-dot(vW.xz,vW.xz)*.045);float cone=smoothstep(3.6,1.2,length((vW.xz-vec2(.0,-.4))*vec2(1.,.72)));c+=mix(vec3(.030,.029,.031)*pool+vec3(.105,.102,.104)*cone,vec3(.122,.120,.125)*pool,uLight)*(1.-uRoad*.85);
  if(uGo>.002){float fz=vW.z-uRun,side=abs(vW.x),bd=abs(fract(fz/9.)-.5)*9.,far=smoothstep(11.,3.,abs(vW.z));vec3 lc=mix(vec3(1.,.985,.97),vec3(1.,.30,.28),uMe*.7);
   c+=lc*.085*uGo*far*smoothstep(2.4,.2,bd)*smoothstep(5.2,1.2,side); /* pools of light on the road */
   float w=fwidth(vW.x)*1.2,dz=abs(fract(fz/3.)-.5)*3.;c+=lc*.17*uGo*far*smoothstep(.020+w,.020-w,abs(side-1.5))*clamp(.026/w,.3,1.)*smoothstep(.85,.60,dz);}
  vec2 su=(vW.xz-uShPos)/uShSize+.5;float ao=1.;if(all(greaterThan(su,vec2(0.)))&&all(lessThan(su,vec2(1.))))ao=texture2D(uShadow,vec2(su.x,1.-su.y)).r;float gone=smoothstep(0.,.30,uShell*1.55-.38-(vW.z+2.05)/4.6+abs(vW.x)*.22);c*=mix(1.,ao,uSh*(1.-gone)*(1.-smoothstep(.85,1.,uShell)));
  if(uRefl>.01){vec2 uv=vUv4.xy/vUv4.w;vec3 r=vec3(0.);float tw=0.;float bl=.0016+.0035*clamp(dist*.05,0.,1.);${Un?"for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){":"for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){"}float w=exp(-float(i*i+j*j)*.35);r+=texture2D(tDiffuse,uv+vec2(float(i),float(j)*1.8)*bl).rgb*w;tw+=w;}r/=tw;
   float fr=.10+.9*pow(max(0.,1.-max(0.,-dir.y)),4.);float near=smoothstep(9.,1.5,length(vW.xz));c+=min(r,vec3(2.))*uRefl*fr*mix(.75,.30,uLight)*near;}
  float e=ln(abs(lx),3.35,.055);c=mix(c,uAcc*mix(1.5,1.1,uLight),e*mix(.0,.85,uRoad));
  float f=clamp(1.-exp(-dist*dist*mix(.0016,.00004,uRoad)),0.,1.);vec3 hz=sky(normalize(vec3(dir.x,.0005,dir.z)));c=mix(c,hz,smoothstep(0.,1.,f));
  gl_FragColor=vec4(c,1.);
  }`}});ri.material.toneMapped=!1;ri.rotation.x=-Math.PI/2;ri.position.y=Tn;Ut.add(ri);for(let i of["uGo","uRun","uShell","uEnd","uLight","uMe","uT","uAcc","uS","uP","uRev"])ri.material.uniforms[i]=st[i];ri.material.uniforms.uRidge={value:0};ri.material.uniforms.uYaw=vu.uYaw;var wi=ri.material.uniforms,Cy=ri.onBeforeRender;ri.onBeforeRender=function(...i){if(wi.uRefl.value<.01)return;let e=yt.visible;Un&&st.uShell.value<=.001&&!window.noHide&&(yt.visible=!1),ri.userData.on=1;let t=Ca.map(n=>n.visible);Ca.forEach(n=>n.visible=!1),xm(!0),Cy.apply(this,i),xm(!1),Ca.forEach((n,s)=>n.visible=t[s]),yt.visible=e};var Ca=[],km=new rt,Sn=new rt,yt=new rt,Mr=new rt,zs=new rt,ks=new rt;Ut.add(km);km.add(Sn,yt);var Gs=new tt(new xn(4.2,3),new ft({transparent:!0,depthWrite:!1,blending:Ai,uniforms:{uA:{value:0}},vertexShader:"varying vec2 vP;void main(){vP=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vP;uniform float uA;void main(){vec2 p=vec2(vP.x,vP.y<.35?(vP.y-.35)/1.35:(vP.y-.35)/.65);float a=exp(-dot(p,p)*4.2)*smoothstep(1.,.6,length(vP));gl_FragColor=vec4(vec3(.97,.012,.03)*a*uA,1.);}"}));Gs.rotation.x=-Math.PI/2;Gs.position.set(0,0,2.95);Gs.renderOrder=1;Gs.visible=!1;Ut.add(Gs);yt.add(Mr);Mr.add(zs);yt.add(ks);var Si=new L(0,1.785*.195,0),ko={};window.ALPUS_ADD=i=>{ko[{ext:"exterior",int:"interior"}[i.kind]]=i};var gm=async(i,e,t)=>{if(!location.protocol.startsWith("http"))return Iy(i);let n=await fetch(i);if(!n.ok)throw new Error(i);let s=(window.ALPUS_MODELS.mb?.[i.split("/").pop()]||25)*1048576,r=n.body.getReader(),a=[],o=0;for(;;){let{done:u,value:c}=await r.read();if(u)break;a.push(c),o+=c.length,nt("bar").style.transform=`scaleX(${e+(t-e)*Math.min(1,o/s)})`}let l=await new Blob(a).text();window.ALPUS_ADD(i.endsWith(".json")?await nm(JSON.parse(l)):JSON.parse(l.slice(l.indexOf("(")+1,l.lastIndexOf(")"))))},Iy=i=>new Promise((e,t)=>{let n=document.createElement("script");n.src=i,n.onload=e,n.onerror=()=>t(new Error(i)),document.head.appendChild(n)});function Ly(i){let e=i.geometry.attributes.position,t=e.count,n=0,s=0,r=0,a=0,o=0,l=0,u=0,c=0;for(let m=0;m<t;m++)n+=e.getX(m),s+=e.getY(m),r+=e.getZ(m);n/=t,s/=t,r/=t;for(let m=0;m<t;m++){let d=e.getX(m)-n,A=e.getY(m)-s,v=e.getZ(m)-r;a+=d*d,o+=v*v,l+=d*v,u+=d*A,c+=v*A}let f=a*o-l*l;return new L(-(u*o-c*l)/f,1,-(c*a-u*l)/f).normalize()}var Vo=[],vm=[],Ia=null;function Dy(i){let e=i.index.array,t=i.attributes.position.array,n=t.length/3,s=.014;if(e.length<24e3)return null;let r=new Map,a=new Uint32Array(n);for(let u=0;u<n;u++){let c=Math.round((t[u*3]+3)/s)+Math.round((t[u*3+1]+3)/s)*1024+Math.round((t[u*3+2]+3)/s)*1048576,f=r.get(c);f===void 0&&r.set(c,f=u),a[u]=f}let o=[];for(let u=0;u<e.length;u+=3){let c=a[e[u]],f=a[e[u+1]],m=a[e[u+2]];c!==f&&f!==m&&c!==m&&o.push(c,f,m)}let l=new at;for(let u in i.attributes)l.setAttribute(u,i.attributes[u]);return l.setIndex(new Rt(new Uint32Array(o),1)),l.boundingSphere=i.boundingSphere,l}var xm=i=>{for(let e of Vo)i&&(e.was=e.m.geometry),e.m.geometry=i?e.q:e.was},Uy=new qt(2,2),Ny=new Ms,ES=new $s,Bm=[],Fy=Ye.shadowMap.render,vr=null,xu=null,yu=!0;Ye.shadowMap.render=(i,e,t)=>{xu&&Fy.call(Ye.shadowMap,[un],xu,t)};function ym(i,e){let t=Ye.getContext(),n=un.shadow.mapSize.x;Ye.initRenderTarget(i),Ye.setRenderTarget(e),t.bindFramebuffer(t.READ_FRAMEBUFFER,Ye.properties.get(i).__webglFramebuffer),t.disable(t.SCISSOR_TEST),t.blitFramebuffer(0,0,n,n,0,0,n,n,t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,Ye.properties.get(e).__webglFramebuffer)}function Mm(i,e){Ia?.whole(!0);let t=Ye.clear;e||(Ye.clear=()=>{}),xu=i,Ye.shadowMap.needsUpdate=!0,Ye.setRenderTarget(Uy);let n=Ye.autoClear;Ye.autoClear=!1,Ye.render(Ny,At),Ye.autoClear=n,xu=null,Ye.clear=t,Ia?.whole(!1)}function Hm(){if(h.shD0&&(h.shD0=!1,Ye.shadowMap.needsUpdate=!0),!Ye.shadowMap.needsUpdate)return;Ut.updateMatrixWorld(),un.updateMatrixWorld(),un.target.updateMatrixWorld();let i=Bm.filter(e=>e.visible);if(yu||!vr){for(let e of i)e.visible=!1;Mm(Ut,!0);for(let e of i)e.visible=!0;vr||(vr=new qt(2048,2048,{minFilter:nn,magFilter:nn})),Ye.initRenderTarget(vr),ym(un.shadow.map,vr),yu=!1}else ym(vr,un.shadow.map);if(yt.visible)for(let e of i)Mm(e,!1);Ye.shadowMap.needsUpdate=!1,Ye.setRenderTarget(null)}function Vm(i){let e=atob(i),t=e.length,n=new Uint8Array(t);for(let s=0;s<t;s++)n[s]=e.charCodeAt(s);return n.buffer}function bm(i,e){let t=i.geo?null:Vm(i.bin),n=[];i.bin="";for(let[s,r]of i.parts.entries()){let a,o,l,u;if(i.geo)({q:a,n:o,a:l,ix:u}=i.geo[s]),i.geo[s]=null;else{let d=r.off;a=new Uint16Array(t,d,r.nv*3),d+=r.nv*6,o=new Int16Array(t,d,r.nv*3),d+=r.nv*6,l=new Uint16Array(t,d,r.nv),d+=r.nv*2,d+=(4-(d-r.off)%4)%4,u=new Uint32Array(t,d,r.ni)}let c=new Float32Array(r.nv*3);for(let d=0;d<r.nv;d++)for(let A=0;A<3;A++)c[d*3+A]=r.min[A]+a[d*3+A]/65535*(r.max[A]-r.min[A]);let f=new at;f.setAttribute("position",new Rt(c,3)),f.setAttribute("normal",new Rt(o.slice(),3,!0)),f.setAttribute("aAO",new Rt(l.slice(),1,!0)),f.setIndex(new Rt(u.slice(),1)),f.computeBoundingSphere();let m=new tt(f,Zt[r.mat]||Zt.graphite);if(m.name=r.rig+"|"+r.mat,m.castShadow=!m.material.transparent,m.receiveShadow=!0,e(r,m),Un){let d=Dy(f);d&&m.traverse(A=>A.isMesh&&Vo.push({m:A,g:f,q:d}))}n.push(m)}return n}var wa;var Zn,si,Ln,Go,Ea,yr,zy=[["GLIDE",8,"#dcdadd"],["BEAT",19,"#ff1a30"]],Wo=(i,e)=>{i.setAttribute("aAO",new Rt(new Float32Array(i.attributes.position.count).fill(1),1));let t=new tt(i,e);return t.castShadow=!0,t},ki=new rt;ki.visible=!1;ki.userData.m=[];Ut.add(ki);function Oy(i){let e=Hs.find(y=>y.parent.position.x>0&&y.parent.position.z<0),t=e.parent.position,n=.297,s=.09,r=.144,a=.018,o=0;for(let y of Hs)y.parent.position.z<0&&(y.parent.position.x-=Math.sign(y.parent.position.x)*a);{let y=new Set;for(let x of Hs)x.parent.position.z<0&&x.traverse(_=>{if(!_.isMesh||y.has(_.geometry))return;y.add(_.geometry);let w=_.geometry.attributes.position;for(let E=0;E<w.count;E++){let P=w.getX(E),S=Math.hypot(w.getY(E),w.getZ(E));if(P>s&&S<.33){let T=1-gt(.302,.33,S);w.setX(E,Ge(P,s+(P-s)*(r-s)/(.1655-s),T))}}w.needsUpdate=!0})}e.traverse(y=>{if(!y.isMesh)return;let x=y.geometry.attributes.position;for(let _=0;_<x.count;_++)Math.hypot(x.getY(_)-(y.position.y?-y.position.y:0),x.getZ(_)-(y.position.z?-y.position.z:0))<n&&(o=Math.max(o,Math.abs(x.getX(_)+y.position.x)))});{let y=(P,S=72)=>{let T=new ir(P.map(D=>new me(D[0],D[1])),S);return T.rotateZ(-Math.PI/2),T},x=(P,S,T,D)=>{let B=Wo(S,T);B.geometry.attributes.aAO.array.fill(D),B.castShadow=!1,B.receiveShadow=!0,B.name="brake|"+(T===Zt.disc?"disc":"brake"),P.add(B)},_=(P,S,T,D,B)=>{let Y=y([[.08,P-.0095],[.2035,P-.0095],[.205,P-.0095+.0015],[.205,P+.0095-.0015],[.2035,P+.0095],[.088,P+.0095],[.084,P+.0095+.003],[.078,S-.004],[.074,S],[5e-4,S]],96),H=y([[5e-4,T+.012],[.07,T+.012],[.085,T+.006],[.11,T],[.215,T-.004],[.252,T-.012],[.258,T-.02]],72),I=new ln,U=.5,k=.007;I.absarc(0,0,.226-k,B-U,B+U,!1),I.absarc(0,0,.14+k,B+U*.92,B-U*.92,!0),I.closePath();let V=D[1]-D[0],N=new Gn(I,{depth:V-2*k,bevelEnabled:!0,bevelThickness:k,bevelSize:k,bevelSegments:4,curveSegments:28});return N.translate(0,0,D[0]+k),N.rotateY(Math.PI/2),{disc:Y,plate:H,c:N}},w=_(.004,.072,-.125,[-.04,.046],2.55),E=_(-.112,-.09,-.148,[-.146,-.074],3.85);for(let P of Hs){let S=P.parent.position.z<0?w:E;x(P,S.disc.clone(),Zt.disc,.8),x(P.parent,S.plate.clone(),Zt.brake,.5),x(P.parent,S.c.clone(),Zt.brake,.9)}}for(let y of[1,-1]){let _=-.046+(t.z+1.35)*.055-t.y,w=Math.atan(-y*.055),E=Math.asin(_*Math.cos(w)/n),P=new ln;P.absarc(0,0,n,Math.PI-E+w,2*Math.PI+E+w,!1),P.closePath();let S=new Gn(P,{depth:.004,bevelEnabled:!0,bevelThickness:.0014,bevelSize:.0014,bevelSegments:2,curveSegments:96});S.rotateY(Math.PI/2),y<0&&S.rotateY(Math.PI),S.translate(y*(Math.abs(t.x)+o+.0035),t.y,t.z);let T=Wo(S,Zt.cover);T.geometry.attributes.aAO.array.fill(.8),T.castShadow=!1,T.name="cover|cover",i.add(T)}{let y=document.createElement("canvas");y.width=2048,y.height=192;let x=y.getContext("2d",{willReadFrequently:!0});x.fillStyle="#000",x.fillRect(0,0,2048,192),x.fillStyle="#fff",x.scale(2,2);{x.strokeStyle="#fff",x.lineWidth=4,x.lineJoin="miter",x.miterLimit=3,x.lineCap="butt";let X=176/2,ee=pe=>{x.beginPath(),pe(X,X+128),x.stroke(),X+=180};ee((pe,Ae)=>{x.moveTo(pe,70),x.lineTo(pe+128*.39,26),x.lineTo(Ae-128*.39,26),x.lineTo(Ae,70);let K=.3;x.moveTo(pe+128*.39*K,70-44*K),x.lineTo(Ae-128*.39*K,70-44*K)}),ee((pe,Ae)=>{x.moveTo(pe,26),x.lineTo(pe,70),x.lineTo(Ae,70)}),ee((pe,Ae)=>{x.moveTo(pe,70),x.lineTo(pe,26),x.arcTo(Ae,26,Ae,54.16,13),x.arcTo(Ae,54.16,pe,54.16,13),x.lineTo(pe,54.16)}),ee((pe,Ae)=>{x.moveTo(pe,26),x.arcTo(pe,70,Ae,70,13),x.arcTo(Ae,70,Ae,26,13),x.lineTo(Ae,26)}),ee((pe,Ae)=>{x.moveTo(Ae,26),x.arcTo(pe,26,pe,48,11),x.arcTo(pe,48,Ae,48,11),x.arcTo(Ae,48,Ae,70,11),x.arcTo(Ae,70,pe,70,11),x.lineTo(pe,70)})}let _=2048,w=192,E=x.getImageData(0,0,_,w).data,P=Y=>{let H=new Float32Array(_*w),I=new Float32Array(_),U=new Int32Array(_),k=new Float32Array(_+1);for(let V=0;V<_;V++){let N=1e4;for(let X=0;X<w;X++)N=E[(X*_+V)*4]>127!==Y?0:N+1,H[X*_+V]=N;N=1e4;for(let X=w-1;X>=0;X--)N=Math.min(N+1,H[X*_+V]),H[X*_+V]=N}for(let V=0;V<w;V++){for(let X=0;X<_;X++)I[X]=Math.min(1e8,H[V*_+X]**2);let N=0;U[0]=0,k[0]=-1e20,k[1]=1e20;for(let X=1;X<_;X++){let ee;do ee=(I[X]+X*X-I[U[N]]-U[N]*U[N])/(2*X-2*U[N]);while(ee<=k[N]&&--N>-1);N++,U[N]=X,k[N]=ee,k[N+1]=1e20}N=0;for(let X=0;X<_;X++){for(;k[N+1]<X;)N++;H[V*_+X]=Math.sqrt((X-U[N])**2+I[U[N]])}}return H},S=P(!1),T=P(!0),D=_/2,B=w/2,Z=new Uint8Array(D*B*4);for(let Y=0;Y<B;Y++)for(let H=0;H<D;H++){let I=0;for(let[k,V]of[[0,0],[1,0],[0,1],[1,1]]){let N=(w-1-(Y*2+V))*_+H*2+k;I+=S[N]-T[N]}let U=(Y*D+H)*4;Z[U]=Z[U+1]=Z[U+2]=Math.max(0,Math.min(255,127.5+I/4*4)),Z[U+3]=255}let q=new er(Z,D,B);q.magFilter=q.minFilter=gn,q.needsUpdate=!0,st.uLampT.value=q}let l=(y,x,_=.006)=>{let w=x.clone().sub(y),E=new sn({color:"#dfe2e6",transparent:!0,toneMapped:!1}),P=new tt(new Vn(_,_,w.length()),E);P.position.copy(y).add(x).multiplyScalar(.5),P.lookAt(x),ki.add(P),ki.userData.m.push(E)},u=(y,x)=>{let _=document.createElement("canvas");_.width=512,_.height=128;let w=_.getContext("2d");w.fillStyle="#fff",Gp(w,y,(512-Vp(y,78))/2,104,78,3);let E=new di(_);E.anisotropy=8;let P=new $r({map:E,transparent:!0,toneMapped:!1,depthTest:!1}),S=new ao(P);S.scale.set(.6,.15,1),S.position.copy(x),S.renderOrder=6,ki.add(S),ki.userData.m.push(P)},c=(y,x,_)=>new L(y,x,_),f=Tn+.012,m=-1.979,d=2.448,A=1.36,v=1.03,g=.782;l(c(A,f,m),c(A,f,d));for(let y of[m,d])l(c(A-.09,f,y),c(A+.09,f,y));u("4200",c(A+.32,f+.03,.23));let p=m-.32;l(c(-v,f,p),c(v,f,p));for(let y of[-v,v])l(c(y,f,p-.09),c(y,f,p+.09));u("1950",c(0,f+.03,p-.3));let M=d+.14;l(c(A,f,M),c(A,g,M));for(let y of[f,g])l(c(A-.09,y,M),c(A+.09,y,M));u("1130",c(A+.02,(f+g)/2,M+.36))}function ky(...i){let o=new Float32Array(5760).fill(Tn+.02);for(let{geometry:{attributes:{position:g}}}of i)for(let p=0;p<g.count;p++){let M=Math.round((g.getX(p)- -1.1)/2.2*47),y=Math.round((g.getZ(p)- -2.1)/(2.45- -2.1)*119);M>=0&&M<48&&y>=0&&y<120&&(o[y*48+M]=Math.max(o[y*48+M],g.getY(p)))}let l=(g,p)=>{let M=Ke((g- -1.1)/2.2*47,0,46.999),y=(p- -2.1)/(2.45- -2.1)*119;if(y<0||y>=119)return Tn+.02;let x=M|0,_=y|0,w=M-x,E=y-_;return Ge(Ge(o[_*48+x],o[_*48+x+1],w),Ge(o[(_+1)*48+x],o[(_+1)*48+x+1],w),E)},u=26,c=260,f=[],m=[],d=[],A=[];for(let g=0;g<u;g++){let p=g/(u-1)*2-1,M=p*.8,y=Math.sin(g*127.1)*.5+.5,x=[];for(let w=0;w<c;w++){let E=-4.6+w/(c-1)*11.2,P=1+.1*Math.exp(-E*E*.4),S=Tn+.05+y*.1;for(let T=-5;T<=5;T++)S=Math.max(S,l(M*P,E+T*.08));x.push(S+.028+y*.03)}for(let w=0;w<260;w++)x=x.map((E,P)=>{let S=(x[Math.max(0,P-1)]+E*2+x[Math.min(c-1,P+1)])/4;return Math.max(S,Math.min(E,S+.002))});let _=x[Math.round((2.2+4.6)/11.2*(c-1))];x=x.map((w,E)=>Ge(w,Ge(_,Tn+.35+y*.35,gt(1.9,6.2,-4.6+E/(c-1)*11.2)),gt(1.9,2.9,-4.6+E/(c-1)*11.2)));for(let w=0;w<45;w++)x=x.map((E,P)=>(x[Math.max(0,P-1)]+E*2+x[Math.min(c-1,P+1)])/4);x=x.map(w=>w+.008);for(let w=0;w<c;w++){let E=-4.6+w/(c-1)*11.2,P=1+.1*Math.exp(-E*E*.4),S=x[w];for(let T of[-1,1])f.push(M*P,S,E),m.push(T,(x[Math.min(c-1,w+1)]-x[Math.max(0,w-1)])/(11.2/(c-1)*(w&&w<c-1?2:1)),0),d.push(w/(c-1),y,p,E);if(w){let T=(g*c+w)*2;A.push(T-2,T-1,T,T-1,T+1,T)}}}let v=new at;v.setAttribute("position",new Be(f,3)),v.setAttribute("sd",new Be(m,3)),v.setAttribute("a2",new Be(d,4)),v.setIndex(A),Zn=new tt(v,new ft({transparent:!0,depthWrite:!1,side:ht,uniforms:{...st,uA:{value:0},uF:{value:0}},vertexShader:"attribute vec3 sd;attribute vec4 a2;varying vec4 v;varying float s;uniform float uMe,uFlap,uT,uLight,uGo;void main(){v=a2;s=sd.x;vec3 p=position;float wk=smoothstep(2.2,5.5,p.z);p.y+=wk*(sin(uFlap-p.z*1.6)*.16*abs(a2.z)*uMe+sin(uT*.7+a2.y*6.)*.02);p.x*=1.+wk*.12;vec4 e=modelViewMatrix*vec4(p,1.);vec3 tg=normalMatrix*vec3(0.,sd.y,1.),q=cross(tg,normalize(e.xyz));float ql=length(q);e.xyz+=q/max(ql,.15)*sd.x*length(e.xyz)*mix(mix(.00055,.0010,uLight),.00062,uMe);gl_Position=projectionMatrix*e;}",fragmentShader:"uniform float uA,uF,uMe,uLight;uniform vec3 uAcc;varying vec4 v;varying float s;void main(){float f=fract(v.x*mix(1.1,1.9,uMe)-uF*(.7+.6*v.y)-v.y*7.3);float d=smoothstep(0.,.75,f)*smoothstep(1.,.93,f);float e=smoothstep(.07,.25,v.x)*smoothstep(.95,.62,v.x)*(.35+.65*v.y);float a=clamp(d*e*uA*(1.-pow(min(abs(s),1.),4.)),0.,1.);vec3 c=mix(uAcc*mix(1.5,2.4,uMe),vec3(.24,.235,.25),uLight*(1.-uMe));gl_FragColor=vec4(c,a*mix(.75,.95,uMe));}"})),Zn.frustumCulled=!1,Zn.renderOrder=5,Ut.add(Zn),Ca.push(Zn)}function By(){let i=l=>{let u=new ln;u.moveTo(0,-.1),u.quadraticCurveTo(l*.55,-.34,l*1.7,.22),u.quadraticCurveTo(l*.7,.04,0,.18);let c=new tt(new Ts(u,12),e);return c.rotation.x=Math.PI/2,c},e=new sn({color:"#fff",side:ht,transparent:!0});si=new rt;let t=new ln;t.moveTo(0,-.42),t.quadraticCurveTo(.15,-.1,.07,.3),t.lineTo(.2,.85),t.lineTo(0,.48),t.lineTo(-.2,.85),t.lineTo(-.07,.3),t.quadraticCurveTo(-.15,-.1,0,-.42);let n=new tt(new Ts(t,10),e);n.rotation.x=Math.PI/2;let s=new rt,r=new rt;s.add(i(-1)),r.add(i(1)),si.add(n,s,r),si.userData={l:s,r,bm:e},Ut.add(si);let a=new at;a.setAttribute("position",new Be([-.13,0,0,.13,0,0,0,.55,0],3)),Ln=new bs(a,new sn({color:"#fff",side:ht,transparent:!0}),160),Ln.frustumCulled=!1,Ut.add(Ln);let o=new at;o.setAttribute("position",new Be([-.42,0,0,.42,0,0,0,0,-2],3)),Ln.userData.g=new bs(o,new sn({color:"#fff",side:ht,transparent:!0,depthWrite:!1}),40),Ln.userData.g.frustumCulled=!1,Ut.add(Ln.userData.g),Ca.push(si,Ln,Ln.userData.g)}async function Hy(){location.protocol.startsWith("http")&&document.body.classList.add("web");let i={...window.ALPUS_MODELS,...$t.get("int")?{interior:"interior_"+$t.get("int")+".js",note:"Cabin file: interior_"+$t.get("int")+".js"}:{}},e=nt("bar"),t=I=>e.style.transform=`scaleX(${I})`;t(.08),await gm("models/"+i.exterior,.08,.35),t(.35),await new Promise(I=>setTimeout(I,20));let n=ko.exterior;ko.exterior=null;let s=n.shadow,r;bm(n,(I,U)=>{if(I.c)for(let k of[1,-1]){let V=new rt,N=k>0?U:U.clone();Un&&k<0&&vm.push([N,U]),V.position.set(k*I.c[0],I.c[1],I.c[2]),V.scale.x=k,V.add(N),Sn.add(V),Hs.push(N)}else Sn.add(U);I.rig==="body"&&(r=U),I.mat==="frost"&&(U.renderOrder=3)});{let I=new Uint8Array(Vm(s.data)),U=new Uint8Array(I.length*4);for(let V=0;V<I.length;V++)U[V*4]=U[V*4+1]=U[V*4+2]=I[V],U[V*4+3]=255;let k=new er(U,s.w,s.h);k.magFilter=k.minFilter=gn,k.needsUpdate=!0,wi.uShadow.value=k,wi.uShSize.value.set(...s.size),wi.uShPos.value.set(0,s.pos[2])}for(let[I,U]of vm){let k=Vo.find(V=>V.m===U);k&&Vo.push({m:I,g:k.g,q:k.q})}let a=h.roof=Sn.children.find(I=>I.name.startsWith("roof"));h.seal=Sn.children.find(I=>I.name.startsWith("seal")),ky(...[r,a].filter(Boolean)),By();{let I=[],U=[],k=[],V=[];for(let X of Hs){let ee=X.geometry,pe=ee.attributes.position,Ae=ee.attributes.normal,K=ee.attributes.aAO,te=X.parent,ae=I.length/3,ge=te.scale.x;for(let de=0;de<pe.count;de++)I.push(pe.getX(de)*ge+te.position.x,pe.getY(de)+te.position.y,pe.getZ(de)+te.position.z),U.push(Ae.getX(de)*ge,Ae.getY(de),Ae.getZ(de)),k.push(K.getX(de));for(let de of ee.index.array)V.push(de+ae)}let N=new at;N.setAttribute("position",new Be(I,3)),N.setAttribute("normal",new Be(U,3)),N.setAttribute("aAO",new Be(k,1)),N.setIndex(V),h.wheelSpots={name:"wheels",geometry:N}}Go=zp([r,...a?[a]:[],Sn.children.find(I=>I.name==="fin|frost"),h.wheelSpots],st,24e3),h.wheelSpots=null,Ut.add(Go),Ca.push(Go),Ea=Op(st,zy),Ut.add(Ea),yr=kp(st,Hp),Ut.add(yr),Oy(Sn),t(.5),await gm("models/"+i.interior,.5,.85),t(.85),await new Promise(I=>setTimeout(I,20));let o=ko.interior;ko.interior=null,zs.position.copy(Si);let l,u,c,f=new rt,m=new rt,d=[],A={},v={L:[],R:[]},g=[],p=new Qt;bm(o,(I,U)=>{if(I.rig==="yoke")U.position.copy(Si).negate(),zs.add(U),I.mat==="screen"&&(l=I),I.mat==="tungsten"&&(h.case=U);else if(I.rig==="ring")Mr.add(U),I.mat==="cell"&&(u=U);else if(I.rig==="cue")c=U;else if(I.rig==="bay")g.push(U);else if(I.rig==="whL"||I.rig==="whR")o.motion?.grip?v[I.rig[2]].push(U):(U.position.copy(Si).negate(),zs.add(U));else if(I.rig.startsWith("tb")){I.rig==="tb"?f.add(U):I.rig==="tbspin"?m.add(U):I.rig==="tbbal"?d.push(U):(A[I.rig.slice(3)]??=[]).push(U),U.material=Zt["tb"+I.mat]||U.material;{let k=U.geometry.attributes.aAO,V=U.geometry.attributes.normal;for(let N=0;N<k.count;N++)(I.mat!=="fog"||V.getY(N)<.3)&&k.setX(N,Math.max(k.getX(N),.9))}}else I.rig==="tourb"?(p.union(new Qt(gu(I.min),gu(I.max))),ks.add(U)):yt.add(U)});{let I=p.getCenter(new L);ks.userData.c=I,ks.position.copy(I),ks.children.forEach(U=>U.position.copy(I).negate())}let M=I=>new L(I[0]*.195,I[2]*.195,-I[1]*.195),y=(I,U,k,V)=>{let N=new rt;N.position.copy(U).sub(V);for(let X of I)X.position.copy(U).negate(),N.add(X);return k.add(N),N},x=new L,_=o.motion?.tb;if(f.children.length&&_){let I=M(_.hinge),U=M(_.normal).normalize(),k=y([...f.children],I,yt,x),V=[];for(let[Ae,K]of Object.entries(A))V.push([y(K,M(_["pivot_"+Ae[1]]),k,I),(Ae[1]==="R"?1:-1)*_.open["TBwing"+Ae[0]]*Math.PI/180,+Ae[0]]);let N=_.rotor?M(_.rotor):new Qt().setFromObject(m).getCenter(new L),X=y([...m.children],N,k,I),ee=null,pe=null;if(d.length){let Ae=new Qt;for(let K of d)Ae.expandByObject(K);ee=y(d,_.balance?M(_.balance):Ae.getCenter(new L),X,N),pe=Ly(d.find(K=>/vermilion/.test(K.name))||d[0])}h.tb={fan:_.fan,m:[0,0,0],h:I,flat:(_.flat||0)*.195,G:k,wings:V,up:U,cage:X,bal:ee,bn:pe,deg:_.deg,a:0,w:0}}{let I=h.dial=Yp(Zt,Wo);yt.add(I.group),ks.visible=!1}Sn.traverse(I=>{if(!I.isMesh||!I.name.startsWith("tail|"))return;let U;I.onBeforeRender=()=>{U=Ut.environmentIntensity,Ut.environmentIntensity=U*(h.v0?.tail?.16:1)},I.onAfterRender=()=>{Ut.environmentIntensity=U}});let w=o.motion?.bay;{let I=yt.children.find(U=>U.name==="static|armglass");I&&(h.arm=$p(I,yt),yt.add(h.arm.g))}if(w&&g.length){let I=M(w.pivot),U=new Qt;for(let k of g)U.union(new Qt().setFromObject(k,!0));h.seam=Qp(U),yt.add(h.seam.g),h.bay={g:y(g,I,yt,x),h:I,deg:108,o:0,t:0,load:Jp(Zt,Wo)},yt.add(h.bay.load)}let E=o.motion?.grip;if(E&&v.R.length){let I=U=>({g:y(U>0?v.R:v.L,M([U*E[0].centre[0],E[0].centre[1],E[0].centre[2]]),yt,x),k:E.map(k=>{let[V,N,X,ee]=k.quat_wxyz;return{t:k.t,c:M([U*k.centre[0],k.centre[1],k.centre[2]]),q:new ti(N,U*ee,-U*X,V)}})});h.grip={a:[I(1),I(-1)],g:-1}}if(c&&u){let I=u.geometry.attributes.position,U=I.count,k=0,V=0,N=0,X=0;for(let de=0;de<U;de++){let Te=I.getY(de),Ve=I.getZ(de);k+=Te,V+=Ve,N+=Te*Te,X+=Te*Ve}let ee=(U*X-k*V)/(U*N-k*k),pe=(V-ee*k)/U,Ae=new L(0,-ee,1).normalize(),K=new L(0,Si.y,ee*Si.y+pe),te=new rt;te.position.copy(K),Mr.add(te),c.position.copy(K).negate().addScaledVector(Ae,7e-4),te.add(c);let ae=new tt(c.geometry,Zt.cell);Mr.add(ae);let ge=u.geometry.boundingSphere.center.y<Si.y+.02;h.cue={g:te,ax:Ae,i:0,a:0,max:ge?9:7,st:ge?Math.PI/24:.16179}}let P=l.max[0]-l.min[0],S=l.max[1]-l.min[1];if(wa=rm(),h.case){let I=U=>U.toFixed(4);h.case.material=Ze("case",Zt.tungsten.color.clone(),Zt.tungsten.roughness,Zt.tungsten.metalness,{...Ty,discard:`if(vL.z>${I(l.max[2]-.012)}&&abs(vL.x)<${I(P*.4775)}&&abs(vL.y-${I((l.min[1]+l.max[1])/2)})<${I(P*.955/2/7.84)}&&fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)<clamp((uClear*1.5-abs(vL.x)/${I(P*.4775)})/.5,0.,1.)*1.02)discard;`}),h.case.material.side=ht}wa.root.scale.setScalar(P*.955/2/7.84),wa.root.position.set(0,(l.min[1]+l.max[1])/2-Si.y,l.max[2]+6e-4),zs.add(wa.root);{h.keys=tm(Zt),h.keys.g.position.y=-Si.y,zs.add(h.keys.g);let I={};zs.traverse(k=>{k.isMesh&&/^yoke\|/.test(k.name)&&(I[k.name.slice(5)]=k)}),I.black&&(I.black.material=Zt.ykblack),h.keyUse=k=>{let V=k==="old";h.keys.use(k),st.uKeyN.value=V?0:1,I.light&&(I.light.visible=V),h.shD0=!0};let U=$t.get("keys");h.keyUse(U==="b"||U==="old"?U:"a")}Zt.screen.transparent=!0,h.scr={w:P,h:S,y:(l.min[1]+l.max[1])/2,z:l.max[2]};{let I=yt.children.find(k=>/^static\|alc_fog/.test(k.name)),U=I&&lm(I,h.seal,Zt);I&&(window.alpusRing=cm(I)),U&&(yt.add(U),h.rim=U)}let T=Wo(new Ss(.017,.019,1,6),Zt.tungsten);if(T.rotation.x=Math.PI/2,yt.add(T),h.sleeve=T,nt("ver").textContent=i.note,document.querySelectorAll("#dlg :is(dt,dd,p)").forEach(I=>{I.innerHTML=va(I.textContent)}),Bm.push(Mr,h.sleeve,...h.grip?h.grip.a.map(I=>I.g):[],...h.tb?[h.tb.G]:[],...h.bay?[h.bay.g,h.bay.load]:[]),Wy(),Sn.traverse(I=>I.layers?.enable(0)),Ye.shadowMap.needsUpdate=!0,t(.88),cs(),Om(1,0),await Promise.all([nt("logo"),nt("mark")].map(I=>I.decode?.().catch(()=>{}))),Un&&window.ALPUS_MODELS.view&&!$t.has("noview"))try{Ia=hm(await um("models/"+window.ALPUS_MODELS.view),Ut),window.alpusView=Ia}catch(I){console.warn("view",I)}$t.has("noslab")||uM(Ut);let D=performance.now(),B=window.alpusT=[];Ye.setRenderTarget(Bi.renderTarget1);let Z=()=>Ye.compileAsync(Ut,At).catch(()=>{}),q=[];for(let I of[!0,!1])yt.visible=Ti.visible=_i.visible=I,q.push(Z());Zn.visible=!0,await Promise.race([Promise.all(q),new Promise(I=>setTimeout(I,12e3))]),B.push(["compile",performance.now()-D|0]),Ye.setRenderTarget(null),t(.92);let Y=0;addEventListener("fullscreenchange",()=>nt("full").setAttribute("aria-pressed",!!document.fullscreenElement));let H=[];Ut.traverse(I=>{I.isMesh&&I.frustumCulled&&(I.frustumCulled=!1,H.push(I))});for(let I of["ext","side","open","open","bone","clock","strip","eye","bay","sky"]){let U=performance.now(),k=I==="open"&&B.at(-1)[0]==="side";Zo(I,{cut:!0}),h.intro=0,k&&(h.reveal=.5),I==="side"&&(h.shell=h.reveal=.5),Zn.material.uniforms.uA.value=.5,h.p=h.gp=I==="eye"?.5:0,h.free=I==="sky"?1:0,h.iv=null;for(let V=0;V<3;V++)_f(.02),Mf(.02),Sf(.02),Ia?.update(At,yt.visible,st.uShell.value<=.001),Hm(),Bi.render(.02);Ye.getContext().readPixels(0,0,1,1,6408,5121,new Uint8Array(4)),B.push([I,performance.now()-U|0]),t(.92+.08*++Y/10),await new Promise(V=>setTimeout(V))}for(let I of H)I.frustumCulled=!0;hM(),Zn.material.uniforms.uA.value=0,Object.assign(h,{t:0,p:0,gp:0,me:0,yoke:0,intro:1,reveal:0,shell:0,free:1,wasSky:!1,wheelT:0,wheel:!1,flap:0,v:27,s:0,x:0,drive:0}),zn.th=zn.ph=zn.lr=0,h.bay&&Object.assign(h.bay,{t:0,o:0}),$t.get("step")?pn(+$t.get("step"),!0):pn(0,!0),$t.has("show")&&jo(0),window.alpusCoarse=Vo,window.alpusTune=()=>[Cf,If,Jt,Vs,ff],window.alpus={sim(I){_f(I),Mf(I),Sf(I)},S:h,In:Dn,cam:At,usr:pt,cur:_n,comp:Bi,free:Lf,goStep:pn,goView:Zo,setState:_r,U:st,R:Ye,scene:Ut,M:Zt,tick:Su,size:cs,get fps(){return as}};for(let I=0;I<3;I++)Su(1/60);Ye.getContext().readPixels(0,0,1,1,6408,5121,new Uint8Array(4)),await new Promise(I=>requestAnimationFrame(()=>requestAnimationFrame(I))),window.alpusReady=performance.now(),nt("load").classList.add("done"),document.body.classList.add("ready"),setTimeout(()=>nt("load").remove(),1800),Bo=performance.now(),requestAnimationFrame(Rf)}var _n={pos:gu([4,1,-4]),tgt:gu([0,0,0]),fov:28},Vt={pos:new L,tgt:new L,fov:28},et={pos:new L,tgt:new L,fov:28},Dt=1,os=2.4,pt={a:0,b:0,z:1,ta:0,tb:0,tz:1};function Gm(i){let e=innerWidth/innerHeight;return e>=1.6?i.fov:2*Math.atan(Math.tan(i.fov*Math.PI/360)*Math.min(1.6/e,i.sway?3.4:2.4))*180/Math.PI}var Vy=[[2.05,1.25,3.35,4.2],[1.45,.74,2.9,3.4]],us=(i,e)=>{let t=Vy[e];return(i.x/t[0])**4+((i.y-.1)/t[1])**4+(i.z/(i.z>0?t[3]:t[2]))**4<1},_a=new L,lf=new L;function _m(i,e,t){if(!us(i,t)||!us(e,t))return;lf.copy(i).sub(e).normalize();let n=0,s=9;for(let r=0;r<26;r++){let a=(n+s)/2;us(_a.copy(e).addScaledVector(lf,a),t)?n=a:s=a}i.copy(e).addScaledVector(lf,s)}var Mu=[],Gy={ext:1,show:1,side:1,rear:1,end:1},hu=new L,zo=new L;function Wy(){let e=[],t=[],n=new L;for(let s=0;s<90;s++){let r=1-2*(s+.5)/90,a=Math.sqrt(1-r*r);e.push(new L(a*Math.cos(s*2.39996),r*.6,a*Math.sin(s*2.39996))),t.push(-99),Mu.push(new L)}Sn.updateMatrixWorld(!0),Sn.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.attributes.position;for(let a=0;a<r.count;a+=9){n.fromBufferAttribute(r,a).applyMatrix4(s.matrixWorld);for(let o=0;o<90;o++){let l=n.dot(e[o]);l>t[o]&&(t[o]=l,Mu[o].copy(n))}}})}function Xy(i,e,t){if(t*=Eh.smoothstep(Math.hypot(i.x,i.z-.235),2.6,4.6),!(t<=0))for(let n=0;n<2;n++){zo.copy(e).sub(i).normalize(),hu.set(-zo.z,0,zo.x).normalize();let s=9,r=-9;for(let o of Mu){_a.copy(o).sub(i);let l=_a.dot(hu)/Math.max(.2,_a.dot(zo));l<s&&(s=l),l>r&&(r=l)}_a.set(0,0,.235).sub(i);let a=(s+r)/2*_a.dot(zo)*t;i.addScaledVector(hu,a),e.addScaledVector(hu,a)}}var Lt=null,xr=null,Wm=!1,zn={th:0,ph:0,lr:0},La={th:0,ph:0,lr:0},fu=new Ps;function qy(){Dt>=1||h.v0?.eye||h.show||(lt.setFromVector3(zt.copy(At.position).sub(_n.tgt)),Lt={th:lt.theta,ph:lt.phi,r:lt.radius,tgt:_n.tgt.clone(),fov:At.fov,inn:us(At.position,0)||us(At.position,1)},Dt=1,h.spin=h.spinT=0,Object.assign(pt,{a:0,b:0,z:1,ta:Ke(-zn.th/9,-.25,.25),tb:Ke(-zn.ph/9,-.15,.15),tz:1}))}var gf=!1,vf=!1,Xm=0,mu=!1,Bs=9.5,xf=.99584,Zy=new L,Sm=i=>Math.abs(i.x)<.95&&Math.abs(i.z)<1.5&&i.y<1.2,Ra=new L,qm=new L,yf=new L,Tm=new L,bu=!1;function Zo(i,e={}){let t=ss[i];if(t.park?(h.v=0,h.gear=0,h.shifted=-9,h.fast=0,h.rev=0):h.v0?.park&&(h.gear=3,h.shifted=-9,h.v=t.close&&!t.yoke?h.v:e.cut?27:18),h.phase==="glide"&&h.v>29&&(h.v=28),(t.tail||t.path)&&h.view!==i&&(h.via=!!e.cut),h.cutIn=!!e.cut,t.tail&&h.view!==i&&(h.lamp=0,e.cut&&(h.go=1,h.lit=0)),!(e.keep&&i===h.view&&h.v0)){let n=h.v0?.eye;if(h.t0=h.t,i==="bay"&&h.view!==i&&(h.bayT=0),h.view=i,h.v0prev=h.v0,h.v0=t,Vt.pos.copy(At.position),Vt.tgt.copy(_n.tgt),Vt.fov=At.fov,et.pos.set(...t.pos),et.tgt.set(...t.tgt),et.fov=t.fov,Dt=e.cut?1:0,os=e.d||t.d||2.6,gf=!1,h.r0=t.tail?Ke(.66/(2*Math.tan(Gm(t)*Math.PI/360)*innerWidth/innerHeight),.5,1.3):.24,!e.cut&&h.v0prev&&h.v0prev!==t){let s=t.tail?4.8:h.v0prev.tail&&t.reveal===1?4.6:t.path?3.8:h.v0prev.path&&t.reveal===1?3.6:0;s&&(os=s,gf=!0),t.tail&&(h.r0=us(At.position,0)?1:1.9)}Lt=null,xr=null,Wm=!us(Vt.pos,0);{let s=Math.atan2(Vt.pos.x-Vt.tgt.x,Vt.pos.z-Vt.tgt.z)-Math.atan2(et.pos.x-et.tgt.x,et.pos.z-et.tgt.z);Bs=Math.abs(Math.atan2(Math.sin(s),Math.cos(s)))>1.5?7:9.5,xf=1-(1+Bs+Bs*Bs/2)*Math.exp(-Bs)}{let s=Sm(Vt.pos),r=Sm(et.pos),a=s?Vt.pos:et.pos,o=s?et.pos:Vt.pos;bu=s||r,vf=!s&&r&&h.reveal<.5,vf&&!e.cut&&(os=Math.max(os,3.4)),Xm=s!==r&&o.y<1.4?.3:0,yf.copy(qm).clampLength(0,1.2),s!==r&&o.y<1.4?Ra.set(a.x*.7+o.x*.12,2.15,a.z*.7+o.z*.12):(Ra.copy(Vt.pos).add(et.pos).multiplyScalar(.5),Ra.y+=.05*Vt.pos.distanceTo(et.pos)),mu=bu;for(let l=1;l<20&&mu;l++){let u=l/20,c=1-u;zt.copy(Vt.pos).multiplyScalar(c*c).addScaledVector(Ra,2*c*u).addScaledVector(et.pos,u*u).sub(Zy.lerpVectors(Vt.tgt,et.tgt,u)),Math.hypot(zt.x,zt.z)<.3&&(mu=!1)}}La.th=n?0:Ke(zn.th,-1.6,1.6),La.ph=n?0:Ke(zn.ph,-.8,.8),La.lr=n?0:Ke(zn.lr,-.8,.8),Object.assign(pt,{a:0,b:0,z:1,ta:0,tb:0,tz:1}),h.spin=0,h.spinT=0}h.revealTo=(e.reveal??t.reveal)===1?1.5:t.reveal,h.freeTo=t.flock||0,h.noInt=!!t.flock&&t.reveal===1,e.cut&&(h.reveal=h.revealTo,h.shell=h.freeTo===1?1:0);{let n=i==="strip"||i==="eye"||i==="grip";n&&!h.wheel&&(h.wheelT=h.t),h.wheel=n}document.body.classList.toggle("cab",t.reveal===1&&!t.flock),document.querySelectorAll("#views button").forEach(n=>n.setAttribute("aria-pressed",n.dataset.v===i))}var du=new L,cf=new L,gr=new L,zt=new L,lt=new Ps,Oi=new Ps,Fs=new Ps,jy=.42,pu={a:0,p:0,z:1};function wm(){let i=h.shot;if(!i)return null;let e=h.shotW,t=Math.min(1.25,(h.t-h.shotT)/i.t);return pu.a=e*Ge(i.a[0],i.a[1],t),pu.p=e*Ge(i.p[0],i.p[1],t),pu.z=1+e*(Ge(i.z[0],i.z[1],t)-1),pu}var ni=document.createElement("canvas");ni.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;opacity:0";nt("c").after(ni);function Yy(i,e){let t=nt("c");if(!window.alpusReady||!t.width)return;e||Bi.render(1e-4);let n=Math.min(1,1600/Math.max(t.width,t.height));ni.width=t.width*n|0,ni.height=t.height*n|0,ni.getContext("2d").drawImage(t,0,0,ni.width,ni.height),ni.style.transition="none",ni.style.opacity=1,ni.offsetWidth,ni.style.transition=`opacity ${i}ms cubic-bezier(.4,0,.4,1)`,ni.style.opacity=0}var Jy=new L(0,.262,2.3),Em=new L;function Ky(i,e,t){let n=h.tc=h.t-h.t0-(h.via?0:2.6),s=Math.max(0,n-5),r=.93*Da((n-.2)/10.2,.42,.46)+.07*(1-Math.exp(-Math.max(0,n)/4)),a=Da((n-2.2)/9.6,.42,.46);Em.set(...t.tgt);let o=Math.atan2(t.pos[0]-t.tgt[0],t.pos[2]-t.tgt[2]),l=Math.hypot(t.pos[0]-t.tgt[0],t.pos[2]-t.tgt[2]),u=1-Math.exp(-s*.05),c=Math.exp(Ge(Math.log(h.r0),Math.log(l),r))*(1+.05*u),f=o*a+.1*u;e.lerpVectors(Jy,Em,Ke((c-h.r0)/(l-h.r0))),i.set(e.x+Math.sin(f)*c,Ge(.264,t.pos[1],gt(0,1,r))+.22*Math.sin(Math.PI*r),e.z+Math.cos(f)*c);{let m=gt(.8,6,n);h.lit=h.via?m:bt(h.lit??1,Math.max(m,.18),2.4,h.dt||.016)}}function Mf(i){h.dt=i,h.shot&&(h.shotW=h.auto?1:bt(h.shotW,0,1.6,i),h.shotW<.001&&(h.shot=null));let e=h.v0;if(!e)return;!e.eye&&h.armA&&(h.armA=h.armH=0,h.aS?.fill(0),h.hS?.fill(.16),h.armS=!1,h.arm?.set(0,0)),Dt=Math.min(1,Dt+i/os);let t=Bs*Dt,n=Dt>=1?1:gf?Da(Dt,.4,.45):(1-(1+t+t*t/2)*Math.exp(-t))/xf+Bs**3/2*Math.exp(-Bs)/xf*Dt**4*(1-Dt);pt.a=bt(pt.a,pt.ta,9,i),pt.b=bt(pt.b,pt.tb,9,i),pt.z=bt(pt.z,pt.tz,9,i),e.spin&&Dt>=1&&!qn&&(h.spinT=bt(h.spinT||0,e.spin,1.2,i),h.spin+=h.spinT*i),et.fov=Gm(e),zt.set(...e.pos);let s=et.tgt.set(...e.tgt);if(e.tail?Ky(zt,s,e):h.lit=bt(h.lit??1,1,2.4,i),e.path&&!h.via&&(h.pathA=1),e.path&&h.via){let a=.9*Da(h.bayT/5,.4,.45)+.1*(1-Math.exp(-h.bayT/2.2));h.pathA=a,du.set(.47,.235,.7),cf.set(-.02,.09,.9),cf.lerp(s,a),du.lerp(zt,a),du.y+=.1*Math.sin(Math.PI*a),zt.copy(du),s.copy(cf)}let r=e.tail?-1:e.reveal===0?0:e.close&&h.view!=="bay"||e.eye||e.flock===1?-1:1;if(e.yoke&&(zt.z+=h.yoke,s.z+=h.yoke),e.eye){et.pos.copy(zt);let a=s.clone().sub(zt);lt.setFromVector3(a),h.look=bt(h.look||0,h.steer*.055,1.6,i),lt.theta-=h.look;{let l=h.view==="eye"&&h.arm&&h.phase==="glide"&&!qn&&Math.abs(pt.ta)+Math.abs(pt.tb)<.01?h.t-h.t0-(h.cutIn?0:1.6):-1,u=l>2.2&&l<7.2?1:0;h.aS=h.aS||[0,0,0],h.hS=h.hS||[.16,.16,.16],h.armA=Os(h.aS,u,2.5,i),!u&&h.armA<6e-4&&(h.armA=0,h.hS.fill(.16)),h.armH=Os(h.hS,l<3.5?.16:l<5.6?.66:.46,4.2,i);let c=h.armA;h.arm&&c>0&&(et.pos.x+=.12*c,et.pos.y+=.08*c,et.pos.z+=.02*c),gr.copy(h.arm?.mid||et.pos).sub(et.pos);let f=Math.atan2(gr.x,gr.z),m=Math.acos(gr.y/gr.length()),d=f-lt.theta;d=Math.atan2(Math.sin(d),Math.cos(d)),lt.theta+=d*c,lt.phi+=(m-lt.phi)*c,et.fov*=1-.5*c,h.arm?.set(h.armH,h.armA),c>.5!=!!h.armS&&(h.armS=c>.5,Sr())}let o=wm();if(lt.theta-=pt.a,o&&(lt.theta+=o.a,lt.phi+=o.p,et.fov*=o.z),lt.phi=Ke(lt.phi-pt.b,.5,2.6),s.copy(zt).add(a.setFromSpherical(lt)),et.fov=Ke(et.fov*pt.z,22,95),h.v>40&&h.me>.5){let l=(h.v-40)*2e-5;et.pos.x+=Math.sin(h.t*61)*l,et.pos.y+=Math.sin(h.t*47)*l}}else{if(lt.setFromVector3(zt.sub(s)),Lt){let l=1-Math.exp(-2.2*i);Lt.r=Math.exp(Ge(Math.log(Lt.r),Math.log(lt.radius),l)),Lt.tgt.lerp(s,l),Lt.fov=Ge(Lt.fov,et.fov,l),lt.set(Lt.r,Lt.ph,Lt.th),s.copy(Lt.tgt),et.fov=Lt.fov}if(pt.tb=Ke(pt.tb,Math.min(0,lt.phi-(e.max||1.62)),Math.max(0,lt.phi-.12)),Lt){let l=e.max||1.62;Lt.ph>l&&(Lt.ph=bt(Lt.ph,l,1.6,i))}pt.tz=Ke(pt.tz,Math.min(1,(e.min||.12)/lt.radius),Math.max(1,(e.far||12)/lt.radius)),e.yaw&&(pt.ta=Ke(pt.ta,-e.yaw,e.yaw));let a=Lt?Lt.w=bt(Lt.w||0,1,.8,i):1;if(e.drift){let l=(h.t-h.t0)*.26;lt.theta+=a*e.drift*Math.sin(l),lt.phi-=a*e.drift*.35*(1-Math.cos(l*.8)),lt.radius*=1-a*.05*(1-Math.cos(l*.7))}let o=wm();o&&(lt.theta+=o.a,lt.phi+=o.p,lt.radius*=o.z),e.sway&&(lt.theta+=a*e.sway*Math.sin(h.t*.55),lt.phi+=a*e.sway*.35*Math.sin(h.t*.41)),lt.theta-=pt.a+h.spin,lt.phi=Ke(lt.phi-pt.b,.12,Math.max(e.max||1.62,Lt?Lt.ph:0)),lt.radius=Ke(lt.radius*pt.z,Math.min(e.tail?Math.min(3.2,lt.radius):e.min||.12,Lt?Lt.r:99),Math.max(e.far||12,Lt?Lt.r:0)),et.pos.setFromSpherical(lt).add(s),Lt?.inn&&!us(et.pos,Math.max(r,0))&&(Lt.inn=!1),r>=0&&!Lt?.inn&&(e.path&&gr.copy(et.pos),_m(et.pos,s,r),e.path&&et.pos.lerp(gr,1-Math.min(1,(Math.abs(pt.a)+Math.abs(pt.b)+Math.abs(pt.z-1))*4))),et.pos.y<Tn+.06&&(et.pos.y=Tn+.06),Gy[h.view]&&Mu.length&&Xy(et.pos,s,e.tail?a*gt(6,10,h.t-h.t0):a)}if(Dt>=1)At.position.copy(et.pos),_n.tgt.copy(et.tgt),At.fov=et.fov;else if(bu&&mu){let a=.4*(1-Math.exp(-Dt*os/.4))*(1-n),o=1-n;At.position.copy(Vt.pos).addScaledVector(yf,a).multiplyScalar(o*o).addScaledVector(Ra,2*o*n).addScaledVector(et.pos,n*n),_n.tgt.lerpVectors(Vt.tgt,et.tgt,n),At.fov=Ge(Vt.fov,et.fov,n)}else if(bu){Oi.setFromVector3(zt.copy(Vt.pos).sub(Vt.tgt)),Fs.setFromVector3(zt.copy(et.pos).sub(et.tgt));let a=Fs.theta-Oi.theta;a=Math.atan2(Math.sin(a),Math.cos(a)),xr!==null&&(a+=2*Math.PI*Math.round((xr-a)/(2*Math.PI))),xr=a;let o=.4*(1-Math.exp(-Dt*os/.4))*(1-n),l=1-n;At.position.copy(Vt.pos).addScaledVector(yf,o).multiplyScalar(l*l).addScaledVector(Ra,2*l*n).addScaledVector(et.pos,n*n),lt.set(Math.exp(Ge(Math.log(Oi.radius),Math.log(Fs.radius),n)),Ge(Oi.phi,Fs.phi,n)-Xm*4*n*(1-n),Oi.theta+a*n),_n.tgt.copy(At.position).sub(zt.setFromSpherical(lt)),At.fov=Ge(Vt.fov,et.fov,n)}else{_n.tgt.lerpVectors(Vt.tgt,et.tgt,n),Oi.setFromVector3(zt.copy(Vt.pos).sub(_n.tgt)),Fs.setFromVector3(zt.copy(et.pos).sub(_n.tgt));let a=Fs.theta-Oi.theta;a=Math.atan2(Math.sin(a),Math.cos(a)),xr!==null&&(a+=2*Math.PI*Math.round((xr-a)/(2*Math.PI))),xr=a;let o=.4*(1-Math.exp(-Dt*os/.4));lt.set(Math.exp(Ge(Math.log(Oi.radius)+La.lr*o,Math.log(Fs.radius),n)),Ke(Ge(Oi.phi+La.ph*o,Fs.phi,n),.05,3),Oi.theta+La.th*o*(1-n)+a*n),At.position.setFromSpherical(lt).add(_n.tgt),Wm&&e.reveal===0&&_m(At.position,_n.tgt,0),At.position.y<Tn+.06&&(At.position.y=Tn+.06),At.fov=Ge(Vt.fov,et.fov,n)}if(lt.setFromVector3(zt.copy(At.position).sub(_n.tgt)),i>.002){let a=1-Math.exp(-14*i),o=lt.theta-fu.theta;qm.lerp(zt.copy(At.position).sub(Tm).divideScalar(i),a),Tm.copy(At.position),zn.th=Ge(zn.th,Math.atan2(Math.sin(o),Math.cos(o))/i,a),zn.ph=Ge(zn.ph,(lt.phi-fu.phi)/i,a),zn.lr=Ge(zn.lr,Math.log(lt.radius/Math.max(fu.radius,.001))/i,a)}fu.copy(lt),At.lookAt(_n.tgt),h.roll=bt(h.roll||0,e.eye&&Dt>.9?-h.steer*Ge(.012,.03,h.me):0,e.eye?1.6:5,i),Math.abs(h.roll)>1e-5&&At.rotateZ(h.roll),At.updateProjectionMatrix()}var qn=null,br=new Map,Ei={x:0,th:0,br:0},Xo=0,Zm=()=>{let[i,e]=[...br.values()];return Math.hypot(i.x-e.x,i.y-e.y)};Ws.addEventListener("pointerdown",i=>{Ws.setPointerCapture(i.pointerId),br.set(i.pointerId,{x:i.clientX,y:i.clientY}),qn={x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY},br.size===2&&(Xo=Zm(),Object.assign(Ei,{x:0,th:0,br:0}))});Ws.addEventListener("pointermove",i=>{if(!br.has(i.pointerId))return;if(br.set(i.pointerId,{x:i.clientX,y:i.clientY}),br.size>1){let t=Zm();Xo&&t&&(pt.tz=Ke(pt.tz*Xo/t,.3,2.6)),Xo=t,h.moved=h.t;return}if(!qn)return;if(i.pointerType==="touch"&&h.v0?.eye&&h.phase==="beat"){let t=innerWidth*.16,n=innerHeight*.2;Ei.x=Ke((i.clientX-qn.x0)/t,-1,1);let s=(qn.y0-i.clientY)/n;Ei.th=Ke(s),Ei.br=Ke(-s);return}if(Dt<1){if(Math.hypot(i.clientX-qn.x0,i.clientY-qn.y0)<5)return;qy()}let e=h.v0?.eye?.0022:.0055;pt.ta+=(i.clientX-qn.x)*e*(h.v0?.eye?-1:1),pt.tb+=(i.clientY-qn.y)*e*(h.v0?.eye?-1:1),h.v0?.eye?(pt.ta=Ke(pt.ta,-1.1,1.1),pt.tb=Ke(pt.tb,-.8,.26)):pt.tb=Ke(pt.tb,-1.4,1.4),qn.x=i.clientX,qn.y=i.clientY,h.moved=h.t});for(let i of["pointerup","pointercancel"])Ws.addEventListener(i,e=>{br.delete(e.pointerId),Xo=0,qn=null,Object.assign(Ei,{x:0,th:0,br:0})});hs&&Ws.addEventListener("webglcontextlost",()=>{let i=0;try{i=+sessionStorage.alpusLost||0,sessionStorage.alpusLost=Date.now()}catch{}Date.now()-i>2e4&&setTimeout(()=>location.reload(),400)});Ws.addEventListener("webglcontextrestored",()=>{Af=-1,Ta=null,vr=null,yu=!0,h.shD0=!0,ri.userData.on=0});Ws.addEventListener("wheel",i=>{i.preventDefault(),pt.tz=Ke(pt.tz*Math.exp(i.deltaY*.0011),.3,2.6)},{passive:!1});function _r(i){i&&h.phase!=="beat"&&h.phase!=="take"?(h.phase="take",wf(0)):!i&&(h.phase==="beat"||h.phase==="take")&&(h.phase="back",wf(2)),jm()}function jm(){let i=h.phase==="beat"||h.phase==="take";nt("sw").setAttribute("aria-checked",i),document.body.classList.toggle("beat",i)}var Au=Ct.findIndex(i=>i.n==="Wheel");function Qy(i,e){let t=h.step,n=h.phase==="beat"||h.phase==="take"?1:0,s=yt.visible,r=n;t>=0&&(ss[Ct[t].view].reveal!==1?r=s?h.gp:n:t<Au&&!$y()?r=0:bf()&&(r=h.gp)),h.gp=s?h.gp+Ke(r-h.gp,-i*e/3.2,i*e/4.2):r}function $y(){return h.pick==="beat"&&(!h.auto||h.gf)}function bf(){return h.step>=0&&Ct[h.step].flip&&!h.flipOff}function _f(i){if(h.t+=i,bf()){let w=h.t-h.autoT,E=!!h.shot,P=E?1:3.4,S=w<P?0:Math.floor((w-P)/(E?3.7:6.2))+1;(E?Math.min(S,2):S)>h.flipN&&(h.flipN++,_r(!(h.phase==="beat"||h.phase==="take")))}let e=bf()?1.7:1;h.phase==="take"?(h.p=Math.min(1,h.p+i*e/4.2),h.p>=1&&(h.phase="beat",h.beatT=h.t,wf(1),Sr())):h.phase==="back"&&(h.p=Math.max(0,h.p-i*e/3.2),h.p<=0&&(h.phase="glide",Sr())),h.me=h.phase==="beat"?1:gt(.22,1,h.p);let t=h.me;h.light=bt(h.light,(h.dark||h.v0?.air!=null?0:1)*(1-gt(.15,.95,h.p)),h.dark?6:h.v0?.reveal===1&&h.reveal<1.3?1.7:3,i),Qy(i,e),h.yoke=bt(h.yoke,gt(.05,.75,h.gp)*.1,5,i);let n=!!h.v0?.eye;h.drive=bt(h.drive,n?1:h.v0?.yoke?jy:0,n?Dt<.35?0:2.5:h.v0?.yoke?Dt<.4&&h.drive<.05?0:2:7,i),h.drive<.004&&!n&&(h.drive=0);let s=ii(h.s),r=1.5*Math.tanh(ii(h.s+8)/.006);{let w=Math.max(16,h.v*1.15),E=ii(h.s+h.v*.14);h.ideal=Ke((E-2*(h.h||0)/w+(r-h.x)/(w*w))/.0145,-1,1)}let a=Ke(Dn.right-Dn.left+(Ri.x||0),-1,1),o=n&&h.phase==="beat";(a||Dn.up||Dn.down||Ri.th||Ri.br)&&(h.moved=h.t);let l=o&&h.t-h.moved<4,u=a?Ge(a,h.ideal,.42):h.ideal*(l?.86:1),c=h.view==="strip"&&h.phase==="beat";h.pc=c?Math.max(0,h.t-Math.max(h.t0||0,h.beatT??0))%15:-1;let f=h.pc,m=(w,E,P,S)=>c?gt(w,E,f)-gt(P,S,f):0,d=m(4,4.4,6.2,6.5),A=m(6.6,6.9,7.5,7.9),v=m(8,8.4,9.7,10.2);h.pf=Os(h.pfS=h.pfS||[0,0,0],c?.92*(-gt(.6,1.6,f)+2*gt(1.75,2.95,f)-gt(3.1,4,f)):0,14,i),h.bst=bt(h.bst||0,v,8,i),v>.02&&!h.bOn?(h.bOn=1,h.bT=h.t):v<.01&&(h.bOn=0),h.sb=bt(h.sb??h.steer,n?o?u:h.ideal:h.v0?.yoke?h.ideal*.42*(1-.6*Math.abs(h.pf)):0,h.v0?.yoke||n?7:3,i),h.steer=h.sb+h.pf;{let w=(h.t-Math.max(h.beatT??-9,h.bT??-9))/1.25;st.uRing.value=t>.9&&w<1.5?w:-1}{let w=n||h.v0?.yoke,E=(h.sb+.045*h.pf)/(w&&!n?.42:1);h.h0=h.h||0,h.h=w?Ke(h.h0+h.v*(E*.0145-s)*i,-.06,.06):0,h.x+=h.v*h.h*i,Math.abs(h.x)>2.3&&(h.x=Ke(h.x,-2.3,2.3),h.x*h.h>0&&(h.h=0)),w||(h.x=bt(h.x,0,2,i)),h.turn=s*h.v*i+h.h-h.h0}let g=72;for(let w=0;w<=100;w+=20)g=Math.min(g,Math.sqrt(16/Math.max(1e-4,Math.abs(ii(h.s+w)))+12*w));let p=0,M=0;if(t>.9)if(l)p=Math.max(Dn.up,Ri.th||0),M=Math.max(Dn.down,Ri.br||0),!p&&!M&&h.v<20&&(p=.4),h.v>g*1.15&&(M=Math.max(M,.5));else if(c)p=Math.max(d,v,A>.02?0:Ke((39-h.v)*.6)),M=Math.max(A,d+v>.02?0:.12*Ke((h.v-39-1)*.12));else{let w=h.view==="strip",E=n?0:(w?.35:2.4)*Math.sin(h.t*.42);p=Ke((Math.min(w?99:g,51.9+E)-h.v)*(w?1.2:.2)),M=w?0:Ke((h.v-g-1-(n?0:20))*.16)}h.thr=bt(h.thr,p,8,i),h.brk=bt(h.brk,M,8,i),h.rev=h.v/af[h.gear];let y=h.rev>1?0:Ge(.62,1,Ke(h.rev))*(9.5-h.gear*1.15),x=h.thr*y+h.bst*10+d*2.6-h.brk*15-.35-h.v*h.v*9e-4,_=Ke((27-2.4*Math.abs(h.steer)*(h.v0?.eye?1:.6)-h.v)*.8,-7,5);h.v=h.v0?.park?0:h.view==="clock"?bt(h.v,Ge(27,51.7,t),1.6,i):Ke(h.v+Ge(_,x,t)*i,0,78),h.s+=h.v*i,h.x-=0,!h.v0?.park&&h.t-h.shifted>.5&&(h.rev>.94&&h.gear<5?(h.gear++,h.shD=1,h.shifted=h.t):h.gear>0&&h.v/af[h.gear-1]<.62&&(h.gear--,h.shD=-1,h.shifted=h.t)),h.rev=Ke(h.v/af[h.gear]),h.flap+=i*Ge(1.5,5.2+h.rev*3.4,t),h.fast=bt(h.fast||0,gt(12,62,h.v)*t,1.8,i),h.open=bt(h.open||0,Ke(h.brk*1.15)*t,h.brk>(h.open||0)?7:2.4,i),h.flow=(h.flow||0)+i*(h.v0?.park?.12:Ge(1,1.5+h.fast*4.7,t));{let w=h.phase==="beat"?Ke((h.t-(h.beatT??-9))/1.4):0;h.stroke=Math.sin(w*2*Math.PI)*Math.sin(w*Math.PI)*1.25}h.reveal=h.reveal+Ke(h.revealTo-h.reveal,-i/2.6,i/(vf&&Dt<1?1.35:2.2)),h.free=bt(h.free??1,h.freeTo||0,h.freeTo?3:1.4,i),st.uT.value=h.t,st.uMe.value=t,st.uP.value=h.p,st.uRev.value=h.rev*t,st.uFlap.value=h.flap,st.uReveal.value=Math.min(1,h.reveal);{let w=h.freeTo===1;h.shell=Ke((h.shell||0)+Ke((w?1:h.revealTo===0&&h.reveal>0&&h.shell||0)-(h.shell||0),-i/2.2,i/1.8)),st.uShell.value=Math.min(1,h.reveal*h.shell)}st.uLight.value=h.light,st.uAcc.value.lerpColors(hf,Cm,gt(.3,.7,h.p)),st.uV.value=h.v}var Ma=new xt,uf=new ti,eM=new L(1,1,1);function Sf(i){let e=h.me,t=h.light,n=1-Math.min(1,h.reveal),s=e*n,r=st.uEnd.value=h.view==="end"?gt(3,7.5,h.t-h.t0)*(1-t):bt(st.uEnd.value,0,2.2,i)*(1-t);Om(t,e,s,n,r);let a=Math.min(1,h.reveal);un.intensity=Ge(.5,Ge(1.9,1.35,a),t);{let d=h.lit??1;Ut.environmentIntensity=d*(1-.62*(h.dim||0))*Ge(1,Ge(.42,1.12,h.armH||0),h.armA||0),un.intensity*=(1-.72*(h.dim||0))*Ge(1,Ge(.45,1.1,h.armH||0),h.armA||0),h.boneK=bt(h.boneK||0,h.view==="bone"?1:0,3,i),un.intensity*=1-.68*h.boneK,un.intensity*=h.v0?.tail?gt(5.5,10,h.t-h.t0):1}Ye.toneMappingExposure=Ge(1.05,Ge(1,.82,a),t);let o=a,l=st.uShell.value;if(Sn.visible=l<.999,h.roof.visible=o<.999,h.seal.visible=o>.002,Un){let d=(h.reveal<=0?1:0)+(l<=0?2:0);d!==h.shut&&(h.shut=d,Sn.traverse(A=>{A.isMesh&&(A.userData.m??=A.material,A.material=(A===h.roof?d&1:d&2)&&Dm.get(A.userData.m)||A.userData.m)}))}h.view==="sky"?h.wasSky=!0:(o<.002||h.revealTo>0)&&(h.wasSky=!1),yt.visible=o>.002&&!h.wasSky&&l<.4,nM(i),Math.abs(h.yoke-(h.sy??9))>2e-5&&(h.sy=h.yoke,h.shD0=!0),(yt.visible!==h.iv||h.cast!==(Sn.visible?1:0)+(o<.35?2:0)+(l<.35?4:0)+(o>.002?8:0))&&(h.cast=(Sn.visible?1:0)+(o<.35?2:0)+(l<.35?4:0)+(o>.002?8:0),h.iv=yt.visible,yu=!0,Sn.traverse(d=>{d.isMesh&&(d.castShadow=!d.material.transparent&&(d===h.roof?o:l)<.35)}),h.shD0=!0),h.shD0&&(Ye.shadowMap.needsUpdate=!0,h.shD0=!1),Ti.color.copy(st.uAcc.value),_i.color.copy(st.uAcc.value),Ti.intensity=Ge(.16,.05,t)*(1+.12*e*h.fast+1.6*(h.bst||0)),_i.intensity=Ge(.13,.04,t);{let d=h.v0?.eye?1-e:0;h.sweep=bt(h.sweep||0,d,2,i);let A=h.s/46%1,v=Math.sin(Math.PI*A)**2*h.sweep;Ti.position.set(0,.05+.85*h.sweep,Ge(-.45,-1.5+3*A,h.sweep)),Ti.intensity=Ge(Ti.intensity,.95*v,h.sweep),h.sweep>.01&&Ti.color.lerp(Ym,h.sweep)}Ti.visible=_i.visible=yt.visible,Mr.position.z=h.yoke;let u=h.grip?gt(.02,.12,h.gp)*(1-gt(.9,1,h.gp)):0,c=-(h.steer*.42+h.pf*.17)*(1-u);if(zs.rotation.z=c,yt.visible&&Math.abs(c-(h.shRz??9))>.0015&&(h.shRz=c,h.shD0=!0),h.grip){let d=1-Ke((h.gp-.12)/.78);for(let{g:A,k:v}of h.grip.a){let g=0;for(;g<v.length-2&&d>v[g+1].t;)g++;let p=v[g],M=v[g+1],y=gt(0,1,(d-p.t)/(M.t-p.t));A.position.lerpVectors(p.c,M.c,y),A.quaternion.slerpQuaternions(p.q,M.q,y),A.position.z+=h.yoke*(1-gt(.3,.62,d)),d<=0&&(A.position.sub(Si).applyAxisAngle(Rm,c).add(Si),A.quaternion.premultiply(uf.setFromAxisAngle(Rm,c)))}d!==h.grip.g&&(h.grip.g=d,h.shD0=!0)}if(h.cue){let d=h.cue,A=Ke(h.steer*d.max,-d.max,d.max);Math.abs(A-d.i)>.65&&(d.i=Math.round(A)),d.a=bt(d.a,d.i,26,i),st.uCue.value=d.a*d.st,d.g.quaternion.setFromAxisAngle(d.ax,-d.a*d.st)}if(h.tb){let d=h.tb,A=gt(.22,.92,h.p),v=A*d.deg,g=gt(55,88,v);if(d.G.rotation.x=v*Math.PI/180,d.G.position.copy(d.h).addScaledVector(d.up,d.flat*(1-A)),d.fan){let[p,M,y]=d.fan,x=p*gt(.3,.8,h.p),_=d.m;_[0]=x,_[1]=Math.min(Math.max(_[1],x-M),x),_[2]=Math.min(Math.max(_[2],x-y),x);for(let[w,E,P]of d.wings)w.quaternion.setFromAxisAngle(d.up,-Math.sign(-E)*_[P-1]*Math.PI/180)}else for(let[p,M]of d.wings)p.quaternion.setFromAxisAngle(d.up,M*g);d.w+=i*Ge(.35,1.3,e),d.cage.quaternion.setFromAxisAngle(d.up,d.w),d.bal&&d.bal.quaternion.setFromAxisAngle(d.bn,1.9*Math.sin(h.t*Ge(5,11,e))),A!==d.a&&(d.a=A,h.shD0=!0)}let f=.05+h.yoke;if(h.sleeve.scale.y=f,h.sleeve.position.set(0,Si.y-.001,-.11+f/2),h.bay){let d=h.bay,A=h.view==="bay",v=A&&h.bayT>.85,g=d.o,p=h.v0?.eye||h.v0?.yoke||h.v0?.close&&h.view!=="bay"||!yt.visible;if(d.s=d.s||[0,0,0],h.dimS=h.dimS||[0,0,0],h.bayT=A?Dt>.3?(h.bayT||0)+i:h.bayT||0:d.o>0?h.bayT:0,h.dim=Os(h.dimS,A?Ge(.9,.12,gt(1.2,4.2,h.bayT)):0,6,i),h.dim<.002&&!A&&(h.dim=0),h.seam.set(Da(h.bayT/1.5,.4,.5),A?Ge(1,.4,gt(2.6,4,h.bayT)):d.o),v||!A&&!p){let x=v?1:0;d.o=Os(d.s,x,2.7,i),Math.abs(d.o-x)<6e-4&&(d.o=x,d.s.fill(x))}else p&&Dt>=1&&(d.o=0,d.s.fill(0));d.o!==g&&(h.shD0=!0);let M=d.o;d.g.rotation.x=M*d.deg*Math.PI/180,d.load.visible=M>0;let y=gt(.02,.6,M)*(h.dim>.02?1:0);y>.001?(_i.position.set(.02,Ge(-.12,-.03,M),.84),_i.color.setRGB(1,.93,.86),_i.intensity=Ge(_i.intensity,.07,y)):_i.position.set(0,.22,.95)}if(ki.visible=h.view==="size"&&o<.01,ki.visible){let d=gt(.55,1,Dt);for(let A of ki.userData.m)A.opacity=d}if(h.keys&&yt.visible){let d=h.phase,A=d==="beat",v=h.kOn=h.kOn||new Float32Array(8);v.fill(0);let g=h.view==="grip";h.gp<.9||!g?h.kT=g?void 0:-99:h.kT===void 0&&(h.kT=h.t);let p=h.kT>=0?h.t-h.kT:-1,M=[3,1,2,0];if(h.kN=-1,p>=0&&p<3.6){M.forEach((x,_)=>{p>.15+_*.62&&p<1+_*.62&&(v[x]=v[x+4]=1)});let y=Math.floor((p-.15)/.62);y>=0&&(h.kN=M[Math.min(3,y)])}else d==="take"?v[3]=v[7]=1:A&&!h.v0?.park?(h.t-h.shifted<.34&&(v[h.shD>0?1:5]=1),h.pc>=0?h.bst>.25&&(v[0]=v[4]=1,h.kN=0):h.thr>.55&&h.rev>.55&&(v[0]=v[4]=1)):d==="glide"&&!h.v0?.park&&(v[2]=v[6]=.45);h.keys.set(v,i,Ge(.16,.3,e),st.uAcc.value),st.uPadR.value=Os(h.pR=h.pR||[0,0,0],A?Ke(h.thr):0,16,i),st.uPadL.value=Os(h.pL=h.pL||[0,0,0],A?Ke(h.brk):0,16,i)}h.dial&&h.dial.set(h.v*3.6,Ke(h.steer*h.v*.05,-1,1),Ke(h.brk*.9-h.thr*.7,-1,1),h.t,e,h.phase==="beat"||h.phase==="take"?1:0),ks.rotation.set(0,0,0),ks.rotateOnAxis(iM,h.t*Ge(.35,1.6,e)),h.go=bt(h.go||0,h.v0?.go&&Dt>.5&&st.uShell.value<.01&&o<.01?1:0,h.v0?.go?.9:2,i),h.go<.001&&(h.go=0);{let d=h.go*Ge(5.2,8.5,e);if(st.uGo.value=h.go*(h.lit??1),st.uRun.value=(st.uRun.value+d*i)%9,h.go)for(let A of Hs)A.rotation.x-=d/.364*i}if(h.v0?.eye)for(let d of Hs)d.rotation.x-=i*Ge(1.1,7,e);Pa.strength=Ge(.42,.1,t),Zn.material.uniforms.uA.value=bt(Zn.material.uniforms.uA.value,(h.v0?.air??0)*(1-h.intro)*(o<.02?1:0)*(.8-.25*h.go),2.5,i),Zn.material.uniforms.uF.value+=i*(Ge(.16,.75,e)+.3*h.go*(1-e)),Zn.visible=Zn.material.uniforms.uA.value>.01;let m=h.drive;wi.uRoad.value=m,wi.uK.value.set(ii(h.s),(ii(h.s+40)-ii(h.s))/40).multiplyScalar(m),wi.uX.value=h.x*m,wi.uH.value=h.h*m,h.refl=bt(h.refl??1,h.v0?.eye||h.v0?.close?0:Ge(1,0,o*.6),5,i),wi.uRefl.value=h.refl,wi.uRidge.value=0,vu.uRidge.value=m,vu.uYaw.value+=h.turn*m,wi.uSh.value=Ge(1,.75,o);{let d=At.position.z-1.9>Math.abs(At.position.x)*.12&&Dt>.3&&l<.05&&(!h.v0?.tail||h.tc>.1),A=!!h.v0?.tail,v=A?h.tc:0,g=A?gt(5.5,10,v):1;st.uTq.value=Ge(.1,1,g),h.lamp=Ke((h.lamp||0)+(d?i/(A?3.9:1.9):-i/.6)),st.uLamp.value=Da(h.lamp,.22,.36);let p=Math.max(h.go>.2||A?0:h.brk*.9,A?.8*gt(8.3,9,v)*(1-gt(9.1,10.6,v)):0);st.uLampB.value=p,st.uLampI.value=Ge(1.25,1.9,e)*(1+p*1.5);let M=st.uLamp.value*Ge(.1,.2,e)*(1+p*2.2)*(yt.visible&&h.reveal>.5?0:1);Gs.visible=M>.004,Gs.position.y=Tn+.004,Gs.material.uniforms.uA.value=M}if(si.visible=Ln.visible=Ln.userData.g.visible=m>.02,m>.02){let d=ii(h.s),A=(ii(h.s+40)-d)/40,v=E=>(E+=dm,d*E*E/2+A*E*E*E/6-h.x-h.h*E),g=E=>(E+=dm,d*E+A*E*E/2-h.h),p=0,M=9;for(let E=0;E<80;E++){let P=E*M*.5+M*.5-h.s%M*0-h.s%(M*.5);for(let S of[-1,1])P<8||P>140?Ma.makeScale(0,0,0):Ma.makeTranslation(v(P)+S*4.5,Tn,-P),Ln.setMatrixAt(p++,Ma)}Ln.instanceMatrix.needsUpdate=!0,Ln.material.color.copy(st.uAcc.value).multiplyScalar(Ge(1.8,1,t)),Ln.material.opacity=m*.95;let y=Ln.userData.g;for(let E=0;E<40;E++){let S=E*5+5-h.s%5+2,T=1.5*Math.tanh(ii(h.s+S+8)/.006);S>95?Ma.makeScale(0,0,0):(uf.setFromAxisAngle(sM,-g(S)),Ma.compose(zt.set(v(S)+T,Tn+.012,-S),uf,eM)),y.setMatrixAt(E,Ma)}y.instanceMatrix.needsUpdate=!0,y.material.color.copy(st.uAcc.value).multiplyScalar(Ge(1.5,1,t)),y.material.opacity=m*Ge(.85,.95,t);let x=20,_=1.5*Math.tanh(ii(h.s+x+8)/.006);si.position.set(v(x)+_,Tn+1.75+.12*Math.sin(h.t*.9),-x),si.rotation.set(.35,-g(x),-ii(h.s+x)*55);let w=Ge(.12*Math.sin(h.t*.8)+.08,.14+.05*Math.sin(h.t*.8)-.16*h.fast+.42*h.open+.6*h.stroke,e);si.userData.l.rotation.z=-w,si.userData.r.rotation.z=w,si.userData.bm.color.set("#ffffff"),si.userData.bm.opacity=m}if(yt.visible&&performance.now()-(h.stAt||0)>(Un?h.v0?.yoke?15:h.v0?.eye?30:90:h.v0?.yoke?15:30)){h.stAt=performance.now();let d=h.phase,A=d==="take",v=d==="back",g=h.t-(h.beatT??-9),p=d==="glide"?"GLIDE":A?h.p<.3?"HOLD":"FOLLOW":v?"GLIDE":"BEAT",M=h.v0?.park||d==="glide"?"":d==="beat"?"G"+(h.gear+1):h.p<.3?"":Math.round(e*100)+"%",y=h.kN>=0?["BOOST","SHIFT","ASSIST","HANDOVER"][h.kN]:M;h.clearTo=h.t-(h.wheelT||0)>2.6&&!(h.view==="strip"&&h.t-h.t0<2.7)&&(d==="glide"||v&&h.p<.5)?1:0,st.uClear.value=h.clear=Os(h.clS=h.clS||[0,0,0],h.clearTo,h.clearTo?3.6:6,i),Math.abs(h.clear-(h.clearTo||0))<.004&&(st.uClear.value=h.clear=h.clearTo||0),Zt.screen.opacity=1-.93*gt(0,.34,h.clear),Zt.screen.depthWrite=h.clear<.02,wa.root.updateWorldMatrix(!0,!1),wa.set({park:h.v0?.park?1:0,t:h.t,me:e,gl:A?gt(0,.09,h.p):0,gr:A?gt(.08,.18,h.p):0,v:h.v,steer:h.steer,rev:h.rev,flap:d==="beat"?g:9,fast:h.fast,open:h.open,flow:h.flow,beat:d==="beat"?gt(0,.4,g):v?gt(.4,1,h.p):0,thr:h.pR?.[2]||0,brk:h.pL?.[2]||0,bst:h.bst||0,burst:d==="beat"&&g<1.1?g:h.t-(h.bT??-9)<1.1?h.t-h.bT:-1,shT:d==="beat"&&h.t-h.shifted<.5?h.t-h.shifted:-1,shD:h.shD||1,tuck:h.brk*.7,L:p,R:y,clear:h.clear},At)}}var Oo=new L(1,0,0);var Tf=Bp(nt("wing"),Ct.length);h.at=0;var tM=()=>Dn.left||Dn.right||Dn.up||Dn.down||h.t-h.moved<20;function nM(i){let e=Go.material.uniforms;e.uLo.value=h.reveal*1.55-.38,e.uFree.value=h.free,e.uWhole.value=h.reveal<=.001?1:h.shell||0,Go.visible=h.reveal>.001&&h.reveal<1.45||h.me>.01&&h.me<.995&&h.reveal<=.001||h.free>.02;let t=h.step>=0?Ct[h.step]:null;Ea.userData.set(""&&h.reveal<.35?h.phase==="beat"||h.phase==="take"?1:0:-1,i),zt.copy(At.position).sub(_n.tgt).setY(0).normalize(),Oo.lerp(zt,1-Math.exp(-3.2*i)).normalize(),Ea.position.set(-Oo.x*2.9,Tn+(h.view==="rear"?1.16:1.27)+Ea.userData.H/2,-Oo.z*2.9+.1),Ea.rotation.y=Math.atan2(Oo.x,Oo.z),yr.userData.set(h.show&&Dt>.55,i),yr.visible&&(zt.copy(At.position).sub(_n.tgt).setY(0).normalize(),yr.position.set(-zt.x*3,Tn-.02+yr.userData.h/2,-zt.z*3),yr.rotation.y=Math.atan2(zt.x,zt.z));{let r=Ut.environmentRotation;r.y=h.show?-h.spin:bt(Math.atan2(Math.sin(r.y),Math.cos(r.y)),0,2,i)}{let r=h.t-Math.max(h.act||0,h.auto?0:h.autoT||0);rM?r>60&&!h.stand&&aM():!h.auto&&!nt("dlg").open&&!tM()&&(h.step===0||h.step===Ct.length-1)&&r>90&&jo(0)}h.at=bt(h.at,h.step>=0?h.step:h.last??0,7,i),Tf.draw({at:h.at,me:h.me,lift:Ge(.22+.1*Math.sin(h.t*.9),.62-.26*h.fast+.3*h.open+.35*h.stroke,h.me),col:h.me>.5?"#ff4a55":"#dcdadd",flap:h.t*.8});let s=h.t-(h.ptr??0)>(hs?12:6)&&!nt("dlg").open;s!==h.idle&&(h.idle=s,document.body.classList.toggle("idle",s))}addEventListener("pointermove",i=>{(i.movementX||i.movementY)&&(h.ptr=h.t)});addEventListener("pointerdown",()=>h.ptr=h.t);{let i=nt("wing"),e=nt("tip"),t=Ct.length,n=o=>(.5+(o-(t-1)/2)*.423/((t-1)/2))*100,s,r=(o,l)=>{let u=Tf.hit(o.offsetX);e.innerHTML=Us(String(u+1).padStart(2,"0")+"  "+Ct[u].n,3),e.style.left=n(u)+"%",e.classList.add("on"),clearTimeout(s),l&&(s=setTimeout(()=>e.classList.remove("on"),l))};i.addEventListener("click",o=>{pn(Tf.hit(o.offsetX)),r(o,1600)}),i.addEventListener("pointermove",o=>r(o)),i.addEventListener("pointerleave",()=>e.classList.remove("on"));let a=Ct.map((o,l)=>o.sec?l:-1).filter(o=>o>=0);a.forEach((o,l)=>{let u=(a[l+1]??t)-1,c=document.createElement("button");c.innerHTML=Us(Ct[o].sec.toUpperCase(),3),c.setAttribute("aria-label",Ct[o].sec),c.dataset.a=o,c.dataset.z=u,c.style.left=n(o)-1.4+"%",c.style.width=n(u)-n(o)+2.8+"%",c.onclick=()=>{pn(o||2),c.blur()},nt("secs").appendChild(c)})}var Rm=new L(0,0,1),iM=new L(0,Math.sin(.14),Math.cos(.14)),sM=new L(0,1,0),Ym=new Oe("#fff");function Jm(){let i=innerWidth,e=innerHeight,t=nt("band").offsetHeight,n=Math.min(e*.15,i*.12),s=n*.36,r=e-t,a=s*.707,o=`M1 0V${r-n-s*.4}Q1 ${r-n+s*.3} ${1+a*.75} ${r-n+a*.75+s*.3}L${n-a*.45} ${r-a*.75}Q${n+s*.3} ${r} ${n+s} ${r}H${i}`;nt("frame").innerHTML=`<defs><linearGradient id="fa" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${i}" y2="0"><stop offset="0" stop-color="#3f3836"/><stop offset=".45" stop-color="#231c1b"/><stop offset="1" stop-color="#120d0d"/></linearGradient><linearGradient id="fb" gradientUnits="userSpaceOnUse" x1="0" y1="${e*.35}" x2="${i*.95}" y2="${e+i*.1}"><stop offset="0" stop-color="#e8323f" stop-opacity="0"/><stop offset=".16" stop-color="#e8323f"/><stop offset=".6" stop-color="#e8323f"/><stop offset="1" stop-color="#e8323f" stop-opacity="0"/></linearGradient></defs><path d="${o}V${e}H0V0Z" fill="url(#fa)"/><path d="${o}" fill="none" stroke="url(#fb)" stroke-width="${Math.max(1.5,e/600)}"/>`}addEventListener("resize",Jm);Jm();function Sr(){let i=h.step>=0&&h.view===Ct[h.step].view?Ct[h.step]:null,e=i?.h||"",t=i?.b||"",n=h.armS&&i?.z2||i?.z||"";i?.hb&&h.phase==="beat"&&(e=i.hb);let s=nt("cap"),r=e+t+n;s.dataset.k!==r&&(s.dataset.k=r,s.classList.remove("on"),clearTimeout(Sr.t),Sr.t=setTimeout(()=>{s.className=i?.cls||"";for(let[o,l]of[["h",e],["b",t]])nt(o).innerHTML=l?Us(l,1.5):"",nt(o).setAttribute("aria-label",l);nt("z").innerHTML=n?va(n,1):"",s.offsetWidth,r&&s.classList.add("on")},s.dataset.f?i?.logo?h.v0?.tail?h.via?10900:13500:2700:Dt<1?Ke(os*400,700,1700):480:900),s.dataset.f=1)}function pn(i,e,t,n){Ef>30&&Jt>1.2&&(Jt=ls=Math.max(1.2,Jt*.86),cs()),Ef=0,!t&&h.auto&&(h.auto=!1,Yo()),i=Ke(i,0,Ct.length-1);let s=Ct[i],r=!1;if(!t&&!e&&!n&&h.step>=0&&yt.visible&&ss[s.view].reveal===1&&(i<h.step||i>h.step+1)&&i!==Au){let l=s.own||!h.pick?s.beat:h.pick==="beat",u=i<Au&&h.pick!=="beat"?0:l?1:0;Math.abs(h.gp-u)>.02&&(e=r=!0,h.gp=u,h.yoke=gt(.05,.75,u)*.1)}t&&e&&i<Au&&(h.gp=0,h.yoke=0,s.film.own&&!s.beat&&(h.steer=h.sb=0,h.v=Math.min(h.v,27))),t&&(h.gf=!1);let a=s.view==="sky"&&h.view!=="sky"&&yt.visible;(a||ss[s.view].tail&&h.view!==s.view&&yt.visible&&us(At.position,0))&&(e=!0),e&&window.alpusReady&&(h.step>=0||a)&&(!t||i>7||a)&&Yy(a||ss[s.view].tail?900:t?620:560,t&&!a),h.step=i,h.autoT=h.t,h.flipN=0,h.flipOff=!1,h.dark=!!s.dark,h.intro=s.intro?1:0,h.shot=t?s.film:null,h.shotT=h.t,h.shotW=1,Zo(s.view,{cut:e||!1,d:t&&s.film.d||s.d,reveal:s.reveal,keep:!e&&!t});let o=t?s.own||s.film.own?s.beat:!!h.round:s.own||!h.pick?s.beat:h.pick==="beat";o!=null&&(clearTimeout(pn.t),t&&s.film.swap&&!e?pn.t=setTimeout(()=>{h.step===i&&_r(!h.round)},1500):e&&i===0&&!h.pick?(h.phase="glide",h.p=0,h.light=0):e&&o?(h.phase="beat",h.p=1,h.light=0):e&&(t||r)?(h.phase="glide",h.p=h.me=0,h.light=0):pn.t=setTimeout(()=>{h.step===i&&_r(o)},t?s.film.wait||0:h.pick?0:s.wait||0)),document.body.classList.toggle("title",!!s.logo),document.body.classList.toggle("late",!!ss[s.view].tail),document.body.classList.toggle("chips",!!s.chips),jm(),Sr(),h.last=i,document.body.classList.toggle("first",i===0),nt("wing").setAttribute("aria-valuenow",i+1),nt("wing").setAttribute("aria-valuetext",Ct[i].n);for(let l of nt("secs").children)l.classList.toggle("on",i>=+l.dataset.a&&i<=+l.dataset.z)}function _u(i){let e=nt("mode"),t=nt("sw").getBoundingClientRect();e.innerHTML=va(i?"\u4E3B\u52D5\u99D5\u99DB":"\u81EA\u52D5\u99D5\u99DB"),e.style.right=innerWidth-t.left+14+"px",e.classList.add("on"),clearTimeout(_u.t),_u.t=setTimeout(()=>e.classList.remove("on"),2600)}function Km(i){if(h.flipOff=!0,h.gf=!0,h.pick=i?"beat":"glide",clearTimeout(pn.t),h.step>=0&&Ct[h.step].own&&Ct[h.step].beat!==i){let e=Ct.findIndex(t=>t.own&&t.beat===i);if(e>=0)return pn(e,!1,!1,!0)}_r(i)}function Lf(i){h.step>=0&&Ct[h.step].flip&&!h.pick&&_r(!1),h.dark=!1,h.intro=0,h.step=-1,h.auto=!1,Yo(),Zo(i),h.pick&&_r(h.pick==="beat"),document.body.classList.remove("title","chips","first"),Sr()}var rM=$t.has("expo")?$t.get("expo")!=="0":hs;function aM(){let i=nt("dlg");i.open&&i.close(),document.body.classList.remove("clean"),h.pick=null,h.auto||jo(0),h.stand=!0}addEventListener("pointerdown",i=>{h.stand&&(h.stand=!1,h.auto&&i.target===nt("c")&&(h.pick=null,h.step===0?(h.auto=!1,Yo()):pn(0,!0)))},!0);document.addEventListener("visibilitychange",()=>{!document.hidden&&h.auto&&navigator.wakeLock?.request("screen").then(i=>qo=i).catch(()=>{})});var qo=null;function jo(i=0){h.stand=!1,h.auto=!0,h.round=h.phase==="beat"&&i>0?1:0,h.moved=-99,Yo(),pn(i,!1,!0),navigator.wakeLock?.request("screen").then(e=>qo=e).catch(()=>{})}for(let i of["keydown","pointerdown","pointermove","wheel"])addEventListener(i,()=>{h.act=h.t},{capture:!0,passive:!0});function Yo(){!h.auto&&qo&&(qo.release().catch(()=>{}),qo=null),nt("auto").setAttribute("aria-pressed",h.auto)}var Df=()=>{let i=h.step<0?(h.last??-1)+1:h.step+1;pn(i>=Ct.length?0:i),h.last=h.step},Uf=()=>{pn(h.step<0?h.last??0:h.step-1),h.last=h.step};for(let[i,e]of Object.entries(ss))if(e.name){let t=document.createElement("button");t.innerHTML=ou(i)+Us(e.name,3),t.title=e.zh,t.setAttribute("aria-label",e.name),t.dataset.v=i,t.onclick=()=>{let n=Ct.map((r,a)=>r.view===i?a:-1).filter(r=>r>=0),s=n.length?h.phase==="beat"?n.at(-1):n[0]:-1;s>=0?(pn(s),h.last=s):Lf(i),t.blur()},nt("views").appendChild(t)}nt("chips").innerHTML=[["Liquid Silver","#AEABB2","#d9d7dc,#8d8a92"],["Crimson Red","#F8032E","#ff4a5e,#b30020"],["Midnight Black","#494949","#6a6a6a,#262626"],["Frosted Glass","","#3a3a3e,#0c0c0e"]].map(([i,,e],t)=>`<li style="--d:${t}"><i style="background:linear-gradient(135deg,${e})"></i>${Us(i.toUpperCase(),3)}</li>`).join("");nt("wing").setAttribute("aria-valuemax",Ct.length);document.querySelectorAll("[data-t],[data-i]").forEach(i=>{i.innerHTML=(i.dataset.i||"").split(" ").filter(Boolean).map((e,t,n)=>ou(e,n[1]?"s"+t:"")).join("")+(i.dataset.t?Us(i.dataset.t,3):"")});nt("sw").onclick=i=>{let e=i.target.closest("[data-s]")?.dataset.s,t=h.phase==="beat"||h.phase==="take",n=e?e==="beat":!t;h.dark=!1,h.intro=0,Km(n),_u(n),i.currentTarget.blur()};nt("next").onclick=i=>{Df(),i.currentTarget.blur()};nt("prev").onclick=i=>{Uf(),i.currentTarget.blur()};nt("auto").onclick=i=>{h.auto?(h.auto=!1,Yo()):jo(h.step<0||h.step===Ct.length-1?0:h.step),ef(h.auto?"play":"pause",h.auto?"\u81EA\u52D5\u64AD\u653E\u958B\u59CB":"\u81EA\u52D5\u64AD\u653E\u505C\u6B62"),i.currentTarget.blur()};nt("snd").onclick=i=>{$m(!(Nt&&Nt.on)),ef(Nt&&Nt.on?"on":"off",Nt&&Nt.on?"\u8072\u97F3\u958B":"\u8072\u97F3\u95DC"),i.currentTarget.blur()};var Nf=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});nt("full").onclick=i=>{Nf(),i.currentTarget.blur()};nt("info").onclick=()=>nt("dlg").showModal();nt("close").onclick=()=>nt("dlg").close();if($t.has("full")){let i=e=>{e.key!=="Escape"&&(removeEventListener("keydown",i,!0),removeEventListener("pointerdown",i,!0),!document.fullscreenElement&&e.key?.toLowerCase()!=="f"&&Nf())};addEventListener("keydown",i,!0),addEventListener("pointerdown",i,!0)}var Qm={};addEventListener("keydown",i=>{if(nt("dlg").open||/^(F\d+|CapsLock|PrintScreen|NumLock|ScrollLock|Audio.*|Media.*|ContextMenu)$/.test(i.key)||i.ctrlKey||i.metaKey||i.altKey)return;if(i.key.toLowerCase()==="k"&&!i.repeat&&h.keyUse){let s=["a","b","old"];h.keyUse(s[(s.indexOf(h.keys.cur)+1)%3]);return}let e=i.key.toLowerCase(),t=h.v0?.eye&&h.phase==="beat",n={arrowleft:"left",arrowright:"right",arrowup:"up",arrowdown:"down",a:"left",d:"right",w:"up",s:"down"}[e];if(n&&(t||!e.startsWith("arrow"))){i.preventDefault(),i.repeat||(Qm[n]=performance.now()),Dn[n]=1;return}if(!i.repeat){if(e==="0")return jo(0);if(!(e===" "&&i.target.closest?.("#nav button,.side button,#secs button")))if(e===" "){i.preventDefault(),h.dark=!1,h.intro=0;{let s=!(h.phase==="beat"||h.phase==="take");Km(s),_u(s)}}else if(e==="pagedown"||e==="arrowright"||e==="enter"&&i.target===document.body)i.preventDefault(),Df();else if(e==="pageup"||e==="arrowleft")i.preventDefault(),Uf();else if(e==="home")pn(0);else if(e==="r")e0();else if(e==="h"||e==="b")document.body.classList.toggle("clean");else if(e==="f")Nf();else if(e==="m")$m(!(Nt&&Nt.on));else if(e==="p")nt("auto").click();else if(e==="i")nt("dlg").showModal();else{let s=Object.entries(ss).filter(r=>r[1].name)[+e-1];s&&Lf(s[0])}}});addEventListener("keyup",i=>{let e={arrowleft:"left",arrowright:"right",arrowup:"up",arrowdown:"down",a:"left",d:"right",w:"up",s:"down"}[i.key.toLowerCase()];e&&(Dn[e]=0,i.key.startsWith("Arrow")&&(e==="left"||e==="right")&&h.v0?.eye&&h.phase==="beat"&&performance.now()-(Qm[e]||0)<230&&(e==="right"?Df():Uf()))});addEventListener("blur",()=>{for(let i in Dn)Dn[i]=0});var Ri={};function oM(){let i=null;try{i=[...navigator.getGamepads()].find(Boolean)}catch{}Ri.x=i&&Math.abs(i.axes[0])>.12?i.axes[0]:0,Ri.th=i?.buttons[7]?.value||0,Ri.br=i?.buttons[6]?.value||0,(Ei.x||Ei.th||Ei.br)&&(Ri.x=Ei.x,Ri.th=Ei.th,Ri.br=Ei.br)}var Nt=null;function $m(i){if(i&&!Nt){try{navigator.audioSession.type="playback"}catch{}let e=new AudioContext({latencyHint:"playback"});Nt={c:e,v:Hf(e),m:null},new Promise((t,n)=>{if(window.ALPUS_MUSIC)return t();let s=document.createElement("script");s.src="models/music.js",s.onload=t,s.onerror=n,document.head.appendChild(s)}).then(()=>am(e,window.ALPUS_MUSIC)).then(t=>{Nt.m=t,window.ALPUS_MUSIC=1,t.out.gain.setValueAtTime(Nt.on?.9:0,e.currentTime)}).catch(t=>console.warn("music",t))}Nt&&(Nt.on=i,i&&Nt.c.resume(),Nt.v.out.gain.setTargetAtTime(i?.85:0,Nt.c.currentTime,.2),Nt.m?.out.gain.setTargetAtTime(i?.9:0,Nt.c.currentTime,.3)),nt("snd").setAttribute("aria-pressed",!!i)}addEventListener("visibilitychange",()=>{Nt&&(document.hidden?Nt.c.suspend():Nt.on&&Nt.c.resume())});function lM(i){Nt?.on&&(Nt.m?.set(h.step===0?"open":h.step===Ct.length-1?"end":h.phase==="beat"||h.phase==="take"&&h.me>.45?"beat":"glide"),Nt.v.set({blip:h.view==="clock"&&h.dial?.rev||0,go:h.show?0:h.v0?.eye||h.v0?.yoke?1:h.go||0,me:h.me,v:h.v,rev:h.rev||0,thr:h.thr||0,brk:h.brk||0,steer:h.steer||0,gear:h.gear||0,flap:h.flap},Nt.c.currentTime,i))}function wf(i){Nt?.on&&(h.v0?.eye||h.v0?.yoke||h.go>.3)&&i!==1&&Nt.v.ev(i===0?"take":"back")}var Pm=new Li,cM=new xt,RS=new Qt;function uM(i){i.traverse(t=>{let n=t.geometry;if(!(!t.isMesh||n?.userData.view||t.isInstancedMesh||Array.isArray(t.material)||t.material.transparent||!n?.index||n.index.count<6e4||n.groups.length>1||t.onBeforeRender!==tn.prototype.onBeforeRender)){if(!n.userData.slab){let s=n.index.array,r=n.attributes.position,a=s.length/3|0;n.computeBoundingBox();let o=n.boundingBox,l=o.getSize(new L),u=l.x>l.y&&l.x>l.z?0:l.y>l.z?1:2,c=u===0?x=>r.getX(x):u===1?x=>r.getY(x):x=>r.getZ(x),f=o.min.getComponent(u),m=32/(l.getComponent(u)||1),d=new Uint8Array(a),A=new Uint32Array(33),v=Array.from({length:32},()=>new Qt),g=new L;for(let x=0;x<a;x++){let _=Math.max(0,Math.min(31,(c(s[x*3])-f)*m|0));d[x]=_,A[_+1]++}for(let x=0;x<32;x++)A[x+1]+=A[x];let p=new s.constructor(s.length),M=A.slice();for(let x=0;x<a;x++){let _=d[x],w=M[_]++*3,E=v[_];for(let P=0;P<3;P++){let S=s[x*3+P];p[w+P]=S,E.expandByPoint(g.fromBufferAttribute(r,S))}}s.set(p),n.index.needsUpdate=!0;let y=l.length()*.004;v.forEach(x=>x.isEmpty()||x.expandByScalar(y)),n.userData.slab={cnt:A,box:v}}t.onBeforeRender=(s,r,a,o)=>{let l=o.userData.slab;if(!l)return;Pm.setFromProjectionMatrix(cM.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(t.matrixWorld));let u=-1,c=-1;for(let f=0;f<32;f++)l.cnt[f+1]>l.cnt[f]&&Pm.intersectsBox(l.box[f])&&(u<0&&(u=f),c=f);o.setDrawRange(u<0?0:l.cnt[u]*3,u<0?0:(l.cnt[c+1]-l.cnt[u])*3)},t.onBeforeShadow=(s,r,a,o,l)=>l.userData.slab&&l.setDrawRange(0,1/0)}})}function hM(){if(!Un||$t.get("pr"))return;let i=performance.now(),e=new Uint8Array(4),t=Ye.getContext(),n=f=>{Jt=f,cs();let m=[];for(let d=0;d<9;d++){let A=performance.now();Su(1/60),t.readPixels(0,0,1,1,6408,5121,e),d>2&&m.push(performance.now()-A)}return m.sort((d,A)=>d-A)[2]},s=ls,r=s*.6,a=0,o=0;for(let f of["int","clock","eye","strip"]){Zo(f,{cut:!0}),h.intro=0;let m=n(s),d=n(r),A=Math.max(.01,(m-d)/(s*s-r*r)),v=Math.max(0,m-A*s*s);v+A*s*s>a+o*s*s&&(a=v,o=A)}if(Cf=a,If=o,hs){Vs=2,Jt=Math.min(s,Math.max(Math.min(1.25,s),Math.sqrt(Math.max(0,15-a)/o))),ls=Jt,cs(),ff=performance.now()-i;return}let l=f=>Math.sqrt(Math.max(0,f-a)/o),u=Math.min(s,Math.max(1,s*.68)),c=l(13.5);c>=u?Jt=Math.min(s,c):(Vs=2,Jt=Math.min(s,Math.max(Math.min(hs?1.25:1,s),l(27)))),ls=Jt,cs(),ff=performance.now()-i}var In={on:!1,w:{},el:null,f:0};function fM(i){if(!In.on||document.hidden)return;let e=h.step>=0?String(h.step+1).padStart(2,"0")+" "+Ct[h.step].n:h.view,t=In.w[e]??={n:0,s:0,m:0,l:0};i<400&&(t.n++,t.s+=i,t.m=Math.max(t.m,i),i>Vs*16.7*1.6&&t.l++),!(++In.f%20)&&(In.el.textContent=as.toFixed(0)+" fps  "+Ye.domElement.width+"x"+Ye.domElement.height+(Vs>1?"  30 lock":"")+"  "+Cf.toFixed(1)+"+"+(If*ls*ls).toFixed(1)+` ms
`+Object.entries(In.w).map(([n,s])=>n.padEnd(14)+(1e3*s.n/Math.max(1,s.s)).toFixed(0).padStart(4)+" fps  worst "+s.m.toFixed(0).padStart(3)+" ms  late "+s.l).join(`
`))}function e0(){In.on=!In.on,In.el||(In.el=document.createElement("pre"),In.el.id="hud",Object.assign(In.el.style,{position:"fixed",left:"14px",top:"30%",margin:0,zIndex:60,font:"12px/1.45 ui-monospace,Consolas,monospace",color:"#fff",textShadow:"0 0 3px #000,0 0 3px #000",pointerEvents:"none",whiteSpace:"pre"}),document.body.append(In.el)),In.w={},In.el.hidden=!In.on}{let i=0;addEventListener("pointerdown",e=>{clearTimeout(i),e.isPrimary&&e.clientX<170&&e.clientY>innerHeight-100&&(i=setTimeout(e0,1e3))},!0);for(let e of["pointerup","pointercancel"])addEventListener(e,()=>clearTimeout(i),!0);addEventListener("contextmenu",e=>{hs&&e.preventDefault()})}var Bo=0,as=60,Ef=0;function Su(i){if(My++,oM(),_f(i),Mf(i),Sf(i),lM(i),Ia?.update(At,yt.visible,st.uShell.value<=.001),Hm(),Bi.render(i),h.auto&&h.step>=0&&h.t-h.autoT>Ct[h.step].film.t&&h.t-(h.moved||0)>5){let e=(h.step+1)%Ct.length;e===0&&(h.round=h.round?0:1),pn(e,!!Ct[e].film.cut,!0),h.last=e}}function Rf(i){if(Vs>1&&i-Bo<28){requestAnimationFrame(Rf);return}let e=Math.max(0,i-Bo)/1e3;if(Bo=Math.max(i,Bo),fM(e*1e3),e<.2&&(as=Ge(as,1/Math.max(e,.001),.04)),!Un&&!document.hidden&&!$t.get("pr")&&!df&&Dt>=1&&++pf>90){pf=0;let t=40,n=.75;ba?(as<ba.f*1.1&&(Jt=ba.pr,cs(),df=!0),ba=null):as<t&&Jt>n&&(ba={pr:Jt,f:as},Jt=Math.max(n,Jt*.82),cs())}hs&&e>.045&&e<.3&&Ef++,Un&&Vs===1&&Dt>=1&&!document.hidden&&(lu=e>.021&&e<.2?lu+1:Math.max(0,lu-.6),lu>150&&(Vs=2)),Su(Math.min(Math.max(.034,1.5/Math.max(as,20)),e||.016)),$t.get("fps")&&(document.title=as.toFixed(0)+" fps @"+Jt.toFixed(2)),requestAnimationFrame(Rf)}Hy().catch(i=>{nt("load").innerHTML="<p>Model file not found: "+i.message+"<br>Keep the models folder next to index.html.</p>",console.error(i)});})();
