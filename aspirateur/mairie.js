// La mairie : le maire conduit LA GRANDE BALAYEUSE. Elle salit, vise, fonce ; quand elle se cogne, elle est sonnée
// et Zouip lui avale une pièce. Sans pièces, le maire court se cacher dans l'hôtel de ville. Plus qu'à l'avaler aussi.
// Réglages faciles à changer
const MAIRIE_R={route:15,fonce:46,     // vitesse en balade, vitesse quand elle fonce
 balade:14,vise:1.5,                   // secondes de balade, secondes où elle vise avant de foncer
 portee:85,                            // distance la plus longue d'un coup
 choc:9,bord:7,touche:4.5,             // secondes sonnée : contre un bâtiment, contre un quai, contre Zouip
 rayon:6.6,recul:58,                   // taille de la machine, force du rebond de Zouip
 piece:62,boulons:140,                 // poids et boulons d'une pièce
 crasse:75,reserve:8000,citerne:900,   // poussière jetée toutes les demi-secondes, en réserve, et quand la citerne éclate
 casse:.4};                            // un bâtiment défoncé se croque en cette part du temps normal
// pièces dans l'ordre : nom, secondes d'aspiration
const PIECES=[['La brosse gauche',2.4],['La brosse droite',2.4],['Les gyrophares',2.4],['Le grand tuyau',2.8],['Le portrait géant',2.8],['La citerne à poussière',3.4],['Les haut-parleurs',3],['Le moteur',3.4],['La cabine du maire',4]];
const CITERNE=5; // rang de la citerne : elle éclate quand on l'arrache
Object.assign(VK,{hotel:[44,20,17,700,90,18,.55,1,'Hôtel de ville'],ministere:[18,14,10,300,40,12,.1,1,'Ministère des Tampons'],impots:[16,12,9,280,34,11,.2,1,'Taxe sur les taxes'],gazette:[15,12,9,240,30,10,.04,1,'La Gazette du maire'],ecole:[20,10,7,260,34,11,.26,1,'École des maires'],caserne:[18,14,7,280,36,12,.32,1,'Garage des balayeuses'],promesses:[18,18,13,360,46,14,.44,1,'Palais des Promesses'],villam:[17,14,10,340,42,13,.38,1,'Villa du maire'],arcm:[16,6,14,320,38,12,.36,1,'Arc de triomphe du maire'],annexe:[12,10,8,180,24,9,.06,1,'Annexe'],statueg:[6,6,17,260,24,9,.14,1,'Statue géante du maire'],tribune:[14,6,5,110,12,4,0,1,'Tribune d’honneur'],
 urne:[2.6,2.6,3.4,60,5,.9,0,0,'Urne'],affiche:[6,.8,6,70,6,1.3,0,1,'Affiche du maire'],buisson:[3.6,3.6,6,44,5,1,0,0,'Buisson en forme de maire'],drapeau:[1.2,1.2,10,30,3,.6,0,0,'Drapeau'],canonc:[4.6,2.6,3.4,80,7,1.3,0,1,'Canon à confettis'],jardin:[5,2,1.8,34,4,.8,0,0,'Jardinière'],benne:[3,1.6,2,60,6,.9,0,0,'Camion-benne'],limo:[3,1.6,2,90,6,.9,0,0,'Limousine du maire'],fanfare:[6,3.4,3.4,80,8,1.3,0,0,'Fanfare municipale'],garde:[2,2,3.6,26,3,.6,0,0,'Garde municipal'],dossiers:[2.4,2.4,3,40,4,.8,0,0,'Dossiers urgents de 1974']});
CITY.push({id:'mairie',n:'Place de la Mairie',s:'Le maire t’attend dans sa Grande Balayeuse',x0:854,z0:-49,w:212,d:140,c:.75,r0:6,r1:7.4,av:.3,ponts:[[-12,70,16]],
 zones:[['Rue des Ministères',0,0,104,60],['Boulevard du Maire',0,60,104,80],['Quartier des Promesses',0,80,104,140],['Jardins de la mairie',104,0,212,58],['Grand-Place',104,58,212,140]],
 route:[[30,31],[92,31],[92,109],[30,109]],
 sol:(x,z)=>z>62&&z<78&&x<112||x<112&&x>24&&(z>25&&z<37||z>103&&z<115)||(x>24&&x<36||x>86&&x<98)&&z>25&&z<115?1:x>112&&z<56?0:3,
 sale:[.36,.14,.14,.16],
 plan(put,R){for(const[k,x,z,t]of[['ministere',12,14],['impots',46,13],['ecole',76,12],['annexe',50,48,0],['gazette',72,49],['caserne',13,96],['promesses',52,94],['annexe',74,92,1],['annexe',14,124,2],['villam',46,128],['annexe',72,127,3],['statueg',12,48],['hotel',158,34],['arcm',130,126],['statueg',188,118,1]])put(k,x,z,{t:t||0});
  for(const[x,z,t]of[[128,62,0],[188,62,1]])put('tribune',x,z,{t});
  for(const[x,z]of[[8,80.5],[42,59.5],[66,80.6],[104,48],[104,92],[150,92],[176,86],[206,72],[118,112],[164,132],[204,134],[90,134],[90,8],[30,8],[60,30]])put('urne',x,z);
  for(const[x,z,t]of[[24,60.6,0],[44,79.6,1],[62,60.6,2],[80,79.6,3],[8,34,1],[30,82,2],[30,133,0],[104,131,3],[104,8,1],[206,104,0]])put('affiche',x,z,{t});
  for(let i=0;i<8;i++)put('buisson',118+i*11.4,53,{t:i%4});for(let i=0;i<8;i++)put('buisson',118+i*11.4,6,{t:(i+2)%4});for(const[x,z]of[[116,20],[116,34],[200,20],[200,34],[207,46],[207,12]])put('buisson',x,z,{t:(x+z|0)%4});
  for(let i=0;i<13;i++){put('drapeau',6+i*8,61.2,{t:i%3});put('drapeau',6+i*8,78.8,{t:(i+1)%3})}for(let i=0;i<7;i++)put('drapeau',208,66+i*11,{t:i%3});
  for(const[x,z,r]of[[116,66,0],[200,66,0],[116,98,0],[200,98,0],[158,120,0]])put('canonc',x,z,{r});
  for(let i=0;i<9;i++)put('jardin',118+i*10,137);for(let i=0;i<6;i++)put('jardin',8+i*18,2.4);for(let i=0;i<6;i++)put('jardin',8+i*18,137.6);for(const[x,z]of[[131,48],[142,48],[174,48],[185,48]])put('jardin',x,z);
  for(const[x,z]of[[142,70],[174,70],[158,104],[60,70],[92,120]])put('fanfare',x,z);
  for(let i=0;i<10;i++)put('garde',137+i*4.7,i%2?58:60.4);for(const[x,z]of[[22,50],[36,48],[24,16],[36,20],[62,14],[62,22],[88,20],[24,92],[24,100],[38,92],[64,100],[86,100],[24,120],[34,124],[60,120],[84,122]])put('garde',x,z);
  for(let i=0;i<18;i++)put('dossiers',[25,34,61,64,88,99,24,36,62,67,83,99,31,56,101,124,150,196][i],[5,14,6,34,6,22,44,56,40,56,40,34,96,110,112,84,112,84][i],{t:i});
  for(let i=0;i<8;i++)put('platane',[100,100,100,100,38,38,84,84][i],[14,40,100,124,22,118,22,118][i]);put('fontaine',158,84);
  for(let i=0;i<6;i++)put(i%2?'limo':'benne',30,31,{route:i/6,t:i})}});
DIST.mairie={gros:'Avale les ministères',
 prep(c,o){for(const f of o.furn)if(f.k==='benne'||f.k==='limo')f.gr=4.2;o.xm=PIECES.length*MAIRIE_R.piece;o.res+=MAIRIE_R.reserve+MAIRIE_R.citerne},
 init(c,o){o.hot=o.furn.find(f=>f.k==='hotel');o.gb={x:o.x0+158,z:o.z0+70,a:-Math.PI/2,st:'dort',t:0,n:0,p:0,v:0,dx:0,dz:0,mg:-9};o.ma={x:0,z:0,st:'cab',a:0,p:0};o.pf=[]},
 // l'hôtel de ville reste fermé tant que la Grande Balayeuse roule
 skip:(c,o,f)=>f.k==='hotel'&&o.ma.st!=='mairie',
 perd(c,o,q){o.res=Math.max(0,o.res-q)},
 seche(c,o,b,t,k){b.st='sonne';b.t=t;b.v=0;b.par=k},
 step(c,o,dt,A){const b=o.gb,K=c.K,M=MAIRIE_R,R=M.rayon,dx=c.x-b.x,dz=c.z-b.z,d=Math.hypot(dx,dz)||.01,D=dt*A;
  for(const q of o.pf)q.t+=dt/.7;if(o.pf.length&&o.pf[0].t>=1)o.pf=o.pf.filter(q=>q.t<1);
  if(o.hot.on&&o.ma.st!=='mairie'&&c.t>(o.no||0)){const h=o.hot;if(Math.hypot(Math.max(0,Math.abs(c.x-h.x)-h.w/2),Math.max(0,Math.abs(c.z-h.z)-h.d/2))<c.rad+.3){o.no=c.t+9;c.ev.push({k:'ferme',o:h})}}
  this.maire(c,o,dt,A);if(b.st==='fini')return;b.t-=dt;b.s=(b.s||0)-dt;
  const tourne=(x,z,k)=>{const f=Math.atan2(x,z);b.a+=Math.atan2(Math.sin(f-b.a),Math.cos(f-b.a))*Math.min(1,dt*k)};
  if(b.st==='dort'){if(c.x>o.r[0]+34){b.st='roule';b.t=3;c.ev.push({k:'grande',b})}return}
  if(b.st==='roule'){if(!b.path||!b.path.length){b.w=(b.w||0)-dt;if(b.w<=0){b.w=.6;let g=null;for(let i=0;i<14&&!g;i++){const x=o.r[0]+12+c.rnd(o.w-24),z=o.r[1]+12+c.rnd(o.d-24),e=Math.hypot(x-c.x,z-c.z);if(e>26&&e<78&&!c.g?.[c.gi(x,z)])g=c.gi(x,z)}b.path=g===null?null:c.bfs(b.x,b.z,q=>q===g)}}
   if(b.path&&b.path.length){let q=b.path[0];while(b.path.length>1&&Math.hypot(q[0]-b.x,q[1]-b.z)<3){b.path.shift();q=b.path[0]}const ex=q[0]-b.x,ez=q[1]-b.z,e=Math.hypot(ex,ez),v=Math.min(e,(M.route+b.n*1.5)*dt);tourne(ex,ez,4);if(e>.01){b.x+=ex/e*v;b.z+=ez/e*v}if(e<1.2)b.path.shift();b.v=1;
    if(b.s<0&&o.res>M.citerne*(b.n<=CITERNE?1:0)+1&&c.t>0){b.s=.5;c.soil(o,b.x-Math.sin(b.a)*7,b.z-Math.cos(b.a)*7,5.5,Math.min(M.crasse,o.res))}}else b.v=0;
   if(b.t<0&&d>18&&d<M.portee&&this.libre(c,b)){b.st='vise';b.t=M.vise;b.path=null;c.ev.push({k:'vise',b})}else if(b.t<-9){b.t=0;b.path=null}this.pousse(c,b,R*.8);return}
  if(b.st==='vise'){b.v=0;if(b.t>.35)tourne(dx,dz,7);if(b.t<=0){b.st='fonce';b.dx=Math.sin(b.a);b.dz=Math.cos(b.a);b.l=0;c.ev.push({k:'fonce',b})}return}
  if(b.st==='fonce'){b.v=2;const n=Math.ceil(M.fonce*dt/.6);for(let i=0;i<n;i++){const s=M.fonce*dt/n;b.x+=b.dx*s;b.z+=b.dz*s;b.l+=s;
     if(Math.hypot(c.x-b.x,c.z-b.z)<c.rad+R*.92){c.vx=b.dx*M.recul;c.vz=b.dz*M.recul;this.seche(c,o,b,M.touche,'zouip');c.ev.push({k:'aie',b});return}
     if(b.x<o.r[0]+R||b.x>o.r[2]-R||b.z<o.r[1]+R||b.z>o.r[3]-R){b.x=clamp(b.x,o.r[0]+R,o.r[2]-R);b.z=clamp(b.z,o.r[1]+R,o.r[3]-R);this.seche(c,o,b,M.bord,'quai');c.ev.push({k:'cogne',b});return}
     for(const f of o.furn){if(!f.on||f.u!==undefined)continue;const e=Math.hypot(Math.max(0,Math.abs(b.x-f.x)-f.w/2),Math.max(0,Math.abs(b.z-f.z)-f.d/2));if(e>R*.8)continue;if(f.need>0){if(!f.cas&&f.k!=='hotel'){f.cas=1;f.need=0;f.T*=M.casse}this.seche(c,o,b,M.choc,'mur');c.ev.push({k:'cogne',b,o:f});return}if(f.s.on&&!f.cas){f.cas=1;f.T*=M.casse;c.ev.push({k:'ecrase',o:f})}}
     if(b.l>M.portee){this.seche(c,o,b,M.touche,'panne');c.ev.push({k:'cogne',b});return}}return}
  // sonnée : Zouip collé à elle lui arrache une pièce ; le temps s'arrête pendant qu'il aspire
  if(b.st==='sonne'){if(d<c.rad+R+.34*K){b.t+=dt;b.p+=D*c.val('machoire')/1.75/PIECES[b.n][1];b.mg=c.t;if(b.p>=1){b.p=0;const i=b.n++;o.eat+=M.piece;c.gain(M.boulons,'Pièces de la Balayeuse');o.pf.push({i,x:b.x,z:b.z,t:0});
      if(i===CITERNE){let q=M.citerne;for(let k=0;k<6;k++){const a=k*1.05,r=9+(k%2)*4;q-=c.soil(o,b.x+Math.sin(a)*r,b.z+Math.cos(a)*r,6,Math.min(q,M.citerne/5))}this.perd(c,o,Math.max(0,q))}
      c.ev.push({k:'piece',b,i,n:b.n,v:M.boulons});if(b.n>=PIECES.length){b.st='fini';o.res=0;o.ma={x:b.x,z:b.z,st:'court',a:0,p:0,t:0};c.ev.push({k:'demonte',b});return}if(b.par==='mur'){b.par='';b.t=Math.max(b.t,4)}else{b.st='roule';b.t=M.balade;b.path=null}}}
   else if(b.t<=0){b.st='roule';b.t=M.balade*.5;b.path=null}}
  this.pousse(c,b,R*.86)},
 // la machine est pleine : on ne passe pas au travers
 pousse(c,b,r){const x=c.x-b.x,z=c.z-b.z,d=Math.hypot(x,z)||.01,m=c.rad+r;if(d<m){c.x+=x/d*(m-d);c.z+=z/d*(m-d);c.push(c,c.rad)}},
 libre:(c,b)=>!crossed(c._S.filter(s=>s.on&&s.f&&s.f.need>0),b.x,b.z,c.x,c.z)||c.rnd()<.02,
 // le maire à pied, tout petit, court se cacher
 maire(c,o,dt,A){const m=o.ma,h=o.hot;if(m.st!=='court')return;m.t+=dt;const gx=h.x,gz=h.z+h.d/2+1.5;if(!m.path){m.path=[];if(!(m.z<h.z+h.d/2+6&&Math.abs(m.x-h.x)<h.w/2+8))m.path=c.bfs(m.x,m.z,q=>{const p=c.gp(q);return Math.hypot(p[0]-gx,p[1]-gz-c.rad)<3})||[]}const q=m.path[0]||[gx,gz],x=q[0]-m.x,z=q[1]-m.z,d=Math.hypot(x,z);m.a=Math.atan2(x,z);if(m.path.length?d<2:d<1){if(m.path.length)m.path.shift();else{m.st='mairie';c.ap=null;c.ev.push({k:'cache',o:h})}return}const v=Math.min(d,26*dt);m.x+=x/d*v;m.z+=z/d*v;if(m.t>14){m.st='mairie';c.ev.push({k:'cache',o:h})}},
 bouton:()=>false,
 tot(c,o,put){const b=o.gb;if(b.st!=='sonne')return 0;put(b.x,b.z,c.rad*.9);put(b.x,b.z,c.rad+MAIRIE_R.rayon);return 1},
 seek:()=>0,
 who:(c,o)=>(o.gb.st!=='fini'?1:0)+(o.ma.st==='court'?1:0),
 task(c,o,v,t){const b=o.gb,n=PIECES.length;if(b.st==='sonne')return{k:'gb',n:'Sonnée : colle-toi à elle !',v:b.p,t:b.n+' sur '+n,at:[b.x,b.z]};if(b.st==='vise'||b.st==='fonce')return{k:'gb',n:'Attention, elle fonce !',v:b.n/n,t:b.n+' sur '+n,at:[b.x,b.z]};
  if(o.ma.st==='court')return{k:'own',n:'Le maire s’enfuit !',v,t,at:[o.ma.x,o.ma.z]};
  if(o.ma.st==='mairie'&&o.hot.on&&o.g>=o.hot.need)return{k:'furn',n:'Avale la mairie et le maire',v,t,at:[o.hot.x,o.hot.z]};
  if(b.st==='roule'&&!o.furn.some(f=>f.on&&f!==o.hot))return{k:'gb',n:'Démonte la Grande Balayeuse',v:b.n/n,t:b.n+' sur '+n,at:[b.x,b.z]};return null},
 cibles:(c,o)=>o.gb.st!=='fini'&&o.gb.st!=='dort'?[o.gb]:o.ma.st==='court'?[o.ma]:[],
 reste:(c,o,v)=>({k:'gb',n:'Démonte la Grande Balayeuse',v:o.gb.n/PIECES.length,t:o.gb.n+' sur '+PIECES.length}),
 save:(c,o)=>({n:o.gb.n,p:+o.gb.p.toFixed(2),r:o.gb.st==='dort'?0:1,x:+o.gb.x.toFixed(1),z:+o.gb.z.toFixed(1),k:o.furn.filter(f=>f.on&&f.cas).map(f=>f.i)}),
 load(c,o,q,fini){const b=o.gb;if(fini){b.st='fini';b.n=PIECES.length;o.ma.st='sac';o.eat+=o.xm;return}if(!q)return;b.n=q.n;b.p=q.p;b.x=q.x;b.z=q.z;o.eat+=q.n*MAIRIE_R.piece;if(q.r){b.st='roule';b.t=3}if(b.n>=PIECES.length){b.st='fini';o.ma.st=o.hot.on?'mairie':'sac'}for(const i of q.k||[]){const f=o.furn[i];f.cas=1;f.need=0;f.T*=MAIRIE_R.casse}}};
