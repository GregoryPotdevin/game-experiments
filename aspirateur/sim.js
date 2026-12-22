// Règles du prototype, sans affichage. Maison : un robot piloté. Jardin : une équipe à diriger. Unités : mètres et secondes.
const PLAN={x0:-6.5,z0:-5,w:13,d:10,c:.05,nx:260,nz:200};
const ROOMS=[
 {id:'cuisine',name:'Cuisine',x0:-6.5,x1:-2,z0:.5,z1:5},
 {id:'salon',name:'Salon',x0:-2,x1:6.5,z0:.5,z1:5},
 {id:'couloir',name:'Couloir',x0:-6.5,x1:6.5,z0:-.9,z1:.5},
 {id:'enfant',name:'Chambre de Léo',x0:-6.5,x1:-1.9,z0:-5,z1:-.9},
 {id:'bain',name:'Salle de bains',x0:-1.9,x1:1.1,z0:-5,z1:-.9},
 {id:'chambre',name:'Grande chambre',x0:1.1,x1:6.5,z0:-5,z1:-.9}];
// murs : [x0,z0,x1,z1]
const WT=.07,WALLS=[[-6.5,-5,6.5,-5],[-6.5,5,6.5,5],[-6.5,-5,-6.5,5],[6.5,-5,6.5,-.7],[6.5,.3,6.5,5],[-2,.5,-2,2.1],[-2,3.1,-2,5],[-6.5,.5,2,.5],[3,.5,6.5,.5],[-6.5,-.9,-4.8,-.9],[-3.8,-.9,-.9,-.9],[.1,-.9,3.1,-.9],[4.1,-.9,6.5,-.9],[-1.9,-5,-1.9,-.9],[1.1,-5,1.1,-.9]];
const DOORS=[{id:'cs',x:-2,z:2.6,v:1},{id:'sc',x:2.5,z:.5,v:0},{id:'front',x:6.5,z:-.2,v:1}];
const PILES=[[-4.3,-.9],[-.4,-.9],[3.6,-.9]];
// meubles : modèle, centre, taille, hauteur, nom, idées, rotation du modèle
const FURN=[
 ['cuisine_bloc',-4.05,.88,3.3,.62,.92,'Plan de travail',26,0],['frigo',-6.05,.93,.74,.72,1.9,'Frigo',30,0],['table_ronde',-4.2,3.25,1.15,1.15,.76,'Table',18,0],['chaise',-5.15,3.3,.44,.44,.9,'Chaise',8,1.57],['chaise',-3.25,3.2,.44,.44,.9,'Chaise',8,-1.57],['chaise',-4.2,4.2,.44,.44,.9,'Chaise',8,3.14],['poubelle',-2.4,.9,.38,.38,.62,'Poubelle',10,0],
 ['canape',-.35,1.12,2.3,.95,.86,'Canapé',34,0],['table_basse',-.35,2.75,1.2,.66,.4,'Table basse',12,0],['fauteuil',4.5,4.15,.92,.92,.9,'Fauteuil',18,3.5],['biblio',4.75,.78,1.7,.38,1.95,'Bibliothèque',26,0],['tele',6.14,2.7,.5,1.7,1.25,'Télé',24,-1.57],['plante',6.05,4.55,.5,.5,1.3,'Plante',9,0],['lampadaire',1.25,.85,.4,.4,1.65,'Lampadaire',9,0],['panier_chat',1.6,4.5,.62,.62,.2,'Panier du chat',9,0],
 ['console',-1.6,.26,1,.3,.82,'Console',12,0],['patere',-6.2,-.2,.4,.7,1.7,'Portemanteau',12,0],
 ['lit_enfant',-5.9,-3.7,1.02,2,.75,'Lit de Léo',24,0],['tipi',-2.75,-4.2,1.15,1.15,1.6,'Tipi',15,0],['coffre',-4.2,-4.65,.95,.5,.5,'Coffre à jouets',14,0],['bureau',-2.3,-2.1,.6,1.1,.75,'Bureau',14,-1.57],
 ['baignoire',-.4,-4.52,1.75,.8,.58,'Baignoire',28,0],['lavabo',-1.55,-2.6,.5,.72,.88,'Lavabo',15,1.57],['wc',.75,-3.05,.6,.42,.8,'Toilettes',16,-1.57],['linge',.78,-1.35,.42,.42,.6,'Panier à linge',10,0],
 ['grand_lit',3.9,-3.75,1.75,2.2,.95,'Grand lit',34,0],['chevet',2.7,-4.65,.44,.42,.95,'Chevet',9,0],['chevet',5.1,-4.65,.44,.42,.95,'Chevet',9,0],['armoire',1.45,-2.6,.56,1.5,2,'Armoire',30,1.57],['commode',6.15,-1.75,.5,1.05,.85,'Commode',18,-1.57]];
const SMALL=['chaussette','chaussette2','slip','cube','canard','petite_voiture','livre','tasse','pantoufle','rouleau','ballon','banane'];
const UP={
 brosse:{n:'Brosse',d:'Nettoie une bande plus large',v:[.44,.64,.88,1.2],c:[22,85,200],f:v=>Math.round(v*100)+' cm de large'},
 moteur:{n:'Moteur',d:'Roule plus vite',v:[1.1,1.5,2,2.6],c:[32,100,220],f:v=>v.toFixed(1).replace('.',',')+' m/s'},
 turbo:{n:'Souffle',d:'Attire la saleté de plus loin',v:[.36,.62,.95,1.35],c:[44,120,240],f:v=>Math.round(v*100)+' cm à la ronde'},
 malin:{n:'Mode malin',d:'Quand tu ne touches à rien, le robot part seul vers la saleté la plus proche',v:[0,1],c:[55],f:v=>v?'Actif':'Inactif'}};
const DEFS=[
 {n:'Miettes et poussière',d:'La saleté normale.'},
 {n:'+ Chaussettes et bricoles',d:'Tout ce qui traîne par terre est de la saleté.',c:90,need:'Nettoie d’abord la cuisine et le salon'},
 {n:'+ Meubles',d:'Un canapé, c’est une réserve de miettes avec des coussins.',c:60,need:'Nettoie d’abord les six pièces'},
 {n:'+ Personnes qui font des miettes',d:'Il n’y en a qu’une.',c:30,need:'Aspire d’abord tous les meubles'}];
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
class House{
 constructor(){this.sd=77;const N=PLAN.nx*PLAN.nz;this.m=new Float32Array(N);this.room=new Int8Array(N).fill(-1);this.cov=new Int16Array(N).fill(-1);this.x=-3;this.z=4.3;this.a=Math.PI;this.vx=this.vz=0;this.ideas=0;this.got=0;this.t=0;this.lv={brosse:0,moteur:0,turbo:0,malin:0};this.def=0;this.ev=[];this.idle=0;this.chg=1;
  this.furn=FURN.map(([k,x,z,w,d,h,n,v,r],i)=>({i,k,x,z,w,d,h,n,v,r,on:1,p:0}));
  this.solids=WALLS.map(([a,b,c,d])=>({x:(a+c)/2,z:(b+d)/2,w:c-a+WT*2,d:d-b+WT*2,on:1}));this.doors=DOORS.map(o=>({...o,open:0,s:{x:o.x,z:o.z,w:o.v?.14:1,d:o.v?1:.14,on:1}}));this.piles=PILES.map(([x,z])=>({x,z,on:1,p:0,s:{x,z,w:1,d:.5,on:1}}));
  for(const f of this.furn){f.s={x:f.x,z:f.z,w:f.w,d:f.d,on:1};this.solids.push(f.s)}this.doors.forEach(d=>this.solids.push(d.s));this.piles.forEach(d=>this.solids.push(d.s));
  for(let i=0;i<N;i++){const[x,z]=this.at(i);ROOMS.forEach((r,k)=>{if(x>r.x0&&x<r.x1&&z>r.z0&&z<r.z1)this.room[i]=k});this.furn.forEach((f,k)=>{if(Math.abs(x-f.x)<f.w/2&&Math.abs(z-f.z)<f.d/2)this.cov[i]=k});if(this.room[i]>=0)this.m[i]=.62+.38*Math.abs(Math.sin(x*2.1+Math.sin(z*3.3)*1.7)*Math.cos(z*1.7+Math.sin(x*2.7)))}
  this.rooms=ROOMS.map(r=>({...r,done:0,pc:0}));this.base=ROOMS.map(()=>0);this.grid();const rc=this.rc=new Uint8Array(N);for(let k=0;k<13000;k++)if(!this.g[k]){const[x,z]=this.gp(k),r0=this.room[this.cell(x,z)];for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++)if(i*i+j*j<=16){const c=this.cell(x+i*.05,z+j*.05);if(c>=0&&this.room[c]===r0&&this.cov[c]<0)rc[c]=1}}for(let i=0;i<N;i++)if(rc[i]&&this.room[i]>=0)this.base[this.room[i]]+=this.m[i];
  this.small=[];const put=(r,n,ks)=>{const R=ROOMS[r];for(let q=0;q<n;q++)for(let t=0;t<40;t++){const x=R.x0+.3+this.rnd()*(R.x1-R.x0-.6),z=R.z0+.3+this.rnd()*(R.z1-R.z0-.6);if(this.hit(x,z,.16)||this.small.some(s=>Math.hypot(s.x-x,s.z-z)<.3))continue;this.small.push({i:this.small.length,k:ks[Math.floor(this.rnd()*ks.length)],x,z,a:this.rnd()*6.3,on:1,p:0,r:.13});break}};
  put(0,7,['banane','tasse','livre','chaussette']);put(1,15,['chaussette','chaussette2','livre','tasse','pantoufle','slip']);put(2,8,['pantoufle','chaussette','chaussette2']);put(3,20,['cube','canard','petite_voiture','ballon','chaussette2','livre']);put(4,9,['rouleau','canard','slip','chaussette']);put(5,13,['chaussette','chaussette2','slip','livre','pantoufle']);
  this.cat={x:0,z:4.2,a:0,ride:0,cool:14,path:null,wait:3,drop:0,st:'sit'};this.own={x:3.4,z:3,a:0,on:1,p:0,path:null,wait:4,drop:0};this.grid();this.scan()}
 rnd(){this.sd=(this.sd*16807)%2147483647;return this.sd/2147483647}
 at(i){return[PLAN.x0+(i%PLAN.nx+.5)*PLAN.c,PLAN.z0+(Math.floor(i/PLAN.nx)+.5)*PLAN.c]}
 cell(x,z){const a=Math.floor((x-PLAN.x0)/PLAN.c),b=Math.floor((z-PLAN.z0)/PLAN.c);return a<0||b<0||a>=PLAN.nx||b>=PLAN.nz?-1:b*PLAN.nx+a}
 val(k){return UP[k].v[this.lv[k]]}get rad(){return .19+.012*this.lv.brosse}
 hit(x,z,r){for(const s of this.solids)if(s.on&&Math.abs(x-s.x)<s.w/2+r&&Math.abs(z-s.z)<s.d/2+r)return s;return null}
 push(o,r){for(let k=0;k<3;k++)for(const s of this.solids){if(!s.on)continue;const hx=s.w/2,hz=s.d/2,dx=o.x-s.x,dz=o.z-s.z;if(Math.abs(dx)>hx+r||Math.abs(dz)>hz+r)continue;const cx=clamp(dx,-hx,hx),cz=clamp(dz,-hz,hz);let ex=dx-cx,ez=dz-cz,d=Math.hypot(ex,ez);if(d>=r)continue;if(d>1e-6){o.x+=ex/d*(r-d);o.z+=ez/d*(r-d)}else if(hx-Math.abs(dx)<hz-Math.abs(dz))o.x=s.x+Math.sign(dx||1)*(hx+r);else o.z=s.z+Math.sign(dz||1)*(hz+r)}
  o.x=clamp(o.x,-6.5+WT+r,6.5-WT-r);o.z=clamp(o.z,-5+WT+r,5-WT-r)}
 // --- déplacement automatique : grille de 10 cm
 grid(){const nx=130,nz=100,g=this.g=new Uint8Array(nx*nz),r=this.rad+.02;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)if(this.hit(-6.45+i*.1,-4.95+j*.1,r))g[j*nx+i]=1;this.gr=this.rad}
 gi(x,z){return clamp(Math.round((z+4.95)/.1),0,99)*130+clamp(Math.round((x+6.45)/.1),0,129)}
 gp(i){return[-6.45+(i%130)*.1,-4.95+Math.floor(i/130)*.1]}
 bfs(x,z,ok){const n=13000,pv=this.pv||(this.pv=new Int32Array(n)),q=this.q||(this.q=new Int32Array(n));pv.fill(-1);let s=this.gi(x,z);if(this.g[s]){let b=-1,m=1e9;for(let i=0;i<n;i++)if(!this.g[i]){const[u,v]=this.gp(i),d=Math.hypot(u-x,v-z);if(d<m){m=d;b=i}}s=b}let h=0,t=0;q[t++]=s;pv[s]=s;while(h<t){const c=q[h++];if(ok(c)){const P=[];let k=c;while(k!==s){P.push(this.gp(k));k=pv[k]}P.reverse();const o=this.gp(s);if(!P.length&&Math.hypot(o[0]-x,o[1]-z)>.03)P.push(o);return P}const X=c%130;for(const[d,o]of[[1,X<129],[-1,X>0],[130,c<n-130],[-130,c>=130]]){const e=c+d;if(o&&!this.g[e]&&pv[e]<0){pv[e]=c;q[t++]=e}}}return null}
 dirtAt(x,z){const i=this.cell(x,z);return i<0||this.room[i]<0||this.cov[i]>=0?0:this.m[i]}
 seek(){const w=this.val('brosse')*.3;if(this.def>=3&&this.own.on){const t=this.gi(this.own.x,this.own.z);const p=this.bfs(this.x,this.z,c=>c===t||Math.hypot(this.gp(c)[0]-this.own.x,this.gp(c)[1]-this.own.z)<.45);if(p)return p}
  const near=[];if(this.def>=1)for(const s of this.small)if(s.on)near.push([s.x,s.z,.3]);if(this.def>=1)for(const s of this.piles)if(s.on)near.push([s.x,s.z,.5]);const F=this.def>=2?this.furn.filter(f=>f.on):[];
  return this.bfs(this.x,this.z,c=>{if(this.skip?.get(c)>this.t)return false;const[x,z]=this.gp(c),rm=this.room[this.cell(x,z)],D=(a,b)=>this.room[this.cell(a,b)]===rm?this.dirtAt(a,b):0;if(this.dirtAt(x,z)>.3||D(x+w,z)>.45||D(x-w,z)>.45||D(x,z+w)>.45||D(x,z-w)>.45)return true;for(const n of near)if(Math.hypot(n[0]-x,n[1]-z)<n[2])return true;for(const f of F)if(Math.abs(x-f.x)<f.w/2+this.rad+.2&&Math.abs(z-f.z)<f.d/2+this.rad+.2)return true;return false})}
 follow(o,v,dt,r){const p=o.path;if(!p||!p.length)return false;let[x,z]=p[0];const d=Math.hypot(x-o.x,z-o.z);if(d<.12){p.shift();return true}o.x+=(x-o.x)/d*Math.min(d,v*dt);o.z+=(z-o.z)/d*Math.min(d,v*dt);const f=Math.atan2(x-o.x,z-o.z);if(d>.02)o.a+=Math.atan2(Math.sin(f-o.a),Math.cos(f-o.a))*Math.min(1,dt*9);return true}
 soil(x,z,r,a){const n=Math.ceil(r/PLAN.c),i0=this.cell(x,z);if(i0<0)return;for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const d=Math.hypot(i,j)*PLAN.c;if(d>r)continue;const c=this.cell(x+i*PLAN.c,z+j*PLAN.c);if(c<0||this.room[c]<0)continue;this.m[c]=Math.min(1,this.m[c]+a*(1-d/r*.7))}this.chg=1}
 // --- un pas : input {x,z} direction, ou {tx,tz} point visé
 step(dt,inp,auto){this.t+=dt;let dx=0,dz=0;if(inp){if(inp.tx!==undefined){dx=inp.tx-this.x;dz=inp.tz-this.z;const d=Math.hypot(dx,dz);if(d<.08)dx=dz=0;else{const k=Math.min(1,d/.35)/d;dx*=k;dz*=k}}else{dx=inp.x;dz=inp.z}}
  const act=Math.hypot(dx,dz)>.05;this.idle=act||inp?0:this.idle+dt;let v=this.val('moteur');this.autoOn=auto||(this.lv.malin&&this.idle>1);
  if(!act&&this.autoOn){v*=auto?.86:.75;this.rp=(this.rp||0)-dt;if(!this.ap||!this.ap.length||this.rp<0){this.ap=this.seek();this.rp=.5;const e=this.ap&&(this.ap.length?this.gi(...this.ap[this.ap.length-1]):this.gi(this.x,this.z));if(this.ap&&e===this.lastE&&this.take<.02){if(++this.same>(this.ap.length>6?12:2)){(this.skip||(this.skip=new Map)).set(e,this.t+15);this.same=0}}else this.same=0;this.lastE=e}if(this.ap&&this.ap.length){while(this.ap.length>1&&Math.hypot(this.ap[0][0]-this.x,this.ap[0][1]-this.z)<.16)this.ap.shift();const p=this.ap[0];dx=p[0]-this.x;dz=p[1]-this.z;const d=Math.hypot(dx,dz)||1;if(d<.03)this.ap.shift();else if(d<.08){dx*=.4;dz*=.4}dx/=d;dz/=d}}else this.ap=null;
  const l=Math.hypot(dx,dz);if(l>1){dx/=l;dz/=l}const k=Math.min(1,dt*11);this.vx+=(dx*v-this.vx)*k;this.vz+=(dz*v-this.vz)*k;const px=this.x,pz=this.z,n=Math.ceil(Math.hypot(this.vx,this.vz)*dt/.1)||1;for(let i=0;i<n;i++){this.x+=this.vx*dt/n;this.z+=this.vz*dt/n;this.push(this,this.rad)}
  this.sp=Math.hypot(this.x-px,this.z-pz)/dt;if(this.sp>.15){const f=Math.atan2(this.vx,this.vz);this.a+=Math.atan2(Math.sin(f-this.a),Math.cos(f-this.a))*Math.min(1,dt*12)}
  this.think=this.def<3&&this.defOk()&&this.ideas<DEFS[this.def+1].c;if(this.think)this.gain(1.5*dt);this.clean(dt);this.things(dt);this.beings(dt);if((this.sc=(this.sc||0)+dt)>.3){this.sc=0;this.scan()}}
 clean(dt){const w=this.val('brosse')/2,R=Math.max(w,this.val('turbo')),n=Math.ceil(R/PLAN.c),rm=this.cell(this.x,this.z);if(rm<0)return;const my=this.room[rm];let g=0;for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const d=Math.hypot(i,j)*PLAN.c;if(d>R)continue;const c=this.cell(this.x+i*PLAN.c,this.z+j*PLAN.c);if(c<0||this.m[c]<=0||this.cov[c]>=0||this.room[c]<0||(my>=0&&this.room[c]!==my&&d>.3))continue;const q=Math.min(this.m[c],d<w?dt*14:dt*.55*(1-(d-w)/(R-w+.01)*.6));this.m[c]-=q;g+=q}
  this.take=g/dt*PLAN.c*PLAN.c;if(g>0){this.gain(g*PLAN.c*PLAN.c*3.4);this.chg=1}}
 gain(v){this.ideas+=v;this.got+=v}
 things(dt){const T=this.val('turbo');for(const s of this.small){if(!s.on)continue;const dx=s.x-this.x,dz=s.z-this.z,d=Math.hypot(dx,dz)||.01;if(this.def>=1){if(s.p>0||d<Math.max(.42,T*.8)&&!this.blocked(s)){s.p+=dt*3.2;const k=Math.min(1,dt*(4+s.p*9));s.x-=dx*k;s.z-=dz*k;if(s.p>=1){s.on=0;this.gain(2.6);this.ev.push({k:'eat',o:s,big:0})}}}else if(d<this.rad+s.r){s.x+=dx/d*(this.rad+s.r-d);s.z+=dz/d*(this.rad+s.r-d);this.push(s,s.r);s.a+=dt*2;if(!this.tip1){this.tip1=1;this.ev.push({k:'bump'})}}}
  const eat=(o,s,v,spd,reach,ev)=>{const ex=Math.max(0,Math.abs(this.x-s.x)-s.w/2),ez=Math.max(0,Math.abs(this.z-s.z)-s.d/2),c=Math.hypot(ex,ez)<this.rad+reach;if(o.p>0||c)o.p+=(c||o.p>.35)?dt/spd:-dt*.8;if(o.p<0)o.p=0;if(o.p>=1){o.on=0;s.on=0;this.gain(v);this.ev.push(ev);this.dirtyGrid=1}};
  if(this.def>=1)for(const p of this.piles)if(p.on)eat(p,p.s,8,.6,.3,{k:'pile',o:p});
  if(this.def>=2){let c=null,m=1e9;for(const f of this.furn)if(f.on){const e=Math.hypot(Math.max(0,Math.abs(this.x-f.x)-f.w/2),Math.max(0,Math.abs(this.z-f.z)-f.d/2));if(f.p>.35||e<m){m=f.p>.35?-1:e;c=f}}for(const f of this.furn)if(f.on){if(f===c){eat(f,f.s,f.v*1.25,.45+f.v*.028,.32,{k:'furn',o:f});if(!f.on)for(let i=0;i<this.cov.length;i++)if(this.cov[i]===f.i){this.cov[i]=-1;this.rc[i]=1;this.m[i]=1;this.base[this.room[i]]++;this.chg=1}}else if(f.p>0)f.p=Math.max(0,f.p-dt)}}
  if(this.def>=3&&this.own.on){const o=this.own,d=Math.hypot(o.x-this.x,o.z-this.z);if(d<this.rad+.62||o.p>.3)o.p+=dt*.9;else o.p=Math.max(0,o.p-dt);if(o.p>.3){o.x+=(this.x-o.x)*dt*3;o.z+=(this.z-o.z)*dt*3}if(o.p>=1){o.on=0;this.gain(60);this.ev.push({k:'owner'})}}
  if(this.dirtyGrid||this.gr!==this.rad){this.dirtyGrid=0;this.grid();this.ap=null;this.cat.path=null}}
 blocked(s){for(let k=1;k<4;k++){const x=this.x+(s.x-this.x)*k/4,z=this.z+(s.z-this.z)*k/4;const h=this.hit(x,z,0);if(h)return h}return null}
 goal(o,far){let b=null;for(let q=0;q<30;q++){const k=Math.floor(this.rnd()*13000);if(this.g[k])continue;const[x,z]=this.gp(k),d=Math.hypot(x-this.x,z-this.z);if(!b||(far&&d>b[2]))b=[k,0,d];if(!far)break}return b&&this.bfs(o.x,o.z,c=>c===b[0])}
 beings(dt){const c=this.cat,o=this.own,mv=(q,x,z,a)=>{this.soil(x,z,.13,a)};
  if(c.ride>0||this.alone){c.st='ride';c.x=this.x;c.z=this.z;c.a=this.a;if(!this.alone){c.ride-=dt;if(c.ride<=0){c.cool=22;c.st='sit';c.wait=2;c.path=null;this.ev.push({k:'catoff'})}}}
  else{c.cool-=dt;const d=Math.hypot(c.x-this.x,c.z-this.z);if(c.cool<0&&d<.7){c.ride=13;this.ev.push({k:'caton'})}else if(c.wait>0){c.wait-=dt;c.st='sit';if(c.wait<=0)c.path=this.goal(c)}else if(!this.follow(c,.95,dt)){c.wait=2+this.rnd()*4;c.st='sit'}else{c.st='walk';if((c.drop+=dt)>.55){c.drop=0;const i=this.cell(c.x,c.z);if(i>=0&&this.rooms[this.room[i]]?.done)mv(c,c.x,c.z,.6)}}}
  if(o.on){const run=this.def>=3;if(o.p>.3){}else if(o.wait>0&&!run){o.wait-=dt;o.st='idle';if((o.drop+=dt)>1.6){o.drop=0;const i=this.cell(o.x,o.z);if(this.rooms[this.room[i]]?.done)mv(o,o.x+(this.rnd()-.5)*.4,o.z+(this.rnd()-.5)*.4,.7)}if(o.wait<=0)o.path=this.goal(o)}else if(!this.follow(o,run?2.15:.7,dt)){if(run)o.path=this.goal(o,1);else o.wait=4+this.rnd()*5}else{o.st=run?'run':'walk';if((o.drop+=dt)>.8){o.drop=0;const i=this.cell(o.x,o.z);if(this.rooms[this.room[i]]?.done)mv(o,o.x,o.z,.6)}}}}
 scan(){const s=[0,0,0,0,0,0];for(let i=0;i<this.m.length;i++)if(this.rc[i]&&this.room[i]>=0)s[this.room[i]]+=this.m[i];let a=0,b=0;this.rooms.forEach((r,i)=>{const full=this.base[i];r.pc=clamp(1-s[i]/full,0,1);a+=s[i];b+=full;if(!r.done&&r.pc>.88){r.done=1;this.gain(this.rooms.every(q=>q.done)?70:24);this.shine(i);r.pc=1;this.ev.push({k:'room',i});if(i===0)this.open('cs');if(i===1)this.open('sc')}});this.pc=clamp(1-a/b,0,1);
  if(this.def>=3&&!this.own.on){this.alone=1;if(this.pc>.955&&!this.clear){this.clear=1;this.rooms.forEach((_,i)=>this.shine(i));this.pc=1;this.ev.push({k:'clear'})}}}
 shine(i){for(let c=0;c<this.m.length;c++)if(this.room[c]===i&&this.cov[c]<0)this.m[c]=0;this.chg=1}
 open(id){const d=this.doors.find(d=>d.id===id);if(d.open)return;d.open=1;d.s.on=0;this.dirtyGrid=1;this.ev.push({k:'door',id})}
 defOk(){return this.def===0?this.rooms[0].done&&this.rooms[1].done:this.def===1?this.rooms.every(r=>r.done):this.def===2?this.furn.every(f=>!f.on):false}
 canDef(){const n=DEFS[this.def+1];return!!n&&this.defOk()&&this.ideas>=n.c}
 buyDef(){if(!this.canDef())return false;this.ideas-=DEFS[++this.def].c;this.ap=null;return true}
 can(k){return this.lv[k]<UP[k].c.length&&this.ideas>=UP[k].c[this.lv[k]]}
 buy(k){if(!this.can(k))return false;this.ideas-=UP[k].c[this.lv[k]++];return true}
 save(){let s='';for(const v of this.m)s+=String.fromCharCode(Math.round(v*15)+65);let r='',p=s[0],n=0;for(const c of s+'!'){if(c===p&&n<999)n++;else{r+=p+(n>1?n:'');p=c;n=1}}return{x:this.x,z:this.z,ideas:this.ideas,got:this.got,t:this.t,lv:this.lv,def:this.def,m:r,done:this.rooms.map(r=>r.done),furn:this.furn.map(f=>f.on),small:this.small.map(s=>[+s.x.toFixed(2),+s.z.toFixed(2),s.on]),piles:this.piles.map(p=>p.on),own:this.own.on,clear:this.clear||0,tip1:this.tip1||0}}
 load(o){for(const k of['x','z','ideas','got','t','def','clear','tip1'])this[k]=o[k];Object.assign(this.lv,o.lv);let i=0;for(const[,c,n]of o.m.matchAll(/([A-P])(\d*)/g)){const v=(c.charCodeAt(0)-65)/15;for(let q=+n||1;q--;)this.m[i++]=v}o.furn.forEach((v,i)=>{if(!v){const f=this.furn[i];f.on=f.s.on=0;for(let c=0;c<this.cov.length;c++)if(this.cov[c]===i){this.cov[c]=-1;this.rc[c]=1;this.base[this.room[c]]++}}});o.small.forEach(([x,z,on],i)=>Object.assign(this.small[i],{x,z,on}));o.piles.forEach((v,i)=>this.piles[i].on=this.piles[i].s.on=v);o.done.forEach((v,i)=>this.rooms[i].done=v);this.own.on=o.own;if(o.done[0])this.open('cs');if(o.done[1])this.open('sc');if(this.def>=3&&!this.own.on)this.alone=1;this.ev.length=0;this.grid();this.scan();this.ev.length=0}
}
// ================= jardin
const YARD={x0:-20,z0:-26,w:80,d:56,c:.5,nx:160,nz:112};
const KIND=[{id:'feuilles',n:'Soufflette',d:'les feuilles',col:'#ff9f2e'},{id:'herbes',n:'Tondeuse',d:'les herbes folles',col:'#46c16b'},{id:'boue',n:'Costaud',d:'la boue et les objets',col:'#4d8dff'}];
const TREES=[[24,-17,1.1],[38,-20,1.2],[53,-12,1],[31,10,1.25],[49,20,1.1],[13,21,1],[-13,-19,1]];
const DECO=[['gnome',10,-9,.5],['gnome',12,-11,.5],['gnome',34,-6,.5],['gnome',44,9,.5],['gnome',-12,15,.5],['barbecue',9,12,.8],['salon',19,13,2.2],['trampoline',42,-9,2.6],['balancoire',-11,3,2],['cabane',54,4,2.8],['brouette',36,17,1],['mare',23,-3,4.2]];
const FENCE=[];for(let i=0;i<12;i++)FENCE.push([-20+80/12*(i+.5),-25.5,80/12,0],[-20+80/12*(i+.5),29.5,80/12,0]);for(let i=0;i<8;i++)FENCE.push([-19.5,-26+7*(i+.5),7,1],[59.5,-26+7*(i+.5),7,1]);
const GUP={vite:{n:'Roues d’équipe',d:'Tous les robots roulent plus vite',v:[1,1.3,1.65,2.1],c:[90,260,520],f:v=>'vitesse × '+v.toFixed(2).replace('.',',')},large:{n:'Grandes brosses',d:'Tous les robots nettoient plus large',v:[1.7,2.2,2.8,3.5],c:[110,300,600],f:v=>(v*2).toFixed(1).replace('.',',')+' m de large'}};
const GDEFS=[{n:'Feuilles, herbes et boue',d:'La saleté du jardin.'},
 {n:'+ Nains de jardin et décoration',d:'Ils prennent la boue et ne servent à rien. Les nains, c’est personnel.',c:190,need:'Nettoie 50 % du jardin'},
 {n:'+ Arbres',d:'Un arbre, c’est une machine à fabriquer des feuilles mortes.',c:380,need:'Fais aspirer toute la décoration'},
 {n:'+ La taupe',d:'Sans arbres, la terre vole. Et quelqu’un creuse.',c:320,need:'Fais aspirer tous les arbres'},
 {n:'+ La clôture',d:'Elle bloque la vue sur la saleté suivante.',c:300,need:'Fais aspirer la taupe, puis nettoie 80 % du jardin'}];
class Yard{
 constructor(ideas=0){this.sd=4242;const N=YARD.nx*YARD.nz;this.m=[0,1,2].map(()=>new Float32Array(N));this.ideas=ideas;this.t=0;this.def=0;this.lv={vite:0,large:0};this.ev=[];this.bots=[];this.chg=1;this.got=0;this.bag=0;
  this.obj=[...DECO.map(([k,x,z,r])=>({k,x,z,r,d:1,v:4+r*5})),...TREES.map(([x,z,s])=>({k:'arbre',x,z,r:.8,s,d:2,v:26})),{k:'taupe',x:4,z:-17,r:1.1,d:3,v:40},...FENCE.map(([x,z,w,v2])=>({k:'cloture',x,z,r:1.2,w,v2,d:4,v:4}))].map((o,i)=>({...o,i,on:1,p:0}));
  for(let i=0;i<N;i++){const[x,z]=this.at(i);const n=(a,b,c)=>.5+.5*Math.sin(x*a+Math.sin(z*b)*2+c)*Math.cos(z*a*1.2+c*2);let f=.12*n(.3,.2,1);for(const[a,b]of TREES)f+=Math.max(0,1-Math.hypot(x-a-2.5,z-b-1)/11)*.95;let h=Math.max(0,n(.13,.11,3)*1.5-.55),b=Math.max(0,n(.17,.09,6)*1.3-.62);for(const[a,c,r]of[[23,-3,9],[4,-17,8],[8,1,8],[54,4,8]])b+=Math.max(0,1-Math.hypot(x-a,z-c)/r)*.9;this.m[0][i]=Math.min(1,f);this.m[1][i]=Math.min(1,h);this.m[2][i]=Math.min(1,b)}
  this.sum0=this.sum().reduce((a,b)=>a+b);this.pc=0;[0,1,2].forEach(k=>this.add(k))}
 rnd(){this.sd=(this.sd*16807)%2147483647;return this.sd/2147483647}
 at(i){return[YARD.x0+(i%YARD.nx+.5)*.5,YARD.z0+(Math.floor(i/YARD.nx)+.5)*.5]}
 cell(x,z){const a=Math.floor((x+20)*2),b=Math.floor((z+26)*2);return a<0||b<0||a>=YARD.nx||b>=YARD.nz?-1:b*YARD.nx+a}
 sum(){return this.m.map(m=>{let s=0;for(const v of m)s+=v;return s})}
 val(k){return GUP[k].v[this.lv[k]]}
 add(k){this.bots.push({i:this.bots.length,k,x:5.5+this.rnd()*2,z:-3+this.bots.length*1.6%7,a:1.57,path:null,wp:0,sp:0,stuck:0,goal:null,load:0});return this.bots[this.bots.length-1]}
 botCost(){return Math.round(70*1.45**(this.bots.length-3))}
 canBot(){return this.bots.length<12&&this.ideas>=this.botCost()}
 buyBot(k){if(!this.canBot())return null;this.ideas-=this.botCost();return this.add(k)}
 can(k){return this.lv[k]<3&&this.ideas>=GUP[k].c[this.lv[k]]}buy(k){if(!this.can(k))return false;this.ideas-=GUP[k].c[this.lv[k]++];return true}
 left(d){return this.obj.filter(o=>o.on&&o.d===d).length}
 defOk(){return[this.pc>=.5,!this.left(1),!this.left(2),!this.left(3)&&this.pc>=.8,false][this.def]}
 canDef(){const n=GDEFS[this.def+1];return!!n&&this.defOk()&&this.ideas>=n.c}
 buyDef(){if(!this.canDef())return false;this.ideas-=GDEFS[++this.def].c;return true}
 route(b,pts){if(!pts||pts.length<2){b.path=null;return}const P=[pts[0]];for(const p of pts)if(Math.hypot(p[0]-P[P.length-1][0],p[1]-P[P.length-1][1])>1.4)P.push([clamp(p[0],-18,58),clamp(p[1],-24,28)]);if(P.length<2){b.path=null;return}const a=P[0],z=P[P.length-1];b.loop=Math.hypot(a[0]-z[0],a[1]-z[1])<7&&P.length>4;b.path=P;b.dir=1;let m=1e9;P.forEach((p,i)=>{const d=Math.hypot(p[0]-b.x,p[1]-b.z);if(d<m){m=d;b.wp=i}});b.goal=null}
 blob(k,x,z,r,a){const n=Math.ceil(r*2);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const d=Math.hypot(i,j)*.5;if(d>r)continue;const c=this.cell(x+i*.5,z+j*.5);if(c>=0)this.m[k][c]=Math.min(1,this.m[k][c]+a*(1-d/r))}this.chg=1}
 pickGoal(b){if(b.k===2){let g=null,m=1e9;for(const o of this.obj)if(o.on&&o.d<=this.def){if(this.bots.some(q=>q!==b&&q.goal?.o===o))continue;const d=Math.hypot(o.x-b.x,o.z-b.z);if(d<m){m=d;g=o}}if(g)return{x:g.x,z:g.z,o:g}}
  const M=this.m[b.k];let g=null,m=0;for(let j=2;j<YARD.nz;j+=5)for(let i=2;i<YARD.nx;i+=5){const v=M[j*YARD.nx+i]+M[(j+1)*YARD.nx+i+1];if(v<.25)continue;const x=-20+(i+.5)*.5,z=-26+(j+.5)*.5;if(this.bots.some(q=>q!==b&&q.goal&&Math.hypot(q.goal.x-x,q.goal.z-z)<5))continue;if(this.obj.some(o=>o.on&&o.d<4&&Math.hypot(o.x-x,o.z-z)<o.r+1.2))continue;const s=v/(3+Math.hypot(x-b.x,z-b.z));if(s>m){m=s;g={x,z}}}return g}
 step(dt){this.t+=dt;this.ideas+=dt*.7;this.got+=dt*.7;this.bag+=dt*.7;const R=this.val('large'),V=this.val('vite');
  for(const b of this.bots){let tx,tz,v;if(b.path){const p=b.path[b.wp];tx=p[0];tz=p[1];v=4.3*V;if(Math.hypot(tx-b.x,tz-b.z)<1.3||b.stuck>.9){b.stuck=0;if(b.loop)b.wp=(b.wp+1)%b.path.length;else{if(b.wp+b.dir<0||b.wp+b.dir>=b.path.length)b.dir*=-1;b.wp+=b.dir}}}
   else{v=2.15*V;const g=b.goal;b.gt=(b.gt||0)+dt;if(!g||(g.o?!g.o.on:Math.hypot(g.x-b.x,g.z-b.z)<1)||b.stuck>1.2||b.gt>12){b.goal=this.pickGoal(b);b.gt=0;if(b.stuck>1.2&&b.goal)b.goal={x:clamp(b.x+(this.rnd()-.5)*16,-17,57),z:clamp(b.z+(this.rnd()-.5)*16,-23,27)};b.stuck=0}if(b.goal){tx=b.goal.x;tz=b.goal.z}else{tx=b.x;tz=b.z}}
   const dx=tx-b.x,dz=tz-b.z,d=Math.hypot(dx,dz);if(d>.1){const f=Math.atan2(dx,dz);b.a+=Math.atan2(Math.sin(f-b.a),Math.cos(f-b.a))*Math.min(1,dt*7)}const px=b.x,pz=b.z,mv=Math.min(d,v*dt);if(d>.05){b.x+=dx/d*mv;b.z+=dz/d*mv}
   const B=1.05;for(const o of this.obj)if(o.on&&o.d<4){const ex=b.x-o.x,ez=b.z-o.z,e=Math.hypot(ex,ez)||.01,m=o.r+B;if(e<m){b.x=o.x+ex/e*m;b.z=o.z+ez/e*m;const s=(-ez*dx+ex*dz)>0?1:-1;b.x+=-ez/e*s*v*dt*.75;b.z+=ex/e*s*v*dt*.75}}
   {const e=Math.hypot(b.x,b.z)||.01;if(e<5.6){b.x*=5.6/e;b.z*=5.6/e;const s=(-b.z*dx+b.x*dz)>0?1:-1;b.x+=-b.z/5.6*s*v*dt*.75;b.z+=b.x/5.6*s*v*dt*.75}}
   for(const q of this.bots)if(q!==b){const ex=b.x-q.x,ez=b.z-q.z,e=Math.hypot(ex,ez)||.01;if(e<2){const k=(2-e)/2;b.x+=ex/e*k;b.z+=ez/e*k;b.x+=ez/e*k*.6;b.z-=ex/e*k*.6}}
   b.x=clamp(b.x,-18.3,58.3);b.z=clamp(b.z,-24.3,28.3);b.sp=Math.hypot(b.x-px,b.z-pz)/dt;b.stuck=b.sp<v*.25&&d>1?b.stuck+dt:0;
   let g=0;const n=Math.ceil(R*2);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){if(i*i+j*j>R*R*4)continue;const c=this.cell(b.x+i*.5,b.z+j*.5);if(c<0)continue;for(let k=0;k<3;k++){const M=this.m[k];if(M[c]<=0)continue;const q=Math.min(M[c],dt*(k===b.k?2.6:.16));M[c]-=q;g+=q}}b.load=g/dt;if(g>0){this.gain(g*.25*.4);this.chg=1}
   if(b.k===2)for(const o of this.obj)if(o.on&&o.d<=this.def&&Math.hypot(o.x-b.x,o.z-b.z)<o.r+B+1.1+(o.d===4?1.5:0)){o.p+=dt/(.35+o.r*.3+(o.d===2?2.2:0));o.by=b;if(o.p>=1){o.on=0;this.gain(o.v);this.ev.push({k:'eat',o,b});if(!this.left(o.d))this.ev.push({k:'gone',d:o.d})}}}
  // d'où vient la saleté
  this.e=(this.e||0)+dt;if(this.e>.5){this.e-=.5;for(const o of this.obj)if(o.on&&o.k==='arbre'&&this.rnd()<.55){const a=this.rnd()*6.28,r=this.rnd()*8;this.blob(0,o.x+2.5+Math.cos(a)*r,o.z+1+Math.sin(a)*r,1.7,.5)}if(this.rnd()<.45)this.blob(1,-18+this.rnd()*76,-24+this.rnd()*52,1.6,.55);const tp=this.obj.find(o=>o.k==='taupe');if(tp.on&&this.rnd()<.5){const a=this.rnd()*6.28,r=2+this.rnd()*7;this.blob(2,tp.x+Math.cos(a)*r,tp.z+Math.sin(a)*r,1.6,.7)}if(!this.left(2)&&this.def<4&&this.rnd()<.6)this.blob(2,this.rnd()<.5?-18+this.rnd()*76:56,-24+this.rnd()*52,1.8,.45)}
  if((this.sc=(this.sc||0)+dt)>.4){this.sc=0;this.scan()}}
 scan(){this.by=this.sum();this.pc=clamp(1-this.by.reduce((a,b)=>a+b)/this.sum0,0,1);if(this.def===4&&!this.left(4)&&!this.end){this.end=1;this.ev.push({k:'end'})}}
 gain(v){this.ideas+=v;this.got+=v}
 save(){const e=M=>{let r='',p='',n=0;for(let i=0;i<=M.length;i++){const c=i<M.length?String.fromCharCode(65+Math.round(M[i]*15)):'!';if(c===p)n++;else{if(p)r+=p+(n>1?n:'');p=c;n=1}}return r};return{ideas:this.ideas,got:this.got,t:this.t,def:this.def,lv:this.lv,m:this.m.map(e),obj:this.obj.map(o=>o.on),bots:this.bots.map(b=>({k:b.k,x:b.x,z:b.z,path:b.path&&b.path.map(p=>p.map(v=>+v.toFixed(1))),loop:b.loop})),end:this.end||0,bag:this.bag}}
 load(o){for(const k of['ideas','got','t','def','end','bag'])this[k]=o[k];Object.assign(this.lv,o.lv);o.m.forEach((s,k)=>{let i=0;for(const[,c,n]of s.matchAll(/([A-P])(\d*)/g)){const v=(c.charCodeAt(0)-65)/15;for(let q=+n||1;q--;)this.m[k][i++]=v}});o.obj.forEach((v,i)=>this.obj[i].on=v);this.bots=[];for(const b of o.bots){const q=this.add(b.k);q.x=b.x;q.z=b.z;if(b.path)Object.assign(q,{path:b.path,loop:b.loop,dir:1,wp:0})}this.scan();this.ev.length=0}
}
if(typeof module!=='undefined')module.exports={House,Yard,UP,GUP,DEFS,GDEFS,ROOMS,KIND};
