// La ville : des quartiers posés sur l'eau, reliés par des ponts. Zouip grossit avec ce qu'il avale. Aucun affichage ici.
// 1 unité = 8 mètres. Ajouter toujours les nouveaux objets à la FIN d'une liste : les sauvegardes les retrouvent par leur rang.
const VPONT=6,VX=1.6; // largeur d'un pont, taille de référence du quartier
// règles propres à chaque quartier ajouté : voir port.js et les suivants. Crochets : prep, init, step, auto, bouton, skip, seek, who, task, aim, save, load
const DIST={};
// genre d'objet : largeur, profondeur, hauteur, boulons, poids, secondes, faim nécessaire (0 à 1), solide, nom
const VK={
 maison:[2.6,2.2,2.1,15,10,2.8,.15,1,'Maison'],villa:[3.4,2.6,2.5,24,16,3.4,.34,1,'Villa'],chateau:[3.4,3.4,6,120,28,4,.7,1,'Château d’eau'],
 auto:[.95,.5,.42,7,2,.35,0,0,'Voiture'],glacier:[1.3,.66,.8,30,3,.5,0,0,'Camion de glaces'],arbre:[1,1,1.7,5,1.3,.4,0,0,'Arbre'],haie:[2,.34,.42,3,.6,.25,0,0,'Haie'],
 cabane:[1.05,.85,.9,7,1.6,.5,0,0,'Cabane'],trampo:[1.15,1.15,.5,7,1.2,.4,0,0,'Trampoline'],piscine:[1.5,1.05,.2,9,1.6,.5,0,0,'Piscine'],lampe:[.24,.24,1.5,3,.5,.25,0,0,'Lampadaire'],banc:[.75,.3,.35,3,.4,.25,0,0,'Banc'],boite:[.24,.24,.45,2,.3,.2,0,0,'Boîte aux lettres'],linge:[1.5,.3,.7,4,.5,.3,0,0,'Corde à linge'],kiosque:[2.4,2.4,2.2,24,5,1.1,.1,1,'Kiosque à musique'],caravane:[1.5,.75,.85,16,3,.6,.06,1,'Caravane'],
 immeuble:[5,3.8,5.2,38,22,3.4,.36,1,'Immeuble'],etal:[2.1,1.15,1.15,9,2.2,.5,0,1,'Étal'],halle:[8,13,4.2,70,20,3.6,.66,0,'Pavillon des halles'],camion:[1.8,.75,.95,12,4,.6,0,0,'Camion'],caisses:[.7,.7,.5,4,.8,.25,0,0,'Cageots'],fontaine:[2.6,2.6,1.6,30,7,1.3,.12,1,'Fontaine'],parasol:[1.1,1.1,1,5,1,.3,0,0,'Terrasse'],kioj:[1.2,1.2,1.7,14,3,.7,.05,1,'Kiosque à journaux'],charrette:[1.2,.7,.7,7,1.4,.35,0,0,'Charrette'],eglise:[5,7,8.5,150,36,4.6,.72,1,'Clocher']};
// fruits : rayon, gros (à casser), quantité par étal
const FRU={orange:[.2,0,8],tomate:[.19,0,8],citron:[.18,0,8],pomme:[.2,0,8],pasteque:[.44,1,3],citrouille:[.5,1,3],tranche:[.24,0,0]};
const VLUP={brosse:[.66,.71,.77,.83,.98,1.18,1.42,1.66,1.92],moteur:[1.55,1.68,1.82,2,2.3,2.65,3.05,3.45,3.9],turbo:[.85,.93,1.02,1.12,1.35,1.6,1.9,2.2,2.5]};
const mt=v=>Math.round(v*8)+' m';
const VUP={
 brosse:{n:'Brosse',d:'Nettoie une bande plus large. Elle grandit aussi avec Zouip',v:VLUP.brosse,c:[60,90,140,480,1400,3200,6800,12500],f:(v,k)=>mt(v*k)+' de large'},
 moteur:{n:'Moteur',d:'Roule plus vite',v:VLUP.moteur,c:[60,90,140,500,1450,3300,7000,12800],f:v=>Math.round(v*21)+' km/h'},
 turbo:{n:'Souffle',d:'Attire la saleté et les objets de plus loin',v:VLUP.turbo,c:[60,90,140,460,1350,3100,6600,12200],f:(v,k)=>mt(v*k)+' à la ronde'},
 boost:{n:'Accélérateur',d:'Un coup de vitesse : rattrape ce qui roule et casse les pastèques. Espace, ou le bouton éclair',v:[1.5,1.9,2.3,2.7],c:[70,130,700],f:v=>'vitesse × '+String(v).replace('.',',')},
 machoire:{n:'Mâchoire',d:'Croque plus vite tout ce qui est gros : maisons, immeubles, tours',v:[1,1.35,1.75,2.3],c:[380,1200,2900],f:v=>v>1?'croque × '+String(v).replace('.',','):'croque normalement'},
 estomac:{n:'Grand sac',d:'Chaque bouchée fait grandir Zouip davantage',v:[1,1.15,1.3,1.5],c:[420,1300,3000],f:v=>v>1?'grandit × '+String(v).replace('.',','):'grandit normalement'},
 mop:{n:'Rouleau mouillé',d:'Décolle le jus et tout ce qui colle',v:[1,3,8],c:[80,160],f:v=>v>1?'colle × '+v+' plus vite':'colle lentement'},
 aimant:{n:'Aimant',d:'Attire de loin les trésors électroniques, et ils rapportent plus',v:[0,2,4],c:[90,180],f:v=>v?'trésors + '+v*15+' %':'pas d’aimant'},
 lance:{n:'Lance à eau',d:'Boit plus vite, garde plus d’eau et crache plus loin',v:[1,1.4,1.9,2.5],c:[900,2400,5200],f:v=>'eau × '+String(v).replace('.',',')},
 malin:QUP.malin};
const NOMFR={orange:'Orange',tomate:'Tomate',citron:'Citron',pomme:'Pomme',pasteque:'Pastèque',citrouille:'Citrouille',tranche:'Tranche'};
// --- plans des quartiers. put(genre, x, z, options) ; coordonnées locales
const CITY=[
 {id:'banlieue',n:'Pyjama-les-Bains',s:'Toute la banlieue dort encore',x0:0,z0:0,w:66,d:42,c:.2,r0:.85,r1:1.3,ponts:[[66,21]],
  zones:[['Rue des Oreillers',0,0,66,13.4],['Allée des Pantoufles',0,13.4,66,21],['Allée du Doudou',0,21,66,28.6],['Rue de la Sieste',0,28.6,66,42]],
  // 0 herbe, 1 route, 2 trottoir
  sol:(x,z)=>{const h=(z>9&&z<13||z>29&&z<33)&&x>5&&x<60,v=(x>5&&x<9||x>56&&x<60)&&z>9&&z<33||x>56&&z>18.4&&z<23.6;if(h||v)return 1;return(z>8.3&&z<13.7||z>28.3&&z<33.7)&&x>4.3&&x<60.7||(x>4.3&&x<9.7||x>55.3&&x<60.7)&&z>8.3&&z<33.7||x>60&&z>17.6&&z<24.4?2:0},
  sale:[.3,.12,.2],
  plan(put,R){const X=i=>11.9+i*4.6;[[6,1],[16,-1],[26,1],[36,-1]].forEach(([z,f],r)=>{for(let i=0;i<10;i++){const V=(i*7+r*3)%10===4;put(V?'villa':'maison',X(i),z,{r:f>0?0:Math.PI,row:r,ix:i,f,t:V?0:(i*5+r*2)%4})}});
   [[6,1],[16,-1],[26,1],[36,-1]].forEach(([z,f],r)=>{for(let i=0;i<10;i++){const x=X(i);put('boite',x+1.7,z+f*2.1);if((i+r)%3)put('auto',x-1.75,z+f*1.1,{r:Math.PI/2,t:R(5)|0});if(i<9)put('haie',x+2.3,z-f*2.7,{r:Math.PI/2});const g=['trampo','piscine','cabane','arbre','linge','arbre','cabane'][(i*3+r)%7];put(g,x+(R()-.5)*1.4,z-f*(2.6+R()*.7),{r:g==='linge'?0:R(3)});if((i+r*2)%4===1)put('arbre',x+1.5,z-f*3.2)}});
   for(const z of[8.55,13.45,28.55,33.45])for(let i=0;i<6;i++)put('lampe',12+i*8.6+(z>20?2:0),z);for(const z of[1,41])for(let i=0;i<12;i++)put('arbre',10+i*4.3+R()*1.2,z);for(let i=0;i<9;i++)put('arbre',1.3+(i%2)*1.6,2+i*4.8+(i===4?2:0));
   put('chateau',2.6,20.4);put('kiosque',62.9,8);put('caravane',62.6,34,{r:.5});for(const[x,z]of[[61.4,12],[64.4,12],[61.6,28],[64.4,28.6],[62,3],[64.6,4],[61.6,39],[64.4,38]])put('arbre',x,z);for(const z of[14.6,26.6])put('banc',61.3,z,{r:Math.PI/2});for(const[x,z]of[[3.6,16],[3.4,26]])put('banc',x,z,{r:Math.PI/2});
   for(const u of[.03,.2,.38,.62,.8])put('auto',0,0,{route:u,t:R(5)|0});put('glacier',0,0,{route:.5})},
  // boucle des voitures qui roulent
  route:[[7,11],[58,11],[58,31],[7,31]]},
 {id:'marche',n:'Les Grandes Halles',s:'Les fruits roulent, les pigeons salissent',x0:78,z0:-7,w:70,d:56,c:.25,r0:1.3,r1:1.75,ponts:[[-12,28],[70,28]],
  zones:[['Place des Primeurs',0,0,23,56],['Sous les halles',23,14,47,43],['Boulevard des Fromages',23,0,70,14],['Place aux Pigeons',47,14,70,56],['Quai du Panier',23,43,47,56]],
  sol:(x,z)=>x>22&&x<48&&z>15&&z<42?3:(z>9.5&&z<13.5||z>44&&z<48)&&x>4||(x>4&&x<8&&z>9.5&&z<48)||x<8&&z>25.4&&z<30.6||x>62&&z>25.4&&z<30.6||x>62&&x<66&&z>9.5&&z<48?1:2,
  sale:[.3,.16,.12,.42],
  plan(put,R){const F=['orange','tomate','pasteque','citron','pomme','citrouille'];let n=0;const et=(x,z,r=0)=>put('etal',x,z,{r,fr:F[n++%6]});
   for(let i=0;i<3;i++)put('halle',27+i*8,28.5,{t:i});for(let j=0;j<3;j++)for(let i=0;i<4;i++)et(26.2+i*5.9,23.6+j*4.9);
   for(let i=0;i<10;i++)put('immeuble',5.2+i*6.6,4.6,{t:i%4});for(const[x,z,r]of[[2.3,18,1],[2.3,38,1],[67.6,18,-1],[67.6,38,-1]])put('immeuble',x,z,{r:r*Math.PI/2,t:(z|0)%4});
   for(let j=0;j<4;j++)for(let i=0;i<2;i++){et(12+i*5.2,18.2+j*6.2,0);if(j!==1&&j!==2)et(52.4+i*5.2,18.2+j*6.2,0)}
   put('eglise',55,29.5);put('fontaine',14.6,30.6);for(const[x,z]of[[10.4,30.8],[19.4,30.8],[10.6,15.2],[19.6,15.2],[50,15.6],[60,15.6],[50,42],[60,42]])put('arbre',x,z);
   for(let i=0;i<8;i++)put('parasol',26+i*2.6,51.6+(i%2)*1.6);for(let i=0;i<6;i++)put('caisses',11+(i%3)*4.6,41.4+(i>2?1:0)+R());for(let i=0;i<6;i++)put('caisses',50+R(10),39+R(3));put('kioj',20.6,42.4);put('kioj',49.4,20.6);
   for(let i=0;i<7;i++)put('arbre',10+i*8,54.4);for(let i=0;i<8;i++)put('lampe',10+i*7,49);for(const[x,z]of[[11,13.9],[25,13.9],[39,13.9],[53,13.9]])put('lampe',x,z);
   for(const[x,z,t]of[[14,10.7,0],[33,12.4,1],[52,10.7,2],[30,45,1],[55,47,0]])put('camion',x,z,{t});for(const[x,z]of[[22,12.3],[44,10.7],[17,47],[41,45]])put('auto',x,z,{t:R(5)|0});put('charrette',16.8,35.6,{r:.6});put('charrette',57,20.8,{r:2});put('charrette',21,50.4,{r:.2});
   for(let i=0;i<4;i++)put('banc',12+i*13,52.6);for(let i=0;i<4;i++)put('caisses',64.8+(i%2),50.6+i)}}];
class City{
 constructor(q){this.city=1;this.sd=777;this.src={};this.ev=[];this.t=0;this.bo={};this.bolts=q?q.bolts:0;this.got=Math.floor(q?q.got:0);const l=q?q.lv:{};
  this.lv={brosse:l.brosse||0,moteur:l.moteur||0,turbo:l.turbo||0,boost:l.boost||0,machoire:0,estomac:0,lance:0,mop:l.mop||0,aimant:l.aimant||0,malin:l.malin||0};
  this.x=7;this.z=11;this.a=Math.PI/2;this.vx=this.vz=this.idle=this.sp=this.take=this.dash=this.cd=0;this.def=0;
  this.lots=CITY.map((C,i)=>this.build(C,i));
  // habitants en pyjama : deux par maison, ils sortent quand leur maison est avalée
  this.folk=[];for(const f of this.lots[0].furn)if(f.k==='maison'||f.k==='villa')for(let j=0;j<2;j++)this.folk.push({i:this.folk.length,h:f,j,x:f.x,z:f.z,a:0,st:'dort',p:0,t:0,c:(f.i*3+j*2)%5});
  this.eau=0;this.fruits=[];this.pig=Array.from({length:16},(_,i)=>{const P=this.perch(i);return{i,x:P[0],y:P[1],z:P[2],a:i,st:'perche',t:1+i*.7,vol:0,gras:0,cr:5,p:0,h:0}});
  this.ch=0;this.chT=0;this.lots.forEach(o=>DIST[o.id]?.init?.(this,o));this.grow(1);this.lot=this.lots[0];this.near0();this.x2=typeof Extras==='undefined'?null:new Extras(this);this.scan(1);this.ev.length=0}
 rnd(a=1){this.sd=(this.sd*16807)%2147483647;return this.sd/2147483647*a}
 // un quartier : objets, saleté, bords
 build(C,li){const c=C.c,nx=Math.round(C.w/c),nz=Math.round(C.d/c),n=nx*nz,X=C.x0,Z=C.z0,o={...C,i:li,r:[X,Z,X+C.w,Z+C.d],nx,nz,m:new Float32Array(n),p:li===1||C.colle?new Float32Array(n):null,zi:new Uint8Array(n),sf:new Uint8Array(n),cov:new Int16Array(n).fill(-1),done:0,chg:1,pc:0,hid:0,eat:0,res:0};
  o.zones=C.zones.map(z=>({n:z[0],r:[z[1]+X,z[2]+Z,z[3]+X,z[4]+Z],base:0,all:0,cv:0,left:0,done:0,pc:0,acc:0,in:0}));o.furn=[];
  let sd=99+li*1000;const R=(a=1)=>{sd=(sd*16807)%2147483647;return sd/2147483647*a};
  C.plan((k,x,z,q={})=>{const[w,d,h,v,m,t,need,sol,n]=VK[k],r=q.r||0,sw=Math.abs(Math.sin(r))>.7,W=sw?d:w,D=sw?w:d,f={i:o.furn.length,l:li,k,x:x+X,z:z+Z,w:W,d:D,h,v,m,T:t,need,n,r,t:q.t||0,on:1,p:0,lt:!sol,s:null,...(q.row!==undefined?{row:q.row,ix:q.ix,f:q.f,loose:0,hold:0}:{}),...(q.fr?{fr:q.fr}:{})};
   f.s={x:f.x,z:f.z,w:W,d:D,on:sol,f};if(q.route!==undefined){f.u=q.route;f.dir=f.i%2?1:-1;f.vr=1;f.kx=0;this.road(o,f,0)}f.zn=this.zoneAt(o,f.x,f.z);o.furn.push(f)},R);
  // les halles : quatre poteaux solides par pavillon, on passe dessous
  o.posts=[];for(const f of o.furn)if(f.k==='halle')for(const a of[-1,1])for(const b of[-1,0,1])o.posts.push({x:f.x+a*(f.w/2-.25),z:f.z+b*(f.d/2-.3),w:.4,d:.4,on:1,f});
  o.walls=this.bord(o);
  for(let i=0;i<n;i++){const x=(i%nx+.5)*c,z=(Math.floor(i/nx)+.5)*c;o.zi[i]=this.zoneAt(o,x+X,z+Z);o.sf[i]=C.sol(x,z)}
  for(const f of o.furn)if(f.u===undefined&&f.k!=='halle')this.cells(o,f,i=>{o.cov[i]=f.i});
  DIST[C.id]?.prep?.(this,o);
  // toute la surface est atteignable une fois les gros objets partis ; marge de sécurité le long des quais
  for(let i=0;i<n;i++){const x=(i%nx+.5)*c,z=(Math.floor(i/nx)+.5)*c,b=.35;if(x<b||z<b||x>C.w-b||z>C.d-b)continue;const s=C.sale[o.sf[i]],N=Math.sin(x*.41+Math.sin(z*.33+li)*1.9)*Math.cos(z*.37+Math.sin(x*.29)*1.7)+.35*Math.sin(x*1.5+z)*Math.sin(z*1.3);let v=clamp(N*1.1+s+(o.cov[i]>=0?.45:0),0,1);if(v<.25)v=0;o.m[i]=v;if(v)o.zones[o.zi[i]].base+=v}
  // réserves : la saleté que les fruits et les pigeons feront plus tard est comptée dès le départ
  let M=0;for(const f of o.furn){M+=f.m;if(f.fr)o.res+=FRU[f.fr][2]*this.jus(f.fr)}if(li===1)o.res+=16*5*9;if(o.p)o.p.forEach((v,i)=>{if(v)o.zones[o.zi[i]].base+=v});M+=o.xm||0;o.res0=o.res;o.base=o.zones.reduce((a,z)=>a+z.base,0)+o.res;o.M=M/.7;o.mc=o.M*.3/(o.base-o.res);return o}
 jus(k){return FRU[k][1]?46:7}
 cells(o,f,fn){const c=o.c,a0=Math.max(0,Math.ceil((f.x-f.w/2-o.x0)/c-.5)),a1=Math.min(o.nx-1,Math.floor((f.x+f.w/2-o.x0)/c-.5)),b0=Math.max(0,Math.ceil((f.z-f.d/2-o.z0)/c-.5)),b1=Math.min(o.nz-1,Math.floor((f.z+f.d/2-o.z0)/c-.5));for(let b=b0;b<=b1;b++)for(let a=a0;a<=a1;a++)fn(b*o.nx+a)}
 zoneAt(o,x,z){const i=o.zones.findIndex(q=>x>=q.r[0]&&x<q.r[2]&&z>=q.r[1]&&z<q.r[3]);return i<0?0:i}
 // parapets des quais, ouverts aux ponts ; chaque pont a sa barrière
 bord(o){const W=[],[x0,z0,x1,z1]=o.r,t=1,add=(a,b,c,d,x)=>W.push({x:(a+c)/2,z:(b+d)/2,w:c-a,d:d-b,on:1,...x}),side=(x,s)=>{const P=o.ponts.filter(p=>s<0?p[0]<0:p[0]>0).map(p=>[p[1]+o.z0,(p[2]||VPONT)/2]).sort((a,b)=>a[0]-b[0]);let z=z0-t;for(const[p,l]of P){add(x-(s<0?t:0),z,x+(s<0?0:t),p-l);z=p+l}add(x-(s<0?t:0),z,x+(s<0?0:t),z1+t)};
  add(x0-t,z0-t,x1+t,z0);add(x0-t,z1,x1+t,z1+t);side(x0,-1);side(x1,1);for(const p of o.ponts)if(p[0]>0){const z=p[1]+o.z0,l=(p[2]||VPONT)/2;add(x1,z-l-1,x1+12,z-l);add(x1,z+l,x1+12,z+l+1);o.gate={x:x1+.4,z,w:.8,d:l*2,on:1};W.push(o.gate)}if(!o.gate)o.gate={on:1};return W}
 // --- grandir : la taille suit ce qui a été avalé dans le quartier
 get size(){return this.rad/.19}get K(){return this.rad/.304}
 cur(){return this.lots.find(o=>!o.done)||this.lots[this.lots.length-1]}
 grow(first){const o=this.cur();o.g=o.done?1:Math.min(1,(o.eat+o.dirt0Eat||0)/o.M*this.val('estomac'));const r=o.r0+(o.r1-o.r0)*o.g,old=this.rad||r;this.rad=first?r:Math.max(old,r);if(!this.gr0||Math.abs(this.rad-this.gr0)>.03*this.rad||first)this.gr0=0;const s=Math.floor(this.rad/.1+1e-6);if(this.gs!==undefined&&s>this.gs)this.ev.push({k:'taille',m:Math.round(this.rad*16)});this.gs=s;
  if(!first)for(const k of o.gr=o.gr||[...new Set(o.furn.filter(f=>f.need>.12).map(f=>f.k))]){const f=o.furn.find(f=>f.k===k);if(f&&o.g>=f.need&&!(o.ok||(o.ok={}))[k]){o.ok[k]=1;this.ev.push({k:'assez',w:k})}}}
 val(k){return VUP[k].v[this.lv[k]]*(this.bo[k]||1)}
 lotAt(x,z){let b=this.lots[0],m=1e9;for(const o of this.lots){const d=Math.hypot(Math.max(o.r[0]-x,0,x-o.r[2]),Math.max(o.r[1]-z,0,z-o.r[3]));if(d<m){m=d;b=o}}return b}
 cell(o,x,z){const a=Math.floor((x-o.x0)/o.c),b=Math.floor((z-o.z0)/o.c);return a<0||b<0||a>=o.nx||b>=o.nz?-1:b*o.nx+a}
 at(o,i){return[o.x0+(i%o.nx+.5)*o.c,o.z0+(Math.floor(i/o.nx)+.5)*o.c]}
 // --- grille de déplacement du quartier courant, ponts compris
 raster(o){const s=.4;if(this.go!==o){this.go=o;this.gx0=o.r[0]-14;this.gz0=o.r[1]-1;this.gnx=Math.ceil((o.w+28)/s);this.gnz=Math.ceil((o.d+2)/s);this.g=new Uint8Array(this.gnx*this.gnz)}this.gr0=this.rad;const r=this.rad*(1+(this.marge||0))+.05,g=this.g;g.fill(0);for(let i=0;i<g.length;i++){const[x,z]=this.gp(i);if(!(x>o.r[0]&&x<o.r[2]&&z>o.r[1]&&z<o.r[3]||o.ponts.some(p=>Math.abs(z-o.z0-p[1])<(p[2]||VPONT)/2&&(p[0]<0?x<=o.r[0]:x>=o.r[2]))))g[i]=1}
  for(const w of this.solids(o))if(w.on){const a0=Math.max(0,Math.ceil((w.x-w.w/2-r-this.gx0)/s-.5)),a1=Math.min(this.gnx-1,Math.floor((w.x+w.w/2+r-this.gx0)/s-.5)),b0=Math.max(0,Math.ceil((w.z-w.d/2-r-this.gz0)/s-.5)),b1=Math.min(this.gnz-1,Math.floor((w.z+w.d/2+r-this.gz0)/s-.5));for(let b=b0;b<=b1;b++)for(let a=a0;a<=a1;a++){const dx=Math.max(0,Math.abs(this.gx0+(a+.5)*s-w.x)-w.w/2),dz=Math.max(0,Math.abs(this.gz0+(b+.5)*s-w.z)-w.d/2);if(dx*dx+dz*dz<r*r)g[b*this.gnx+a]=1}}}
 fresh(){const o=this.lot;if(this.go!==o||!this.gr0||Math.abs(this.rad-this.gr0)>.03*this.rad)this.raster(o)}
 gi(x,z){return clamp(Math.floor((z-this.gz0)/.4),0,this.gnz-1)*this.gnx+clamp(Math.floor((x-this.gx0)/.4),0,this.gnx-1)}
 gp(i){return[this.gx0+(i%this.gnx+.5)*.4,this.gz0+(Math.floor(i/this.gnx)+.5)*.4]}
 solids(o){return[...o.walls,...o.posts,...(o.xs||[]),...o.furn.map(f=>f.s),...(o.i?this.lots[o.i-1].walls:[]),...(this.lots[o.i+1]?.walls||[])]}
 near0(){this._S=this.solids(this.lot).filter(s=>s.on)}
 push(o,r){for(let k=0;k<3;k++)for(const s of this._S){if(!s.on)continue;const hx=s.w/2,hz=s.d/2,dx=o.x-s.x,dz=o.z-s.z;if(Math.abs(dx)>hx+r||Math.abs(dz)>hz+r)continue;const cx=clamp(dx,-hx,hx),cz=clamp(dz,-hz,hz),ex=dx-cx,ez=dz-cz,d=Math.hypot(ex,ez);if(d>=r)continue;o.hit=s;if(d>1e-6){o.x+=ex/d*(r-d);o.z+=ez/d*(r-d);o.nx=ex/d;o.nz=ez/d}else if(hx-Math.abs(dx)<hz-Math.abs(dz)){o.nx=Math.sign(dx||1);o.nz=0;o.x=s.x+o.nx*(hx+r)}else{o.nz=Math.sign(dz||1);o.nx=0;o.z=s.z+o.nz*(hz+r)}}}
 bfs(x,z,ok,max=1e9){this.fresh();const n=this.g.length,X=this.gnx;if(!this.pv||this.pv.length<n){this.pv=new Int32Array(n);this.q=new Int32Array(n)}const pv=this.pv,q=this.q;pv.fill(-1);let s=this.gi(x,z);if(this.g[s]){let b=-1,m=1e9;const sx=s%X,sz=Math.floor(s/X);for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){const a=sx+i,c=sz+j;if(a<0||c<0||a>=X||c>=this.gnz)continue;const e=c*X+a;if(!this.g[e]&&i*i+j*j<m){m=i*i+j*j;b=e}}if(b<0)return null;s=b}let h=0,t=0;q[t++]=s;pv[s]=s;while(h<t){const c=q[h++];if(ok(c)){const P=[];let k=c;while(k!==s){P.push(this.gp(k));k=pv[k]}P.reverse();if(!P.length){const o=this.gp(s);if(Math.hypot(o[0]-x,o[1]-z)>.2)P.push(o)}return P}if(h>max)return null;const cx=c%X;for(const d of[1,-1,X,-X]){const e=c+d;if(d===1&&cx===X-1||d===-1&&!cx)continue;if(e>=0&&e<n&&!this.g[e]&&pv[e]<0){pv[e]=c;q[t++]=e}}}return null}
 follow(o,v,dt){const p=o.path;if(!p||!p.length)return false;while(p.length>1&&Math.hypot(p[0][0]-o.x,p[0][1]-o.z)<.45)p.shift();const[x,z]=p[0],d=Math.hypot(x-o.x,z-o.z);if(d<.2){p.shift();return true}this.turn(o,x-o.x,z-o.z,dt);const k=Math.min(d,v*dt)/d;o.x+=(x-o.x)*k;o.z+=(z-o.z)*k;return true}
 turn(o,dx,dz,dt,k=9){const f=Math.atan2(dx,dz);o.a+=Math.atan2(Math.sin(f-o.a),Math.cos(f-o.a))*Math.min(1,dt*k)}
 goal(o,l,zn,far){this.fresh();let b=null;for(let q=0;q<20;q++){const a=this.rnd(6.3),r=2+this.rnd(9),x=o.x+Math.cos(a)*r,z=o.z+Math.sin(a)*r;if(x<l.r[0]+1||x>l.r[2]-1||z<l.r[1]+1||z>l.r[3]-1)continue;const k=this.gi(x,z);if(this.g[k])continue;const d=Math.hypot(x-this.x,z-this.z);if(!b||far&&d>b[1])b=[k,d];if(!far)break}return b&&this.bfs(o.x,o.z,c=>c===b[0],9000)}
 // rien ne s'aspire à travers un bâtiment
 sees(o,w=o.w||0,d=o.d||0){const u=clamp(this.x,o.x-w/2,o.x+w/2),v=clamp(this.z,o.z-d/2,o.z+d/2);const L=this._S.filter(s=>s.on&&s!==o.s);return!crossed(L,this.x,this.z,u,v)}
 // --- pilote auto et robot de test
 seek(){this.fresh();const o=this.lot,mk=this.mk&&this.mk.length===this.g.length?this.mk:(this.mk=new Uint8Array(this.g.length));mk.fill(0);let any=0;const s=.4,pas=o.left>900?3:2,put=(x,z,r)=>{const n=Math.ceil(r/s),q=r>3?pas:1;for(let j=-n;j<=n;j+=q)for(let i=-n;i<=n;i+=q)if((i*i+j*j)*s*s<=r*r)mk[this.gi(x+i*s,z+j*s)]=1;any=1},w=this.val('brosse')*this.K*.42;
  if(!o.done&&!(this.evi&&this.evi.t>this.t)&&DIST[o.id]?.tot?.(this,o,put))any=1;else if(!o.done){const J=o.left>900?3:1;for(let i=0;i<o.m.length;i+=J)if((o.m[i]>=.2||o.p&&o.p[i]>=.2)&&o.cov[i]<0){const[x,z]=this.at(o,i),k=this.gi(x,z);if(!this.g[k]){mk[k]=1;any=1}else if(o.left<900||i%(w>4?29:7)===0)put(x,z,w)}
   const X=DIST[o.id];if(X?.seek?.(this,o,put))any=1;const E=this.rad+.24*this.K;for(const f of o.furn)if(f.on&&o.g>=f.need&&!X?.skip?.(this,o,f)){if(f.k==='halle'){put(f.x,f.z,1.6);continue}const r=E*.96,s=r>3?.8:.4;for(let z=f.z-f.d/2-r;z<=f.z+f.d/2+r;z+=s)for(let x=f.x-f.w/2-r;x<=f.x+f.w/2+r;x+=s)if(Math.hypot(Math.max(0,Math.abs(x-f.x)-f.w/2),Math.max(0,Math.abs(z-f.z)-f.d/2))<r)mk[this.gi(x,z)]=1;any=1}
   for(const b of this.fruits)if(b.on&&b.l===o.i)put(b.x,b.z,this.rad+.3*this.K*(b.gros?.2:1));if(o.i===0)for(const p of this.folk)if(p.st!=='dort'&&p.st!=='sac')put(p.x,p.z,this.rad+.4);if(o.i===1)for(const p of this.pig)if(p.st!=='sac'&&p.y<.4)put(p.x,p.z,this.rad+.4)}
  else{const n=this.lots[o.i+1];if(!n)return null;put(n.r[0]+4,n.z0+n.ponts[0][1],1)}
  if(!any)return null;const V=this.evi&&this.evi.t>this.t?this.evi:null;return this.bfs(this.x,this.z,c=>{if(!mk[c]||this.skip?.get(c)>this.t)return false;if(!V)return true;const p=this.gp(c);return Math.hypot(p[0]-V.x,p[1]-V.z)>6})||V&&this.bfs(this.x,this.z,c=>mk[c])}
 boost(){if(this.cd>0||this.clear)return false;if(DIST[this.lot.id]?.bouton?.(this,this.lot))return true;this.dash=1.1;this.cd=4.2;this.ev.push({k:'dash'});return true}
 step(dt,inp,auto){this.t+=dt;let dx=0,dz=0;if(inp){if(inp.tx!==undefined){dx=inp.tx-this.x;dz=inp.tz-this.z;const d=Math.hypot(dx,dz);if(d<.4)dx=dz=0;else{const k=Math.min(1,d/2)/d;dx*=k;dz*=k}}else{dx=inp.x;dz=inp.z}}
  const act=Math.hypot(dx,dz)>.05;this.idle=act||inp?0:this.idle+dt;this.am=!auto&&!act&&!!this.lv.malin&&this.idle>1&&!this.end;const A=this.am?.25:1;this.cd=Math.max(0,this.cd-dt);this.dash=Math.max(0,this.dash-dt);
  const K=this.K;let v=this.vmax=this.val('moteur')*Math.pow(K,.8)*(this.lot.av||1)*(this.dash>0?this.val('boost'):1);const L=this.lot,c0=this.cell(L,this.x,this.z);this.stk=L.p&&c0>=0&&L.p[c0]>.3;if(this.stk)v*=[.6,.85,1][this.lv.mop];
  if(!act&&(auto||this.am)){v*=.86*A;this.rp=(this.rp||0)-dt;if(!(Math.abs(this.got-(this.eg??-9))<.6)){this.eg=this.got;this.et=this.t}else if(this.t-this.et>9/A){this.et=this.t;this.evi={x:this.x,z:this.z,t:this.t+14/A};this.ap=null}if(!this.ap||!this.ap.length||this.rp<0){this.ap=this.seek();this.rp=.7;const e=this.ap&&(this.ap.length?this.gi(...this.ap[this.ap.length-1]):this.gi(this.x,this.z));if(this.ap&&e===this.lastE&&this.take<.02){if(++this.same>(this.ap.length>8?14:4)){(this.skip||(this.skip=new Map)).set(e,this.t+9);this.same=0}}else this.same=0;this.lastE=e}if(this.ap&&this.ap.length){while(this.ap.length>1&&Math.hypot(this.ap[0][0]-this.x,this.ap[0][1]-this.z)<.5)this.ap.shift();const p=this.ap[0];dx=p[0]-this.x;dz=p[1]-this.z;const d=Math.hypot(dx,dz)||1;if(d<.15)this.ap.shift();else if(d<.35){dx*=.5;dz*=.5}dx/=d;dz/=d}}else this.ap=null;
  const l=Math.hypot(dx,dz);if(l>1){dx/=l;dz/=l}const k=Math.min(1,dt*8);this.vx+=(dx*v-this.vx)*k;this.vz+=(dz*v-this.vz)*k;const px=this.x,pz=this.z,n=Math.ceil(Math.hypot(this.vx,this.vz)*dt/.3)||1;for(let i=0;i<n;i++){this.x+=this.vx*dt/n;this.z+=this.vz*dt/n;this.push(this,this.rad)}
  this.sp=Math.hypot(this.x-px,this.z-pz)/dt;if(this.sp>.4)this.turn(this,this.vx,this.vz,dt,10);
  const N=this.lotAt(this.x,this.z);if(N!==this.lot){this.lot=N;this.ap=null;this.near0()}if(!N.vu&&this.x>N.r[0]-(N.i?1:99)){N.vu=1;this.ev.push({k:'enter',l:N.i})}
  this.clean(dt*A);this.take*=A;this.things(dt*A,dt);if(N.i===0)this.pyjamas(dt);if(N.i===1){this.roule(dt);this.pigeons(dt)}const X=DIST[N.id];if(X){if(auto||this.am)X.auto?.(this,N,dt*A);X.step(this,N,dt,A)}if(this.x2)this.x2.step(dt);if((this.sc=(this.sc||0)+dt)>.25){this.sc=0;this.scan();this.grow()}}
 clean(dt){const o=this.lot,c=o.c,K=this.K,fin=this.fin=this.finish(),hz=this.here(),fz=fin?o.zones[hz]:null;this.ft=fin&&fz===this.fr&&fz.acc>.95?(this.ft||0)+dt:0;this.fr=fz;const w=Math.max(this.val('brosse')*K/2,this.rad*1.12),last=fin&&fz.left<=fz.nc*.01,R=Math.max(w+.2,this.val('turbo')*K*1.15)+(fin?last?70:K*(.5+Math.min(2,Math.max(0,this.ft-6)*.1)):0),n=Math.ceil(R/c),cx=Math.floor((this.x-o.x0)/c),cz=Math.floor((this.z-o.z0)/c),B=this._S.filter(s=>s.on&&(s.w>.45||s.d>.45)&&Math.abs(s.x-this.x)<s.w/2+R&&Math.abs(s.z-this.z)<s.d/2+R),mr=[.9,3,9][this.lv.mop];let g=0,gp=0;
  for(let j=Math.max(-n,-cz);j<=n&&cz+j<o.nz;j++)for(let i=Math.max(-n,-cx);i<=n&&cx+i<o.nx;i++){const d=Math.hypot(i,j)*c;if(d>R)continue;const e=(cz+j)*o.nx+cx+i;if(o.cov[e]>=0)continue;const a=o.m[e],p=o.p?o.p[e]:0;if(!a&&!p)continue;if(last&&d>w+K*2&&o.zi[e]!==hz)continue;if(d>this.rad&&B.length&&!last){const[u,v]=this.at(o,e);if(crossed(B,this.x,this.z,u,v))continue}
   if(a>0){let q=Math.min(a,d<w?dt*15:fin?dt*3.5:dt*.42*(1-(d-w)/(R-w+.01)*.6));if(a-q<=.2)q=a;o.m[e]=a-q;g+=q}if(p>0&&(d<w||fin)){let q=Math.min(p,dt*(d<w?mr:mr*.5));if(p-q<=.2)q=p;o.p[e]=p-q;gp+=q}}
  const s=c*c;this.take=(g+gp)/dt*s*.05;if(g+gp>0){o.eatD=(o.eatD||0)+g+gp;o.dirt0Eat=Math.min(o.M*.3,o.eatD*o.mc);this.gain((g+gp)*s*[.42,.34,.3,.28,.26,.24,.22][o.i]);o.chg=1}}
 gain(v,k='Sol'){v*=this.bo.gain||1;this.bolts+=v;this.got+=v;this.src[k]=(this.src[k]||0)+v}
 // salit en puisant dans une réserve déjà comptée : le pourcentage ne redescend jamais
 soil(o,x,z,r,max,sticky){const c=o.c,n=Math.ceil(r/c),A=sticky?o.p:o.m;let t=0;for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const d=Math.hypot(i,j)*c;if(d>r)continue;const e=this.cell(o,x+i*c,z+j*c);if(e<0||o.cov[e]>=0)continue;const[u,v]=this.at(o,e);if(u<o.r[0]+.35||v<o.r[1]+.35||u>o.r[2]-.35||v>o.r[3]-.35)continue;const q=Math.min(1-A[e],1-d/r*.5,max-t);if(q>0&&A[e]+q>=.25){A[e]+=q;t+=q}}o.res=Math.max(0,o.res-t);o.chg=1;return t}
 road(o,f,ds){const P=o.route,L=P.map((p,i)=>{const q=P[(i+1)%P.length];return Math.hypot(q[0]-p[0],q[1]-p[1])}),T=L.reduce((a,b)=>a+b);f.u=((f.u+ds/T)%1+1)%1;let s=f.u*T,i=0;while(s>L[i]){s-=L[i];i++}const p=P[i],q=P[(i+1)%P.length],k=s/L[i],ux=(q[0]-p[0])/L[i],uz=(q[1]-p[1])/L[i];f.x=o.x0+p[0]+(q[0]-p[0])*k-uz*f.dir*.9;f.z=o.z0+p[1]+(q[1]-p[1])*k+ux*f.dir*.9;f.ta=Math.atan2(-uz*f.dir,ux*f.dir);const g=f.gr||1;f.w=(Math.abs(ux)>.5?.95:.5)*g;f.d=(Math.abs(ux)>.5?.5:.95)*g}
 things(dt,rt){const o=this.lot,K=this.K,X=DIST[o.id];for(const f of o.furn){if(!f.on||X?.skip?.(this,o,f))continue;if(f.loose>0)f.loose-=rt;
   if(f.u!==undefined&&f.p<=0){const d=Math.hypot(f.x-this.x,f.z-this.z);f.kx-=rt;if(d<this.rad+3.2&&f.kx<0){const a=(f.x-this.x)*Math.cos(f.ta||0)-(f.z-this.z)*Math.sin(f.ta||0);if(a<0){f.dir*=-1;f.kx=1.6;this.ev.push({k:'tut',o:f})}}this.road(o,f,f.dir*rt*(d<9?3.6:2.1)*(f.gr||1))}
   const e=Math.hypot(Math.max(0,Math.abs(this.x-f.x)-f.w/2),Math.max(0,Math.abs(this.z-f.z)-f.d/2)),hal=f.k==='halle',big=o.g<f.need,c=!big&&(hal?Math.hypot(f.x-this.x,(f.z-this.z)*.6)<3.4:e<this.rad+(f.lt?Math.max(.55*K,this.val('turbo')*K*.5):.3*K)&&this.sees(f));
   if(big&&!hal){if(e<this.rad+.08&&this.t>(f.no||0)){f.no=this.t+6;this.ev.push({k:'gros',o:f})}continue}
   if(f.p>0||c){const T=f.T*(1+.22*Math.min(4,f.hold||0))*(f.loose>0?.42:1)/(f.need>0?this.val('machoire'):1);f.p+=c||f.p>.4?dt/T:-dt*.8}if(f.p<0)f.p=0;
   if(f.fr&&f.p>.4&&!f.vide){f.vide=1;this.verse(o,f)}if(f.p>=1)this.avale(o,f)}}
 avale(o,f){f.on=0;f.fresh=1;f.p=1;o.eat+=f.m;if(f.s.on){f.s.on=0;this.gr0=0;this.near0()}if(f.k==='halle'){for(const p of o.posts)if(p.f===f)p.on=0;this.gr0=0;this.near0()}if(f.u===undefined&&f.k!=='halle')this.cells(o,f,i=>{if(o.cov[i]===f.i)o.cov[i]=-1});o.chg=1;this.gain(f.v,f.need>0?'Bâtiments':'Objets');this.ap=null;this.ev.push({k:'furn',o:f,v:f.v,l:o.i});
  if(f.row===undefined)return;
  // la file : les voisines sont déracinées un instant, on peut avaler tout le rang d'une traite
  this.ch=this.t-this.chT<5.5&&this.chR===f.row?this.ch+1:1;this.chT=this.t;this.chR=f.row;for(const h of o.furn)if(h.on&&h.row===f.row&&Math.abs(h.ix-f.ix)===1)h.loose=5.5;if(this.ch>1){const v=5*this.ch;this.gain(v,'Files');this.ev.push({k:'file',n:this.ch,v,x:f.x,z:f.z})}
  if(!o.furn.some(h=>h.on&&h.row===f.row))this.ev.push({k:'rang',l:o.i,r:f.row,n:this.ch});
  let n=0;for(const p of this.folk){if(p.h===f&&p.st==='dort'){p.st='crie';p.t=.9+p.j*.25;p.x=f.x+(p.j?.5:-.5);p.z=f.z+f.f*.5;p.a=f.f>0?0:Math.PI}else if(p.tg===f&&p.st==='tient'){p.p=.35;p.st='sac0';n++}}f.hold=0;if(o.i)return;if(n)this.ev.push({k:'grappe',n,x:f.x,z:f.z});else this.ev.push({k:'reveil',x:f.x,z:f.z,i:f.i})}
 // --- les habitants : ils crient, courent retenir la maison voisine, et partent dans le sac avec elle
 pyjamas(dt){const o=this.lots[0],D=p=>Math.hypot(p.x-this.x,p.z-this.z);for(const f of o.furn)if(f.hold)f.hold=0;for(const p of this.folk){if(p.st==='dort'||p.st==='sac')continue;const d=D(p);
   if(p.p>0||p.st==='sac0'||d<this.rad+.32*this.K&&p.st!=='crie'&&this.sees(p)){p.p+=dt*1.9;const k=Math.min(1,dt*(3+p.p*9));p.x+=(this.x-p.x)*k;p.z+=(this.z-p.z)*k;if(p.p>=1){p.st='sac';this.gain(3,'Habitants');this.ev.push({k:'pyj',n:this.folk.filter(q=>q.st==='sac').length,p})}continue}
   if(p.st==='crie'){p.t-=dt;this.turn(p,this.x-p.x,this.z-p.z,dt);if(p.t<0)p.st='court';continue}
   if(p.st==='court'){if(!p.tg||!p.tg.on){const H=o.furn.filter(h=>h.on&&h.row===p.h.row).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x)+.1*(a.i-b.i)*(p.j?1:-1));p.tg=H[0]||null}if(!p.tg){p.st='suit';continue}const t=p.tg,zf=t.z+t.f*(t.d/2+.75),off=((p.i*37)%11/10-.5)*2,X=t.x+off;let gx=X,gz=zf;if(Math.abs(p.z-zf)>.5&&Math.abs(p.x-X)>1.2)gx=p.x;const l=Math.hypot(gx-p.x,gz-p.z);if(l<.12&&Math.abs(p.x-X)<.15)p.st='tient';else if(l>.01){const v=Math.min(l,3.1*dt);this.turn(p,gx-p.x,gz-p.z,dt);p.x+=(gx-p.x)/l*v;p.z+=(gz-p.z)/l*v}}
   if(p.st==='tient'){if(!p.tg.on){p.st='court';p.tg=null;continue}p.tg.hold++;p.a=p.tg.f>0?Math.PI:0}
   if(p.st==='suit'){if(d>this.rad+.2){const v=2.6*dt/d;this.turn(p,this.x-p.x,this.z-p.z,dt);p.x+=(this.x-p.x)*v;p.z+=(this.z-p.z)*v;this.push(p,.2)}}}}
 // --- le marché : un étal bousculé verse ses fruits, ils roulent, rebondissent et font du jus
 verse(o,f){const[r,g,n]=FRU[f.fr];for(let i=0;i<n;i++){const a=Math.atan2(f.x-this.x,f.z-this.z)+(this.rnd()-.5)*4.4,v=(g?3.6:5)+this.rnd(g?2:4.5);this.fruits.push({i:this.fruits.length,l:o.i,k:f.fr,x:f.x+(this.rnd()-.5)*f.w*.8,z:f.z+(this.rnd()-.5)*f.d*.8,vx:Math.sin(a)*v,vz:Math.cos(a)*v,r,gros:g,on:1,p:0,t:0,j:this.jus(f.fr),n:2,cr:0,h:.9,vh:2+this.rnd(2)})}this.ev.push({k:'verse',o:f})}
 casse(o,b){b.on=0;const q=Math.min(b.j-18,this.soil(o,b.x,b.z,1.15,b.j-18,1));for(let i=0;i<5;i++){const a=i*1.257+this.rnd();this.fruits.push({i:this.fruits.length,l:o.i,k:'tranche',de:b.k,x:b.x,z:b.z,vx:Math.cos(a)*(2+this.rnd(3)),vz:Math.sin(a)*(2+this.rnd(3)),r:.24,gros:0,on:1,p:0,t:.4,j:0,n:0,cr:0,h:.3,vh:2.4})}o.res=Math.max(0,o.res-(b.j-q));this.gain(6,'Fruits');this.ev.push({k:'casse',b})}
 roule(dt){const o=this.lots[1],K=this.K;for(const b of this.fruits){if(!b.on||b.l!==o.i)continue;b.t+=dt;const dx=b.x-this.x,dz=b.z-this.z,d=Math.hypot(dx,dz)||.01;
   if(!b.gros&&(b.p>0||b.t>.7&&d<Math.max(this.rad+.4*K,this.val('turbo')*K*.62)&&this.sees(b))){b.p+=dt*3;const k=Math.min(1,dt*(4+b.p*9));b.x-=dx*k;b.z-=dz*k;b.vx=b.vz=0;if(b.p>=1){b.on=0;o.res=Math.max(0,o.res-b.j);this.gain(1.6,'Fruits');this.ev.push({k:'fruit',b})}continue}
   if(b.gros&&d<this.rad+b.r&&b.t>.4){const nx=dx/d,nz=dz/d,vn=(this.vx-b.vx)*nx+(this.vz-b.vz)*nz;b.x=this.x+nx*(this.rad+b.r);b.z=this.z+nz*(this.rad+b.r);b.cr+=dt*.45;if(vn>0){b.vx+=nx*vn*1.5;b.vz+=nz*vn*1.5;if(vn>.6)b.cr+=.07;if(this.dash>0){this.casse(o,b);continue}}}
   const f=Math.exp(-dt*(b.gros?.75:.95));b.vx*=f;b.vz*=f;b.vh-=9*dt;b.h=Math.max(0,b.h+b.vh*dt);if(!b.h&&b.vh<0)b.vh=b.vh<-1.5?-b.vh*.4:0;const sp=Math.hypot(b.vx,b.vz);if(sp<.12){b.vx=b.vz=0;if(b.cr>=1)this.casse(o,b);continue}
   const n=Math.ceil(sp*dt/.25);for(let i=0;i<n;i++){b.x+=b.vx*dt/n;b.z+=b.vz*dt/n;b.hit=null;this.push(b,b.r);for(const[q,s,w]of[['x','vx',0],['z','vz',1]]){const lo=o.r[w]+b.r,hi=o.r[w+2]-b.r;if(b[q]<lo){b[q]=lo;b[s]=Math.abs(b[s])*.6}else if(b[q]>hi){b[q]=hi;b[s]=-Math.abs(b[s])*.6}}if(b.hit){const v=b.vx*b.nx+b.vz*b.nz;if(v<0){b.vx-=1.6*v*b.nx;b.vz-=1.6*v*b.nz;if(-v>1.6&&b.n-->0){const q=this.soil(o,b.x,b.z,b.gros?.6:.42,Math.min(b.j,b.gros?14:3.5),1);b.j-=q}if(b.gros&&(-v>4.2&&b.t>1.2||(b.cr+=.14)>=1)){this.casse(o,b);break}}}}}
  if(this.fruits.length>400)this.fruits=this.fruits.filter(b=>b.on)}
 perch(i){const H=CITY[1].x0+27+(i%3)*8;return[H+((i*13)%7-3)*.9,4.25-(Math.abs(((i*5)%9)-4)*.22),CITY[1].z0+28.5+((i*5)%9-4)*1.2]}
 // --- les pigeons : un, deux, trois, soleil. Ils s'envolent si on bouge pendant qu'ils lèvent la tête
 pigeons(dt){const o=this.lots[1],K=this.K;if(!o.vu)return;const mv=this.sp>this.val('moteur')*Math.pow(K,.8)*.3;for(const p of this.pig){if(p.st==='sac')continue;const d=Math.hypot(p.x-this.x,p.z-this.z);
   if(p.y<.3&&(p.p>0||d<this.rad+.34*K&&this.sees(p))){p.p+=dt*2.4;const k=Math.min(1,dt*(3+p.p*9));p.x+=(this.x-p.x)*k;p.z+=(this.z-p.z)*k;if(p.p>=1){p.st='sac';o.res=Math.max(0,o.res-p.cr*9);p.cr=0;this.gain(12,'Pigeons');this.ev.push({k:'pigeon',n:this.pig.filter(q=>q.st==='sac').length,p})}continue}
   if(p.st==='perche'){p.t-=dt;if(p.t<0||!o.furn.some(f=>f.k==='halle'&&f.on))this.decolle(p,o);continue}
   if(p.st==='vole'){p.u+=dt/p.T;const u=Math.min(1,p.u);p.x=p.x0+(p.gx-p.x0)*u;p.z=p.z0+(p.gz-p.z0)*u;p.y=p.y0+(0-p.y0)*u+Math.sin(u*Math.PI)*3;this.turn(p,p.gx-p.x0,p.gz-p.z0,dt);if(p.cr&&u>.3&&u<.8&&(p.dt=(p.dt||.3)-dt)<0){p.dt=.5;p.cr--;const q=this.soil(o,p.x,p.z,.42,9);o.res=Math.max(0,o.res-(9-q));this.ev.push({k:'fiente',x:p.x,z:p.z,y:p.y})}if(u>=1){p.y=0;p.st='picore';p.t=1.4+this.rnd(1);p.h=0;p.dur=9+this.rnd(8)}continue}
   // au sol
   p.dur-=dt;const fat=p.gras>=3||p.vol>=3||!o.furn.some(f=>f.on);p.fat=fat;p.t-=dt;if(p.t<0){p.h=p.h?0:1;p.t=p.h?.9:1.5+this.rnd(.8);if(!p.h&&this.fruits.length){let b=null,m=3;for(const f of this.fruits)if(f.on&&!f.gros&&!f.p){const e=Math.hypot(f.x-p.x,f.z-p.z);if(e<m){m=e;b=f}}p.b=b}}
   if(!p.h&&p.b&&p.b.on){const e=Math.hypot(p.b.x-p.x,p.b.z-p.z);if(e<.3){p.b.on=0;o.res=Math.max(0,o.res-p.b.j);p.b=null;p.gras++;this.ev.push({k:'gobe',p})}else{this.turn(p,p.b.x-p.x,p.b.z-p.z,dt);p.x+=(p.b.x-p.x)/e*dt*1.3;p.z+=(p.b.z-p.z)/e*dt*1.3}}
   if(fat){if(d<6){const v=.9*dt/d;this.turn(p,p.x-this.x,p.z-this.z,dt);p.x=clamp(p.x-(this.x-p.x)*v,o.r[0]+1,o.r[2]-1);p.z=clamp(p.z-(this.z-p.z)*v,o.r[1]+1,o.r[3]-1);this.push(p,.25)}continue}
   if(p.h&&p.t<.72&&d<this.rad+5.5&&mv||this.dash>0&&d<this.rad+3||p.dur<0&&d>9){if(d<this.rad+5.5){p.vol++;this.ev.push({k:'envol',p})}this.decolle(p,o)}}}
 decolle(p,o){this.fresh();const F=this.fruits.filter(f=>f.on&&!f.gros&&Math.hypot(f.x-this.x,f.z-this.z)>5);let g=null;for(let i=0;i<30&&!g;i++){let x,z;if(F.length&&i<12){const f=F[Math.floor(this.rnd(F.length))];x=f.x+this.rnd()-.5;z=f.z+this.rnd()-.5}else{x=o.x0+9+this.rnd(o.w-18);z=o.z0+14+this.rnd(o.d-19)}if(!this._S.some(s=>s.on&&Math.abs(x-s.x)<s.w/2+.4&&Math.abs(z-s.z)<s.d/2+.4)&&Math.hypot(x-this.x,z-this.z)>6)g=[x,z]}if(!g){p.t=2;if(p.st!=='perche')p.st='picore';return}p.st='vole';p.u=0;p.x0=p.x;p.y0=p.y;p.z0=p.z;p.gx=g[0];p.gz=g[1];p.T=Math.max(1.2,Math.hypot(g[0]-p.x,g[1]-p.z)/7);p.b=null}
 // --- comptes : saleté visible, cachée sous les objets, et à venir (fruits, pigeons), tout est compté dès le départ
 scan(all){let A=0,B=0,H=0;for(const o of this.lots){if(all||o===this.lot){if(!o.nc){o.nc=1;o.zones.forEach((z,i)=>z.nc=o.m.reduce((a,v,j)=>a+(v>0&&o.zi[j]===i?1:0),0))}o.zones.forEach(z=>{z.all=z.cv=z.left=0});for(let i=0;i<o.m.length;i++){let v=o.m[i];if(o.p&&o.p[i])v+=o.p[i];if(!v)continue;const z=o.zones[o.zi[i]];z.all+=v;if(o.cov[i]>=0)z.cv+=v;else z.left++}
    let a=0,h=0;o.zones.forEach((z,i)=>{const fn=o.furn.some(f=>f.on&&f.u===undefined&&f.zn===i);z.pc=z.all?Math.min(.999,clamp(1-z.all/z.base,0,1)):1;z.hid=z.cv/z.base;z.acc=z.left?Math.min(.99,clamp(1-(z.all-z.cv)/(z.base-z.cv+.01),0,1)):1;if(!z.done&&!z.all&&!fn&&!o.done){z.done=1;this.gain(40,'Rues propres');this.ev.push({k:'zone',l:o.i,i,v:40})}a+=z.all;h+=z.cv});
    const T=a+o.res;o.pc=o.done?1:T?Math.min(.999,clamp(1-T/o.base,0,1)):.999;o.hid=h/o.base;o.all=T;o.left=o.zones.reduce((a,z)=>a+z.left,0);
    if(!o.done&&!a&&!o.furn.some(f=>f.on)&&!this.who(o)){o.done=1;o.res=0;o.pc=1;this.gain(250,'Quartiers propres');this.grow();o.gate.on=this.lots[o.i+1]?0:1;this.gr0=0;this.near0();this.ev.push({k:'lot',l:o.i,v:250});if(!this.lots[o.i+1]){this.end=1;this.ev.push({k:'fin'})}}}
   A+=o.all;B+=o.base;H+=o.hid*o.base}this.pc=A?Math.min(.999,1-A/B):1;this.hid=H/B;this.nd=this.lots.filter(o=>o.done).length}
 // ce qui reste à attraper une fois tout avalé
 who(o){return o.i===0?this.folk.filter(p=>p.st!=='sac'&&p.st!=='dort').length:o.i===1?this.pig.filter(p=>p.st!=='sac').length+this.fruits.filter(b=>b.on).length:DIST[o.id]?.who(this,o)||0}
 here(){const o=this.lot,c=this.cell(o,this.x,this.z);return c<0?-1:o.zi[c]}
 finish(){const o=this.lot,h=this.here();if(h<0||o.done)return false;const z=o.zones[h];return z.left>0&&z.acc>.86&&z.cv<z.base*.05}
 // l'objectif du moment ; le pourcentage est toujours celui du quartier entier
 task(){const o=this.lot,t=Math.floor(o.pc*100)+' %',v=o.pc,big=k=>o.furn.filter(f=>f.on&&f.k===k).length;if(o.done){const n=this.lots[o.i+1];return n?this.lots.slice(o.i).every(l=>l.done)?{k:'end',n:o.n+' : propre',v:1,t:''}:{k:'go',n:'Traverse le pont',v:1,t:''}:{k:'end',n:o.n+' : propre à 100 %',v:1,t:''}}
  const XT=DIST[o.id]?.task?.(this,o,v,t);if(XT)return XT;
  const first=o.furn.find(f=>f.on&&f.need>.12&&f.need>o.g),any=o.furn.some(f=>f.on&&f.need>.12&&f.need<=o.g);if(first&&!any)return{k:'up',n:{maison:'Avale autos et arbres pour grandir',immeuble:'Renverse les étals pour grandir'}[first.k]||'Avale tout pour grandir',v:clamp(o.g/first.need,0,.99),t:Math.floor(clamp(o.g/first.need,0,.99)*100)+' %'};
  if(o.i===0){const n=big('maison')+big('villa');if(n)return{k:'furn',n:'Avale les maisons, rang par rang',v,t};if(big('chateau'))return{k:'furn',n:'Avale le château d’eau',v,t}}else{const n=o.furn.filter(f=>f.on&&f.need).length;if(n)return{k:'furn',n:o.i>1?DIST[o.id].gros:big('immeuble')?'Avale les immeubles':'Avale les halles et le clocher',v,t}}
  if(o.furn.some(f=>f.on))return{k:'furn',n:'Avale ce qui reste',v,t};if(o.left)return{k:'dust',i:this.here(),n:'Aspire les derniers restes',v,t};
  if(o.i>1)return DIST[o.id].reste(this,o,v);if(o.i===0){const n=this.folk.filter(p=>p.st==='sac').length;return{k:'own',n:'Ramasse les pyjamas',v:n/this.folk.length,t:n+' sur '+this.folk.length}}const b=this.fruits.filter(b=>b.on).length;if(b)return{k:'own',n:'Attrape les derniers fruits',v,t:'reste '+b};const n=this.pig.filter(p=>p.st==='sac').length;return{k:'own',n:'Attrape les pigeons',v:n/16,t:n+' sur 16'}}
 aim(k=this.task()){const o=this.lot,D=q=>Math.hypot(q.x-this.x,q.z-this.z),best=L=>{let b=null,m=1e9;for(const q of L){const d=D(q)-(q.w?Math.max(q.w,q.d)/2:0);if(d<m){m=d;b=q}}return b&&[b.x,b.z,D(b)]};if(k.k==='go'){const n=this.lots[o.i+1],x=o.r[2]+6,z=n.z0+n.ponts[0][1];return[x,z,Math.hypot(x-this.x,z-this.z)]}if(k.k==='end')return null;if(k.at)return[...k.at,Math.hypot(k.at[0]-this.x,k.at[1]-this.z)];const XA=DIST[o.id];if(o.i>1&&k.k==='own')return best(XA.cibles(this,o));
  if(k.k==='own')return o.i===0?best(this.folk.filter(p=>p.st!=='dort'&&p.st!=='sac')):best(this.fruits.filter(b=>b.on))||best(this.pig.filter(p=>p.st!=='sac'));if(k.k==='up')return best(o.furn.filter(f=>f.on&&f.need<=o.g&&!XA?.skip?.(this,o,f)));if(k.k==='furn')return best(o.furn.filter(f=>f.on&&f.need<=o.g&&!XA?.skip?.(this,o,f)&&(f.need||!o.furn.some(q=>q.on&&q.need&&q.need<=o.g))));
  let b=null,m=1e9;for(let c=0;c<o.m.length;c++)if(o.cov[c]<0&&(o.m[c]||o.p&&o.p[c])){const[x,z]=this.at(o,c),d=(x-this.x)**2+(z-this.z)**2;if(d<m){m=d;b=[x,z]}}return b&&[...b,Math.sqrt(m)]}
 defOk(){return false}canDef(){return false}
 can(k){return this.lv[k]<VUP[k].c.length&&this.bolts>=VUP[k].c[this.lv[k]]}
 buy(k){if(!this.can(k))return false;this.bolts-=VUP[k].c[this.lv[k]++];return true}
 pack(A){return Quarter.prototype.pack.call(this,A)}
 save(){const F=[];for(const b of this.fruits)if(b.on)F.push([b.k,+b.x.toFixed(1),+b.z.toFixed(1),+b.j.toFixed(1),b.de||'']);return{v:1,x:+this.x.toFixed(2),z:+this.z.toFixed(2),bolts:this.bolts,got:this.got,t:this.t,lv:this.lv,src:this.src,end:this.end||0,rad:this.rad,x2:this.x2?.save(),folk:this.folk.map(p=>p.st==='dort'?0:p.st==='sac'?2:1).join(''),pig:this.pig.map(p=>p.st==='sac'?9:Math.min(5,p.cr)).join(''),fr:F,lots:Object.fromEntries(this.lots.map(o=>[o.id,{d:o.done,vu:o.vu||0,e:+(o.eatD||0).toFixed(1),r:o.res,f:o.done?'':o.furn.map(f=>f.on).join(''),m:o.done||!o.vu?'':this.pack(o.m),p:o.p&&!o.done&&o.vu?this.pack(o.p):'',z:o.zones.map(z=>z.done).join(''),q:o.done||!o.vu?undefined:DIST[o.id]?.save?.(this,o),a:o.done||!o.vu?undefined:this.somme(o).map(v=>+v.toFixed(2))}]))}}
 somme(o){const T=o.zones.map(()=>0);for(let c=0;c<o.m.length;c++)T[o.zi[c]]+=o.m[c]+(o.p?o.p[c]:0);return T}
 load(d){for(const k of['x','z','bolts','got','t'])this[k]=d[k];Object.assign(this.lv,d.lv);this.src=d.src||{};const un=(s,A)=>{A.fill(0);let i=0;for(const[,c,n]of s.matchAll(/([A-H])(\d*)/g)){const v=(c.charCodeAt(0)-65)/7;for(let q=+n||1;q--;){A[i]=v;if(i+1<A.length)A[i+1]=v;i+=2}}};
  for(const o of this.lots){const q=d.lots[o.id];if(!q)continue;o.vu=q.vu;o.eatD=q.e;o.dirt0Eat=Math.min(o.M*.3,q.e*o.mc);o.done=q.d;o.res=q.r??o.res;if(q.d){o.m.fill(0);if(o.p)o.p.fill(0);o.cov.fill(-1);o.gate.on=0}else if(q.vu){un(q.m,o.m);if(o.p)un(q.p,o.p)}if(q.d||q.vu)DIST[o.id]?.load?.(this,o,q.q,q.d)
   o.furn.forEach((f,j)=>{if(q.d||q.f[j]==='0'){f.on=0;f.s.on=0;f.vide=1;o.eat+=f.m;for(const p of o.posts)if(p.f===f)p.on=0}});if(q.vu&&!q.d)DIST[o.id]?.apres?.(this,o);for(let c=0;c<o.m.length;c++){if(o.cov[c]>=0&&o.cov[c]<30000&&!o.furn[o.cov[c]].on)o.cov[c]=-1;if(o.m[c]<.2)o.m[c]=0;if(o.p&&o.p[c]<.2)o.p[c]=0}if(q.a){const T=this.somme(o);/* le pourcentage repart exactement d'où il était */for(let c=0;c<o.m.length;c++){const j=o.zi[c],k=T[j]?q.a[j]/T[j]:0;o.m[c]*=k;if(o.p)o.p[c]*=k}}o.zones.forEach((z,j)=>z.done=+q.z[j]||0);o.chg=1}
  this.folk.forEach((p,i)=>{const s=d.folk[i];if(s==='2')p.st='sac';else if(s==='1')p.st='court'});this.pig.forEach((p,i)=>{const s=d.pig[i];if(s==='9')p.st='sac';else if(s!==undefined)p.cr=+s});for(const[k,x,z,j,de]of d.fr||[])this.fruits.push({i:this.fruits.length,l:1,k,de,x,z,vx:0,vz:0,r:FRU[k][0],gros:FRU[k][1],on:1,p:0,t:2,j,n:0,cr:0,h:0,vh:0});
  // un quartier ajouté depuis la sauvegarde : le pont s'ouvre
  this.lots.forEach(o=>{if(o.done)o.gate.on=this.lots[o.i+1]?0:1});this.end=this.lots.every(o=>o.done)?1:0;this.rad=0;this.grow(1);this.rad=Math.max(this.rad,d.rad||0);this.gs=Math.floor(this.rad/.1+1e-6);for(const o of this.lots)for(const k of new Set(o.furn.map(f=>f.k))){const f=o.furn.find(f=>f.k===k);if(f&&(o.g||0)>=f.need)(o.ok||(o.ok={}))[k]=1}this.x2?.load(d.x2);this.lot=this.lotAt(this.x,this.z);this.near0();this.scan(1);this.ev.length=0}
}
if(typeof module!=='undefined')module.exports={City,CITY,VUP,VK};
