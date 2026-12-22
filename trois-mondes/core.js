if(typeof require!=='undefined'&&typeof CITY==='undefined')globalThis.CITY=require('./city.js').CITY;
// Règles du jeu, sans affichage : monde, sac, vente, arbre. Tourne aussi dans Node pour le robot testeur.
const TOTAL=8.2e9, RING=[[.02,.24],[.05,.36],[.1,.48],[.18,.62],[.26,.72],[.36,.82],[.46,.9],[.56,.95]];
const COUNT=[1800,900,480,260,140,80,45,28];
// k : gain par niveau, c : prix de départ, g : hausse du prix par niveau
const SK={
 power:{b:1,k:1.3,c:8,g:1.62,max:60},
 bag:{b:14,k:1.34,c:10,g:1.62,max:60},
 range:{b:4,k:1.05,c:25,g:2.1,max:30},
 speed:{b:8,k:1.05,c:20,g:1.95,max:32},
 price:{b:1,k:1.18,c:60,g:1.95,max:40},
 help:{b:.12,k:1.42,c:120,g:1.75,max:50},
 radar:{b:60,k:1.3,c:90,g:4,max:12}};
const STR=[90,2200,5e4,1.1e6,2.6e7,6e8,1.5e10].map((v,i)=>v*1.3**i);
const HARD={alien:1.145,fourmi:1.15,chien:1.19}; // dureté : règle la durée de chaque jeu, vérifiée avec bot.js
const PERK=[[8,14],[20,14]]; // niveau requis, prix en multiple du niveau suivant
class Core{
 constructor(id,o={}){this.id=id;this.hard=o.hard||HARD[id];this.dig=id==='chien';this.R=id==='chien'?395:id==='fourmi'?640:800;this.seed=id.length*7919+13;
  this.x=0;this.z=9;this.bag=0;this.money=0;this.done=0;this.str=0;this.time=0;this.sold=0;this.lv={};this.pk={};for(const k in SK){this.lv[k]=0;this.pk[k]=0}
  this.ev=[];this.cur=null;this.acc=0;this.fin=false;this.dig?this.soil():this.targets();this.loot(o.loot||12);this.calc()}
 rnd(){this.seed=(this.seed*16807)%2147483647;return this.seed/2147483647}
 // --- monde fait d'objets
 targets(){if(this.id==='alien')return CITY.layout(this,COUNT,TOTAL);this.G=40;this.grid=new Map;const T=this.T=[],R=this.R,sz=this.size=this.id==='fourmi'?[.5,.7,1.1,2,3.4,7,15,34]:[.6,2.2,5,9,16,10,22,46],hash=this.key;
  const towns=this.towns=[];for(let i=0;i<16;i++){const a=i*2.4+.5,r=R*(.14+.76*Math.sqrt(i/15));towns.push([Math.cos(a)*r,Math.sin(a)*r,40+i*7])}
  let rest=TOTAL;for(let t=0;t<7;t++)rest-=COUNT[t]*16**t;
  for(let t=7;t>=0;t--)for(let i=0;i<COUNT[t];i++){let x,z,ok=0;for(let q=0;q<60&&!ok;q++){
    const[a,b]=RING[t],an=this.rnd()*6.283,r=R*Math.sqrt(a*a+(b*b-a*a)*this.rnd());x=Math.cos(an)*r;z=Math.sin(an)*r;
    if(this.id!=='fourmi'&&t<6&&this.rnd()<.7){const w=towns[Math.floor(this.rnd()*towns.length)],d=w[2]*Math.sqrt(this.rnd()),e=this.rnd()*6.283,X=w[0]+Math.cos(e)*d*1.3,Y=w[1]+Math.sin(e)*d*1.3,l=Math.hypot(X,Y)/R;if(l<a||l>b)continue;x=X;z=Y;if(t>1){x=Math.round(x/14)*14;z=Math.round(z/14)*14}}
    if(this.id!=='fourmi'&&t>1&&t<6&&this.rnd()<.5){x=Math.round(x/14)*14;z=Math.round(z/14)*14}
    ok=Math.hypot(x,z)>14+sz[t]&&!this.near(x,z,sz[t]+46,o=>Math.hypot(o.x-x,o.z-z)<(sz[t]+sz[o.t])*(t<2?1.05:1.12))}
   if(!ok&&t>4){i--;continue}
   const m=t===7?rest/COUNT[7]:16**t,o={i:T.length,x,z,t,m,hp:m,on:1,v:this.rnd(),a:t>1&&this.id!=='fourmi'?Math.floor(this.rnd()*4)*1.5708:this.rnd()*6.28,r:sz[t]};T.push(o);this.add(o)}
  this.pool=[...Array(8)].map((_,t)=>T.filter(o=>o.t===t))}
 key(x,z){return Math.floor(x/40)*4096+Math.floor(z/40)}
 add(o){const k=this.key(o.x,o.z);(this.grid.get(k)||this.grid.set(k,[]).get(k)).push(o);o.k=k}
 near(x,z,d,f){const n=Math.ceil(d/40),a=Math.floor(x/40),b=Math.floor(z/40);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const c=this.grid.get((a+i)*4096+b+j);if(c)for(const o of c)if(o.on&&f(o))return o}return null}
 moved(o){const k=this.key(o.x,o.z);if(k!==o.k){const c=this.grid.get(o.k);c.splice(c.indexOf(o),1);this.add(o)}}
 // --- monde fait de terre : N×N colonnes, 8 couches de 5 m
 soil(){const N=this.N=160,S=this.S=5;this.L=new Uint8Array(N*N);this.F=new Float32Array(N*N).fill(1);this.in=new Uint8Array(N*N);let n=0;
  for(let i=0;i<N*N;i++){const[x,z]=this.pos(i);if(Math.hypot(x,z)<this.R&&Math.hypot(x,z)>15){this.in[i]=1;n++}else this.L[i]=0}
  this.cells=n;const q=6.2;this.M=[...Array(8)].map((_,t)=>q**t);const r=TOTAL/n-this.M.slice(0,7).reduce((a,b)=>a+b);this.M[7]=r;this.dirty=new Set}
 pos(i){return[((i%this.N)-this.N/2+.5)*this.S,(Math.floor(i/this.N)-this.N/2+.5)*this.S]}
 cell(x,z){const a=Math.floor(x/this.S+this.N/2),b=Math.floor(z/this.S+this.N/2);return a<0||b<0||a>=this.N||b>=this.N?-1:b*this.N+a}
 dep(i){return this.L[i]>7?40:(this.L[i]+1-this.F[i])*5}
 loot(n){this.tr=[];for(let i=0;i<n;i++){const a=i*2.39996+1,r=this.R*(.09+.8*(i/(n-1))**.8);const o={i,x:Math.cos(a)*r,z:Math.sin(a)*r,on:1,layer:Math.min(6,Math.floor(i*.6))};
   if(this.sg){const h=CITY.resolve(this,o.x,o.z,1.6);o.x=h.x;o.z=h.z}else if(!this.dig)for(let q=0;q<30&&this.near(o.x,o.z,60,t=>t.t>1&&Math.hypot(t.x-o.x,t.z-o.z)<t.r+3);q++){o.x+=(this.rnd()-.5)*40;o.z+=(this.rnd()-.5)*40}this.tr.push(o)}}
 seen(o){return o.on&&(!this.dig||this.dep(this.cell(o.x,o.z))>=o.layer*5+1.5)}
 // --- valeurs
 val(k,l=this.lv[k],p=this.pk[k]){const s=SK[k];if(k==='help'&&!l)return 0;return s.b*s.k**l*(k==='range'||k==='speed'?1.2:2)**p}
 grow(k){return 1+(SK[k].g-1)*this.hard}
 cost(k){return SK[k].c*this.grow(k)**this.lv[k]}
 // Anti-blocage : quand il ne reste presque plus rien d'accessible, le palier suivant est soldé, puis gratuit.
 strCost(){return STR[this.str]*Math.min(1,this.reach()/.3)}
 reach(){if(this.rt!==undefined&&this.time-this.rt<2&&this.rs===this.str)return this.rv;let a=0,b=0;if(this.dig)for(let i=0;i<this.L.length;i++){if(!this.in[i])continue;for(let t=0;t<=this.str;t++){a+=this.M[t];if(this.L[i]<t)b+=this.M[t];else if(this.L[i]===t)b+=this.M[t]*this.F[i]}}
  else for(const o of this.T)if(o.t<=this.str){a+=o.m;if(o.on)b+=o.hp}this.rt=this.time;this.rs=this.str;return this.rv=b/a<.002?0:b/a}
 calc(){for(const k in SK)if(k!=='bag')this[k]=this.val(k);this.price*=1+.1*this.found()}
 found(){return this.tr.filter(o=>!o.on).length}
 can(k){return k==='str'?this.str<7&&this.money>=this.strCost():this.lv[k]<SK[k].max&&this.money>=this.cost(k)}
 pcost(k,i){return SK[k].c*this.grow(k)**PERK[i][0]*PERK[i][1]/4}
 canP(k,i){return this.pk[k]===i&&this.lv[k]>=PERK[i][0]&&this.money>=this.pcost(k,i)}
 buy(k){if(!this.can(k))return false;if(k==='str'){this.money-=this.strCost();this.str++}else{this.money-=this.cost(k);this.lv[k]++}this.calc();return true}
 buyP(k,i){if(!this.canP(k,i))return false;this.money-=this.pcost(k,i);this.pk[k]++;this.calc();return true}
 // --- un pas de temps
 step(dt,mx,mz,boost=0){this.time+=dt;const l=Math.hypot(mx,mz);if(l>.01){const v=this.speed*dt*Math.min(1,l)/l;if(this.sg)CITY.move(this,mx*v,mz*v);else{this.x+=mx*v;this.z+=mz*v;const d=Math.hypot(this.x,this.z);if(d>this.R*1.02){this.x*=this.R*1.02/d;this.z*=this.R*1.02/d}
   if(!this.dig)this.near(this.x,this.z,48,o=>{if(o.t>2){const a=this.x-o.x,b=this.z-o.z,e=Math.hypot(a,b)||.1,m=o.r*.8+.6;if(e<m){this.x=o.x+a/e*m;this.z=o.z+b/e*m;const s=.5*this.speed*dt;this.x+=-b/e*s;this.z+=a/e*s}}return false})}}
  if(this.bag>0&&Math.hypot(this.x,this.z)<11){const g=this.bag*this.price;this.money+=g;this.sold+=g;this.bag=0;this.ev.push({k:'sell',g})}
  const P=this.power*(dt+boost);this.take=0;if(this.bag<this.bagMax())this.dig?this.digAt(this.x,this.z,P):this.suck(P);else this.cur=null;
  if(this.bag>=this.bagMax()&&!this.full){this.full=1;this.ev.push({k:'full'})}if(this.bag<this.bagMax())this.full=0;
  if(this.help)this.auto(dt);
  for(const o of this.tr)if(this.seen(o)&&Math.hypot(o.x-this.x,o.z-this.z)<4+this.range*.3){o.on=0;const g=Math.max(40,this.sold*.04);this.money+=g;this.calc();this.ev.push({k:'loot',o,g})}
  if(!this.fin&&this.done>=TOTAL*.995){this.fin=true;this.ev.push({k:'end'})}}
 bagMax(){return this.lv?this.val('bag'):1}
 gain(q){this.bag+=q;this.done+=q;this.take+=q}
 kill(o){o.on=0;o.hp=0;const c=this.grid.get(o.k);c.splice(c.indexOf(o),1);if(o.vk!==undefined){const v=this.vg.get(o.vk);v.splice(v.indexOf(o),1)}this.ev.push({k:'got',o})}
 suck(P){let n=0;this.lock=null;while(P>1e-9&&n++<30&&this.bag<this.bagMax()){let c=this.cur;const r=this.range;
   if(!c||!c.on||Math.hypot(c.x-this.x,c.z-this.z)>r+c.r+1){let b=null,m=1e9;this.near(this.x,this.z,r+46,o=>{const d=Math.hypot(o.x-this.x,o.z-this.z)-o.r;if(d<r){if(o.t>this.str){this.lock=o;return false}const s=d-o.t*6;if(s<m){m=s;b=o}}return false});c=this.cur=b;if(!c)return}
   const q=Math.min(P,c.hp,this.bagMax()-this.bag);c.hp-=q;P-=q;this.gain(q);if(c.hp<=c.m*1e-9){this.kill(c);this.cur=null}}}
 digAt(x,z,P,free){const r=free?6:this.range*.9,n=Math.ceil(r/this.S),i0=this.cell(x,z),C=[];if(i0<0)return 0;let tot=0;this.lock=null;
  for(let b=-n;b<=n;b++)for(let a=-n;a<=n;a++){const i=i0+a+b*this.N;if(i<0||i>=this.N**2||!this.in[i])continue;const[u,v]=this.pos(i);if(Math.hypot(u-x,v-z)>r+2.5)continue;if(this.L[i]>this.str){if(this.L[i]<8)this.lock={t:this.L[i]};continue}C.push(i)}
  C.sort((a,b)=>this.dep(a)-this.dep(b));let w=0;while(P>1e-9&&C.length&&w++<60){const top=this.dep(C[0]);const G=C.filter(i=>this.dep(i)<top+.35);let e=P/G.length;P=0;
   for(const i of G){const m=this.M[this.L[i]];let q=Math.min(e,m*this.F[i],free?1e99:this.bagMax()-this.bag);if(q<=0)continue;const lim=m*.12;const left=e-Math.min(q,lim);q=Math.min(q,lim);P+=left;this.F[i]-=q/m;tot+=q;if(free)this.done+=q;else this.gain(q);this.dirty.add(i);if(this.F[i]<1e-6){this.L[i]++;this.F[i]=1;if(this.L[i]>this.str)C.splice(C.indexOf(i),1)}}
   if(!free&&this.bag>=this.bagMax())break}return tot}
 auto(dt){let q=this.help*dt;this.acc+=q;if(this.acc<this.help*.5)return;q=this.acc;this.acc=0;let g=0;
  if(this.dig){for(let k=0;k<4&&q>0;k++){let o=this.aj;if(o===undefined||!this.in[o]||this.L[o]>this.str){o=undefined;for(let t=0;t<40;t++){const c=Math.floor(this.rnd()*this.N**2);if(this.in[c]&&this.L[c]<=this.str&&(o===undefined||this.L[c]>this.L[o]))o=c}this.aj=o}if(o===undefined)break;const[x,z]=this.pos(o),u=this.digAt(x,z,q,1);q-=u;g+=u;this.aj=undefined}}
  else for(let t=this.str,n=0;t>=0&&q>0&&n<40;){const p=this.pool[t];while(p.length&&!p[p.length-1].on)p.pop();if(!p.length){t--;continue}let o=p[p.length-1];if(o===this.cur){if(p.length<2){t--;continue}o=p[p.length-2];if(!o.on){p.splice(p.length-2,1);continue}}
   const u=Math.min(q,o.hp);o.hp-=u;q-=u;g+=u;this.done+=u;n++;this.job=o;if(o.hp<=o.m*1e-9)this.kill(o)}
  this.money+=g*this.price;this.sold+=g*this.price}
 left(){return Math.max(0,TOTAL-this.done)}
 // --- sauvegarde
 save(){const o={v:1,x:this.x,z:this.z,bag:this.bag,money:this.money,done:this.done,str:this.str,time:this.time,sold:this.sold,lv:this.lv,pk:this.pk,fin:this.fin,tr:this.tr.map(o=>o.on).join('')};let s='';
  if(this.dig)for(let i=0;i<this.L.length;i++)s+=String.fromCharCode(this.L[i]*16+Math.round(this.F[i]*15));
  else{o.part=this.T.filter(t=>t.on&&t.hp<t.m).map(t=>[t.i,t.hp]);for(let i=0;i<this.T.length;i+=8){let b=0;for(let j=0;j<8;j++)if(this.T[i+j]?.on)b|=1<<j;s+=String.fromCharCode(b)}}
  o.w=btoa(s);return JSON.stringify(o)}
 load(j){const o=JSON.parse(j),s=atob(o.w);for(const k of['x','z','bag','money','done','str','time','sold','fin'])this[k]=o[k];Object.assign(this.lv,o.lv);Object.assign(this.pk,o.pk);[...o.tr].forEach((c,i)=>{if(this.tr[i])this.tr[i].on=+c});
  if(this.dig)for(let i=0;i<this.L.length;i++){const c=s.charCodeAt(i);this.L[i]=c>>4;this.F[i]=(c&15)/15||.03}
  else{this.T.forEach((t,i)=>{if(!(s.charCodeAt(i>>3)>>(i&7)&1)){t.on=0;const c=this.grid.get(t.k);c.splice(c.indexOf(t),1);if(t.vk!==undefined){const v=this.vg.get(t.vk);v.splice(v.indexOf(t),1)}}});for(const[i,h]of o.part||[])this.T[i].hp=h}if(this.sg){const h=CITY.resolve(this,this.x,this.z,.9);this.x=h.x;this.z=h.z;if(!CITY.escape(this)){this.x=0;this.z=9}}this.calc()}
}
if(typeof module!=='undefined')module.exports={Core,SK,STR,PERK,TOTAL,COUNT};
