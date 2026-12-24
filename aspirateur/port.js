// Le port : un grand bassin plein d'eau. Zouip la boit depuis le quai, puis la recrache en jet pour renverser les conteneurs.
// Réglages faciles à changer
const PORT_R={gorgee:.024,   // part du bassin qui tient dans le ventre
  vite:.22,                  // ventre rempli par seconde
 force:.7,                   // part d’une pile renversée par un ventre plein
 jet:6.2,                    // portée du jet au-delà de Zouip
 fond:1.5,                   // profondeur du bassin
 poissons:26,poids:46};      // combien boire tout le bassin fait grandir
Object.assign(VK,{
 hangar:[9,6,4.4,95,30,6,.3,1,'Hangar'],grue:[3.6,3.6,9,130,30,6,.5,1,'Grue'],phare:[4.2,4.2,11,260,44,7.5,.74,1,'Phare'],pile:[4.6,2.3,4,60,14,1.8,0,1,'Pile de conteneurs'],
 chalutier:[5,2,3.4,80,14,3.4,.14,1,'Chalutier'],voilier:[3.2,1.2,4.6,40,7,2.2,.05,1,'Voilier'],remorqueur:[3.4,1.8,2.6,55,9,2.6,.08,1,'Remorqueur'],paquebot:[15,4.6,6,300,60,9,.58,1,'Paquebot'],sousmarin:[7,2.1,2.4,150,22,4.5,.34,1,'Sous-marin'],canard:[5.2,5.2,5.2,260,34,6.5,.64,1,'Canard géant'],
 epave:[5,2.4,2.2,90,12,3,.1,1,'Épave'],coffre:[1.4,1,1,60,3,.6,0,0,'Coffre'],pneu:[.9,.9,.3,8,1,.3,0,0,'Pneu'],caddie:[1.1,.7,1,10,1,.3,0,0,'Caddie'],velo:[1.5,.4,.9,10,1,.3,0,0,'Vélo'],bonde:[3,3,.6,200,16,6,0,0,'Bonde'],
 baril:[.7,.7,.9,8,1.4,.3,0,0,'Baril'],bouee:[.9,.9,.9,8,1.2,.3,0,0,'Bouée'],ancre:[1.5,.8,1.8,18,2.6,.5,0,0,'Ancre'],bitte:[.5,.5,.5,4,.6,.25,0,0,'Bitte d’amarrage'],fenwick:[1.6,.9,1.5,20,3,.6,0,0,'Chariot élévateur'],frites:[2.6,1.8,2.2,40,5,1,.05,1,'Baraque à frites'],filet:[1.4,1,.6,8,1.2,.35,0,0,'Filet de pêche']});
CITY.push({id:'port',n:'Port-Baignoire',s:'Bois le bassin, crache sur les conteneurs',x0:160,z0:-9,w:76,d:60,c:.25,r0:1.75,r1:2.4,colle:1,ponts:[[-12,30],[76,30,9]],
 bas:[38,30,18,16],
 zones:[['Quai des Hangars',0,0,76,14],['Quai des Arrivées',0,14,20,46],['Fond du bassin',20,14,56,46],['Quai du Départ',56,14,76,46],['Quai des Conteneurs',0,46,76,60]],
 sol:(x,z)=>x>20&&x<56&&z>14&&z<46?0:(z>8.6&&z<12.6||z>47.6&&z<51.6)&&x>3&&x<73||(x>8&&x<12||x>64&&x<68)&&z>8.6&&z<51.6||(x<12||x>64)&&z>27&&z<33?1:2,
 sale:[.62,.16,.1],
 plan(put,R){for(let i=0;i<5;i++)put('hangar',11+i*11.6,3.9,{t:i});put('phare',71,4.6);
  for(let i=0;i<8;i++)put('pile',7+i*8.8,56.2,{t:i});for(const[x,z]of[[3.2,16],[3.2,40.5],[3.2,47],[72.8,16],[72.8,23],[72.8,40.5]])put('pile',x,z,{r:Math.PI/2,t:(x+z)|0});
  for(const[x,z]of[[16,20],[16,39.5],[60,20],[60,39.5]])put('grue',x,z,{r:x<30?Math.PI/2:-Math.PI/2});put('frites',3.4,22.4,{r:Math.PI/2});put('frites',72.6,34.6,{r:-Math.PI/2});
  // à flot
  put('paquebot',38,20.6,{mer:1});put('canard',46.4,36.4,{mer:1});for(const[x,z,r]of[[25,20,0],[28,38.6,0],[51,24,0]])put('chalutier',x,z,{r,mer:1,t:(x|0)%3});for(const[x,z]of[[24,29],[33.4,42.6],[52,43],[50,17]])put('voilier',x,z,{mer:1,t:(x|0)%4});for(const[x,z]of[[31,30.6],[52,31]])put('remorqueur',x,z,{mer:1,t:(x|0)%2});
  // au fond
  put('sousmarin',37,37.6,{mer:2});put('epave',44.4,28,{mer:2,r:0});put('bonde',38,30,{mer:3});for(const[x,z]of[[34,26],[41.6,32.8]])put('coffre',x,z,{mer:2,r:R(3)});for(let i=0;i<6;i++)put('pneu',24+i*5.2,[33.6,24.6,33.4,24.8,40.4,27.6][i],{mer:2});for(const[x,z]of[[28,25.4],[48,29.8],[40,43]])put('caddie',x,z,{mer:2,r:R(6)});for(const[x,z]of[[23,41.6],[45.6,24.6],[33.6,34.4]])put('velo',x,z,{mer:2,r:0});put('ancre',29,34,{mer:2,r:.6});put('ancre',48.6,40.8,{mer:2,r:2});
  // sur les quais
  for(let i=0;i<6;i++){put('bitte',22.5+i*6.2,12.9);put('bitte',22.5+i*6.2,47.1)}for(let i=0;i<5;i++){put('bitte',18.9,16.5+i*6.8);put('bitte',57.1,16.5+i*6.8)}
  for(let i=0;i<14;i++)put('baril',[14,15,14.4,62,63,62.4,36,37,13.6,14.6,61.6,62.6,46,47][i],[27.6,27.8,28.8,33.4,33.6,34.6,49,49.4,46,46.6,25.6,26,10,10.8][i],{t:i});for(let i=0;i<7;i++)put('bouee',[18,58,18.4,58.4,26,50,33][i],[25,26.6,44.8,14.8,11.2,49.4,11][i],{t:i});for(let i=0;i<7;i++)put('filet',[13.4,15.6,62.6,60.4,22,55,42][i],[33.8,34.6,44.6,45.8,52.6,52.4,52.8][i],{r:R(3)});for(const[x,z]of[[13,24.6],[63,29],[29,50]])put('fenwick',x,z,{r:R(6)});
  for(const[x,z,r]of[[24,9.6,0],[44,11.6,0],[20,50.4,0],[56,48.8,0],[10,22,1],[66,42,1]])put('camion',x,z,{r:r*Math.PI/2,t:(x|0)%5});for(const[x,z]of[[34,9.6],[54,11.6],[40,48.8]])put('auto',x,z,{t:R(5)|0});for(let i=0;i<8;i++)put('lampe',6+i*9,13.3);for(let i=0;i<8;i++)put('caisses',[17.4,18.2,58.6,57.8,6,7,69,70][i],[31.4,32.2,31,32.4,33.8,34.6,27.2,26.4][i]);put('ancre',7,18,{r:.4});put('ancre',68.8,44.6,{r:2.4})}});
DIST.port={gros:'Avale les bateaux et les grues',
 // l'eau couvre le fond : tout ce qu'elle cache est compté dès le départ
 prep(c,o){const[x,z,w,d]=o.bas;o.bx=o.x0+x;o.bz=o.z0+z;o.vol=1;o.k=1;o.ks=1;o.xm=PORT_R.poids;o.eau={x:o.bx,z:o.bz,w:w*2,d:d*2,on:1,eau:1};o.xs=[o.eau];
  for(const f of o.furn){const m={paquebot:1,canard:1,chalutier:1,voilier:1,remorqueur:1,sousmarin:2,epave:2,bonde:3,coffre:2,pneu:2,caddie:2,velo:2}[f.k]||(f.k==='ancre'&&Math.abs(f.x-o.bx)<w?2:0);f.mer=m;f.fl=m}
  for(let i=0;i<o.m.length;i++){const[u,v]=c.at(o,i);if(Math.abs(u-o.bx)<w&&Math.abs(v-o.bz)<d)o.cov[i]=30000}
  // taches de mazout sur les quais
  for(const[x,z,r]of[[14,16.4,1.7],[6.4,27,1.5],[17,36,1.6],[30,11,1.8],[49,9.4,1.6],[65,13.6,1.7],[62.6,37,1.6],[69.6,30,1.7],[24,49.6,1.8],[45,50.6,1.7],[63,52,1.8],[10,52,1.5]])for(let i=0;i<o.p.length;i++){if(o.cov[i]>=0)continue;const u=(i%o.nx+.5)*o.c,v=(Math.floor(i/o.nx)+.5)*o.c,e=Math.hypot(u-x,(v-z)*1.25)/(r*(1+.22*Math.sin(Math.atan2(v-z,u-x)*5+x)));if(e<1&&u>.4&&v>.4&&u<o.w-.4&&v<o.d-.4)o.p[i]=Math.min(1,.45+(1-e)*1.2)}},
 // hauteur du sol : le bassin descend en pente douce vers la bonde
 hy(o,x,z){const u=Math.max(Math.abs(x-o.bx)/o.bas[2],Math.abs(z-o.bz)/o.bas[3]);return u>=1?0:-PORT_R.fond*Math.min(1,(1-u)*1.7)},
 init(c,o){o.pois=Array.from({length:PORT_R.poissons},(_,i)=>{const a=i*2.4,r=Math.sqrt((i+.5)/PORT_R.poissons)*.86;return{i,u:Math.cos(a)*r,v:Math.sin(a)*r,x:0,z:0,y:0,a:a,st:'eau',s:.04+.86*(1-i/PORT_R.poissons),p:0,t:c.rnd(3),h:0,vh:0}});c.jet=null},
 mouille(o,f){return f.mer===3?o.vol>0:f.mer&&o.vol>0&&Math.abs(f.x-o.bx)<o.bas[2]*o.k-.5+f.w/2&&Math.abs(f.z-o.bz)<o.bas[3]*o.k-.5+f.d/2},
 skip(c,o,f){return f.k==='pile'?!f.tb:f.mer?this.mouille(o,f):false},
 niveau(c,o,first){o.k=o.vol>0?Math.sqrt(o.vol):0;const e=o.eau;e.w=o.bas[2]*2*o.k;e.d=o.bas[3]*2*o.k;const was=e.on;e.on=o.vol>0?1:0;if(first||was!==e.on||Math.abs(o.ks-o.k)>.012){o.ks=o.k;c.gr0=0;if(!first||c.lot===o)c.near0();
   // les cases découvertes redeviennent de la vase à aspirer
   const own=(u,v)=>{for(const f of o.furn)if(f.on&&f.mer&&Math.abs(u-f.x)<=f.w/2&&Math.abs(v-f.z)<=f.d/2)return f.i;return -1},x0=Math.max(0,Math.floor(o.bas[0]/o.c-o.bas[2]/o.c)-1),x1=Math.ceil((o.bas[0]+o.bas[2])/o.c),z0=Math.floor((o.bas[1]-o.bas[3])/o.c)-1,z1=Math.ceil((o.bas[1]+o.bas[3])/o.c);
   for(let b=z0;b<=z1;b++)for(let a=x0;a<=x1;a++){const i=b*o.nx+a;if(o.cov[i]!==30000)continue;const[u,v]=c.at(o,i);if(!e.on||Math.abs(u-o.bx)>e.w/2||Math.abs(v-o.bz)>e.d/2)o.cov[i]=own(u,v)}o.chg=1}},
 bord(c,o){const e=o.eau,X=clamp(c.x,e.x-e.w/2,e.x+e.w/2),Z=clamp(c.z,e.z-e.d/2,e.z+e.d/2);return[X,Z,Math.hypot(X-c.x,Z-c.z)]},
 piles:o=>o.furn.filter(f=>f.on&&f.k==='pile'&&!f.tb),
 cible(c,o,cone){let b=null,m=1e9;const L=c.rad+PORT_R.jet*(1+(c.val('lance')-1)*.25),K=[...this.piles(o)];for(const f of K){const dx=f.x-c.x,dz=f.z-c.z,d=Math.hypot(Math.max(0,Math.abs(dx)-f.w/2),Math.max(0,Math.abs(dz)-f.d/2)),a=Math.atan2(dx,dz),e=Math.abs(Math.atan2(Math.sin(a-c.a),Math.cos(a-c.a)));if(d>L||e>cone||!c.sees(f))continue;if(d+e*2<m){m=d+e*2;b={f,a,d}}}return b},
 bouton(c,o){if(c.eau<.12)return false;const t=this.cible(c,o,.85);c.jet={t:0,T:.35+.75*c.eau,q:c.eau,a:t?t.a:c.a,f:t?t.f:null};c.cd=1.5;c.ev.push({k:'jet',q:c.eau});return true},
 auto(c,o){if(c.jet||c.cd>0)return;if(c.eau>.3){const t=this.cible(c,o,3.2);if(t&&(c.eau>.7||o.vol<=0||t.d<1.5)){c.a=t.a;c.boost()}}},
 step(c,o,dt,A){const K=c.K,L=c.val('lance'),J=c.jet,[wx,wz,wd]=this.bord(c,o);c.boit=0;
  if(J){J.t+=dt;c.eau=Math.max(0,J.q*(1-J.t/J.T));c.a+=Math.atan2(Math.sin(J.a-c.a),Math.cos(J.a-c.a))*Math.min(1,dt*14);const s=Math.sin(J.a),z=Math.cos(J.a),R=c.rad+PORT_R.jet*(1+(L-1)*.25);c.x-=s*dt*1.6;c.z-=z*dt*1.6;c.push(c,c.rad);
   for(const f of this.piles(o)){const dx=f.x-c.x,dz=f.z-c.z,al=dx*s+dz*z,la=Math.abs(dx*z-dz*s);if(al>0&&al<R+Math.max(f.w,f.d)/2&&la<.9+Math.max(f.w,f.d)*.45&&c.sees(f)){f.eau=(f.eau||0)+dt/J.T*J.q*PORT_R.force*L;if(f.eau>=1)this.tombe(c,o,f,J.a)}}
   // le jet décolle le mazout
   const n=Math.ceil(R/o.c),cx=Math.floor((c.x-o.x0)/o.c),cz=Math.floor((c.z-o.z0)/o.c);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const e=(cz+j)*o.nx+cx+i;if(cx+i<0||cz+j<0||cx+i>=o.nx||cz+j>=o.nz||!o.p[e])continue;const al=(i*s+j*z)*o.c,la=Math.abs(i*z-j*s)*o.c;if(al>0&&al<R&&la<.7+al*.22){const q=Math.min(o.p[e],dt*6);o.p[e]-=q;if(o.p[e]<.2)o.p[e]=0;c.gain(q*.02,'Mazout');o.chg=1}}
   if(J.t>=J.T)c.jet=null}
  else if(wd<c.rad+1.15&&o.vol>0||o.vol<=0&&this.piles(o).length&&Math.min(c.x-o.r[0],o.r[2]-c.x,c.z-o.r[1],o.r[3]-c.z)<c.rad*1.4+.9){// boire ; plein, le trop-plein ressort tout seul
   const pl=c.eau>=1,q=Math.min(1-c.eau+(pl?dt*A*.3:0),dt*A*PORT_R.vite*(1+(L-1)*.4));if(q>0){c.eau=Math.min(1,c.eau+q);c.boit=1;if(o.vol>0){const v=q*PORT_R.gorgee*L,u=Math.min(o.vol,v);o.vol-=u;if(o.vol<.012)o.vol=0;o.eat+=u*PORT_R.poids;c.gain(u*420,'Eau du bassin');this.niveau(c,o);if(!o.vol){o.eat+=.0;c.ev.push({k:'vide',x:o.bx,z:o.bz})}for(const m of[.75,.5,.25])if(o.vol<=m&&(o.pal??1)>m){o.pal=m;c.ev.push({k:'niveau',m})}}if(c.eau>=1&&!pl)c.ev.push({k:'plein'})}if(pl&&(c.ro=(c.ro||0)-dt)<0){c.ro=2.2;c.ev.push({k:'rot'})}}
  // poissons : serrés dans l'eau qui baisse, puis ils sautent vers la flaque
  for(const p of o.pois){if(p.st==='sac')continue;const d=Math.hypot(p.x-c.x,p.z-c.z);if(p.st==='eau'){p.x=o.bx+p.u*o.bas[2]*o.k;p.z=o.bz+p.v*o.bas[3]*o.k;p.a+=dt*(.6+p.i%3*.2);p.t-=dt;if(p.t<0){p.t=3+c.rnd(6);p.vh=3.4;p.h=.01}if(p.h>0){p.vh-=8*dt;p.h=Math.max(0,p.h+p.vh*dt)}if(o.vol<=p.s){p.st='saute';p.h=0;const q=Math.max(Math.abs(p.u),Math.abs(p.v))||1,k=o.vol>0?o.k+.05:.12+p.i%5*.05;p.x=o.bx+p.u/q*o.bas[2]*k;p.z=o.bz+p.v/q*o.bas[3]*k;p.t=0;c.ev.push({k:'plouf',p})}continue}
   if(p.p>0||d<c.rad+.34*K&&p.h<1.2&&c.sees(p)){p.p+=dt*2.4;const k=Math.min(1,dt*(3+p.p*9));p.x+=(c.x-p.x)*k;p.z+=(c.z-p.z)*k;if(p.p>=1){p.st='sac';c.gain(16,'Poissons');c.ev.push({k:'poisson',n:o.pois.filter(q=>q.st==='sac').length,p})}continue}
   if(p.h>0||p.vh>0){p.vh-=9*dt;p.h=Math.max(0,p.h+p.vh*dt);if(!p.h)p.vh=0;p.x+=Math.sin(p.a)*dt*1.5;p.z+=Math.cos(p.a)*dt*1.5;p.x=clamp(p.x,o.bx-17,o.bx+17);p.z=clamp(p.z,o.bz-15,o.bz+15);c.push(p,.3)}else if((p.t-=dt)<0){p.t=.7+c.rnd(.9);p.vh=2.8+c.rnd(1.4);p.a=d<c.rad+3?Math.atan2(p.x-c.x,p.z-c.z)+c.rnd(1)-.5:c.rnd(6.3)}}
  for(const f of o.furn)if(f.on&&f.k==='pile'&&!f.tb){const e=Math.hypot(Math.max(0,Math.abs(c.x-f.x)-f.w/2),Math.max(0,Math.abs(c.z-f.z)-f.d/2));if(e<c.rad+.12){if(c.dash>0&&!f.cg){f.cg=1;f.eau=(f.eau||0)+.4;if(f.eau>=1)this.tombe(c,o,f,c.a)}if(c.dash<=0)f.cg=0;if(c.t>(f.no||0)){f.no=c.t+7;c.ev.push({k:'haut',o:f})}}}},
 tombe(c,o,f,a){f.tb=1;f.ta0=c.t;f.dir=a;f.s.on=0;f.lt=1;c.gr0=0;c.near0();c.ap=null;c.gain(25,'Conteneurs');c.ev.push({k:'tombe',o:f,n:o.furn.filter(q=>q.k==='pile'&&q.tb).length})},
 // robot : boire quand le ventre est vide, viser quand il est plein
 seek(c,o,put){let any=0;const P=this.piles(o),R=c.rad+PORT_R.jet*.55;if(P.length&&c.eau>.7)for(const f of P){const nx=f.w>f.d?0:1;for(const s of[-1,1])put(f.x+s*nx*(f.w/2+R),f.z+s*(1-nx)*(f.d/2+R),.8);any=1}
  else if(o.vol>0){const e=o.eau,r=c.rad*(1+(c.marge||0))+.5;for(let t=-1;t<=1;t+=.1)for(const s of[-1,1]){put(e.x+t*e.w/2,e.z+s*(e.d/2+r),.5);put(e.x+s*(e.w/2+r),e.z+t*e.d/2,.5)}any=1}
  else if(P.length&&c.eau<.7){for(let z=o.r[1]+4;z<o.r[3]-4;z+=3)for(const x of[o.r[0]+c.rad*1.28+.4,o.r[2]-c.rad*1.28-.4])put(x,z,.5);any=1}
  for(const p of o.pois)if(p.st==='saute'){put(p.x,p.z,c.rad+.4);any=1}return any},
 who:(c,o)=>o.pois.filter(p=>p.st!=='sac').length+(o.vol>0?1:0),
 task(c,o,v,t){const P=this.piles(o);if(P.length&&c.eau>.85){const f=P.reduce((a,b)=>Math.hypot(a.x-c.x,a.z-c.z)<Math.hypot(b.x-c.x,b.z-c.z)?a:b);return{k:'eau',n:'Crache sur les conteneurs',v,t,at:[f.x,f.z]}}
  if(o.vol>0){const[x,z]=this.bord(c,o);return{k:'eau',n:'Bois le bassin depuis le quai',v,t,at:[x,z]}}
  if(P.length){const f=P[0];return{k:'eau',n:c.eau>.3?'Renverse les derniers conteneurs':'Bois au bord de la mer',v,t,at:c.eau>.3?[f.x,f.z]:[c.x<o.bx?o.r[0]+1:o.r[2]-1,c.z]}}return null},
 cibles:(c,o)=>o.pois.filter(p=>p.st==='saute'),
 reste(c,o){const n=o.pois.filter(p=>p.st==='sac').length;return{k:'own',n:'Attrape les poissons',v:n/o.pois.length,t:n+' sur '+o.pois.length}},
 save:(c,o)=>({v:+o.vol.toFixed(4),e:+c.eau.toFixed(2),p:o.pois.map(p=>p.st==='sac'?1:0).join(''),t:o.furn.filter(f=>f.k==='pile').map(f=>f.tb?1:0).join('')}),
 load(c,o,q,fini){if(fini){o.vol=0;o.k=0;o.eau.on=0;o.eat+=PORT_R.poids;o.pois.forEach(p=>p.st='sac');return}if(!q)return;o.vol=q.v;c.eau=q.e||0;o.pois.forEach((p,i)=>{if(q.p[i]==='1')p.st='sac'});o.furn.filter(f=>f.k==='pile').forEach((f,i)=>{if(q.t[i]==='1'){f.tb=1;f.ta0=-9;f.dir=f.i;f.lt=1;f.s.on=0}});for(const m of[.75,.5,.25])if(o.vol<=m)o.pal=m;o.eat+=(1-o.vol)*PORT_R.poids},
 apres(c,o){this.niveau(c,o,1)}};
