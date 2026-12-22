// Terre à vider : règles. Seuls les humains se vendent ; les objets avalés ouvrent le passage et libèrent leurs habitants.
if(typeof require!=='undefined'&&typeof CITY==='undefined'){globalThis.Z=require('./zdata.js').Z;globalThis.CITY=require('./zcity.js').CITY}
class ZCore{
 constructor(o={}){this.hard=o.hard||Z.HARD;this.seed=20261;this.x=Z.ZONES[0].x;this.z=Z.ZONES[0].z+9;this.bag=0;this.bagV=0;this.money=0;this.done=0;this.s=0;this.H=Z.H[0];this.dem=0;this.time=0;this.sold=0;this.lv={};for(const k in Z.S0)this.lv[k]=0;
  this.zn=[1,0,0,0,0,0,0,0];this.seenZ=[1,0,0,0,0,0,0,0];this.pad=0;this.sx=Z.ZONES[0].x;this.sz=Z.ZONES[0].z;this.fly=null;this.inH=true;this.own=[];this.worn={};this.ev=[];this.eat=[];this.cur=null;this.ob=null;this.fin=false;this.crew=[];this.crewIn=0;this.met={};this.pt=0;
  this.pg=new Map;CITY.layout(this);this.tr=Object.entries(Z.ITEMS).filter(e=>e[1].v!==undefined).sort((a,b)=>a[1].v-b[1].v).map(([id],i)=>{const q=Z.ZONES[[0,0,1,2,3,4,6,5,6,1,7,7][i]],a=i*2.4+1.1,r=i?q.r*(.45+.35*this.rnd()):52,h=CITY.resolve(this,q.x+Math.cos(a)*r,q.z+Math.sin(a)*r,2);return{i,id,x:h.x,z:h.z,on:1}});this.calc()}
 rnd(){this.seed=(this.seed*16807)%2147483647;return this.seed/2147483647}
 // --- index des humains
 key(x,z){return Math.floor(x/40)*4096+Math.floor(z/40)}
 add(o){const k=this.key(o.x,o.z);(this.grid.get(k)||this.grid.set(k,[]).get(k)).push(o);o.k=k}
 moved(o){const k=this.key(o.x,o.z);if(k!==o.k){const c=this.grid.get(o.k);c.splice(c.indexOf(o),1);this.add(o)}}
 near(x,z,d,f){const n=Math.ceil(d/40),a=Math.floor(x/40),b=Math.floor(z/40);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const c=this.grid.get((a+i)*4096+b+j);if(c)for(const o of c)if(o.on)f(o)}}
 // --- valeurs
 sets(){const n={};for(const s in this.worn){const i=Z.ITEMS[this.worn[s]];if(i)n[i.k]=(n[i.k]||0)+1}return n}
 gear(){const f={};for(const k in Z.S0)f[k]=1;const mul=o=>{for(const k in o)f[k]*=o[k]};for(const s in this.worn)if(this.worn[s])mul(Z.ITEMS[this.worn[s]].f);const n=this.sets();for(const k in n){const F=Z.SETS[k].f;if(n[k]>=4)mul(F[4]);else if(n[k]>=2)mul(F[2])}return f}
 val(k,l=this.lv[k],s=this.s){const q=Z.S0[k];if(k==='help'&&!l)return 0;const m=Z.LV.filter(v=>l>=v).length,u=k==='range'||k==='speed'?1.15:k==='shrink'?1.25:1.7;return q.b*q.k**l*q.s**s*u**m*this.f[k]*(k==='price'?1+.08*this.found():1)}
 calc(){this.f=this.gear();for(const k in Z.S0)if(k!=='bag')this[k]=this.val(k);this.n=this.lv.help?Math.min(8,1+Math.floor(this.lv.help/3)):0}
 bagMax(){return Math.floor(this.val('bag')*this.val('shrink'))}
 found(){let n=0;for(const o of this.tr||[])if(!o.on)n++;return n}
 cost(k){return Math.ceil(Z.S0[k].c*(1+(Z.S0[k].g-1)*this.hard)**this.lv[k])}
 can(k){return this.lv[k]<Z.S0[k].max&&this.money>=this.cost(k)}
 buy(k){if(!this.can(k))return false;this.money-=this.cost(k);this.lv[k]++;this.calc();this.ev.push({k:'up',u:k,m:Z.LV.indexOf(this.lv[k])});return true}
 // Anti-blocage : quand il ne reste presque plus personne à portée, croissance et avalage sont soldés puis gratuits.
 open(o){return o.t<=this.s&&(o.in===undefined||this.lvl(this.O[o.in])<=this.dem)}
 lvl(o){return o.prop?1:o.t>=6?7:o.t+1}
 reach(){if(this.rt!==undefined&&this.time-this.rt<2&&this.rs===this.s*10+this.dem)return this.rv;let a=0,b=0;for(const o of this.T)if(o.t<=this.s){a+=o.m;if(o.on&&this.open(o))b+=o.hp}this.rt=this.time;this.rs=this.s*10+this.dem;return this.rv=b/a<.004?0:b/a}
 gcost(){return Math.ceil(Z.GCOST[this.s]*Math.min(1,this.reach()/.25))}
 need(){return this.reach()?Z.NEED[this.s]:0}
 canG(){return this.s<7&&this.done>=this.need()&&this.money>=this.gcost()}
 grow(){if(!this.canG())return false;this.money-=this.gcost();this.s++;this.gT=0;this.gH=this.H;this.calc();this.ev.push({k:'grow'});return true}
 dcost(){return Math.ceil(Z.DCOST[this.dem]*Math.min(1,this.reach()/.25))}
 canD(){return this.dem<7&&this.s>=this.dem&&this.money>=this.dcost()}
 buyD(){if(!this.canD())return false;this.money-=this.dcost();this.dem++;this.ev.push({k:'dem'});return true}
 zcost(i){return Math.ceil(Z.ZCOST[i]*(this.seenZ[i]?.5:1))}
 buyZ(i){if(this.zn[i]||this.money<this.zcost(i))return false;this.money-=this.zcost(i);this.zn[i]=1;this.ev.push({k:'zone',i});return true}
 icost(id){const q=Z.ITEMS[id];if(q.z===undefined)return 0;const L=Object.keys(Z.ITEMS).filter(k=>Z.ITEMS[k].z===q.z);return Math.ceil(Z.IC[q.z]*(1+.6*L.indexOf(id)))}
 buyI(id){const q=Z.ITEMS[id];if(this.own.includes(id)||q.z===undefined||!this.zn[q.z]||this.money<this.icost(id))return false;this.money-=this.icost(id);this.own.push(id);this.wear(id);return true}
 wear(id){const q=Z.ITEMS[id];if(this.worn[q.s]===id)delete this.worn[q.s];else this.worn[q.s]=id;this.calc()}
 // --- un pas de temps
 step(dt,mx,mz,boost=0){this.time+=dt;if(this.gT<1){this.gT=Math.min(1,this.gT+dt/2.6);const u=this.gT,e=u*u*(3-2*u);this.H=this.gH+(Z.H[this.s]-this.gH)*e;if(u>=1)this.H=Z.H[this.s]}
  const l=Math.hypot(mx,mz);if(this.ride){if((this.ride.t+=dt/this.ride.d)>=1){const h=CITY.resolve(this,this.sx+2,this.sz+Math.max(3,this.H*.4),CITY.rad(this),0,this.H*.36);this.x=h.x;this.z=h.z;this.ride=null}}
  else if(l>.01){const v=this.speed*dt*Math.min(1,l)/l;this.fx=mx/l;this.fz=mz/l;CITY.move(this,mx*v,mz*v)}
  this.saucer(dt);this.eat.length=0;this.take=0;this.lock=null;if(!this.ride){if(this.bag<this.bagMax())this.suck(this.power*(dt+boost));else this.cur=null;if(this.dem)this.gulp(dt*(1+boost*2))}
  const f=this.bag>=this.bagMax()*.999;if(f&&!this.full)this.ev.push({k:'full'});this.full=f;this.calm=this.take>0?0:(this.calm||0)+dt;if(this.inH&&!this.fly&&this.bag>=1&&(f||this.calm>6))this.sell();
  if(this.help)this.team(dt);
  for(const o of this.tr)if(o.on&&Math.hypot(o.x-this.x,o.z-this.z)<2.6+this.range*.45){o.on=0;const g=Math.ceil(Math.max(40,this.sold*.03));this.money+=g;this.own.push(o.id);if(!this.worn[Z.ITEMS[o.id].s])this.worn[Z.ITEMS[o.id].s]=o.id;this.calc();this.ev.push({k:'vip',o,g})}
  if((this.zt=(this.zt||0)+dt)>.5){this.zt=0;Z.ZONES.forEach((q,i)=>{if(!this.seenZ[i]&&Math.hypot(q.x-this.x,q.z-this.z)<q.r*.6){this.seenZ[i]=1;this.ev.push({k:'see',i})}})}
  if(!this.fin&&this.done>=Z.TOTAL*.995){this.fin=true;this.ev.push({k:'end'})}}
 // --- soucoupe : suit vers la zone débloquée la plus proche ; une vente par arrivée dans le halo
 halo(){return Math.max(6,this.H*1.5+4)}
 saucer(dt){const d=Math.hypot(this.x-this.sx,this.z-this.sz);if(this.fly){const f=this.fly;f.t+=dt/f.d;const u=Math.min(1,f.t),e=u*u*(3-2*u);this.sx=f.x+(Z.ZONES[this.pad].x-f.x)*e;this.sz=f.z+(Z.ZONES[this.pad].z-f.z)*e;if(u>=1){this.fly=null;this.inH=false;this.ev.push({k:'land'})}return}
  if(!this.inH&&d<this.halo()){this.inH=true;this.ev.push({k:'in'});if(this.bag>=1)this.sell()}else if(this.inH&&d>this.halo()*1.4+2)this.inH=false;
  if((this.pt+=dt)>1){this.pt=0;if(!this.inH){let b=this.pad,m=d*.72;this.zn.forEach((v,i)=>{if(v){const e=Math.hypot(Z.ZONES[i].x-this.x,Z.ZONES[i].z-this.z);if(e<m){m=e;b=i}}});if(b!==this.pad)this.go(b)}}}
 go(i){if(!this.zn[i]||i===this.pad||this.fly)return false;this.fly={x:this.sx,z:this.sz,t:0,d:3.2};this.pad=i;this.ev.push({k:'fly',i});return true}
 board(i){if(!this.inH||!this.go(i))return false;this.ride={t:0,d:3.5};return true}
 sell(){const g=this.bagV*this.price,n=Math.floor(this.bag);if(n<1)return;this.money+=g;this.sold+=g;this.bag=0;this.bagV=0;this.full=false;this.ev.push({k:'sell',g,n})}
 // --- aspiration : tous les groupes à portée, du plus proche au plus loin
 suck(P){const r=this.range,L=[];this.near(this.x,this.z,r+50,o=>{if(o.in!==undefined)return;const d=Math.hypot(o.x-this.x,o.z-this.z)-o.r;if(d<r){if(o.t>this.s){if(!this.lock||o.t<this.lock.t)this.lock=o}else{o.sd=d-(o===this.cur?2:0);L.push(o)}}});
  if(L.length>1)L.sort((a,b)=>a.sd-b.sd);this.cur=L[0]||null;let n=0;const M=this.bagMax();for(const o of L){if(P<=0||n++>=60||this.bag>=M)break;const T=Z.TYPE[o.ty],q=Math.min(P/T.e,o.hp,M-this.bag);if(q<=0)break;P-=q*T.e;o.hp-=q;o.el=this.time;this.bag+=q;this.bagV+=q*T.p;this.done+=q;this.take+=q;this.eat.push(o);if(o.hp<=o.m*1e-9)this.kill(o)}}
 kill(o){o.on=0;o.hp=0;const c=this.grid.get(o.k);c.splice(c.indexOf(o),1);this.met[o.ty]=(this.met[o.ty]||0)+1;this.ev.push({k:'got',o})}
 // --- avaler un objet : il ne remplit pas la soute et ne se vend pas
 gulp(dt){const r=this.range*.75+1;
  if(this.ob&&(!this.ob.on||Math.hypot(this.ob.x-this.x,this.ob.z-this.z)-this.ob.r>r*1.5))this.ob=null;
  if(!this.ob&&this.dem>1){let b=null,m=1e9;const f=o=>{if(!o.on||o.prop||this.lvl(o)>this.dem)return;const dx=o.x-this.x,dz=o.z-this.z,d=Math.hypot(dx,dz)-(o.cr||Math.min(o.w,o.d)||1);if(d>r)return;const s=d-(o===this.hit&&this.time-this.hitT<.5?1e3:0)-(o.occ!==undefined?r*.6:0)-(this.fx!==undefined?(dx*this.fx+dz*this.fz)/(Math.hypot(dx,dz)||1)*r*.3:0);if(s<m){m=s;b=o}};
   CITY.cars(this,this.x,this.z,r+3,f);if(this.dem>2){const n=Math.ceil((r+8)/20),a=Math.floor(this.x/20),c=Math.floor(this.z/20);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const g=this.sg.get((a+i)*4096+c+j);if(g)for(const o of g)f(o)}}this.ob=b}
  if(this.ob){const o=this.ob,T=[0,.7,1.6,2.2,2.8,3,3.4,4.5][o.t]/(1+.55*Math.max(0,this.s-o.t+1));o.pr=(o.pr||0)+dt/T;if(o.pr>=1)this.remove(o)}
  this.pp=(this.pp||0)+dt*(2.5*1.7**this.s);let k=0;while(this.pp>=1&&k++<12){this.pp--;let b=null,m=r;const n=Math.ceil(r/40),a=Math.floor(this.x/40),c=Math.floor(this.z/40);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const g=this.pg.get((a+i)*4096+c+j);if(g)for(const o of g)if(o.on&&o.k!=='pond'&&!((o.H>8||o.hw>1.8)&&this.s<3)){const d=Math.hypot(o.x-this.x,o.z-this.z)-(o.r||o.hw);if(d<m){m=d;b=o}}}if(!b){this.pp=0;break}this.dropP(b);this.ev.push({k:'prop',o:b})}}
 dropP(o){o.on=0;const g=this.pg.get(this.key(o.x,o.z)),i=g.indexOf(o);if(i>=0)g.splice(i,1)}
 off(o){o.on=0;if(o.vk!==undefined){const v=this.vg.get(o.vk);v.splice(v.indexOf(o),1)}}
 remove(o){this.off(o);this.ob=null;this.objs=(this.objs||0)+1;let h=null;if(o.occ!==undefined){h=this.T[o.occ];if(h.on)this.free(h,o)}this.ev.push({k:'obj',o,h})}
 free(h,o){h.in=undefined;h.ax=undefined;CITY.shape(h);h.x=o.x+(h.h-.5)*4;h.z=o.z+(h.h*7%1-.5)*4;h.panic=6;this.moved(h)}
 // --- équipe : chaque stagiaire va chercher sa récolte et la rapporte à la soucoupe
 team(dt){while(this.crew.length<this.n)this.crew.push({p:this.crew.length/8,q:0,v:0,x:this.sx,z:this.sz});const D=9;for(let i=0;i<this.n;i++){const w=this.crew[i],a=w.p;w.p+=dt/D;if(a<.5&&w.p>=.5&&w.o){let L=this.help/this.n*D,n=0;w.q=w.v=0;let o=w.o;while(L>0&&n++<14){if(o&&o.on&&o.in===undefined){const q=Math.min(L,o.hp);L-=q;o.hp-=q;o.el=this.time;w.q+=q;w.v+=q*Z.TYPE[o.ty].p;this.done+=q;if(o.hp<=o.m*1e-9)this.kill(o)}o=this.aim(w,i+n*3)}}
   if(w.p>=1){w.p-=1;if(w.q>0){const g=w.v*this.price;this.money+=g;this.sold+=g;this.crewIn+=g;this.ev.push({k:'crew',i,g,n:w.q})}w.q=w.v=0;w.o=this.aim(w,i);if(w.o){w.tx=w.o.x;w.tz=w.o.z}}else if(!w.o&&w.p<.4){w.o=this.aim(w,i);if(w.o){w.tx=w.o.x;w.tz=w.o.z}}}}
 aim(w,i){let b=null,m=1e9,k=0;for(const o of this.T){if(!o.on||o.in!==undefined||o.t>this.s)continue;const d=Math.hypot(o.x-this.sx,o.z-this.sz)-o.t*(60+this.s*30)+((o.i*31+i*97)%61)*(1+this.s)*2;if(d<m){m=d;b=o}}return b}
 away(s){let L=this.help*s*.5,n=0,g=0;for(let q=0;q<400&&L>0;q++){const o=this.aim(null,q);if(!o)break;const k=Math.min(L,o.hp);L-=k;o.hp-=k;n+=k;g+=k*Z.TYPE[o.ty].p*this.price;this.done+=k;if(o.hp<=o.m*1e-9)this.kill(o)}this.money+=g;this.sold+=g;this.ev.length=0;return[n,g]}
 // --- humains proches : chacun son caractère
 folk(dt){const R=Math.max(26,this.range*1.5+8),far=Math.min(230,Math.max(110,this.H*5)),mv=[];this.near(this.x,this.z,far,o=>{if(o.in===undefined)mv.push(o)});let bud=this.H>30?0:1;
  for(const o of mv){const dx=o.x-this.x,dz=o.z-this.z,d=Math.hypot(dx,dz)||1,T=Z.TYPE[o.ty];if(o.panic>0)o.panic-=dt;const scared=d-o.r<R||o.panic>0;
   if(o.t){ // groupe : court le long de sa rue, ou s'éloigne en masse
    o.fear=scared?Math.min(1,(o.fear||0)+dt*2):Math.max(0,(o.fear||0)-dt*.4);const v=(o.fear>.1?2.6:.55)*Math.max(.45,T.v)*(1+Math.min(1,this.s*.12));let a;
    if(o.ax!==undefined){const k=CITY.cellAt(this,o.x,o.z),u=o.ax?o.x-k.x:o.z-k.z,q=o.ax?dx:dz,lim=Math.max(2,50-o.hl);o.dir??=o.h<.5?-1:1;if(o.fear>.1)o.dir=q>0?1:-1;if(u*o.dir>lim){if(o.fear<=.1)o.dir=-o.dir;o.vv=.3;continue}a=o.ax?(o.dir>0?Math.PI/2:-Math.PI/2):(o.dir>0?0:Math.PI)}
    else{o.hx??=o.x;o.hz??=o.z;const b=Math.atan2(o.hx-o.x,o.hz-o.z),e=Math.hypot(o.hx-o.x,o.hz-o.z);a=o.fear>.1?Math.atan2(dx,dz)+Math.sin(this.time*.9+o.h*20)*.5:e>12?b:o.h*6.28+this.time*.15;if(o.fear>.1&&e>70&&(this.time*.1+o.h)%1<.5)a=b}
    let X=o.x+Math.sin(a)*v*dt,Y=o.z+Math.cos(a)*v*dt;if(o.ax===undefined&&bud){const h=CITY.resolve(this,X,Y,Math.min(2.5,o.r*.5),o.t>2);X=h.x;Y=h.z;const k=CITY.cellAt(this,X,Y);if(!k&&Math.hypot(X,Y)>CITY.lim(X,Y)-20){X=o.x;Y=o.z}}
    o.vv=v;o.x=X;o.z=Y;o.a+=Math.atan2(Math.sin(a-o.a),Math.cos(a-o.a))*Math.min(1,dt*4);this.moved(o);continue}
   if(d>125)continue;let a=o.a,v=0;const near=d<Math.max(13,this.range*1.3+4);
   if(o.ty==='dormeur'){o.vv=0;o.fear=0;continue}
   if(near&&o.ty==='touriste'&&d>this.range*.45+1){o.fear=0;a=Math.atan2(-dx,-dz);v=2.4}
   else if(near&&o.ty==='mamie'){o.fear=0;a=Math.atan2(-dx,-dz);v=0;o.a+=Math.atan2(Math.sin(a-o.a),Math.cos(a-o.a))*Math.min(1,dt*3);o.vv=0;continue}
   else if(near&&o.ty!=='touriste'){o.fear=1;a=Math.atan2(dx,dz)+Math.sin(this.time*2.3+o.h*20)*.55;v=3.5*T.v;if(o.ty==='sportif'&&(this.time*.16+o.h)%1<.3){v=0;o.fear=.2}}
   else{o.fear=Math.max(0,(o.fear||0)-dt*.5);const w=o.wp[o.wi],ex=w[0]-o.x,ez=w[1]-o.z;if(Math.hypot(ex,ez)<.8)o.wi=1-o.wi;a=Math.atan2(ex,ez);v=(o.fear>.1?2.4:1+o.h*.5)*T.v}
   if(o.turn>0){o.turn-=dt;a=o.ta}const X=o.x+Math.sin(a)*v*dt,Y=o.z+Math.cos(a)*v*dt,h=bud?CITY.resolve(this,X,Y,.36):{x:X,z:Y,o:null};if(h.o&&Math.hypot(h.x-o.x,h.z-o.z)<v*dt*.5){o.turn=.5+o.h;const s=(-h.nz*Math.sin(a)+h.nx*Math.cos(a))<0?-1:1;o.ta=Math.atan2(-h.nz*s+h.nx*.3,h.nx*s+h.nz*.3)}
   o.vv=v;if(!(Math.hypot(h.x,h.z)>CITY.lim(h.x,h.z)-12)){o.x=h.x;o.z=h.z}else o.wi=1-o.wi;o.a+=Math.atan2(Math.sin(a-o.a),Math.cos(a-o.a))*Math.min(1,dt*9);this.moved(o)}}
 left(){return Math.max(0,Z.TOTAL-this.done)}
 // --- sauvegarde
 save(){const bits=L=>{let s='';for(let i=0;i<L.length;i+=8){let b=0;for(let j=0;j<8;j++)if(L[i+j]?.on)b|=1<<j;s+=String.fromCharCode(b)}return btoa(s)},o={v:2};for(const k of['x','z','bag','bagV','money','done','s','dem','time','sold','fin','pad','lv','zn','seenZ','own','worn','met','objs','crewIn'])o[k]=this[k];o.tr=this.tr.map(q=>q.on).join('');o.T=bits(this.T);o.O=bits(this.O);o.P=bits(this.props);o.part=this.T.filter(t=>t.on&&t.hp<t.m).map(t=>[t.i,+t.hp.toPrecision(5)]);return JSON.stringify(o)}
 load(j){const o=typeof j==='string'?JSON.parse(j):j;if(o.v!==2)return this.old(o);const each=(b,L,f)=>{const s=atob(b);L.forEach((t,i)=>{if(!(s.charCodeAt(i>>3)>>(i&7)&1))f(t)})};for(const k of['x','z','bag','bagV','money','done','s','dem','time','sold','fin','pad','zn','seenZ','own','worn','met','objs','crewIn'])if(o[k]!==undefined)this[k]=o[k];Object.assign(this.lv,o.lv);this.H=Z.H[this.s];[...o.tr].forEach((c,i)=>{if(this.tr[i])this.tr[i].on=+c});
  each(o.O,this.O,t=>this.off(t));each(o.P,this.props,t=>this.dropP(t));each(o.T,this.T,t=>this.gone(t));for(const[i,h]of o.part||[])this.T[i].hp=h;for(const t of this.T)if(t.on&&t.in!==undefined&&!this.O[t.in].on)this.free(t,this.O[t.in]);this.place()}
 gone(t){t.on=0;t.hp=0;const c=this.grid.get(t.k);c.splice(c.indexOf(t),1)}
 place(){const q=Z.ZONES[this.pad];this.sx=q.x;this.sz=q.z;this.calc();const h=CITY.resolve(this,this.x,this.z,CITY.rad(this),0,this.H*.36);this.x=h.x;this.z=h.z;if(!CITY.escape(this)){this.x=q.x;this.z=q.z+this.halo()*.7}this.inH=Math.hypot(this.x-this.sx,this.z-this.sz)<this.halo()*1.4}
 // Partie de la première version : mêmes humains, donc même progression ; les forces sont converties à puissance égale.
 old(o){const s=atob(o.w),K={power:[1,1.3],bag:[14,1.34],price:[1,1.18],help:[.12,1.42]};this.T.forEach((t,i)=>{if(!(s.charCodeAt(i>>3)>>(i&7)&1)){if(t.in!==undefined){const b=this.O[t.in];if(b.on)this.off(b);t.in=undefined}this.gone(t)}});for(const[i,h]of o.part||[])this.T[i].hp=h;
  this.done=o.done;this.time=o.time;this.sold=o.sold||0;this.fin=!!o.fin;this.s=Math.min(7,o.str);this.dem=this.s;this.H=Z.H[this.s];[...o.tr].forEach((c,i)=>{if(!+c&&this.tr[i]){this.tr[i].on=0;this.own.push(this.tr[i].id)}});for(let i=0;i<=this.s;i++)this.zn[i]=this.seenZ[i]=1;this.pad=this.s;this.calc();
  const pr=1.18**o.lv.price*2**(o.pk?.price||0)*(1+.1*this.found());this.money=o.money+(o.bag||0)*pr;for(const k of['range','speed','radar'])this.lv[k]=Math.min(Z.S0[k].max,o.lv[k]||0);
  for(const k in K)if(o.lv[k]){const w=K[k][0]*K[k][1]**o.lv[k]*2**(o.pk?.[k]||0);let l=0;while(l<Z.S0[k].max&&this.val(k,l)<w)l++;this.lv[k]=l}
  const q=Z.ZONES[this.pad];this.x=q.x;this.z=q.z+this.halo()*.7;for(const id of this.own)this.worn[Z.ITEMS[id].s]??=id;this.place();this.conv={str:o.str,items:this.own.length,zones:this.s+1,pct:o.done/Z.TOTAL*100,money:o.money}}
}
if(typeof module!=='undefined')module.exports={ZCore};
