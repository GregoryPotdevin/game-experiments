// Règles, sans affichage. Huit zones : chacune est une grille d'épaisseur de déchets que le faisceau creuse.
const TOTAL=8e9,N=140,S=6,NZ=8;
const RAD=[125,200,260,300,335,365,390,410],SHARE=9.1;
const ISL=[2,3,4,3,3,3,4,3],HULK=[2.6,3.6,5,6,7,8,9,10];
const BOATR=[1.4,2.4,4,6.5,9,13,17,22];
const SK={
 power:{b:1,k:1.27,c:8,g:1.6,max:60},bag:{b:14,k:1.31,c:10,g:1.6,max:60},range:{b:9,k:1.04,c:25,g:2,max:30},wide:{b:.32,k:1.035,c:40,g:2.1,max:28},
 speed:{b:9,k:1.045,c:20,g:1.95,max:32},price:{b:1,k:1.18,c:60,g:1.95,max:40},help:{b:.12,k:1.4,c:120,g:1.75,max:50},radar:{b:50,k:1.3,c:90,g:4,max:12},
 // rayon rétrécissant : un déchet occupe 1/shrink de sa place, donc la cale en contient shrink fois plus
 shrink:{b:1,k:1.03,c:70,g:2,max:20}};
// coque vide : LIGHT de vitesse en plus, qui fond avec la charge jusqu'à la vitesse affichée à l'établi
const LIGHT=.65;
const PRIZE=[0,.12,.18,.25];
const SOFT={range:1,speed:1,wide:1,shrink:1};
const BOAT=[40,1500,3.6e4,9e5,2.2e7,5.5e8,1.4e10],TOOL=[60,1900,4.5e4,1.1e6,2.7e7,6.6e8,1.7e10,1.2e11];
const PERK=[[8,14],[20,14]];
let HARD=1.45,LATE=(typeof process!=='undefined'&&+process.env?.LT)||1.066; // LATE : renchérissement des hauts niveaux seulement
if(typeof require!=='undefined'&&typeof SETS==='undefined')Object.assign(globalThis,require('./gear.js'));
const vn=(x,z)=>{const h=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)},i=Math.floor(x),j=Math.floor(z),f=x-i,g=z-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return(h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v},fbm=(x,z)=>vn(x,z)*.55+vn(x*2.1+7,z*2.1)*.3+vn(x*4.3,z*4.3+3)*.15;
const GN=238,GS=4,TAU=Math.PI*2; // grille de distance à la côte
const GP=[45,700,1.6e4,4.2e5,1.1e7,2.9e8,7.5e9,1.6e11];
const pos=c=>[((c%N)-N/2+.5)*S,(Math.floor(c/N)-N/2+.5)*S];
// Une zone n'est construite que si on en a besoin (la page d'accueil reste rapide)
class Zone{constructor(i,tot){this.i=i;this.tot=this.left=tot;this.R=RAD[i];this.clean=false;this.ports=GEO[i].ports.map(([n,x,z],k)=>({n,x:x*RAD[i],z:z*RAD[i],k,on:!k}))}
 build(){if(this.b)return this;this.b=1;Object.assign(this,this.i?make2(this.i,this):Core.prototype.make(0,this.tot));if(!this.i)this.route=null;this.fill();return this}
 fill(){const D=this._D,W=this._W;if(this.clean)D.fill(0);else if(this.raw){const b=atob(this.raw);let q=0;for(let c=0;c<N*N;c++)if(W[c])D[c]=b.charCodeAt(q++)/255*W[c]}else if(this.conv){const p=this.ports[0];for(const h of[0,1]){const L=[];let s=0;for(let c=0;c<N*N;c++)if(W[c]&&this._H[c]===h){const[x,z]=pos(c);L.push([Math.hypot(x-p.x,z-p.z),c]);s+=W[c]}L.sort((a,b)=>a[0]-b[0]);let k=s*(1-this.conv[h]);for(const[,c]of L){if(k<=0)break;const u=Math.min(k,D[c]);D[c]-=u;k-=u}}}this.raw=this.conv=null;let m=0;for(let c=0;c<N*N;c++)m+=D[c];this.left=this.clean?0:m*this.m}
 get D(){this.build();return this._D}get H(){this.build();return this._H}get W(){this.build();return this._W}get obs(){this.build();return this._obs}get ships(){this.build();return this._ships}
 // distance signée à la terre (positive en mer)
 land(x,z){const i=this.i,R=this.R,G=GEO[i];if(!i){let m=1e9;for(const o of this.obs)if(o.k==='isl')m=Math.min(m,Math.hypot(o.x-x,o.z-z)-o.r*1.12*(.93+.14*fbm(x*.12,z*.12)));const d=Math.hypot(x,z),a=Math.atan2(z,x),b=a>Math.PI*.5?a-TAU:a,out=Math.max(-Math.PI*1.1-b,b-Math.PI*.1,0),sh=R+44+fbm(Math.cos(a)*5,Math.sin(a)*5)*16;return Math.min(m,out>0?Math.hypot(Math.max(0,sh-d),out*d)+4:sh-d)}
  const n1=fbm(x*.021+i*7,z*.021)-.5,n2=fbm(x*.085,z*.085+i)-.5;let s=1e9;for(const[a,b,c,d,q]of G.land){const X=x-a*R,Z=z-b*R,U=(c-a)*R,V=(d-b)*R,t=Math.max(0,Math.min(1,(X*U+Z*V)/(U*U+V*V||1))),r=q*R,k=Math.hypot(X-U*t,Z-V*t)-r*(1+n1*Math.min(1,16/r+.35))-n2*7,h=Math.max(0,14-Math.abs(s-k))/14;s=Math.min(s,k)-h*h*3.5}
  if(G.bowl){const A=G.bowl[0]*R,B=G.bowl[1]*R,e=Math.hypot(x/A,z/B)||.01,g=Math.hypot(x/A/A,z/B/B)/e;s=Math.min(s,(1-e)/g-n1*26-n2*7)}return s}
 get S(){if(!this._S){const s=this._S=new Float32Array(GN*GN);for(let j=0;j<GN;j++)for(let i=0;i<GN;i++)s[j*GN+i]=this.land((i-GN/2+.5)*GS,(j-GN/2+.5)*GS)}return this._S}
 sd(x,z){const s=this.S,a=Math.max(0,Math.min(GN-1.01,x/GS+GN/2-.5)),b=Math.max(0,Math.min(GN-1.01,z/GS+GN/2-.5)),i=a|0,j=b|0,u=a-i,v=b-j,k=j*GN+i;return(s[k]*(1-u)+s[k+1]*u)*(1-v)+(s[k+GN]*(1-u)+s[k+GN+1]*u)*v}}
function loop(P,R){const L=[],n=P.length;for(let i=0;i<n;i++){const[a,b,c,d]=[-1,0,1,2].map(k=>P[(i+k+n)%n]);for(let q=0;q<24;q++){const t=q/24,f=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t)*R;L.push([f(0),f(1)])}}let s=0;const D=[0];for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length];s+=Math.hypot(a[0]-b[0],a[1]-b[1]);D.push(s)}return{L,D,len:s,at(u){u=((u%s)+s)%s;let a=0,b=D.length-1;while(b-a>1){const m=a+b>>1;D[m]<=u?a=m:b=m}const p=L[a],q=L[(a+1)%L.length],d=D[a+1]-D[a]||1,t=(u-D[a])/d;return[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,(q[0]-p[0])/d,(q[1]-p[1])/d]}}}
// zones 2 à 8 : départ dans un coin, terres, route maritime et nappes propres à chacune
function make2(i,Z){let sd=i*977+31;const r=()=>(sd=(sd*16807)%2147483647)/2147483647,P=[...Array(9)].map(()=>[r()*6.28,r()*6.28,.012+r()*.04]),R=RAD[i],D=new Float32Array(N*N),H=new Uint8Array(N*N),T=[],obs=[],st=Z.ports[0],rt=loop(GEO[i].route,R),near=(x,z)=>{let m=1e9;for(const[a,b]of rt.L){const d=(a-x)*(a-x)+(b-z)*(b-z);if(d<m)m=d}return Math.sqrt(m)};let sum=0;
 for(let c=0;c<N*N;c++){const[x,z]=pos(c),d=Math.hypot(x,z);if(d>R)continue;const l=Z.land(x,z);if(l<4)continue;const ds=Math.hypot(x-st.x,z-st.z);if(ds<32||Z.ports.some(p=>p.k&&Math.hypot(p.x-x,p.z-z)<24)||near(x,z)<11)continue;let n=0;for(const[a,b,f]of P)n+=Math.sin(Math.cos(a)*x*f+Math.sin(a)*z*f+b);n/=3;
  const an=Math.atan2(z,x),coast=Math.max(0,1-l/45),arm=i===1?coast*.7-.12:i===2?Math.sin(x*.035+Math.sin(z*.02)*1.6)*.5+coast*.35:i===7?(1-d/R)*1.1-.35:Math.sin(an*(i===4?3:2)+Math.log(d+20)*3.4+i)*.75;
  const e=.8+n*.5+arm-(d>R*.88?(d/R-.88)*8:0)+Math.min(1,ds/R)*.32;if(e<.12)continue;const w=Math.min(3,.2+e*1.02+r()*.35);D[c]=w;sum+=w;T.push([w-(ds<70?9:0),c])}
 T.sort((a,b)=>b[0]-a[0]);let q=0;for(const[,c]of T){if(q>sum*.3)break;H[c]=1;q+=D[c]}
 const gr=HULK[i];let n=0;for(const[,c]of T){if(n>=5+i)break;const[x,z]=pos(c);if(D[c]<.9||Z.land(x,z)<gr+32||near(x,z)<gr+24||Z.ports.some(p=>Math.hypot(p.x-x,p.z-z)<gr+62)||obs.some(o=>Math.hypot(o.x-x,o.z-z)<o.r+gr+36))continue;obs.push({k:'gros',x,z,r:gr,c,s:n});n++}
 const ships=[0,1,2].map(k=>({u:rt.len*k/3,w:3.4+k*.01,t:(k+i)%3,l:[24,30,36][(k+i)%3],go:1}));return{_obs:obs,_ships:ships,_D:D,_H:H,_W:D.slice(),m:Z.tot/sum,route:rt}}
class Core{
 constructor(o={}){this.hard=o.hard||HARD;this.x=0;this.z=16;this.vx=this.vz=0;this.head=0;this.aim=PI2/2;this.bag=0;this.money=0;this.sold=0;this.done=0;this.time=0;this.boat=0;this.tool=0;this.zone=0;this.fin=false;this.lv={};this.pk={};for(const k in SK){this.lv[k]=0;this.pk[k]=0}this.ev=[];this.dirty=new Set;this.acc=0;this.dug=[];
  this.own={};this.eq={hat:null,top:null,bot:null,feet:null,acc:null};this.g=gearOf(this.eq,this.own);this.dock=0;this.ami=0;this.df={};this.tb=0;
  const w=[];for(let i=0;i<NZ;i++)w.push(SHARE**i);const s=w.reduce((a,b)=>a+b);this.Z=w.map((v,i)=>new Zone(i,TOTAL*v/s));this.tr=[];for(let i=0;i<NZ*3;i++)this.tr.push({id:i,zone:Math.floor(i/3),on:1});this.calc()}
 // positions des bouteilles de la zone
 place(){const i=this.zone,z=this.Z[i];if(z.pl)return;z.pl=1;for(let k=0;k<3;k++){const o=this.hide(z,i,k);delete o.on;Object.assign(this.tr[i*3+k],o)}}
 make(i,tot){let sd=i*977+31;const r=()=>(sd=(sd*16807)%2147483647)/2147483647,P=[...Array(9)].map(()=>[r()*6.28,r()*6.28,.012+r()*.04]),R=RAD[i],D=new Float32Array(N*N),H=new Uint8Array(N*N),T=[],obs=[];let sum=0;
  // îlots : espacés d'au moins un gros bateau, jamais devant le phare
  const GAP=36,ok=(x,z,q)=>Math.hypot(x,z)>q+58&&obs.every(o=>Math.hypot(o.x-x,o.z-z)>o.r+q+GAP);for(let k=0,t=0;k<ISL[i]&&t<400;t++){const a=r()*6.283,q=(9+r()*9)*(i?1:.7),d=Math.min(R*(.5+r()*.42),R-2-q*1.25);const x=Math.cos(a)*d,z=Math.sin(a)*d;if(!ok(x,z,q)||(Math.abs(x)<q+26&&z>0))continue;obs.push({k:'isl',x,z,r:q,s:Math.floor(r()*1e6)});k++}
  for(let c=0;c<N*N;c++){const[x,z]=this.pos(c),d=Math.hypot(x,z);if(d>R||d<30||obs.some(o=>Math.hypot(o.x-x,o.z-z)<o.r+4))continue;let n=0;for(const[a,b,f]of P)n+=Math.sin(Math.cos(a)*x*f+Math.sin(a)*z*f+b);n/=3;
   const an=Math.atan2(z,x),arm=i>2?Math.sin(an*2+Math.log(d)*3.4+i)*.75:Math.sin(d*.05+an*3)*.3,e=.75+n*.5+arm-(d>R*.86?(d/R-.86)*9:0)+(d-30)/R*.35;if(e<.12)continue;const w=Math.min(3,.2+e*1.05+r()*.35);D[c]=w;sum+=w;T.push([w-(d<60?9:0),c])}
  T.sort((a,b)=>b[0]-a[0]);let q=0;for(const[,c]of T){if(q>sum*.3)break;H[c]=1;q+=D[c]}
  // épaves et amas géants : posés sur la croûte la plus épaisse, ils disparaissent quand on a mangé la croûte dessous
  const gr=HULK[i];let n=0;for(const[w,c]of T){if(n>=5+i)break;const[x,z]=this.pos(c);if(D[c]<.9||!ok(x,z,gr)||(Math.abs(x)<gr+20&&z>0))continue;obs.push({k:'gros',x,z,r:gr,c,s:n});n++}
  const ships=[...Array(i?3:2)].map((_,k)=>({a:k*2.2+i,rad:R+12,w:(k%2?1:1)*(3.2+k*.8)/(R+12),t:(k+i)%3,l:i?[24,30,36][(k+i)%3]:11,go:1}));
  return{_obs:obs,_ships:ships,_D:D,_H:H,_W:D.slice(),m:tot/sum}}
 hide(z,i,k){let b=null,m=-1;for(let t=0;t<400;t++){const c=(t*7919+i*331+k*4057)%(N*N);if(z.W[c]<=0)continue;const[x,y]=this.pos(c),d=i?Math.hypot(x-z.ports[0].x,y-z.ports[0].z)/z.R/1.7:Math.hypot(x,y)/z.R,v=-Math.abs(d-(.35+k*.27))+(z.H[c]?-.3:0);if(b===null||v>m){m=v;b=c}}const[x,y]=this.pos(b);return{c:b,x,z:y,on:1}}
 pos(c){return[((c%N)-N/2+.5)*S,(Math.floor(c/N)-N/2+.5)*S]}
 cell(x,z){const a=Math.floor(x/S+N/2),b=Math.floor(z/S+N/2);return a<0||b<0||a>=N||b>=N?-1:b*N+a}
 get cur(){const z=this.Z[this.zone].build();if(!z.pl)this.place();return z}
 at(x,z){const c=this.cell(x,z);return c<0?0:this.cur.D[c]}
 val(k,l=this.lv[k],p=this.pk[k]){const s=SK[k];if(k==='help'&&!l)return 0;let v=s.b*s.k**l*(k==='shrink'?1.1:SOFT[k]?1.2:2)**p;if(k==='power')v*=1.5**this.tool;if(k==='bag')v*=1.5**this.boat;if(k==='range')v+=BOATR[this.boat]*1.3;if(k==='price')v*=1+.08*this.found()+.15*this.cleaned();if(k==='help')v*=1+.25*this.cleaned();v*=this.g.m[k]||1;if(k==='wide')v=Math.min(1.5,v);return v}
 calc(){for(const k in SK)if(k!=='bag')this[k]=this.val(k);this.hold=this.val('bag');this.cap=this.hold*this.shrink}
 found(){return this.tr?this.tr.filter(o=>!o.on).length:0}
 cleaned(){return this.Z.filter(z=>z.clean).length}
 r(){return BOATR[this.boat]}
 why(i){const w=[];if(this.boat<i)w.push(['boat',i]);if(this.tool<i)w.push(['tool',i]);return w}
 open(i){return!this.why(i).length}
 grow(k){return 1+(SK[k].g-1)*this.hard}
 // anti-blocage : quand il ne reste presque plus rien à ramasser, bateau et outil sont soldés puis offerts
 reach(){const K=this.boat*10+this.tool;if(this.rt!==undefined&&this.time-this.rt<2&&this.rk===K)return this.rv;let a=0,b=0;this.Z.forEach((z,i)=>{if(!this.open(i))return;const h=this.tool>i;for(let c=0;c<N*N;c++)if(z.W[c]&&(h||!z.H[c])){a+=z.W[c]*z.m;b+=z.D[c]*z.m}});this.rt=this.time;this.rk=K;return this.rv=b/a<.004?0:b/a}
 cost(k){if(k==='boat')return this.boat>6?0:BOAT[this.boat]*this.hs**this.boat*Math.min(1,this.reach()/.3);if(k==='tool')return this.tool>7?0:TOOL[this.tool]*this.hs**this.tool*Math.min(1,this.reach()/.3);return SK[k].c*this.grow(k)**this.lv[k]*LATE**Math.max(0,this.lv[k]-10)}
 get hs(){return this.hs_||(typeof process!=='undefined'&&+process.env?.HS)||1.3}
 max(k){return k==='boat'?7:k==='tool'?8:SK[k].max}
 lvl(k){return k==='boat'?this.boat:k==='tool'?this.tool:this.lv[k]}
 can(k){return this.lvl(k)<this.max(k)&&this.money>=this.cost(k)}
 pcost(k,i){return SK[k].c*this.grow(k)**PERK[i][0]*PERK[i][1]/4*LATE**Math.max(0,PERK[i][0]-10)}
 canP(k,i){return this.pk[k]===i&&this.lv[k]>=PERK[i][0]&&this.money>=this.pcost(k,i)}
 buy(k){if(!this.can(k))return false;this.money-=this.cost(k);if(k==='boat')this.boat++;else if(k==='tool')this.tool++;else this.lv[k]++;this.calc();return true}
 buyP(k,i){if(!this.canP(k,i))return false;this.money-=this.pcost(k,i);this.pk[k]++;this.calc();return true}
 port(){return 20+this.r()*1.2}
 docked(){return this.dock>=0}
 // le quai le plus proche parmi les phares trouvés
 near(all){let m=1e9,b=null;for(const p of this.cur.ports)if(all||p.on){const d=Math.hypot(p.x-this.x,p.z-this.z);if(d<m){m=d;b=p}}return{p:b,d:m}}
 sell(){if(this.bag<=0||this.dock<0)return 0;const n=this.bag,g=n*this.price;this.money+=g;this.sold+=g;this.bag=0;this.ev.push({k:'sell',g,n});return g}
 // une vente par arrivée : on accoste à IN mètres, on n'est reparti qu'à IN + 10
 quay(){for(const p of this.cur.ports)if(!p.on&&Math.hypot(p.x-this.x,p.z-this.z)<Math.max(50,this.port()+8)){p.on=true;this.ev.push({k:'phare',p})}if(this.dock>=0){const p=this.cur.ports[this.dock];if(Math.hypot(p.x-this.x,p.z-this.z)>this.port()+10){this.dock=-1;this.ev.push({k:'large'})}}if(this.dock<0){const{p,d}=this.near();if(p&&d<this.port()){this.dock=p.k;this.ev.push({k:'quai',p});this.sell()}}}
 go(i,q=0){if(!this.open(i)||!this.docked()||!this.Z[i].ports[q]?.on)return false;const n=this.zone!==i;this.zone=i;this.put(q);this.dock=-1;this.ev.push({k:n?'zone':'saut',i});return true}
 put(q=0){const p=this.cur.ports[q];const R=2+this.r()*.5,D=14+this.r();let b=-1e9;for(let k=0;k<16;k++){const t=Math.PI/2+(k%2?1:-1)*Math.ceil(k/2)*TAU/16,x=p.x+Math.cos(t)*D,z=p.z+Math.sin(t)*D,v=Math.min(this.cur.sd(x,z)-R,4)-k*.01;if(v>b){b=v;this.x=x;this.z=z}}this.vx=this.vz=0;this.dock=q}
 // équipement
 dress(l,id){if(id&&!this.own[id])return false;this.eq[l]=id||null;this.g=gearOf(this.eq,this.own);this.calc();return true}
 give(id,z){const a=this.own[id]||0,s=starOf(z);if(a>=3)return[3,3];const b=a?Math.min(3,Math.max(s,a+1)):s;this.own[id]=b;this.g=gearOf(this.eq,this.own);this.calc();return[a,b]}
 stock(){if(this.dock<0)return[];const z=this.zone,s=starOf(z);return SHOP(z,this.dock).map((id,k)=>({id,s,c:GP[z]*[1,1.2,.9,.8,1.5][k],own:this.own[id]||0}))}
 buyG(id){const o=this.stock().find(o=>o.id===id);if(!o||o.own>=o.s||this.money<o.c)return false;this.money-=o.c;this.own[id]=o.s;this.g=gearOf(this.eq,this.own);this.calc();return true}
 step(dt,mx,mz,aim=null,boost=0){this.time+=dt;const l=Math.hypot(mx,mz),Z=this.cur;
  // la croûte épaisse englue le bateau : il faut se tailler un chenal
  let th=0;const r=this.r()*.8;for(const[a,b]of[[0,0],[r,0],[-r,0],[0,r],[0,-r]])th=Math.max(th,this.at(this.x+a,this.z+b));this.stuck=th>.5;const gl=this.g.full==='speed',f=th>.5?(gl?.3:.13):th>.15?(gl?.8:.6):1,lt=(this.tb=Math.max(0,this.tb-dt),this.light(mx,mz,l)),V=this.speed*f*(1+lt),e=1-Math.exp(-dt*(3.2-this.boat*.2)*(1+.5*(1-this.load01())));const m=l>1?1/l:1;this.vx+=(mx*m*V-this.vx)*e;this.vz+=(mz*m*V-this.vz)*e;
  // à grande vitesse, le trajet est découpé : on ne saute jamais par-dessus un obstacle
  this.bang=Math.max(0,(this.bang||0)-dt);const n=Math.min(12,Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*dt/(1.2+this.r()*.12)))),h=dt/n;for(let k=0;k<n;k++){this.x+=this.vx*h;this.z+=this.vz*h;const d=Math.hypot(this.x,this.z),M=Z.R+34;this.edge=d>M-1;if(d>M){this.x*=M/d;this.z*=M/d}this.collide(mx,mz,l,h);this.shore(mx,mz,l,h)}
  if(l>.1){const h=Math.atan2(mx,mz);this.head+=Math.atan2(Math.sin(h-this.head),Math.cos(h-this.head))*Math.min(1,dt*(5-this.boat*.4))}
  this.quay();
  this.dug.length=0;this.lock=false;this.take=0;if(aim===null)aim=this.auto();if(aim!==null)this.aim+=Math.atan2(Math.sin(aim-this.aim),Math.cos(aim-this.aim))*Math.min(1,dt*9);
  if(this.bag<this.cap)this.beam(this.power*(dt+boost));
  if(this.bag>=this.cap){if(!this.full){this.full=1;this.ev.push({k:'full'})}}else this.full=0;
  if(this.help)this.team(dt);
  for(const o of this.tr)if(o.on&&o.zone===this.zone&&Z.D[o.c]<.05&&Math.hypot(o.x-this.x,o.z-this.z)<this.r()+9){o.on=0;let g=Math.max(40,this.sold*.04);const id=BOTTLE[o.id],[a,b]=this.give(id,o.zone);if(a===3)g*=3;this.money+=g;this.calc();this.ev.push({k:'loot',o,g,id,a,b})}
  Z.t=(Z.t||0)+dt;if(Z.t>1){Z.t=0;this.check()}}
 load01(){return this.cap>0?Math.min(1,this.bag/this.cap):0}
 // bonus de coque légère ; il s'efface quand la côte arrive droit devant, pour rester maniable
 light(mx,mz,l){const b=LIGHT*(1-this.load01())+(this.tb>0?Math.min(1.1,48/this.speed)*Math.min(1,this.tb):0);if(l<.1||b<.01)return b;const D=6+this.r()+this.speed*.9;let k=1;for(const f of[.5,1]){const d=this.cur.sd(this.x+mx/l*D*f,this.z+mz/l*D*f)-this.r()*.5;k=Math.min(k,Math.max(0,Math.min(1,d/8)))}return b*k}
 // récompense d'un défi : une part de cale, prise sur les déchets autour et payée tout de suite
 prize(q,x,z){const n=this.cap*PRIZE[q],Z=this.cur,h=this.tool>this.zone,L=[];for(let c=0;c<N*N;c++)if(Z.D[c]>0&&(h||!Z.H[c])){const[a,b]=pos(c),d=Math.min(Math.hypot(a-x,b-z),Math.hypot(a-this.x,b-this.z));if(d<this.range+16)L.push([d,c])}L.sort((a,b)=>a[0]-b[0]);let k=n;for(const[,c]of L){if(k<=0)break;const u=Math.min(k,Z.D[c]*Z.m);Z.D[c]-=u/Z.m;if(Z.D[c]<1e-4)Z.D[c]=0;k-=u;Z.left-=u;this.done+=u;this.dirty.add(c)}const g=n*this.price;this.money+=g;this.sold+=g;return g}
 alive(o){return o.k!=='gros'||this.cur.D[o.c]>.05}
 hit(x,z,m,mx,mz,l,dt){let dx=this.x-x,dz=this.z-z,d=Math.hypot(dx,dz);if(d>=m)return false;if(d<.01){dx=0;dz=1;d=1}return this.push(dx/d,dz/d,m-d,mx,mz,l,dt)}
 push(dx,dz,e,mx,mz,l,dt){const inn=-(this.vx*dx+this.vz*dz);this.x+=dx*Math.min(e,30*dt+.05+Math.max(0,inn)*dt);this.z+=dz*Math.min(e,30*dt+.05+Math.max(0,inn)*dt);if(inn>0){this.vx+=dx*inn;this.vz+=dz*inn}
  // glisse le long de l'obstacle au lieu de s'y coller
  if(l>.1){const q=(mx*-dz+mz*dx)/l,s=this.sd&&(Math.abs(q)<.5||this.sdt>.8)?this.sd:q>=0?1:-1,g=Math.max(0,-(mx*dx+mz*dz)/l)*this.speed*.55*dt;this.sd=s;this.sdt=Math.max(this.sdt||0,.8);this.hits=.6;this.x+=-dz*s*g;this.z+=dx*s*g}
  if(inn>3&&!this.bang){this.bang=.8;this.ev.push({k:'bump',x:this.x-dx*this.r()*.6,z:this.z-dz*this.r()*.6})}return true}
 collide(mx,mz,l,dt){if((this.sdt=(this.sdt||0)-dt)<0)this.sd=0;
  // sécurité : 2 s à pousser contre un obstacle sans avancer, et on passe au travers un instant
  if(this.ghost>0){this.ghost-=dt;return}if(!this.anc||l<.1||!(this.hits>0)||Math.hypot(this.x-this.anc[0],this.z-this.anc[1])>7)this.anc=[this.x,this.z,0];else if((this.anc[2]+=dt)>1.2&&!this.anc[3]){this.anc[3]=1;this.sd=-(this.sd||1);this.sdt=2.5}else if(this.anc[2]>6){this.ghost=1.5;this.anc=null;this.gn=(this.gn||0)+1}this.hits=(this.hits||0)-dt;
  const Z=this.cur,b=.5+this.r()*.5;for(const o of Z.obs)if(o.k==='gros'&&this.alive(o))this.hit(o.x,o.z,o.r*.85+b,mx,mz,l,dt);
  for(const s of Z.ships){let x,z,tx,tz;if(Z.route)[x,z,tx,tz]=Z.route.at(s.u);else{x=Math.cos(s.a)*s.rad;z=Math.sin(s.a)*s.rad;tx=-Math.sin(s.a);tz=Math.cos(s.a)}s.x=x;s.z=z;s.h=Math.atan2(tx,tz);const h=s.l*.33,near=Math.hypot(this.x-x,this.z-z)<s.l*.75+b+5;if(near&&s.go>.5)this.ev.push({k:'horn'});s.nr=near?(s.nr||0)+dt:Math.max(0,(s.nr||0)-dt);const av=Z.ships.some(o=>{if(o===s)return false;const g=Z.route?(((o.u-s.u)%Z.route.len)+Z.route.len)%Z.route.len:(((o.a-s.a)%TAU)+TAU)%TAU*s.rad;return g<(o.l+s.l)*.6+14}),w=av||near&&(s.nr<3||this.safe)?0:near?.45:1;s.go+=(w-s.go)*Math.min(1,dt*2);if(near)s.go=Math.min(s.go,.45);if(Z.route)s.u+=s.w*s.go*dt;else s.a+=s.w*s.go*dt;for(const q of[-h,0,h])this.hit(x+tx*q,z+tz*q,s.l*.17+b,mx,mz,l,dt)}}
 // terre et quais : jamais traversables ; la proue et la poupe comptent aussi
 shore(mx,mz,l,dt){const Z=this.cur,b=.5+this.r()*.5;for(const p of Z.ports){const u=Math.max(0,Math.min(1,-(this.z-p.z)/19));this.hit(p.x,p.z-19*u,9.6-4.2*u+b,mx,mz,l,dt)}
  const sx=Math.sin(this.head),sz=Math.cos(this.head);for(const f of[0,.6,-.6]){const x=this.x+sx*f*this.r(),z=this.z+sz*f*this.r(),d=Z.sd(x,z),m=f?b*.75:b;if(d<m){const e=3,gx=Z.sd(x+e,z)-Z.sd(x-e,z),gz=Z.sd(x,z+e)-Z.sd(x,z-e),n=Math.hypot(gx,gz)||1;this.push(gx/n,gz/n,m-d,mx,mz,l,dt)}}}
 check(){this.Z.forEach((z,i)=>{if(!z.clean&&z.left<z.tot*.015){z.clean=true;for(let c=0;c<N*N;c++)if(z.D[c]>0){z.D[c]=0;if(i===this.zone)this.dirty.add(c)}this.done+=z.left;z.left=0;this.calc();this.ev.push({k:'clean',i})}});if(!this.fin&&this.Z.every(z=>z.clean)){this.fin=true;this.ev.push({k:'end'})}}
 scan(f){const n=Math.ceil(this.range/S)+1,a=Math.floor(this.x/S+N/2),b=Math.floor(this.z/S+N/2),Z=this.cur;for(let j=Math.max(0,b-n);j<=Math.min(N-1,b+n);j++)for(let i=Math.max(0,a-n);i<=Math.min(N-1,a+n);i++){const c=j*N+i;if(Z.D[c]<=0)continue;const dx=(i-N/2+.5)*S-this.x,dz=(j-N/2+.5)*S-this.z,d=Math.hypot(dx,dz);if(d<this.range+3)f(c,dx,dz,d)}}
 auto(){let m=1e9,a=null;const h=this.tool>this.zone,Z=this.cur;this.scan((c,dx,dz,d)=>{if(Z.H[c]&&!h)return;const t=Math.atan2(dx,dz),q=Math.abs(Math.atan2(Math.sin(t-this.aim),Math.cos(t-this.aim))),v=d+q*3;if(v<m){m=v;a=t}});return a}
 beam(P){const Z=this.cur,h=this.tool>this.zone,L=[];this.scan((c,dx,dz,d)=>{if(d>5){const q=Math.atan2(dx,dz)-this.aim;if(Math.abs(Math.atan2(Math.sin(q),Math.cos(q)))>this.wide+2.5/d)return}if(Z.H[c]&&!h){this.lock=true;return}L.push([d,c])});if(!L.length)return;L.sort((a,b)=>a[0]-b[0]);let n=0,i=0;
  while(P>1e-9&&i<L.length&&this.bag<this.cap&&n++<60){let j=i;while(j<L.length&&L[j][0]<L[i][0]+4)j++;let G=L.slice(i,j).filter(q=>Z.D[q[1]]>0),w=0;while(G.length&&P>1e-9&&w++<8){const e=P/G.length;for(const q of G){const c=q[1],u=Math.min(e,Z.D[c]*Z.m,this.cap-this.bag);if(u<=0)continue;Z.D[c]-=u/Z.m;if(Z.D[c]<1e-4)Z.D[c]=0;P-=u;this.bag+=u;this.take+=u;this.done+=u;Z.left-=u;this.dirty.add(c);this.dug.push(c)}G=G.filter(q=>Z.D[q[1]]>0);if(this.bag>=this.cap)break}i=j}}
 team(dt){this.acc+=this.help*dt;if(this.acc<this.help*.5)return;let q=this.acc,g=0;this.acc=0;for(let k=NZ;k>=0&&q>0;k--){const i=k===NZ?this.zone:k,z=this.Z[i];if(!this.open(i)||z.clean)continue;const h=this.tool>i;let n=0;while(q>0&&n<60){n++;let c=z.job;if(c===undefined||z.D[c]<=0){c=undefined;z.p=z.p||0;for(let t=0;t<N*N;t++){z.p=(z.p+7919)%(N*N);if(z.D[z.p]>0&&(h||!z.H[z.p])){c=z.p;break}}if(c===undefined)break;z.job=c}const u=Math.min(q,z.D[c]*z.m);z.D[c]-=u/z.m;if(z.D[c]<1e-4)z.D[c]=0;q-=u;g+=u;z.left-=u;this.done+=u;if(i===this.zone){this.dirty.add(c);this.jobc=c}}}
  this.money+=g*this.price;this.sold+=g*this.price;this.ami+=g;if(g&&this.jobc!==undefined)this.ev.push({k:'ami',c:this.jobc,n:g,g:g*this.price});this.jobc=undefined}
 save(){const o={v:2};for(const k of['x','z','bag','money','sold','done','time','boat','tool','zone','fin','lv','pk','own','eq','ami','df'])o[k]=this[k];o.tr=this.tr.map(t=>t.on).join('');o.ph=this.Z.map(z=>z.ports.map(p=>+p.on).join(''));o.Z=this.Z.map(z=>{if(z.clean)return 1;if(!z.b)return z.raw?{l:z.left,s:z.raw}:z.conv?{l:z.left,c:z.conv}:0;if(z.left===z.tot)return 0;let s='';for(let c=0;c<N*N;c++)if(z.W[c])s+=String.fromCharCode(Math.ceil(z.D[c]/z.W[c]*255));return{l:z.left,s:btoa(s)}});return JSON.stringify(o)}
 load(j){const o=JSON.parse(j);for(const k of['x','z','bag','money','sold','time','boat','tool','zone','fin'])this[k]=o[k];Object.assign(this.lv,o.lv);Object.assign(this.pk,o.pk);[...o.tr].forEach((c,i)=>this.tr[i].on=+c);this.done=0;this.gifts=[];
  if(o.v>1){this.own=o.own;this.eq=o.eq;this.ami=o.ami||0;this.df=o.df||{};o.ph.forEach((s,i)=>[...s].forEach((c,k)=>{if(this.Z[i].ports[k])this.Z[i].ports[k].on=!!+c}))}
  // partie de la première version : chaque bouteille devient son coffre, l'avancement de chaque zone est gardé
  else this.tr.forEach(t=>{if(!t.on){this.give(BOTTLE[t.id],t.zone);this.gifts.push(BOTTLE[t.id])}});
  o.Z.forEach((s,i)=>{const z=this.Z[i];if(s===1){z.left=0;z.clean=true}else if(s&&typeof s==='string'){if(!i){z.raw=s}else{const w=this.make(i,z.tot),b=atob(s),a=[0,0],t=[0,0];let q=0;for(let c=0;c<N*N;c++)if(w._W[c]){a[w._H[c]]+=b.charCodeAt(q++)/255*w._W[c];t[w._H[c]]+=w._W[c]}z.conv=[a[0]/t[0],a[1]/t[1]];z.left=(a[0]+a[1])*w.m}}else if(s){z.left=s.l;z.raw=s.s||null;z.conv=s.c||null}});if(this.Z[0].raw)this.Z[0].build();
  this.Z.forEach(z=>this.done+=z.tot-z.left);this.g=gearOf(this.eq,this.own);this.calc();if(!(o.v>1)&&this.zone)this.put(0);const{p,d}=this.near();this.dock=p&&d<this.port()?p.k:-1}
}
const PI2=Math.PI*2,MOOR=[[-3.7,-16],[3.7,-19],[3.7,-12]]; // bateaux de pêche amarrés derrière le phare
if(typeof module!=='undefined')module.exports={fbm,GN,GS,make2,Zone,Core,SK,SOFT,PERK,TOTAL,N,S,NZ,BOATR,MOOR,LIGHT};
