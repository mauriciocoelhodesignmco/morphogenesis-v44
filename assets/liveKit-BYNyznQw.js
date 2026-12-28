import{A as e,C as t,D as n,E as r,F as i,I as a,L as o,M as s,N as c,O as l,P as u,R as d,S as f,T as p,_ as m,a as h,b as g,c as _,d as v,f as y,g as b,h as x,i as S,j as C,k as w,l as T,m as E,n as D,o as O,p as k,r as A,s as j,t as M,u as N,v as P,w as F,x as I,y as L,z as R}from"./index-BKh2-NkU.js";var ee={b03:[-.21,.024,.41,.63,0],b06:[-.62,.046,.42,.19,.492],s07b:[-.56,.045,.57,.44,0],s24:[-.65,.008,.215,.295,.481],s10b:[-.11,.056,.66,.57,.51],b10:[-.31,.047,.53,.57,.476],b04:[.43,.011,.49,.58,0],b05:[-.32,.011,.42,.32,.482],b01c:[.43,.011,.73,1.03,0],b09b:[-.54,.014,.19,.272,.505],b02:[-.3,.014,.75,1.13,.447],b07b:[.54,.025,.56,.76,0],b08:[.248,.022,.63,.79,0]};function te(e,t,n,r,i,a,o={}){if(n===`white`)return;let[s,c,l,u,d]=ee[t],f=e.environment,{keyEV:p=s,fill:m=c,rimA:h=l,rimB:g=u,grey:_=d,reach:y=.565,bgTint:b=[1,1,1],backStrip:x=0}=o,S=Array.isArray(x)?x:[x,x,x],C=S.some(e=>e>0);if(e.background!==f)throw Error(`Shared environment missing`);let{data:w,width:T,height:E}=f.image,{lampScale:D=1,bankScale:O=1,rimScale:k=1,returnScale:A=1,gel:j=0}={...e.userData.exposureBanks,...o},M=new v(r,i,a+(t===`b05`?.395:0)),N=new P().makeRotationFromEuler(M).elements,F=2**p*O,I=o.balance??{b04:.376,b08:.519,b07b:.51,b01c:.337}[t]??1,L=o.pin??{b03:144,b06:37,s07b:65,s24:20,s10b:165,b10:204,b04:48,b05:68,b01c:54,b09b:7,b02:203,b07b:116,b08:74}[t];for(let e=0;e<E;e++){let n=((e+.5)/E-.5)*Math.PI,r=Math.sin(n),i=Math.cos(n);for(let n=0;n<T;n++){let a=((n+.5)/T-.5)*Math.PI*2,o=Math.cos(a)*i,s=Math.sin(a)*i,c=N[0]*o+N[1]*r+N[2]*s,l=N[4]*o+N[5]*r+N[6]*s,u=N[8]*o+N[9]*r+N[10]*s,d=(e*T+n)*4,f=k*Math.exp(16*(.46*l-.72*u-.52*c-1))*h,p=k*Math.exp(23*(.29*l-.73*u+.62*c-1))*g,v=m*Math.exp(5.4*(.78*u-.41*l-.46*c-1)),x=Math.exp(6.8*(-.53*c+.82*l+.215*u-1)),E=Math.exp(17*(.11*c+.625*l-.777*u-1)),O=Math.min(1,Math.max(x,E))**({b04:3.5,b08:2.48,b07b:1.6,b01c:2.1}[t]??1),M=F*(I+(1-I)*O),P=L*D*(Math.exp(-830*((c+.52)**2+(l-.79)**2+(u-.325)**2))+.48*Math.exp(-1150*((c-.851)**2+(u+.41)**2)-110*(l-.328)**2)),R=s<0?Math.max(0,Math.min(1,(y-Math.hypot(o,r))/.107)):0,ee=R*R*(3-2*R),te=Math.exp(-65*(o+.008)**2-70*(r-.026)**2),z=_?_-.034+.062*te+.074*Math.tanh(6*r-5*o):.0034+(t===`b01c`?.00365:.0054)*(1+Math.tanh(22*r))+.0105*Math.exp(-168*o*o-244*(r-.015)**2),ne=z+({b04:.0145,b03:.0053,b08:.0039}[t]??0),re=_?[z*.952,z,z*1.066]:t===`s07b`?[z*.75,z,z*1.19]:[ne*.755,ne,ne*(t===`b04`?1.28:1.39)],B=[.993*f+.83*p+v,1.019*f+.97*p+1.03*v,.956*f+1.18*p+1.101*v];if(t===`s07b`||t===`s24`||t===`b08`){let e=.2126*w[d]+.7152*w[d+1]+.0722*w[d+2],n=t===`s07b`?.54:t===`b08`?.62:.71;for(let t=0;t<3;t++)w[d+t]+=n*(e-w[d+t]);if(t===`s07b`){let e=Math.exp(8*(-.85*c+.14*l+.508*u-1)),t=Math.exp(3.1*(-.22*c-.59*l+.774*u-1));B[0]+=.106*e+.134*t,B[1]+=.257*e+.23*t,B[2]+=.358*e+.473*t,w[d]*=.968,w[d+1]*=1.016}if(t===`b08`){let e=1.78*Math.exp(14*(-.84*c+.532*l+.109*u-1));B[0]+=e,B[1]+=.995*e,B[2]+=.978*e,w[d]*=1.007,w[d+2]*=1.022}}if(t===`b03`){let e=1.17*Math.exp(24*(-.16*c+.18*l+.97*u-1));B[0]+=e,B[1]+=.91*e,B[2]+=.84*e;let t=.165*Math.exp(5*(.09*c-.72*l+.68*u-1));B[0]+=t,B[1]+=.94*t,B[2]+=.92*t}if(t===`b04`){let e=.34*Math.exp(15*(-.922*c+.36*l+.142*u-1));B[0]+=e,B[1]+=e,B[2]+=.83*e,w[d]*=1.04,w[d+2]*=.893}if(t===`b10`){let e=.241*Math.exp(4.2*(.143*c-.205*l+.968*u-1));B[0]+=e,B[1]+=1.018*e,B[2]+=1.036*e}if(t===`s24`){w[d+2]*=1.083;let e=1-.107*Math.max(0,l),t=.016*Math.exp(4*(.42*c-.44*l+.79*u-1));for(let n=0;n<3;n++)w[d+n]*=e,B[n]+=t}if(t===`b05`){let e=.293*Math.exp(6*(.148*c+.09*l+.981*u-1));B[0]+=e,B[1]+=.813*e,B[2]+=.725*e}let ie=Math.abs(j),ae=j>=0?[1-.69*ie,1-.32*ie,1]:[1,1-.33*ie,1-.72*ie],oe=C?Math.exp(-24*(c-.11)**2-222*(l-.625)**2-43*(u+.777)**2):0;for(let e=0;e<3;e++){let t=M*w[d+e]+A*ae[e]*B[e]+P+oe*S[e];w[d+e]=Math.max(0,(1-ee)*t+ee*re[e]*b[e])}if(t===`s10b`){let e=Math.hypot(c+.454,l-.357,u-.824),t=Math.max(0,Math.min(1,(.336-e)/.169)),n=t*t*(3-2*t),r=.492+.052*Math.tanh(5*(l-.357)-4*(c+.454));for(let e=0;e<3;e++)w[d+e]+=n*(r*[.952,1,1.066][e]-w[d+e])}}}f.needsUpdate=!0,e.userData.lighting.cinema={id:t,keyEV:p,fill:m,rimA:h,rimB:g,grey:_,lampScale:D,bankScale:O,rimScale:k,returnScale:A,gel:j,balance:I,pin:L,reach:y,bgTint:b,backStrip:x,sweep:y,anglesRadians:[r,i,a]}}var z=[[[-.15,1.42,.14],.82,.44,[16.93,14.03,13.89]],[[.12,.75,-1],1.22,.53,[7.29,6.78,8.37]],[[-.53,.54,-1],.41,.42,[15.13,17.42,16.3]],[[1.04,.49,-1],.41,.46,[22.96,26.93,25.99]],[[-1.03,.19,.28],.42,.42,[.028,.125,.134]],[[.49,.13,.94],.83,.61,[.012,.003,.004]],[[-.26,1.21,.96],.91,.46,[.553,.455,.437]],[[-.22,-.78,-1],.74,.55,[.134,.015,.036]],[[.11,-.95,.26],1.11,.74,[-.964,-.999,-.994]]];function ne(e,n,i,a,o,s=`studio`,l=z){let u=s===`white`,d=u?64:e.userData.mapWidth??1536,f=d/2,p=new Float32Array(d*f*4),m=l.map(([e,t,r,o])=>{let s=new c(...e).normalize().applyEuler(new v(n,i,a)),l=new c().crossVectors(s,new c(0,1,0)).normalize(),u=new c().crossVectors(s,l);return{n:s,u:l.divideScalar(t),v:u.divideScalar(r),rgb:o}}),h=new c;for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=4*(t+d*e),r=((t+.5)/d-.5)*2*Math.PI,i=((e+.5)/f-.5)*Math.PI;h.set(Math.cos(r)*Math.cos(i),Math.sin(i),Math.sin(r)*Math.cos(i)),(1+h.y)**2*.25;let a=0,o=0,s=0;for(let{n:e,u:t,v:n,rgb:r}of m){let i=h.dot(e);if(i<=.06)continue;let c=h.dot(t)/i,l=h.dot(n)/i,u=Math.exp(-1.54*(c**4+l**4)-.28*(c*c+l*l));r[0]<0?(a*=1+u*r[0],o*=1+u*r[1],s*=1+u*r[2]):(a+=r[0]*u,o+=r[1]*u,s+=r[2]*u)}let c=h.x,l=h.y,g=Math.max(0,Math.min(1,(.525-Math.hypot(c,l))/.125)),_=h.z<0?g*g*(3-2*g):0,v=Math.exp(-66*(c-.008)**2-57*(l-.008)**2),y=Math.max(0,Math.min(1,.42+8*l)),b=[.0022+.0041*y+.006*v,.0046+.0074*y+.004*v,.0076+.008*y+.008*v];p[n]=u?1:a+(b[0]-a)*_,p[n+1]=u?1:o+(b[1]-o)*_,p[n+2]=u?1:s+(b[2]-s)*_,p[n+3]=1}let g=new _(p,d,f,t,y);g.mapping=303,g.wrapS=r,g.minFilter=g.magFilter=x,g.needsUpdate=!0,e.environment?.dispose(),e.background=e.environment=g,e.userData.lighting={mode:s,zones:u?[]:l}}var re=[[[-.32,1.59,.21],.83,.476,[6.04,5.87,6.42],4],[[.3,.89,-1.03],1.12,.49,[7.06,7.14,7.48],4],[[-.779,.44,-.949],.406,.427,[8.72,6.63,4.03],4],[[-.96,-.005,-.63],.54,.31,[1.1,.78,.52],4],[[.94,.78,-.09],.52,.352,[2.46,2.84,3.23],4],[[.18,.78,.72],.51,.077,[2.73,2.89,3.14],6],[[-.41,.71,.81],.26,.121,[.36,.33,.4],4],[[-.81,-.41,.6],.83,.59,[.148,.026,.047],4],[[.41,1.154,.98],.068,.052,[49.5,52.5,53.7],6],[[-.638,.57,.773],.146,.042,[15.7,15.9,16.3],6],[[.67,.14,.87],.34,.36,[.098,.043,.05],4]];function B(e,n,i,a,o,s=`studio`,l=re){let u=s===`white`,d=u?64:e.userData.mapWidth??1536,f=d/2,p=new Float32Array(d*f*4),m=l.map(([e,t,r,o,s])=>{let l=new c(...e).normalize().applyEuler(new v(n,i,a)),u=new c().crossVectors(l,new c(0,1,0)).normalize(),d=new c().crossVectors(l,u);return{n:l,u:u.divideScalar(t),v:d.divideScalar(r),rgb:o,power:s}}),h=new c;for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=4*(t+d*e),r=((t+.5)/d-.5)*2*Math.PI,i=((e+.5)/f-.5)*Math.PI;h.set(Math.cos(r)*Math.cos(i),Math.sin(i),Math.sin(r)*Math.cos(i)),(1+h.y)**2*.25;let a=0,o=0,s=0;for(let{n:e,u:t,v:n,rgb:r,power:i}of m){let c=h.dot(e);if(c<=.06)continue;let l=h.dot(t)/c,u=h.dot(n)/c,d=Math.exp(-1.14*(l**i+u**i)-.14*(l*l+u*u));a+=r[0]*d,o+=r[1]*d,s+=r[2]*d}let c=Math.hypot(h.x,h.y),l=Math.max(0,Math.min(1,(.664-c)/.26)),g=h.z<0?l*l*(3-2*l):0,_=.376+.232*Math.exp(-96*(h.x*h.x+.38*h.y*h.y))+1.07*h.y/(1+26*h.y*h.y),v=[_-.034,_,_+.021];p[n]=u?1:a+(v[0]-a)*g,p[n+1]=u?1:o+(v[1]-o)*g,p[n+2]=u?1:s+(v[2]-s)*g,p[n+3]=1}let g=new _(p,d,f,t,y);g.mapping=303,g.wrapS=r,g.minFilter=g.magFilter=x,g.needsUpdate=!0,e.environment?.dispose(),e.background=e.environment=g,e.userData.lighting={mode:s,zones:u?[]:l}}var ie=[[[-.46,1,-1.06],.74,.372,[11.62,11.22,11.91],4],[[.67,.88,-1],.38,.364,[11.19,10.79,11.86],4],[[-.21,1,-.03],.625,.245,[2.23,2.18,2.33],4],[[.05,.81,-1],.95,.054,[32.3,32.1,33.65],4],[[-.07,.57,-1],.68,.037,[24.6,23.6,24.89],4],[[-1,.24,.16],.51,.266,[.719,.647,.903],4],[[1,.48,-.18],.39,.221,[.88,.83,1.07],4],[[-.06,.41,.92],.74,.61,[.073,.048,.096],4],[[-.51,-.84,.15],.55,.45,[.357,.167,.566],4],[[-.13,-1,-.48],.69,.39,[.179,.103,.274],4],[[.63,-.92,-.15],.66,.38,[.164,.11,.237],4],[[-.03,-1,.282],.531,.181,[.118,.084,.216],4],[[.34,-.55,.86],.92,.43,[.063,.039,.117],4]];function ae(e,n,i,a,o,s=`studio`,l=ie){let u=s===`white`,d=u?64:e.userData.mapWidth??1536,f=d/2,p=new Float32Array(d*f*4),m=l.map(([e,t,r,o,s])=>{let l=new c(...e).normalize(),u=new c().crossVectors(l,new c(0,0,1)).normalize();Math.abs(e[0])>.93&&(u=new c().crossVectors(l,new c(0,1,0)).normalize());let d=new v(n,i,a);l.applyEuler(d),u.applyEuler(d);let f=new c().crossVectors(l,u);return{n:l,u:u.divideScalar(t),v:f.divideScalar(r),rgb:o,power:s}}),h=new c;for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=4*(t+d*e),r=((t+.5)/d-.5)*2*Math.PI,i=((e+.5)/f-.5)*Math.PI;h.set(Math.cos(r)*Math.cos(i),Math.sin(i),Math.sin(r)*Math.cos(i)),(1+h.y)**2*.25;let a=0,o=0,s=0;for(let{n:e,u:t,v:n,rgb:r,power:i}of m){let c=h.dot(e);if(c<=.06)continue;let l=h.dot(t)/c,u=h.dot(n)/c,d=Math.exp(-1.14*(l**i+u**i)-.14*(l*l+u*u));a+=r[0]*d,o+=r[1]*d,s+=r[2]*d}let c=Math.hypot(h.x,h.y),l=Math.max(0,Math.min(1,(.629-c)/.204)),g=h.z<0?l*l*(3-2*l):0,_=Math.exp(-127*(h.x+.011)**2-86*(h.y-.05)**2),v=Math.exp(-43*h.x*h.x-73*(h.y+.23)**2),y=[.00355+.011*_+.004*v,.00395+.017*_+.008*v,.00735+.018*_+.009*v];p[n]=u?1:a+(y[0]-a)*g,p[n+1]=u?1:o+(y[1]-o)*g,p[n+2]=u?1:s+(y[2]-s)*g,p[n+3]=1}let g=new _(p,d,f,t,y);g.mapping=303,g.wrapS=r,g.minFilter=g.magFilter=x,g.needsUpdate=!0,e.environment?.dispose(),e.background=e.environment=g,e.userData.lighting={mode:s,zones:u?[]:l}}var oe=[[[-.63,1,-.65],.76,.55,[8.22,8.47,10.14],4],[[-.14,1,.14],.94,.265,[9.86,9.42,11.42],4],[[-1,.28,.14],.525,.28,[6.39,6.21,6.78],4],[[.85,.53,-.79],.65,.47,[8.44,7.94,8.79],4],[[-.57,.71,.75],.39,.3,[2.03,2.13,2.59],4],[[.24,1,.34],.26,.136,[12.2,12.2,14.44],6],[[1,.23,.11],.135,.16,[18.04,17.15,16.62],4],[[-.92,.51,.68],.17,.073,[11.05,10.51,12.95],6],[[.92,.64,.62],.165,.077,[20.6,17.7,15.9],4],[[.6,-.81,-.3],.56,.48,[.1,.075,.041],4],[[-.28,-.7,.38],.56,.34,[.025,.016,.009],4]];function se(e,n,i,a,o,s=`studio`,l=oe){let u=s===`white`,d=u?64:e.userData.mapWidth??1536,f=d/2,p=new Float32Array(d*f*4),m=l.map(([e,t,r,o,s])=>{let l=new c(...e).normalize(),u=new c().crossVectors(l,new c(0,0,1)).normalize();Math.abs(e[0])>.93&&(u=new c().crossVectors(l,new c(0,1,0)).normalize());let d=new v(n,i,a);l.applyEuler(d),u.applyEuler(d);let f=new c().crossVectors(l,u);return{n:l,u:u.divideScalar(t),v:f.divideScalar(r),rgb:o,power:s}}),h=new c;for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=4*(t+d*e),r=((t+.5)/d-.5)*2*Math.PI,i=((e+.5)/f-.5)*Math.PI;h.set(Math.cos(r)*Math.cos(i),Math.sin(i),Math.sin(r)*Math.cos(i)),(1+h.y)**2*.25;let a=0,o=0,s=0;for(let{n:e,u:t,v:n,rgb:r,power:i}of m){let c=h.dot(e);if(c<=.06)continue;let l=h.dot(t)/c,u=h.dot(n)/c,d=Math.exp(-1.14*(l**i+u**i)-.14*(l*l+u*u));a+=r[0]*d,o+=r[1]*d,s+=r[2]*d}let c=Math.hypot(h.x,h.y),l=Math.max(0,Math.min(1,(.667-c)/.245)),g=h.z<0?l*l*(3-2*l):0,_=.363+.142*Math.exp(-61*(h.x+.06)**2-45*h.y*h.y),v=[_+.046,_+.064,_+.148];p[n]=u?1:a+(v[0]-a)*g,p[n+1]=u?1:o+(v[1]-o)*g,p[n+2]=u?1:s+(v[2]-s)*g,p[n+3]=1}let g=new _(p,d,f,t,y);g.mapping=303,g.wrapS=r,g.minFilter=g.magFilter=x,g.needsUpdate=!0,e.environment?.dispose(),e.background=e.environment=g,e.userData.lighting={mode:s,zones:u?[]:l}}var ce=[[[.84,.5,-.94],.48,.47,[5.9,6.46,9.14],2],[[-.77,1,.22],.695,.53,[8.43,8.16,8.08],2],[[-.25,1,-.77],.8,.44,[4.91,5.22,5.96],4],[[.94,.7,-.17],.7,.58,[1.76,1.95,2.37],2],[[-.97,.37,.84],.55,.39,[1.39,1.52,1.91],2],[[.68,1,.61],.55,.41,[3.06,3.36,3.96],2],[[-.78,-.46,-.62],.65,.47,[.55,.57,.81],2],[[.21,-.69,-.76],.86,.47,[.495,.526,.749],2],[[.13,.34,.96],.67,.6,[.92,.96,1.1],2]];function le(e,n,i,a,o,s=`studio`,l=ce){let u=s===`white`,d=u?64:e.userData.mapWidth??1536,f=d/2,p=new Float32Array(d*f*4),m=l.map(([e,t,r,o,s])=>{let l=new c(...e).normalize(),u=new c().crossVectors(l,new c(0,0,1)).normalize();Math.abs(e[0])>.93&&(u=new c().crossVectors(l,new c(0,1,0)).normalize());let d=new v(n,i,a);l.applyEuler(d),u.applyEuler(d);let f=new c().crossVectors(l,u);return{n:l,u:u.divideScalar(t),v:f.divideScalar(r),rgb:o,power:s}}),h=new c;for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=4*(t+d*e),r=((t+.5)/d-.5)*2*Math.PI,i=((e+.5)/f-.5)*Math.PI;h.set(Math.cos(r)*Math.cos(i),Math.sin(i),Math.sin(r)*Math.cos(i)),(1+h.y)**2*.25;let a=0,o=0,s=0;for(let{n:e,u:t,v:n,rgb:r,power:i}of m){let c=h.dot(e);if(c<=.06)continue;let l=h.dot(t)/c,u=h.dot(n)/c,d=Math.exp(-1.14*(l**i+u**i)-.14*(l*l+u*u));a+=r[0]*d,o+=r[1]*d,s+=r[2]*d}let c=Math.hypot(h.x+.524,h.y-.36,h.z-.77),l=Math.min(1,Math.max(0,(.424-c)/.185)),g=l*l*(3-2*l);a+=(.666-a)*g,o+=(.647-o)*g,s+=(.617-s)*g;let _=Math.hypot(h.x,h.y),v=Math.max(0,Math.min(1,(.686-_)/.246)),y=h.z<0?v*v*(3-2*v):0,b=Math.min(1,Math.max(0,.5+2.42*(h.x-h.y))),x=b*(.76+.24*b),S=[.693-.423*x,.693-.356*x,.728-.357*x];p[n]=u?1:a+(S[0]-a)*y,p[n+1]=u?1:o+(S[1]-o)*y,p[n+2]=u?1:s+(S[2]-s)*y,p[n+3]=1}let g=new _(p,d,f,t,y);g.mapping=303,g.wrapS=r,g.minFilter=g.magFilter=x,g.needsUpdate=!0,e.environment?.dispose(),e.background=e.environment=g,e.userData.lighting={mode:s,zones:u?[]:l}}var ue=[[[-1,.65,.36],.68,.465,[2.68,2.84,2.97],4],[[-.65,.69,-.97],1.46,.76,[3.58,3.69,3.83],4],[[-.28,.94,-.707],1.42,.087,[9.97,10.1,10.27],8],[[-.95,.09,-.52],.232,.55,[4.33,4.45,4.54],4],[[.9,.58,-.36],.84,.61,[2.25,2.33,2.46],4],[[.6,.73,.51],.68,.44,[1.01,1.07,1.16],4],[[-.82,.042,.96],.412,.293,[2.12,2.05,2.19],6],[[.61,.255,1],.43,.337,[1.246,1.228,1.286],4],[[-.13,.66,1],.39,.101,[1.16,1.21,1.27],6],[[-.17,-.205,1],.224,.155,[1.095,.94,.987],6]];function de(e,n,i,a,o,s=`studio`,l=ue){let u=s===`white`,d=u?64:e.userData.mapWidth??1536,f=d/2,p=new Float32Array(d*f*4),m=l.map(([e,t,r,o,s])=>{let l=new c(...e).normalize().applyEuler(new v(n,i,a)),u=new c().crossVectors(l,new c(0,1,0)).normalize(),d=new c().crossVectors(l,u);return{n:l,u:u.divideScalar(t),v:d.divideScalar(r),rgb:o,power:s}}),h=new c;for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=4*(t+d*e),r=((t+.5)/d-.5)*2*Math.PI,i=((e+.5)/f-.5)*Math.PI;h.set(Math.cos(r)*Math.cos(i),Math.sin(i),Math.sin(r)*Math.cos(i)),(1+h.y)**2*.25;let a=0,o=0,s=0;for(let{n:e,u:t,v:n,rgb:r,power:i}of m){let c=h.dot(e);if(c<=.06)continue;let l=h.dot(t)/c,u=h.dot(n)/c,d=Math.exp(-1.14*(l**i+u**i)-.14*(l*l+u*u));a+=r[0]*d,o+=r[1]*d,s+=r[2]*d}let c=Math.hypot(h.x,h.y),l=Math.max(0,Math.min(1,(.54-c)/.213)),g=h.z<0?l*l*(3-2*l):0,_=.467+.07*Math.exp(-68*(h.x*h.x+.67*h.y*h.y))-.117*h.y,v=[_-.016,_,_+.013];p[n]=u?1:a+(v[0]-a)*g,p[n+1]=u?1:o+(v[1]-o)*g,p[n+2]=u?1:s+(v[2]-s)*g,p[n+3]=1}let g=new _(p,d,f,t,y);g.mapping=303,g.wrapS=r,g.minFilter=g.magFilter=x,g.needsUpdate=!0,e.environment?.dispose(),e.background=e.environment=g,e.userData.lighting={mode:s,zones:u?[]:l}}var fe=[[[-.07,1.47,.47],.64,.341,[9.31,9.53,11.67]],[[.23,1.15,-1.02],1.19,.47,[11.34,11.49,13.74]],[[.95,.41,-.82],.46,.41,[3.09,3.27,3.94]],[[-.89,.41,-.81],.38,.26,[.98,1.13,1.25]],[[-.14,.73,.86],.43,.109,[4.62,4.77,6.95]],[[.03,.71,-.94],.23,.19,[5.67,6.41,6.86]],[[-.58,.15,-.94],.19,.34,[3.62,3.81,4.24]],[[.56,.11,-.99],.23,.34,[3.56,3.85,4.03]],[[.16,.12,1],.81,.66,[.092,.106,.095]],[[-.1,-1,.12],1.14,.68,[-.61,-.64,-.62]]];function pe(e,n,i,a,o,s=`studio`,l=fe){let u=s===`white`,d=u?64:e.userData.mapWidth??1536,f=d/2,p=new Float32Array(d*f*4),m=l.map(([e,t,r,o])=>{let s=new c(...e).normalize().applyEuler(new v(n,i,a)),l=new c().crossVectors(s,new c(0,1,0)).normalize(),u=new c().crossVectors(s,l);return{n:s,u:l.divideScalar(t),v:u.divideScalar(r),rgb:o}}),h=new c;for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=4*(t+d*e),r=((t+.5)/d-.5)*2*Math.PI,i=((e+.5)/f-.5)*Math.PI;h.set(Math.cos(r)*Math.cos(i),Math.sin(i),Math.sin(r)*Math.cos(i)),(1+h.y)**2*.25;let a=0,o=0,s=0;for(let{n:e,u:t,v:n,rgb:r}of m){let i=h.dot(e);if(i<=.06)continue;let c=h.dot(t)/i,l=h.dot(n)/i,u=Math.exp(-1.54*(c**4+l**4)-.28*(c*c+l*l));r[0]<0?(a*=1+u*r[0],o*=1+u*r[1],s*=1+u*r[2]):(a+=r[0]*u,o+=r[1]*u,s+=r[2]*u)}let c=h.x,l=h.y,g=Math.max(0,Math.min(1,(.525-Math.hypot(c,l))/.125)),_=h.z<0?g*g*(3-2*g):0,v=Math.exp(-96*(c-.002)**2-170*(l-.019)**2),y=1+.022*Math.sin(237*c+201*l)*Math.cos(134*c-81*l)+.026*Math.cos(84*l+53*c),b=Math.max(0,Math.min(1,.48+7.2*l)),x=Math.exp(-61*(c+.006)**2-449*(l+.059)**2),S=Math.exp(-1510*c*c-1230*(l+.004)**2),C=Math.exp(-946*(c-.008)**2-874*(l+.05)**2),w=[.0073+.0109*b+.0038*v,.0168+.012*b+.007*v,.0229+.0107*b+.008*v].map((e,t)=>e*y*(1-[.885,.953,.944][t]*x)*(1-.84*C)+[.004,.012,.015][t]*S);p[n]=u?1:a+(w[0]-a)*_,p[n+1]=u?1:o+(w[1]-o)*_,p[n+2]=u?1:s+(w[2]-s)*_,p[n+3]=1}let g=new _(p,d,f,t,y);g.mapping=303,g.wrapS=r,g.minFilter=g.magFilter=x,g.needsUpdate=!0,e.environment?.dispose(),e.background=e.environment=g,e.userData.lighting={mode:s,zones:u?[]:l}}var me=[[[0,1,-.69],.98,.41,[2.72,2.85,3.22],4],[[1,.23,-.45],.4,.43,[3.95,3.7,4.23],4],[[-1,.23,-.61],.35,.46,[.98,.79,1.13],4],[[.66,1,-.37],.45,.28,[4.65,4.38,5.12],4],[[-.65,1,-.35],.43,.24,[4.31,3.53,4.01],4],[[0,1,.125],.92,.166,[20.38,14.39,17.58],6],[[.41,1,.327],.48,.136,[21.8,30.85,26.34],4],[[-.64,1,.17],.45,.084,[6.2,4.95,4.73],4],[[1,.02,-.15],.12,.36,[3.05,2.35,2.84],4],[[1,-.24,-.34],.25,.25,[4.26,2.87,3.62],4],[[0,-.87,-.66],.65,.21,[.172,.076,.132],4],[[.035,-.08,1],.39,.35,[.0049,25e-5,.00113],4]];function he(e,n,i,a,o,s=`studio`,l=me){let u=s===`white`,d=u?64:e.userData.mapWidth??1536,f=d/2,p=new Float32Array(d*f*4),m=l.map(([e,t,r,o,s])=>{let l=new c(...e).normalize(),u=new c().crossVectors(l,new c(0,0,1)).normalize();Math.abs(e[0])>.93&&(u=new c().crossVectors(l,new c(0,1,0)).normalize());let d=new v(n,i,a+.395);l.applyEuler(d),u.applyEuler(d);let f=new c().crossVectors(l,u);return{n:l,u:u.divideScalar(t),v:f.divideScalar(r),rgb:o,power:s}}),h=new c;for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=4*(t+d*e),r=((t+.5)/d-.5)*2*Math.PI,i=((e+.5)/f-.5)*Math.PI;h.set(Math.cos(r)*Math.cos(i),Math.sin(i),Math.sin(r)*Math.cos(i)),(1+h.y)**2*.25;let a=0,o=0,s=0;for(let{n:e,u:t,v:n,rgb:r,power:i}of m){let c=h.dot(e);if(c<=.06)continue;let l=h.dot(t)/c,u=h.dot(n)/c,d=Math.exp(-1.14*(l**i+u**i)-.14*(l*l+u*u));a+=r[0]*d,o+=r[1]*d,s+=r[2]*d}let c=Math.hypot(h.x,h.y),l=Math.max(0,Math.min(1,(.667-c)/.245)),g=h.z<0?l*l*(3-2*l):0,_=.211+.483*Math.exp(-74*h.x*h.x-48*(h.y-.047)**2),v=[_+.02,_+.032,_+.091];p[n]=u?1:a+(v[0]-a)*g,p[n+1]=u?1:o+(v[1]-o)*g,p[n+2]=u?1:s+(v[2]-s)*g,p[n+3]=1}let g=new _(p,d,f,t,y);g.mapping=303,g.wrapS=r,g.minFilter=g.magFilter=x,g.needsUpdate=!0,e.environment?.dispose(),e.background=e.environment=g,e.userData.lighting={mode:s,zones:u?[]:l}}var ge=[[[-.73,1,-.22],.54,.38,[.25,.26,.28],4],[[-.255,1,.437],.39,.165,[25.17,24.58,21.17],4],[[-1,.087,-.203],.296,.166,[38.85,37.4,41.8],4],[[1,.092,-.234],.28,.203,[35.1,33.25,35.75],4],[[.98,.18,.6],.3,.23,[.688,.637,.586],4],[[-1,.075,.36],.17,.078,[4.23,3.92,3.46],4],[[-1,.079,-1.46],.53,.19,[9.9,10.1,11.7],4],[[1,.172,-1.3],.46,.239,[14.25,14.9,17.28],4]];function _e(e,n,i,a,o,s=`studio`,l=ge){s.startsWith(`panel`)&&(l=l.slice(+s.slice(5),+s.slice(5)+1));let u=s===`white`,d=u?64:e.userData.mapWidth??1536,f=d/2,p=new Float32Array(d*f*4),m=l.map(([e,t,r,o,s])=>{let l=new c(...e).normalize().applyEuler(new v(n,i,a));if(!(Math.min(...o)>0&&Math.max(...o)/Math.min(...o)<=1.25&&l.y>0))throw Error(`Studio requires upper-hemisphere softboxes with max/min <= 1.25`);let u=new c().crossVectors(l,new c(0,1,0)).normalize(),d=new c().crossVectors(l,u);return{n:l,u:u.divideScalar(t),v:d.divideScalar(r),rgb:o,power:s}}),h=new c;for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=4*(t+d*e),r=((t+.5)/d-.5)*2*Math.PI,i=((e+.5)/f-.5)*Math.PI;h.set(Math.cos(r)*Math.cos(i),Math.sin(i),Math.sin(r)*Math.cos(i)),(1+h.y)**2*.25;let a=0,o=0,s=0,c=Math.max(0,Math.min(1,h.y/.055)),l=c*c*(3-2*c);for(let{n:e,u:t,v:n,rgb:r,power:i}of m){let c=h.dot(e);if(c<=.06)continue;let u=h.dot(t)/c,d=h.dot(n)/c,f=l*Math.exp(-1.14*(u**i+d**i)-.14*(u*u+d*d));a+=r[0]*f,o+=r[1]*f,s+=r[2]*f}let g=Math.hypot(h.x,h.y),_=Math.max(0,Math.min(1,(.667-g)/.245)),v=h.z<0?_*_*(3-2*_):0,y=.00164+.033*Math.exp(-204*(h.x*h.x+.81*(h.y-.006)**2)),b=[y+.00235,y+.00257,y+.008];p[n]=u?1:a+(b[0]-a)*v,p[n+1]=u?1:o+(b[1]-o)*v,p[n+2]=u?1:s+(b[2]-s)*v,p[n+3]=1}let g=new _(p,d,f,t,y);g.mapping=303,g.wrapS=r,g.minFilter=g.magFilter=x,g.needsUpdate=!0,e.environment?.dispose(),e.background=e.environment=g,e.userData.lighting={mode:s,zones:u?[]:l}}var ve=[[[.43,1,-.77],.86,.53,[14.02,13.28,14.17],4],[[1,.46,-.83],.48,.77,[5.16,4.97,6.15],4],[[.84,.99,.18],.39,.62,[7.32,7.02,7.72],4],[[-.68,1.17,-.62],.67,.41,[4.19,3.75,3.93],4],[[-.64,.92,.66],.47,.28,[.562,.513,.556],4],[[.45,.71,.99],.33,.27,[1.57,1.43,1.76],4],[[.87,-.21,-.87],.31,.32,[.294,.335,.457],4],[[.18,.34,.96],.29,.19,[.4,.28,.38],4],[[.14,-.37,.97],.54,.25,[.012,.011,.021],4],[[-1,.14,-.67],.47,.34,[.176,.198,.218],4],[[-.063,.05,1],.236,.201,[.879,.26,.335],4],[[-.95,.63,-.21],.16,.33,[1.51,1.49,1.64],6],[[.59,.87,.69],.09,.57,[1.36,1.38,1.59],6],[[.72,1,-.06],.11,.52,[4.12,3.65,4.54],6]];function ye(e,n,i,a,o,s=`studio`,l=ve){let u=s===`white`,d=u?64:e.userData.mapWidth??1536,f=d/2,p=new Float32Array(d*f*4),m=l.map(([e,t,r,o,s])=>{let l=new c(...e).normalize().applyEuler(new v(n,i,a)),u=new c().crossVectors(l,new c(0,1,0)).normalize(),d=new c().crossVectors(l,u);return{n:l,u:u.divideScalar(t),v:d.divideScalar(r),rgb:o,power:s}}),h=new c;for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=4*(t+d*e),r=((t+.5)/d-.5)*2*Math.PI,i=((e+.5)/f-.5)*Math.PI;h.set(Math.cos(r)*Math.cos(i),Math.sin(i),Math.sin(r)*Math.cos(i)),(1+h.y)**2*.25;let a=0,o=0,s=0;for(let{n:e,u:t,v:n,rgb:r,power:i}of m){let c=h.dot(e);if(c<=.06)continue;let l=h.dot(t)/c,u=h.dot(n)/c,d=Math.exp(-1.14*(l**i+u**i)-.14*(l*l+u*u));a+=r[0]*d,o+=r[1]*d,s+=r[2]*d}let c=(e,t,n,r,i)=>Math.exp(-(((1-(h.x*e+h.y*t+h.z*n)/Math.hypot(e,t,n))/r)**i)),l=(1-.91*c(-.89,-.42,.39,.185,3))*(1-.86*c(.77,-.47,.66,.145,3))*(1-.925*c(1,.16,-.12,.126,3));a*=l,o*=l,s*=l;let g=Math.hypot(h.x,h.y),_=Math.max(0,Math.min(1,(.667-g)/.245)),v=h.z<0?_*_*(3-2*_):0,y=.5+.5*Math.tanh(10.9*(h.x+.058)),b=Math.tanh(10.5*h.y),x=.147+.543*y+.19*b*y-.077*b*b,S=[x+.005,.045+x,.078+x];p[n]=u?1:a+(S[0]-a)*v,p[n+1]=u?1:o+(S[1]-o)*v,p[n+2]=u?1:s+(S[2]-s)*v,p[n+3]=1}let g=new _(p,d,f,t,y);g.mapping=303,g.wrapS=r,g.minFilter=g.magFilter=x,g.needsUpdate=!0,e.environment?.dispose(),e.background=e.environment=g,e.userData.lighting={mode:s,zones:u?[]:l}}var be=[[[-1.07,.09,-.84],.67,.92,[5.48,5.27,5.43],4],[[-.74,-.87,-.61],.75,.43,[2.68,2.73,2.81],4],[[.91,-.36,-.83],.46,.73,[3.46,3.35,3.73],4],[[.12,-1.21,-.43],.93,.38,[1.414,1.53,1.75],4],[[-.91,-.49,.36],.41,.53,[.826,.867,.98],4],[[.99,.13,.32],.42,.58,[.63,.61,.73],4],[[.18,.91,-.77],.86,.49,[1.29,1.24,1.51],4],[[-.11,-.56,.95],.43,.28,[2.28,2.41,2.51],4],[[.05,.14,1.16],.58,.51,[.382,.401,.436],4],[[.59,.07,.95],.32,.45,[.711,.746,.791],4],[[-.78,.52,.29],.13,.68,[1.14,1.05,1.13],6],[[.89,-.61,.22],.119,.38,[1.49,1.52,1.77],6],[[-.88,-.92,-.15],.32,.103,[3.81,3.78,3.9],6]];function xe(e,n,i,a,o,s=`studio`,l=be){let u=s===`white`,d=u?64:e.userData.mapWidth??1536,f=d/2,p=new Float32Array(d*f*4),m=l.map(([e,t,r,o,s])=>{let l=new c(...e).normalize().applyEuler(new v(n,i,a)),u=new c().crossVectors(l,new c(0,1,0)).normalize(),d=new c().crossVectors(l,u);return{n:l,u:u.divideScalar(t),v:d.divideScalar(r),rgb:o,power:s}}),h=new c;for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=4*(t+d*e),r=((t+.5)/d-.5)*2*Math.PI,i=((e+.5)/f-.5)*Math.PI;h.set(Math.cos(r)*Math.cos(i),Math.sin(i),Math.sin(r)*Math.cos(i)),(1+h.y)**2*.25;let a=0,o=0,s=0;for(let{n:e,u:t,v:n,rgb:r,power:i}of m){let c=h.dot(e);if(c<=.06)continue;let l=h.dot(t)/c,u=h.dot(n)/c,d=Math.exp(-1.14*(l**i+u**i)-.14*(l*l+u*u));a+=r[0]*d,o+=r[1]*d,s+=r[2]*d}let c=Math.hypot(h.x,h.y),l=Math.max(0,Math.min(1,(.667-c)/.245)),g=h.z<0?l*l*(3-2*l):0,_=Math.tanh(11.2*h.y),v=.327-.157*_+.146*(.91-_)*Math.exp(-126*h.x*h.x),y=[.912*v,.989*v,1.046*v+.0035];p[n]=u?1:a+(y[0]-a)*g,p[n+1]=u?1:o+(y[1]-o)*g,p[n+2]=u?1:s+(y[2]-s)*g,p[n+3]=1}let g=new _(p,d,f,t,y);g.mapping=303,g.wrapS=r,g.minFilter=g.magFilter=x,g.needsUpdate=!0,e.environment?.dispose(),e.background=e.environment=g,e.userData.lighting={mode:s,zones:u?[]:l}}var Se=[[[-.25,1.21,-.25],.795,.523,[3.96,4.22,4.33],4],[[.21,.98,-1.03],1.15,.47,[7.56,7.62,7.98],4],[[-.869,.53,-.941],.434,.526,[8.17,7.13,6.57],4],[[-.92,.09,-.54],.411,.298,[1.08,.76,.6],4],[[.91,.66,-.27],.61,.39,[3.11,3.15,3.56],4],[[-.49,.86,.63],.47,.128,[1.85,1.92,2.13],4],[[.335,.26,.97],.71,.586,[.217,.037,.053],4],[[-.74,-.48,.74],.69,.62,[.115,.023,.033],4],[[.49,.92,.85],.277,.164,[1.06,1.17,1.23],6],[[-.89,1.02,.37],.385,.186,[8.97,9.78,10.81],6],[[-.672,.337,.615],.273,.139,[.76,.77,.88],4],[[.01,.94,.467],.344,.081,[3.34,3.49,3.66],6],[[-.218,.73,.74],.083,.065,[7.1,7.73,8.09],4],[[-.042,.911,.387],1.45,.018,[33.1,35.5,39.9],8],[[-.95,.37,.245],.154,.035,[34.1,37.2,42.6],6]];function Ce(e,n,i,a,o,s=`studio`,l=Se){let u=s===`white`,d=u?64:e.userData.mapWidth??1536,f=d/2,p=new Float32Array(d*f*4),m=l.map(([e,t,r,o,s])=>{let l=new c(...e).normalize().applyEuler(new v(n,i,a)),u=new c().crossVectors(l,new c(0,1,0)).normalize(),d=new c().crossVectors(l,u);return{n:l,u:u.divideScalar(t),v:d.divideScalar(r),rgb:o,power:s}}),h=new c;for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=4*(t+d*e),r=((t+.5)/d-.5)*2*Math.PI,i=((e+.5)/f-.5)*Math.PI;h.set(Math.cos(r)*Math.cos(i),Math.sin(i),Math.sin(r)*Math.cos(i)),(1+h.y)**2*.25;let a=0,o=0,s=0;for(let{n:e,u:t,v:n,rgb:r,power:i}of m){let c=h.dot(e);if(c<=.06)continue;let l=h.dot(t)/c,u=h.dot(n)/c,d=Math.exp(-1.14*(l**i+u**i)-.14*(l*l+u*u));a+=r[0]*d,o+=r[1]*d,s+=r[2]*d}let c=Math.hypot(h.x,h.y),l=Math.max(0,Math.min(1,(.667-c)/.245)),g=h.z<0?l*l*(3-2*l):0,_=Math.exp(-96*(h.x*h.x+.54*h.y*h.y)),v=[.00229+.00615*_,.00253+.00806*_,.00592+.0125*_];p[n]=u?1:a+(v[0]-a)*g,p[n+1]=u?1:o+(v[1]-o)*g,p[n+2]=u?1:s+(v[2]-s)*g,p[n+3]=1}let g=new _(p,d,f,t,y);g.mapping=303,g.wrapS=r,g.minFilter=g.magFilter=x,g.needsUpdate=!0,e.environment?.dispose(),e.background=e.environment=g,e.userData.lighting={mode:s,zones:u?[]:l}}var we={shoulder:{ev:0,floor:[.00165,.0022,.00455],centre:[.01245,.0189,.02745]},AgX:{ev:.6,floor:[.004367632,.004752223,.007330514],centre:[.012969697,.01659118,.021891832]},"AgX-Punchy":{ev:.76,floor:[.00648668,.006902489,.009628051],centre:[.018400323,.022129404,.02743829]},"AgX-Three":{ev:.5,floor:[.003514141,.003843154,.006063536],centre:[.010938424,.014107247,.018779018]}},Te=[[[-.63,1.16,.34],1.04,.77,[4.05,4.21,4.57]],[[.19,.84,-1],1.14,.51,[7.4,7.16,6.94]],[[-.93,.07,-.46],.51,.85,[2.33,2.62,3.03]],[[.89,.27,-.57],.46,.73,[.48,.41,.56]],[[-.45,-.59,-.92],.73,.35,[.18,.068,.067]],[[-1,.18,.33],.51,.49,[6.73,7.54,8.17]],[[-.51,.39,.94],.47,.24,[3.41,3.25,3.24]],[[.23,.16,1],.22,.35,[.34,.29,.35]],[[.62,-.51,.73],.75,.75,[-.97,-.97,-.97]],[[.11,-.95,-.19],.99,.53,[-.87,-.87,-.87]]];function Ee(e,n,i,a,o,s=`studio`,l=Te){let u=we[s===`studio`||s===`white`?`shoulder`:s],d=s===`white`,f=d?64:e.userData.mapWidth??1536,p=f/2,m=new Float32Array(f*p*4),h=l.map(([e,t,r,o])=>{let s=new c(...e).normalize().applyEuler(new v(n,i,a)),l=new c().crossVectors(s,new c(0,1,0)).normalize(),u=new c().crossVectors(s,l);return{n:s,u:l.divideScalar(t),v:u.divideScalar(r),rgb:o}}),g=new c;for(let e=0;e<p;e++)for(let t=0;t<f;t++){let n=4*(t+f*e),r=((t+.5)/f-.5)*2*Math.PI,i=((e+.5)/p-.5)*Math.PI;g.set(Math.cos(r)*Math.cos(i),Math.sin(i),Math.sin(r)*Math.cos(i)),(1+g.y)**2*.25;let a=0,o=0,s=0;for(let{n:e,u:t,v:n,rgb:r}of h){let i=g.dot(e);if(i<=.06)continue;let c=g.dot(t)/i,l=g.dot(n)/i,u=Math.exp(-1.54*(c**4+l**4)-.28*(c*c+l*l));r[0]<0?(a*=1+u*r[0],o*=1+u*r[1],s*=1+u*r[2]):(a+=r[0]*u,o+=r[1]*u,s+=r[2]*u)}let c=g.x,l=g.y,_=Math.max(0,Math.min(1,(.525-Math.hypot(c,l))/.125)),v=g.z<0?_*_*(3-2*_):0,y=Math.exp(-93*(c+.018)**2-98*(l+.013)**2),b=u.floor.map((e,t)=>e+(u.centre[t]-e)*y);m[n]=d?1:a+(b[0]-a)*v,m[n+1]=d?1:o+(b[1]-o)*v,m[n+2]=d?1:s+(b[2]-s)*v,m[n+3]=1}let b=new _(m,f,p,t,y);b.mapping=303,b.wrapS=r,b.minFilter=b.magFilter=x,b.needsUpdate=!0,e.environment?.dispose(),e.background=e.environment=b,e.userData.lighting={mode:s,zones:d?[]:l,cloth:d?null:u}}var De=[{shot:`F01`,specimen:`b03`,camera:{pose:.5070422535211268,eye:[-592095e-9,517107e-9,.604237428],target:[3534e-9,492491e-9,0],up:[0,1,0],fov:8.285027397632469,rollRad:-8047e-7},angles:{tilt:2,yaw:8,roll:0},banks:{rimScale:1.04,returnScale:1.32,gel:.033,lampScale:.93,bankScale:1.13},options:{keyEV:1.56,fill:.024,rimA:10,rimB:7,grey:0,lampScale:1.38,bankScale:1.13,rimScale:1.6,returnScale:1.2,balance:.19,pin:144,reach:.565,gel:.033,bgTint:[.62,.98,1.02]},tissue:`const int aov=0;
const bool gelControl=false,equalRateControl=false,flatControl=false,furnace41=false;
struct Tissue {
vec3 chart,albedo,sigmaA,axis,napColor,mfp;
vec4 geo;
float wet41,eta,alpha,g,g2,phaseMix,cortex,nap,velvetAlpha,axial;
int id,bank;
};
float restNoise(vec3 p) {
vec3 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
const uvec3 K = uvec3(1597334673u, 3812015801u, 2798796415u);
uvec3 lo = uvec3(ivec3(i) + ivec3(65536)) * K, hi = lo + K;
uvec4 h = uvec4(lo.x, hi.x, lo.x, hi.x) ^ uvec4(lo.yy, hi.yy);
uvec4 a = h ^ uvec4(lo.z), b = h ^ uvec4(hi.z);
a ^= a >> 15; a *= 2246822519u; a ^= a >> 13; a *= 3266489917u; a ^= a >> 16;
b ^= b >> 15; b *= 2246822519u; b ^= b >> 13; b *= 3266489917u; b ^= b >> 16;
vec4 near = vec4(a) * (1. / 4294967296.), far = vec4(b) * (1. / 4294967296.);
vec4 x = mix(vec4(near.xz, far.xz), vec4(near.yw, far.yw), u.x);
vec2 y = mix(x.xz, x.yw, u.y);
return mix(y.x, y.y, u.z);
}
float dielectricF(float c,float eta) {
float t2=1.-eta*eta*max(0.,1.-c*c);
if(t2<=0.)return 1.;
float t=sqrt(t2);
float rs=(eta*c-t)/(eta*c+t),rp=(eta*t-c)/(eta*t+c);
return .5*(rs*rs+rp*rp);
}
float maskGel(float c,float alpha) {
return 2.*c/(c+sqrt(alpha*alpha+(1.-alpha*alpha)*c*c));
}
vec3 unOct(vec2 e){
vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));
n.xy+=mix(vec2(1.),vec2(-1.),step(vec2(0.),n.xy))*max(0.,-n.z);
return normalize(n);
}
bool flatStudy(){return equalRateControl && gelControl;}
float microHeight(Tissue m,vec3 c){
float result41;
bool fiber=m.id==2;
if(aov==8 && equalRateControl && fiber){result41= -2.;}else{
if(aov==8 && equalRateControl && m.id==3){result41= -3.;}else{
float f=fiber?3.54:2.24;
vec3 q=c*f, a=m.axis*.95;
float n=restNoise(q);
float striae=.5*n+.25*(restNoise(q+a)+restNoise(q-a))-.5;
float pores=smoothstep(.53,.83,restNoise(c*1.66+.33*n));
result41= fiber?.076*striae-.020*pores:.063*striae-.018*pores;
}}
return result41;
}
const float reliefScale=0.19;
float reliefCap(Tissue m){return .205;}
const float wetAlpha41=.05;
vec3 calibrated41(vec3 p){
float lo=min(p.r,min(p.g,p.b)),hi=max(p.r,max(p.g,p.b));
float scale=min(1.,.93498/max(hi-lo,1.e-6));
return p*scale+clamp(0.,.01501-scale*lo,.94999-scale*hi);
}
Tissue evalTissue(vec3 chart,vec4 dye,vec4 geo,vec4 flow,vec2 profile,int matId){
Tissue m=Tissue(chart,vec3(.5),vec3(0.),unOct(flow.xy),vec3(.5),vec3(.001),geo,
0.,1.375,.2,0.,0.,1.,0.,0.,.5,clamp(4.*fract(profile.x),0.,1.),matId,0);
bool velvet=m.id==2;
float grain=restNoise(m.chart*7.82)-.5;
float bulk=smoothstep(1.23,8.1,geo.z);
float tube=smoothstep(1.46,3.65,geo.z);
float septum=clamp(dye.a,0.,1.);
float down=clamp(profile.y,0.,1.);
m.bank=velvet?1:0;
m.eta=velvet?1.305:1.375;
m.nap=down*(.172+.149*geo.w);
m.napColor=vec3(.521,.62,.761);
m.velvetAlpha=.528+.052*grain;
float maturity=smoothstep(8.,21.,-m.chart.y+3.*grain);
m.napColor*=1.-.094*maturity;
float laid=.196*maturity*m.nap;
m.nap-=laid;
m.cortex=mix(.309+.094*bulk+.096*septum,mix(.606,.662,maturity),down)+laid;
m.alpha=mix(.164+.029*bulk+.021*grain,.486-.006*maturity+.024*grain,down);
m.g=mix(.685,.46,down);
m.g2=mix(-.094,-.025,down);
m.phaseMix=mix(.787,.84,down);
float blueMfp=mix(.00082,.00129,bulk);
m.mfp=mix(blueMfp*vec3(2.92,1.68,1.),vec3(.00071,.00064,.00060),down);
float bloom=restNoise(1.33*m.chart+.5*m.axis)-.5;
float cellMass=restNoise(.264*m.chart+.059*m.axis*dot(m.chart,m.axis));
float fold=smoothstep(.012,.25,geo.y);
float dorsal=smoothstep(-.05,.64,m.axis.y);
float distal=smoothstep(.098,.418,m.axial);
float lamina=.059+.062*fold+(.089+.654*dorsal)*distal;
float concentration=(.410+.369*tube+.266*bulk)*mix(1.,lamina,septum);
concentration*=.71+.58*cellMass+.088*bloom+mix(.24,.31,septum)*geo.y;
float density=.832+.338*restNoise(.161*m.chart+.09*m.axis);
float gold=septum*smoothstep(.179,.411,lamina);
float attenuation=mix(621.,946.,tube)-septum*178.+674.*gold;
m.sigmaA=vec3(10.,17.,22.)+vec3(39.+12.*gold,395.+24.*septum,attenuation*.874)*concentration*density;
m.albedo=vec3(.962+.027*septum,.951,.978)*exp(-vec3(.193+.041*gold,3.39+.073*septum,mix(3.04,4.52,tube)-1.11*septum+3.80*gold)*concentration);
float juvenile=smoothstep(.76,.985,m.axial)*(1.-down);
float young=(1.-smoothstep(1.45,4.85,geo.z))*(1.-down);
float amber=max(young,.94*juvenile);
float terminal=smoothstep(.545,.78,m.axial)*(1.-down);
m.sigmaA*=vec3(1.-.13*terminal,1.-.225*terminal,1.-.264*terminal);
m.albedo=exp(log(m.albedo)*mix(vec3(1.),vec3(.90,.55,.44),terminal));
float apricot=(1.-down)*septum*(1.-dorsal)*distal;
m.sigmaA*=vec3(1.-.24*amber,1.-.131*amber,1.+.125*amber);
m.sigmaA.b+=54.*amber+64.*apricot;
float frond=(1.-down)*(1.-septum)*smoothstep(.12,.56,m.axis.y)
*smoothstep(.09,.47,m.axial)*(1.-terminal);
m.sigmaA*=vec3(1.-.22*frond,1.-.346*frond,1.-.38*frond);
m.albedo=exp(log(m.albedo)*mix(vec3(1.),vec3(.658,.406,.352),frond));
m.albedo=exp(log(m.albedo)*vec3(1.-.184*amber,1.-.047*amber,1.+.127*amber));
m.albedo.b*=exp(-.166*apricot);
float pith=septum*(1.-smoothstep(.008,.236,m.axial))*smoothstep(3.1,6.2,geo.z);
m.sigmaA+=pith*vec3(33.,120.,1074.);
m.albedo*=exp(-pith*vec3(.185,.953,4.92));
float baseFlesh=septum*(1.-smoothstep(.186,.394,m.axial))*(1.-.14*dorsal);
m.sigmaA*=vec3(1.-.37*baseFlesh,1.-.42*baseFlesh,1.-.35*baseFlesh);
m.albedo=exp(log(m.albedo)*mix(vec3(1.),vec3(.391,.463,.456),baseFlesh));
float flank=(1.-down)*(1.-septum)*(1.-smoothstep(.06,.74,m.axis.y))*
smoothstep(.36,.645,m.axial);
m.albedo*=exp(-flank*vec3(.132,.527,1.094));
m.sigmaA+=flank*vec3(40.,124.,225.);
float neckPigment=smoothstep(.796,.878,m.axial)*(1.-smoothstep(.876,.96,m.axial))*(1.-down);
m.albedo*=exp(-neckPigment*vec3(.27,.606,.73));
m.sigmaA+=neckPigment*vec3(78.,185.,245.);
float flush=terminal*smoothstep(.27,.84,m.axis.y)*(1.-.837*juvenile);
m.albedo=exp(log(m.albedo)*mix(vec3(1.),vec3(.88,.462,.357),flush));
m.sigmaA*=vec3(1.-.053*flush,1.-.461*flush,1.-.563*flush);
float patina=(1.-down)*(1.-septum)*smoothstep(-9.,14.,-m.chart.y)*
smoothstep(.36,.721,m.axial)*(1.-.84*juvenile);
m.albedo*=exp(-patina*vec3(.287,.716,.682));
m.sigmaA+=patina*vec3(103.,201.,221.);
float blush=maturity*(1.-down)*(1.-septum)*(1.-juvenile);
m.albedo.b=exp(log(m.albedo.b)*(1.-.205*blush));
m.sigmaA.b*=1.-.172*blush;
float capPigment=juvenile*(.21+.79*smoothstep(-.27,.63,m.axis.y));
m.albedo*=exp(-vec3(.26,.268,.354)*capPigment);
m.sigmaA+=vec3(72.,98.,166.)*capPigment;
vec3 cellCoord=m.chart*.845;
float packing=.5*restNoise(cellCoord)+.25*(restNoise(cellCoord+m.axis*.55)+restNoise(cellCoord-m.axis*.55));
float rind=(1.-down)*(1.-.78*septum);
float pigmentVariation=exp(.31*rind*(packing-.546));
m.albedo=exp(log(m.albedo)*pigmentVariation);
m.sigmaA*=pigmentVariation;
float sunRind=smoothstep(22.,40.,m.chart.y+2.*bloom)*terminal;
m.sigmaA+=sunRind*vec3(99.,135.,201.);
m.albedo*=exp(-sunRind*vec3(.278,.43,.58));
float spring=smoothstep(19.,28.,m.chart.z)*(1.-bulk);
float fruit=terminal*smoothstep(.902,.994,m.axial)*
(1.-smoothstep(15.,39.,m.chart.y+2.*bloom))*
mix(.782-.482*maturity,1.101,spring);
m.albedo=exp(log(m.albedo)*mix(vec3(1.),vec3(.36,.457,.566),fruit));
m.sigmaA*=vec3(1.-.61*fruit,1.-.49*fruit,1.-.36*fruit);
m.cortex-=.153*fruit;
vec3 plum=mix(vec3(.039,.00365,.035),vec3(.059,.000154,.022),maturity);
plum*=(1.+.44*bloom+.09*grain)*exp(-bulk*mix(vec3(1.66,-.88,1.21),vec3(.37,2.41,.38),maturity));
m.albedo=exp(mix(log(m.albedo),log(plum),down));
m.sigmaA=exp(mix(log(m.sigmaA),log(vec3(13460.,24010.,11050.)*(1.+.16*bloom)),down));
float base=smoothstep(.37,.61,dye.b);
float patches=smoothstep(.12,.83,restNoise(.473*m.chart)+.47*bloom);
vec3 stone=mix(vec3(.060,.022,.064),vec3(.126,.057,.095),patches);
float fleck=smoothstep(.68,.87,restNoise(2.07*m.chart)+.31*bloom);
stone=mix(stone,mix(vec3(.156,.101,.190),vec3(.152,.226,.139),patches),fleck);
if(aov==8 && equalRateControl && base>.5)m.id=3;
m.cortex=mix(m.cortex,.735,base);
m.alpha=mix(m.alpha,.583+.025*grain,base);
m.albedo=mix(m.albedo,stone,base);
m.sigmaA=mix(m.sigmaA,vec3(2820.,4660.,3310.),base);
if(gelControl && !flatStudy()){
float soot=down,coral=1.-soot;
float cap=smoothstep(.821,.98,m.axial);
float whorl=septum*(1.-smoothstep(.25,.57,m.axial))*coral;
float milk=max(whorl,.76*cap)*coral;
float neck=smoothstep(.69,.852,m.axial)*(1.-smoothstep(.898,.973,m.axial));
vec3 p=mix(vec3(.801,.025,.012),vec3(.997,.56,.453),.71*cap);
p=mix(p,vec3(.999,.808,.643),.84*whorl);
p*=mix(vec3(1.),vec3(.978,.943,.893),neck*coral);
p=mix(p,mix(vec3(.010,.006,.015),vec3(.019,.024,.035),.64*cap),soot);
m.eta=1.375;m.bank=0;m.alpha=mix(.198+.011*whorl,.303,soot)+.011*grain;
m.nap=0.;m.cortex=.276+.36*cap+.034*whorl+.109*soot;
m.g=mix(.465,.395,soot);
m.mfp=vec3(mix(.0012+.00062*whorl-.00050*cap,.00029,soot));
m.g2=m.g;m.phaseMix=1.;
float exponent=mix(.731-.25*milk,.86,soot);
m.albedo=pow(p,vec3(exponent));
float dyeCoeff=mix(111.-63.*milk,135.,soot);
float layerCoeff=exponent*mix(.443,1.17,soot)/m.mfp.r;
m.sigmaA=vec3(13.)+vec3(0.,39.,58.)*coral*(1.-milk)-log(p)*(dyeCoeff+layerCoeff);
}
if(equalRateControl && !flatStudy())m.mfp=vec3(m.mfp.g);
float tip41=smoothstep(.60,.97,m.axial);
float velvet41=0.;
m.wet41=0.;
float coral41=(1.-down)*(1.-base);
m.sigmaA*=mix(vec3(1.),vec3(.88,.91,.897),coral41);
m.albedo=mix(m.albedo,vec3(m.albedo.r,pow(max(m.albedo.g,.001),.92),
pow(max(m.albedo.b,.001),.91)),coral41);
m.mfp*=mix(vec3(1.),vec3(1.19,1.07,1.06),coral41);
m.sigmaA+=coral41*mix(vec3(22.,111.,18.),vec3(18.,82.,53.),terminal);
m.albedo*=exp(-coral41*vec3(.006,.125,.035));
m.cortex*=1.-.17*coral41;
m.alpha=mix(m.alpha,.141,.77*coral41);m.wet41=.24*coral41;
m.albedo=mix(m.albedo,vec3(.021,.036,.057),down*.982);
m.napColor=mix(m.napColor,vec3(.345,.469,.636),down);
m.sigmaA=mix(m.sigmaA,vec3(16200.,11700.,8100.),down*.998);
float heart41=coral41*(1.-smoothstep(2.6,12.,length(m.chart.xy)))*smoothstep(2.,15.,m.chart.z);
float bud41=terminal*coral41;
m.sigmaA+=bud41*vec3(28.,214.,390.);
m.albedo=mix(m.albedo,vec3(.934,.222,.084),.65*bud41);
m.cortex=mix(m.cortex,.32,bud41);
m.alpha=mix(m.alpha,.126,bud41);
m.wet41=.26*coral41+.16*bud41;
m.sigmaA=mix(m.sigmaA,vec3(17.,46.,81.),heart41);
m.albedo=mix(m.albedo,vec3(.948,.723,.519),heart41);
m.mfp=mix(m.mfp,vec3(.00126,.00104,.00094),heart41);
m.cortex=mix(m.cortex,.307,heart41);
velvet41=down*.55;
{
float ember43=coral41*smoothstep(.50,.96,m.axial);
float arm43=coral41*(1.-septum),lobe43=coral41*septum*(1.-dorsal),petal43=coral41*septum*dorsal;
float grown43=smoothstep(.14,.60,m.axial),outer43=smoothstep(.30,.85,m.axial);
float cup43=petal43*(1.-smoothstep(.06,.30,m.axial));
float hollow43=smoothstep(.02,.20,geo.y);
float cells43=(restNoise(.27*m.chart)+.5*restNoise(.66*m.chart+.3*m.axis)-.75)*arm43*(1.-ember43);
vec3 soak43=mix(vec3(27.,1000.,970.),vec3(27.,760.,4240.),grown43);
vec3 tint43=mix(vec3(.62,.134,.10),vec3(.54,.104,.023),grown43);
soak43=mix(soak43,mix(vec3(33.,820.,5700.),vec3(15.,110.,700.),cup43),petal43);
tint43=mix(tint43,mix(vec3(.48,.098,.007),vec3(.955,.53,.14),cup43),petal43);
soak43=mix(soak43,mix(vec3(5.,18.,60.),vec3(18.,145.,680.),outer43),lobe43);
tint43=mix(tint43,mix(vec3(.965,.88,.72),vec3(.91,.54,.24),outer43),lobe43);
soak43=mix(soak43,vec3(16.,210.,580.),ember43);
tint43=mix(tint43,vec3(.95,.64,.28),ember43);
soak43*=mix(vec3(1.),vec3(.62,.80,1.),hollow43);
tint43=exp(log(tint43)*mix(vec3(1.),vec3(.55,.84,1.),hollow43)*exp(.5*cells43*vec3(.6,1.,.7)));
m.sigmaA=mix(m.sigmaA,soak43*exp(.5*cells43*vec3(.5,1.,.7)),.88*coral41);
m.albedo=mix(m.albedo,tint43,.88*coral41);
m.mfp*=mix(1.,mix(.77,1.2,ember43),coral41);
m.mfp=mix(m.mfp,vec3(.0012,.0008,.00065),.8*coral41*septum*(1.-smoothstep(.2,.7,m.axial)));
m.cortex=mix(m.cortex*(1.-.55*ember43),.26,coral41*septum*(1.-ember43));
float throat43=coral41*septum*(1.-smoothstep(.6,4.,length(m.chart.xy-vec2(-.4,-1.2))));
m.sigmaA+=throat43*vec3(14.,110.,1500.);
m.albedo*=exp(-throat43*vec3(0.,.30,1.3));
float bulb43=coral41*septum*smoothstep(23.,31.,m.chart.z)*(1.-smoothstep(4.5,13.,length(m.chart.xy-vec2(0.,-8.5))))*.45;
m.sigmaA=mix(m.sigmaA,vec3(9.,30.,62.),bulb43);
m.albedo=mix(m.albedo,vec3(.965,.88,.76),bulb43);
m.alpha=mix(m.alpha,.135,.8*coral41);
m.wet41=mix(m.wet41,.48,coral41);
m.nap=mix(m.nap,.217*(1.-bulb43),coral41);
m.napColor=mix(m.napColor,vec3(.93,.847,.672),coral41);
float head43=down*smoothstep(.62,.95,m.axial);
m.albedo=mix(m.albedo,mix(vec3(.050,.018,.028),vec3(.034,.060,.082),head43),.95*down);
m.napColor=mix(m.napColor,mix(vec3(.30,.18,.27),vec3(.24,.33,.37),head43),down);
m.nap*=mix(1.,mix(.60,.35,head43),down);
m.cortex=mix(m.cortex,mix(.82,.68,head43),down);
m.alpha=mix(m.alpha,mix(.50,.24,head43),down);
m.wet41=mix(m.wet41,.35*head43,down);
velvet41=mix(velvet41,.05,down);
float foot43=base*smoothstep(31.,38.,-m.chart.y+5.*restNoise(.31*m.chart));
float moss43=smoothstep(.36,.62,restNoise(.52*m.chart+7.)),lime43=smoothstep(.56,.74,restNoise(.47*m.chart+31.));
vec3 polyp43=mix(mix(vec3(.20,.40,.38),vec3(.52,.30,.50),moss43),vec3(.58,.56,.26),lime43);
m.albedo=mix(m.albedo,mix(vec3(.13,.075,.17),vec3(.30,.21,.35),patches),.8*base);
m.albedo=mix(m.albedo,polyp43*(.62+.5*fleck),.85*foot43);
}
m.wet41=clamp(m.wet41,0.,1.); m.nap=clamp(m.nap,0.,1.);
m.cortex=clamp(m.cortex,0.,1.-m.nap); m.mfp=max(m.mfp,vec3(1.e-8));
m.g=clamp(m.g,-.999,.999); m.g2=clamp(m.g2,-.999,.999);
m.phaseMix=clamp(m.phaseMix,0.,1.); m.velvetAlpha=clamp(m.velvetAlpha,.001,1.);
velvet41=clamp(velvet41,0.,1.);
if(velvet41>0.){
float tuft41=restNoise(m.chart*5.7+1.7*m.axis)-.5;
float flock41=restNoise(m.chart*1.49+.22*m.axis)-.5;
m.albedo*=1.-velvet41*(.072-.081*tuft41-.059*flock41);
m.velvetAlpha=.515+.076*tuft41;
m.nap=clamp(m.nap+.106*velvet41,0.,.907);
m.cortex=min(m.cortex,.985-m.nap);
m.napColor=mix(m.napColor,vec3(.53,.67,.96),velvet41*.165);
float felt41=restNoise(m.chart*2.24-1.08*m.axis)-.5;
m.napColor*=1.-velvet41*(.085-.091*felt41-.076*tuft41);
}
m.albedo=calibrated41(m.albedo);
m.napColor=calibrated41(m.napColor);
m.sigmaA=max(m.sigmaA,vec3(.001));
m.cortex=clamp(m.cortex,0.,1.-m.nap);
m.alpha=clamp(m.alpha,.05,.5);
if(m.alpha<=wetAlpha41)m.wet41=0.;
if(furnace41){
m.albedo=vec3(1.);m.napColor=vec3(1.);m.sigmaA=vec3(0.);
m.mfp=vec3(m.mfp.g);
}
return m;
}
float concentrationAt(Tissue m,vec3 at){
float stria=dot(at,m.axis);
float n=restNoise(.72*at+.31*stria*m.axis);
float variation=m.id==2?.27:m.id==0?.14:.094;
return 1.+variation*((.57+.20*m.geo.y)*(n-.5)+.12*sin(stria*4.1+.62*at.y));
}
const float pileShare=.767, pilePower=3.101, azimuthG=.624;
float pile(float c){return pow(max(0.,1.-c*c),pilePower);}
vec2 radial(vec3 w){return dot(w.xy,w.xy)<1.e-12?vec2(1.,0.):normalize(w.xy);}
float fibreShare41(float mu){return pileShare*pile(mu);}
vec2 napComponents41(vec3 wo, vec3 wi){
float c=clamp(dot(radial(wo),radial(wi)),-1.,1.);
float az=(1.-azimuthG*azimuthG)/(1.+azimuthG*azimuthG+2.*azimuthG*c);
float q=fibreShare41(wo.z);
return vec2(q*az*(pilePower+1.)*pile(wi.z),
(1.-q)*(1.-fibreShare41(wi.z))/(1.-pileShare/(pilePower+1.)));
}
vec3 napTint41(Tissue m,vec3 wo,vec3 wi,vec2 f){
float mu=sqrt(clamp(.5+.5*dot(wo,wi),0.,1.));
vec3 fibre=mix(m.napColor,vec3(1.),pow(1.-mu,5.));
return f.x*fibre+f.y*m.albedo*m.albedo;
}
vec3 napReturn41(Tissue m,vec3 wo,vec3 wi){
return napTint41(m,wo,wi,napComponents41(wo,wi))*(wi.z/PI);
}`,aimStudio:ne},{shot:`F02`,specimen:`b06`,camera:{pose:.5,eye:[-.001,0,.5967180507210342],target:[-.001,0,0],up:[0,1,0],fov:8.199808077848845,rollRad:0},angles:{tilt:0,yaw:0,roll:0},banks:{rimScale:1,returnScale:.93,gel:0,lampScale:1.03,bankScale:.98},options:{keyEV:-.14,fill:.32,rimA:.42,rimB:.19,grey:.422,lampScale:1.03,bankScale:.98,rimScale:1,returnScale:.93,balance:1,pin:30,reach:.565,gel:-.12,bgTint:[.95,1,1.005]},tissue:`const int aov=0;
const bool gelControl=false,equalRateControl=false,flatControl=false,furnace41=false;
struct Tissue {
vec3 chart,albedo,sigmaA,axis,napColor,mfp;
vec4 geo;
float wet41,eta,alpha,g,g2,phaseMix,cortex,nap,velvetAlpha,axial;
int id,bank;
};
float restNoise(vec3 p) {
vec3 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
const uvec3 K = uvec3(1597334673u, 3812015801u, 2798796415u);
uvec3 lo = uvec3(ivec3(i) + ivec3(65536)) * K, hi = lo + K;
uvec4 h = uvec4(lo.x, hi.x, lo.x, hi.x) ^ uvec4(lo.yy, hi.yy);
uvec4 a = h ^ uvec4(lo.z), b = h ^ uvec4(hi.z);
a ^= a >> 15; a *= 2246822519u; a ^= a >> 13; a *= 3266489917u; a ^= a >> 16;
b ^= b >> 15; b *= 2246822519u; b ^= b >> 13; b *= 3266489917u; b ^= b >> 16;
vec4 near = vec4(a) * (1. / 4294967296.), far = vec4(b) * (1. / 4294967296.);
vec4 x = mix(vec4(near.xz, far.xz), vec4(near.yw, far.yw), u.x);
vec2 y = mix(x.xz, x.yw, u.y);
return mix(y.x, y.y, u.z);
}
float dielectricF(float c,float eta) {
float t2=1.-eta*eta*max(0.,1.-c*c);
if(t2<=0.)return 1.;
float t=sqrt(t2);
float rs=(eta*c-t)/(eta*c+t),rp=(eta*t-c)/(eta*t+c);
return .5*(rs*rs+rp*rp);
}
float maskGel(float c,float alpha) {
return 2.*c/(c+sqrt(alpha*alpha+(1.-alpha*alpha)*c*c));
}
vec3 unOct(vec2 e){
vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));
n.xy+=mix(vec2(1.),vec2(-1.),step(vec2(0.),n.xy))*max(0.,-n.z);
return normalize(n);
}
bool flatStudy(){return equalRateControl && gelControl;}
float microHeight(Tissue m,vec3 c){
float result41;
if(aov==8 && equalRateControl && m.id!=0){result41= m.id==1?-3.:-2.;}else{
vec3 q=c*1.55, a=m.axis*.86;
float n=restNoise(q);
float striae=.48*n+.26*(restNoise(q+a)+restNoise(q-a))-.5;
float pits=smoothstep(.48,.86,restNoise(c*3.21+.33*n));
if(m.id==0){result41= .148*(n-.5)+.051*(restNoise(2.29*q+vec3(.46))-.5)-.019*pits;}else{
result41= (.073*striae-.014*pits)*(m.id==1?1.43:.18);
}}
return result41;
}
const float reliefScale=0.45;
float reliefCap(Tissue m){return .205;}
const float wetAlpha41=.05;
vec3 calibrated41(vec3 p){
float lo=min(p.r,min(p.g,p.b)),hi=max(p.r,max(p.g,p.b));
float scale=min(1.,.93498/max(hi-lo,1.e-6));
return p*scale+clamp(0.,.01501-scale*lo,.94999-scale*hi);
}
Tissue evalTissue(vec3 chart,vec4 dye,vec4 geo,vec4 flow,vec2 profile,int matId){
Tissue m=Tissue(chart,vec3(.5),vec3(0.),unOct(flow.xy),vec3(.5),vec3(.001),geo,
0.,1.375,.2,0.,0.,1.,0.,0.,.5,clamp(4.*fract(profile.x),0.,1.),matId,0);
float grain=restNoise(m.chart*4.69)-.5;
float bulk=smoothstep(1.1,6.8,geo.z);
float medium=m.id==1?1.:0.;
float mote=restNoise(m.chart*1.37+.63*m.axis);
float cloud=restNoise(m.chart*.48+.75*m.axis+.49*mote);
float stain=.96+.08*cloud+.047*(mote-.5)+.042*grain;
vec3 pigment=-log(clamp(dye.rgb,.006,.992));
m.bank=m.id;
m.eta=1.375;
m.nap=.013;
m.napColor=vec3(.96,.89,.95);
m.velvetAlpha=.61;
m.alpha=.215+.047*grain+.06*(cloud-.5);
m.cortex=.531+.041*(cloud-.5)+.011*smoothstep(.74,.981,m.axial);
m.g=mix(.659,.697,medium);
m.g2=mix(-.128,-.088,medium);
m.phaseMix=mix(.758,.799,medium);
float blueMfp=mix(.000341,.000547,bulk);
m.mfp=blueMfp*vec3(2.54,1.64,1.);
float foot=1.-smoothstep(.29,.89,m.axial);
vec3 load=pigment*stain;
m.albedo=exp(-load*vec3(.602,.891,1.079)-vec3(.003,.009,.006));
m.sigmaA=vec3(32.,66.,71.)+load*vec3(127.,274.,254.)+foot*vec3(127.,318.,397.);
float chalk=smoothstep(.846,.984,m.axial);
m.albedo=mix(m.albedo,vec3(.957,.927,.89),.144*chalk);
m.sigmaA+=foot*vec3(27.,178.,191.)+vec3(.4,9.,16.);
if(m.id==1){
float carmine=smoothstep(.24,.67,dye.r-dye.g);
float wall=clamp(profile.y,0.,1.);
float amber=wall*smoothstep(.181,.461,dye.g);
float rose=smoothstep(.12,.45,dye.r-dye.g)*wall;
m.eta=1.32;
m.alpha=.155+.018*grain+.011*(cloud-.5)-.001*carmine;
m.nap=.003;
m.cortex=.358+.033*(cloud-.5)-.041*wall;
m.albedo=exp(-pigment*vec3(.863,1.69,1.61)*(.84+.16*stain));
m.sigmaA=(vec3(14.,20.,29.)+pigment*vec3(115.,132.,159.))*(.78+.22*stain);
m.sigmaA+=carmine*vec3(47.,489.,368.)+rose*vec3(18.,34.,23.);
m.sigmaA+=wall*(1.-smoothstep(.061,.207,dye.g))*vec3(106.,542.,394.);
m.sigmaA*=1.-.755*amber;
float cream=(1.-wall)*smoothstep(.48,.85,dye.g);
m.albedo=mix(m.albedo,vec3(.953,.950,.949),cream*.706);
m.albedo*=exp(-wall*vec3(.296,.868,.746)*(1.-smoothstep(.104,.284,dye.g)));
m.sigmaA*=1.-vec3(.520,.556,.589)*cream;
m.mfp=mix(m.mfp,vec3(m.mfp.g),.936*(1.-wall));
m.mfp*=1.87+.83*wall-.56*carmine+2.12*amber;
}else if(m.id==2){
m.eta=1.46;
m.alpha=.076+.008*grain+.005*(cloud-.5);
m.nap=.001;
float crown=smoothstep(.936,.998,m.axial)*min(1.,.305+1.106*cloud);
m.cortex=.073+.262*crown;
m.albedo=exp(-pigment*vec3(1.16,2.26,1.49));
m.sigmaA=vec3(1422.,11975.,1821.)*(.87+.26*cloud);
m.albedo=mix(m.albedo,vec3(.907,.667,.944),crown*.945);
m.sigmaA=mix(m.sigmaA,vec3(485.,1024.,349.),crown*.868);
m.mfp*=.79;
}
if(gelControl && !flatStudy()){
m.g2=m.g;
m.phaseMix=1.;
}
if(equalRateControl && !flatStudy())m.mfp=vec3(m.mfp.g);
float tip41=smoothstep(.60,.97,m.axial);
float velvet41=0.;
m.wet41=0.;
if(m.id==0){
m.sigmaA*=vec3(.56,.51,.54);m.mfp*=1.36;m.cortex*=.82;
m.albedo=mix(m.albedo,vec3(.995,.906,.789),.34);m.alpha=.19;m.wet41=.13*tip41;
}else if(m.id==1){
m.sigmaA*=vec3(.71,.87,.89);m.cortex*=.78;m.mfp*=1.39;
}else{m.napColor=vec3(.58,.40,.72);velvet41=.25;}
{
if(m.id==0){
float cup43=smoothstep(.10,.62,m.axial);
float lip43=smoothstep(.86,.985,m.axial);
m.sigmaA*=mix(vec3(.42,.44,.48),mix(vec3(.18,.21,.24),vec3(.18,.15,.18),lip43),cup43);
m.albedo=mix(m.albedo,mix(vec3(.95,.895,.825),vec3(.95,.93,.885),lip43),.88*cup43);
m.mfp*=mix(vec3(1.),vec3(1.50,1.55,1.50),cup43);
m.alpha=mix(m.alpha,.20,lip43);
m.wet41=lip43*mix(.03,.13,restNoise(.9*m.chart+.4*m.axis));
}else if(m.id==1){
float wall43=clamp(profile.y,0.,1.);
float light43=smoothstep(.45,.80,dye.g);
float pale43=(1.-wall43)*light43;
float thread43=(1.-wall43)*(1.-light43);
m.sigmaA*=mix(vec3(1.),vec3(.46,.76,.92),wall43);
m.mfp*=mix(vec3(1.),vec3(1.38,1.28,1.15),wall43);
m.albedo=mix(m.albedo,vec3(.92,.28,.17),.45*wall43);
m.sigmaA*=mix(vec3(1.),vec3(.72,.74,.78),pale43);
m.mfp*=mix(1.,1.55,pale43);
m.alpha=mix(m.alpha,.17,pale43);
m.sigmaA*=mix(vec3(1.),vec3(1.9,1.6,1.5),thread43);
m.albedo*=mix(vec3(1.),vec3(.88,.92,.92),thread43);
m.wet41=.20*wall43*smoothstep(.90,1.,m.axial)*restNoise(.6*m.chart);
}else{
float tip43=smoothstep(.90,.998,m.axial);
m.sigmaA*=mix(vec3(.34,.11,.34),vec3(.75,.32,.72),tip43);
m.mfp*=vec3(2.,1.9,1.7);
m.albedo=mix(m.albedo,vec3(.62,.48,.66),.52);
m.napColor=vec3(.72,.60,.84);
velvet41=.60;
}
}
m.wet41=clamp(m.wet41,0.,1.); m.nap=clamp(m.nap,0.,1.);
m.cortex=clamp(m.cortex,0.,1.-m.nap); m.mfp=max(m.mfp,vec3(1.e-8));
m.g=clamp(m.g,-.999,.999); m.g2=clamp(m.g2,-.999,.999);
m.phaseMix=clamp(m.phaseMix,0.,1.); m.velvetAlpha=clamp(m.velvetAlpha,.001,1.);
velvet41=clamp(velvet41,0.,1.);
if(velvet41>0.){
float tuft41=restNoise(m.chart*5.7+1.7*m.axis)-.5;
float flock41=restNoise(m.chart*1.49+.22*m.axis)-.5;
m.albedo*=1.-velvet41*(.072-.081*tuft41-.059*flock41);
m.velvetAlpha=.515+.076*tuft41;
m.nap=clamp(m.nap+.106*velvet41,0.,.907);
m.cortex=min(m.cortex,.985-m.nap);
m.napColor=mix(m.napColor,vec3(.53,.67,.96),velvet41*.165);
float felt41=restNoise(m.chart*2.24-1.08*m.axis)-.5;
m.napColor*=1.-velvet41*(.085-.091*felt41-.076*tuft41);
}
m.albedo=calibrated41(m.albedo);
m.napColor=calibrated41(m.napColor);
m.sigmaA=max(m.sigmaA,vec3(.001));
m.cortex=clamp(m.cortex,0.,1.-m.nap);
m.alpha=clamp(m.alpha,.05,.5);
if(m.alpha<=wetAlpha41)m.wet41=0.;
if(furnace41){
m.albedo=vec3(1.);m.napColor=vec3(1.);m.sigmaA=vec3(0.);
m.mfp=vec3(m.mfp.g);
}
return m;
}
float concentrationAt(Tissue m,vec3 at){
float stria=dot(at,m.axis);
float n=restNoise(.72*at+.31*stria*m.axis);
float variation=m.id==2?.27:m.id==0?.41:.58;
return 1.+variation*((.65)*(n-.5)+.12*sin(stria*4.1+.62*n));
}
const float pileShare=.767, pilePower=3.101, azimuthG=.624;
float pile(float c){return pow(max(0.,1.-c*c),pilePower);}
vec2 radial(vec3 w){return dot(w.xy,w.xy)<1.e-12?vec2(1.,0.):normalize(w.xy);}
float fibreShare41(float mu){return pileShare*pile(mu);}
vec2 napComponents41(vec3 wo, vec3 wi){
float c=clamp(dot(radial(wo),radial(wi)),-1.,1.);
float az=(1.-azimuthG*azimuthG)/(1.+azimuthG*azimuthG+2.*azimuthG*c);
float q=fibreShare41(wo.z);
return vec2(q*az*(pilePower+1.)*pile(wi.z),
(1.-q)*(1.-fibreShare41(wi.z))/(1.-pileShare/(pilePower+1.)));
}
vec3 napTint41(Tissue m,vec3 wo,vec3 wi,vec2 f){
float mu=sqrt(clamp(.5+.5*dot(wo,wi),0.,1.));
vec3 fibre=mix(m.napColor,vec3(1.),pow(1.-mu,5.));
return f.x*fibre+f.y*m.albedo*m.albedo;
}
vec3 napReturn41(Tissue m,vec3 wo,vec3 wi){
return napTint41(m,wo,wi,napComponents41(wo,wi))*(wi.z/PI);
}`,aimStudio:B},{shot:`F03`,specimen:`s07b`,camera:{pose:.5,eye:[-.026324999999999998,-.004082,1.1869436201780414],target:[-.026324999999999998,-.004082,0],up:[0,1,0],fov:9.074048354209225,rollRad:0},angles:{tilt:10,yaw:-10,roll:0},banks:{rimScale:.78,returnScale:2.84,gel:.94,lampScale:1.15,bankScale:.922},options:{keyEV:-.35,fill:0,rimA:0,rimB:0,grey:0,lampScale:1,bankScale:.922,rimScale:.78,returnScale:2.4,balance:1,pin:210,reach:.565,gel:-.6,bgTint:[.8,.92,1.18],backStrip:[17,19,22]},tissue:`const int aov=0;
const bool gelControl=false,equalRateControl=false,flatControl=false,furnace41=false;
struct Tissue {
vec3 chart,albedo,sigmaA,axis,napColor,mfp;
vec4 geo;
float wet41,eta,alpha,g,g2,phaseMix,cortex,nap,velvetAlpha,axial;
int id,bank;
};
float restNoise(vec3 p) {
vec3 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
const uvec3 K = uvec3(1597334673u, 3812015801u, 2798796415u);
uvec3 lo = uvec3(ivec3(i) + ivec3(65536)) * K, hi = lo + K;
uvec4 h = uvec4(lo.x, hi.x, lo.x, hi.x) ^ uvec4(lo.yy, hi.yy);
uvec4 a = h ^ uvec4(lo.z), b = h ^ uvec4(hi.z);
a ^= a >> 15; a *= 2246822519u; a ^= a >> 13; a *= 3266489917u; a ^= a >> 16;
b ^= b >> 15; b *= 2246822519u; b ^= b >> 13; b *= 3266489917u; b ^= b >> 16;
vec4 near = vec4(a) * (1. / 4294967296.), far = vec4(b) * (1. / 4294967296.);
vec4 x = mix(vec4(near.xz, far.xz), vec4(near.yw, far.yw), u.x);
vec2 y = mix(x.xz, x.yw, u.y);
return mix(y.x, y.y, u.z);
}
float dielectricF(float c,float eta) {
float t2=1.-eta*eta*max(0.,1.-c*c);
if(t2<=0.)return 1.;
float t=sqrt(t2);
float rs=(eta*c-t)/(eta*c+t),rp=(eta*t-c)/(eta*t+c);
return .5*(rs*rs+rp*rp);
}
float maskGel(float c,float alpha) {
return 2.*c/(c+sqrt(alpha*alpha+(1.-alpha*alpha)*c*c));
}
vec3 unOct(vec2 e){
vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));
n.xy+=mix(vec2(1.),vec2(-1.),step(vec2(0.),n.xy))*max(0.,-n.z);
return normalize(n);
}
bool flatStudy(){return equalRateControl && gelControl;}
float microHeight(Tissue m,vec3 c){
float result41;
if(aov==8 && equalRateControl && m.id!=0){result41= m.id==1?-3.:(m.id==2?-2.:-4.);}else{
vec3 q=c*1.73,a=m.axis*.69;
float n=restNoise(q);
float silk=.5*n+.25*(restNoise(q+a)+restNoise(q-a))-.5;
result41= .00118*silk+.00028*(restNoise(1.51*q)-.5);
}
return result41;
}
const float reliefScale=0.34;
float reliefCap(Tissue m){return .0045;}
const float wetAlpha41=.05;
vec3 calibrated41(vec3 p){
float lo=min(p.r,min(p.g,p.b)),hi=max(p.r,max(p.g,p.b));
float scale=min(1.,.93498/max(hi-lo,1.e-6));
return p*scale+clamp(0.,.01501-scale*lo,.94999-scale*hi);
}
Tissue evalTissue(vec3 chart,vec4 dye,vec4 geo,vec4 flow,vec2 profile,int matId){
Tissue m=Tissue(chart,vec3(.5),vec3(0.),unOct(flow.xy),vec3(.5),vec3(.001),geo,
0.,1.375,.2,0.,0.,1.,0.,0.,.5,clamp(4.*fract(profile.x),0.,1.),matId,0);
float textureNoise=restNoise(m.chart*.74+.39*m.axis)-.5;
float bloom=restNoise(.31*m.chart+.18*m.axis)-.5;
float bulk=smoothstep(2.,8.,geo.z);
float blueMfp=mix(.00183,.00117,bulk);
m.mfp=blueMfp*vec3(2.51,1.62,1.);
m.g=mix(.645,.66,bulk);
m.g2=mix(-.109,-.095,bulk);
m.phaseMix=mix(.756,.771,bulk);
m.bank=0;m.eta=1.38;
bool black=m.id==1||m.id==2;
if(black){m.bank=1;m.eta=1.455;}
if(m.id==3){m.mfp=vec3(.00317,.00217,.00132);m.bank=2;m.eta=1.37;}
m.velvetAlpha=.72;m.napColor=vec3(1.);m.nap=0.;
m.alpha=.109+.004*textureNoise+.006*bloom;
m.cortex=.104;
m.albedo=dye.rgb;
m.sigmaA=vec3(65.,69.,76.);
if(m.id==3){m.sigmaA=vec3(21.,55.,137.);m.alpha=.194;}
if(black){
m.alpha=(m.id==1?.113:.144)+.006*textureNoise;
m.cortex=m.id==1?.111:.15;
m.albedo=vec3(.004,.000012,.129);
m.sigmaA=vec3(34000.,95000.,17500.);
}
float pale=smoothstep(.23,.81,profile.y);
m.albedo=mix(vec3(.004,.000012,.129),dye.rgb,pale);
m.sigmaA=mix(m.sigmaA,vec3(180.,130.,167.),.98*(1.-abs(2.*pale-1.)));
if(gelControl && !flatStudy()){
m.g2=m.g;
m.phaseMix=1.;
}
if(equalRateControl && !flatStudy())m.mfp=vec3(m.mfp.g);
float tip41=smoothstep(.60,.97,m.axial);
float velvet41=0.;
m.wet41=0.;
if(black){
m.albedo=mix(vec3(.015,.026,.049),dye.rgb,pale);
m.sigmaA=vec3(8800.,6330.,4280.);
m.mfp=vec3(m.mfp.g);
m.alpha=m.id==1?.066:.082;m.cortex=.157;
m.wet41=.29*tip41;
}else{
m.albedo=mix(m.albedo,vec3(.947,.925,.898),.93*pale);
m.sigmaA=mix(m.sigmaA,vec3(39.,41.,47.),.89*pale);
m.mfp=mix(m.mfp,vec3(.00214,.0021,.00212),.86)*(1.+.25*tip41);
m.cortex=.089;
m.alpha=mix(.09,.07,tip41);m.wet41=.28+.41*tip41;
}
{
float crown=smoothstep(.60,.93,m.axial);
float foot=1.-smoothstep(.13,.52,m.axial);
float neck=smoothstep(.52,.70,m.axial)*(1.-smoothstep(.88,.99,m.axial));
float vein=restNoise(.46*m.chart+.31*m.axis)-.5;
float shore=smoothstep(82.,98.,m.chart.x);
float apex=smoothstep(14.,68.,m.chart.y);
float ridge=smoothstep(11.,22.,m.chart.y);
float upper=smoothstep(-34.,4.,m.chart.y);
if(m.id==0){
m.albedo=mix(vec3(.955,.952,.943),vec3(.933,.862,.777),foot);
m.sigmaA=mix(mix(vec3(40.3,45.7,44.6),vec3(80.,106.,134.),foot),vec3(36.,36.2,37.7),crown)*(1.+.34*vein)*(1.+1.9*apex)*(1.+3.3*neck);
m.mfp=mix(mix(vec3(.0078,.0069,.0060),vec3(.0050,.0043,.0036),foot),vec3(.0111,.0100,.0088),crown)*(1.+.30*vein);
m.g=.80;m.g2=-.05;m.phaseMix=.90;
m.cortex=.010;
m.alpha=mix(.085,.052,crown);m.wet41=.50+.50*crown;
}else if(m.id==3){
float worn=smoothstep(.30,.92,m.axial);
vec3 deepDye=mix(mix(vec3(168.,333.,540.),vec3(93.,188.,308.),upper),mix(vec3(112.,227.,365.),vec3(51.,106.,182.),upper),worn);
vec3 pinDye=mix(vec3(73.,170.,355.),vec3(2.4,25.,62.)+vec3(300.,340.,395.)*ridge,worn);
m.sigmaA=mix(deepDye,pinDye,shore)*(1.+.25*vein);
m.albedo=mix(mix(mix(vec3(.747,.573,.422),vec3(.857,.696,.527),upper),vec3(.911,.807,.684),worn),
mix(vec3(.860,.765,.635),vec3(.905,.845,.760),worn)*(1.-.38*ridge),shore);
m.mfp=mix(vec3(.00095,.00086,.00074),vec3(.00140,.00132,.00120),shore);
m.cortex=mix(.26,.20,shore);
m.alpha=.150-.03*shore;m.wet41=.34;
}else{
float seam=smoothstep(.24,.52,profile.y);
float glass=m.id==1?shore:1.;
float bead=m.id==1?smoothstep(.28,.62,m.axial):1.;
vec3 body=mix(mix(vec3(.120,.100,.134),vec3(.170,.138,.186),upper),vec3(.020,.020,.024),glass);
m.albedo=mix(body,mix(vec3(.80,.70,.58),vec3(.93,.87,.78),shore),seam);
m.sigmaA=mix(vec3(2900.,3200.,2700.),mix(vec3(60.,95.,150.),vec3(12.,24.,48.),shore),seam);
m.mfp=vec3(.0019);
m.cortex=mix(mix(.16+.08*upper,0.,glass),mix(.14,.20,shore),seam);
m.nap=(1.-seam)*bead*(m.id==1?mix(.16,.14*(1.-.55*ridge),shore):.14);
m.napColor=vec3(.72,.78,.94);
m.alpha=mix(.500,mix(.140,.060,glass),bead);
m.wet41=bead*mix(.52,1.,glass);
}
}
m.wet41=clamp(m.wet41,0.,1.); m.nap=clamp(m.nap,0.,1.);
m.cortex=clamp(m.cortex,0.,1.-m.nap); m.mfp=max(m.mfp,vec3(1.e-8));
m.g=clamp(m.g,-.999,.999); m.g2=clamp(m.g2,-.999,.999);
m.phaseMix=clamp(m.phaseMix,0.,1.); m.velvetAlpha=clamp(m.velvetAlpha,.001,1.);
velvet41=clamp(velvet41,0.,1.);
if(velvet41>0.){
float tuft41=restNoise(m.chart*5.7+1.7*m.axis)-.5;
float flock41=restNoise(m.chart*1.49+.22*m.axis)-.5;
m.albedo*=1.-velvet41*(.072-.081*tuft41-.059*flock41);
m.velvetAlpha=.515+.076*tuft41;
m.nap=clamp(m.nap+.106*velvet41,0.,.907);
m.cortex=min(m.cortex,.985-m.nap);
m.napColor=mix(m.napColor,vec3(.53,.67,.96),velvet41*.165);
float felt41=restNoise(m.chart*2.24-1.08*m.axis)-.5;
m.napColor*=1.-velvet41*(.085-.091*felt41-.076*tuft41);
}
m.albedo=calibrated41(m.albedo);
m.napColor=calibrated41(m.napColor);
m.sigmaA=max(m.sigmaA,vec3(.001));
m.cortex=clamp(m.cortex,0.,1.-m.nap);
m.alpha=clamp(m.alpha,.05,.5);
if(m.alpha<=wetAlpha41)m.wet41=0.;
if(furnace41){
m.albedo=vec3(1.);m.napColor=vec3(1.);m.sigmaA=vec3(0.);
m.mfp=vec3(m.mfp.g);
}
return m;
}
float concentrationAt(Tissue m,vec3 at){return 1.;}
const float pileShare=.767, pilePower=3.101, azimuthG=.624;
float pile(float c){return pow(max(0.,1.-c*c),pilePower);}
vec2 radial(vec3 w){return dot(w.xy,w.xy)<1.e-12?vec2(1.,0.):normalize(w.xy);}
float fibreShare41(float mu){return pileShare*pile(mu);}
vec2 napComponents41(vec3 wo, vec3 wi){
float c=clamp(dot(radial(wo),radial(wi)),-1.,1.);
float az=(1.-azimuthG*azimuthG)/(1.+azimuthG*azimuthG+2.*azimuthG*c);
float q=fibreShare41(wo.z);
return vec2(q*az*(pilePower+1.)*pile(wi.z),
(1.-q)*(1.-fibreShare41(wi.z))/(1.-pileShare/(pilePower+1.)));
}
vec3 napTint41(Tissue m,vec3 wo,vec3 wi,vec2 f){
float mu=sqrt(clamp(.5+.5*dot(wo,wi),0.,1.));
vec3 fibre=mix(m.napColor,vec3(1.),pow(1.-mu,5.));
return f.x*fibre+f.y*m.albedo*m.albedo;
}
vec3 napReturn41(Tissue m,vec3 wo,vec3 wi){
return napTint41(m,wo,wi,napComponents41(wo,wi))*(wi.z/PI);
}`,aimStudio:ae},{shot:`F04`,specimen:`s24`,camera:{pose:.5084745762711864,eye:[.0022406739656897676,.007576114653867909,.5761718536421176],target:[.002036143193156365,.007516459843746296,5469287106540932e-25],up:[0,1,0],fov:6.652152513403658,rollRad:.00012424377726061295},angles:{tilt:33,yaw:20,roll:34},banks:{rimScale:1,returnScale:1,gel:.026,lampScale:.73,bankScale:1.03},options:{keyEV:-1.2,fill:.06,rimA:.17,rimB:.235,grey:.425,lampScale:1,bankScale:.98,rimScale:1,returnScale:1.15,balance:1,pin:44,reach:.565,gel:-.25,bgTint:[.94,.99,1.01],backStrip:0},tissue:`const int aov=0;
const bool gelControl=false,equalRateControl=false,flatControl=false,furnace41=false;
struct Tissue {
vec3 chart,albedo,sigmaA,axis,napColor,mfp;
vec4 geo;
float wet41,eta,alpha,g,g2,phaseMix,cortex,nap,velvetAlpha,axial;
int id,bank;
};
float restNoise(vec3 p) {
vec3 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
const uvec3 K = uvec3(1597334673u, 3812015801u, 2798796415u);
uvec3 lo = uvec3(ivec3(i) + ivec3(65536)) * K, hi = lo + K;
uvec4 h = uvec4(lo.x, hi.x, lo.x, hi.x) ^ uvec4(lo.yy, hi.yy);
uvec4 a = h ^ uvec4(lo.z), b = h ^ uvec4(hi.z);
a ^= a >> 15; a *= 2246822519u; a ^= a >> 13; a *= 3266489917u; a ^= a >> 16;
b ^= b >> 15; b *= 2246822519u; b ^= b >> 13; b *= 3266489917u; b ^= b >> 16;
vec4 near = vec4(a) * (1. / 4294967296.), far = vec4(b) * (1. / 4294967296.);
vec4 x = mix(vec4(near.xz, far.xz), vec4(near.yw, far.yw), u.x);
vec2 y = mix(x.xz, x.yw, u.y);
return mix(y.x, y.y, u.z);
}
float dielectricF(float c,float eta) {
float t2=1.-eta*eta*max(0.,1.-c*c);
if(t2<=0.)return 1.;
float t=sqrt(t2);
float rs=(eta*c-t)/(eta*c+t),rp=(eta*t-c)/(eta*t+c);
return .5*(rs*rs+rp*rp);
}
float maskGel(float c,float alpha) {
return 2.*c/(c+sqrt(alpha*alpha+(1.-alpha*alpha)*c*c));
}
vec3 unOct(vec2 e){
vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));
n.xy+=mix(vec2(1.),vec2(-1.),step(vec2(0.),n.xy))*max(0.,-n.z);
return normalize(n);
}
bool flatStudy(){return equalRateControl && gelControl;}
float microHeight(Tissue m,vec3 c){
float result41;
if(aov==8 && equalRateControl && m.id!=0){result41= m.id==1?-3.:(m.id==2?-2.:-4.);}else{
vec3 q=c*1.73,a=m.axis*.69;
float n=restNoise(q);
float silk=.5*n+.25*(restNoise(q+a)+restNoise(q-a))-.5;
result41= .00118*silk+.00028*(restNoise(1.51*q)-.5);
}
return result41;
}
const float reliefScale=0.49;
float reliefCap(Tissue m){return .0045;}
const float wetAlpha41=.05;
vec3 calibrated41(vec3 p){
float lo=min(p.r,min(p.g,p.b)),hi=max(p.r,max(p.g,p.b));
float scale=min(1.,.93498/max(hi-lo,1.e-6));
return p*scale+clamp(0.,.01501-scale*lo,.94999-scale*hi);
}
Tissue evalTissue(vec3 chart,vec4 dye,vec4 geo,vec4 flow,vec2 profile,int matId){
Tissue m=Tissue(chart,vec3(.5),vec3(0.),unOct(flow.xy),vec3(.5),vec3(.001),geo,
0.,1.375,.2,0.,0.,1.,0.,0.,.5,clamp(4.*fract(profile.x),0.,1.),matId,0);
float textureNoise=restNoise(m.chart*.74+.39*m.axis)-.5;
float bloom=restNoise(.31*m.chart+.18*m.axis)-.5;
float yellow=clamp(profile.y,0.,1.);
float milk=clamp((dye.b-mix(.705,.228,yellow))/(.957-mix(.705,.228,yellow)),0.,1.);
float bulk=smoothstep(.65,3.5,geo.z);
float blueMfp=mix(.00112,.00138,bulk);
m.mfp=blueMfp*vec3(2.51,1.62,1.);
m.g=mix(.645,.664,bulk);
m.g2=mix(-.109,-.095,bulk);
m.phaseMix=mix(.756,.771,bulk);
m.bank=0;
m.eta=1.375;
if(m.id==1){m.bank=1;m.eta=1.385;}
if(m.id==2 || m.id==3){m.bank=2;m.eta=1.365;}
m.velvetAlpha=.72;
m.napColor=vec3(1.);
m.nap=0.;
m.alpha=.172+.004*textureNoise+.006*bloom;
m.cortex=.217;
float anther=step(1.5,float(m.id));
m.cortex=mix(m.cortex,.238,anther);
m.alpha*=mix(1.,.312,anther);
vec3 base=mix(vec3(.71,.993,.764),vec3(1.77,1.85,1.59),anther);
m.albedo=pow(max(dye.rgb,vec3(.0001)),base);
vec3 carotene=mix(vec3(18.,83.,375.),vec3(9.,36.,261.),anther);
vec3 resin=mix(mix(vec3(91.,33.,59.),carotene,yellow),vec3(50.,51.,82.),milk);
m.sigmaA=resin*mix(vec3(1.),vec3(5.01,7.09,10.51),anther);
if(gelControl && !flatStudy()){
m.g2=m.g;
m.phaseMix=1.;
}
if(equalRateControl && !flatStudy())m.mfp=vec3(m.mfp.g);
float tip41=smoothstep(.60,.97,m.axial);
float velvet41=0.;
m.wet41=0.;
float young41=smoothstep(-11.,15.,m.chart.y);
float milk41=mix(.082,mix(.927,.43,anther),young41);
m.albedo=mix(m.albedo,vec3(.948,.941,.932),milk41);
m.sigmaA=mix(m.sigmaA,vec3(31.,31.,34.),milk41);
m.mfp=mix(m.mfp,vec3(.00238,.00215,.00201),.74);
m.cortex*=.69;
m.alpha=mix(.109,.061,anther);m.wet41=.34+.24*tip41;
if(m.id==0){
m.albedo=mix(m.albedo,vec3(.284,.665,.423),.55*(1.-young41));
m.sigmaA=mix(m.sigmaA,vec3(189.,36.,101.),.69*(1.-young41));
m.sigmaA.b+=2.*young41;
}
if(m.id>=2){
float apical41=.19+.59*young41;
m.sigmaA=mix(m.sigmaA,vec3(47.,77.,345.),apical41);
m.albedo=mix(m.albedo,vec3(.898,.784,.408),apical41*.82);
}
if(m.id==1||m.id==3){
m.sigmaA*=mix(vec3(.86,1.08,1.17),vec3(.92,.94,.98),young41);
m.albedo*=mix(vec3(1.,.94,.897),vec3(1.,.996,.984),young41);
}
{
float cloud24=restNoise(m.chart*.105+vec3(3.7,1.9,8.2))-.5;
float fibre24=restNoise((m.chart-m.axis*dot(m.chart,m.axis))*.95+vec3(9.1,4.4,1.7))-.5;
float ring24=length(m.chart.xy-vec2(6.5,-17.));
float crown24=smoothstep(-11.,-3.,m.chart.y)*smoothstep(-13.,3.,m.chart.x);
float limb24=1.-smoothstep(-16.,-6.,m.chart.x);
float heart24=smoothstep(-2.,3.,m.chart.x)*(1.-smoothstep(27.,31.,m.chart.x))*(1.-smoothstep(-11.,-6.,m.chart.y));
float front24=smoothstep(-3.,1.,m.chart.z)*smoothstep(14.,17.,ring24)*max(smoothstep(24.,27.,m.chart.x)*smoothstep(-24.,-18.,m.chart.y),smoothstep(8.,14.,m.chart.x)*smoothstep(-14.,-10.,m.chart.y));
front24=max(front24,smoothstep(13.5,15.5,m.chart.z)*(1.-smoothstep(-5.,-2.,m.chart.x)));
float open24=max(crown24,front24);
float mint24=m.id==1?1.:clamp(dye.a,0.,1.);
float melt24=smoothstep(.12,.88,mint24);
float grow24=m.axial+.30*cloud24+.55*open24*(1.-mint24);
float film24=smoothstep(.36,.82,grow24);
float lip24=smoothstep(.80,1.04,grow24);
float fan24=crown24*smoothstep(11.,27.,m.chart.x+12.*cloud24);
vec3 cream24=mix(vec3(14.,58.,470.),vec3(12.,33.,220.),film24);
vec3 glow24=mix(vec3(.935,.760,.360),vec3(.945,.865,.610),film24);
if(m.id==1){
vec3 butter24=mix(vec3(44.,170.,1100.),vec3(21.,46.,290.),film24);
butter24=mix(butter24,mix(vec3(62.,31.,84.),vec3(24.,19.,46.),film24),.55*crown24);
butter24=mix(butter24,cream24,.55*fan24);
butter24=mix(butter24,vec3(4.,48.,900.),heart24);
m.sigmaA=mix(butter24,mix(vec3(17.,18.,36.),vec3(5.,48.,560.),heart24),lip24);
vec3 petal24=mix(mix(vec3(.860,.570,.130),vec3(.925,.845,.530),film24),vec3(.885,.912,.800),.52*crown24);
petal24=mix(petal24,glow24,.55*fan24);
m.albedo=mix(mix(petal24,vec3(.965,.750,.180),heart24),mix(vec3(.930,.924,.876),vec3(.965,.810,.380),heart24),lip24)*(1.-.06*fibre24);
m.mfp=mix(vec3(.00240,.00218,.00192),vec3(.00330,.00292,.00250),max(lip24,heart24));
}else{
vec3 pigment24=mix(mix(vec3(500.,112.,360.),vec3(310.,54.,190.),crown24),mix(vec3(114.,20.,88.),vec3(76.,15.,52.),crown24),film24);
vec3 veil24=mix(vec3(.095,.320,.165),vec3(.500,.765,.580),film24);
float back24=max(fan24,crown24*smoothstep(8.,14.,m.chart.y)*(1.-smoothstep(-3.,1.,m.chart.z)));
pigment24=mix(pigment24,cream24,back24);
veil24=mix(veil24,glow24,back24);
pigment24=mix(pigment24,vec3(36.,22.,38.),lip24);
veil24=mix(veil24,vec3(.855,.895,.845),lip24);
float blush24=smoothstep(.03,.24,cloud24)*smoothstep(.50,.80,m.axial)*(1.-.6*crown24);
pigment24=mix(pigment24,vec3(18.,36.,50.),.42*blush24);
veil24=mix(veil24,vec3(.932,.866,.808),.38*blush24);
pigment24=mix(pigment24,mix(vec3(380.,32.,96.),vec3(92.,8.,30.),lip24),heart24);
veil24=mix(veil24,mix(vec3(.150,.660,.500),vec3(.600,.920,.800),lip24),heart24);
float amber24=smoothstep(8.,17.,m.geo.z)*smoothstep(23.,26.,ring24)*(1.-smoothstep(-2.,4.,m.chart.x))*(1.-smoothstep(.55,.85,m.axial)*(1.-limb24));
m.sigmaA=mix(pigment24,vec3(30.,150.,1800.),amber24)*(1.+.70*fibre24);
m.albedo=mix(veil24,vec3(.900,.590,.090),amber24)*(1.-.08*fibre24);
m.mfp=mix(vec3(.00222,.00215,.00205),vec3(.00330,.00296,.00262),lip24);
}
m.cortex=mix(.140,.085,lip24);
m.alpha=mix(.135,.074,lip24);
m.wet41=mix(.26,.78,lip24);
if(m.id!=1){
vec3 stem24=vec3(16.,18.,38.);
vec3 silk24=vec3(.930,.920,.866);
float gloss24=.098;
float dew24=.42;
float share24=open24*(1.-melt24);
float hearth24=0.;
if(m.id>=2){
share24=1.-open24*melt24;
float gold24=clamp(profile.y,0.,1.);
float above24=smoothstep(-9.,1.,m.chart.y);
float fringe24=limb24*(1.-above24)*smoothstep(34.8,37.4,ring24);
float rim24=limb24*mix(smoothstep(29.,31.4,ring24),smoothstep(35.,39.,ring24),above24)*(1.-fringe24);
float dome24=(1.-smoothstep(12.,16.,ring24))*(1.-front24);
hearth24=smoothstep(17.,23.,m.chart.x)*(1.-smoothstep(-9.,-4.,m.chart.y))*(1.-front24);
if(m.id==2){
vec3 shaft24=mix(vec3(42.,205.,2900.),vec3(18.,112.,2000.),smoothstep(.15,.95,m.axial));
shaft24=mix(shaft24,vec3(2.,112.,2300.),hearth24);
float milk24=max(1.-smoothstep(.07,.16,gold24),rim24)*(1.-open24)*(1.-fringe24);
stem24=mix(mix(shaft24,stem24,open24),vec3(126.,46.,116.),milk24);
silk24=mix(mix(mix(vec3(.940,.640,.060),mix(vec3(.965,.610,.050),vec3(.985,.750,.130),smoothstep(.15,.85,m.axial)),hearth24),silk24,open24),vec3(.590,.800,.620),milk24);
stem24=mix(stem24,vec3(330.,170.,900.),dome24);
silk24=mix(silk24,vec3(.120,.260,.150),dome24);
dew24=mix(.42,.18,dome24);
}else{
float ball24=1.-open24*(1.-smoothstep(.905,.955,m.axial));
float ripe24=max(smoothstep(.44,.62,gold24)*(1.-.93*rim24),.85*fringe24);
vec3 honey24=mix(vec3(19.,56.,580.),vec3(17.,90.,840.),open24);
honey24=mix(honey24,vec3(3.,76.,1300.),hearth24);
vec3 pearl24=mix(vec3(49.,34.,58.),honey24,ripe24);
vec3 bloom24=mix(vec3(.785,.852,.768),mix(mix(vec3(.950,.850,.420),vec3(.952,.745,.235),open24),vec3(.980,.755,.175),hearth24),ripe24);
pearl24=mix(pearl24,mix(vec3(172.,124.,560.),vec3(56.,220.,2600.),ripe24),dome24);
bloom24=mix(bloom24,mix(vec3(.560,.740,.580),vec3(.920,.640,.110),ripe24),dome24);
stem24=mix(stem24,pearl24,ball24);
silk24=mix(silk24,bloom24,ball24);
gloss24=mix(gloss24,.064,ball24);
dew24=mix(dew24,mix(.80,.36,dome24),ball24);
}
}
m.sigmaA=mix(m.sigmaA,(1.9-.8*hearth24)*stem24,share24);
m.albedo=mix(m.albedo,silk24,share24);
m.mfp=mix(m.mfp,mix(vec3(.00116,.00098,.00080),vec3(.00290,.00255,.00210),hearth24),share24);
m.cortex=mix(m.cortex,.165,share24);
m.alpha=mix(m.alpha,gloss24,share24);
m.wet41=mix(m.wet41,dew24,share24);
}
}
m.wet41=clamp(m.wet41,0.,1.); m.nap=clamp(m.nap,0.,1.);
m.cortex=clamp(m.cortex,0.,1.-m.nap); m.mfp=max(m.mfp,vec3(1.e-8));
m.g=clamp(m.g,-.999,.999); m.g2=clamp(m.g2,-.999,.999);
m.phaseMix=clamp(m.phaseMix,0.,1.); m.velvetAlpha=clamp(m.velvetAlpha,.001,1.);
velvet41=clamp(velvet41,0.,1.);
if(velvet41>0.){
float tuft41=restNoise(m.chart*5.7+1.7*m.axis)-.5;
float flock41=restNoise(m.chart*1.49+.22*m.axis)-.5;
m.albedo*=1.-velvet41*(.072-.081*tuft41-.059*flock41);
m.velvetAlpha=.515+.076*tuft41;
m.nap=clamp(m.nap+.106*velvet41,0.,.907);
m.cortex=min(m.cortex,.985-m.nap);
m.napColor=mix(m.napColor,vec3(.53,.67,.96),velvet41*.165);
float felt41=restNoise(m.chart*2.24-1.08*m.axis)-.5;
m.napColor*=1.-velvet41*(.085-.091*felt41-.076*tuft41);
}
m.albedo=calibrated41(m.albedo);
m.napColor=calibrated41(m.napColor);
m.sigmaA=max(m.sigmaA,vec3(.001));
m.cortex=clamp(m.cortex,0.,1.-m.nap);
m.alpha=clamp(m.alpha,.05,.5);
if(m.alpha<=wetAlpha41)m.wet41=0.;
if(furnace41){
m.albedo=vec3(1.);m.napColor=vec3(1.);m.sigmaA=vec3(0.);
m.mfp=vec3(m.mfp.g);
}
return m;
}
float concentrationAt(Tissue m,vec3 at){return 1.;}
const float pileShare=.767, pilePower=3.101, azimuthG=.624;
float pile(float c){return pow(max(0.,1.-c*c),pilePower);}
vec2 radial(vec3 w){return dot(w.xy,w.xy)<1.e-12?vec2(1.,0.):normalize(w.xy);}
float fibreShare41(float mu){return pileShare*pile(mu);}
vec2 napComponents41(vec3 wo, vec3 wi){
float c=clamp(dot(radial(wo),radial(wi)),-1.,1.);
float az=(1.-azimuthG*azimuthG)/(1.+azimuthG*azimuthG+2.*azimuthG*c);
float q=fibreShare41(wo.z);
return vec2(q*az*(pilePower+1.)*pile(wi.z),
(1.-q)*(1.-fibreShare41(wi.z))/(1.-pileShare/(pilePower+1.)));
}
vec3 napTint41(Tissue m,vec3 wo,vec3 wi,vec2 f){
float mu=sqrt(clamp(.5+.5*dot(wo,wi),0.,1.));
vec3 fibre=mix(m.napColor,vec3(1.),pow(1.-mu,5.));
return f.x*fibre+f.y*m.albedo*m.albedo;
}
vec3 napReturn41(Tissue m,vec3 wo,vec3 wi){
return napTint41(m,wo,wi,napComponents41(wo,wi))*(wi.z/PI);
}`,aimStudio:se},{shot:`F05`,specimen:`s10b`,camera:{pose:.5,eye:[-.005,-.006,2.2868032396379223],target:[-.005,-.006,0],up:[0,1,0],fov:10.37446322988113,rollRad:0},angles:{tilt:5,yaw:-27,roll:24},banks:{rimScale:.18,returnScale:3.91,gel:.025,lampScale:.89,bankScale:.847},options:{keyEV:-.04,fill:.65,rimA:.48,rimB:.3,pin:0,reach:0,returnScale:3.9},tissue:`const int aov=0;
const bool gelControl=false,equalRateControl=false,flatControl=false,furnace41=false;
struct Tissue {
vec3 chart,albedo,sigmaA,axis,napColor,mfp;
vec4 geo;
float wet41,eta,alpha,g,g2,phaseMix,cortex,nap,velvetAlpha,axial;
int id,bank;
};
float restNoise(vec3 p) {
vec3 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
const uvec3 K = uvec3(1597334673u, 3812015801u, 2798796415u);
uvec3 lo = uvec3(ivec3(i) + ivec3(65536)) * K, hi = lo + K;
uvec4 h = uvec4(lo.x, hi.x, lo.x, hi.x) ^ uvec4(lo.yy, hi.yy);
uvec4 a = h ^ uvec4(lo.z), b = h ^ uvec4(hi.z);
a ^= a >> 15; a *= 2246822519u; a ^= a >> 13; a *= 3266489917u; a ^= a >> 16;
b ^= b >> 15; b *= 2246822519u; b ^= b >> 13; b *= 3266489917u; b ^= b >> 16;
vec4 near = vec4(a) * (1. / 4294967296.), far = vec4(b) * (1. / 4294967296.);
vec4 x = mix(vec4(near.xz, far.xz), vec4(near.yw, far.yw), u.x);
vec2 y = mix(x.xz, x.yw, u.y);
return mix(y.x, y.y, u.z);
}
float dielectricF(float c,float eta) {
float t2=1.-eta*eta*max(0.,1.-c*c);
if(t2<=0.)return 1.;
float t=sqrt(t2);
float rs=(eta*c-t)/(eta*c+t),rp=(eta*t-c)/(eta*t+c);
return .5*(rs*rs+rp*rp);
}
float maskGel(float c,float alpha) {
return 2.*c/(c+sqrt(alpha*alpha+(1.-alpha*alpha)*c*c));
}
vec3 unOct(vec2 e){
vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));
n.xy+=mix(vec2(1.),vec2(-1.),step(vec2(0.),n.xy))*max(0.,-n.z);
return normalize(n);
}
bool flatStudy(){return equalRateControl && gelControl;}
float microHeight(Tissue m,vec3 c){
float result41;
if(aov==8 && equalRateControl && m.id!=0){result41= m.id==1?-3.:(m.id==2?-2.:-4.);}else{
vec3 q=c*1.09,a=m.axis*.69;
float n=restNoise(q);
float silk=.5*n+.25*(restNoise(q+a)+restNoise(q-a))-.5;
if(m.id!=0){result41= 0.;}else{
result41= .231*silk+.086*(restNoise(1.51*q)-.5);
}}
return result41;
}
const float reliefScale=0.87;
float reliefCap(Tissue m){return .398;}
const float wetAlpha41=.05;
vec3 calibrated41(vec3 p){
float lo=min(p.r,min(p.g,p.b)),hi=max(p.r,max(p.g,p.b));
float scale=min(1.,.93498/max(hi-lo,1.e-6));
return p*scale+clamp(0.,.01501-scale*lo,.94999-scale*hi);
}
Tissue evalTissue(vec3 chart,vec4 dye,vec4 geo,vec4 flow,vec2 profile,int matId){
Tissue m=Tissue(chart,vec3(.5),vec3(0.),unOct(flow.xy),vec3(.5),vec3(.001),geo,
0.,1.375,.2,0.,0.,1.,0.,0.,.5,clamp(4.*fract(profile.x),0.,1.),matId,0);
float bulk=smoothstep(2.,8.,geo.z);
float blueMfp=mix(.00074,.00061,bulk);
m.mfp=blueMfp*vec3(2.51,1.62,1.);
m.g=mix(.645,.66,bulk);
m.g2=mix(-.109,-.095,bulk);
m.phaseMix=mix(.756,.771,bulk);
m.bank=0;m.eta=1.38;
m.albedo=dye.rgb;
m.velvetAlpha=.72;
m.napColor=vec3(.206,.323,1.);
float fluff=restNoise(m.chart*1.17+.42*m.axis)-.5;
float shortPile=smoothstep(.35,.86,dye.b)*smoothstep(.035,.11,dye.g);
m.nap=(.673+.49*fluff)*(1.-.48*shortPile);
m.cortex=.993-m.nap;
if(m.id==0 && dye.b<.35){
float lock=smoothstep(.33,.76,restNoise(m.axis*20.));
float thread=smoothstep(.39,.78,restNoise(m.axis*35.));
float ends=.67*lock+.33*thread;
m.nap=mix(.926,.304,ends);
m.cortex=.992-m.nap-.047*ends*ends;
m.napColor=mix(vec3(.12,.225,.92),vec3(.52,.63,1.),ends);
}
m.sigmaA=vec3(26000.,12200.,490.);
m.alpha=.37;
if(m.id!=0){
m.bank=2;m.eta=1.37;
m.nap=0.;
m.cortex=.137;
m.g=.53;m.g2=-.11;m.phaseMix=.73;
if(m.id==1){
m.mfp=vec3(.00242,.00219,.00198);
float blue=1.-smoothstep(.20,.74,dye.g);
float concentrated=(1.-blue)*(1.-smoothstep(.72,.82,dye.g));
m.sigmaA=mix(vec3(33.,42.,56.)+34.*concentrated,vec3(385.,148.,14.),blue);
m.alpha=.065;
}else if(m.id==2){
m.mfp=vec3(.00158,.00142,.00126);
m.alpha=.2025;
m.sigmaA=vec3(21.)+185.*pow(-log(max(vec3(.006),dye.rgb)),vec3(1.65));
}else{
m.mfp=vec3(.00193,.00171,.00157);
m.alpha=.1225;
float indigo=1.-smoothstep(.07,.37,dye.g);
m.mfp*=mix(.63,1.,indigo);
m.sigmaA=vec3(7.)+(10.+481.*indigo)*pow(-log(max(vec3(.006),dye.rgb)),vec3(1.5));
m.sigmaA.b*=1.-.84*indigo;
m.cortex=mix(.07,.257,indigo);
m.nap=.050*indigo;
m.napColor=vec3(.41,.49,1.);
}
}
if(gelControl && !flatStudy()){
m.g2=m.g;
m.phaseMix=1.;
}
if(equalRateControl && !flatStudy())m.mfp=vec3(m.mfp.g);
float tip41=smoothstep(.60,.97,m.axial);
float velvet41=0.;
m.wet41=0.;
if(m.id==0){
m.nap*=.965;
m.napColor=mix(m.napColor,vec3(.072,.239,.946),.53);
m.albedo=mix(m.albedo,vec3(.016,.039,.432),.68);
float fibre41=restNoise(.84*m.chart+.65*m.axis)-.5;
m.nap=clamp(m.nap+.065*fibre41,0.,.885);
m.napColor*=.937+.119*fibre41;
velvet41=.47;
}else if(m.id==1){
m.cortex=.29;m.alpha=.171;
vec3 ivory41=mix(vec3(.924,.779,.593),vec3(.086,.157,.50),1.-smoothstep(.2,.74,dye.g));
m.albedo=mix(m.albedo,ivory41,.71);m.sigmaA*=vec3(.92,1.,1.04);
m.wet41=.217;
}else if(m.id==2){
vec3 mineral41;
if(dye.g>max(dye.b,dye.r))mineral41=vec3(.307,.56,.307);
else if(dye.r>.7 && dye.b>dye.g)mineral41=vec3(.84,.365,.408);
else if(dye.b>dye.r && dye.b>dye.g)mineral41=vec3(.139,.197,.527);
else if(dye.r>dye.b*1.45)mineral41=vec3(.763,.452,.154);
else mineral41=vec3(.85,.777,.638);
m.albedo=mix(dye.rgb,mineral41,.89);
m.sigmaA=vec3(25.)-log(max(m.albedo,vec3(.01)))*298.;
m.alpha=.077;m.cortex=.251;m.wet41=.79;
}else{
float stem41=smoothstep(.07,.37,dye.g);
m.alpha=.214;m.sigmaA=m.sigmaA*.82+vec3(860.,523.,105.)*stem41;
m.albedo=mix(m.albedo,vec3(.056,.096,.52),.71*stem41);
m.cortex=.21;m.nap=.106;m.napColor=vec3(.335,.45,.924);
}
{
float rear41 = 1.0 - smoothstep(-64.0, -34.0, m.chart.z);
float garden41 = rear41 * smoothstep(43.0, 47.0, m.chart.x);
float tuft41 = rear41 - garden41;
float hub41 = length(m.chart.xy + vec2(41.0, 7.0));
float core41 = rear41 * (1.0 - smoothstep(16.0, 38.0, hub41));
float grain41 = 0.0;
if (tuft41 > 0.0) {
grain41 = tuft41 * (0.5 * restNoise(3.6 * m.chart + vec3(5.0, 1.0, 8.0))
+ 0.4 * restNoise(7.3 * m.chart) - 0.45);
}
if (m.id == 0) {
float body41 = smoothstep(28.0, 70.0, m.geo.z);
float bed41 = rear41 * (1.0 - body41);
float fine41 = bed41 * (1.0 - garden41);
float away41 = m.chart.z + 60.0 * (1.0 - smoothstep(-70.0, -30.0, m.chart.x));
float ground41 = body41 * (1.0 - smoothstep(4.0, 34.0, away41));
float open41 = body41 * (1.0 - ground41);
vec3 lay41 = vec3(0.80, -0.52, 0.30);
float hair41 = restNoise(1.1 * (m.chart - 0.35 * lay41 * dot(m.chart, lay41))) - 0.5;
float lock41 = restNoise(0.517 * m.chart + vec3(17.0, 5.0, 9.0)) - 0.5;
float fluff41 = restNoise(2.4 * m.chart + 0.7 * m.axis) - 0.5;
float pile41 = (hair41 + 0.65 * lock41 + 0.35 * fluff41)
* mix(0.55, 1.0, body41) * mix(1.0, 0.45, fine41) + fine41 * grain41;
vec3 east41 = (m.chart - vec3(45.0, 38.0, 46.0)) / vec3(86.0, 58.0, 56.0);
vec3 west41 = (m.chart - vec3(-88.0, -35.0, 56.0)) / vec3(60.0, 68.0, 52.0);
vec3 south41 = (m.chart - vec3(105.0, -74.0, 28.0)) / vec3(70.0, 46.0, 52.0);
vec3 mantle41 = (m.chart - vec3(-159.0, -25.0, -8.0)) / vec3(46.0, 62.0, 52.0);
vec3 lobe41 = (m.chart - vec3(-60.0, 54.0, -26.0)) / vec3(66.0, 40.0, 52.0);
if (dot(mantle41, mantle41) < dot(lobe41, lobe41)) lobe41 = mantle41;
if (dot(east41, east41) < dot(lobe41, lobe41)) lobe41 = east41;
if (dot(west41, west41) < dot(lobe41, lobe41)) lobe41 = west41;
if (dot(south41, south41) < dot(lobe41, lobe41)) lobe41 = south41;
float rise41 = dot(lobe41, vec3(-0.22, 0.88, 0.18)) / max(length(lobe41), 0.3);
float pad41 = 1.0 - smoothstep(0.95, 1.35, length(west41));
float dome41 = 1.0 - smoothstep(0.95, 1.35, length(east41));
float ombre41 = 2.2 * open41 * (smoothstep(-0.95, 0.15, rise41) - 1.0);
float tone41 = open41 * (0.32 * dome41 - 0.55 * pad41 * (1.0 - 0.9 * smoothstep(0.05, 0.8, rise41)));
vec3 stain41 = (1.0 - 0.34 * ground41)
* exp(0.32 * ombre41 * vec3(0.95, 0.85, 0.30) + 0.40 * tone41 * vec3(0.90, 0.80, 0.25));
vec3 mainCol41 = mix(vec3(0.020, 0.088, 0.62), vec3(0.046, 0.215, 0.88), open41 * dome41);
vec3 baseCol41 = mix(mainCol41, vec3(0.015, 0.036, 0.46), bed41);
vec3 sheenCol41 = mix(vec3(0.18, 0.44, 0.89), vec3(0.16, 0.34, 0.96), bed41);
m.albedo = clamp(baseCol41 * stain41 * exp(0.45 * pile41 * vec3(1.10, 0.90, 0.35)), vec3(0.008), vec3(0.94));
m.napColor = clamp(sheenCol41 * stain41 * exp(0.35 * pile41 * vec3(1.00, 0.85, 0.35)), vec3(0.04), vec3(0.97));
float soft41 = 0.02 * bed41;
m.nap = clamp(mix(0.56, 0.74, bed41) + 0.05 * pile41, 0.0, 0.84 - soft41);
m.cortex = 0.985 - m.nap - soft41;
m.sigmaA = mix(vec3(14000.0, 6800.0, 220.0), vec3(4800.0, 3200.0, 14.0), bed41);
m.mfp *= 1.0 + bed41;
velvet41 = mix(0.45, 0.35, bed41);
if (dye.b < 0.35) {
float tuftLock41 = smoothstep(0.33, 0.76, restNoise(m.axis * 20.0));
float tuftThread41 = smoothstep(0.39, 0.78, restNoise(m.axis * 35.0));
float tuftEnds41 = 0.67 * tuftLock41 + 0.33 * tuftThread41;
m.nap = mix(0.84, 0.56, tuftEnds41);
m.cortex = 0.985 - m.nap - 0.03 * tuftEnds41 * tuftEnds41;
m.napColor = mix(vec3(0.12, 0.24, 0.94), vec3(0.42, 0.56, 1.00), tuftEnds41);
}
} else if (m.id == 1) {
float blue41 = 1.0 - smoothstep(0.20, 0.74, dye.g);
m.albedo = mix(vec3(0.91, 0.86, 0.79), vec3(0.06, 0.18, 0.72), blue41);
m.sigmaA = mix(vec3(8.0, 15.0, 26.0), m.sigmaA, blue41);
m.albedo = mix(m.albedo, vec3(0.04, 0.05, 0.17), core41);
m.sigmaA = mix(m.sigmaA, vec3(2300.0, 2000.0, 950.0), core41);
m.mfp *= 1.3;
m.cortex = 0.32;
m.alpha = mix(0.20, 0.16, blue41);
m.wet41 = mix(0.16, 0.28, blue41);
} else if (m.id == 2) {
float lime41 = smoothstep(0.28, 0.42, dye.r) * smoothstep(0.52, 0.64, dye.g) * (1.0 - smoothstep(0.32, 0.46, dye.b));
float navy41 = (1.0 - smoothstep(0.27, 0.40, dye.b)) * (1.0 - smoothstep(0.10, 0.25, dye.g)) * (1.0 - smoothstep(0.10, 0.25, dye.r));
float pink41 = smoothstep(0.58, 0.76, dye.r) * (1.0 - smoothstep(0.50, 0.64, dye.g));
float leaf41 = smoothstep(0.15, 0.40, dye.g - max(dye.r, dye.b));
vec3 bead41 = mix(dye.rgb, vec3(0.82, 0.78, 0.66), 0.75 * lime41);
bead41 = mix(bead41, mix(vec3(0.62, 0.58, 0.52), vec3(0.13, 0.21, 0.42), smoothstep(0.155, 0.20, dye.b)), 0.8 * navy41);
bead41 = mix(bead41, vec3(0.90, 0.34, 0.09), 0.9 * pink41);
float calm41 = smoothstep(0.30, 0.56, restNoise(0.075 * m.chart + vec3(9.0, 2.0, 6.0)));
bead41 = mix(bead41, vec3(0.44, 0.56, 0.56), 0.92 * leaf41 * calm41);
bead41 = mix(bead41, vec3(0.80, 0.72, 0.62), 0.85 * pink41 * calm41);
bead41 = mix(bead41, vec3(dot(bead41, vec3(0.3, 0.5, 0.2))), 0.08);
m.albedo = max(bead41 * vec3(0.95, 0.93, 0.88), vec3(0.018, 0.020, 0.030));
float cool41 = smoothstep(0.0, 0.12, dye.b - max(dye.r, dye.g));
m.albedo.r = mix(m.albedo.r, min(m.albedo.r, 0.66 * m.albedo.g), cool41);
m.albedo = mix(m.albedo, vec3(0.035, 0.045, 0.17), core41);
m.sigmaA = vec3(25.0) - 298.0 * log(m.albedo);
m.alpha = 0.22;
m.cortex = 0.42;
m.wet41 = 0.15;
} else {
float pale41 = smoothstep(0.27, 0.40, dye.g);
float thick41 = garden41 * smoothstep(1.9, 2.8, m.geo.z) * (1.0 - pale41);
vec3 felt41 = mix(vec3(0.050, 0.115, 0.68), vec3(0.46, 0.58, 0.84), pale41);
felt41 = mix(felt41, vec3(0.038, 0.085, 0.58), thick41) * exp(0.55 * grain41 * vec3(1.15, 0.95, 0.40));
vec3 fuzz41 = mix(vec3(0.28, 0.44, 0.94), vec3(0.64, 0.76, 0.92), pale41);
fuzz41 = mix(fuzz41, vec3(0.18, 0.28, 0.80), thick41) * exp(0.45 * grain41 * vec3(1.05, 0.90, 0.45));
vec3 sink41 = mix(vec3(420.0, 320.0, 65.0), vec3(180.0, 130.0, 40.0), pale41);
float foot41 = (1.0 - rear41) * (1.0 - smoothstep(0.10, 0.24, m.axial));
m.albedo = clamp(mix(vec3(0.62, 0.65, 0.77), felt41, rear41) * (1.0 - 0.12 * foot41), vec3(0.01), vec3(0.94));
m.napColor = clamp(mix(vec3(0.80, 0.86, 0.97), fuzz41, rear41), vec3(0.04), vec3(0.97));
m.sigmaA = mix(vec3(60.0, 52.0, 20.0), sink41, rear41);
m.nap = mix(0.14, mix(0.48, 0.56, thick41), rear41);
m.cortex = mix(0.52, mix(0.36, 0.30, thick41), rear41) * (1.0 - 0.25 * foot41);
m.alpha = mix(0.30, 0.15, foot41);
m.wet41 = 0.55 * foot41;
}
}
m.wet41=clamp(m.wet41,0.,1.); m.nap=clamp(m.nap,0.,1.);
m.cortex=clamp(m.cortex,0.,1.-m.nap); m.mfp=max(m.mfp,vec3(1.e-8));
m.g=clamp(m.g,-.999,.999); m.g2=clamp(m.g2,-.999,.999);
m.phaseMix=clamp(m.phaseMix,0.,1.); m.velvetAlpha=clamp(m.velvetAlpha,.001,1.);
velvet41=clamp(velvet41,0.,1.);
if(velvet41>0.){
float tuft41=restNoise(m.chart*5.7+1.7*m.axis)-.5;
float flock41=restNoise(m.chart*1.49+.22*m.axis)-.5;
m.albedo*=1.-velvet41*(.072-.081*tuft41-.059*flock41);
m.velvetAlpha=.515+.076*tuft41;
m.nap=clamp(m.nap+.106*velvet41,0.,.907);
m.cortex=min(m.cortex,.985-m.nap);
m.napColor=mix(m.napColor,vec3(.53,.67,.96),velvet41*.165);
float felt41=restNoise(m.chart*2.24-1.08*m.axis)-.5;
m.napColor*=1.-velvet41*(.085-.091*felt41-.076*tuft41);
}
m.albedo=calibrated41(m.albedo);
m.napColor=calibrated41(m.napColor);
m.sigmaA=max(m.sigmaA,vec3(.001));
m.cortex=clamp(m.cortex,0.,1.-m.nap);
m.alpha=clamp(m.alpha,.05,.5);
if(m.alpha<=wetAlpha41)m.wet41=0.;
if(furnace41){
m.albedo=vec3(1.);m.napColor=vec3(1.);m.sigmaA=vec3(0.);
m.mfp=vec3(m.mfp.g);
}
return m;
}
float concentrationAt(Tissue m,vec3 at){return 1.;}
const float pileShare=.897, pilePower=3.97, azimuthG=.753;
float pile(float c){return pow(max(0.,1.-c*c),pilePower);}
vec2 radial(vec3 w){return dot(w.xy,w.xy)<1.e-12?vec2(1.,0.):normalize(w.xy);}
float fibreShare41(float mu){return pileShare*pile(mu);}
vec2 napComponents41(vec3 wo, vec3 wi){
float c=clamp(dot(radial(wo),radial(wi)),-1.,1.);
float az=(1.-azimuthG*azimuthG)/(1.+azimuthG*azimuthG+2.*azimuthG*c);
float q=fibreShare41(wo.z);
return vec2(q*az*(pilePower+1.)*pile(wi.z),
(1.-q)*(1.-fibreShare41(wi.z))/(1.-pileShare/(pilePower+1.)));
}
vec3 napTint41(Tissue m,vec3 wo,vec3 wi,vec2 f){
float mu=sqrt(clamp(.5+.5*dot(wo,wi),0.,1.));
vec3 fibre=mix(m.napColor,vec3(1.),pow(1.-mu,5.));
return f.x*fibre+f.y*m.albedo*m.albedo;
}
vec3 napReturn41(Tissue m,vec3 wo,vec3 wi){
return napTint41(m,wo,wi,napComponents41(wo,wi))*(wi.z/PI);
}`,aimStudio:le},{shot:`F06`,specimen:`b10`,camera:{pose:.5084745762711864,eye:[-.001032244661295217,-.00398233039685366,.545809625541888],target:[-.001032244661295217,-.00398233039685366,0],up:[0,1,0],fov:7.672751035769775,rollRad:-.00018405956750038523},angles:{tilt:1,yaw:-6,roll:-2},banks:{rimScale:1,returnScale:.86,gel:.04,lampScale:.94,bankScale:.83},options:{keyEV:-.45,fill:.32,rimA:.36,rimB:.51,grey:.429,lampScale:.91,bankScale:.86,rimScale:1.02,returnScale:1.32,balance:1,pin:148,reach:.565,gel:-.055,bgTint:[1.018,1,.98],backStrip:[.7,.6,.63]},tissue:`const int aov=0;
const bool gelControl=false,equalRateControl=false,flatControl=false,furnace41=false;
struct Tissue {
vec3 chart,albedo,sigmaA,axis,napColor,mfp;
vec4 geo;
float wet41,eta,alpha,g,g2,phaseMix,cortex,nap,velvetAlpha,axial;
int id,bank;
};
float restNoise(vec3 p) {
vec3 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
const uvec3 K = uvec3(1597334673u, 3812015801u, 2798796415u);
uvec3 lo = uvec3(ivec3(i) + ivec3(65536)) * K, hi = lo + K;
uvec4 h = uvec4(lo.x, hi.x, lo.x, hi.x) ^ uvec4(lo.yy, hi.yy);
uvec4 a = h ^ uvec4(lo.z), b = h ^ uvec4(hi.z);
a ^= a >> 15; a *= 2246822519u; a ^= a >> 13; a *= 3266489917u; a ^= a >> 16;
b ^= b >> 15; b *= 2246822519u; b ^= b >> 13; b *= 3266489917u; b ^= b >> 16;
vec4 near = vec4(a) * (1. / 4294967296.), far = vec4(b) * (1. / 4294967296.);
vec4 x = mix(vec4(near.xz, far.xz), vec4(near.yw, far.yw), u.x);
vec2 y = mix(x.xz, x.yw, u.y);
return mix(y.x, y.y, u.z);
}
float dielectricF(float c,float eta) {
float t2=1.-eta*eta*max(0.,1.-c*c);
if(t2<=0.)return 1.;
float t=sqrt(t2);
float rs=(eta*c-t)/(eta*c+t),rp=(eta*t-c)/(eta*t+c);
return .5*(rs*rs+rp*rp);
}
float maskGel(float c,float alpha) {
return 2.*c/(c+sqrt(alpha*alpha+(1.-alpha*alpha)*c*c));
}
vec3 unOct(vec2 e){
vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));
n.xy+=mix(vec2(1.),vec2(-1.),step(vec2(0.),n.xy))*max(0.,-n.z);
return normalize(n);
}
bool flatStudy(){return equalRateControl && gelControl;}
float microHeight(Tissue m,vec3 c){
float result41;
if(aov==8 && equalRateControl && m.id!=0){result41= m.id==1?-3.:-2.;}else{
vec3 q=c*1.29, a=m.axis*.86;
float n=restNoise(q);
float striae=.48*n+.26*(restNoise(q+a)+restNoise(q-a))-.5;
float pores=smoothstep(.47,.88,restNoise(c*1.96+.33*n));
float height=.112*striae-.025*pores;
result41= height*(m.id==0?1.:m.id==1?1.13:.032);
}
return result41;
}
const float reliefScale=0.35;
float reliefCap(Tissue m){return .205;}
const float wetAlpha41=.05;
vec3 calibrated41(vec3 p){
float lo=min(p.r,min(p.g,p.b)),hi=max(p.r,max(p.g,p.b));
float scale=min(1.,.93498/max(hi-lo,1.e-6));
return p*scale+clamp(0.,.01501-scale*lo,.94999-scale*hi);
}
Tissue evalTissue(vec3 chart,vec4 dye,vec4 geo,vec4 flow,vec2 profile,int matId){
Tissue m=Tissue(chart,vec3(.5),vec3(0.),unOct(flow.xy),vec3(.5),vec3(.001),geo,
0.,1.375,.2,0.,0.,1.,0.,0.,.5,clamp(4.*fract(profile.x),0.,1.),matId,0);
float grain=restNoise(m.chart*5.8)-.5;
float bulk=smoothstep(1.1,8.4,geo.z);
float medium=m.id==1?1.:0.;
float apex=smoothstep(.58,.99,m.axial);
float mote=restNoise(m.chart*1.07+.63*m.axis);
float cloud=restNoise(m.chart*.327+.75*m.axis+.49*mote);
float stain=.79+.42*cloud+.24*(mote-.5)+.24*grain;
vec3 pigment=-log(clamp(dye.rgb,.035,.995));
m.bank=m.id;
m.eta=1.375;
m.nap=.022;
m.napColor=vec3(.96,.91,1.);
m.velvetAlpha=.61;
m.alpha=.177+.029*grain+.028*(cloud-.5);
m.cortex=.474+.047*(cloud-.5);
m.g=mix(.666,.697,medium);
m.g2=mix(-.117,-.086,medium);
m.phaseMix=mix(.762,.789,medium);
float blueMfp=mix(.00063,.00092,bulk);
m.mfp=blueMfp*vec3(2.58,1.78,1.);
vec3 load=pigment*stain*(1.24-.37*apex);
float root=1.-smoothstep(.35,.804,m.axial);
float cell=restNoise(m.chart*2.31-1.16*m.axis+.56*cloud);
float filament=smoothstep(.839,.953,cell)*smoothstep(.51,.87,mote);
float flake=smoothstep(.794,.955,restNoise(m.chart*3.61+1.02*m.axis+.37*mote));
load=load*vec3(.805,.885,.925)+vec3(.032,.037,.009);
load+=root*vec3(.315,1.26,1.25)+.047*filament-.012*flake;
load=max(load,vec3(.003));
m.albedo=exp(-load);
m.sigmaA=vec3(18.,21.,35.)+vec3(150.,162.,201.)*load+root*vec3(96.,244.,241.);
float carmine=smoothstep(.35,.74,1.-dye.g)*smoothstep(.25,.56,dye.r-dye.g+.18);
m.cortex=mix(m.cortex,.101,carmine);
m.nap*=1.-.976*carmine;
m.alpha=mix(m.alpha,.064,carmine);
m.albedo*=exp(-vec3(.215,2.45,2.72)*carmine);
m.sigmaA+=vec3(290.,1084.,1320.)*carmine;
if(m.id==1){
float rim=smoothstep(.857,.995,m.axial);
float lemon=.515+.45*cloud+.48*mote+.61*grain;
float stipple=smoothstep(.54,.923,cell+.31*grain);
m.eta=1.32;
m.alpha=.086+.053*grain+.029*stipple;
m.cortex=.133+.164*rim+.37*stipple;
m.nap=.001;
m.albedo=mix(vec3(.422,.161,.002),vec3(.844,.714,.02),apex);
m.albedo=mix(m.albedo,vec3(.989,.914,.783),rim*.77+.185*stipple*apex);
m.sigmaA=mix(vec3(146.,324.,3460.),vec3(65.,78.,1650.),apex)*lemon*(1.-.38*rim-.35*stipple);
m.mfp*=1.28;
m.albedo.b*=.07+.93*rim;
}else if(m.id==2){
m.eta=1.46;
m.alpha=.0501+.004*mote;
m.nap=.001;
m.cortex=.016;
m.albedo=vec3(.003,.002,.339);
m.sigmaA=vec3(12670.,11250.,291.)*(.90+.20*cloud);
m.mfp*=1.92;
}
if(gelControl && !flatStudy()){
m.g2=m.g;
m.phaseMix=1.;
}
if(equalRateControl && !flatStudy())m.mfp=vec3(m.mfp.g);
float tip41=smoothstep(.60,.97,m.axial);
float velvet41=0.;
m.wet41=0.;
if(m.id==0){
float wash41=restNoise(m.chart*.17+.24*m.axis);
m.mfp*=vec3(1.36,1.46,1.55);m.cortex*=.65;
m.sigmaA*=mix(vec3(.89,.87,.842),vec3(.91,.937,.986),wash41);
m.alpha=.105+.019*wash41;m.wet41=.61*tip41;
m.albedo=mix(m.albedo,vec3(.941,.883,.944),.13);
}else if(m.id==1){
m.sigmaA*=vec3(1.14,.88,.66);m.alpha=.059;m.wet41=.11;
}else{
m.alpha=.051;m.wet41=0.;m.cortex=.022;
m.sigmaA*=vec3(1.04,1.,.69);
}
{
if (m.id == 0) {
float f06Patch = restNoise(.58*m.chart + .77*m.axis);
float f06Seed = restNoise(3.84*m.chart + .38*m.axis + .61*f06Patch);
float f06Fleck = restNoise(6.32*m.chart - .73*m.axis + .43*f06Seed);
float f06Pore = smoothstep(.70,.92,f06Seed)*smoothstep(.36,.82,f06Fleck);
float f06Foot = 1. - smoothstep(.31,.84,m.axial);
float f06Cleft = max(f06Foot,.68*smoothstep(.026,.24,m.geo.y));
float f06Thin = 1. - smoothstep(3.1,9.3,m.geo.z);
float f06Cap = tip41*(.63 + .37*f06Thin);
float f06Wax = smoothstep(.19,.57,dye.g);
float f06Lilac = f06Wax*smoothstep(-.065,.085,dye.b-dye.g);
m.sigmaA *= mix(vec3(1.),vec3(.76,.78,.83),f06Cap);
m.sigmaA *= mix(vec3(1.),vec3(.34,.38,.40),f06Cleft);
m.sigmaA *= vec3(1.) + f06Pore*vec3(.18,.28,.16);
m.mfp *= mix(vec3(1.24,1.28,1.32),vec3(1.17,1.20,1.24),f06Cap);
m.phaseMix = mix(m.phaseMix,.789,f06Cap);
m.g = mix(m.g,.689,f06Cap);
m.cortex *= 1. - .225*f06Cap;
m.albedo = mix(m.albedo,vec3(.919,.830,.949),.16*f06Lilac*tip41);
m.albedo = mix(m.albedo,vec3(.925,.760,.790),.28*f06Cleft*f06Wax);
m.albedo *= 1. - .125*f06Pore;
m.napColor = mix(m.napColor,vec3(.947,.757,.730),.44*f06Cleft);
m.alpha = mix(m.alpha,.143 + .030*f06Patch + .027*(f06Fleck-.5)
+ .048*f06Pore - .013*f06Cap,f06Wax);
m.wet41 = tip41*mix(.105,.246,f06Patch)*(1. - .76*f06Pore);
} else if (m.id == 1) {
float f06Lip = smoothstep(.84,.997,m.axial);
float f06Speck = restNoise(2.22*m.chart + .46*m.axis);
m.mfp *= vec3(1.055,1.085,1.025);
m.sigmaA *= mix(vec3(.86,.91,1.01),vec3(.82,.84,.87),f06Lip);
m.albedo = mix(m.albedo,vec3(.935,.829,.517),.14*f06Lip);
m.cortex *= 1. - .12*f06Lip;
m.alpha = .079 + .026*f06Speck - .012*f06Lip;
m.wet41 = .097 + .235*f06Lip;
} else if (m.id == 2) {
float f06Film = restNoise(.41*m.chart - .59*m.axis);
m.sigmaA *= vec3(1.12,.92,.48);
m.mfp *= vec3(1.,1.04,1.18);
m.albedo = vec3(.006,.032,.68);
m.nap = 0.;
m.cortex = .012;
m.alpha = .060 + .009*f06Film;
m.wet41 = .71 + .14*f06Film;
}
}
m.wet41=clamp(m.wet41,0.,1.); m.nap=clamp(m.nap,0.,1.);
m.cortex=clamp(m.cortex,0.,1.-m.nap); m.mfp=max(m.mfp,vec3(1.e-8));
m.g=clamp(m.g,-.999,.999); m.g2=clamp(m.g2,-.999,.999);
m.phaseMix=clamp(m.phaseMix,0.,1.); m.velvetAlpha=clamp(m.velvetAlpha,.001,1.);
velvet41=clamp(velvet41,0.,1.);
if(velvet41>0.){
float tuft41=restNoise(m.chart*5.7+1.7*m.axis)-.5;
float flock41=restNoise(m.chart*1.49+.22*m.axis)-.5;
m.albedo*=1.-velvet41*(.072-.081*tuft41-.059*flock41);
m.velvetAlpha=.515+.076*tuft41;
m.nap=clamp(m.nap+.106*velvet41,0.,.907);
m.cortex=min(m.cortex,.985-m.nap);
m.napColor=mix(m.napColor,vec3(.53,.67,.96),velvet41*.165);
float felt41=restNoise(m.chart*2.24-1.08*m.axis)-.5;
m.napColor*=1.-velvet41*(.085-.091*felt41-.076*tuft41);
}
m.albedo=calibrated41(m.albedo);
m.napColor=calibrated41(m.napColor);
m.sigmaA=max(m.sigmaA,vec3(.001));
m.cortex=clamp(m.cortex,0.,1.-m.nap);
m.alpha=clamp(m.alpha,.05,.5);
if(m.alpha<=wetAlpha41)m.wet41=0.;
if(furnace41){
m.albedo=vec3(1.);m.napColor=vec3(1.);m.sigmaA=vec3(0.);
m.mfp=vec3(m.mfp.g);
}
return m;
}
float concentrationAt(Tissue m,vec3 at){
float stria=dot(at,m.axis);
float n=restNoise(.72*at+.31*stria*m.axis);
float variation=m.id==2?.27:m.id==0?.41:.58;
return 1.+variation*((.65)*(n-.5)+.12*sin(stria*4.1+.62*n));
}
const float pileShare=.767, pilePower=3.101, azimuthG=.624;
float pile(float c){return pow(max(0.,1.-c*c),pilePower);}
vec2 radial(vec3 w){return dot(w.xy,w.xy)<1.e-12?vec2(1.,0.):normalize(w.xy);}
float fibreShare41(float mu){return pileShare*pile(mu);}
vec2 napComponents41(vec3 wo, vec3 wi){
float c=clamp(dot(radial(wo),radial(wi)),-1.,1.);
float az=(1.-azimuthG*azimuthG)/(1.+azimuthG*azimuthG+2.*azimuthG*c);
float q=fibreShare41(wo.z);
return vec2(q*az*(pilePower+1.)*pile(wi.z),
(1.-q)*(1.-fibreShare41(wi.z))/(1.-pileShare/(pilePower+1.)));
}
vec3 napTint41(Tissue m,vec3 wo,vec3 wi,vec2 f){
float mu=sqrt(clamp(.5+.5*dot(wo,wi),0.,1.));
vec3 fibre=mix(m.napColor,vec3(1.),pow(1.-mu,5.));
return f.x*fibre+f.y*m.albedo*m.albedo;
}
vec3 napReturn41(Tissue m,vec3 wo,vec3 wi){
return napTint41(m,wo,wi,napComponents41(wo,wi))*(wi.z/PI);
}`,aimStudio:de},{shot:`F08`,specimen:`b04`,camera:{pose:.5,eye:[0,.00126,.6178848653667596],target:[0,.00126,0],up:[0,1,0],fov:7.782650147192207,rollRad:0},angles:{tilt:3,yaw:14,roll:-5},banks:{rimScale:1.87,returnScale:1.67,gel:-.015,lampScale:.72,bankScale:1.045},options:{keyEV:-.16,fill:.45,rimA:.54,rimB:.66,grey:0,lampScale:.7,bankScale:.98,rimScale:1.2,returnScale:1.42,balance:.56,pin:16,reach:.547,gel:.16,bgTint:[.86,1.15,1.08],backStrip:[.35,.45,.52]},tissue:`const int aov=0;
const bool gelControl=false,equalRateControl=false,flatControl=false,furnace41=false;
struct Tissue {
vec3 chart,albedo,sigmaA,axis,napColor,mfp;
vec4 geo;
float wet41,eta,alpha,g,g2,phaseMix,cortex,nap,velvetAlpha,axial;
int id,bank;
};
float restNoise(vec3 p) {
vec3 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
const uvec3 K = uvec3(1597334673u, 3812015801u, 2798796415u);
uvec3 lo = uvec3(ivec3(i) + ivec3(65536)) * K, hi = lo + K;
uvec4 h = uvec4(lo.x, hi.x, lo.x, hi.x) ^ uvec4(lo.yy, hi.yy);
uvec4 a = h ^ uvec4(lo.z), b = h ^ uvec4(hi.z);
a ^= a >> 15; a *= 2246822519u; a ^= a >> 13; a *= 3266489917u; a ^= a >> 16;
b ^= b >> 15; b *= 2246822519u; b ^= b >> 13; b *= 3266489917u; b ^= b >> 16;
vec4 near = vec4(a) * (1. / 4294967296.), far = vec4(b) * (1. / 4294967296.);
vec4 x = mix(vec4(near.xz, far.xz), vec4(near.yw, far.yw), u.x);
vec2 y = mix(x.xz, x.yw, u.y);
return mix(y.x, y.y, u.z);
}
float dielectricF(float c,float eta) {
float t2=1.-eta*eta*max(0.,1.-c*c);
if(t2<=0.)return 1.;
float t=sqrt(t2);
float rs=(eta*c-t)/(eta*c+t),rp=(eta*t-c)/(eta*t+c);
return .5*(rs*rs+rp*rp);
}
float maskGel(float c,float alpha) {
return 2.*c/(c+sqrt(alpha*alpha+(1.-alpha*alpha)*c*c));
}
vec3 unOct(vec2 e){
vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));
n.xy+=mix(vec2(1.),vec2(-1.),step(vec2(0.),n.xy))*max(0.,-n.z);
return normalize(n);
}
bool flatStudy(){return equalRateControl && gelControl;}
float microHeight(Tissue m,vec3 c){
float result41;
if(aov==8 && equalRateControl && m.id!=0){result41= m.id==1?-3.:-2.;}else{
vec3 q=c*1.49, a=m.axis*.82;
float n=restNoise(q);
float striae=.48*n+.26*(restNoise(q+a)+restNoise(q-a))-.5;
float pores=smoothstep(.47,.88,restNoise(c*1.96+.33*n));
float height=.145*striae-.046*pores;
result41= height*(m.id==0?1.:m.id==1?.365:.118);
}
return result41;
}
const float reliefScale=0.35;
float reliefCap(Tissue m){return .205;}
const float wetAlpha41=.05;
vec3 calibrated41(vec3 p){
float lo=min(p.r,min(p.g,p.b)),hi=max(p.r,max(p.g,p.b));
float scale=min(1.,.93498/max(hi-lo,1.e-6));
return p*scale+clamp(0.,.01501-scale*lo,.94999-scale*hi);
}
Tissue evalTissue(vec3 chart,vec4 dye,vec4 geo,vec4 flow,vec2 profile,int matId){
Tissue m=Tissue(chart,vec3(.5),vec3(0.),unOct(flow.xy),vec3(.5),vec3(.001),geo,
0.,1.375,.2,0.,0.,1.,0.,0.,.5,clamp(4.*fract(profile.x),0.,1.),matId,0);
float grain=restNoise(m.chart*5.3)-.5;
float bulk=smoothstep(1.24,8.85,geo.z);
float wafer=m.id==1?1.:0.;
float moist=clamp(.77*profile.y+.23*(m.id==2?1.:0.),0.,1.);
float mantle=clamp(dye.a,0.,1.);
float pin=smoothstep(.04,.89,dye.r);
float annulus=wafer*smoothstep(.065,.48,m.axial);
bulk=mix(bulk,.355,wafer*.86);
m.bank=0;
m.eta=1.375;
m.nap=.006+.012*mantle+.015*wafer;
m.napColor=vec3(.89,.94,1.);
m.velvetAlpha=.53;
m.alpha=mix(.159-.026*moist,.196,wafer)+.022*grain;
float dorsal=smoothstep(3.,15.,m.chart.y);
m.cortex=.282+.071*mantle+.031*bulk+.129*wafer+.133*dorsal*(1.-wafer);
m.g=mix(.674,.709,moist);
m.g2=mix(-.105,-.065,moist);
m.phaseMix=mix(.79,.767,moist);
float blueMfp=mix(.00046,.00089,bulk);
m.mfp=blueMfp*vec3(2.58,1.78,1.);
float cortexNoise=restNoise(.213*m.chart+.18*m.axis);
float variation=.72+.56*cortexNoise+.11*grain;
float fold=smoothstep(.016,.36,geo.y);
float basal=smoothstep(-3.,27.,-m.chart.y);
float apex=smoothstep(.77,.998,m.axial);
float cell=(.69+.331*bulk+.096*fold+.11*mantle)*(1.-.32*annulus-.073*pin)*variation;
float cream=apex*(.42*wafer+.20*moist);
float stain=(.24+.76*basal)*(.78+.22*bulk)*(1.-.65*apex);
m.sigmaA=vec3(9.,6.,14.)+(vec3(64.,36.,244.)+vec3(56.,14.,-16.)*stain)*cell;
m.albedo=exp(-(vec3(.285,.157,.872)+vec3(.321,.12,-.102)*stain)*cell);
m.albedo*=vec3(.959,.976,.944);
m.sigmaA*=mix(vec3(1.),vec3(.65,.59,.41),cream);
m.albedo=exp(log(m.albedo)*mix(vec3(1.),vec3(.59,.59,.37),cream));
float maturity=smoothstep(-11.5,14.,-m.chart.y+1.1*grain);
float tail=smoothstep(9.,30.,-m.chart.y);
float fleshy=maturity*(.69+.31*variation);
float sheath=pin*(.61*maturity+.39*tail);
m.sigmaA+=fleshy*vec3(248.,147.,413.)+sheath*vec3(1880.,1550.,1740.);
m.albedo*=exp(-fleshy*vec3(.89,.57,1.12)-sheath*vec3(1.22,1.13,1.09));
m.cortex-=.055*maturity;
float joint=1.-smoothstep(.14,.77,m.axial);
float elder=smoothstep(4.,16.,abs(m.chart.x)-17.);
float flank=elder*smoothstep(-23.,-6.,-m.chart.y)*(1.-.63*maturity);
m.sigmaA+=flank*vec3(88.,65.,128.);
m.albedo*=exp(-flank*vec3(.35,.27,.38));
m.albedo*=exp(-wafer*vec3(.097,.12,.144)*(1.-.67*joint));
float basalBloom=smoothstep(7.,26.,-m.chart.y);
m.albedo=exp(log(m.albedo)*mix(vec3(1.),vec3(.91,.82,.93),basalBloom));
m.sigmaA*=mix(vec3(1.),vec3(.87,.74,.94),basalBloom);
float distal=smoothstep(.83,1.,m.axial);
float sheathTone=.66+.46*tail;
m.sigmaA=mix(m.sigmaA,vec3(565.,454.,677.)*sheathTone*(1.-.24*distal),pin);
m.albedo=mix(m.albedo,vec3(.432,.523,.447)*(.778+.095*distal-.275*tail),pin);
m.cortex=mix(m.cortex,.494-.079*tail,pin);
m.alpha=mix(m.alpha,.185,pin);
m.mfp*=1.-.49*pin;
float wetBase=maturity*(1.-pin);
m.sigmaA+=wetBase*vec3(19.,2.,39.);
m.albedo*=exp(-wetBase*vec3(.064,.002,.116));
float wetFilm=wetBase*moist*(.36+.64*apex);
m.sigmaA*=1.-vec3(.15,.107,.276)*wetFilm;
m.albedo=exp(log(m.albedo)*(1.-vec3(.142,.069,.25)*wetFilm));
float leaf=clamp(dye.g,0.,1.);
float sprout=clamp(dye.b,0.,1.);
float pale=sprout*(.22+.78*apex)*(.72+.28*variation);
m.albedo=exp(log(m.albedo)*(1.-vec3(.23,.18,.21)*pale));
m.sigmaA*=1.-vec3(.206,.166,.23)*pale;
m.albedo*=exp(-leaf*vec3(.035,.014,.024)*joint);
float peduncle=smoothstep(1.,12.,m.chart.z)*maturity*pin;
m.sigmaA+=vec3(2590.,2230.,3170.)*peduncle;
m.albedo*=exp(-peduncle*vec3(1.68,1.31,1.91));
m.cortex-=peduncle*.126;
float curl=wetBase*smoothstep(-3.,10.,-m.chart.y)*(1.-.94*tail);
float basalCortex=(.55+.45*bulk)*curl;
m.sigmaA+=vec3(156.,136.,214.)*basalCortex;
m.albedo*=exp(-vec3(.325,.296,.491)*basalCortex);
m.albedo*=exp(-vec3(.009,.0,.061)*wafer);
m.sigmaA+=vec3(3.,0.,20.)*wafer;
float lower=wetBase*smoothstep(-9.,5.,-m.chart.y);
m.albedo*=exp(-lower*vec3(.012,.031,.111));
m.sigmaA+=lower*vec3(5.,8.,31.);
float bead=moist*(1.-pin)*apex*(1.-bulk)*maturity;
m.albedo=exp(log(m.albedo)*(1.-.21*bead));
m.sigmaA*=1.-.27*bead;
if(gelControl && !flatStudy()){
m.g2=m.g;
m.phaseMix=1.;
}
if(equalRateControl && !flatStudy())m.mfp=vec3(m.mfp.g);
float tip41=smoothstep(.60,.97,m.axial);
float velvet41=0.;
m.wet41=0.;
float filament41=smoothstep(.04,.89,dye.r);
float shaft41=smoothstep(.08,.965,m.axial);
float base41=(1.-shaft41)*filament41;
float shade41=smoothstep(-1.,29.,-m.chart.y);
m.mfp*=vec3(1.16,1.15,1.06)*(1.+.36*filament41);
m.sigmaA=mix(m.sigmaA*vec3(.96,1.03,1.29),
mix(vec3(812.,671.,1240.),vec3(215.,161.,437.),shaft41),.77*filament41);
m.albedo=mix(m.albedo,mix(vec3(.087,.152,.044),vec3(.617,.748,.388),shaft41),.79*filament41);
m.sigmaA+=shade41*vec3(282.,216.,445.)+base41*vec3(161.,124.,206.);
m.albedo*=exp(-shade41*vec3(.69,.58,.91));
m.cortex*=.87-.18*filament41;
m.alpha=mix(.158,.089,filament41);
m.wet41=.24*tip41+.14*filament41;
if(m.id==1){
m.sigmaA+=vec3(51.,42.,123.);
m.albedo=mix(m.albedo,vec3(.637,.779,.435),.32);
m.wet41=.218;
}
{
float mottling08 = restNoise(.42 * m.chart + .31 * m.axis) - .5;
float thin08 = 1. - smoothstep(.85, 4.75, m.geo.z);
float low08 = smoothstep(-8., 18., -m.chart.y);
float fluid08 = clamp(.21 + .42 * thin08 + .23 * tip41 + .16 * mottling08, .08, .95);
float density08 = 1. + .24 * mottling08 + .08 * grain;
m.nap = .005;
m.napColor = vec3(.755, .865, .745);
if (m.id == 0) {
vec3 flesh08 = mix(vec3(.395, .645, .250), vec3(.265, .515, .205), low08);
m.albedo = mix(m.albedo, flesh08, .56 + .34 * low08);
m.sigmaA = mix(m.sigmaA, vec3(128., 58., 264.) * density08, .66 + .30 * low08);
m.mfp = mix(m.mfp, vec3(.00228, .00180, .00114), .79);
m.cortex = .305 - .076 * fluid08;
m.alpha = .154 - .040 * fluid08 + .016 * mottling08;
m.wet41 = .19 + .27 * fluid08;
} else if (m.id == 1) {
float leaf08 = smoothstep(.14, .90, dye.g);
float lip08 = leaf08 * thin08;
float dorsal08 = smoothstep(12., 21., m.chart.y) * smoothstep(.52, .72, m.axis.y);
vec3 lime08 = mix(vec3(.62, .75, .56), vec3(.86, .93, .84), leaf08);
m.albedo = mix(m.albedo, lime08, .90) * (1. - .31 * leaf08 * dorsal08);
m.sigmaA = mix(m.sigmaA, mix(vec3(54., 28., 86.), vec3(18., 10., 30.), leaf08)
* density08, .90) * (1. + 1.05 * dorsal08) * (1. - vec3(.05, .05, .08) * lip08);
m.mfp = mix(vec3(.00160, .00140, .00122), vec3(.00235, .00205, .00178), dorsal08)
* (1. + .16 * lip08 + .10 * mottling08);
m.cortex = mix(.570 - .010 * lip08, .345 - .010 * lip08, dorsal08) - .020 * (1. - leaf08);
m.alpha = .175 - .018 * leaf08 + .020 * mottling08;
m.wet41 = .085 + .055 * leaf08 + .025 * lip08 + .025 * mottling08;
} else if (m.id == 2) {
float fan08 = smoothstep(.045, .865, dye.r);
float milk08 = smoothstep(.085, .91, m.axial);
float pearl08 = smoothstep(.77, .99, m.axial);
vec3 vesicle08 = mix(vec3(.325, .568, .215), vec3(.580, .760, .425), fluid08);
vec3 stem08 = mix(vec3(.430, .665, .365), vec3(.725, .860, .680), milk08);
stem08 += vec3(.055, .062, .122) * pearl08;
vec3 dye08 = mix(vesicle08, stem08, fan08);
vec3 berryA08 = mix(vec3(140., 66., 272.), vec3(74., 36., 162.), fluid08);
vec3 fanA08 = mix(vec3(124., 64., 202.), vec3(44., 28., 88.), milk08);
m.albedo = mix(m.albedo, dye08, mix(.56 + .32 * low08, .969, fan08));
m.sigmaA = mix(m.sigmaA, mix(berryA08, fanA08, fan08) * density08,
mix(.705 + .255 * low08, .99, fan08));
m.mfp = mix(vec3(.00165, .00131, .00093),
vec3(.00128, .00110, .00084) * (1. - .225 * pearl08), fan08);
m.cortex = mix(.298 - .068 * fluid08, .238 + .074 * pearl08, fan08);
m.alpha = mix(.146 - .042 * fluid08, .124 - .030 * pearl08, fan08) + .018 * mottling08;
m.wet41 = mix(.282 + .208 * fluid08, .330 + .162 * pearl08, fan08);
}
m.albedo = clamp(m.albedo, vec3(.018), vec3(.944));
}
m.wet41=clamp(m.wet41,0.,1.); m.nap=clamp(m.nap,0.,1.);
m.cortex=clamp(m.cortex,0.,1.-m.nap); m.mfp=max(m.mfp,vec3(1.e-8));
m.g=clamp(m.g,-.999,.999); m.g2=clamp(m.g2,-.999,.999);
m.phaseMix=clamp(m.phaseMix,0.,1.); m.velvetAlpha=clamp(m.velvetAlpha,.001,1.);
velvet41=clamp(velvet41,0.,1.);
if(velvet41>0.){
float tuft41=restNoise(m.chart*5.7+1.7*m.axis)-.5;
float flock41=restNoise(m.chart*1.49+.22*m.axis)-.5;
m.albedo*=1.-velvet41*(.072-.081*tuft41-.059*flock41);
m.velvetAlpha=.515+.076*tuft41;
m.nap=clamp(m.nap+.106*velvet41,0.,.907);
m.cortex=min(m.cortex,.985-m.nap);
m.napColor=mix(m.napColor,vec3(.53,.67,.96),velvet41*.165);
float felt41=restNoise(m.chart*2.24-1.08*m.axis)-.5;
m.napColor*=1.-velvet41*(.085-.091*felt41-.076*tuft41);
}
m.albedo=calibrated41(m.albedo);
m.napColor=calibrated41(m.napColor);
m.sigmaA=max(m.sigmaA,vec3(.001));
m.cortex=clamp(m.cortex,0.,1.-m.nap);
m.alpha=clamp(m.alpha,.05,.5);
if(m.alpha<=wetAlpha41)m.wet41=0.;
if(furnace41){
m.albedo=vec3(1.);m.napColor=vec3(1.);m.sigmaA=vec3(0.);
m.mfp=vec3(m.mfp.g);
}
return m;
}
float concentrationAt(Tissue m,vec3 at){
float stria=dot(at,m.axis);
float n=restNoise(.72*at+.31*stria*m.axis);
float variation=m.id==2?.27:m.id==0?.41:.58;
return 1.+variation*((.57+.20*m.geo.y)*(n-.5)+.12*sin(stria*4.1+.62*at.y));
}
const float pileShare=.767, pilePower=3.101, azimuthG=.624;
float pile(float c){return pow(max(0.,1.-c*c),pilePower);}
vec2 radial(vec3 w){return dot(w.xy,w.xy)<1.e-12?vec2(1.,0.):normalize(w.xy);}
float fibreShare41(float mu){return pileShare*pile(mu);}
vec2 napComponents41(vec3 wo, vec3 wi){
float c=clamp(dot(radial(wo),radial(wi)),-1.,1.);
float az=(1.-azimuthG*azimuthG)/(1.+azimuthG*azimuthG+2.*azimuthG*c);
float q=fibreShare41(wo.z);
return vec2(q*az*(pilePower+1.)*pile(wi.z),
(1.-q)*(1.-fibreShare41(wi.z))/(1.-pileShare/(pilePower+1.)));
}
vec3 napTint41(Tissue m,vec3 wo,vec3 wi,vec2 f){
float mu=sqrt(clamp(.5+.5*dot(wo,wi),0.,1.));
vec3 fibre=mix(m.napColor,vec3(1.),pow(1.-mu,5.));
return f.x*fibre+f.y*m.albedo*m.albedo;
}
vec3 napReturn41(Tissue m,vec3 wo,vec3 wi){
return napTint41(m,wo,wi,napComponents41(wo,wi))*(wi.z/PI);
}`,aimStudio:pe},{shot:`F09`,specimen:`b05`,camera:{pose:.5,eye:[8e-4,0,.5902606984751598],target:[8e-4,0,0],up:[0,1,0],fov:8.128791029373001,rollRad:0},angles:{tilt:3,yaw:-7,roll:-10},banks:{rimScale:1,returnScale:1.04,gel:0,lampScale:.95,bankScale:1.13},options:{keyEV:-.34,fill:.035,rimA:.4,rimB:.55,grey:.435,lampScale:.95,bankScale:1.13,rimScale:1,returnScale:1.45,balance:1,pin:68,reach:.565,gel:0,bgTint:[1.03,1,1.035]},tissue:`const int aov=0;
const bool gelControl=false,equalRateControl=false,flatControl=false,furnace41=false;
struct Tissue {
vec3 chart,albedo,sigmaA,axis,napColor,mfp;
vec4 geo;
float wet41,eta,alpha,g,g2,phaseMix,cortex,nap,velvetAlpha,axial;
int id,bank;
};
float restNoise(vec3 p) {
vec3 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
const uvec3 K = uvec3(1597334673u, 3812015801u, 2798796415u);
uvec3 lo = uvec3(ivec3(i) + ivec3(65536)) * K, hi = lo + K;
uvec4 h = uvec4(lo.x, hi.x, lo.x, hi.x) ^ uvec4(lo.yy, hi.yy);
uvec4 a = h ^ uvec4(lo.z), b = h ^ uvec4(hi.z);
a ^= a >> 15; a *= 2246822519u; a ^= a >> 13; a *= 3266489917u; a ^= a >> 16;
b ^= b >> 15; b *= 2246822519u; b ^= b >> 13; b *= 3266489917u; b ^= b >> 16;
vec4 near = vec4(a) * (1. / 4294967296.), far = vec4(b) * (1. / 4294967296.);
vec4 x = mix(vec4(near.xz, far.xz), vec4(near.yw, far.yw), u.x);
vec2 y = mix(x.xz, x.yw, u.y);
return mix(y.x, y.y, u.z);
}
float dielectricF(float c,float eta) {
float t2=1.-eta*eta*max(0.,1.-c*c);
if(t2<=0.)return 1.;
float t=sqrt(t2);
float rs=(eta*c-t)/(eta*c+t),rp=(eta*t-c)/(eta*t+c);
return .5*(rs*rs+rp*rp);
}
float maskGel(float c,float alpha) {
return 2.*c/(c+sqrt(alpha*alpha+(1.-alpha*alpha)*c*c));
}
vec3 unOct(vec2 e){
vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));
n.xy+=mix(vec2(1.),vec2(-1.),step(vec2(0.),n.xy))*max(0.,-n.z);
return normalize(n);
}
bool flatStudy(){return equalRateControl && gelControl;}
float microHeight(Tissue m,vec3 c){
float result41;
if(aov==8 && equalRateControl && m.id!=0){result41= m.id==1?-3.:(m.id==2?-2.:-4.);}else{
vec3 q=c*1.73,a=m.axis*.69;
float n=restNoise(q);
float silk=.5*n+.25*(restNoise(q+a)+restNoise(q-a))-.5;
result41= .091*silk+.049*(restNoise(2.21*q)-.5);
}
return result41;
}
const float reliefScale=0.49;
float reliefCap(Tissue m){return .205;}
const float wetAlpha41=.05;
vec3 calibrated41(vec3 p){
float lo=min(p.r,min(p.g,p.b)),hi=max(p.r,max(p.g,p.b));
float scale=min(1.,.93498/max(hi-lo,1.e-6));
return p*scale+clamp(0.,.01501-scale*lo,.94999-scale*hi);
}
Tissue evalTissue(vec3 chart,vec4 dye,vec4 geo,vec4 flow,vec2 profile,int matId){
Tissue m=Tissue(chart,vec3(.5),vec3(0.),unOct(flow.xy),vec3(.5),vec3(.001),geo,
0.,1.375,.2,0.,0.,1.,0.,0.,.5,clamp(4.*fract(profile.x),0.,1.),matId,0);
float textureNoise=restNoise(m.chart*2.11+.39*m.axis)-.5;
float bloom=restNoise(.47*m.chart+.18*m.axis)-.5;
float load=1.+.115*bloom+.085*textureNoise;
float lat=360.*profile.y-180.;
float pink=smoothstep(123.,168.,lat);
float violet=1.-smoothstep(-4.,26.,lat);
float bulk=smoothstep(.36,1.65,geo.z);
float blueMfp=mix(.00084,.00118,bulk);
m.mfp=blueMfp*vec3(2.55,1.66,1.);
m.g=mix(.669,.689,bulk);
m.g2=mix(-.108,-.094,bulk);
m.phaseMix=mix(.771,.785,bulk);
m.bank=0;
m.eta=1.335;
if(m.id==1){m.bank=1;m.eta=1.32;}
if(m.id==2 || m.id==3){m.bank=2;m.eta=1.345;}
m.velvetAlpha=.72;
m.napColor=vec3(.94,.935,.877);
m.nap=.002;
m.alpha=.111+.017*textureNoise+.015*bloom;
m.cortex=.247;
m.albedo=pow(clamp(dye.rgb,vec3(.001),vec3(.998)),vec3(load*mix(mix(2.28,.61,pink),.48,violet)));
m.sigmaA=mix(mix(vec3(79.,1830.,1130.),vec3(144.,355.,231.),pink),vec3(208.,462.,228.),violet)*load;
if(gelControl && !flatStudy()){
m.g2=m.g;
m.phaseMix=1.;
}
if(equalRateControl && !flatStudy())m.mfp=vec3(m.mfp.g);
float tip41=smoothstep(.60,.97,m.axial);
float velvet41=0.;
m.wet41=0.;
float dusk41=1.-smoothstep(.12,.285,profile.y);
float lilac41=1.-smoothstep(.57,.82,profile.y);
m.alpha=.132;m.mfp*=1.09;m.cortex*=.95;
m.sigmaA=mix(m.sigmaA*vec3(.95,.68,.63),vec3(346.,499.,198.),lilac41);
m.albedo=mix(m.albedo,vec3(.59,.377,.812),.64*lilac41);
if(m.id==1){
m.albedo=mix(m.albedo,vec3(.949,.355,.276),.65);
m.sigmaA*=vec3(.701,.846,1.03);
}
m.albedo=mix(m.albedo,vec3(.344,.015,.487),dusk41*(.91-.31*tip41));
m.albedo=mix(m.albedo,vec3(.684,.115,.714),dusk41*tip41*.66);
m.sigmaA+=dusk41*vec3(291.,1870.,190.)*(1.-.78*tip41);
float salmon41=smoothstep(.83,.975,profile.y);
m.sigmaA+=salmon41*vec3(0.,49.,257.)+dusk41*vec3(58.,201.,72.);
m.albedo=mix(m.albedo,vec3(.947,.495,.403),.53*salmon41);
velvet41=.06;m.wet41=.21*tip41;
{
float f09Mott=restNoise(.93*m.chart+.21*m.axis)-.5;
float f09U=m.axial+.07*f09Mott;
float f09Rise=smoothstep(.26,.80,f09U);
float f09Tip=smoothstep(.66,.955,f09U);
float f09Dusk=1.-smoothstep(.10,.27,profile.y);
float f09Warm=smoothstep(.485,.545,profile.y);
float f09Top=smoothstep(.775,.86,profile.y);
float f09Cave=smoothstep(.070,.105,profile.y)*(1.-smoothstep(.245,.315,profile.y));
float f09Under=1.-smoothstep(.318,.368,profile.y);
float f09Veil=smoothstep(.392,.462,profile.y);
float f09Deep=1.-smoothstep(.590,.705,profile.y);
float f09Crest=smoothstep(.675,.775,profile.y);
float f09Crown=smoothstep(.945,.996,profile.y);
float f09End=smoothstep(10.,40.,m.chart.x);
float f09Left=(1.-smoothstep(-40.,-24.,m.chart.x))*(1.-f09Crest);
float f09Side=max(f09Left,.75*smoothstep(25.,37.,m.chart.x)*(1.-f09Crest));
vec3 f09FootA=mix(vec3(430.,2900.,1250.),vec3(150.,1750.,700.),f09End);
f09FootA=mix(mix(vec3(230.,1300.,330.),f09FootA,f09Dusk),vec3(42.,3200.,2900.),f09Warm);
vec3 f09FootC=mix(vec3(.21,.020,.090),vec3(.47,.050,.19),f09End);
f09FootC=mix(mix(vec3(.42,.17,.50),f09FootC,f09Dusk),vec3(.86,.022,.020),f09Warm);
vec3 f09MidA=mix(mix(vec3(38.,400.,500.),vec3(122.,1080.,560.),f09Side),vec3(46.,540.,640.),f09Top);
f09MidA=mix(mix(vec3(222.,670.,186.),mix(vec3(330.,780.,215.),vec3(160.,540.,236.),f09End),f09Dusk),f09MidA,f09Warm);
vec3 f09MidC=mix(mix(vec3(.94,.37,.33),vec3(.62,.13,.24),f09Side),vec3(.93,.36,.34),f09Top);
f09MidC=mix(mix(vec3(.58,.40,.77),mix(vec3(.44,.22,.54),vec3(.64,.34,.55),f09End),f09Dusk),f09MidC,f09Warm);
vec3 f09Coral=mix(mix(vec3(38.,214.,274.),vec3(38.,1060.,1120.),f09Deep),vec3(118.,300.,158.),f09Side);
vec3 f09WarmA=mix(mix(f09Coral,vec3(52.,158.,208.),f09Crest),mix(vec3(94.,318.,330.),vec3(196.,196.,168.),f09Crown),f09Top);
vec3 f09Lilac=mix(mix(vec3(106.,218.,120.),vec3(146.,390.,150.),f09Veil),vec3(160.,300.,102.),f09Under);
f09Lilac=mix(f09Lilac,vec3(84.,158.,100.),f09End*(1.-.5*f09Under));
vec3 f09TipA=mix(mix(f09Lilac,mix(vec3(210.,360.,122.),vec3(165.,260.,115.),f09End),f09Dusk),f09WarmA,f09Warm);
f09TipA=mix(f09TipA,vec3(360.,1050.,390.),f09Cave*(1.-.25*f09End));
vec3 f09WarmC=mix(mix(vec3(.94,.64,.60),vec3(.90,.17,.14),f09Deep),vec3(.94,.79,.75),f09Crest);
f09WarmC=mix(f09WarmC,mix(vec3(.91,.62,.60),vec3(.83,.81,.87),f09Crown),f09Top);
f09WarmC=mix(f09WarmC,vec3(.74,.52,.68),.95*f09Side);
vec3 f09TipC=mix(mix(vec3(.72,.62,.86),vec3(.80,.73,.88),f09End),mix(vec3(.65,.48,.78),vec3(.72,.58,.80),f09End),f09Dusk);
f09TipC=mix(mix(f09TipC,f09WarmC,f09Warm),vec3(.34,.16,.38),f09Cave*(1.-.25*f09End));
m.sigmaA=mix(mix(f09FootA,f09MidA,f09Rise),f09TipA,f09Tip)*(1.+.22*f09Mott);
m.albedo=mix(mix(f09FootC,f09MidC,f09Rise),f09TipC,f09Tip);
m.mfp*=mix(vec3(1.),mix(mix(vec3(1.5),vec3(2.2),f09End*(1.-f09Warm)),vec3(.45),f09Left),f09Tip);
m.cortex*=.80-mix(.52,.20,f09Left)*f09Tip;
m.alpha=mix(m.alpha,.19,f09Tip);
m.wet41=.10*f09Tip*(1.-f09Left);
velvet41=.02;
}
m.wet41=clamp(m.wet41,0.,1.); m.nap=clamp(m.nap,0.,1.);
m.cortex=clamp(m.cortex,0.,1.-m.nap); m.mfp=max(m.mfp,vec3(1.e-8));
m.g=clamp(m.g,-.999,.999); m.g2=clamp(m.g2,-.999,.999);
m.phaseMix=clamp(m.phaseMix,0.,1.); m.velvetAlpha=clamp(m.velvetAlpha,.001,1.);
velvet41=clamp(velvet41,0.,1.);
if(velvet41>0.){
float tuft41=restNoise(m.chart*5.7+1.7*m.axis)-.5;
float flock41=restNoise(m.chart*1.49+.22*m.axis)-.5;
m.albedo*=1.-velvet41*(.072-.081*tuft41-.059*flock41);
m.velvetAlpha=.515+.076*tuft41;
m.nap=clamp(m.nap+.106*velvet41,0.,.907);
m.cortex=min(m.cortex,.985-m.nap);
m.napColor=mix(m.napColor,vec3(.53,.67,.96),velvet41*.165);
float felt41=restNoise(m.chart*2.24-1.08*m.axis)-.5;
m.napColor*=1.-velvet41*(.085-.091*felt41-.076*tuft41);
}
m.albedo=calibrated41(m.albedo);
m.napColor=calibrated41(m.napColor);
m.sigmaA=max(m.sigmaA,vec3(.001));
m.cortex=clamp(m.cortex,0.,1.-m.nap);
m.alpha=clamp(m.alpha,.05,.5);
if(m.alpha<=wetAlpha41)m.wet41=0.;
if(furnace41){
m.albedo=vec3(1.);m.napColor=vec3(1.);m.sigmaA=vec3(0.);
m.mfp=vec3(m.mfp.g);
}
return m;
}
float concentrationAt(Tissue m,vec3 at){
float stria=dot(at,m.axis);
float n=restNoise(.72*at+.31*stria*m.axis);
float variation=.127;
return 1.+variation*((.65)*(n-.5)+.12*sin(stria*4.1+.62*n));
}
const float pileShare=.767, pilePower=3.101, azimuthG=.624;
float pile(float c){return pow(max(0.,1.-c*c),pilePower);}
vec2 radial(vec3 w){return dot(w.xy,w.xy)<1.e-12?vec2(1.,0.):normalize(w.xy);}
float fibreShare41(float mu){return pileShare*pile(mu);}
vec2 napComponents41(vec3 wo, vec3 wi){
float c=clamp(dot(radial(wo),radial(wi)),-1.,1.);
float az=(1.-azimuthG*azimuthG)/(1.+azimuthG*azimuthG+2.*azimuthG*c);
float q=fibreShare41(wo.z);
return vec2(q*az*(pilePower+1.)*pile(wi.z),
(1.-q)*(1.-fibreShare41(wi.z))/(1.-pileShare/(pilePower+1.)));
}
vec3 napTint41(Tissue m,vec3 wo,vec3 wi,vec2 f){
float mu=sqrt(clamp(.5+.5*dot(wo,wi),0.,1.));
vec3 fibre=mix(m.napColor,vec3(1.),pow(1.-mu,5.));
return f.x*fibre+f.y*m.albedo*m.albedo;
}
vec3 napReturn41(Tissue m,vec3 wo,vec3 wi){
return napTint41(m,wo,wi,napComponents41(wo,wi))*(wi.z/PI);
}`,aimStudio:he},{shot:`F10`,specimen:`b01c`,camera:{pose:.5084745762711864,eye:[-.00308135593220339,.01411864406779661,.5736459550706912],target:[-.003011864406779661,.01410593220338983,0],up:[0,1,0],fov:7.595086516086233,rollRad:0},angles:{tilt:-3,yaw:9,roll:0},banks:{rimScale:2.28,returnScale:1.64,gel:-.055,lampScale:.67,bankScale:1.45},options:{keyEV:.56,fill:.045,rimA:.78,rimB:1.08,grey:0,lampScale:1.35,bankScale:1.38,rimScale:2.1,returnScale:1.72,balance:.337,pin:76,reach:.565,gel:-.06,bgTint:[1.1,1.12,1.18],backStrip:[2.15,2.1,1.48]},tissue:`const int aov=0;
const bool gelControl=false,equalRateControl=false,flatControl=false,furnace41=false;
struct Tissue {
vec3 chart,albedo,sigmaA,axis,napColor,mfp;
vec4 geo;
float wet41,eta,alpha,g,g2,phaseMix,cortex,nap,velvetAlpha,axial;
int id,bank;
};
float restNoise(vec3 p) {
vec3 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
const uvec3 K = uvec3(1597334673u, 3812015801u, 2798796415u);
uvec3 lo = uvec3(ivec3(i) + ivec3(65536)) * K, hi = lo + K;
uvec4 h = uvec4(lo.x, hi.x, lo.x, hi.x) ^ uvec4(lo.yy, hi.yy);
uvec4 a = h ^ uvec4(lo.z), b = h ^ uvec4(hi.z);
a ^= a >> 15; a *= 2246822519u; a ^= a >> 13; a *= 3266489917u; a ^= a >> 16;
b ^= b >> 15; b *= 2246822519u; b ^= b >> 13; b *= 3266489917u; b ^= b >> 16;
vec4 near = vec4(a) * (1. / 4294967296.), far = vec4(b) * (1. / 4294967296.);
vec4 x = mix(vec4(near.xz, far.xz), vec4(near.yw, far.yw), u.x);
vec2 y = mix(x.xz, x.yw, u.y);
return mix(y.x, y.y, u.z);
}
float dielectricF(float c,float eta) {
float t2=1.-eta*eta*max(0.,1.-c*c);
if(t2<=0.)return 1.;
float t=sqrt(t2);
float rs=(eta*c-t)/(eta*c+t),rp=(eta*t-c)/(eta*t+c);
return .5*(rs*rs+rp*rp);
}
float maskGel(float c,float alpha) {
return 2.*c/(c+sqrt(alpha*alpha+(1.-alpha*alpha)*c*c));
}
vec3 unOct(vec2 e){
vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));
n.xy+=mix(vec2(1.),vec2(-1.),step(vec2(0.),n.xy))*max(0.,-n.z);
return normalize(n);
}
bool flatStudy(){return equalRateControl && gelControl;}
float microHeight(Tissue m,vec3 c){
float result41;
if(aov==8 && equalRateControl && m.id!=0){result41= m.id==1?-3.:(m.id==2?-2.:-4.);}else{
vec3 q=c*1.73,a=m.axis*.69;
float n=restNoise(q);
float silk=.5*n+.25*(restNoise(q+a)+restNoise(q-a))-.5;
result41= .091*silk+.049*(restNoise(2.21*q)-.5);
}
return result41;
}
const float reliefScale=0.55;
float reliefCap(Tissue m){return .205;}
const float wetAlpha41=.05;
vec3 calibrated41(vec3 p){
float lo=min(p.r,min(p.g,p.b)),hi=max(p.r,max(p.g,p.b));
float scale=min(1.,.93498/max(hi-lo,1.e-6));
return p*scale+clamp(0.,.01501-scale*lo,.94999-scale*hi);
}
Tissue evalTissue(vec3 chart,vec4 dye,vec4 geo,vec4 flow,vec2 profile,int matId){
Tissue m=Tissue(chart,vec3(.5),vec3(0.),unOct(flow.xy),vec3(.5),vec3(.001),geo,
0.,1.375,.2,0.,0.,1.,0.,0.,.5,clamp(4.*fract(profile.x),0.,1.),matId,0);
float textureNoise=restNoise(m.chart*2.11+.39*m.axis)-.5;
float bloom=restNoise(.47*m.chart+.18*m.axis)-.5;
float load=1.+.115*bloom+.085*textureNoise;
float mint=clamp(profile.y,0.,1.);
float bulk=smoothstep(.36,1.65,geo.z);
float blueMfp=mix(.00084,.00118,bulk);
m.mfp=blueMfp*vec3(2.50,1.86,1.)*mix(1.,.249,smoothstep(.26,.62,mint));
m.g=mix(.669,.689,bulk);
m.g2=mix(-.108,-.094,bulk);
m.phaseMix=mix(.771,.785,bulk);
m.bank=0;
m.eta=1.335;
if(m.id==1){m.bank=1;m.eta=1.32;}
if(m.id==2 || m.id==3){m.bank=2;m.eta=1.345;}
m.velvetAlpha=.72;
m.napColor=vec3(.94,.935,.877);
m.nap=.008;
m.alpha=mix(.273,.342,clamp(dye.a,0.,1.))+.036*textureNoise+.023*bloom;
m.cortex=mix(.24,.207,clamp(dye.a,0.,1.));
m.albedo=pow(clamp(dye.rgb,vec3(.001),vec3(.998)),vec3(load))*vec3(.938,.914,.95);
float section=smoothstep(.85,3.2,geo.z);
vec3 bulkDensity=mix(vec3(.052,.063,.919),vec3(3.95,4.72,8.95),section);
vec3 density=m.id==3?vec3(.233,.053,.027):(m.bank==2?mix(vec3(.102,.093,.177),vec3(.761,.71,.555),section):bulkDensity);
vec3 film=vec3(1.)+vec3(3.35,.7,0.)*(1.-smoothstep(.57,1.31,geo.z));
if(m.id==3) film.r*=mix(1.13,.46,smoothstep(1.4,2.75,geo.z));
film.b*=mix(1.,mix(.284,1.,smoothstep(.79,1.38,geo.z)),dye.a);
film*=1.+vec3(.53,.54,.21)*dye.a*mint;
m.sigmaA=film*exp(mix(log(vec3(161.,236.,1710.)),log(vec3(65.,40.,145.)),mint))*load*mix(density,mix(vec3(.343,.502,.596),vec3(.073,.088,.209),section),clamp(dye.a,0.,1.));
if(gelControl && !flatStudy()){
m.g2=m.g;
m.phaseMix=1.;
}
if(equalRateControl && !flatStudy())m.mfp=vec3(m.mfp.g);
float tip41=smoothstep(.60,.97,m.axial);
float velvet41=0.;
m.wet41=0.;
float lime41=smoothstep(.18,.76,mint);
float root41=(1.-tip41)*(1.-lime41);
m.sigmaA*=mix(vec3(.86,.78,.96),vec3(.98,1.06,1.03),lime41);
m.sigmaA+=root41*vec3(140.,298.,701.);
m.albedo=mix(m.albedo,vec3(.829,.601,.256),root41*.145);
vec3 cap41=mix(vec3(.948,.926,.726),vec3(.768,.873,.748),lime41);
m.albedo=mix(m.albedo*exp(-root41*vec3(.49,.64,.81)),cap41,.67*tip41);
m.sigmaA.b*=1.-.18*tip41;
m.sigmaA=mix(m.sigmaA,vec3(86.,62.,121.),tip41*lime41*.45);
m.mfp*=mix(vec3(1.12,1.18,1.05),vec3(1.12,1.18,1.09),lime41);
m.cortex*=.87;m.alpha=mix(.171,.059,tip41);m.wet41=.83*tip41;
{
float f10Lime = smoothstep(.16,.74,mint);
float f10Tip = tip41;
float f10Root = (1.-f10Tip)*(1.-.58*f10Lime);
float f10Crev = (1.-smoothstep(.48,1.62,m.geo.z))*(1.-.55*f10Tip);
float f10Grain = restNoise(1.41*m.chart+.27*m.axis);
float f10Core = f10Tip*(1.-.42*f10Lime);
float f10Mint = f10Lime*(.35+.65*(1.-f10Tip));
m.albedo = mix(m.albedo,vec3(.962,.932,.585),.52*f10Core);
m.albedo = mix(m.albedo,vec3(.565,.915,.825),.62*f10Tip*f10Lime);
m.albedo = mix(m.albedo,vec3(.885,.610,.085),.46*f10Root);
m.albedo = mix(m.albedo,vec3(.540,.895,.820),.58*f10Mint*f10Crev);
m.albedo *= 1.-.038*f10Crev;
m.mfp *= mix(vec3(1.08,1.12,1.06),vec3(1.17,1.21,1.13),f10Tip);
m.mfp *= mix(vec3(1.),vec3(1.35,1.75,1.65),f10Mint);
m.sigmaA *= mix(vec3(.68,.78,1.52),vec3(.60,.58,1.08),f10Tip);
m.sigmaA *= mix(vec3(1.),vec3(1.05,.97,1.03),f10Crev);
m.sigmaA.g *= 1.-.08*f10Core;
m.sigmaA *= mix(vec3(1.),vec3(1.52,.56,.42),f10Mint);
if (m.id == 1) {
m.albedo = mix(m.albedo,vec3(.640,.855,.740),.22*f10Mint);
m.sigmaA *= vec3(.97,.91,1.01);
m.mfp *= vec3(1.03,1.07,1.02);
} else if (m.id == 3) {
m.albedo = mix(m.albedo,vec3(.630,.850,.735),.24*f10Mint);
m.sigmaA *= vec3(.96,.90,1.02);
m.mfp *= vec3(1.04,1.08,1.03);
} else if (m.id == 2) {
m.albedo = mix(m.albedo,vec3(.936,.908,.604),.12*f10Core);
m.mfp *= vec3(1.04,1.06,1.03);
}
m.cortex *= 1.-.09*f10Tip;
m.napColor = mix(m.napColor,vec3(.955,.938,.742),.18*f10Core);
m.alpha = mix(m.alpha,.061+.016*(f10Grain-.5),.32*f10Tip);
m.wet41 = mix(m.wet41,.76*f10Tip,.45);
m.g = mix(m.g,.704,.18*f10Tip);
m.phaseMix = mix(m.phaseMix,.791,.14*f10Tip);
}
m.wet41=clamp(m.wet41,0.,1.); m.nap=clamp(m.nap,0.,1.);
m.cortex=clamp(m.cortex,0.,1.-m.nap); m.mfp=max(m.mfp,vec3(1.e-8));
m.g=clamp(m.g,-.999,.999); m.g2=clamp(m.g2,-.999,.999);
m.phaseMix=clamp(m.phaseMix,0.,1.); m.velvetAlpha=clamp(m.velvetAlpha,.001,1.);
velvet41=clamp(velvet41,0.,1.);
if(velvet41>0.){
float tuft41=restNoise(m.chart*5.7+1.7*m.axis)-.5;
float flock41=restNoise(m.chart*1.49+.22*m.axis)-.5;
m.albedo*=1.-velvet41*(.072-.081*tuft41-.059*flock41);
m.velvetAlpha=.515+.076*tuft41;
m.nap=clamp(m.nap+.106*velvet41,0.,.907);
m.cortex=min(m.cortex,.985-m.nap);
m.napColor=mix(m.napColor,vec3(.53,.67,.96),velvet41*.165);
float felt41=restNoise(m.chart*2.24-1.08*m.axis)-.5;
m.napColor*=1.-velvet41*(.085-.091*felt41-.076*tuft41);
}
m.albedo=calibrated41(m.albedo);
m.napColor=calibrated41(m.napColor);
m.sigmaA=max(m.sigmaA,vec3(.001));
m.cortex=clamp(m.cortex,0.,1.-m.nap);
m.alpha=clamp(m.alpha,.05,.5);
if(m.alpha<=wetAlpha41)m.wet41=0.;
if(furnace41){
m.albedo=vec3(1.);m.napColor=vec3(1.);m.sigmaA=vec3(0.);
m.mfp=vec3(m.mfp.g);
}
return m;
}
float concentrationAt(Tissue m,vec3 at){
float stria=dot(at,m.axis);
float n=restNoise(.72*at+.31*stria*m.axis);
float variation=.127;
return 1.+variation*((.65)*(n-.5)+.12*sin(stria*4.1+.62*n));
}
const float pileShare=.767, pilePower=3.101, azimuthG=.624;
float pile(float c){return pow(max(0.,1.-c*c),pilePower);}
vec2 radial(vec3 w){return dot(w.xy,w.xy)<1.e-12?vec2(1.,0.):normalize(w.xy);}
float fibreShare41(float mu){return pileShare*pile(mu);}
vec2 napComponents41(vec3 wo, vec3 wi){
float c=clamp(dot(radial(wo),radial(wi)),-1.,1.);
float az=(1.-azimuthG*azimuthG)/(1.+azimuthG*azimuthG+2.*azimuthG*c);
float q=fibreShare41(wo.z);
return vec2(q*az*(pilePower+1.)*pile(wi.z),
(1.-q)*(1.-fibreShare41(wi.z))/(1.-pileShare/(pilePower+1.)));
}
vec3 napTint41(Tissue m,vec3 wo,vec3 wi,vec2 f){
float mu=sqrt(clamp(.5+.5*dot(wo,wi),0.,1.));
vec3 fibre=mix(m.napColor,vec3(1.),pow(1.-mu,5.));
return f.x*fibre+f.y*m.albedo*m.albedo;
}
vec3 napReturn41(Tissue m,vec3 wo,vec3 wi){
return napTint41(m,wo,wi,napComponents41(wo,wi))*(wi.z/PI);
}`,aimStudio:_e},{shot:`F11`,specimen:`b09b`,camera:{pose:.5,eye:[.001,.00455,.6364858807709547],target:[.001,.00455,0],up:[0,1,0],fov:7.303198689578614,rollRad:0},angles:{tilt:12,yaw:-18,roll:-14},banks:{rimScale:1.23,returnScale:1.25,gel:.075,lampScale:.47,bankScale:1.25},options:{keyEV:-.44,fill:.022,rimA:.19,rimB:.265,grey:.495,lampScale:.52,bankScale:1.1,rimScale:1.15,returnScale:1.18,balance:1,pin:7,reach:.565,gel:.085,bgTint:[.975,1,.975],backStrip:0},tissue:`const int aov=0;
const bool gelControl=false,equalRateControl=false,flatControl=false,furnace41=false;
struct Tissue {
vec3 chart,albedo,sigmaA,axis,napColor,mfp;
vec4 geo;
float wet41,eta,alpha,g,g2,phaseMix,cortex,nap,velvetAlpha,axial;
int id,bank;
};
float restNoise(vec3 p) {
vec3 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
const uvec3 K = uvec3(1597334673u, 3812015801u, 2798796415u);
uvec3 lo = uvec3(ivec3(i) + ivec3(65536)) * K, hi = lo + K;
uvec4 h = uvec4(lo.x, hi.x, lo.x, hi.x) ^ uvec4(lo.yy, hi.yy);
uvec4 a = h ^ uvec4(lo.z), b = h ^ uvec4(hi.z);
a ^= a >> 15; a *= 2246822519u; a ^= a >> 13; a *= 3266489917u; a ^= a >> 16;
b ^= b >> 15; b *= 2246822519u; b ^= b >> 13; b *= 3266489917u; b ^= b >> 16;
vec4 near = vec4(a) * (1. / 4294967296.), far = vec4(b) * (1. / 4294967296.);
vec4 x = mix(vec4(near.xz, far.xz), vec4(near.yw, far.yw), u.x);
vec2 y = mix(x.xz, x.yw, u.y);
return mix(y.x, y.y, u.z);
}
float dielectricF(float c,float eta) {
float t2=1.-eta*eta*max(0.,1.-c*c);
if(t2<=0.)return 1.;
float t=sqrt(t2);
float rs=(eta*c-t)/(eta*c+t),rp=(eta*t-c)/(eta*t+c);
return .5*(rs*rs+rp*rp);
}
float maskGel(float c,float alpha) {
return 2.*c/(c+sqrt(alpha*alpha+(1.-alpha*alpha)*c*c));
}
vec3 unOct(vec2 e){
vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));
n.xy+=mix(vec2(1.),vec2(-1.),step(vec2(0.),n.xy))*max(0.,-n.z);
return normalize(n);
}
bool flatStudy(){return equalRateControl && gelControl;}
float microHeight(Tissue m,vec3 c){
float result41;
if(aov==8 && equalRateControl && m.id!=0){result41= m.id==1?-3.:(m.id==2?-2.:-4.);}else{
vec3 q=c*1.73,a=m.axis*.69;
float n=restNoise(q);
float silk=.5*n+.25*(restNoise(q+a)+restNoise(q-a))-.5;
if(m.id==2){result41= .011*silk+.002*(restNoise(2.34*q)-.5);}else{
if(m.id==1){result41= .023*silk+.006*(restNoise(1.93*q)-.5);}else{
if(m.id==3){result41= .027*silk;}else{
result41= .104*(n-.5)+.054*(restNoise(2.21*q)-.5);
}}}}
return result41;
}
const float reliefScale=0.49;
float reliefCap(Tissue m){return .205;}
const float wetAlpha41=.05;
const float laminaAlpha=0.059;
vec3 calibrated41(vec3 p){
float lo=min(p.r,min(p.g,p.b)),hi=max(p.r,max(p.g,p.b));
float scale=min(1.,.93498/max(hi-lo,1.e-6));
return p*scale+clamp(0.,.01501-scale*lo,.94999-scale*hi);
}
Tissue evalTissue(vec3 chart,vec4 dye,vec4 geo,vec4 flow,vec2 profile,int matId){
Tissue m=Tissue(chart,vec3(.5),vec3(0.),unOct(flow.xy),vec3(.5),vec3(.001),geo,
0.,1.375,.2,0.,0.,1.,0.,0.,.5,clamp(4.*fract(profile.x),0.,1.),matId,0);
float textureNoise=restNoise(m.chart*2.11+.39*m.axis)-.5;
float bloom=restNoise(.47*m.chart+.18*m.axis)-.5;
float load=1.+.258*bloom+.152*textureNoise;
float bulk=smoothstep(.36,1.65,geo.z);
float micro=m.id==2?1.:0.;
float blueMfp=mix(.00047,.00086,bulk);
m.mfp=blueMfp*vec3(2.54,1.64,1.);
m.g=mix(.659,.701,micro);
m.g2=mix(-.128,-.092,micro);
m.phaseMix=mix(.758,.803,micro);
m.bank=0;
m.eta=1.375;
m.velvetAlpha=.69;
m.napColor=vec3(.96,.49,.218);
m.nap=.012;
float lip=smoothstep(.68,.98,m.axial);
m.alpha=.202+.04*textureNoise;
m.cortex=.317;
vec3 pigment=-log(clamp(dye.rgb,.001,.996));
m.albedo=exp(-load*pigment*vec3(.49,.922,1.105));
m.sigmaA=mix(vec3(246.,3540.,5390.),vec3(112.,304.,558.),lip)*load;
if(m.id==1 || m.id==3){
m.bank=1;
m.eta=1.32;
m.alpha=.15+.039*textureNoise;
m.nap=.006;
m.napColor=vec3(.27,.39,.93);
m.cortex=.288;
m.albedo=exp(-load*pigment*vec3(1.15,1.16,.985));
m.sigmaA=mix(vec3(5350.,4710.,1620.),vec3(1300.,1190.,319.),lip)*load;
m.mfp*=.81;
}else if(m.id==2){
m.bank=2;
m.eta=1.355;
m.alpha=.076+.022*textureNoise+.016*bloom;
m.nap=.007;
m.napColor=vec3(.61,.78,1.);
m.cortex=.099;
m.mfp*=11.8;
}
if(gelControl && !flatStudy()){
m.g2=m.g;
m.phaseMix=1.;
}
if(equalRateControl && !flatStudy())m.mfp=vec3(m.mfp.g);
float tip41=smoothstep(.60,.97,m.axial);
float velvet41=0.;
m.wet41=0.;
if(m.id==2){
m.alpha=laminaAlpha;m.mfp*=3.18;m.cortex=.038;m.nap=.003;
m.albedo=vec3(.154,.278,.805);
m.sigmaA=vec3(5960.,5120.,1340.);
m.wet41=0.;
}else if(m.id==0){
m.sigmaA*=vec3(.73,.88,1.01);
m.albedo=mix(m.albedo,vec3(.931,.283,.132),.216);
m.alpha=.083;m.wet41=.32+.32*tip41;
}else{m.alpha=.137;m.sigmaA*=vec3(1.07,1.08,.98);}
{
if (m.id == 2) {
float thin11 = 1.0 - smoothstep(0.30, 0.55, m.geo.z);
float blade11 = smoothstep(0.42, 0.72, profile.y);
float tip11 = smoothstep(0.56, 0.94, m.axial);
float cyan11 = clamp(blade11 + 0.58 * tip11 * (1.0 - 0.55 * blade11), 0.0, 1.0);
float edge11 = thin11 * (0.35 + 0.65 * tip11);
float silk11 = restNoise(1.13 * m.chart + 0.37 * m.axis) - 0.5;
m.albedo = mix(vec3(0.145, 0.195, 0.750), vec3(0.024, 0.340, 0.835), cyan11);
m.sigmaA = mix(vec3(5600.0, 5100.0, 1450.0), vec3(10800.0, 4400.0, 1350.0), cyan11);
m.sigmaA *= mix(vec3(1.0), vec3(0.92, 0.86, 0.86), edge11);
m.mfp *= mix(vec3(1.05, 1.10, 1.15), vec3(1.15, 1.28, 1.38), cyan11);
m.cortex = mix(0.030, 0.022, cyan11);
m.alpha = 0.076 + 0.010 * silk11 - 0.008 * edge11;
m.wet41 = 0.04 + 0.06 * edge11;
m.g = mix(m.g, 0.715, 0.35 * cyan11);
m.phaseMix = mix(m.phaseMix, 0.815, 0.30 * cyan11);
m.nap = 0.003;
} else if (m.id == 0) {
float cav11 = 1.0 - smoothstep(0.52, 1.82, m.geo.z);
float mouth11 = tip41;
float wax11 = restNoise(0.84 * m.chart - 0.29 * m.axis) - 0.5;
m.albedo = mix(m.albedo, vec3(0.920, 0.445, 0.215), 0.36);
m.albedo = mix(m.albedo, vec3(0.915, 0.525, 0.305), 0.36 * cav11);
m.sigmaA *= mix(vec3(0.76, 0.74, 0.98), vec3(0.52, 0.56, 0.80), cav11);
m.mfp *= mix(vec3(1.10, 1.08, 1.02), vec3(1.26, 1.20, 1.10), cav11);
m.cortex *= 1.0 - 0.16 * mouth11;
m.alpha = mix(m.alpha, 0.074 + 0.010 * wax11, 0.48 * mouth11);
m.wet41 = mix(m.wet41, 0.36 + 0.26 * mouth11, 0.55);
m.napColor = mix(m.napColor, vec3(0.940, 0.555, 0.255), 0.32);
m.g = mix(m.g, 0.675, 0.22 * cav11);
} else {
float thin11 = 1.0 - smoothstep(0.45, 1.65, m.geo.z);
float rim11 = smoothstep(0.62, 0.96, m.axial);
float sky11 = rim11 * (0.45 + 0.55 * thin11);
m.albedo = mix(m.albedo, vec3(0.115, 0.225, 0.705), 0.26);
m.albedo = mix(m.albedo, vec3(0.038, 0.385, 0.835), 0.52 * sky11);
m.sigmaA *= mix(vec3(1.02, 0.90, 0.84), vec3(1.45, 0.56, 0.54), sky11);
m.mfp *= mix(vec3(1.03, 1.06, 1.09), vec3(1.10, 1.24, 1.32), sky11);
m.cortex = mix(m.cortex, 0.195, 0.30 * thin11);
m.wet41 = mix(m.wet41, 0.08 + 0.16 * rim11, 0.42);
m.alpha = mix(m.alpha, 0.115, 0.30 * thin11);
}
}
m.wet41=clamp(m.wet41,0.,1.); m.nap=clamp(m.nap,0.,1.);
m.cortex=clamp(m.cortex,0.,1.-m.nap); m.mfp=max(m.mfp,vec3(1.e-8));
m.g=clamp(m.g,-.999,.999); m.g2=clamp(m.g2,-.999,.999);
m.phaseMix=clamp(m.phaseMix,0.,1.); m.velvetAlpha=clamp(m.velvetAlpha,.001,1.);
velvet41=clamp(velvet41,0.,1.);
if(velvet41>0.){
float tuft41=restNoise(m.chart*5.7+1.7*m.axis)-.5;
float flock41=restNoise(m.chart*1.49+.22*m.axis)-.5;
m.albedo*=1.-velvet41*(.072-.081*tuft41-.059*flock41);
m.velvetAlpha=.515+.076*tuft41;
m.nap=clamp(m.nap+.106*velvet41,0.,.907);
m.cortex=min(m.cortex,.985-m.nap);
m.napColor=mix(m.napColor,vec3(.53,.67,.96),velvet41*.165);
float felt41=restNoise(m.chart*2.24-1.08*m.axis)-.5;
m.napColor*=1.-velvet41*(.085-.091*felt41-.076*tuft41);
}
m.albedo=calibrated41(m.albedo);
m.napColor=calibrated41(m.napColor);
m.sigmaA=max(m.sigmaA,vec3(.001));
m.cortex=clamp(m.cortex,0.,1.-m.nap);
m.alpha=clamp(m.alpha,.05,.5);
if(m.alpha<=wetAlpha41)m.wet41=0.;
if(furnace41){
m.albedo=vec3(1.);m.napColor=vec3(1.);m.sigmaA=vec3(0.);
m.mfp=vec3(m.mfp.g);
}
return m;
}
float concentrationAt(Tissue m,vec3 at){
float stria=dot(at,m.axis);
float n=restNoise(.72*at+.31*stria*m.axis);
float variation=m.id==0?.25:.29;
return 1.+variation*((.65)*(n-.5)+.12*sin(stria*4.1+.62*n));
}
const float pileShare=.767, pilePower=3.101, azimuthG=.624;
float pile(float c){return pow(max(0.,1.-c*c),pilePower);}
vec2 radial(vec3 w){return dot(w.xy,w.xy)<1.e-12?vec2(1.,0.):normalize(w.xy);}
float fibreShare41(float mu){return pileShare*pile(mu);}
vec2 napComponents41(vec3 wo, vec3 wi){
float c=clamp(dot(radial(wo),radial(wi)),-1.,1.);
float az=(1.-azimuthG*azimuthG)/(1.+azimuthG*azimuthG+2.*azimuthG*c);
float q=fibreShare41(wo.z);
return vec2(q*az*(pilePower+1.)*pile(wi.z),
(1.-q)*(1.-fibreShare41(wi.z))/(1.-pileShare/(pilePower+1.)));
}
vec3 napTint41(Tissue m,vec3 wo,vec3 wi,vec2 f){
float mu=sqrt(clamp(.5+.5*dot(wo,wi),0.,1.));
vec3 fibre=mix(m.napColor,vec3(1.),pow(1.-mu,5.));
return f.x*fibre+f.y*m.albedo*m.albedo;
}
vec3 napReturn41(Tissue m,vec3 wo,vec3 wi){
return napTint41(m,wo,wi,napComponents41(wo,wi))*(wi.z/PI);
}`,glass:2,aimStudio:ye},{shot:`F12`,specimen:`b02`,camera:{pose:.5084745762711864,eye:[-.0012000000000000001,.0038000000000000004,.6981193282965829],target:[-.0012000000000000001,.0038000000000000004,0],up:[0,1,0],fov:7.473850177305721,rollRad:0},angles:{tilt:3,yaw:-3,roll:0},banks:{rimScale:1,returnScale:1,gel:0,lampScale:1.11,bankScale:1.19},options:{keyEV:-.38,fill:.035,rimA:.45,rimB:1.13,grey:.447,lampScale:1.35,bankScale:1.19,rimScale:1.65,returnScale:1,balance:1,pin:203,reach:0,gel:0,bgTint:[1,1,1],backStrip:[20,20.5,21.5]},tissue:`const int aov=0;
const bool gelControl=false,equalRateControl=false,flatControl=false,furnace41=false;
struct Tissue {
vec3 chart,albedo,sigmaA,axis,napColor,mfp;
vec4 geo;
float wet41,eta,alpha,g,g2,phaseMix,cortex,nap,velvetAlpha,axial;
int id,bank;
};
float restNoise(vec3 p) {
vec3 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
const uvec3 K = uvec3(1597334673u, 3812015801u, 2798796415u);
uvec3 lo = uvec3(ivec3(i) + ivec3(65536)) * K, hi = lo + K;
uvec4 h = uvec4(lo.x, hi.x, lo.x, hi.x) ^ uvec4(lo.yy, hi.yy);
uvec4 a = h ^ uvec4(lo.z), b = h ^ uvec4(hi.z);
a ^= a >> 15; a *= 2246822519u; a ^= a >> 13; a *= 3266489917u; a ^= a >> 16;
b ^= b >> 15; b *= 2246822519u; b ^= b >> 13; b *= 3266489917u; b ^= b >> 16;
vec4 near = vec4(a) * (1. / 4294967296.), far = vec4(b) * (1. / 4294967296.);
vec4 x = mix(vec4(near.xz, far.xz), vec4(near.yw, far.yw), u.x);
vec2 y = mix(x.xz, x.yw, u.y);
return mix(y.x, y.y, u.z);
}
float dielectricF(float c,float eta) {
float t2=1.-eta*eta*max(0.,1.-c*c);
if(t2<=0.)return 1.;
float t=sqrt(t2);
float rs=(eta*c-t)/(eta*c+t),rp=(eta*t-c)/(eta*t+c);
return .5*(rs*rs+rp*rp);
}
float maskGel(float c,float alpha) {
return 2.*c/(c+sqrt(alpha*alpha+(1.-alpha*alpha)*c*c));
}
vec3 unOct(vec2 e){
vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));
n.xy+=mix(vec2(1.),vec2(-1.),step(vec2(0.),n.xy))*max(0.,-n.z);
return normalize(n);
}
bool flatStudy(){return equalRateControl && gelControl;}
float microHeight(Tissue m,vec3 c){
float result41;
if(aov==8 && equalRateControl && m.id!=0){result41= m.id==1?-3.:(m.id==2?-2.:-4.);}else{
vec3 q=c*1.73,a=m.axis*.69;
float n=restNoise(q);
float silk=.5*n+.25*(restNoise(q+a)+restNoise(q-a))-.5;
if(m.id==2){result41= .016*silk+.004*(restNoise(2.34*q)-.5);}else{
if(m.id==1){result41= .023*silk+.006*(restNoise(1.93*q)-.5);}else{
result41= (m.id==3?.009:.012)*(n-.5);
}}}
return result41;
}
const float reliefScale=0.49;
float reliefCap(Tissue m){return .205;}
const float wetAlpha41=.05;
vec3 calibrated41(vec3 p){
float lo=min(p.r,min(p.g,p.b)),hi=max(p.r,max(p.g,p.b));
float scale=min(1.,.93498/max(hi-lo,1.e-6));
return p*scale+clamp(0.,.01501-scale*lo,.94999-scale*hi);
}
Tissue evalTissue(vec3 chart,vec4 dye,vec4 geo,vec4 flow,vec2 profile,int matId){
Tissue m=Tissue(chart,vec3(.5),vec3(0.),unOct(flow.xy),vec3(.5),vec3(.001),geo,
0.,1.375,.2,0.,0.,1.,0.,0.,.5,clamp(4.*fract(profile.x),0.,1.),matId,0);
float textureNoise=restNoise(m.chart*2.11+.39*m.axis)-.5;
float bloom=restNoise(.47*m.chart+.18*m.axis)-.5;
float load=1.+.058*bloom+.023*textureNoise;
float bulk=smoothstep(1.1,5.6,geo.z);
float micro=m.id==1?1.:0.;
float blueMfp=mix(.000786,.001086,bulk);
m.mfp=blueMfp*vec3(2.54,1.64,1.);
m.g=mix(.659,.682,micro);
m.g2=mix(-.128,-.092,micro);
m.phaseMix=mix(.758,.741,micro);
m.bank=0;
m.eta=1.375;
m.velvetAlpha=.69;
m.napColor=vec3(.91,.85,.96);
m.nap=.016;
vec3 pigment=-log(clamp(dye.rgb,.001,.996));
m.alpha=.241+.012*textureNoise;
m.cortex=.229;
m.albedo=exp(-load*pigment*vec3(1.6,2.32,1.214));
m.sigmaA=mix(vec3(150.,355.,108.),vec3(70.,93.,62.),smoothstep(.79,.987,m.axial))*load;
m.mfp=mix(m.mfp,vec3(m.mfp.g),.437);
if(m.id==1){
m.bank=1;
m.eta=1.32;
m.alpha=.319+.027*textureNoise;
m.nap=.019;
m.napColor=vec3(.41,.35,.92);
m.cortex=.704;
m.albedo=exp(-load*pigment*vec3(1.124,1.159,1.033));
m.sigmaA=mix(vec3(1540.,1610.,473.),vec3(1810.,591.,328.),profile.y)*load;
float tender=smoothstep(.107,.415,dye.r);
m.sigmaA*=mix(1.,.132,tender);
m.albedo=mix(m.albedo,pow(dye.rgb,vec3(.616,.556,.755)),tender);
m.cortex+=.181*tender;
m.mfp*=.41;
}else if(m.id==2){
m.bank=0;
m.eta=1.375;
m.alpha=.216+.022*textureNoise;
m.nap=.007;
m.napColor=vec3(.88,.93,.59);
float rind=smoothstep(1.64,2.78,geo.z)*(1.-smoothstep(.83,.966,dye.g));
m.cortex=.668+.255*smoothstep(.858,.97,dye.g)-.127*rind;
m.albedo=exp(-pigment*vec3(.873,.848,1.054)*load);
m.sigmaA=vec3(67.,41.,639.)*load*(1.+.88*rind)*(1.-.19*smoothstep(.872,.963,dye.g));
m.mfp*=.67;
}else if(m.id==3){
m.bank=2;
m.eta=1.405;
m.alpha=.189+.022*textureNoise;
m.nap=.005;
m.cortex=.267;
m.albedo=exp(-pigment*vec3(.79,.74,.92)*load);
m.sigmaA=vec3(171.,198.,1120.)*load;
m.mfp*=1.19;
}
if(gelControl && !flatStudy()){
m.g2=m.g;
m.phaseMix=1.;
}
if(equalRateControl && !flatStudy())m.mfp=vec3(m.mfp.g);
float tip41=smoothstep(.60,.97,m.axial);
float velvet41=0.;
m.wet41=0.;
if(m.id==0){
m.sigmaA*=vec3(1.59,1.54,1.31);m.alpha=.097;m.mfp*=1.11;m.cortex*=.93;
m.wet41=.38+.36*tip41;
}else if(m.id==1||m.id==2){m.cortex*=.79;m.sigmaA*=.89;m.wet41=.53*tip41;}
{
if(m.id==0){
float f12Tip=smoothstep(1.1,3.3,m.geo.x*m.geo.z);
float f12Core=(1.-f12Tip)*smoothstep(.960,.993,m.axial);
float f12Body=smoothstep(.72,.965,m.axial);
float f12Hue=restNoise(.052*m.chart+vec3(3.1,7.7,1.9));
vec3 f12Dye=mix(mix(vec3(196.,485.,160.),vec3(38.,122.,42.),f12Body),vec3(106.,365.,90.),f12Core);
vec3 f12Skin=mix(mix(vec3(.525,.325,.680),vec3(.832,.630,.878),f12Body),vec3(.615,.378,.764),f12Core);
m.sigmaA=mix(f12Dye,vec3(66.,210.,60.),f12Tip)*load*mix(vec3(1.62,1.72,1.04),vec3(.46,.46,.92),f12Hue);
m.albedo=mix(f12Skin,vec3(.742,.545,.824),f12Tip);
m.mfp=mix(vec3(.0046,.0043,.0041),vec3(.0086,.0080,.0076),f12Body);
m.nap=mix(mix(mix(.16,.58,f12Body),.54,f12Core),.77,f12Tip);m.cortex=.02;
m.napColor=mix(vec3(.90,.83,.90),vec3(.948,.930,.930),f12Body);
m.alpha=.115;m.wet41=mix(.58,.86,tip41);
}else if(m.id==1){
float f12Aqua=smoothstep(.07,.28,dye.g)*(1.-smoothstep(.18,.45,dye.r));
float f12Pale=smoothstep(.12,.42,dye.r);
float f12Rise=smoothstep(.02,.55,m.axial),f12Mouth=smoothstep(.72,1.,m.axial);
float f12Vein=restNoise(.31*m.chart+vec3(5.3,1.7,2.9));
vec3 f12Wall=mix(mix(vec3(.285,.232,.87),vec3(.060,.49,.80),f12Aqua),vec3(.45,.43,.945),f12Pale);
vec3 f12Floor=f12Wall*mix(vec3(.42,.45,.56),vec3(.78,.60,.76),f12Vein);
m.albedo=mix(mix(f12Floor,f12Wall,f12Rise),vec3(.50,.50,.945),.27*f12Mouth);
m.sigmaA=mix(mix(vec3(420.,490.,85.),vec3(600.,170.,72.),f12Aqua),vec3(190.,205.,40.),f12Pale)*load*mix(2.25,1.05,f12Rise);
m.mfp=vec3(.00160,.00148,.0014);
m.nap=.04;m.cortex=.64;m.napColor=vec3(.55,.54,.945);
m.alpha=.15;m.wet41=.34+.36*tip41;
}else if(m.id==2){
float f12Head=smoothstep(.38,.90,m.axial);
m.albedo=mix(vec3(.300,.330,.035),vec3(.880,.890,.085),f12Head);
m.sigmaA=mix(vec3(145.,115.,1350.),vec3(26.,30.,980.),f12Head)*load;
m.mfp=vec3(.00275,.0025,.00225);
m.nap=.03;m.cortex=.56;m.napColor=vec3(.945,.92,.52);
m.alpha=.12;m.wet41=.46+.32*tip41;
}else{
m.albedo=vec3(.880,.815,.066);m.sigmaA=vec3(60.,86.,1350.)*load;
m.cortex=.40;m.alpha=.12;m.wet41=.45;
}
}
m.wet41=clamp(m.wet41,0.,1.); m.nap=clamp(m.nap,0.,1.);
m.cortex=clamp(m.cortex,0.,1.-m.nap); m.mfp=max(m.mfp,vec3(1.e-8));
m.g=clamp(m.g,-.999,.999); m.g2=clamp(m.g2,-.999,.999);
m.phaseMix=clamp(m.phaseMix,0.,1.); m.velvetAlpha=clamp(m.velvetAlpha,.001,1.);
velvet41=clamp(velvet41,0.,1.);
if(velvet41>0.){
float tuft41=restNoise(m.chart*5.7+1.7*m.axis)-.5;
float flock41=restNoise(m.chart*1.49+.22*m.axis)-.5;
m.albedo*=1.-velvet41*(.072-.081*tuft41-.059*flock41);
m.velvetAlpha=.515+.076*tuft41;
m.nap=clamp(m.nap+.106*velvet41,0.,.907);
m.cortex=min(m.cortex,.985-m.nap);
m.napColor=mix(m.napColor,vec3(.53,.67,.96),velvet41*.165);
float felt41=restNoise(m.chart*2.24-1.08*m.axis)-.5;
m.napColor*=1.-velvet41*(.085-.091*felt41-.076*tuft41);
}
m.albedo=calibrated41(m.albedo);
m.napColor=calibrated41(m.napColor);
m.sigmaA=max(m.sigmaA,vec3(.001));
m.cortex=clamp(m.cortex,0.,1.-m.nap);
m.alpha=clamp(m.alpha,.05,.5);
if(m.alpha<=wetAlpha41)m.wet41=0.;
if(furnace41){
m.albedo=vec3(1.);m.napColor=vec3(1.);m.sigmaA=vec3(0.);
m.mfp=vec3(m.mfp.g);
}
return m;
}
float concentrationAt(Tissue m,vec3 at){
float stria=dot(at,m.axis);
float n=restNoise(.72*at+.31*stria*m.axis);
float variation=m.id==2?.17:m.id==0?.25:.29;
return 1.+variation*((.65)*(n-.5)+.12*sin(stria*4.1+.62*n));
}
const float pileShare=.767, pilePower=3.101, azimuthG=.624;
float pile(float c){return pow(max(0.,1.-c*c),pilePower);}
vec2 radial(vec3 w){return dot(w.xy,w.xy)<1.e-12?vec2(1.,0.):normalize(w.xy);}
float fibreShare41(float mu){return pileShare*pile(mu);}
vec2 napComponents41(vec3 wo, vec3 wi){
float c=clamp(dot(radial(wo),radial(wi)),-1.,1.);
float az=(1.-azimuthG*azimuthG)/(1.+azimuthG*azimuthG+2.*azimuthG*c);
float q=fibreShare41(wo.z);
return vec2(q*az*(pilePower+1.)*pile(wi.z),
(1.-q)*(1.-fibreShare41(wi.z))/(1.-pileShare/(pilePower+1.)));
}
vec3 napTint41(Tissue m,vec3 wo,vec3 wi,vec2 f){
float mu=sqrt(clamp(.5+.5*dot(wo,wi),0.,1.));
vec3 fibre=mix(m.napColor,vec3(1.),pow(1.-mu,5.));
return f.x*fibre+f.y*m.albedo*m.albedo;
}
vec3 napReturn41(Tissue m,vec3 wo,vec3 wi){
return napTint41(m,wo,wi,napComponents41(wo,wi))*(wi.z/PI);
}`,aimStudio:xe},{shot:`F13`,specimen:`b07b`,camera:{pose:.5,eye:[.001,.00019999999999999998,.6980976013234077],target:[.001,.00019999999999999998,0],up:[0,1,0],fov:7.218672338236654,rollRad:0},angles:{tilt:0,yaw:0,roll:0},banks:{rimScale:1,returnScale:1.01,gel:0,lampScale:.83,bankScale:1.02},options:{keyEV:.28,balance:.65,fill:.35,rimA:6.7,rimB:6.2,pin:280,grey:0,reach:.565,bankScale:1.02,lampScale:.83,rimScale:1,returnScale:1.01,gel:0,bgTint:[.74,.8,.79]},tissue:`const int aov=0;
const bool gelControl=false,equalRateControl=false,flatControl=false,furnace41=false;
struct Tissue {
vec3 chart,albedo,sigmaA,axis,napColor,mfp;
vec4 geo;
float wet41,eta,alpha,g,g2,phaseMix,cortex,nap,velvetAlpha,axial;
int id,bank;
};
float restNoise(vec3 p) {
vec3 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
const uvec3 K = uvec3(1597334673u, 3812015801u, 2798796415u);
uvec3 lo = uvec3(ivec3(i) + ivec3(65536)) * K, hi = lo + K;
uvec4 h = uvec4(lo.x, hi.x, lo.x, hi.x) ^ uvec4(lo.yy, hi.yy);
uvec4 a = h ^ uvec4(lo.z), b = h ^ uvec4(hi.z);
a ^= a >> 15; a *= 2246822519u; a ^= a >> 13; a *= 3266489917u; a ^= a >> 16;
b ^= b >> 15; b *= 2246822519u; b ^= b >> 13; b *= 3266489917u; b ^= b >> 16;
vec4 near = vec4(a) * (1. / 4294967296.), far = vec4(b) * (1. / 4294967296.);
vec4 x = mix(vec4(near.xz, far.xz), vec4(near.yw, far.yw), u.x);
vec2 y = mix(x.xz, x.yw, u.y);
return mix(y.x, y.y, u.z);
}
float dielectricF(float c,float eta) {
float t2=1.-eta*eta*max(0.,1.-c*c);
if(t2<=0.)return 1.;
float t=sqrt(t2);
float rs=(eta*c-t)/(eta*c+t),rp=(eta*t-c)/(eta*t+c);
return .5*(rs*rs+rp*rp);
}
float maskGel(float c,float alpha) {
return 2.*c/(c+sqrt(alpha*alpha+(1.-alpha*alpha)*c*c));
}
vec3 unOct(vec2 e){
vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));
n.xy+=mix(vec2(1.),vec2(-1.),step(vec2(0.),n.xy))*max(0.,-n.z);
return normalize(n);
}
bool flatStudy(){return equalRateControl && gelControl;}
float microHeight(Tissue m,vec3 c){
float result41;
if(aov==8 && equalRateControl && m.id!=0){result41= m.id==1?-3.:(m.id==2?-2.:-4.);}else{
vec3 q=c*1.73,a=m.axis*.69;
float n=restNoise(q);
float silk=.5*n+.25*(restNoise(q+a)+restNoise(q-a))-.5;
if(m.id==2){result41= .068*silk+.022*(restNoise(2.34*q)-.5);}else{
if(m.id==1){result41= .036*silk+.0104*(restNoise(1.93*q)-.5);}else{
result41= (m.id==3?.0096:.012)*(n-.5);
}}}
return result41;
}
const float reliefScale=0.49;
float reliefCap(Tissue m){return .205;}
const float wetAlpha41=.05;
vec3 calibrated41(vec3 p){
float lo=min(p.r,min(p.g,p.b)),hi=max(p.r,max(p.g,p.b));
float scale=min(1.,.93498/max(hi-lo,1.e-6));
return p*scale+clamp(0.,.01501-scale*lo,.94999-scale*hi);
}
Tissue evalTissue(vec3 chart,vec4 dye,vec4 geo,vec4 flow,vec2 profile,int matId){
Tissue m=Tissue(chart,vec3(.5),vec3(0.),unOct(flow.xy),vec3(.5),vec3(.001),geo,
0.,1.375,.2,0.,0.,1.,0.,0.,.5,clamp(4.*fract(profile.x),0.,1.),matId,0);
float textureNoise=restNoise(m.chart*2.11+.39*m.axis)-.5;
float bloom=restNoise(.47*m.chart+.18*m.axis)-.5;
float load=1.+.10*bloom+.074*textureNoise;
float bulk=smoothstep(1.1,6.8,geo.z);
float peach=m.id==1?1.:0.;
float blueMfp=mix(.000391,.000572,bulk);
m.mfp=blueMfp*vec3(2.54,1.64,1.);
m.g=mix(.659,.692,peach);
m.g2=mix(-.128,-.087,peach);
m.phaseMix=mix(.758,.781,peach);
m.bank=0;
m.eta=1.375;
m.velvetAlpha=.69;
m.napColor=vec3(.89,.85,.91);
m.nap=.00035;
vec3 pigment=-log(clamp(dye.rgb,.001,.996));
float berry=smoothstep(.093,.915,profile.y);
load*=m.id==0?1.+.051*(1.-berry):1.;
m.alpha=.281-.028*berry+.016*textureNoise;
m.cortex=.668-.378*berry;
m.albedo=exp(-load*pigment*mix(vec3(1.136,1.70,1.09),vec3(1.032,.773,.814),berry));
m.sigmaA=mix(vec3(64.,4580.,1240.),vec3(62.,1094.,967.),berry)*load;
float maturity=smoothstep(16.,53.,geo.z);
m.sigmaA*=mix(vec3(1.),vec3(1.075,1.31,1.35),berry*maturity);
m.albedo*=exp(-berry*maturity*vec3(.028,.123,.142));
m.mfp*=1.42;
if(m.id==1){
m.bank=1;
m.eta=1.32;
m.alpha=.122+.032*textureNoise;
float ripe=smoothstep(.412,.775,dye.g);
m.cortex=.317-.076*ripe+.022*bloom;
m.albedo=exp(-pigment*mix(vec3(.74,1.045,1.00),vec3(1.97,2.291,1.631),ripe)*load);
m.sigmaA=(mix(vec3(22.,36.,44.),vec3(92.,115.,129.),ripe)+pigment*mix(vec3(75.,185.,165.),vec3(109.,308.,218.),ripe))*load;
float terminal=smoothstep(.19,.82,m.axial);
m.mfp=mix(m.mfp,vec3(m.mfp.g),.73+.235*terminal)*1.96;
}else if(m.id==2){
m.bank=0;
m.eta=1.375;
m.alpha=.481+.024*textureNoise;
m.nap=.149;
m.napColor=vec3(.465,.52,.628);
m.velvetAlpha=.78;
m.cortex=.813;
m.albedo=pow(max(dye.rgb,vec3(.0001)),vec3(.87,1.28,.916));
m.sigmaA=vec3(1823.,2292.,1471.)*load;
m.mfp*=.71;
}else if(m.id==3){
m.bank=2;
m.eta=1.62;
m.alpha=.0516+.003*textureNoise;
m.cortex=.062;
m.nap=.001;
m.albedo=exp(-pigment*vec3(.90,.94,1.13)*load);
m.sigmaA=mix(vec3(118.,18.,29.),vec3(163.,31.,43.),bulk)*load*(1.+.24*bloom);
m.mfp=mix(m.mfp,vec3(m.mfp.g),.871)*mix(12.1,7.6,bulk);
m.g=.738;
m.phaseMix=.819;
}
if(gelControl && !flatStudy()){
m.g2=m.g;
m.phaseMix=1.;
}
if(equalRateControl && !flatStudy())m.mfp=vec3(m.mfp.g);
float tip41=smoothstep(.60,.97,m.axial);
float velvet41=0.;
m.wet41=0.;
if(m.id==0){
float pearl41=smoothstep(.12,.83,profile.y);
m.mfp*=vec3(1.4,1.53,1.56);
m.sigmaA*=mix(vec3(.52,.31,.44),vec3(.91,.82,.83),pearl41);
m.cortex*=.62;m.alpha=mix(.167,.108,pearl41);m.wet41=pearl41*.35;
m.albedo=mix(m.albedo,vec3(.916,.067,.097),.17);
}else if(m.id==2){velvet41=.34;m.albedo=max(m.albedo,vec3(.008,.007,.013));}
else if(m.id==3){m.alpha=.128;m.wet41=.26;m.sigmaA*=.82;}
else if(m.id==1){m.sigmaA*=vec3(1.12,1.29,1.36);m.albedo*=vec3(.946,.937,.921);}
{
if (m.id == 0) {
float f13Skin = smoothstep(.0,.10,profile.y);
float f13Bead = smoothstep(.22,.92,profile.y);
float f13Low = 1. - smoothstep(-42.,16.,m.chart.y);
float f13Vein = restNoise(.36*m.chart + .52*m.axis) - .5;
float f13Mottle = restNoise(2.7*m.chart - .40*m.axis) - .5;
float f13Side = smoothstep(-22.5,-7.5,m.chart.x);
float f13Right = smoothstep(8.,32.,m.chart.x);
float f13Wing = smoothstep(-6.,1.,1.45*m.chart.x + m.chart.y - .35*m.chart.z - 34.4);
float f13Dusk = 1. - smoothstep(-20.,4.,m.chart.y);
float f13Ripe = f13Side*(1. - .55*f13Right - .35*smoothstep(22.,33.,m.chart.x))*(1. - .60*smoothstep(0.,14.,m.chart.y))*(1. - f13Wing);
float f13Deep = (1. - smoothstep(-19.,-3.,m.chart.y))*smoothstep(-25.,-13.,m.chart.x)*(1. - .12*f13Right)*(1. - f13Wing);
float f13Glow = clamp(smoothstep(-6.,14.,m.chart.y) + .55*f13Right,0.,1.);
float f13Sink = 1. - smoothstep(-36.,-12.,m.chart.y);
float f13Edge = smoothstep(18.,29.,abs(m.chart.x - 1.))*(1. - smoothstep(-20.,-8.,m.chart.y));
vec3 f13Body = mix(mix(vec3(12.,3000.,3400.),vec3(46.,3300.,3700.),f13Low),vec3(42.,1500.,3200.),f13Edge);
vec3 f13Gap = mix(mix(vec3(30.,1100.,1250.),vec3(mix(56.,42.,f13Glow),1900.,2200.),.45*f13Side),vec3(72.,2200.,2500.),.45*f13Deep);
f13Gap = mix(f13Gap,vec3(22.,440.,500.),f13Wing);
vec3 f13Dew = mix(mix(vec3(20.,165.,185.),vec3(26.,280.,310.),f13Dusk),vec3(12.,85.,98.),f13Wing);
f13Dew = mix(mix(f13Dew,vec3(34.,520.,590.),.55*f13Ripe),vec3(48.,1150.,1300.),.45*f13Deep);
m.sigmaA = mix(mix(f13Body,f13Gap,f13Skin),f13Dew,f13Bead)*(1. + .20*f13Vein + .10*f13Mottle);
m.mfp = mix(vec3(.00340,.00190,.00145),mix(vec3(.00420,.00340,.00310),vec3(.00310,.00250,.00225),f13Deep),f13Bead);
vec3 f13Hide = mix(mix(vec3(.480,.018,.015),vec3(.360,.012,.012),f13Low)*(1. - .45*f13Sink),vec3(.320,.024,.012),f13Edge);
vec3 f13Seat = mix(mix(mix(vec3(.420,.040,.036),vec3(.300,.024,.022),f13Dusk),vec3(mix(.320,.400,f13Glow),.018,.016),.50*f13Side),vec3(.240,.016,.015),.45*f13Deep);
f13Seat = mix(f13Seat,vec3(.420,.026,.022),f13Wing);
vec3 f13Cap = mix(mix(vec3(.860,.400,.380),vec3(.760,.190,.180),.55*f13Ripe),vec3(.560,.095,.090),.45*f13Deep);
m.albedo = mix(mix(f13Hide,f13Seat,f13Skin),f13Cap,f13Bead);
m.cortex = mix(mix(mix(mix(.280,.550,f13Low),.620,f13Edge),mix(.480,.620,f13Deep),f13Skin),mix(.060,.180,f13Deep),f13Bead);
m.nap = 0.;
m.alpha = mix(mix(.260,.240,f13Skin),mix(.210,.260,f13Deep),f13Bead) + .018*f13Mottle;
m.wet41 = .36*f13Bead*f13Skin*(1. - .25*f13Deep);
} else if (m.id == 1) {
float f13Kind = restNoise(.085*m.chart + 3.7) - .5;
float f13Core = min(min(length(m.chart - vec3(-1.2,18.8,17.2)),length(m.chart - vec3(-40.7,-.3,1.9))),
min(length(m.chart - vec3(48.6,-17.5,12.8)),length(m.chart - vec3(-10.7,-41.2,39.7))));
f13Core = 1. - smoothstep(6.5,10.5,f13Core);
float f13Root = max(1. - smoothstep(.16,.80,m.axial + .20*f13Kind),f13Core);
float f13Tip = smoothstep(.62,.98,m.axial)*(1. - f13Core);
float f13Web = smoothstep(.01,.30,m.geo.y)*(1. - f13Core)*(1. - .80*smoothstep(.78,.96,m.axial));
float f13Fore = smoothstep(.05,.60,m.axis.z);
float f13Face = f13Fore*smoothstep(-27.,-21.,m.chart.x)*(1. - smoothstep(25.,31.,m.chart.x))*smoothstep(-6.,2.,m.chart.y);
float f13East = f13Fore*smoothstep(28.,34.,m.chart.x);
float f13Rim = mix(smoothstep(-.30,1.05,m.geo.x),.32 + .50*smoothstep(-.60,1.60,m.geo.x),f13Fore)*(1. - f13Web);
float f13Far = smoothstep(.10,.74,m.axial + .62*f13Kind);
float f13Back = 1. - smoothstep(9.,25.,m.chart.z + 9.*f13Kind);
float f13Front = smoothstep(30.,42.,m.chart.z)*(1. - smoothstep(-22.,-8.,m.chart.y));
float f13Ivory = f13Rim*mix(.62,.92,f13Far)*(1. - .50*f13Back)*(1. - .88*f13Core)*(1. - .30*f13East);
m.sigmaA = mix(vec3(mix(212.,128.,f13Face),mix(630.,560.,f13Face),mix(870.,790.,f13Face)),vec3(mix(255.,90.,f13Face),mix(140.,104.,f13Face),mix(110.,114.,f13Face)),f13Ivory)*(1. + .55*f13Tip);
m.sigmaA = mix(m.sigmaA,vec3(mix(160.,90.,f13Fore),1150.,1750.),.80*f13Web)*(1. - .62*f13Front)*vec3(1. - .12*f13Front,1. + .28*f13Front,1. + .38*f13Front);
m.sigmaA *= vec3((1. - .88*f13Root)*(1. + .36*f13Back),1. - .60*f13Root*(1. - .30*f13Front),1. - .58*f13Root*(1. - .40*f13Front));
m.mfp = mix(vec3(.00360 + .00100*f13Root,.00290,.00255),vec3(.00200,.00190,.00182),f13Ivory);
m.albedo = mix(mix(vec3(.500,.225,.150),vec3(.660,.110,.070),f13Root),vec3(.700,.640,.590),f13Ivory);
m.albedo = mix(m.albedo,vec3(.340,.026,.014),f13Web);
m.cortex = mix(mix(.010,.070,f13Ivory),mix(.360,.500,f13Fore),f13Web);
m.alpha = .340;
m.wet41 = .09;
} else if (m.id == 2) {
m.sigmaA = vec3(16000.,16500.,11500.);
m.mfp = vec3(.00060);
m.albedo = vec3(.016,.017,.030);
m.cortex = .420;
m.nap = .030;
m.alpha = .245;
m.wet41 = .06;
} else if (m.id == 3) {
m.sigmaA *= vec3(2.10,2.60,2.30);
m.mfp *= .62;
m.cortex = 0.;
m.alpha = .058;
m.wet41 = .50;
}
}
m.wet41=clamp(m.wet41,0.,1.); m.nap=clamp(m.nap,0.,1.);
m.cortex=clamp(m.cortex,0.,1.-m.nap); m.mfp=max(m.mfp,vec3(1.e-8));
m.g=clamp(m.g,-.999,.999); m.g2=clamp(m.g2,-.999,.999);
m.phaseMix=clamp(m.phaseMix,0.,1.); m.velvetAlpha=clamp(m.velvetAlpha,.001,1.);
velvet41=clamp(velvet41,0.,1.);
if(velvet41>0.){
float tuft41=restNoise(m.chart*5.7+1.7*m.axis)-.5;
float flock41=restNoise(m.chart*1.49+.22*m.axis)-.5;
m.albedo*=1.-velvet41*(.072-.081*tuft41-.059*flock41);
m.velvetAlpha=.515+.076*tuft41;
m.nap=clamp(m.nap+.106*velvet41,0.,.907);
m.cortex=min(m.cortex,.985-m.nap);
m.napColor=mix(m.napColor,vec3(.53,.67,.96),velvet41*.165);
float felt41=restNoise(m.chart*2.24-1.08*m.axis)-.5;
m.napColor*=1.-velvet41*(.085-.091*felt41-.076*tuft41);
}
m.albedo=calibrated41(m.albedo);
m.napColor=calibrated41(m.napColor);
m.sigmaA=max(m.sigmaA,vec3(.001));
m.cortex=clamp(m.cortex,0.,1.-m.nap);
m.alpha=clamp(m.alpha,.05,.5);
if(m.alpha<=wetAlpha41)m.wet41=0.;
if(furnace41){
m.albedo=vec3(1.);m.napColor=vec3(1.);m.sigmaA=vec3(0.);
m.mfp=vec3(m.mfp.g);
}
return m;
}
float concentrationAt(Tissue m,vec3 at){
float stria=dot(at,m.axis);
float n=restNoise(.72*at+.31*stria*m.axis);
float variation=m.id==2?.17:m.id==0?.25:.29;
return 1.+variation*((.65)*(n-.5)+.12*sin(stria*4.1+.62*n));
}
const float pileShare=.767, pilePower=3.101, azimuthG=.624;
float pile(float c){return pow(max(0.,1.-c*c),pilePower);}
vec2 radial(vec3 w){return dot(w.xy,w.xy)<1.e-12?vec2(1.,0.):normalize(w.xy);}
float fibreShare41(float mu){return pileShare*pile(mu);}
vec2 napComponents41(vec3 wo, vec3 wi){
float c=clamp(dot(radial(wo),radial(wi)),-1.,1.);
float az=(1.-azimuthG*azimuthG)/(1.+azimuthG*azimuthG+2.*azimuthG*c);
float q=fibreShare41(wo.z);
return vec2(q*az*(pilePower+1.)*pile(wi.z),
(1.-q)*(1.-fibreShare41(wi.z))/(1.-pileShare/(pilePower+1.)));
}
vec3 napTint41(Tissue m,vec3 wo,vec3 wi,vec2 f){
float mu=sqrt(clamp(.5+.5*dot(wo,wi),0.,1.));
vec3 fibre=mix(m.napColor,vec3(1.),pow(1.-mu,5.));
return f.x*fibre+f.y*m.albedo*m.albedo;
}
vec3 napReturn41(Tissue m,vec3 wo,vec3 wi){
return napTint41(m,wo,wi,napComponents41(wo,wi))*(wi.z/PI);
}`,aimStudio:Ce},{shot:`F14`,specimen:`b08`,camera:{pose:.5,eye:[.0016000000000000007,-.00185,.7254863430929456],target:[.0016000000000000007,-.00185,0],up:[0,1,0],fov:7.012514694857147,rollRad:0},angles:{tilt:10,yaw:14,roll:0},banks:{rimScale:1.04,returnScale:1.028,gel:.04,lampScale:1.94,bankScale:.991},options:{keyEV:-.11,fill:.27,rimA:.61,rimB:.775,grey:0,lampScale:1.55,bankScale:.973,rimScale:1.025,returnScale:.956,balance:.565,pin:145,reach:.565,gel:-.04,bgTint:[.92,1,1.09],backStrip:[.268,.247,.218]},tissue:`const int aov=0;
const bool gelControl=false,equalRateControl=false,flatControl=false,furnace41=false;
struct Tissue {
vec3 chart,albedo,sigmaA,axis,napColor,mfp;
vec4 geo;
float wet41,eta,alpha,g,g2,phaseMix,cortex,nap,velvetAlpha,axial;
int id,bank;
};
float restNoise(vec3 p) {
vec3 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
const uvec3 K = uvec3(1597334673u, 3812015801u, 2798796415u);
uvec3 lo = uvec3(ivec3(i) + ivec3(65536)) * K, hi = lo + K;
uvec4 h = uvec4(lo.x, hi.x, lo.x, hi.x) ^ uvec4(lo.yy, hi.yy);
uvec4 a = h ^ uvec4(lo.z), b = h ^ uvec4(hi.z);
a ^= a >> 15; a *= 2246822519u; a ^= a >> 13; a *= 3266489917u; a ^= a >> 16;
b ^= b >> 15; b *= 2246822519u; b ^= b >> 13; b *= 3266489917u; b ^= b >> 16;
vec4 near = vec4(a) * (1. / 4294967296.), far = vec4(b) * (1. / 4294967296.);
vec4 x = mix(vec4(near.xz, far.xz), vec4(near.yw, far.yw), u.x);
vec2 y = mix(x.xz, x.yw, u.y);
return mix(y.x, y.y, u.z);
}
float dielectricF(float c,float eta) {
float t2=1.-eta*eta*max(0.,1.-c*c);
if(t2<=0.)return 1.;
float t=sqrt(t2);
float rs=(eta*c-t)/(eta*c+t),rp=(eta*t-c)/(eta*t+c);
return .5*(rs*rs+rp*rp);
}
float maskGel(float c,float alpha) {
return 2.*c/(c+sqrt(alpha*alpha+(1.-alpha*alpha)*c*c));
}
vec3 unOct(vec2 e){
vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));
n.xy+=mix(vec2(1.),vec2(-1.),step(vec2(0.),n.xy))*max(0.,-n.z);
return normalize(n);
}
float microHeight(Tissue m,vec3 c){
float result41;
if(m.id==3){
float cell=restNoise(c*3.16);
float skin=restNoise(c*5.28+.48*cell);
result41= .036*(smoothstep(.19,.78,cell)-.5)+.018*(skin-.5);
}else{
bool fiber=m.id==1||m.id==2;
vec3 q=c*(fiber?5.2:4.78),a=m.axis*.72;
float striae=.50*restNoise(q)+.25*(restNoise(q+a)+restNoise(q-a))-.5;
result41= (fiber?.030:.021)*striae;
}
return result41;
}
const float reliefScale=0.38;
float reliefCap(Tissue m){return m.id==3?.226:m.id==0?.16:.178;}
const float wetAlpha41=.05;
vec3 calibrated41(vec3 p){
float lo=min(p.r,min(p.g,p.b)),hi=max(p.r,max(p.g,p.b));
float scale=min(1.,.93498/max(hi-lo,1.e-6));
return p*scale+clamp(0.,.01501-scale*lo,.94999-scale*hi);
}
Tissue evalTissue(vec3 chart,vec4 dye,vec4 geo,vec4 flow,vec2 profile,int matId){
Tissue m=Tissue(chart,vec3(.5),vec3(0.),unOct(flow.xy),vec3(.5),vec3(.001),geo,
0.,1.375,.2,0.,0.,1.,0.,0.,.5,clamp(4.*fract(profile.x),0.,1.),matId,0);
bool velvet=m.id==1||m.id==2,clay=m.id==3;
float grain=restNoise(m.chart*3.32)-.5;
float concentration=1.+.43*geo.y+.124*clamp(geo.z/2.,0.,1.)+.065*clamp(-geo.x,-1.,1.);
vec3 p=clamp(dye.rgb,vec3(.0003),vec3(.997));
m.bank=velvet?1:clay?2:0;
m.eta=velvet?1.305:clay?1.322:1.375;
m.velvetAlpha=.528+.052*grain;
m.alpha=clamp(.47+.022*grain+.012*geo.y,.45,.5);
m.nap=velvet?.134+.027*clamp(.5*(geo.w+dye.a),0.,1.):0.;
m.napColor=vec3(.326,.437,.679);
m.cortex=.641;
if(velvet){
m.g=.442;m.g2=-.025;m.phaseMix=.84;
m.mfp=vec3(.000425,.00038,.000342);
float distal=smoothstep(.12,.895,m.axial);
float tuft=restNoise(m.chart*1.21+.5*m.axis)-.5;
p=mix(vec3(.024,.053,.196),p,.23+.77*distal);
p*=mix(vec3(.8,.9,1.08),vec3(1.519,1.435,1.22),distal)*(1.+.047*tuft);
p.rg*=mix(vec2(.702,.781),vec2(1.),smoothstep(.11,.33,p.r));
float apex=smoothstep(.36,.82,profile.y);
p*=mix(vec3(.838,.91,.951),vec3(1.164,1.121,.97),apex);
p*=mix(vec3(.73,.811,.874),vec3(.978,.974,.936),apex);
p=mix(p,vec3(.095,.157,.386)*mix(.46,1.,apex),.121);
p*=vec3(.606,.643,.721)*mix(.85,.981,distal);
p*=mix(vec3(.44,.54,.76),vec3(1.096,1.105,1.069),apex);
p*=mix(vec3(.715,.812,.967),vec3(1.),smoothstep(.143,.36,p.g));
p=clamp(p,.0003,.989);
m.albedo=pow(p,vec3(.804));
m.sigmaA=(vec3(45.)-log(p)*384.)*concentration;
}
else if(clay){
m.g=.616;m.g2=-.097;m.phaseMix=.79;
m.mfp=vec3(.00159,.00114,.00082);
float ridge=clamp(.65*geo.x,-1.,1.);
float lip=smoothstep(.785,.992,m.axial);
float pressed=1.-smoothstep(.114,.44,p.r);
float dust=restNoise(5.41*m.chart+.17*m.axis)-.5;
float loading=.931+.122*grain+.186*dust-.046*ridge+.333*pressed;
p=clamp(pow(p,vec3(loading))*vec3(1.083,1.03,1.03),.0002,.995);
float turn=smoothstep(.75,.86,m.axial)*(1.-smoothstep(.4,1.8,geo.z));
p+=turn*pressed*vec3(.162,.012,.006);
m.alpha=clamp(mix(.302,.269,lip)-.008*ridge+.018*grain,.246,.331);
m.cortex=mix(.502,.548,lip)+.251*pressed;
float saddle=smoothstep(4.,8.,geo.z);
p=mix(p,vec3(.229,.018,.009),saddle);
m.nap=.040+.013*lip;
m.napColor=vec3(.697,.235,.119);
m.albedo=pow(p,vec3(.834,.845,.86));
m.sigmaA=(vec3(10.,12.,86.)-log(p)*vec3(626.,820.,1040.))*concentration;
}else{
m.g=.655;m.g2=-.095;m.phaseMix=.789;
m.mfp=vec3(.00198,.00151,.00110);
float fringe=smoothstep(.68,.886,profile.y);
float polar=smoothstep(.797,.868,dye.a);
float end=smoothstep(.204+.224*polar,.923+.046*polar,m.axial);
float corona=1.-smoothstep(.119,.268,profile.y);
float mint=(1.-fringe)*(1.-corona);
float root=(1.-smoothstep(.179,.883,m.axial))*(.177+.823*polar);
float upper=(1.-smoothstep(.271,.438,profile.y))*mint;
p=mix(p,vec3(.726,.557,.463),.88*corona*end);
p=mix(p,vec3(.287,.565,.459),.95*end*mint);
float cap=smoothstep(.965,1.,m.axial);
p=mix(p,vec3(.557,.534,.476),.807*cap*mint);
p=mix(p,vec3(.928,.362,.021),.868*fringe*end);
p*=mix(vec3(.666,.99,.915),vec3(1.,.97,.93),max(fringe,corona));
p*=exp(-root*vec3(2.672,1.128,1.598)*(.53+.47*mint));
p=clamp(p,.0003,.992);
m.alpha=.279+.028*grain+.015*geo.y;
m.cortex=mix(.177,.194,polar)+.012*end;
float mass=24.+45.*polar+fringe*322.+corona*141.+root*(451.+915.*mint);
mass+=mint*(21.+293.*polar)*smoothstep(.73,.958,m.axial);
mass+=mint*44.*end;
mass*=1.-.31*cap*mint;
mass*=1.-.395*upper;
float flank=mint*(1.-smoothstep(.835,.879,dye.a));
mass*=1.-.331*flank*(1.-cap);
mass+=336.*root*mint*smoothstep(.837,.878,dye.a);
p=mix(p,vec3(.525,.473,.412),.72*cap*mint);
float frost=smoothstep(.837,.962,m.axial)*(1.-.57*polar)*mint;
p=mix(p,vec3(.668,.631,.565),.389*frost);
p=mix(p,vec3(.394,.653,.569),upper*.371*(1.-cap));
p=mix(p,vec3(.303,.603,.517),.233*flank*(1.-cap));
p*=exp(-vec3(.393,.36,.376)*polar*mint*end*(1.-.466*cap));
float dense=mint*smoothstep(.842,.872,dye.a);
mass*=1.+.103*dense;
p*=exp(-vec3(.17,.078,.117)*dense*(.63+.37*end));
p.r*=1.-.085*mint*(1.-end);
m.albedo=pow(p,vec3(.718,.699,.727));
m.sigmaA=(vec3(10.,10.,18.)-log(p)*mass*vec3(1.08,.94,1.15))*concentration;
float pearl=smoothstep(.04,.93,geo.w)*smoothstep(6.,9.,geo.z);
float substrate=smoothstep(5.,8.,geo.z)*(1.-pearl);
m.albedo*=mix(vec3(1.),vec3(.342,.401,.269),substrate);
m.sigmaA+=substrate*vec3(497.,299.,511.);
m.sigmaA.b+=end*(6.+21.*corona+187.*fringe);
m.alpha=mix(m.alpha,.154+.014*grain,pearl);
m.albedo=mix(m.albedo,vec3(.691,.913,.85),pearl);
m.sigmaA=mix(m.sigmaA,vec3(66.,21.,34.),pearl);
m.cortex=mix(m.cortex,.372,pearl);
}
if(gelControl){
p=clamp(dye.rgb,vec3(.0003),vec3(.997));
if(clay)p=clamp(p*vec3(1.13,.87,.76),.0003,.997);
if(velvet)p=clamp(p*vec3(1.109,1.383,1.458),.0003,.997);
m.eta=1.375;m.bank=0;m.alpha=(clay?.317:velvet?.303:.184)+.031*grain;
m.nap=0.;m.cortex=velvet?.064:clay?.18:0.;
m.mfp=vec3(clay?.00121:velvet?.000418:.00064);
m.g=clay?.46:(velvet?.37:.44);m.g2=m.g;m.phaseMix=1.;
m.albedo=pow(p,vec3(clay?.637:velvet?.699:.735));
m.sigmaA=vec3(13.)-log(p)*(clay?83.:velvet?90.:95.);
}
if(equalRateControl)m.mfp=vec3(m.mfp.g);
float tip41=smoothstep(.60,.97,m.axial);
float velvet41=0.;
m.wet41=0.;
if(m.id==0){
float polar41=1.-smoothstep(.32,.60,profile.y);
float ivory41=polar41*smoothstep(.46,.935,m.axial);
float green41=smoothstep(.19,.37,profile.y)*(1.-smoothstep(.60,.78,profile.y));
float base41=(1.-smoothstep(.21,.71,m.axial))*green41;
m.mfp*=vec3(1.27,1.34,1.26);
m.sigmaA*=vec3(1.125,.896,.842);
m.sigmaA+=base41*vec3(498.,213.,225.);
m.albedo=mix(m.albedo,vec3(.074,.403,.368),.55*green41);
m.sigmaA=mix(m.sigmaA,vec3(59.,71.,91.),.86*ivory41);
m.albedo=mix(m.albedo,vec3(.919,.862,.809),.91*ivory41);
m.mfp=mix(m.mfp,vec3(.00178,.00155,.00138),.68*ivory41);
m.cortex=mix(m.cortex,.315,ivory41);
m.alpha=mix(.191,.072,tip41);m.wet41=.78*tip41;
}else if(m.id==3){
m.albedo*=vec3(.98,.866,.77);
m.sigmaA*=vec3(.87,1.09,1.08);m.alpha=.282;m.cortex*=.79;
}else{
m.albedo=mix(m.albedo,vec3(.079,.18,.617),.34);m.sigmaA*=vec3(1.16,.961,.535);
m.napColor=vec3(.244,.447,.945);
velvet41=.53;
}
{
if (m.id == 0) {
float filament = 1.0 - smoothstep(4.5, 7.8, m.geo.z);
float wax = filament * smoothstep(0.70, 0.986, m.axial);
float crown = 1.0 - smoothstep(0.235, 0.532, profile.y);
float sea = smoothstep(0.17, 0.365, profile.y) * (1.0 - smoothstep(0.62, 0.764, profile.y));
float shaft = filament * sea * smoothstep(0.12, 0.70, m.axial);
float flake = restNoise(0.78 * m.chart + 0.55 * m.axis) - 0.5;
float pearl = wax * smoothstep(0.908, 0.999, m.axial) * (0.92 + 0.14 * flake);
m.albedo = mix(m.albedo, vec3(0.122, 0.517, 0.459), 0.32 * shaft);
m.sigmaA *= mix(vec3(1.0), vec3(1.018, 0.783, 0.817), shaft);
m.mfp *= mix(vec3(1.0), vec3(1.033, 1.119, 1.085), shaft);
m.albedo = mix(m.albedo, vec3(0.688, 0.816, 0.737), 0.51 * sea * pearl);
m.sigmaA = mix(m.sigmaA, vec3(138.0, 69.0, 84.0), 0.36 * sea * pearl);
m.albedo = mix(m.albedo, vec3(0.875, 0.752, 0.595), 0.72 * crown * wax);
m.sigmaA = mix(m.sigmaA, vec3(114.0, 137.0, 172.0), 0.76 * crown * wax);
m.mfp *= 1.0 - 0.135 * pearl;
m.cortex = mix(m.cortex, 0.164 + 0.032 * crown, wax);
m.alpha = mix(m.alpha, 0.055 + 0.006 * flake, wax);
m.wet41 = mix(m.wet41, 0.919 + 0.062 * flake, pearl);
} else if (m.id == 2 || m.id == 1) {
float toe = smoothstep(0.18, 0.86, profile.y);
float loose = (0.50 + 0.50 * toe) * (0.40 + 0.60 * tip41);
m.albedo = mix(m.albedo, vec3(0.46, 0.64, 0.85), 0.78 * loose);
m.sigmaA *= mix(vec3(0.60, 0.60, 0.68), vec3(0.36, 0.38, 0.50), loose);
m.mfp *= 1.04 + 0.14 * loose;
m.napColor = mix(vec3(0.48, 0.66, 0.88), vec3(0.76, 0.86, 0.96), loose);
m.nap = 0.18 + 0.14 * loose;
m.cortex = 0.60 + 0.04 * toe;
m.alpha = 0.436;
velvet41 = 0.62 + 0.16 * loose;
} else if (m.id == 3) {
float lip = smoothstep(0.42, 0.962, m.axial) * (1.0 - smoothstep(3.4, 7.1, m.geo.z));
float slope = 0.5 + 0.5 * clamp(0.48 * m.geo.x, -1.0, 1.0);
float glaze = lip * (0.54 + 0.46 * slope);
m.sigmaA *= mix(vec3(0.42, 0.38, 0.56), vec3(0.24, 0.26, 0.44), lip);
m.mfp *= mix(vec3(1.24, 1.20, 1.10), vec3(1.52, 1.38, 1.22), lip);
m.albedo = mix(m.albedo, vec3(0.86, 0.46, 0.27), 0.58 * (0.48 + 0.52 * glaze));
m.cortex *= 1.0 - 0.10 * lip;
m.alpha = 0.258 - 0.082 * glaze;
m.wet41 = 0.072 * glaze;
}
}
m.wet41=clamp(m.wet41,0.,1.); m.nap=clamp(m.nap,0.,1.);
m.cortex=clamp(m.cortex,0.,1.-m.nap); m.mfp=max(m.mfp,vec3(1.e-8));
m.g=clamp(m.g,-.999,.999); m.g2=clamp(m.g2,-.999,.999);
m.phaseMix=clamp(m.phaseMix,0.,1.); m.velvetAlpha=clamp(m.velvetAlpha,.001,1.);
velvet41=clamp(velvet41,0.,1.);
if(velvet41>0.){
float tuft41=restNoise(m.chart*5.7+1.7*m.axis)-.5;
float flock41=restNoise(m.chart*1.49+.22*m.axis)-.5;
m.albedo*=1.-velvet41*(.072-.081*tuft41-.059*flock41);
m.velvetAlpha=.515+.076*tuft41;
m.nap=clamp(m.nap+.106*velvet41,0.,.907);
m.cortex=min(m.cortex,.985-m.nap);
m.napColor=mix(m.napColor,vec3(.53,.67,.96),velvet41*.165);
float felt41=restNoise(m.chart*2.24-1.08*m.axis)-.5;
m.napColor*=1.-velvet41*(.085-.091*felt41-.076*tuft41);
}
m.albedo=calibrated41(m.albedo);
m.napColor=calibrated41(m.napColor);
m.sigmaA=max(m.sigmaA,vec3(.001));
m.cortex=clamp(m.cortex,0.,1.-m.nap);
m.alpha=clamp(m.alpha,.05,.5);
if(m.alpha<=wetAlpha41)m.wet41=0.;
if(furnace41){
m.albedo=vec3(1.);m.napColor=vec3(1.);m.sigmaA=vec3(0.);
m.mfp=vec3(m.mfp.g);
}
return m;
}
float concentrationAt(Tissue m,vec3 at){
float stria=dot(at,m.axis);
float n=restNoise(.72*at+.31*stria*m.axis);
float variation=m.id==2?.27:m.id==0?.41:.58;
return 1.+variation*((.57+.20*m.geo.y)*(n-.5)+.12*sin(stria*4.1+.62*at.y));
}
const float pileShare=.69, pilePower=2., azimuthG=.595;
float pile(float c){return pow(max(0.,1.-c*c),pilePower);}
vec2 radial(vec3 w){return dot(w.xy,w.xy)<1.e-12?vec2(1.,0.):normalize(w.xy);}
float fibreShare41(float mu){return pileShare*pile(mu);}
vec2 napComponents41(vec3 wo, vec3 wi){
float c=clamp(dot(radial(wo),radial(wi)),-1.,1.);
float az=(1.-azimuthG*azimuthG)/(1.+azimuthG*azimuthG+2.*azimuthG*c);
float q=fibreShare41(wo.z);
return vec2(q*az*(pilePower+1.)*pile(wi.z),
(1.-q)*(1.-fibreShare41(wi.z))/(1.-pileShare/(pilePower+1.)));
}
vec3 napTint41(Tissue m,vec3 wo,vec3 wi,vec2 f){
float mu=sqrt(clamp(.5+.5*dot(wo,wi),0.,1.));
vec3 fibre=mix(m.napColor,vec3(1.),pow(1.-mu,5.));
return f.x*fibre+f.y*m.albedo*m.albedo;
}
vec3 napReturn41(Tissue m,vec3 wo,vec3 wi){
return napTint41(m,wo,wi,napComponents41(wo,wi))*(wi.z/PI);
}`,aimStudio:Ee}],V=Math.PI/180,Oe=256,ke=Object.freeze({power:1.17,saturation:1.24}),Ae=Object.freeze({shoulder:0,agx:1,punchy:2,three:3,raw:4}),je=`
  uniform int finish;
  const mat3 sRGBto2020 = mat3(.6274, .0691, .0164, .3293, .9195, .0880, .0433, .0113, .8956);
  const mat3 toSRGB = mat3(1.6605, -.1246, -.0182, -.5876, 1.1329, -.1006, -.0728, -.0083, 1.1187);
  const mat3 AgXInsetMatrix = mat3(
    .856627153315983, .137318972929847, .111898212999950,
    .095121240538159, .761241990602591, .076799418603190,
    .048251606145858, .101439036467562, .811302368396859);
  const mat3 AgXOutsetMatrix = mat3(
    1.127100581814437, -.141329763498438, -.141329763498438,
    -.110606643096603, 1.157823702216272, -.110606643096603,
    -.016493938717835, -.016493938717834, 1.251936406595040);
  vec3 agxDefaultContrastApprox(vec3 x) {
    return (((((15.5 * x - 40.14) * x + 31.96) * x - 6.868) * x + .4298) * x + .1191) * x - .00232;
  }
  vec3 develop(vec3 x) {
    if (finish == 0) {
      float y = dot(x, vec3(.2126, .7152, .0722));
      float toe = .576 + .455 * smoothstep(.014, .208, y);
      vec3 c = x * toe;
      float peak = max(c.r, max(c.g, c.b));
      const float knee = .835;
      float over = max(0., peak - knee);
      float value = min(peak, knee) + (1. - knee) * over / (1. - knee + over);
      return c * (value / max(peak, 1.e-10));
    }
    const float low = -12.47393, high = 4.026069;
    vec3 c = AgXInsetMatrix * (sRGBto2020 * x);
    c = agxDefaultContrastApprox(clamp((log2(max(c, 1.e-10)) - low) / (high - low), 0., 1.));
    if (finish == 2) {
      c = pow(max(c, 0.), vec3(${ke.power}));
      float y = dot(c, vec3(.2627, .6780, .0593));
      c = mix(vec3(y), c, ${ke.saturation});
    }
    c = pow(max(AgXOutsetMatrix * c, 0.), vec3(finish == 3 ? 2.2 : 2.4));
    return clamp(toSRGB * c, 0., 1.);
  }
  ${A}
  // Luz da cena para a cor final do canvas, ja em sRGB.
  vec4 print(vec3 radiance, vec2 pixel) {
    radiance = max(radiance, vec3(0.));
    return finish == ${Ae.raw} ? vec4(radiance, 0.) : vec4(encode(develop(radiance)) + dither(pixel), 1.);
  }
`,H=(e,t,n)=>.2126*e+.7152*t+.0722*n,Me=new Map;function Ne(e,t){let n=`${e}x${t}`;if(Me.has(n))return Me.get(n);let r=new Float32Array(e*t*3),i=new Float32Array(t);for(let n=0;n<t;n++){let a=((n+.5)/t-.5)*Math.PI,o=Math.cos(a);i[n]=Math.PI/t*o*(Math.PI*2/e);for(let t=0;t<e;t++){let i=((t+.5)/e-.5)*Math.PI*2;r.set([Math.cos(i)*o,Math.sin(a),Math.sin(i)*o],(n*e+t)*3)}}let a={directions:r,areas:i};return Me.set(n,a),a}var Pe=Object.freeze({b03:{rear:[.62,.4],bounce:[1.12,.96,.9,.1]},b06:{rear:[.7,.5],bounce:[1.04,1,.96,.12]},s07b:{rear:[.8,.6],bounce:[.96,1,1.06,.1]},s24:{rear:[1,1],bounce:[1.04,1,.92,.2]},s10b:{rear:[1,1],bounce:[.94,1,1.1,.12]},b10:{rear:[.9,.8],bounce:[1.02,.99,1.04,.12]},b04:{rear:[.7,.42],bounce:[.98,1.03,.9,.12]},b05:{rear:[1,1],bounce:[1.16,.96,.92,.3]},b01c:{rear:[1,1],bounce:[1.08,1,.86,.14]},b09b:{rear:[1,1],bounce:[.92,1,1.14,.28]},b02:{rear:[.8,.8],bounce:[1,1,1,0]},b07b:{rear:[.8,.36],bounce:[1.1,.95,.94,.12]},b08:{rear:[1,1],bounce:[.96,1.02,1,.2]}}),Fe=(e,t,n)=>{let r=o((n-e)/(t-e));return r*r*(3-2*r)},Ie=e=>{let t=Math.acos(o(e,-1,1));return(Math.sin(t)+(Math.PI-t)*e)/Math.PI},Le=({camera:e})=>new c(...e.eye).sub(new c(...e.target)).normalize();function Re({data:e,width:t,height:n},r){let{rear:i,bounce:a}=Pe[r.specimen],{directions:o,areas:s}=Ne(t,n),l=Le(r),u=0,f=0;for(let r=0;r<t*n;r++){let n=H(e[r*4],e[r*4+1],e[r*4+2])*s[Math.floor(r/t)];u+=n*Ie(o[r*3]*l.x+o[r*3+1]*l.y+o[r*3+2]*l.z),f+=n/(4*Math.PI)}let p=Math.hypot(l.x,l.z),m=new c(-.6*l.x/p,-.8,-.6*l.z/p);for(let r=0;r<t*n;r++){let[t,n,s]=[o[r*3],o[r*3+1],o[r*3+2]],c=Fe(.1,.5,-(t*l.x+s*l.z)/p),h=Fe(-.25,.25,(t*l.z-s*l.x)/p),g=Fe(1,3,H(e[r*4],e[r*4+1],e[r*4+2])/f),_=d(1,d(i[0],i[1],h),c*g),v=Fe(.25,.95,t*m.x+n*m.y+s*m.z)*a[3]*u/1.94;for(let t=0;t<3;t++)e[r*4+t]=e[r*4+t]*_+a[t]*v}}function ze(e,t){let{tilt:n,yaw:r,roll:i}=e.angles,a=[n*V,r*V,i*V],o={userData:{mapWidth:Oe,exposureBanks:e.banks}};e.aimStudio(o,...a,void 0,`studio`),t(o,e.specimen,`studio`,...a,e.options);let s=o.environment,{data:c,width:l,height:u}=s.image;return Re(s.image,e),{texture:s,data:c,width:l,height:u,cinema:o.userData.lighting.cinema}}function Be({data:e,width:t,height:n},r){let{areas:i}=Ne(t,n),a=t/r,o=n/r,s=new Float32Array(a*o*4);for(let n=0;n<o;n++){let o=0;for(let e=n*r;e<(n+1)*r;e++)o+=i[e]*r;for(let c=n*r;c<(n+1)*r;c++){let l=i[c]/o;for(let i=0;i<t;i++){let o=(c*t+i)*4,u=(n*a+Math.floor(i/r))*4;s[u]+=e[o]*l,s[u+1]+=e[o+1]*l,s[u+2]+=e[o+2]*l}}}return{data:s,width:a,height:o}}var Ve=Math.cos(11*V),He=Math.cos(27*V),Ue=null;function We(e,t){if(Ue)return Ue;let{directions:n}=Ne(e,t);return Ue=Array.from({length:e*t},(r,i)=>{let a=[];for(let r=0;r<e*t;r++)n[i*3]*n[r*3]+n[i*3+1]*n[r*3+1]+n[i*3+2]*n[r*3+2]>Ve&&a.push(r);return Uint16Array.from(a)}),Ue}function Ge(e,t=6){let{width:n,height:r}=e,{directions:i,areas:a}=Ne(n,r),o=Float32Array.from(e.data),s=[];for(let e=0;e<t;e++){let e=Be({data:o,width:n,height:r},4),t=Ne(e.width,e.height),l=Float32Array.from({length:e.width*e.height},(n,r)=>{let i=r*4;return H(e.data[i],e.data[i+1],e.data[i+2])*t.areas[Math.floor(r/e.width)]}),u=0,d=0;if(We(e.width,e.height).forEach((e,t)=>{let n=0;for(let t of e)n+=l[t];n>u&&(u=n,d=t)}),!u)break;let[f,p,m]=t.directions.subarray(d*3,d*3+3),h=0,g=0,_=0,v=[];for(let e=0;e<n*r;e++){let t=i[e*3]*f+i[e*3+1]*p+i[e*3+2]*m;if(t<He)continue;let r=H(o[e*4],o[e*4+1],o[e*4+2]);if(t>Ve)h=Math.max(h,r);else{let t=a[Math.floor(e/n)];g+=r*t,_+=t}v.push(e,r,t)}let y=Math.min(h*.3,Math.max(g/_*1.3,h*.04)),b=[0,0,0],x=new c,S=[];for(let e=0;e<v.length;e+=3){let t=v[e],r=v[e+1];if(r<=y)continue;let s=Math.min(1,(v[e+2]-He)/(Ve-He)),c=(1-y/r)*s*(2-s),l=a[Math.floor(t/n)];for(let e=0;e<3;e++)b[e]+=o[t*4+e]*c*l,o[t*4+e]*=1-c;let u=r*c*l;x.x+=i[t*3]*u,x.y+=i[t*3+1]*u,x.z+=i[t*3+2]*u,S.push(t,u)}if(!S.length)break;x.normalize();let C=0,w=0;for(let e=0;e<S.length;e+=2){let t=S[e];C+=S[e+1]*(1-i[t*3]*x.x-i[t*3+1]*x.y-i[t*3+2]*x.z),w+=S[e+1]}s.push({direction:x,flux:b,spread:C/w,luminance:H(...b)})}return{lamps:s.sort((e,t)=>t.luminance-e.luminance),rest:o}}function Ke(e){return Array.from({length:e},(t,n)=>{let r=1-(2*n+1)/e,i=n*Math.PI*(3-Math.sqrt(5)),a=Math.sqrt(1-r*r);return new c(Math.cos(i)*a,r,Math.sin(i)*a)})}function qe(e,t,n){let r=Be(e,2),{directions:i,areas:a}=Ne(r.width,r.height),o=Ke(n),s=o.map(()=>({direction:new c,flux:[0,0,0],area:0,shares:[,,,,,,].fill(0)})),l=Float32Array.from(o.flatMap(({x:e,y:t,z:n})=>[e,t,n]));for(let e=0;e<r.width*r.height;e++){let t=i[e*3],o=i[e*3+1],c=i[e*3+2],u=-2,d=0;for(let e=0;e<n;e++){let n=t*l[e*3]+o*l[e*3+1]+c*l[e*3+2];n>u&&(u=n,d=e)}let f=s[d],p=a[Math.floor(e/r.width)],m=(H(r.data[e*4],r.data[e*4+1],r.data[e*4+2])+1e-4)*p;for(let t=0;t<3;t++)f.flux[t]+=r.data[e*4+t]*p;f.area+=p,f.direction.x+=t*m,f.direction.y+=o*m,f.direction.z+=c*m}for(let e of s)e.direction.normalize();for(let e=0;e<t.length;e++){let n=Math.max(t[e].spread*1.5,.012),r=0;for(let i of s)i.shares[e]=Math.exp((i.direction.dot(t[e].direction)-1)/n)*i.area,r+=i.shares[e];for(let t of s)t.shares[e]/=r}return s.filter(e=>e.area>0)}var Je=new c(0,1,0),Ye=new c,Xe=.8,Ze=[.3,1.6];function Qe(e){let t=new Map,n=new Proxy(e,{get(e,n){if(n===`render`)return({geometry:e,material:n})=>t.set(n,new L(e,n));if(n===`setRenderTarget`)return()=>{};let r=e[n];return typeof r==`function`?r.bind(e):r}}),r=new _(null,Oe,Oe/2);return r.mapping=303,new S(n).fromEquirectangular(r),[...t.values()]}var $e=class{#e;#t;constructor(e,t,n,{directions:r=192}={}){let i=ze(t,n),{lamps:a,rest:o}=Ge(i);this.cinema=i.cinema,this.pale=i.cinema.grey>0,this.lamps=a,this.clusters=qe(i,a,r),this.#e=this.clusters.map(({flux:e})=>H(...e)),this.#t=this.#n(Le(t)),this.rest={data:o,width:i.width,height:i.height},this.backdrop=et(t,i.cinema),i.texture.dispose(),this.restore(e)}restore(e){this.target?.dispose();let{data:n,width:i,height:a}=this.rest,o=e.extensions.has(`OES_texture_float_linear`),s=new _(o?n:Uint16Array.from(n,e=>T.toHalfFloat(Math.min(e,65e3))),i,a,t,o?y:E);s.mapping=303,s.wrapS=r,s.minFilter=s.magFilter=x,s.needsUpdate=!0;let c=new S(e);this.target=c.fromEquirectangular(s),c.dispose(),s.dispose()}#n(e){return this.clusters.reduce((t,{direction:n},r)=>t+this.#e[r]*Ie(n.dot(e)),0)}exposure(e,t){return o((this.#t/this.#n(Ye.copy(e).applyAxisAngle(Je,-t)))**Xe,...Ze)}get reflections(){return this.target.texture}get reflectionLevels(){return this.target.texture.mipmaps.length-1}dispose(){this.target?.dispose(),this.target=null}};function et({specimen:e,camera:t},n){let r=!n.grey,i=e===`b02`?2:e===`s10b`?3:+!r,a=new c(...t.eye),o=new P().lookAt(a,new c(...t.target),new c(...t.up));o.multiply(new P().makeRotationZ(t.rollRad));let[s,l,u]=n.anglesRadians,d=new P().makeRotationFromEuler(new v(s,l,u)).transpose(),f=Math.abs(n.gel),p=n.gel>=0?[1-.69*f,1-.32*f,1]:[1,1-.33*f,1-.72*f],h=Array.isArray(n.backStrip)?n.backStrip:[n.backStrip,n.backStrip,n.backStrip];return{kind:i,frame:new m().setFromMatrix4(o),rig:new m().setFromMatrix4(d),grey:n.grey,rise:e===`b01c`?.00365:.0054,lift:{b04:.0145,b03:.0053,b08:.0039}[e]??0,hue:new c(...r?e===`s07b`?[.75,1,1.19]:[.755,1,e===`b04`?1.28:1.39]:[.952,1,1.066]),tint:new c(...n.bgTint),key:2**n.keyEV*n.bankScale,rims:new c(n.rimScale*n.rimA,n.rimScale*n.rimB,n.fill),gel:new c(...p).multiplyScalar(n.returnScale),pin:n.pin*n.lampScale,strip:new c(...h),slope:Math.tan(t.fov*V/2)}}var tt=`
  uniform int kind;
  uniform mat3 rig;
  uniform float grey, rise, lift, key, pin;
  uniform vec3 hue, tint, rims, gel, strip;

  // Radiancia do fundo na direcao d (espaco do filme), com a parede sempre inteira: os paineis de luz nunca aparecem.
  vec3 backdrop(vec3 d) {
    float X = d.x, Y = d.y;
    float wash = exp(-65. * (X + .008) * (X + .008) - 70. * (Y - .026) * (Y - .026));
    float halo = exp(-168. * X * X - 244. * (Y - .015) * (Y - .015));
    float pale = grey - .034 + .062 * wash + .074 * tanh(6. * Y - 5. * X);
    float dark = .0034 + rise * (1. + tanh(22. * Y)) + .0105 * halo + lift;
    vec3 sweep = (kind == 1 ? pale : dark) * hue * tint;

    float level = tanh(11.2 * Y);
    float l = .327 - .157 * level + .146 * (.91 - level) * exp(-126. * X * X);
    float k = clamp(.5 + 2.42 * (X - Y), 0., 1.);
    vec3 tone = kind == 2
      ? vec3(.912 * l, .989 * l, 1.046 * l + .0035)
      : vec3(.693, .693, .728) - vec3(.423, .356, .357) * (k * (.76 + .24 * k));
    vec3 q = rig * d;
    float left = rims.x * exp(16. * (.46 * q.y - .72 * q.z - .52 * q.x - 1.));
    float right = rims.y * exp(23. * (.29 * q.y - .73 * q.z + .62 * q.x - 1.));
    float bounce = rims.z * exp(5.4 * (.78 * q.z - .41 * q.y - .46 * q.x - 1.));
    vec3 light = vec3(.993, 1.019, .956) * left + vec3(.83, .97, 1.18) * right + vec3(1., 1.03, 1.101) * bounce;
    vec3 a = q - vec3(-.52, .79, .325);
    vec2 b = q.xz - vec2(.851, -.41);
    float glint = exp(-830. * dot(a, a)) + .48 * exp(-1150. * dot(b, b) - 110. * (q.y - .328) * (q.y - .328));
    float back = exp(-24. * (q.x - .11) * (q.x - .11) - 222. * (q.y - .625) * (q.y - .625) - 43. * (q.z + .777) * (q.z + .777));
    vec3 wall = key * tone + gel * light + pin * glint + back * strip;
    return max(kind < 2 ? sweep : wall, vec3(0.));
  }
`;function nt(){let t=new l({glslVersion:k,side:1,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{finish:{value:Ae.shoulder},zoom:{value:1},frame:{value:new m},kind:{value:0},rig:{value:new m},...Object.fromEntries([`grey`,`rise`,`lift`,`key`,`pin`].map(e=>[e,{value:0}])),...Object.fromEntries([`hue`,`tint`,`rims`,`gel`,`strip`].map(e=>[e,{value:new c}]))},vertexShader:`
      out vec3 vRay;
      void main() {
        vRay = mat3(viewMatrix) * position;
        gl_Position = projectionMatrix * vec4(vRay, 1.);
      }
    `,fragmentShader:`
      precision highp int;
      uniform float zoom;
      uniform mat3 frame;
      in vec3 vRay;
      layout(location = 0) out vec4 outColor;
      ${je}
      ${tt}
      void main() {
        vec2 slope = vRay.xy / max(-vRay.z, 1.e-4) * zoom;
        outColor = print(backdrop(normalize(frame * vec3(slope, -1.))), gl_FragCoord.xy);
      }
    `}),n=new L(new e(8,48,24),t);return n.frustumCulled=!1,n.renderOrder=-1,n}function rt(e,{backdrop:t}){let{uniforms:n}=e.material;for(let e of[`kind`,`grey`,`rise`,`lift`,`key`,`pin`])n[e].value=t[e];for(let e of[`frame`,`rig`,`hue`,`tint`,`rims`,`gel`,`strip`])n[e].value.copy(t[e])}var it=1024,U=4,at=4,ot=e=>new Float32Array(Math.ceil(e/it)*it*4);function st(e,t,n,r){let i=e.length/3,a=Math.ceil(i/U)*U,o=ot(a*3);for(let a=0;a<i*3;a++){for(let i=0;i<3;i++)o[a*4+i]=(t[e[a]*3+i]-n[i])/r;o[a*4+3]=e[a]}let s=[new Float32Array(a/U*6)],[c]=s;for(let e=0;e<c.length/6;e++)for(let t=0;t<3;t++){let n=1/0,r=-1/0;for(let a=e*U*3;a<Math.min(i,(e+1)*U)*3;a++)n=Math.min(n,o[a*4+t]),r=Math.max(r,o[a*4+t]);c[e*6+t]=n,c[e*6+3+t]=r}for(;s.at(-1).length>6;){let e=s.at(-1),t=e.length/6,n=new Float32Array(Math.ceil(t/at)*6);for(let r=0;r<n.length/6;r++)for(let i=0;i<3;i++){let a=1/0,o=-1/0;for(let n=r*at;n<Math.min(t,(r+1)*at);n++)a=Math.min(a,e[n*6+i]),o=Math.max(o,e[n*6+3+i]);n[r*6+i]=a,n[r*6+3+i]=o}s.push(n)}let l=s.reduce((e,t)=>e+t.length/6,0),u=ot(l*2),d=0,f=(e,t)=>{let n=d++*8,r=s[e];for(let e=0;e<3;e++)u[n+e]=r[t*6+e],u[n+4+e]=r[t*6+3+e];if(u[n+7]=e?-1:t*U,e){let n=Math.min(s[e-1].length/6,(t+1)*at);for(let r=t*at;r<n;r++)f(e-1,r)}u[n+3]=d};return f(s.length-1,0),{nodes:u,leaves:o,count:l}}var ct=2.2,lt=`
  uint linkOf(float vertex, float share) { return uint(vertex + 1.) << 13 | uint(sqrt(clamp(share, 0., 1.)) * 8191. + .5); }
  int linkVertex(uint link) { return int(link >> 13) - 1; }
  float linkShare(uint link) { float root = float(link & 8191u) / 8191.; return root * root; }
`,ut=`
  uniform sampler2D nodes, leaves;
  uniform int nodeCount;
  ${lt}
  vec4 texel(sampler2D map, int i) { return texelFetch(map, ivec2(i % ${it}, i / ${it}), 0); }

  uint follow(vec3 o, vec3 d, float side) {
    vec3 inverse = 1. / (d + vec3(equal(d, vec3(0.))) * 1.e-7);
    float best = ${ct}, found = -1.;
    int node = 0;
    while (node < nodeCount) {
      vec4 low = texel(nodes, node * 2), high = texel(nodes, node * 2 + 1);
      vec3 a = (low.xyz - o) * inverse, b = (high.xyz - o) * inverse;
      vec3 near = min(a, b), far = max(a, b);
      bool missed = max(max(near.x, near.y), max(near.z, 0.)) > min(min(far.x, far.y), min(far.z, best));
      node = missed ? int(low.w) : node + 1;
      if (missed || high.w < 0.) continue;
      for (int t = 0; t < ${U}; t++) {
        int at = (int(high.w) + t) * 3;
        vec4 p = texel(leaves, at), q = texel(leaves, at + 1), r = texel(leaves, at + 2);
        vec3 e = q.xyz - p.xyz, f = r.xyz - p.xyz, g = cross(d, f), s = o - p.xyz, h = cross(s, e);
        float det = side * dot(e, g), u = side * dot(s, g), v = side * dot(d, h);
        float reach = side * dot(f, h) / max(det, 1.e-14);
        if (det > 1.e-13 && u >= 0. && v >= 0. && u + v <= det && reach > 0. && reach < best) {
          best = reach;
          float w = det - u - v;
          found = w > max(u, v) ? p.w : u > v ? q.w : r.w;
        }
      }
    }
    return found < 0. ? 0u : linkOf(found, best / ${ct});
  }
`,W=2048,dt=1.02,ft=.0015,pt={look:16,ask:4,light:1,trade:8},mt=44,ht=new c(0,1,0),gt=.73,_t={absorb:.85,scatter:2.5},vt=.2,yt=.3,bt=.73,xt=Object.freeze([`sky`,`kin`,`glow`,`lean`]),St=(e,t)=>new i(W,e,{type:E,minFilter:g,magFilter:g,depthBuffer:!1,...t}),Ct=e=>St(Math.ceil(e/W),{count:xt.length}),wt=`
  ivec2 sheetCell(int i) { return ivec2(i % ${W}, i / ${W}); }
  // O mesmo texel como lugar na tela, dentro do bloco de uma folha com varios blocos empilhados.
  vec4 sheetPlace(int block, int rows, int blocks) {
    vec2 cell = vec2(sheetCell(gl_VertexID) + ivec2(0, block * rows)) + .5;
    return vec4(cell / vec2(${W}, rows * blocks) * 2. - 1., 0., 1.);
  }
`,Tt=`
  float joined(float a, float b) {
    vec2 steps = floor(clamp(vec2(a, b), 0., 1.) * ${mt}. + .5);
    return steps.x + steps.y * 45.;
  }
`,Et=`
  vec2 parted(float both) {
    float high = floor((both + .5) / 45.);
    return vec2(both - high * 45., high) / ${mt}.;
  }
`,Dt=`
  void layAxes(vec3 n, out vec3 tx, out vec3 ty) {
    float side = n.z < 0. ? -1. : 1.;
    float a = -1. / (side + n.z), b = n.x * n.y * a;
    tx = vec3(1. + side * n.x * n.x * a, side * b, -side * n.x);
    ty = vec3(b, side + n.y * n.y * a, -n.y);
  }
`,Ot=e=>e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`),kt=e=>new l({glslVersion:k,depthTest:!1,depthWrite:!1,toneMapped:!1,...e}),At={blending:5,blendSrc:201,blendDst:201},jt=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,{value:t}])),Mt=()=>new l({glslVersion:k,side:2,colorWrite:!1,vertexShader:`
      void main() { gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }
    `,fragmentShader:`
      layout(location = 0) out vec4 outColor;
      void main() { outColor = vec4(1.); }
    `}),Nt=e=>kt({...At,uniforms:jt({depths:e,lens:new P,toward:new c,flux:new c,shares:[,,,,,,].fill(0),area:0,nudge:0,rows:1}),vertexShader:`
      uniform sampler2DShadow depths;
      uniform mat4 lens;
      uniform vec3 toward, flux;
      uniform float area, nudge, shares[6];
      uniform int rows;
      out vec4 vSky, vLean, vFirst, vSecond;  // nas duas ultimas, as lampadas, de tres em tres
      ${wt}
      ${Dt}
      void main() {
        gl_Position = sheetPlace(0, rows, 1);
        gl_PointSize = 1.;
        vec3 n = normalize(normal), tx, ty;
        layAxes(n, tx, ty);
        float c = dot(n, toward);
        float lit = c > 0. ? texture(depths, (lens * vec4(position + (n + toward) * nudge, 1.)).xyz) : 0.;
        float shut = c > 0. ? area * (1. - lit) * ${(1/Math.PI).toFixed(8)} : 0.;
        vSky = vec4(flux * c * lit, shut * c);
        vLean = vec4(toward * dot(flux, vec3(.2126, .7152, .0722)) * lit, shut);
        vFirst = vec4(vec3(shares[0], shares[1], shares[2]) * lit, shut * dot(toward, tx));
        vSecond = vec4(vec3(shares[3], shares[4], shares[5]) * lit, shut * dot(toward, ty));
      }
    `,fragmentShader:`
      in vec4 vSky, vLean, vFirst, vSecond;
      layout(location = 0) out vec4 outSky;
      layout(location = 1) out vec4 outLean;
      layout(location = 2) out vec4 outFirst;
      layout(location = 3) out vec4 outSecond;
      void main() {
        outSky = vSky;
        outLean = vLean;
        outFirst = vFirst;
        outSecond = vSecond;
      }
    `}),Pt=(e,t)=>kt({uniforms:jt({nodes:null,leaves:null,nodeCount:0,rays:e,center:new c,radius:1,block:0,rows:1}),vertexShader:`
      uniform vec3 center;
      uniform float radius;
      uniform int block, rows;
      flat out vec3 vPlace, vFacing;
      ${wt}
      void main() {
        gl_Position = sheetPlace(block, rows, ${t});
        gl_PointSize = 1.;
        vPlace = (position - center) / radius;
        vFacing = normalize(normal);
      }
    `,fragmentShader:`
      uniform vec3 rays[${e.length}];
      uniform int block;
      flat in vec3 vPlace, vFacing;
      layout(location = 0) out uvec4 outLinks;
      ${ut}
      void main() {
        uvec4 links = uvec4(0u);
        for (int i = 0; i < 4; i++) {
          vec3 d = rays[block * 4 + i];
          float side = dot(vFacing, d) < 0. ? -1. : 1.;
          links += follow(vPlace + side * ${ft} * vFacing, d, side) * uvec4(equal(ivec4(i), ivec4(0, 1, 2, 3)));
        }
        outLinks = links;
      }
    `}),Ft=(e,t)=>kt({uniforms:jt({links:null,matter:null,sky:null,inward:null,outward:null,beam:null,rays:e,reach:1,rows:1,first:!1,last:!1}),vertexShader:`
      uniform int rows;
      flat out vec3 vFacing;
      ${wt}
      void main() {
        gl_Position = sheetPlace(0, rows, 1);
        gl_PointSize = 1.;
        vFacing = normalize(normal);
      }
    `,fragmentShader:`
      uniform usampler2D links;
      uniform sampler2D matter, sky, inward, outward, beam;
      uniform vec3 rays[${e.length}];
      uniform float reach;  // mm at the end of the scale of the paths
      uniform int rows;
      uniform bool first, last;
      flat in vec3 vFacing;
      layout(location = 0) out vec4 outInward;   // luz que a parede manda para dentro da carne
      layout(location = 1) out vec4 outOutward;  // luz que a pele manda para fora
      layout(location = 2) out vec4 outKin;      // luz das outras peles; ate a ultima rodada, a que entra na carne
      layout(location = 3) out vec4 outGlow;
      ${lt}
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        vec4 wall = texelFetch(matter, cell, 0);                       // cor da pele opaca, parte aberta para a carne
        vec4 dye = texelFetch(matter, cell + ivec2(0, rows), 0);       // absorcao por mm, indice de refracao
        vec4 grain = texelFetch(matter, cell + ivec2(0, 2 * rows), 0);  // desvios por mm; no alfa, se e vidro
        vec3 scatter = grain.rgb;
        float leaves = ${bt} / (dye.a * dye.a);
        vec3 slab = texelFetch(matter, cell + ivec2(0, 3 * rows), 0).rgb;
        vec4 front = texelFetch(sky, cell, 0);
        vec3 a = 1. + 2. / ${gt} * dye.rgb / scatter, b = sqrt(max(a * a - 1., vec3(1.e-6)));
        vec3 dim = .5 * ${gt} * b * scatter, lost = ${_t.absorb} * dye.rgb + ${_t.scatter.toFixed(1)} * scatter;

        vec3 seen = vec3(0.), stays = vec3(0.), crosses = vec3(0.), arrives = vec3(0.), through = vec3(0.), pierced = vec3(0.);
        float air = 0., meat = 0., ahead = 0.;
        for (int j = 0; j < ${t}; j++) {
          uvec4 four = texelFetch(links, cell + ivec2(0, j * rows), 0);
          for (int i = 0; i < 4; i++) {
            uint link = i == 0 ? four.x : i == 1 ? four.y : i == 2 ? four.z : four.w;
            if (link == 0u) continue;
            int other = linkVertex(link);
            ivec2 there = ivec2(other % ${W}, other / ${W});
            float c = dot(vFacing, rays[j * 4 + i]);
            if (c > 0.) {
              seen += c * texelFetch(outward, there, 0).rgb;
              air += c;
              continue;
            }
            // Kubelka-Munk ao longo do caminho; a luz difusa anda em media o dobro da espessura, dai a metade.
            float into = -c, path = linkShare(link) * reach;
            vec3 e = exp(-dim * path);
            vec3 span = max(1. - e * e, vec3(1.e-5));
            vec3 r = 1. / (a + b * (1. + e * e) / span);
            vec3 t = r * b * 2. * e / span;
            stays += into * r;
            crosses += into * t;
            arrives += into * t * texelFetch(inward, there, 0).rgb;
            meat += into;
            // Parte da luz atravessa sem desviar, e de frente: e o que acende a carne fina contra a lampada.
            float straight = into * into * into;
            vec3 clear = straight * exp(-lost * path);
            through += clear;
            pierced += clear * texelFetch(beam, there, 0).rgb;
            ahead += straight;
          }
        }
        vec3 kin = clamp(front.a, 0., 1.) * seen / max(air, 1.e-4);
        vec3 light = front.rgb + kin;
        vec3 entering = wall.a * .945 * light;
        vec3 turned = wall.rgb + wall.a * (1. - leaves);
        meat = max(meat, 1.e-4);
        through /= max(ahead, 1.e-4);
        // Na primeira rodada a parede do outro lado ainda nao falou: vale supor que esta igual a esta.
        stays = (first ? stays + crosses : stays) / meat;
        arrives = first ? vec3(0.) : arrives / meat;
        pierced = first ? through * entering : pierced / max(ahead, 1.e-4);
        vec3 strays = entering * (1. - through) / (1. + ${vt} * dye.rgb / scatter) + pierced * (wall.rgb + .05 * wall.a);
        vec3 within = (stays * strays + arrives) / (1. - stays * turned);
        vec3 leaving = wall.a * leaves * within, onward = wall.a * .95 * pierced;
        outInward = vec4(strays + turned * within, 0.);
        outOutward = vec4((wall.rgb + .055 * wall.a) * light + leaving + onward, 0.);
        outKin = vec4(last ? kin : entering, 0.);
        // O vidro nao guarda luz: a camera ve atraves dele, e contar aqui o que o atravessa seria contar duas vezes.
        vec3 glow = (leaving + ${yt.toFixed(2)} * onward) / max(wall.a * .945 * slab, vec3(1.e-5));
        outGlow = vec4(grain.a > 0. ? vec3(0.) : glow, 0.);
      }
    `}),It=()=>kt({uniforms:jt({sky:null,lean:null,first:null,second:null,kin:null,glow:null,rows:1}),vertexShader:`
      uniform int rows;
      ${wt}
      void main() {
        gl_Position = sheetPlace(0, rows, 1);
        gl_PointSize = 1.;
      }
    `,fragmentShader:`
      uniform sampler2D sky, lean, first, second, kin, glow;
      layout(location = 0) out vec4 outSky;
      layout(location = 1) out vec4 outKin;
      layout(location = 2) out vec4 outGlow;
      layout(location = 3) out vec4 outLean;
      ${Tt}
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        vec3 a = texelFetch(first, cell, 0).rgb, b = texelFetch(second, cell, 0).rgb;
        vec4 front = texelFetch(sky, cell, 0);
        outSky = vec4(front.rgb, 1. - front.a);
        outKin = vec4(texelFetch(kin, cell, 0).rgb, joined(a.x, b.x));
        outGlow = vec4(texelFetch(glow, cell, 0).rgb, joined(a.y, b.y));
        outLean = vec4(texelFetch(lean, cell, 0).xyz, joined(a.z, b.z));
      }
    `}),Lt=()=>kt({uniforms:jt({sky:null,lean:null,first:null,second:null,rows:1}),vertexShader:`
      uniform int rows;
      flat out vec3 vFacing;
      ${wt}
      void main() {
        gl_Position = sheetPlace(0, rows, 1);
        gl_PointSize = 1.;
        vFacing = normalize(normal);
      }
    `,fragmentShader:`
      uniform sampler2D sky, lean, first, second;
      flat in vec3 vFacing;
      layout(location = 0) out vec4 outHorizon;
      ${Dt}
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        float high = texelFetch(sky, cell, 0).a, all = texelFetch(lean, cell, 0).a;
        vec3 tx, ty;
        layAxes(vFacing, tx, ty);
        vec3 aside = 1.5 * (texelFetch(first, cell, 0).a * tx + texelFetch(second, cell, 0).a * ty);
        outHorizon = vec4(-aside - (6. * high - 3. * all) * vFacing, 1. - 2. * all + 3. * high);
      }
    `});function Rt({attributes:e,boundingSphere:t}){let n=new j;n.boundingSphere=t;for(let[t,r]of Object.entries(e))n.setAttribute(t,r);return n}function zt(e){let n=new _(e,it,e.length/4/it,t,y);return n.needsUpdate=!0,n}var Bt=class{constructor(e,{rays:t=64,rounds:n=12,mapSize:r=1024}={}){this.renderer=e,this.rays=t,this.blocks=t/4,this.rounds=n,this.mapSize=r;let a=Ke(t),{blocks:o}=this,s=new N(r,r,C);s.compareFunction=515,s.minFilter=s.magFilter=x,this.shade=new i(r,r,{format:p,minFilter:g,magFilter:g,depthTexture:s}),this.camera=new I,this.solid=new L(void 0,Mt()),this.light=new f(void 0,Nt(s)),this.link=new f(void 0,Pt(a,o)),this.trade=new f(void 0,Ft(a,o)),this.settle=new f(void 0,It()),this.horizon=new f(void 0,Lt()),this.skin=new f,this.sums=null,this.swaps=null;for(let e of this.#e)e.frustumCulled=!1,e.matrixAutoUpdate=!1}get#e(){return[...this.#t,this.skin]}get#t(){return[this.solid,this.light,this.link,this.trade,this.settle,this.horizon]}totalSteps(e){return this.blocks+4+e+this.rounds}begin({creature:e,skin:t,studio:n,sheets:r,angle:i=0}){return{steps:this.#i(e,t,n,r,i),done:!1}}run(e,t){let n=this.renderer.getRenderTarget(),r=0,i=0;for(;!e.done&&(i===0||r<t);){let{done:t,value:n}=e.steps.next();e.done=!!t,t||(r+=n??1,i++)}return this.renderer.setRenderTarget(n),{done:e.done,steps:i}}#n(e,t){this.renderer.setRenderTarget(e),this.renderer.render(t,this.camera)}#r(e,t,n){this.renderer.setRenderTarget(e),this.renderer.setClearColor(0,0),this.renderer.clear(t,n,!1)}*#i(e,t,n,r,i){let{geometry:a}=e,{center:o,radius:s}=a.boundingSphere,c=r.height;e.light??={points:Rt(a)};let{points:l}=e.light;if(e.light.links||(yield*this.#s(e,c)),e.light.matter||(yield*this.#c(e,t,c)),this.sums?.height!==c){for(let e of[this.sums,...this.swaps??[]])e?.dispose();let[e,...t]=[0,1,2].map(()=>St(c,{count:4}));Object.assign(this,{sums:e,swaps:t})}let{sums:u,shade:d,solid:f,light:p,camera:m}=this,h=s*dt,{uniforms:g}=p.material;this.#r(u,!0,!1);for(let{direction:e,flux:t,shares:r,area:_}of n.clusters){m.left=m.bottom=-h,m.right=m.top=h,m.near=s*.5,m.far=s*3.5,m.updateProjectionMatrix();let n=g.toward.value.copy(e).applyAxisAngle(ht,i);m.position.copy(n).multiplyScalar(s*2).add(o),m.up.set(0,Math.abs(n.y)>.9?0:1,+(Math.abs(n.y)>.9)),m.lookAt(o),m.updateMatrixWorld(),g.lens.value.makeScale(.5,.5,.5).setPosition(.5,.5,.5),g.lens.value.multiply(m.projectionMatrix).multiply(m.matrixWorldInverse),g.flux.value.fromArray(t),g.shares.value=r,g.area.value=_,g.nudge.value=3.2*h/this.mapSize,g.rows.value=c,f.geometry=a,p.geometry=l,this.#r(d,!1,!0),this.#n(d,f),this.#n(u,p),yield pt.light}e.light.horizon||this.#o(e,t,c);let{trade:_,settle:v}=this;for(let t=0;t<this.rounds;t++){let[n,r]=t%2?this.swaps:[...this.swaps].reverse(),i=_.material.uniforms;i.links.value=e.light.links.texture,i.matter.value=e.light.matter.texture,i.sky.value=u.textures[0],i.inward.value=n.textures[0],i.outward.value=n.textures[1],i.beam.value=n.textures[2],i.reach.value=ct*s*1e3,i.rows.value=c,i.first.value=t===0,i.last.value=t===this.rounds-1,_.geometry=l,this.#n(r,_),v.material.uniforms.kin.value=r.textures[2],v.material.uniforms.glow.value=r.textures[3],t<this.rounds-1&&(yield pt.trade)}this.#a(v,c),v.geometry=l,this.#n(r,v)}#a({material:{uniforms:e}},t){[`sky`,`lean`,`first`,`second`].forEach((t,n)=>{e[t].value=this.sums.textures[n]}),e.rows.value=t}#o({light:e},t,n){let{horizon:r}=this;e.horizon=St(n),this.#a(r,n),r.geometry=e.points,this.#n(e.horizon,r),t.uniforms.horizon.value=e.horizon.texture}*#s(e,t){let{light:n,tree:r,geometry:i}=e,{uniforms:a}=this.link.material,o=St(t*this.blocks,{format:F,type:C,internalFormat:`RGBA32UI`}),s=zt(r.nodes),c=zt(r.leaves);try{for(let e=0;e<this.blocks;e++)a.nodes.value=s,a.leaves.value=c,a.nodeCount.value=r.count,a.center.value.copy(i.boundingSphere.center),a.radius.value=i.boundingSphere.radius,a.block.value=e,a.rows.value=t,this.link.geometry=n.points,this.#n(o,this.link),yield pt.look;n.links=o,e.tree=null}finally{s.dispose(),c.dispose(),n.links||o.dispose()}}*#c({light:e},t,n){let r=St(n*4);t.uniforms.matter.value=null;try{for(let i=1;i<=4;i++)this.skin.geometry=e.points,this.skin.material=t,t.uniforms.ask.value.set(i,n),t.uniformsNeedUpdate=!0,this.#n(r,this.skin),yield pt.ask;e.matter=r}finally{t.uniforms.ask.value.set(0,n),t.uniforms.matter.value=e.matter?.texture??null,t.uniformsNeedUpdate=!0,e.matter||r.dispose()}}forget(e){e.light?.links?.dispose(),e.light?.matter?.dispose(),e.light?.horizon?.dispose(),e.light?.points.dispose(),e.light=null}async prepare(e){let t=this.#t;for(let n of t)n.geometry=e;let n=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.shade);let r=t.map(e=>this.renderer.compileAsync(e,this.camera));this.renderer.setRenderTarget(n),await Promise.all(r);let i=this.renderer.getContext();if(!i.isContextLost())for(let{material:e}of t){let t=this.renderer.properties.get(e).currentProgram?.program;t&&i.getProgramParameter(t,i.LINK_STATUS)||console.warn(`Light program unavailable:`,t?i.getProgramInfoLog(t):`no program`)}}dispose(){this.shade.depthTexture.dispose(),this.shade.dispose();for(let e of[this.sums,...this.swaps??[]])e?.dispose();for(let{material:e}of this.#t)e.dispose()}},Vt=Object.freeze({b03:[[.99,.9,.88],[1.04,.92,.95],[1.25,1.19,1.17],[1.09,.99,1]],b06:[[.99,.91,.86],[1.09,1.07,1.04],[1.2,.93,.91],[1.06,1,.96]],s07b:[[1.52,1.52,1.58],[1.6,1.6,1.6],[1.6,1.6,1.6],[.95,1,1.07]],s24:[[.95,1.01,.92],[.98,.98,.93],[1.06,1.06,1],[.95,.92,.83]],s10b:[[1.25,1.01,1],[1.09,1.09,1.12],[1.01,1,1],[1.01,1.01,1.02]],b10:[[1.04,1.03,1.04],[.9,.86,.91],[1.6,1.6,1.15],[1.06,1.05,1.04]],b04:[[1.06,1.05,1.02],[1.16,1.15,1.12],[1.08,1.09,1.07],[1.1,1.1,1.08]],b05:[[.91,.63,.74],[1.17,.67,.77],[.72,.56,.8],[1.15,.92,1.14]],b01c:[[.96,.93,.89],[.94,.94,.99],[.99,.92,.88],[.81,.76,.73]],b09b:[[.97,.79,.81],[.64,.71,.86],[1,1,1],[.91,.92,.98]],b02:[[1.11,1.22,1.06],[.84,.79,.75],[.81,.8,1],[1.01,.98,1.36]],b07b:[[1.07,.73,.73],[1.44,1.24,1.18],[1.6,1.6,1.6],[.99,1.05,1.05]],b08:[[.69,.71,.66],[.76,.77,.71],[.98,.91,.8],[.98,.97,.98]]}),Ht=.54,Ut=.38,Wt=.63,Gt=.69,Kt=.42,qt=Object.freeze([`vKin`,`vGlow`,`vLean`,`vNormal`,`vWall`,`vBody`]),Jt=Object.freeze({s07b:{BLACK:1,PALE:3}}),Yt=.5,Xt=Object.freeze({all:0,flesh:1,glass:2}),Zt=`
  uniform float time, sway;
  uniform vec4 pokes[4];   // xyz lugar do toque, w idade em segundos (negativa: vaga livre)
  uniform vec4 pushes[4];  // xyz para onde empurra, w forca
  uniform vec4 hover;             // xyz lugar do cursor, w presenca
  uniform vec4 grab;              // xyz onde a pele foi pega, w alcance
  uniform vec3 pull;              // quanto o dedo ja puxou

  vec3 shift = vec3(0.), tilt = vec3(0.);

  // Corrente de agua: empurra em d, viaja em k e chega atrasada na ponta. bend = gradiente e valor da flexibilidade.
  void current(vec3 q, vec3 n, vec4 bend, vec3 d, vec3 k, float lag, float phase) {
    float a = dot(k, q) - lag * bend.w - phase;
    float s = sin(a), c = cos(a);
    shift += d * s * bend.w;
    tilt += dot(d, n) * (s * bend.xyz + c * bend.w * (k - lag * bend.xyz));
  }

  // O corpo inteiro respira e balanca devagar; as pontas ondulam. O orgao verga de lado, quase sem esticar.
  void live(vec3 q, vec3 n, vec4 bend, vec3 axis) {
    float along = .8 * bend.w;
    vec3 m = n - along * dot(axis, n) * axis;
    current(q, m, bend, sway * vec3(.052, .014, .030), vec3(1.5, 2.8, .9), 1.9, .95 * time);
    current(q, m, bend, sway * vec3(-.020, .030, .036), vec3(3.6, -1.3, 2.7), 2.7, 1.62 * time + 1.3);
    current(q, m, bend, sway * vec3(.013, -.017, .019), vec3(-5.2, 4.4, 3.2), 3.3, 2.84 * time + 4.1);
    shift -= along * dot(axis, shift) * axis;
    vec3 turn = sway * vec3(.020 * sin(.53 * time), .030 * sin(.31 * time + .8), .026 * sin(.44 * time + 2.1));
    shift += cross(turn, q) + sway * vec3(0., .008 * sin(.67 * time), 0.);
    tilt -= cross(turn, n);
    shift += q * sway * .0065 * sin(1.13 * time);
  }

  // Um toque: a mola afunda e volta no lugar, e um anel se abre da beira dela. O anel e largo: mais ingreme que isto, ele
  // espremeria ate virar lasca o orgao por onde passa.
  float pulse(float r, float age) {
    float dent = exp(-46. * r * r - 3.9 * age) * cos(9.5 * age);
    float front = r - .8 * age;
    float ring = .46 * (1. - exp(-30. * r * r)) * sin(11. * front) * exp(-9. * front * front - 1.7 * age);
    return (dent + ring) * (1. - exp(-24. * age));
  }

  void touched(vec3 q, vec3 n, vec4 bend) {
    for (int i = 0; i < 4; i++) {
      if (pokes[i].w < 0.) continue;
      vec3 away = q - pokes[i].xyz;
      float r = max(length(away), 1.e-3);
      float now = pulse(r, pokes[i].w);
      float slope = (pulse(r + .01, pokes[i].w) - now) * 100.;
      float give = pushes[i].w * (.45 + .55 * bend.w);
      shift += pushes[i].xyz * now * give;
      tilt += dot(pushes[i].xyz, n) * (slope * give / r * away + now * pushes[i].w * .55 * bend.xyz);
    }
    // O cursor: as pontas se inclinam para ele e a pele em volta estremece de leve.
    vec3 away = q - hover.xyz;
    float r = max(length(away), 1.e-3);
    float near = hover.w * exp(-7. * r * r);
    float lean = -.16 * near * bend.w;
    shift += away * lean;
    tilt += dot(away, n) * (lean * -14. * away - .16 * near * bend.xyz);
    // Tudo ali anda junto para fora e para dentro: pela normal, cada conta e cada haste incharia.
    vec3 rise = hover.xyz / max(length(hover.xyz), .2);
    float a = 24. * r - 5.2 * time;
    shift += rise * .0034 * near * sin(a);
    tilt += dot(rise, n) * .0034 * near * 24. * cos(a) / r * away;
    // O dedo: a pele pega vem junto, com a vizinhanca.
    away = q - grab.xyz;
    float held = exp(-.5 * dot(away, away) / (grab.w * grab.w));
    float give = held * (.42 + .58 * bend.w);
    shift += pull * give;
    tilt += dot(pull, n) * (held * .58 * bend.xyz - give / (grab.w * grab.w) * away);
  }
`,Qt=e=>xt.map(t=>`${t}${e}`),$t=`
  uniform float radius, fresh;
  uniform vec3 center;
  uniform ivec2 ask;  // x: bloco da folha de materia pedido (0 = desenho normal), y: linhas por bloco
  uniform sampler2D ${[...Qt(`A`),...Qt(`B`)].join(`, `)};
  uniform sampler2D matter;   // o que a pele contou sobre si em cada vertice
  uniform sampler2D horizon;  // para que lado cada vertice enxerga o estudio
  in vec4 color, aGeo, aFlow, aBend, aIds;
  in vec3 aChart;
  in vec2 aPair;   // os dois vertices de quem vem a luz: na malha comum, ele mesmo duas vezes
  in vec3 aSlant;  // quanto a normal passa da media das deles
  // Numa aresta, o centro do pixel pode cair fora do triangulo, e o valor lido ali passaria da conta
  // (pontinhos de outra cor nos vincos): centroid le dentro. So as duas de que o relevo tira derivada nao.
  out vec4 vChart;
  out vec3 vWorld;
  centroid out vec4 vDye, vGeo, vIds, vSky, vKin, vGlow, vLean, vNormal, vWall, vBody;  // em seis delas, o w e uma lampada
  centroid out vec4 vHorizon;
  centroid out vec3 vAxis;
  ${Zt}
  ${wt}
  ${Et}

  // Uma folha neste ponto; em seen, o quanto se ve das duas lampadas que moram no alfa dela. Antes da conta de luz as folhas
  // sao uma textura vazia de 1 x 1, e ler fora dela nao tem resultado definido.
  vec4 lightOf(sampler2D a, sampler2D b, out vec2 seen) {
    ivec2 sa = textureSize(a, 0), sb = textureSize(b, 0);
    if (sa.x < ${W} || sb.x < ${W}) { seen = vec2(0.); return vec4(0.); }
    ivec2 cell0 = sheetCell(int(aPair.x)), cell1 = sheetCell(int(aPair.y));
    ivec2 oneA = clamp(cell0, ivec2(0), sa - 1), twoA = clamp(cell1, ivec2(0), sa - 1);
    ivec2 oneB = clamp(cell0, ivec2(0), sb - 1), twoB = clamp(cell1, ivec2(0), sb - 1);
    vec4 p = texelFetch(a, oneA, 0), q = texelFetch(a, twoA, 0), r = texelFetch(b, oneB, 0), s = texelFetch(b, twoB, 0);
    seen = .5 * mix(parted(p.a) + parted(q.a), parted(r.a) + parted(s.a), fresh);
    return .5 * mix(p + q, r + s, fresh);
  }

  // As cores da pele opaca e da carne nos vertices, e o que eles enxergam.
  void coloured(int i) {
    ivec2 sm = textureSize(matter, 0), sh = textureSize(horizon, 0);
    if (sm.x < ${W} || sh.x < ${W}) return;
    ivec2 cell = clamp(sheetCell(i), ivec2(0), sh - 1);
    vHorizon += .5 * texelFetch(horizon, cell, 0);
    ivec2 mCell = clamp(sheetCell(i), ivec2(0), sm - 1);
    vec4 wall = texelFetch(matter, mCell, 0);
    vWall.rgb += .5 * wall.rgb;
    ivec2 bCell = clamp(mCell + ivec2(0, sm.y / 4 * 3), ivec2(0), sm - 1);
    vBody.rgb += .5 * wall.a * texelFetch(matter, bCell, 0).rgb;
  }

  vec3 octahedron(vec2 e) {
    vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y));
    n.xy += mix(vec2(1.), vec2(-1.), step(vec2(0.), n.xy)) * max(0., -n.z);
    return normalize(n);
  }

  void main() {
    // Pergunta sobre a materia: um ponto por vertice, sem movimento nem luz. O fragmento so precisa saber de que tecido se trata.
    if (ask.x > 0) {
      gl_Position = sheetPlace(ask.x - 1, ask.y, 4);
      gl_PointSize = 1.;
      vWorld = position;
      vSky = vec4(0.); vKin = vec4(0.); vGlow = vec4(0.); vLean = vec4(0.);
      vNormal = vec4(normalize(normal), 0.);
      vWall = vec4(0.); vBody = vec4(0.); vHorizon = vec4(0.);
      vChart = vec4(aChart, uv.y);
      vAxis = vec3(aFlow.xy, uv.x);
      vDye = color;
      vGeo = aGeo;
      vIds = aIds;
      return;
    }
    vec3 n = normalize(normal);
    vec3 q = (position - center) / radius;
    live(q, n, aBend, octahedron(aFlow.xy));
    touched(q, n, aBend);
    // Dobra muito fechada: a conta linear passaria do ponto, entao a inclinacao satura.
    vec3 turned = normalize(n - tilt / sqrt(1. + .18 * dot(tilt, tilt)));
    vWorld = center + radius * (q + shift);
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
    gl_PointSize = 1.;

    vec2 none, first, second, third;
    vSky = lightOf(skyA, skyB, none);
    vKin = lightOf(kinA, kinB, first);
    vGlow = lightOf(glowA, glowB, second);
    vLean = lightOf(leanA, leanB, third);
    // A pele girou: a luz do estudio muda pela projecao dela na normal nova.
    float level = dot(vSky.rgb, vec3(.2126, .7152, .0722));
    vSky.rgb *= clamp(1. + dot(vLean.xyz, turned - n + aSlant) / max(level, 1.e-4), .25, 2.2);

    vNormal = vec4(turned, first.y);
    vWall = vec4(0., 0., 0., second.y);
    vBody = vec4(0., 0., 0., third.y);
    vHorizon = vec4(0.);
    vKin.a = first.x;
    vGlow.a = second.x;
    vLean.a = third.x;
    coloured(int(aPair.x));
    coloured(int(aPair.y));
    vChart = vec4(aChart, uv.y);
    vAxis = vec3(aFlow.xy, uv.x);
    vDye = color;
    vGeo = aGeo;
    vIds = aIds; // um peso por material: no fragmento vale o do vertice mais perto, como no tracador
  }
`,en=`
  #define PI 3.141592653589793
`,tn=`
  uniform vec3 lampDirection[6];
  uniform vec3 lampFlux[6];
  uniform float lampSpread[6];
  uniform samplerCube reflections;
  uniform float reflectionLevels;
  uniform mat3 turn;
  uniform vec3 trim[4];  // acerto fino da luz difusa, um por material
  uniform int taps;
  uniform ivec2 ask;
  uniform float exposure;     // 1 na camera do filme; muda com o lado de onde se olha
  in vec4 vChart;
  in vec3 vWorld;
  centroid in vec4 vDye, vGeo, vIds, vSky, vKin, vGlow, vLean, vNormal, vWall, vBody, vHorizon;
  centroid in vec3 vAxis;
  layout(location = 0) out vec4 outColor;

  float lightness(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }

  #ifdef GLASS
    uniform int part;          // PARTS
    uniform sampler2D behind;  // a luz que chega por tras do vidro; no alfa, os mm de vidro somados
    uniform vec4 pane;         // tamanho do pixel e do borrao, em partes da tela; o borrao, a um metro

    // O que se ve pelo vidro. A superficie dele nao e polida: quanto mais longe a coisa, mais borrada. Vale a media.
    vec4 blurred() {
      vec2 at = gl_FragCoord.xy * pane.xy, wide = pane.zw * gl_FragCoord.w;
      float level = log2(max(.6 * wide.y * float(textureSize(behind, 0).y), 1.));
      vec4 sum = vec4(0.);
      for (int i = 0; i < 8; i++) {
        float turned = float(i) * 2.39996;
        sum += textureLod(behind, at + sqrt((float(i) + .5) / 8.) * wide * vec2(cos(turned), sin(turned)), level);
      }
      return sum / 8.;
    }
  #endif

  ${Dt}

  // Quanto do estudio se ve na direcao d; o resto, outra parte da criatura tapa.
  float clearing(vec3 d) { return clamp(vHorizon.w + dot(vHorizon.xyz, d), 0., 1.); }

  // O estudio visto num espelho com esta rugosidade, ja sem as lampadas, que brilham a parte.
  vec3 mirrored(vec3 d, float a) {
    float r = sqrt(a);
    return textureLod(reflections, turn * d, reflectionLevels * r * (2. - r)).rgb;
  }

  // GGX com a mesma mascara do filme, dividido como la: f vezes o cosseno da luz.
  float lobe(float nh, float a, float nv, float nl) {
    float den = 1. + (a * a - 1.) * nh * nh;
    return a * a / (PI * den * den) * maskGel(nv, a) * maskGel(nl, a) / (4. * nv);
  }

  // Quanto da luz do estudio inteiro um verniz desta rugosidade devolve (Karis).
  float varnish(float a, float nv, float f0) {
    vec4 r = sqrt(a) * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04);
    float k = min(r.x * r.x, exp2(-9.28 * nv)) * r.x + r.y;
    vec2 ab = vec2(-1.04, 1.04) * k + r.zw;
    return max(f0 * ab.x + ab.y, 0.);
  }

  // Relevo fino do tecido: a altura do filme, derivada nos eixos da tela, com o mesmo teto de inclinacao.
  vec3 relief(Tissue m, vec3 n, float nv, vec3 v) {
    vec3 cx = dFdx(vChart.xyz), cy = dFdy(vChart.xyz);
    vec3 wx = dFdx(vWorld) * 1.e3, wy = dFdy(vWorld) * 1.e3;
    float fine = 1. - smoothstep(.12, .42, max(length(cx), length(cy)));
    if (fine <= 0.) return n;
    // As tres alturas saem de um laco que o compilador nao consegue desenrolar: a funcao entra uma vez, nao tres.
    vec2 rise = vec2(0.);
    for (int i = 0; i < taps; i++) {
      float right = float(i == 1), down = float(i == 2);
      rise += microHeight(m, vChart.xyz + right * cx + down * cy) * (vec2(right, down) - float(i == 0));
    }
    vec3 a = cross(wy, n), b = cross(n, wx);
    float det = dot(wx, a);
    vec3 g = (rise.x * a + rise.y * b) * (reliefScale * fine) / (abs(det) < 1.e-9 ? 1.e-9 : det);
    float cap = reliefCap(m);
    vec3 bumped = normalize(n - g * inversesqrt(1. + dot(g, g) / (cap * cap)));
    return normalize(mix(n, bumped, smoothstep(.05, .21, min(nv, dot(bumped, v)))));
  }

  // O pigmento que a luz encontra na carne. O filme o soma ao longo do caminho, que anda milimetros antes de sair: mancha
  // menor que isso se dilui, e mais na cor que a carne quase nao absorve. Conta ajustada ao mesmo passeio, simulado.
  vec3 pigment(Tissue m) {
    #ifdef GLASS
      if (m.id == GLASS) return m.sigmaA;
    #endif
    vec3 tight = 520. / max(m.geo.z, .02) + .13 / m.mfp + 2.07 * m.sigmaA;
    return m.sigmaA * (1. + (concentrationAt(m, m.chart) - 1.) * tight / sqrt(tight * tight + 1.e7));
  }

  // Quanto da luz que entra na carne sai de novo (Kubelka-Munk). Uma placa iluminada dos dois lados, com a espessura
  // corrigida pela curva: numa haste a luz sai por toda a volta, entao ela vale menos; numa bolinha, menos ainda.
  vec3 flesh(Tissue m, vec3 dyed, vec3 wall, float enter, float inside) {
    float depth = max(m.geo.z, .02) * 1.e-3 / (1. + ${Wt} * clamp(m.geo.x * m.geo.z, 0., 2.));
    vec3 absorb = ${Ht} * dyed, scatter = ${Ut} / m.mfp;
    vec3 lost = sqrt(absorb / (absorb + scatter)) * tanh(min(depth * sqrt(absorb * (absorb + scatter)), vec3(20.)));
    vec3 back = (1. - lost) / (1. + lost);
    return enter * (1. - inside) * back / (1. - (${Gt} * wall + enter * inside) * back);
  }

  Tissue tissueOf(int id) {
    return evalTissue(vChart.xyz, vDye, vGeo, vec4(vAxis.xy, 0., float(id)), vec2(vAxis.z, vChart.w), id);
  }

  #ifdef BLACK
    // Ground that is part black, part pale: the parts come from the vertices. One absorbs a thousand times more than the other, so the
    // absorption goes from one to the other in equal ratios; a plain average would stay black almost to the end.
    void soften(inout Tissue m) {
      bool black = m.id == BLACK;
      float part = black ? vIds[PALE] : vIds[BLACK];
      part /= max(vIds[BLACK] + vIds[PALE], 1.e-4);
      if ((black || m.id == PALE) && part > 0.) {
        Tissue other = tissueOf(black ? PALE : BLACK);
        m.sigmaA = exp(mix(log(max(m.sigmaA, vec3(1.e-4))), log(max(other.sigmaA, vec3(1.e-4))), part));
        m.albedo = mix(m.albedo, other.albedo, part);
        m.cortex = mix(m.cortex, other.cortex, part);
        m.mfp = mix(m.mfp, other.mfp, part);
        m.eta = mix(m.eta, other.eta, part);
        m.alpha = mix(m.alpha, other.alpha, part);
      }
    }
  #endif

  void main() {
    int id = vIds.x >= max(vIds.y, max(vIds.z, vIds.w)) ? 0 : vIds.y >= max(vIds.z, vIds.w) ? 1 : vIds.z >= vIds.w ? 2 : 3;
    #ifdef GLASS
      if (part > 0 && (id == GLASS) != (part == ${Xt.glass})) discard;
    #endif
    Tissue m = tissueOf(id);
    #ifdef BLACK
      soften(m);
    #endif

    // --- a materia, sem luz: e tudo o que se pergunta sobre um vertice
    float enter = max(1. - m.cortex - m.nap, 0.), inside = 1. - ${Kt} / (m.eta * m.eta);
    float share = pileShare / (pilePower + 1.);
    vec3 wall = m.cortex * m.albedo + m.nap * mix(m.albedo * m.albedo, m.napColor, share);
    vec3 dyed = pigment(m), whole = flesh(m, dyed, wall, enter, inside);
    if (ask.x > 0) {
      float isGlass = 0.;
      #ifdef GLASS
        if (id == GLASS) isGlass = 1.;
      #endif
      outColor = ask.x == 1 ? vec4(wall, enter)
        : ask.x == 2 ? vec4(dyed * 1.e-3, m.eta)
        : ask.x == 3 ? vec4(1.e-3 / m.mfp, isGlass)
        : vec4(whole, 0.);
      return;
    }

    vec3 v = normalize(cameraPosition - vWorld);
    vec3 smoothed = normalize(vNormal.xyz);
    float edge = dot(smoothed, v);
    if (edge < .05) smoothed = normalize(smoothed + v * (.05 - edge));
    vec3 n = relief(m, smoothed, max(edge, .05), v);
    float nv = max(dot(n, v), .03);
    vec3 dx = dFdx(n), dy = dFdy(n);
    float wobble = min(.35 * (dot(dx, dx) + dot(dy, dy)), .12);

    // --- luz difusa: a do estudio, a das peles vizinhas e a que volta de dentro da carne
    float open = clamp(vSky.a, 0., 1.);
    float relit = clamp(1. + dot(vLean.xyz, n - smoothed) / max(lightness(vSky.rgb), 1.e-4), .3, 2.);
    vec3 skinLight = vSky.rgb * relit + vKin.rgb;
    float grazing = dielectricF(nv, 1. / m.eta);
    // A malha reduzida deixa a fronteira entre dois materiais no meio de placas grandes, onde um corte seco viraria
    // remendo. Perto dela valem as cores dos vertices, que sao as mesmas vistas dos dois lados.
    vec4 rest = vIds - 2. * vec4(equal(ivec4(id), ivec4(0, 1, 2, 3)));
    float next = max(max(rest.x, rest.y), max(rest.z, rest.w));
    float meld = 1. - smoothstep(0., ${Yt.toFixed(2)}, max(max(vIds.x, vIds.y), max(vIds.z, vIds.w)) - next);
    vec3 crust = m.cortex * m.albedo;
    crust *= mix(vec3(1.), vWall.rgb / max(wall, vec3(1.e-4)), meld);
    vec3 body = mix(enter * whole, vBody.rgb, meld);
    vec3 light = crust * skinLight + (1. - grazing) * body * vGlow.rgb * mix(1., relit, .4);

    light *= trim[0] * vIds.x + trim[1] * vIds.y + trim[2] * vIds.z + trim[3] * vIds.w;

    // --- brilho e veludo das lampadas
    vec3 tx, ty;
    layAxes(n, tx, ty);
    vec3 wo = vec3(dot(v, tx), dot(v, ty), nv);
    float skin = m.alpha * m.alpha + wobble, coat = wetAlpha41 * wetAlpha41 + wobble;
    vec3 shine = vec3(0.), fuzz = vec3(0.);
    for (int i = 0; i < 6; i++) {
      vec3 l = lampDirection[i];
      float nl = dot(n, l);
      if (nl <= 0.) continue;
      float seen = ${qt.map((e,t)=>`i == ${t} ? ${e}.a : `).join(``)}0.;
      vec3 h = normalize(l + v);
      float nh = max(dot(n, h), 0.), wide = .5 * lampSpread[i];
      float gloss = mix(lobe(nh, sqrt(skin + wide), nv, nl), lobe(nh, sqrt(coat + wide), nv, nl), m.wet41);
      shine += lampFlux[i] * (seen * dielectricF(dot(v, h), 1. / m.eta) * gloss);
      vec3 wi = vec3(dot(l, tx), dot(l, ty), nl);
      float mu = sqrt(clamp(.5 + .5 * dot(wo, wi), 0., 1.));
      fuzz += lampFlux[i] * (seen * napComponents41(wo, wi).x * nl / PI) * mix(m.napColor, vec3(1.), pow(1. - mu, 5.));
    }

    // --- o resto do estudio, refletido
    float f0 = (m.eta - 1.) / (m.eta + 1.);
    f0 *= f0;
    float ra = sqrt(skin), ca = sqrt(coat);
    vec3 ray = reflect(-v, n);
    vec3 dull = normalize(mix(ray, n, ra * ra));
    vec3 inner = vKin.rgb / (PI * max(1. - open, .15));
    shine += mix(inner, mirrored(dull, ra), clearing(dull)) * varnish(ra, nv, f0) * (1. - m.wet41);
    shine += mix(inner, mirrored(ray, ca), clearing(ray)) * varnish(ca, nv, f0) * m.wet41;
    float q = fibreShare41(nv);
    vec3 rake = normalize(n * .5 - (v - n * nv) / max(length(v - n * nv), 1.e-3));
    fuzz += q * m.napColor * mix(inner, mirrored(rake, .5), clearing(rake));
    fuzz += (1. - q) * m.albedo * m.albedo * skinLight / PI;

    vec3 radiance = exposure * (light / PI + enter * shine + m.nap * fuzz);
    float glass = 0.;  // mm de vidro neste ponto

    #ifdef GLASS
      // Vidro tingido: o que esta atras passa direto, perde cor pelo caminho e um pouco em cada face. A de tras tambem reflete.
      if (id == GLASS) {
        glass = max(m.geo.z, .02) / sqrt(1. - (1. - nv * nv) / (m.eta * m.eta));
        vec4 view = blurred();
        float faces = (1. - grazing) * (1. - grazing) * enter * enter;
        vec3 once = faces * exp(-1.e-3 * glass * dyed);
        radiance += exposure * enter * shine * once * once + view.rgb * faces * exp(-1.e-3 * max(glass, view.a) * dyed);
      }
    #endif

    outColor = print(radiance, gl_FragCoord.xy);
    #ifdef GLASS
      if (part == ${Xt.glass}) outColor = vec4(0., 0., 0., glass);
    #endif
  }
`,nn=(e,t=c)=>Array.from({length:e},()=>new t);function rn({specimen:e,tissue:t,glass:n}){let r={finish:{value:Ae.shoulder},time:{value:0},sway:{value:1},radius:{value:1},center:{value:new c},pokes:{value:nn(4,u).map(e=>e.setW(-1))},pushes:{value:nn(4,u)},hover:{value:new u},grab:{value:new u(0,0,0,M)},pull:{value:new c},fresh:{value:0},lampDirection:{value:nn(6)},lampFlux:{value:nn(6)},lampSpread:{value:[,,,,,,].fill(0)},reflections:{value:null},reflectionLevels:{value:0},turn:{value:new m},trim:{value:nn(4).map((t,n)=>t.fromArray(Vt[e]?.[n]??[1,1,1]))},taps:{value:3},ask:{value:new s},exposure:{value:1},matter:{value:null},horizon:{value:null}};for(let e of[...Qt(`A`),...Qt(`B`)])r[e]={value:null};let i=n!==void 0;return i&&Object.assign(r,{part:{value:Xt.all},behind:{value:null},pane:{value:new u}}),new l({name:`live-${e}`,glslVersion:k,toneMapped:!1,defines:{...i&&{GLASS:n},...Jt[e]},uniforms:r,vertexShader:$t,fragmentShader:`${en}\n${t}\n${je}\n${tn}`})}function an({uniforms:e},t,n){Qt(t).forEach((t,r)=>{e[t].value=n?.textures[r]??null})}var on=new P,sn=new c(0,1,0);function cn({uniforms:e},t,n){for(let r=0;r<6;r++){let i=t.lamps[r];i&&e.lampDirection.value[r].copy(i.direction).applyAxisAngle(sn,n),e.lampFlux.value[r].fromArray(i?.flux??[0,0,0]),e.lampSpread.value[r]=i?.spread??0}e.reflections.value=t.reflections,e.reflectionLevels.value=t.reflectionLevels,e.turn.value.setFromMatrix4(on.makeRotationY(-n))}var ln=2,un=.0015,dn=(e,t,n)=>{let{glslVersion:r,side:i,depthTest:a,depthWrite:o,defines:s,vertexShader:c,fragmentShader:u}=e,d={...e.uniforms};for(let[e,n]of Object.entries(t))d[e]={value:n};return new l({glslVersion:r,side:i,depthTest:a,depthWrite:o,defines:s,vertexShader:c,fragmentShader:u,uniforms:d,toneMapped:!1,...n})},fn={transparent:!0,depthWrite:!1,blending:5,blendSrc:200,blendDst:201,blendSrcAlpha:201,blendDstAlpha:201},pn=class{#e=null;#t;#n=null;#r=new Map;#i=new n;#a=new L;#o=new L;constructor(e,t,{shrink:n=ln}={}){this.renderer=e,this.#t=n,this.dome=new L(t.geometry,dn(t.material,{finish:Ae.raw})),this.dome.renderOrder=-1;for(let e of[this.dome,this.#a,this.#o])e.frustumCulled=!1,e.matrixAutoUpdate=!1,this.#i.add(e)}prepare(e,t){if(!e.uniforms.behind)return null;let{flesh:n,glass:r}=this.#s(e);return Promise.all([t(n),t(r)])}#s(e){let t=this.#r.get(e);if(!t){let n={finish:Ae.raw,behind:null,taps:0};t={flesh:dn(e,{...n,part:Xt.flesh}),glass:dn(e,{...n,part:Xt.glass},fn)},this.#r.set(e,t)}return t}forget(e){e===this.#n&&this.#l();let t=this.#r.get(e);t&&(this.#r.delete(e),t.flesh.dispose(),t.glass.dispose())}look(e,t,n,r,a){if(!e?.uniforms.behind)return this.release();let{renderer:o}=this,s=[Math.ceil(r/this.#t),Math.ceil(a/this.#t)];this.#e?(this.#e.width!==s[0]||this.#e.height!==s[1])&&this.#e.setSize(...s):this.#e=new i(...s,{type:E,generateMipmaps:!0,minFilter:b}),this.#c(e),this.#a.geometry=this.#o.geometry=t;let c=o.getRenderTarget();o.setRenderTarget(this.#e),o.clear(!0,!0,!1),o.render(this.#i,n),o.setRenderTarget(c);let l=un*n.projectionMatrix.elements[5]/2;e.uniforms.pane.value.set(1/r,1/a,l*a/r,l),e.uniforms.behind.value=this.#e.texture}#c(e){if(e===this.#n)return;this.#l(),this.#n=e;let{flesh:t,glass:n}=this.#s(e);this.#a.material=t,this.#o.material=n}#l(){this.#n&&=(this.#n.uniforms.behind.value=null,null)}release(){this.#l(),this.#e?.dispose(),this.#e=null}dispose(){this.release();for(let e of[...this.#r.keys()])this.forget(e);this.dome.material.dispose()}},mn=64;function hn(e){return e=(e|e<<16)&50331903,e=(e|e<<8)&50393103,e=(e|e<<4)&51130563,(e|e<<2)&0x9249249}function gn(e){let t=Uint32Array.from(e,(e,t)=>t),n=new Uint32Array(e.length);for(let r=0;r<30;r+=10){let i=new Uint32Array(1025);for(let t of e)i[(t>>>r&1023)+1]++;for(let e=0;e<1024;e++)i[e+1]+=i[e];for(let a of t)n[i[e[a]>>>r&1023]++]=a;[t,n]=[n,t]}return t}function _n(e,t,n,r){let i=e.length/3,a=[0,1,2].map(e=>1023/Math.max(r[e]-n[e],1e-9)),o=new Uint32Array(i);for(let r=0;r<i;r++){let i=0;for(let o=0;o<3;o++){let s=(t[e[r*3]*3+o]+t[e[r*3+1]*3+o]+t[e[r*3+2]*3+o])/3;i|=hn(Math.min(1023,Math.max(0,(s-n[o])*a[o])))<<o}o[r]=i}let s=new Uint32Array(i*3);gn(o).forEach((t,n)=>{for(let r=0;r<3;r++)s[n*3+r]=e[t*3+r]});let c=new Float32Array(Math.ceil(i/mn)*4);for(let e=0;e*mn<i;e++){let n=e*mn*3,r=Math.min(s.length,n+192),i=[1/0,1/0,1/0],a=[-1/0,-1/0,-1/0];for(let e=n;e<r;e++)for(let n=0;n<3;n++){let r=t[s[e]*3+n];i[n]=Math.min(i[n],r),a[n]=Math.max(a[n],r)}let[o,l,u]=[0,1,2].map(e=>(i[e]+a[e])/2),d=0;for(let e=n;e<r;e++){let n=s[e]*3;d=Math.max(d,(t[n]-o)**2+(t[n+1]-l)**2+(t[n+2]-u)**2)}c.set([o,l,u,d],e*4)}return{corners:s,spheres:c}}var vn=class{constructor({corners:e,spheres:t},n,r){this.corners=e,this.spheres=t,this.position=n,this.normal=r,this.count=e.length/3}cast(e,t,n,r,i=0){let{corners:a,position:o,spheres:s,count:c}=this,{x:l,y:u,z:d}=e,{x:f,y:p,z:m}=t,h=1/0,g=-1,_=0,v=0;for(let e=0;e*mn<c;e++){let t=s[e*4]-l,n=s[e*4+1]-u,r=s[e*4+2]-d,y=t*f+n*p+r*m,b=Math.sqrt(s[e*4+3])+i;if(y+b<0||y-b>h||t*t+n*n+r*r-y*y>b*b)continue;let x=Math.min(c,(e+1)*mn);for(let t=e*mn;t<x;t++){let e=a[t*3]*3,n=a[t*3+1]*3,r=a[t*3+2]*3,i=o[e],s=o[e+1],c=o[e+2],y=o[n]-i,b=o[n+1]-s,x=o[n+2]-c,S=o[r]-i,C=o[r+1]-s,w=o[r+2]-c,T=p*w-m*C,E=m*S-f*w,D=f*C-p*S,O=y*T+b*E+x*D;if(O<=1e-14)continue;let k=l-i,A=u-s,j=d-c,M=k*T+A*E+j*D;if(M<0||M>O)continue;let N=A*x-j*b,P=j*y-k*x,F=k*b-A*y,I=f*N+p*P+m*F;if(I<0||M+I>O)continue;let L=(S*N+C*P+w*F)/O;L<=0||L>=h||(h=L,g=t,_=M/O,v=I/O)}}if(g<0)return null;n.copy(t).multiplyScalar(h).add(e);let[y,b,x]=[0,1,2].map(e=>a[g*3+e]*3),S=1-_-v,C=this.normal;return r.set(S*C[y]+_*C[b]+v*C[x],S*C[y+1]+_*C[b+1]+v*C[x+1],S*C[y+2]+_*C[b+2]+v*C[x+2]).normalize(),h}nearest(e,t,n,r){let{position:i,normal:a}=this,{x:o,y:s,z:c}=t,l=1/0,u=-1,d=0;for(let t=0;t<i.length;t+=3){if(a[t]*o+a[t+1]*s+a[t+2]*c>0)continue;let n=i[t]-e.x,r=i[t+1]-e.y,f=i[t+2]-e.z,p=n*o+r*s+f*c;if(p<=0)continue;let m=(n*n+r*r+f*f)/(p*p);m>=l||(l=m,u=t,d=p)}return u<0?null:(n.fromArray(i,u),r.fromArray(a,u),{distance:d,miss:d*Math.sqrt(Math.max(0,l-1))})}},yn=14,G=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],K=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],q=e=>{let t=Math.hypot(...e)||1;return e.map(e=>e/t)},bn=(e,t)=>[(1-Math.abs(t))*(e>=0?1:-1),(1-Math.abs(e))*(t>=0?1:-1)],xn=e=>{let t=Math.abs(e[0])+Math.abs(e[1])+Math.abs(e[2]),[n,r]=[e[0]/t,e[1]/t];return e[2]>=0?[n,r]:bn(n,r)},Sn=(e,t)=>{let n=1-Math.abs(e)-Math.abs(t);return q(n>=0?[e,t,n]:[...bn(e,t),n])};function Cn(e,t,n){let r={position:{array:new Float32Array(e*3),size:3},normal:{array:new Float32Array(e*3),size:3},uv:{array:new Float32Array(e*2),size:2},color:{array:new Uint8Array(e*4),size:4},aGeo:{array:new Float32Array(e*4),size:4},aFlow:{array:new Float32Array(e*4),size:4},aIds:{array:new Uint8Array(e*4),size:4},aBend:{array:new Float32Array(e*4),size:4}},{position:i,normal:a,uv:o,color:s,aGeo:c,aFlow:l,aIds:u,aBend:d}=Object.fromEntries(Object.entries(r).map(([e,{array:t}])=>[e,t])),f=new Uint32Array(t*3),p=0,m=0;return{layers:r,index:f,get count(){return p},vertex(e,t,r){let{material:f,axial:m,dye:h}=r,g=Math.round(255*(r.much??0));for(let o=0;o<3;o++)i[p*3+o]=e[o]*n,a[p*3+o]=t[o],d[p*4+o]=r.lean[o];return o[p*2]=yn+.25*m,o[p*2+1]=h,r.tint&&s.set(r.tint,p*4),c[p*4]=r.curve,c[p*4+1]=r.cavity,c[p*4+2]=r.thick,l[p*4]=r.oct[0],l[p*4+1]=r.oct[1],l[p*4+2]=m,l[p*4+3]=g>127?r.over:f,u[p*4+f]=255-g,g&&(u[p*4+r.over]=g),d[p*4+3]=r.flex,p++},face(e,t,n){f[m++]=e,f[m++]=t,f[m++]=n},band(e,t,n){for(let r=0;r<n;r++){let i=(r+1)%n;this.face(e+r,e+i,t+i),this.face(e+r,t+i,t+r)}},fan(e,t,n){for(let r=0;r<n;r++)this.face(e+r,e+(r+1)%n,t)},fired(){return{index:f,vertexCount:p,layers:r,tubes:{of:new Int32Array(p).fill(-1),girth:new Float32Array(p),spines:new Float64Array}}}}}var J=26e-5,Y=8.7,[wn,Tn,En,Dn]=[0,1,2,3],On=.62,kn=3.2,An=.62,jn=[0,0,0],Mn=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),Nn=(e,t)=>{let n=G(e,t);return q(e.map((e,r)=>e-n*t[r]))},Pn=e=>Nn(Math.abs(e[0])<.7?[1,0,0]:[0,1,0],e);function Fn(e){let[t,n,r,i]=new Uint32Array(e,0,4);if(t!==0x41353456)throw Error(`V45A signature missing`);let a=16,o=(t,n)=>{let r=new t(e,a,n);return a=a+r.byteLength+3&-4,r},s=Float32Array.from(o(Int16Array,n*3),e=>e/40),c=Float32Array.from(o(Int8Array,n*2),e=>e/127),l=Float32Array.from(o(Uint8Array,n),e=>e/40),u=o(Uint8Array,n),d=o(Int16Array,r),f=o(Uint8Array,r),p=o(Uint8Array,r),m=o(Int16Array,i*4),h=new Float32Array(n*3);for(let e=0;e<n;e++)h.set(Sn(c[e*2],c[e*2+1]),e*3);let g=0,_=Array.from(p,(e,t)=>{let n=Array.from({length:e},()=>{let[e,t,n,r]=m.subarray(g,g+=4);return[e/40,t/40,n/40,r/2e3]}),r=n[+(d[t]<0)];return{parent:d[t],pale:f[t]===1,knots:n,oct:xn(n.at(-1).slice(0,3).map((e,t)=>e-r[t]))}});return{beads:{count:n,place:s,axis:h,oct:c,girth:l,height:Float32Array.from(u,e=>(e&127)/5),pale:u.map(e=>e>>7)},rods:_}}var In=(e,t,n)=>Math.exp(-(((e-t)/n)**2));function Ln(e){let t=In(e,-117,192),n=In(e,467,174),r=14+129*t+72*n+36*In(e,162,134)+3.5*Math.sin(.022*e)+2*Math.sin(.047*e),i=o((e-312)/66);r+=(78+.173*(e-422)-62e-5*(e-422)**2-r)*i*i*(3-2*i);let a=-465-49*t-32*n+16*Math.sin(.012*e),s=-32+52*t+21*n-15*Math.sin(.013*e);return{y:(r+a)/2,z:s,high:(r-a)/2,deep:182+44*t+35*n+7*Math.sin(.022*e)}}var X=524,Rn=128,zn=48,Bn=6,Z=64,Vn=Math.PI/2/7;function Hn(e,t){let n=X*(2*o((e-Bn)/zn)-1),r=Math.max(Bn-e,e-Bn-zn,0)*Vn,{y:i,z:a,high:s,deep:c}=Ln(n),l=2*Math.PI*t/Z;return[n+Math.sign(n)*Rn*Math.sin(r),i+s*Math.cos(r)*Math.cos(l),a+c*Math.cos(r)*Math.sin(l)]}function Un(e){let t=o(e[0],-524,X),{y:n,z:r,high:i,deep:a}=Ln(t),s=Math.asin(o((Math.abs(e[0])-X)/Rn))/Vn,c=Math.atan2((e[2]-r)/a,(e[1]-n)/i)/(2*Math.PI);return[Bn+(t+X)/(2*X)*zn+Math.sign(t)*s,(c*Z+Z)%Z]}var Wn=4,Gn=34,Kn=48;function qn({count:e,place:t,axis:n,girth:r,height:i,pale:a},s){let c=s.filter(({parent:e})=>e<0).map(({knots:e})=>e[1]),l=e+c.length,u=new Float64Array(l*4),d=new Float64Array(l).fill(-1);for(let o=0;o<e;o++){for(let e=0;e<3;e++)u[o*4+e]=t[o*3+e]-(i[o]-kn)*n[o*3+e];u[o*4+3]=r[o],d[o]=Number(a[o])}c.forEach(([t,n,r,i],a)=>u.set([t,n,r,i+Y],(e+a)*4));let f=e=>o(Math.floor(e/Gn)+Kn/2,1,46),p=(e,t,n)=>e+Kn*(t+Kn*n),m=Int32Array.from({length:l},(e,t)=>p(f(u[t*4]),f(u[t*4+1]),f(u[t*4+2]))),h=new Int32Array(Kn**3+1);for(let e of m)h[e+1]++;for(let e=0;e<Kn**3;e++)h[e+1]+=h[e];let g=h.slice(),_=new Int32Array(l);m.forEach((e,t)=>_[g[e]++]=t);let v=new Int32Array(256),y=0,b=([e,t,n])=>{y=0;for(let r=f(n)-1,i=r+3;r<i;r++)for(let n=f(t)-1,i=n+3;n<i;n++){let t=h[p(f(e)-1,n,r)],i=h[p(f(e)+1,n,r)+1];y+i-t>v.length&&(v=Int32Array.from({length:2*(y+i-t)},(e,t)=>v[t]??0));for(let e=t;e<i;e++)v[y++]=_[e]*4}},x=([e,t,n])=>{let r=0,i=1e-9,a=1156;for(let o=0;o<y;o++){let s=v[o],c=d[s/4];if(c<0)continue;let l=(u[s]-e)**2+(u[s+1]-t)**2+(u[s+2]-n)**2;if(l>1156)continue;let f=Math.exp(-l/81);r+=c*f,i+=f,l<a&&(a=l)}return r/i*(1-o((Math.sqrt(a)-Wn)/30))};return{share(e){return b(e),x(e)},clear(e,t){b(e);let[n,r,i]=e;for(let e=0;e<4;e++){let e=!1;for(let t=0;t<y;t++){let a=v[t],[o,s,c,l]=[n-u[a],r-u[a+1],i-u[a+2],u[a+3]],d=Math.sqrt(o*o+s*s+c*c)||1e-9;d>=l||(n=u[a]+o*l/d,r=u[a+1]+s*l/d,i=u[a+2]+c*l/d,e=!0)}if(!e)break;[n,r,i]=Hn(...Un([n,r,i]))}let a=Math.hypot(n-e[0],r-e[1],i-e[2]),o=a>t?t/a:1,s=a>0?Hn(...Un([n,r,i].map((t,n)=>e[n]+(t-e[n])*o))):e;return{point:s,share:x(s)}}}}var Jn=e=>({material:Tn,over:Dn,much:Yn(e),dye:On*e}),Yn=e=>o(e)**2*(3-2*o(e));function Xn(e,t,n){let r=e.count,i=Z*n,a=Qn(n),o={oct:[0,0],axial:.2,curve:-.2,cavity:.22,thick:90,flex:0,lean:jn},s=(t,n,r)=>e.vertex(t,n,Object.assign(o,Jn(r))),c=(e,t)=>Hn(...e).map((e,n)=>e-Hn(...t)[n]);for(let e=0;e<a;e++){let r=(e+1)/n-1,a=Math.cos(Math.max(Bn-r,r-Bn-zn,0)*Vn);for(let e=0;e<i;e++){let{point:i,share:o}=t.clear(Hn(r,e/n),Zn*a/n),[l,u]=Un(i);s(i,q(K(c([l,u+.1],[l,u-.1]),c([l+.1,u],[l-.1,u]))),o)}}for(let t=1;t<a;t++)e.band(r+(t-1)*i,r+t*i,i);let[l,u]=[-1,1].map(e=>{let n=[e*652,Ln(e*X).y,Ln(e*X).z];return s(n,[e,0,0],t.share(n))});e.fan(r+(a-1)*i,u,i);for(let t=0;t<i;t++)e.face(r+(t+1)%i,r+t,l)}var Zn=9,Qn=e=>62*e-1;function $n(e){let t=e.length-1,n=[0];for(let r=1;r<=t;r++)n.push(n[r-1]+Math.hypot(...[0,1,2].map(t=>e[r][t]-e[r-1][t])));let r=e.map((r,i)=>{let[a,o]=[Math.max(0,i-1),Math.min(t,i+1)];return[0,1,2].map(t=>(e[o][t]-e[a][t])/(n[o]-n[a]))}),i=e=>{let r=0;for(;r<t-1&&n[r+1]<e;)r++;return r};return{length:n[t],girth:t=>{let r=i(t);return e[r][3]+(e[r+1][3]-e[r][3])*o((t-n[r])/(n[r+1]-n[r]))},at:t=>{let a=i(t),s=n[a+1]-n[a],c=o((t-n[a])/s),[l,u]=[e[a],e[a+1]];return{place:[0,1,2].map(e=>l[e]*(1+2*c)*(1-c)**2+u[e]*c*c*(3-2*c)+s*(r[a][e]*c*(1-c)**2-r[a+1][e]*c*c*(1-c))),along:q([0,1,2].map(e=>6*c*(1-c)*(u[e]-l[e])/s+r[a][e]*(1-c)*(1-3*c)+r[a+1][e]*c*(3*c-2)))}}}}var er=28;function tr(e){let t=new Float64Array(116);for(let n=0;n<=er;n++){let r=e.length*n/er;t.set(e.at(r).place,n*4),t[n*4+3]=e.girth(r)}return t}var Q={out:[0,0,0],height:0};function nr(e,t){let n=1/0;for(let r=0;r<112;r+=4){let i=0,a=0;for(let n=0;n<3;n++){let o=e[r+4+n]-e[r+n];i+=(t[n]-e[r+n])*o,a+=o*o}let s=o(i/a),c=0;for(let n=0;n<3;n++)c+=(t[n]-e[r+n]-s*(e[r+4+n]-e[r+n]))**2;c=Math.sqrt(c)||1e-9;let l=c-e[r+3]-s*(e[r+7]-e[r+3]);if(!(l>=n)){n=l,Q.height=(r/4+s)/er;for(let n=0;n<3;n++)Q.out[n]=(t[n]-e[r+n]-s*(e[r+4+n]-e[r+n]))/c}}return n}function rr(e,t){return n=>{let r=n.map((t,n)=>t-e[n]),i=G(r,t),a=r.map((e,n)=>e-i*t[n]);for(let e=0;e<3;e++)Q.out[e]=t[e]+a[e]/190;return i+G(a,a)/380}}var ir=(e,t)=>Math.max(Y-Math.abs(e-t),0);function ar(e,t,n,r,i,a){let o=n,s,c,l,u;for(let n=0;n<14;n++){s=e.map((e,n)=>e+o*t[n]),c=i(s),u=[...Q.out],l=a(s);let n=Math.min(c,l)-ir(c,l)**2/(4*Y);if(Math.abs(n)<.03||n<0&&o===r)break;o=Math.min(r,o-n)}let d=ir(c,l)/(2*Y),f=c<l?d:1-d;return{point:s,out:q(Mn(u,Q.out,f)),share:f}}var or=(e,t,n)=>Array.from({length:e},(r,i)=>t+(n-t)*(i+1)/e),sr=[.873,.91,.955,1],cr=[.873,.9,.92,.935],lr=.985,ur=[-.9,-.6,-.25,0],dr=[.2,.49,.63,.9];function fr(e,t,n,r,{sides:i,shaft:a,cap:s}){let c=t.map(({parent:e,knots:t,oct:n})=>{let r=$n(e<0?t.slice(1):t),{length:i}=r;return{curve:r,oct:n,dots:tr(r),born:[],axialOf:t=>e<0?(11+t)/(11+i):t/i}});t.forEach(({parent:e},t)=>c[e]?.born.push(c[t]));let l=Array.from({length:i},(e,t)=>[Math.cos(2*Math.PI*t/i),Math.sin(2*Math.PI*t/i)]);t.forEach(({parent:t,pale:u,knots:d,oct:f},p)=>{let m=c[p],h=c[t],{curve:g,dots:_}=m,{length:v}=g,y=g.at(0),b=h?y.along:q(d[1].slice(0,3).map((e,t)=>e-d[0][t])),x=h?e=>nr(h.dots,e):rr(y.place,b),S=[...h?.born??[],...m.born].filter(e=>e!==m),C=e=>{let t=x(e),n={out:[...Q.out],height:Q.height,stem:h};for(let r of S){let i=nr(r.dots,e);i>=t||(t=i,n={out:[...Q.out],height:Q.height,stem:r})}return Object.assign(Q,n),t},w=(e,{stem:t,height:n},r)=>t?{...e,axial:e.axial+(t.axialOf(n*t.curve.length)-e.axial)*r,oct:xn(q(Mn(Sn(...e.oct),Sn(...t.oct),r)))}:e,T=e=>{let{place:t,along:n}=g.at(e),r=Pn(n),i=K(n,r),a=g.girth(e),o=l.map(([e,n])=>x(t.map((t,o)=>t+a*(e*r[o]+n*i[o]))));return[Math.min(...o),Math.max(...o)]},E=0;if(h)for(;E<.6*v&&T(E)[1]<0;)E+=1.5;let D=E+.8*Y;for(;D<.7*v&&T(D)[0]<.8*Y;)D+=1.5;let O=Math.max(.838*v,D+2),k=(v-O)/(.162*v),A=[E,...[.2,.5,1].map(e=>E+e*(D-E)),...or(a,D,O),...sr.map(e=>Math.max(e,1-(1-e)*k)*v)];m.flexOf=e=>{if(!h)return An*o(e/v)**1.25;nr(h.dots,g.at(Math.min(e,D)).place);let t=h.flexOf(Q.height*h.curve.length);return e<D?t:t+(An-t)*o((e-D)/(v-D))};let j=e=>{let t=0;for(let n=-11;n<=11;n++){let r=o(e+n,0,v)-e,i=g.girth(e+r);i>Math.abs(r)&&(t=Math.max(t,Math.sqrt(i*i-r*r)))}return t},M=h?0:n.share(y.place),N={oct:f},P=Pn(b),F=-1;A.forEach((t,n)=>{let{place:a,along:o}=g.at(t),s=h||n>2?o:q(Mn(b,o,[0,.45,.8][n]));P=Nn(P,s);let c=K(s,P),d=j(t),f=j(t+.5)-j(t-.5),p=!h&&n===0,y=n-(A.length-sr.length),[x,S]=[Math.max(0,t-1),Math.min(v,t+1)],T=(m.flexOf(S)-m.flexOf(x))/(S-x);Object.assign(N,{...p?Jn(M):{material:u?wn:En,much:0,dye:u?.985:0},axial:y<0?m.axialOf(t):cr[y],curve:(y>=0?dr[y]:h?.4:ur[n]??.45)/(d*J*1e3),cavity:h?0:[.25,.2,.08,.03][n]??0,thick:2*d*J*1e3,flex:m.flexOf(t),lean:o.map(e=>e*T*r/J)});let E=e.count;for(let[t,n]of l){let r=[0,1,2].map(e=>t*P[e]+n*c[e]),i=a.map((e,t)=>e+d*r[t]);if(y<0&&C(i)<Y){let t=ar(a,r,.9*d,d+Y,e=>nr(_,e),C);e.vertex(p?t.point.map((e,t)=>e-.5*b[t]):t.point,t.out,w(N,Q,t.share))}else e.vertex(i,q(r.map((e,t)=>e-f*s[t])),N)}F>=0&&e.band(F,E,i),F=E});let{place:I,along:L}=g.at(v),R=g.girth(v),ee=K(L,P);N.curve=1/(R*J*1e3);for(let t=1;t<=s;t++){let n=Math.PI/2*(t/(s+1));N.axial=cr.at(-1)+(lr-cr.at(-1))*(t/(s+1));let r=e.count;for(let[t,r]of l){let i=[0,1,2].map(e=>Math.cos(n)*(t*P[e]+r*ee[e])+Math.sin(n)*L[e]);e.vertex(I.map((e,t)=>e+R*i[t]),i,N)}e.band(F,r,i),F=r}N.axial=lr,e.fan(F,e.vertex(I.map((e,t)=>e+R*L[t]),L,N),i)})}var pr=5;function mr(e,{count:t,place:n,axis:r,oct:i,girth:a,height:o,pale:s},c,l=pr){let u={flex:0,lean:jn},d=c?.26:-.17;for(let f=0;f<t;f++){let t=[n[f*3],n[f*3+1],n[f*3+2]],p=[r[f*3],r[f*3+1],r[f*3+2]],m=a[f],h=f*.618034%1,g=Pn(p),_=K(p,g),v=1/(m*J*1e3),y=(n,r,i,a)=>{let o=e.count;for(let o=0;o<l;o++){let s=2*Math.PI*(h+(o+n)/l),c=[0,1,2].map(e=>Math.cos(s)*g[e]+Math.sin(s)*_[e]);e.vertex(t.map((e,t)=>e+r*p[t]+i*c[t]),a?c.map((e,t)=>Math.cos(d)*e+Math.sin(d)*p[t]):c,u)}return o};u.material=s[f]?Dn:Tn,u.oct=[i[f*2],i[f*2+1]],u.thick=4*m*J*1e3;let b=s[f]?.956+.04*(f*.754878%1):0,x=-1;c&&(Object.assign(u,{axial:.3,dye:s[f]?On:0,curve:-.3*v,cavity:.22}),x=y(.5,2-o[f],.86*m,!1)),Object.assign(u,{axial:.96,dye:.98*b,curve:.8*v,cavity:0});let S=y(0,1.12*m*Math.sin(d),1.12*m*Math.cos(d),!0);Object.assign(u,{axial:1,dye:b,curve:v});let C=e.vertex(t.map((e,t)=>e+1.05*m*p[t]),p,u);if(c)for(let t=0;t<l;t++){let n=(t+1)%l;e.face(x+t,S+n,S+t),e.face(x+t,x+n,S+n)}e.fan(S,C,l)}}function hr({beads:e,rods:t},n,r){let i=r>=2e5,a=i?{sides:8,shaft:3,cap:2}:{sides:6,shaft:1,cap:1},o=4+a.shaft+sr.length+a.cap,s=i?pr:4,c=i?3:1,l={vertices:Qn(c)*Z*c+2,faces:2*Qn(c)*Z*c},u={vertices:o*a.sides+1,faces:(2*o-1)*a.sides},d={vertices:(i?2:1)*s+1,faces:(i?3:1)*s},f=n=>l[n]+t.length*u[n]+e.count*d[n],p=Cn(f(`vertices`),f(`faces`),J),m=qn(e,t);return Xn(p,m,c),fr(p,t,m,n,a),mr(p,e,i,s),p.fired()}var gr=.1,_r=.1,vr=[9,24],yr=1.2,br=.6,xr=2.5,Sr=-.2,Cr=3.5,wr=.5,Tr=.4,Er=[.7,1.4,2.5],Dr=1.15,Or=[0,0,0,0,0,0,0],$=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],kr=(e,t,n)=>Math.min(n,Math.max(t,e));function Ar(e,t){let n=1-Math.abs(e)-Math.abs(t),r=Math.max(-n,0),i=[e+(e>=0?-r:r),t+(t>=0?-r:r),n],a=Math.hypot(...i)||1;return i.map(e=>e/a)}function jr(e){let t=Int32Array.from({length:e},(e,t)=>t),n=e=>{for(;t[e]!==e;)e=t[e]=t[t[e]];return e};return{find:n,join:(e,r)=>t[n(e)]=n(r)}}function Mr({vertexCount:e,layers:t},{count:n,near:r,far:i},a){let o=t.aGeo.array,s=t.uv.array,c=t.aFlow.array,l=t.position.array,u=t.normal.array,d=Float32Array.from({length:e},(e,t)=>o[t*4+2]*5e-4),f=new Float64Array(e*3);for(let t=0;t<e*3;t++)f[t]=l[t]-d[Math.floor(t/3)]*u[t];let p=Array.from(d,(e,t)=>e>0&&e<gr*a&&4*(s[t*2]%1)>_r?Ar(c[t*4],c[t*4+1]):null),m=(e,t)=>{if(!p[e]||!p[t]||Math.max(d[e],d[t])>1.6*Math.min(d[e],d[t])||$(p[e],p[t])<.8)return!1;let n=0,r=0;for(let i=0;i<3;i++){let a=f[t*3+i]-f[e*3+i];n+=a*(p[e][i]+p[t][i])/2,r+=a*a}return Math.sqrt(Math.max(0,r-n*n))<yr*d[e]+br*Math.abs(n)},{find:h,join:g}=jr(e),_=(e,t)=>p[e]&&p[t]&&Math.abs(c[e*4]-c[t*4])+Math.abs(c[e*4+1]-c[t*4+1])<.002,v=new Uint8Array(e);for(let e=0;e<n;e++)_(r[e],i[e])&&(g(r[e],i[e]),v[r[e]]=v[i[e]]=1);for(let e=0;e<n;e++)!v[r[e]]&&!v[i[e]]&&m(r[e],i[e])&&g(r[e],i[e]);let y=new Map;for(let t=0;t<e;t++){if(!p[t])continue;let e=h(t);y.has(e)||y.set(e,{own:[],ring:[]}),y.get(e).own.push(t)}for(let e=0;e<n;e++){let t=h(r[e]),n=h(i[e]);t!==n&&(y.get(t)?.ring.push(i[e]),y.get(n)?.ring.push(r[e]))}for(let e of y.values()){let t=Float32Array.from(e.own,e=>d[e]).sort()[e.own.length>>1];e.ring.push(...e.own.filter(e=>d[e]>2*t)),e.own=e.own.filter(e=>d[e]<=2*t)}return{girth:d,axes:p,geo:o,groups:[...y.values()]}}function Nr(e,t){let n=e.length;for(let r=0;r<n;r++)for(let i=r+1;i<n;i++){let a=e[i][r]/e[r][r];for(let t=r;t<n;t++)e[i][t]-=a*e[r][t];for(let e=0;e<t[r].length;e++)t[i][e]-=a*t[r][e]}for(let r=n-1;r>=0;r--)for(let i=0;i<t[r].length;i++){for(let a=r+1;a<n;a++)t[r][i]-=e[r][a]*t[a][i];t[r][i]/=e[r][r]}return t}function Pr(e,t,n,r,i){let a=new Float64Array(6);return t.every(t=>{let o=r.subarray(t*3,t*3+3),s=i.subarray(t*3,t*3+3);return Kr(e,0,n[t],o,s,a),Math.hypot(a[0]-o[0],a[1]-o[1],a[2]-o[2])<Cr*n[t]&&$(a.subarray(3),s)>Sr})}function Fr(e,t,n){let r=t.map(()=>[,,,,,,].fill(0));for(let{powers:n,row:i,weight:a}of e)n.forEach((e,o)=>{n.forEach((n,r)=>t[o][r]+=a*e*n);for(let t=0;t<6;t++)r[o][t]+=a*e*i[t]});let i=Nr(t,r),a=.3*n*n,o=Er[1]*a,s=e.map(({powers:e,row:t,weight:n})=>{let r=t.map((t,n)=>t-e.reduce((e,t,r)=>e+t*i[r][n],0));for(let e=0;e<3;e++)o+=n*r[e]*r[e+3],a+=n*r[e+3]*r[e+3];return r}),c=kr(o/a,Er[0],Er[2]),l=Math.max(...s.map((t,n)=>e[n].girth?Math.hypot(...[0,1,2].map(e=>t[e]-c*t[e+3]))/e[n].girth:0));return{curve:i.map(e=>[0,1,2].map(t=>e[t]-c*e[t+3])),puff:c,miss:l}}function Ir({own:e},{girth:t,geo:n},r,i){if(e.length<4||e.length>vr[0])return null;let a=t=>e.reduce((e,n)=>e+t(n),0)/e.length,o=[0,1,2].map(e=>a(t=>r[t*3+e])),s=[0,1,2].map(e=>a(t=>i[t*3+e]));if(Math.hypot(...s)>.65)return null;let c=e.map(e=>n[e*4]).sort((e,t)=>e-t)[e.length>>1],l=0,u=0;for(let t of e)for(let e=0;e<3;e++)l+=(r[t*3+e]-o[e])*(i[t*3+e]-s[e]),u+=(i[t*3+e]-s[e])**2;let d=l/u,f=a(e=>t[e]);if(c<=0||d<=0||d>Er[2]*f)return null;let p=o.map((e,t)=>e-d*s[t]),m=.35*Math.min(d,f);return e.some(e=>Math.hypot(...p.map((t,n)=>r[e*3+n]-t-d*i[e*3+n]))>m)?null:{own:e,core:p,r:Math.min(f,Math.max(.001/c,d/Dr))}}function Lr(e,t,n,r,i,a,o){return t.some(t=>{if(i[t*4]>=0||$(r,o.subarray(t*3,t*3+3))<.4)return!1;let s=[0,1,2].map(n=>a[t*3+n]-e[n]),c=$(s,e.slice(3,6))/$(e.slice(3,6),e.slice(3,6));return c>.3&&Math.hypot(...s.map((t,n)=>t-c*(e[3+n]+c*e[6+n])))<.8*n})}function Rr({own:e,ring:t},{girth:n,axes:r,geo:i},a,o){if(e.length>vr[1])return null;let s=[0,0,0];for(let t of e)for(let e=0;e<3;e++)s[e]+=r[t][e];let c=Math.hypot(...s)||1;for(let e=0;e<3;e++)s[e]/=c;let l=e.reduce((e,t)=>e+n[t],0)/e.length,u=e.map(e=>$(s,o.subarray(e*3,e*3+3))),d=e.map((e,t)=>{let r=a.subarray(e*3,e*3+3);return{point:r,height:$(r,s)-n[e]*u[t],girth:n[e],out:o.subarray(e*3,e*3+3),weight:1}}),f=Math.min(...d.map(({height:e})=>e)),p=[0,0,0],m=0;for(let e of t){let t=a.subarray(e*3,e*3+3);if(!($(t,s)>f-l)){for(let e=0;e<3;e++)p[e]+=t[e];m++}}if(m>2){let e=p.map(e=>e/m);d.push({point:e,height:$(e,s),girth:0,out:e,weight:.5})}if(d.length<2)return null;let h=Math.min(...d.map(({height:e})=>e)),g=Math.max(...d.map(({height:e})=>e))-h;if(g<2*l)return null;for(let e of d){let t=(e.height-h)/g,n=$(e.point,s),r=$(e.out,s);e.powers=[1,t,t*t],e.row=[0,1,2,3,4,5].map(t=>t<3?e.point[t]-n*s[t]:e.girth*(e.out[t-3]-r*s[t-3]))}let{curve:_,puff:v,miss:y}=Fr(d,[[0,0,0],[0,.02,0],[0,0,.25]],l);if(y>kr(9/e.length,.5,1.6))return null;let[b,x,S]=_;for(let e=0;e<3;e++)b[e]+=h*s[e],x[e]+=g*s[e];let C=0,w=0,T=[0,0,0],E=0;if(e.forEach((e,t)=>{for(let n=0;n<3;n++)T[n]+=o[e*3+n]-u[t]*s[n];E+=Math.sqrt(Math.max(0,1-u[t]*u[t])),u[t]<wr||(C+=(d[t].height-(v-1)*n[e]*u[t]-h)/g,w++)}),!w&&Math.hypot(...T)>.8*E)return null;let D=[...b,...x,...S,w?C/w:1];return Lr(D,[...e,...t],l,s,i,a,o)?null:Pr(D,e,n,a,o)?D:null}function zr({vertexCount:e,layers:t},{count:n,near:r,far:i},a){let o=t.aGeo.array,s=t.uv.array,c=t.position.array,l=t.normal.array,u=Float32Array.from({length:e},(e,t)=>{let n=.001/o[t*4];return a[t]<0&&n>0&&n<Tr*o[t*4+2]*5e-4&&o[t*4+1]<.1&&4*(s[t*2]%1)>.9?n:0}),{find:d,join:f}=jr(e);for(let e=0;e<n;e++){let t=r[e],n=i[e];if(!u[t]||!u[n])continue;let a=0,o=0;for(let e=0;e<3;e++){let r=c[n*3+e]-c[t*3+e];a+=r*r,o+=r*(l[n*3+e]-l[t*3+e])}a<1.1*(u[t]+u[n])*o&&f(t,n)}let p=new Map;for(let t=0;t<e;t++){if(!u[t])continue;let e=d(t);p.has(e)||p.set(e,{own:[],room:1/0}),p.get(e).own.push(t)}let m=(e,t)=>{if(!u[e]||d(e)===d(t))return;let n=0,r=0;for(let i=0;i<3;i++){let a=c[e*3+i]-c[t*3+i];n+=a*a,r+=a*l[e*3+i]}let i=p.get(d(e));r>0&&(i.room=Math.min(i.room,n/(2*r))),u[t]&&(i.room=Math.min(i.room,.65*Math.sqrt(n)))};for(let e=0;e<n;e++)m(r[e],i[e]),m(i[e],r[e]);let h=[];for(let{own:e,room:t}of p.values()){let n=e.reduce((e,t)=>e+u[t],0)/e.length,r=Math.min(n,t);r<.4*n||h.push({own:e,r,core:[0,1,2].map(t=>e.reduce((e,n)=>e+c[n*3+t]-r*l[n*3+t],0)/e.length)})}return h}function Br(e,t,n,r){let{groups:i,...a}=Mr(e,t,n),o=new Int32Array(e.vertexCount).fill(-1),s=[],c=e.layers.position.array,l=e.layers.normal.array,u=(e,t)=>{for(let t of e)o[t]=s.length/10;s.push(...t)},d=({own:e,r:t,core:n})=>{for(let n of e)a.girth[n]=t;u(e,[...n,...Or])};for(let e of i){let t=Ir(e,a,c,l),n=t?null:Rr(e,a,c,l);t&&d(t),n&&u(e.own,n)}return r&&zr(e,t,o).forEach(d),{of:o,girth:a.girth,spines:Float64Array.from(s)}}var Vr=({spines:e},t)=>t>=0&&!e[t*10+3]&&!e[t*10+4]&&!e[t*10+5];function Hr(e,t,n,r){let{of:i,girth:a}=e;if(i[t]===i[n])return i[t];let o=Vr(e,i[t]),s=Vr(e,i[n]);if(o||s)return o&&s?-2:i[o?t:n];if(i[t]>=0&&i[n]>=0)return-1;let c=i[t]>=0?t:n;return r>xr*a[c]?i[c]:-1}var Ur=({of:e,girth:t},n,r,i,a)=>e[r]===n?e[i]===n?t[r]+(t[i]-t[r])*a:t[r]:t[i],Wr=({spines:e},t,n,r)=>(r[0]-e[t*10])**2+(r[1]-e[t*10+1])**2+(r[2]-e[t*10+2])**2<n*n;function Gr({of:e,girth:t,spines:n},r,i,a,o){let s=(t[r]+t[i])/2,c=0,l=0;for(let t=0;t<3;t++){let s=n[e[r]*10+t],u=n[e[i]*10+t];c+=(u-s)**2,l+=((s+u)/2-a[t])*o[t]}let u=Math.sqrt(c)/2;return Math.min(0,l+(u<s?Math.sqrt(s*s-u*u):-Math.min(u-s,.6*s)))}function Kr(e,t,n,r,i,a){let o=e[t+9],s=0,c=0;for(let n=0;n<3;n++)s+=(r[n]-e[t+n])*e[t+3+n],c+=e[t+3+n]**2;let l=c===0;s=l?0:s/c;for(let n=0;n<3&&!l;n++){let n=0;c=0;for(let i=0;i<3;i++){let a=e[t+3+i]+2*s*e[t+6+i];n+=(r[i]-e[t+i]-s*(e[t+3+i]+s*e[t+6+i]))*a,c+=a*a}s+=n/c}let u=l||s>o;u&&(s=o);let d=0;c=0;for(let n=0;n<3;n++){let r=e[t+3+n]+2*s*e[t+6+n];d+=i[n]*r,c+=r*r}let f=0;for(let o=0;o<3;o++){let l=e[t+o]+s*(e[t+3+o]+s*e[t+6+o]),p=e[t+3+o]+2*s*e[t+6+o];a[o]=l,a[3+o]=(r[o]-l)/n+.4*(u?i[o]:i[o]-p*d/c),f+=a[3+o]**2}f=Math.sqrt(f)||1;for(let e=0;e<3;e++)a[3+e]/=f,a[e]+=n*a[3+e];return a}function qr({of:e,girth:t,spines:n},{position:r,normal:i}){let a=new Float64Array(6);for(let o=0;o<e.length;o++){if(e[o]<0)continue;let s=r.array.subarray(o*3,o*3+3);Kr(n,e[o]*10,t[o],s,i.array.subarray(o*3,o*3+3),a),s.set(a.subarray(0,3))}}var Jr=.2,Yr=.87,Xr=.55,Zr=7e-4,Qr=.4,$r=.028;function ei(e,t,n){let r=e.length,i=new Int32Array(n).fill(-1),a=new Int32Array(r),o=new Int32Array(r),s=new Int32Array(r),c=new Int32Array(r),l=new Float32Array(r*3),u=0;for(let n=0;n<r;n+=3){let r=e[n]*3,d=e[n+1]*3,f=e[n+2]*3,p=t[d]-t[r],m=t[d+1]-t[r+1],h=t[d+2]-t[r+2],g=t[f]-t[r],_=t[f+1]-t[r+1],v=t[f+2]-t[r+2],y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=Math.sqrt(y*y+b*b+x*x)||1;y/=S,b/=S,x/=S;for(let t=0;t<3;t++){let r=e[n+t],d=e[n+(t+1)%3],f=Math.min(r,d),p=Math.max(r,d),m=i[f];for(;m>=0&&s[m]!==p;)m=a[m];m<0&&(m=u++,o[m]=f,s[m]=p,a[m]=i[f],i[f]=m),c[n+t]=m,l[m*3]+=y,l[m*3+1]+=b,l[m*3+2]+=x}}return{count:u,near:o,far:s,of:c,faces:l}}function ti({count:e,near:t,far:n,faces:r},i,a,o,s){let c=new Int32Array(e).fill(-1),l=new Float64Array(6),u=new Float32Array(e),d=new Float32Array(e),f=new Float32Array(e*3);for(let p=0;p<e;p++){let e=t[p]*3,m=n[p]*3,h=i[m]-i[e],g=i[m+1]-i[e+1],_=i[m+2]-i[e+2],v=Math.sqrt(h*h+g*g+_*_)||1e-12;d[p]=v,h/=v,g/=v,_/=v;let y=-(h*a[e]+g*a[e+1]+_*a[e+2]),b=h*a[m]+g*a[m+1]+_*a[m+2],x=Math.asin(Math.max(-1,Math.min(1,y))),S=Math.asin(Math.max(-1,Math.min(1,b))),C=R((Math.abs(x-S)/(Math.abs(x)+Math.abs(S)+.05)-.25)/.5),w=Math.min(o[t[p]*4+2],o[n[p]*4+2])*.001,T=v*Qr*(1-C)+Math.min(v*Qr,w*.25)*C;u[p]=Math.max(-T,Math.min(T,v*Math.tan((x+S)/4)*.5));let E=a[e]+a[m]+.35*r[p*3],D=a[e+1]+a[m+1]+.35*r[p*3+1],O=a[e+2]+a[m+2]+.35*r[p*3+2];h+=.25*(b*a[m]-y*a[e]),g+=.25*(b*a[m+1]-y*a[e+1]),_+=.25*(b*a[m+2]-y*a[e+2]);let k=(E*h+D*g+O*_)/(h*h+g*g+_*_);E-=k*h,D-=k*g,O-=k*_;let A=Math.sqrt(E*E+D*D+O*O);A<1e-6&&(u[p]=0),f[p*3]=A<1e-6?a[e]:E/A,f[p*3+1]=A<1e-6?a[e+1]:D/A,f[p*3+2]=A<1e-6?a[e+2]:O/A;let j=Hr(s,t[p],n[p],v);if(j===-1)continue;let M=[0,1,2].map(t=>(i[e+t]+i[m+t])/2),N=f.subarray(p*3,p*3+3);if(j===-2){u[p]=Gr(s,t[p],n[p],M,N);continue}let P=Ur(s,j,t[p],n[p],.5);(!Vr(s,j)||Wr(s,j,P,M))&&(c[p]=j,Kr(s.spines,j*10,P,M,N,l),u[p]=Math.hypot(l[0]-M[0],l[1]-M[1],l[2]-M[2]))}return{rise:u,chords:d,toward:f,tube:c}}function ni({count:e,near:t,far:n},{chords:r},{uv:i,color:a,aGeo:o},s){let c=new Float32Array(e),l=e=>4*(i.array[e*2]%1);for(let u=0;u<e;u++){let e=t[u],d=n[u];if(r[u]<.01*s||Math.abs(l(e)-l(d))<.25)continue;let f=Math.min(o.array[e*4+2],o.array[d*4+2]);(Math.max(o.array[e*4+2],o.array[d*4+2])>1.6*f||Math.abs(a.array[e*4+3]-a.array[d*4+3])>30||Math.abs(i.array[e*2+1]-i.array[d*2+1])>.08||Math.abs(o.array[e*4+1]-o.array[d*4+1])>.2)&&(c[u]=o.array[e*4]<o.array[d*4]?Jr:.8)}return c}function ri({count:e},{rise:t,chords:n},r,i,a=Zr){let o=new Float32Array(e);for(let i=0;i<e;i++)o[i]=Math.max(Math.abs(t[i])/(a*r),n[i]/($r*r));let s=o.slice().sort(),c=e-1-Math.max(0,Math.floor(i)),l=Math.max(1,c>=0?s[c]:0);return o.map(e=>e>l?.5:0)}var ii=e=>{let t=e?Jr:Yr;return{uv:[Jr,Yr],color:[t,t,t,Yr],aGeo:[Xr,Yr,Yr,Yr],aFlow:[1,1,1,1],aIds:[1,1,1,1]}};function ai({index:e,vertexCount:t,layers:n,tubes:r},i,{rise:a,toward:o,tube:s},c,l={}){let u=new Int32Array(i.count).fill(-1),d=t;for(let e=0;e<i.count;e++)c[e]>0&&(u[e]=d++);let f={};for(let[e,{array:t,size:r}]of Object.entries(n)){let n=new t.constructor(d*r);n.set(t);let a=!(t instanceof Float32Array);for(let o=0;o<i.count;o++){if(u[o]<0)continue;let s=i.near[o]*r,d=i.far[o]*r,f=u[o]*r,p=c[o];for(let i=0;i<r;i++){let r=l[e]?.[i],o=r===void 0?p:p<.5?r:1-r,c=t[s+i]+(t[d+i]-t[s+i])*o;n[f+i]=a?Math.round(c):c}}f[e]={array:n,size:r}}let p=f.position.array,m=f.normal.array,h=new Int32Array(d).fill(-1),g=new Float32Array(d);h.set(r.of),g.set(r.girth);let _=new Float64Array(6);for(let e=0;e<i.count;e++){if(u[e]<0)continue;let t=u[e]*3,n=p.subarray(t,t+3),l=o.subarray(e*3,e*3+3),d=s[e]<0?0:Ur(r,s[e],i.near[e],i.far[e],c[e]);if(d&&(!Vr(r,s[e])||Wr(r,s[e],d,n))){h[u[e]]=s[e],g[u[e]]=d,Kr(r.spines,s[e]*10,d,n,l,_),n.set(_.subarray(0,3)),m.set(_.subarray(3),t);continue}let f=d?0:a[e]*4*c[e]*(1-c[e]);for(let e=0;e<3;e++)n[e]+=f*l[e];m.set(l,t)}let v=new Uint32Array(e.length+6*(d-t)),y=0,b=(e,t,n)=>{v[y++]=e,v[y++]=t,v[y++]=n},x=(e,t)=>(p[e*3]-p[t*3])**2+(p[e*3+1]-p[t*3+1])**2+(p[e*3+2]-p[t*3+2])**2;for(let t=0;t<e.length;t+=3){let n=e[t],r=e[t+1],a=e[t+2],o=u[i.of[t]],s=u[i.of[t+1]],c=u[i.of[t+2]],l=(o>=0)+(s>=0)+(c>=0);for(;l===1?o<0:l===2&&c>=0;)[n,r,a]=[r,a,n],[o,s,c]=[s,c,o];l===0&&b(n,r,a),l===1&&(b(n,o,a),b(o,r,a)),l===2&&(b(o,r,s),x(n,s)<x(o,a)?(b(n,o,s),b(n,s,a)):(b(n,o,a),b(o,s,a))),l===3&&(b(n,o,c),b(o,r,s),b(c,s,a),b(o,s,c))}return{index:v.subarray(0,y),vertexCount:d,layers:f,tubes:{of:h,girth:g,spines:r.spines}}}var oi=({index:e,vertexCount:t,layers:n,tubes:r})=>{let i=ei(e,n.position.array,t);return[i,ti(i,n.position.array,n.normal.array,n.aGeo.array,r)]},si=({index:e},t)=>(t-e.length/3)/2;function ci(e,t,{triangles:n,gradient:r=!1,beads:i=!1}){let a=Br(e,ei(e.index,e.layers.position.array,e.vertexCount),t,i);qr(a,e.layers),e={...e,tubes:a};let[o,s]=oi(e),c=ni(o,s,e.layers,t);return c.reduce((e,t)=>e+(t>0),0)<=si(e,n)&&(e=ai(e,o,s,c,ii(r)),[o,s]=oi(e)),e=ai(e,o,s,ri(o,s,t,si(e,n)/2)),[o,s]=oi(e),ai(e,o,s,ri(o,s,t,si(e,n)))}function li(e){let t=new Float32Array(e*2);for(let e=0;e<t.length;e++)t[e]=e>>1;return{pairs:t,slants:new Int8Array(e*4)}}var ui=2,di=.001,fi=.183,pi=.07,mi=.03,hi=.6,gi=e=>{if(e<=0)return[0,1e6];let t=(e/pi)**.6;return[1-Math.exp(-t),.6*t*Math.exp(-t)/e]};function _i(e){let[t,n,r,i]=new Uint32Array(e,0,4);if(t!==0x46353456)throw Error(`V45F signature missing`);let a=new Float32Array(e,16,n*6),o=new Uint16Array(e,16+a.byteLength,n),s=new Int16Array(e,16+a.byteLength+o.byteLength+3&-4,i*r*3),c=Float32Array.from(s,e=>e/600),l=0;return Array.from(o,(e,t)=>{let[n,i,o,s,u,d]=a.subarray(t*6),f={dye:n,tint:[i,o,s,0].map(e=>Math.round(e*255)),from:u,to:d,rows:e,columns:r,control:c.subarray(l,l+=e*r*3)};return{...f,...bi(f)}})}function vi(e,t){let n=o(e)*(t-3),r=Math.min(Math.floor(n),t-4),i=n-r,a=[(1-i)**3,3*i**3-6*i*i+4,-3*i**3+3*i*i+3*i+1,i**3],s=[-((1-i)**2),3*i*i-4*i,-3*i*i+2*i+1,i*i];return[r,a.map(e=>e/6),s.map(e=>e*(t-3)/2)]}function yi({control:e,rows:t,columns:n},r,i){let[a,o,s]=vi(r,t),[c,l,u]=vi(i,n),d=[0,0,0],f=[0,0,0],p=[0,0,0];for(let t=0;t<4;t++)for(let r=0;r<4;r++){let i=((a+t)*n+c+r)*3;for(let n=0;n<3;n++)d[n]+=o[t]*l[r]*e[i+n],f[n]+=s[t]*l[r]*e[i+n],p[n]+=o[t]*u[r]*e[i+n]}return{point:d,along:f,across:p}}function bi(e){let t=4*e.rows,n=new Float32Array(t+1),r=[],i=null;for(let a=0;a<=t;a++){let{point:o}=yi(e,a/t,.5);if(i&&(n[a]=n[a-1]+Math.hypot(...o.map((e,t)=>e-i[t]))),i=o,a%3==0)for(let n=0;n<=1;n+=.125)r.push({s:a/t,w:n,point:yi(e,a/t,n).point})}return{miles:n,spots:r,length:n[t]}}function xi({miles:e},t){let n=1;for(;n<e.length-1&&e[n]<t;)n++;return(n-1+(t-e[n-1])/(e[n]-e[n-1]))/(e.length-1)}function Si(e,t){let n=null,r=1/0;for(let i of e.spots){let e=(i.point[0]-t[0])**2+(i.point[1]-t[1])**2+(i.point[2]-t[2])**2;e<r&&([r,n]=[e,i])}let{s:i,w:a}=n;for(let n=0;n<5;n++){let n=yi(e,i,a),r=t.map((e,t)=>e-n.point[t]),[s,c,l]=[G(n.along,n.along),G(n.along,n.across),G(n.across,n.across)],[u,d]=[G(r,n.along),G(r,n.across)],f=s*l-c*c;i=o(i+(l*u-c*d)/f),a=o(a+(s*d-c*u)/f)}return{s:i,w:a}}function Ci(e,t,n,r,i,a=0){let{point:s,along:c,across:l}=yi(e,t,n),u=q(K(c,l)),[d,f]=[Math.hypot(...c),Math.hypot(...l)],p=Math.min(n,1-n)*f,[m,h]=gi(p),[g,_]=gi((1-t)*d),v=r*Math.max(0,fi*m*g-a),y=(n<.5?-1:1)*fi*h*Math.max(g,.001)/f,b=fi*_*Math.max(m,.001)/d,x=e.to-e.from,S=o(e.from+x*t),C=1/(1+(2*fi/(60*i))**2),w=1.25*S**.25*C*x*i/(d*di),T=c.map(e=>e/d);return{point:s.map((e,t)=>e+v*u[t]),out:q(u.map((e,t)=>r*e+y*l[t]+b*c[t])),skin:{material:ui,oct:xn(T),axial:S,dye:e.dye,tint:e.tint,curve:3.4*Math.exp(-((p/.17)**1.4)),cavity:0,thick:2*fi+.24*Math.exp(-((p/.22)**1.3)),flex:S**1.25*C,lean:T.map(e=>e*w)}}}function wi(e,t,n){let{hems:r,spans:i,pitch:a}=n>=2e5?{hems:[.05,.16],spans:7,pitch:.75}:{hems:[.1],spans:4,pitch:1.05},o=i+2*r.length,s=2*o+2,c=e.map(e=>{let t=e.length-.5,n=Math.round(t/a);return[...Array.from({length:n+1},(e,r)=>t*r/n),...[...r].reverse().map(t=>e.length-t),e.length].map(t=>xi(e,t))}),l=c.reduce((e,t)=>e+t.length,0),u=Cn((l-2*c.length)*s+2*c.length*(o+2),2*(l-c.length)*s,di);return e.forEach((e,n)=>{let a=c[n],l=null;a.forEach((n,c)=>{let d=Math.hypot(...yi(e,n,.5).across),f=Array.from({length:i},(e,t)=>(.5+(d-1)*t/(i-1))/d),p=[0,...r.map(e=>e/d),...f,...[...r].reverse().map(e=>1-e/d),1],m=c===0||c===a.length-1,h=(r,i)=>{let{point:a,out:o,skin:s}=Ci(e,n,p[r],i,t,c===0?fi:0);return u.vertex(a,o,s)},g=p.map((e,t)=>h(t,1)),_=m?g:p.map((e,t)=>t===0||t===o+1?g[t]:h(t,-1)),v=[...[...g].reverse(),..._.slice(1,-1)];if(l)for(let e=0;e<s;e++){let t=(e+1)%s;u.face(l[e],l[t],v[t]),u.face(l[e],v[t],v[e])}l=v})}),u.fired()}function Ti({index:e,vertexCount:t,layers:n},r,i){let a=n.position.array,o=Uint8Array.from({length:t},(e,t)=>+!!n.aIds.array[t*4+ui]),s=e=>[0,1,2].map(t=>a[e*3+t]/di),c=[],l=new Map;for(let t=0;t<e.length;t+=3){let n=[e[t],e[t+1],e[t+2]],r=n.filter(e=>!o[e]);if(r.length){c.push(...n);for(let e of n)o[e]&&l.set(e,[...l.get(e)??[],...r])}}let u=Cn(l.size,0,di),d=new Map,f=[];for(let[e,t]of l){let a=n.uv.array[e*2+1],o=r.reduce((e,t)=>Math.abs(t.dye-a)<Math.abs(e.dye-a)?t:e),c=s(e),{s:l,w:p}=Si(o,c),{point:m,along:h,across:g}=yi(o,l,p),_=q(K(h,g)),v=e=>G(e.map((e,t)=>e-m[t]),_);f.push(Math.hypot(...c.map((e,t)=>e-m[t])));let{point:y,out:b,skin:x}=Ci(o,l,p,t.reduce((e,t)=>e+v(s(t)),0)<0?-1:1,i,mi);d.set(e,u.vertex(y,b,x))}if(f.sort((e,t)=>e-t),!(f[f.length>>1]<hi))throw Error(`The ribbons belong to another mesh`);let p=new Int32Array(t).fill(-1),m=new Int32Array(t),h=0;for(let e of c)p[e]>=0||(p[e]=h,m[h++]=e);let g=new Int32Array(t).fill(-1);for(let[e,t]of d)g[e]=t;let _=Object.fromEntries(Object.entries(n).map(([e,{array:t,size:n}])=>{let r=new t.constructor(h*n),i=u.layers[e].array;for(let e=0;e<h;e++){let a=g[m[e]],o=a<0?t:i,s=(a<0?m[e]:a)*n;for(let t=0;t<n;t++)r[e*n+t]=o[s+t]}return[e,{array:r,size:n}]}));return{index:Uint32Array.from(c,e=>p[e]),vertexCount:h,layers:_}}function Ei(e,t){let n=(e,t,n)=>{let r=new e(t.length+n.length);return r.set(t),r.set(n,t.length),r},r=e.tubes.spines.length/10;return{index:n(Uint32Array,e.index,Uint32Array.from(t.index,t=>t+e.vertexCount)),vertexCount:e.vertexCount+t.vertexCount,layers:Object.fromEntries(Object.entries(e.layers).map(([e,{array:r,size:i}])=>[e,{array:n(r.constructor,r,t.layers[e].array),size:i}])),tubes:{of:n(Int32Array,e.tubes.of,t.tubes.of.map(e=>e<0?e:e+r)),girth:n(Float32Array,e.tubes.girth,t.tubes.girth),spines:n(Float64Array,e.tubes.spines,t.tubes.spines)}}}var Di=0x43353456,Oi=new Map([[1,{Index:Uint16Array,most:65536}],[2,{Index:Uint32Array,most:5e5}]]),ki=64,Ai=0x46353456,ji=18e4,Mi=e=>e+3&-4;function Ni(e){let t=e&32768?-1:1,n=e>>10&31,r=e&1023;return n===0?t*r*2**-24:n===31?r?0:t*65504:t*(1024+r)*2**(n-25)}var Pi=null,Fi=()=>Pi??=Float32Array.from({length:65536},(e,t)=>Ni(t));function Ii(e,t,n,r){let i=e/32767,a=t/32767,o=1-Math.abs(i)-Math.abs(a);if(o<0){let e=(1-Math.abs(a))*(i>=0?1:-1);a=(1-Math.abs(i))*(a>=0?1:-1),i=e}let s=Math.hypot(i,a,o)||1;n[r]=i/s,n[r+1]=a/s,n[r+2]=o/s}function Li(e){if(e.byteLength<ki)throw Error(`File too short`);let t=new DataView(e);if(t.getUint32(0,!0)!==Di)throw Error(`V45C signature missing`);let n=t.getUint32(4,!0),r=Oi.get(n);if(!r)throw Error(`Unknown version ${n}`);let i=t.getUint32(8,!0),a=t.getUint32(12,!0);if(!i||!a||i>r.most)throw Error(`Invalid counts: ${i} vertices, ${a} triangles`);let o=e=>t.getFloat32(e,!0),s=[o(16),o(20),o(24)],c=[o(28),o(32),o(36)],l=o(40),u=o(44),d=ki,f=(t,n)=>{if(d+n*t.BYTES_PER_ELEMENT>e.byteLength)throw Error(`File cut short`);let r=new t(e,d,n);return d=Mi(d+r.byteLength),r},p={position:f(Uint16Array,i*3),normal:f(Int16Array,i*2),uv:f(Uint16Array,i*2),color:f(Uint8Array,i*4),geo:f(Uint16Array,i*4),flow:f(Uint16Array,i*4),index:f(r.Index,a*3)},m=new Float32Array(i*3),h=new Float32Array(i*3),g=new Float32Array(i*2),_=new Float32Array(i),v=new Float32Array(i*4),y=new Float32Array(i*4),b=new Uint8Array(i),x=Fi(),S=[0,1,2].map(e=>(c[e]-s[e])/65535),C=0,w=[0,1,2].map(e=>(s[e]+c[e])/2);for(let e=0;e<i;e++){let t=0;for(let n=0;n<3;n++){let r=e*3+n;m[r]=s[n]+p.position[r]*S[n],t+=(m[r]-w[n])**2}C=Math.max(C,t),Ii(p.normal[e*2],p.normal[e*2+1],h,e*3),_[e]=p.uv[e*2]/65535,g[e*2]=l+.25*_[e],g[e*2+1]=p.uv[e*2+1]/65535;for(let t=0;t<4;t++)v[e*4+t]=x[p.geo[e*4+t]],y[e*4+t]=x[p.flow[e*4+t]];b[e]=Math.round(y[e*4+3])}for(let e=0;e<p.index.length;e++)if(p.index[e]>=i)throw Error(`Index outside the mesh`);return{version:n,vertexCount:i,triCount:a,scale:u,min:s,max:c,center:w,radius:Math.sqrt(C),index:p.index.slice(),axial:_,material:b,layers:{position:{array:m,size:3},normal:{array:h,size:3},uv:{array:g,size:2},color:{array:new Uint8Array(p.color),size:4},aGeo:{array:v,size:4},aFlow:{array:y,size:4}}}}var Ri=14,zi=61e3;function Bi({axial:e,geo:t,position:n,index:r,radius:i}){let a=e.length,s=60*i,c=new Float32Array(a);for(let n=0;n<a;n++){let r=t[n*4+2]/s;c[n]=o(e[n])**1.25/(1+r*r)}let l=new Float32Array(a),u=new Uint32Array(a).fill(1);for(let e=0;e<r.length;e++)u[r[e]]++;let d=o(Math.round(Ri*r.length/(3*zi)),Ri,56);for(let e=0;e<d;e++){l.set(c);for(let e=0;e<r.length;e+=3){let t=r[e],n=r[e+1],i=r[e+2];l[t]+=c[n],l[n]+=c[i],l[i]+=c[t]}for(let e=0;e<a;e++)c[e]=l[e]/u[e]}let f=new Float32Array(a*4),p=new Float32Array(a);for(let e=0;e<r.length;e+=3){let[t,a,o]=[r[e],r[e+1],r[e+2]],s=(n[a*3]-n[t*3])/i,l=(n[a*3+1]-n[t*3+1])/i,u=(n[a*3+2]-n[t*3+2])/i,d=(n[o*3]-n[t*3])/i,m=(n[o*3+1]-n[t*3+1])/i,h=(n[o*3+2]-n[t*3+2])/i,g=l*h-u*m,_=u*d-s*h,v=s*m-l*d,y=Math.sqrt(g*g+_*_+v*v);if(y<1e-9)continue;let b=(c[a]-c[t])/y,x=(c[o]-c[t])/y,S=b*(m*v-h*_)+x*(_*u-v*l),C=b*(h*g-d*v)+x*(v*s-g*u),w=b*(d*_-m*g)+x*(g*l-_*s);for(let t=0;t<3;t++){let n=r[e+t];f[n*4]+=S,f[n*4+1]+=C,f[n*4+2]+=w,p[n]+=y}}for(let e=0;e<a;e++){let t=e*4,n=Math.hypot(f[t],f[t+1],f[t+2])/(p[e]||1),r=Math.min(1,14/(n||1))/(p[e]||1);for(let e=0;e<3;e++)f[t+e]*=r;f[t+3]=c[e]}return f}function Vi({index:e,vertexCount:t,axial:n,material:r,layers:i,radius:a}){let s=new Uint8Array(t*4);for(let e=0;e<t;e++)s[e*4+o(r[e],0,3)]=255;let c=Bi({axial:n,geo:i.aGeo.array,position:i.position.array,index:e,radius:a});return{index:e,vertexCount:t,layers:{...i,aIds:{array:s,size:4},aBend:{array:c,size:4}}}}var Hi=e=>({...e,tubes:{of:new Int32Array(e.vertexCount).fill(-1),girth:new Float32Array(e.vertexCount),spines:new Float64Array}}),Ui=(e,t)=>e.triCount>=18e4?Hi(Vi(e)):ci(Vi(e),e.radius,t);function Wi(e,t,n){let[r]=new Uint32Array(t,0,1);if(r!==Ai)return hr(Fn(t),e.radius,n.triangles);let i=_i(t),a=Ti(Vi(e),i,e.radius),o=wi(i,e.radius,n.triangles);return Ei(e.triCount>=18e4?Hi(a):ci(a,e.radius,{...n,triangles:n.triangles-o.index.length/3}),o)}function Gi(e,{anatomy:t,...n}){let r=null;try{t&&(r=Wi(e,t,n))}catch(e){console.warn(`Film parts rejected:`,e)}return r??=Ui(e,n),{mesh:r,..._n(r.index,r.layers.position.array,e.min,e.max)}}var Ki=({layers:e},t,{pairs:n,slants:r})=>({...e,aChart:{array:e.position.array.map(e=>e*t),size:3},aPair:{array:n,size:2},aSlant:{array:r,size:4}});function qi(e,t){let n=Li(e),{min:r,max:i,center:a,radius:o,scale:s}=n,{mesh:c,corners:l,spheres:u}=Gi(n,t);return{vertexCount:c.vertexCount,triCount:l.length/3,file:{version:n.version,vertexCount:n.vertexCount,triCount:n.triCount},min:r,max:i,center:a,radius:o,layers:Ki(c,s,li(c.vertexCount)),corners:l,spheres:u,tree:st(l,c.layers.position.array,a,o)}}var Ji=`./creatures/creatures_manifest.json`,Yi=4,Xi=24e4,Zi=9e5,Qi=new Set([`b02`,`b03`,`b05`,`b06`,`b08`,`b09b`,`s24`]),$i=new Set([`b07b`,`s07b`]),ea={s07b:new URL(new URL(`s07b-BkbJrIdM.v45a`,import.meta.url).href,``+import.meta.url),b09b:new URL(new URL(`b09b-C1S50x_S.v45a`,import.meta.url).href,``+import.meta.url)},ta=e=>e.name===`AbortError`?e:new D(`This specimen could not be downloaded. Check your connection and try again.`,e);async function na(e,t,n){if(!e.body)return new Uint8Array(await e.arrayBuffer());let r=e.body.getReader(),i=[],a=0;for(;;){let{done:e,value:o}=await r.read();if(e)break;i.push(o),a+=o.byteLength,t&&n(Math.min(1,a/t))}let o=new Uint8Array(a),s=0;for(let e of i)o.set(e,s),s+=e.byteLength;return o}async function ra(e){if(e[0]!==31||e[1]!==139)return e.buffer;if(typeof DecompressionStream>`u`)throw new D(`This browser is too old to open the live specimens. Update it and try again.`);let t=new Blob([e]).stream().pipeThrough(new DecompressionStream(`gzip`));return new Response(t).arrayBuffer()}async function ia(e,t,n){try{let r=await fetch(a(e),t);if(!r.ok)throw Error(`${e}: ${r.status}`);return await n(r)}catch(e){throw ta(e)}}async function aa(e,t){if(!ea[e])return null;try{let n=await fetch(ea[e],{signal:t});return n.ok?await ra(new Uint8Array(await n.arrayBuffer())):null}catch{return null}}var oa=()=>new Worker(new URL(new URL(`liveWorker-CpGqa5Id.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),sa=class{#e=null;#t=Promise.resolve();constructor(){try{this.#e=oa()}catch{this.#e=null}}async build(e,t,n){let r=this.#t,i;this.#t=new Promise(e=>i=e);try{return await r,n.throwIfAborted(),await this.#n(e,t)}finally{i()}}#n(e,t){let n=this.#e;return n?new Promise((r,i)=>{n.onmessage=({data:e})=>e.creature?r(e.creature):i(Error(e.error)),n.onerror=n=>{n.preventDefault(),this.dispose();try{r(qi(e,t))}catch(e){i(e)}},n.postMessage({buffer:e,options:t})}):qi(e,t)}dispose(){this.#e?.terminate(),this.#e=null}};function ca(e,t,n){return new O(e,t,n).onUpload(function(){this.array=null})}function la({layers:e,corners:t}){let n=new j;for(let[t,{array:r,size:i}]of Object.entries(e))n.setAttribute(t,ca(r,i,!(r instanceof Float32Array)));return n.setIndex(ca(t,1)),n}function ua(e,t,n,r){let{file:i,min:a,max:o,center:s,radius:l,layers:u,corners:d,spheres:f,tree:p}=r,m=la(r);m.boundingBox=new h(new c(...a),new c(...o)),m.boundingSphere=new w(new c(...s),l);let g=new vn({corners:d,spheres:f},u.position.array,u.normal.array),{index:_,attributes:v}=m;return{id:e,entry:t,vertexCount:v.position.count,triCount:_.count/3,dense:i.triCount>=ji,file:i,geometry:m,picker:g,tree:p,remake:n}}function da({remake:{buffer:e,options:t},geometry:{boundingBox:n,boundingSphere:r}},i){return new Promise(a=>{let o=null,s=e=>{let t=e&&Object.assign(la(e),{boundingBox:n,boundingSphere:r});o?.terminate(),i.removeEventListener(`abort`,c),a(t)},c=()=>s(null);try{o=oa()}catch{return s(null)}i.addEventListener(`abort`,c),o.onmessage=({data:e})=>s(e.creature??null),o.onerror=c,o.postMessage({buffer:e,options:{...t,close:Zi}})})}var fa=class{#e=null;#t=null;#n=new Map;#r=new Map;constructor({onEvict:e=()=>{},triangles:t=Xi,keep:n=Yi}={}){this.onEvict=e,this.triangles=t,this.keep=n}get size(){return this.#n.size}has(e){return this.#n.has(e)}async manifest(){if(this.#t)return this.#t;let e=await ia(Ji,{},e=>e.json()),t=[e,e?.specimens,e?.creatures,e?.items].find(Array.isArray);if(!t?.length)throw Error(`Empty creature manifest`);return this.#t=new Map(t.map(e=>[e.shot,e])),this.#t}load(e,t){let n=this.#n.get(e);if(n)return this.#n.delete(e),this.#n.set(e,n),Promise.resolve(n);let r=this.#r.get(e);return r||(r={controller:new AbortController,listeners:new Set},this.#r.set(e,r),r.promise=this.#i(e,r.controller.signal,e=>r.listeners.forEach(t=>t(e))).finally(()=>{this.#r.get(e)===r&&this.#r.delete(e)})),t&&r.listeners.add(t),r.promise}async#i(e,t,n){let r=(await this.manifest()).get(e);if(!r)throw Error(`No creature in the manifest: ${e}`);let i=r.file??`./creatures/${r.specimen}.v45c`,a=aa(r.specimen,t),o=await ra(await ia(i,{signal:t},e=>na(e,r.gzipBytes,n))),s=await a;t.throwIfAborted(),this.#e??=new sa;let c={triangles:this.triangles,gradient:Qi.has(r.specimen),beads:$i.has(r.specimen),anatomy:s},l=ua(e,r,{buffer:o,options:c},await this.#e.build(o,c,t));return t.throwIfAborted(),this.#n.set(e,l),l}cancel(e){for(let[t,{controller:n}]of[...this.#r])t!==e&&(this.#r.delete(t),n.abort())}trim(e){for(let[t,n]of[...this.#n]){if(this.#n.size<=this.keep)return;t!==e&&this.#a(t,n)}}evictExcept(e){for(let[t,n]of[...this.#n])t!==e&&this.#a(t,n)}#a(e,t){this.#n.delete(e),this.onEvict(t),t.geometry.dispose()}clear(){this.cancel();for(let[e,t]of[...this.#n])this.#a(e,t)}dispose(){this.clear(),this.#e?.dispose(),this.#e=null}};export{pn as Behind,De as CREATURES,fa as CreatureStore,Bt as LightBaker,$e as Studio,Ot as canBake,da as closeUp,nt as createDome,Ct as createSheets,rn as createSkin,rt as dressDome,cn as lightSkin,Qe as reflectionFilters,te as relight,an as wearSheets};