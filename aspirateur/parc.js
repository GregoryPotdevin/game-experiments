// Le parc et le zoo : on croque les câbles, la grande roue se décroche, on la pousse et elle démolit ce qui est trop gros.
// Au zoo, une clôture avalée libère les animaux, et chaque espèce a son caractère.
// Réglages faciles à changer
const PARC_R={elan:1.25,    // vitesse donnée à la roue quand on la pousse, en part de celle de Zouip
 frein:.16,                 // ralentissement de la roue par seconde
 casse:.35,                 // un bâtiment démoli se croque en cette part du temps normal
 poids:3,                   // ce que pèse un animal pour grandir
 fatigue:.13,               // un animal poursuivi se fatigue de cette part chaque seconde
 vol:40,                    // boulons chipés par un singe
 poudre:110};               // poussière que chaque éléphant peut souffler
Object.assign(VK,{
 roue:[5,5,19,520,80,9,.9,1,'La Grande Roue'],cable:[1,1,2.4,40,3,1,0,0,'Câble de la roue'],cirque:[16,14,12,460,90,11,.84,1,'Chapiteau'],manege:[7,7,6,170,24,5,.3,1,'Manège'],tasses:[7,7,2.6,140,18,4,.2,1,'Tasses folles'],tampon:[11,8,4,190,28,5.5,.36,1,'Autos tamponneuses'],pirate:[8,4,8,200,30,6,.44,1,'Bateau pirate'],chute:[4,4,19,260,40,8,.62,1,'Tour de la Grande Frousse'],huit:[7,3.4,8,95,16,3.2,.5,1,'Montagnes russes'],gonfle:[7,6,5,120,14,3,.14,1,'Château gonflable'],
 stand:[3.4,2.2,3,45,6,1.3,.05,1,'Stand de tir'],barbe:[2.4,2.2,3,40,5,1.1,.03,1,'Barbe à papa'],ballon:[1,1,3.4,16,1.4,.5,0,0,'Ballons'],portail:[3,3,7,120,16,4,.24,1,'Tour de l’entrée'],
 cloture:[6.4,.5,1.8,16,2,.7,0,1,'Clôture'],clotv:[.5,5.9,1.8,16,2,.7,0,1,'Clôture'],rocher:[5,4,3.4,70,12,2.6,.1,1,'Rocher'],voliere:[9,9,8,220,34,6,.56,1,'Volière'],aqua:[12,8,6,240,40,7,.66,1,'Aquarium'],hutte:[4,3.4,3.4,60,9,2.2,.08,1,'Hutte'],mare:[6,4.4,.2,24,4,1,0,0,'Mare'],palmier:[1.6,1.6,4,14,2,.5,0,0,'Palmier'],glace:[2,1.2,2.2,24,3,.7,0,0,'Glaces'],poub:[.8,.8,1.1,8,.8,.3,0,0,'Poubelle'],peluche:[1.2,1.2,1.4,18,1.2,.4,0,0,'Peluche géante']});
// enclos : coin, espèce, nombre
const ENCLOS=[[104,8,'elephant',3],[142,8,'girafe',3],[104,32,'singe',6],[142,32,'lion',3],[104,70,'pingouin',9],[142,70,'kangourou',5],[104,94,'flamant',7],[142,94,'tortue',3]];
const BETE={elephant:{n:'éléphant',v:.34,r:1.5,g:90},girafe:{n:'girafe',v:.5,r:1.2,g:90,need:.3},singe:{n:'singe',v:.8,r:.7,g:50},lion:{n:'lion',v:.45,r:1.1,g:80},pingouin:{n:'pingouin',v:.62,r:.55,g:30},kangourou:{n:'kangourou',v:.72,r:.9,g:55},flamant:{n:'flamant rose',v:.4,r:.6,g:35},tortue:{n:'tortue',v:.05,r:1,g:70}};
CITY.push({id:'parc',n:'Froussard-Land',s:'Décroche la roue, libère les animaux',x0:408,z0:-39,w:176,d:120,c:.55,r0:3.2,r1:4.2,av:.72,colle:1,ponts:[[-12,60,11],[176,60,14]],
 zones:[['Manèges du Haut',0,0,98,48],['Allée des Ballons',0,48,176,72],['Manèges du Bas',0,72,98,120],['Zoo des Grands',98,0,176,48],['Zoo des Drôles',98,72,176,120]],
 sol:(x,z)=>z>54&&z<66?1:ENCLOS.some(([a,b])=>x>a&&x<a+26&&z>b&&z<b+18)?0:x>98?2:2,
 sale:[.42,.16,.16],
 plan(put,R){put('roue',52,31);for(const[a,b]of[[-7,-5],[7,-5],[-7,5],[7,5]])put('cable',52+a,31+b);
  for(let i=0;i<11;i++)put('huit',10+i*7,7,{row:0,ix:i,f:1,t:i});for(let i=0;i<6;i++)put('huit',9+i*7,112.4,{row:1,ix:i,f:1,t:i+2});
  put('cirque',24,90);put('manege',20,28,{t:0});put('manege',80,84,{t:1});put('tasses',36,40.6);put('tasses',62,107);put('tampon',80,42);put('tampon',56,79.4);put('pirate',28,18.6);put('pirate',80,103);put('chute',84,24);put('chute',50,96);put('gonfle',68,18.6);put('gonfle',88,113,{t:1});put('gonfle',8,40);
  for(const z of[50.6,69.6])for(let i=0;i<9;i++)put(i%2?'barbe':'stand',12+i*9.6+(z>60?3:0),z,{r:z>60?Math.PI:0,t:i%4});put('portail',5,50);put('portail',5,70);
  ENCLOS.forEach(([a,b,k],e)=>{for(let i=0;i<4;i++)for(const s of[0,18])put('cloture',a+3.25+i*6.5,b+s,{t:e});for(let i=0;i<3;i++)for(const s of[0,26])put('clotv',a+s,b+3+i*6,{t:e})});
  put('rocher',117,40);put('rocher',155,40);put('rocher',118,78);put('hutte',110,14);put('hutte',162,14.6);put('hutte',148,77);put('hutte',162,99);put('mare',122,20);put('mare',112,82);put('mare',123.4,106);put('mare',154,106);put('voliere',112,102.6);put('aqua',136,112,{r:Math.PI/2});
  for(const[x,z]of[[108,22],[126,12],[146,12],[158,22],[146,46],[164,36],[126,36],[108,46],[108,74],[126,74],[126,84],[146,84],[164,74],[164,84],[124,98],[100.4,112],[148,98],[160,108],[100,30],[136.8,30],[100,92],[136.8,92],[100.4,4],[137,4.4]])put('palmier',x,z);
  for(let i=0;i<14;i++)put('ballon',16+i*11.4,i%2?56.4:63.6,{t:i});for(let i=0;i<10;i++)put('glace',[10,44,66,92,100,136,172,40,72,137][i],[22,22,30,14,51,50.6,51,72.6,72.6,69.4][i],{r:0,t:i%3});for(let i=0;i<22;i++)put('poub',i<11?10+i*15.6:14+(i-11)*15.6,i<11?53:67);for(let i=0;i<16;i++)put('banc',i<8?17+i*20:27+(i-8)*18,i<8?51.4:67.2);
  for(let i=0;i<12;i++)put('peluche',[14,28,44,62,74,90,16,38,66,92,70,40][i],[36,33,14,40,34,36,79,82,90,92,86,104][i],{t:i%4});
  for(let i=0;i<20;i++)put('arbre',5+i*8.8,i%2?2:118);for(let i=0;i<9;i++){put('arbre',2.4,[6,14,24,32,78,86,96,104,112][i]);put('arbre',173.8,[6,14,44,50.4,70,78,86,96,108][i])}for(let i=0;i<14;i++)put('voyag',12+i*12,[58,62.4,60.4][i%3],{t:i,r:R(6)});for(let i=0;i<12;i++)put('caisses',[13,14,45,46,70,71,96,97,98,99,136,137][i],[60,61,86,87.4,96,97.2,30,31.4,80,81,62,63][i])}});
DIST.parc={gros:'Avale les manèges et le chapiteau',
 prep(c,o){o.xm=ENCLOS.reduce((a,e)=>a+e[3],0)*PARC_R.poids;o.res+=3*PARC_R.poudre;const r=o.roue=o.furn.find(f=>f.k==='roue');c.cells(o,r,i=>{if(o.cov[i]===r.i)o.cov[i]=-1});
  // barbe à papa renversée
  for(const[x,z,q]of[[22,56,2.8],[44,62,3],[66,56,2.6],[88,64,2.6],[112,60,3],[150,58,3],[36,30,2.4],[66,46,2.4],[14,76,2.6],[44,76,2.4],[72,94,2.6],[34,106,2.6],[137,40,2.4],[137,80,2.6],[100,104,2.6]])for(let i=0;i<o.p.length;i++){if(o.cov[i]>=0)continue;const u=(i%o.nx+.5)*o.c,v=(Math.floor(i/o.nx)+.5)*o.c,e=Math.hypot(u-x,(v-z)*1.2)/(q*(1+.2*Math.sin(Math.atan2(v-z,u-x)*6+x)));if(e<1)o.p[i]=Math.min(1,.45+(1-e)*1.2)}},
 init(c,o){o.betes=[];ENCLOS.forEach(([a,b,k,n],e)=>{for(let i=0;i<n;i++)o.betes.push({i:o.betes.length,e,k,x:o.x0+a+5+(i%4)*5.2+(e%2),z:o.z0+b+5+Math.floor(i/4)*4.4+(i%2)*1.6,a:i*1.7,st:'cage',p:0,t:i*.4,h:0,vh:0,cx:o.x0+a+13,cz:o.z0+b+9})});o.ro={vx:0,vz:0,a:0,u:0,libre:0}},
 cables:o=>o.furn.filter(f=>f.on&&f.k==='cable').length,
 skip(c,o,f){return f.k==='roue'&&!o.ro.libre},
 mange(c,o,b){b.st='sac';o.eat+=PARC_R.poids;const B=BETE[b.k],v=B.g+(b.vole||0);c.gain(v,'Animaux');c.ev.push({k:'animal',b,v,n:o.betes.filter(q=>q.st==='sac').length,m:o.betes.filter(q=>q.k===b.k&&q.st!=='sac').length})},
 step(c,o,dt,A){const K=c.K,V=c.val('moteur')*Math.pow(K,.8)*(o.av||1)*A,R=o.roue,q=o.ro;
  // --- la grande roue
  if(R.on&&!q.libre&&!this.cables(o)){q.libre=1;q.vx=V*.9;c.ev.push({k:'decroche',o:R});c.gr0=0}
  if(R.on&&q.libre&&R.p<=0){const dx=R.x-c.x,dz=R.z-c.z,d=Math.hypot(dx,dz)||1;if(o.g<R.need&&d<c.rad+2.9&&c.vx*dx+c.vz*dz>0){const s=Math.max(V*PARC_R.elan*(c.dash>0?1.7:1),Math.hypot(q.vx,q.vz));q.vx=dx/d*s;q.vz=dz/d*s;if(c.t>(q.no||0)){q.no=c.t+1.2;c.ev.push({k:'pousse',o:R})}}
   const s=Math.hypot(q.vx,q.vz);if(s>.3){const n=Math.ceil(s*dt/.5);for(let k=0;k<n;k++){R.x+=q.vx*dt/n;R.z+=q.vz*dt/n;let hit=null;for(const f of o.furn){if(!f.on||f===R||f.p>0||Math.abs(f.x-R.x)>f.w/2+2.2||Math.abs(f.z-R.z)>f.d/2+2.2)continue;if(f.need>.02&&!f.cas){hit=f;break}if(!f.need&&f.s.on){f.cas=1;c.avale(o,f)}}
      if(hit){hit.cas=1;hit.T*=PARC_R.casse;hit.need=0;const nx=Math.abs(hit.x-R.x)/hit.w>Math.abs(hit.z-R.z)/hit.d;if(nx)q.vx=-q.vx*.75;else q.vz=-q.vz*.75;R.x+=Math.sign(R.x-hit.x)*(nx?.6:0);R.z+=Math.sign(R.z-hit.z)*(nx?0:.6);c.gain(30,'Démolition');c.ev.push({k:'demoli',o:hit,n:o.furn.filter(f=>f.cas&&f.T).length})}
      if(R.x<o.r[0]+3.4||R.x>o.r[2]-3.4){R.x=clamp(R.x,o.r[0]+3.4,o.r[2]-3.4);q.vx*=-.8}if(R.z<o.r[1]+3.4||R.z>o.r[3]-3.4){R.z=clamp(R.z,o.r[1]+3.4,o.r[3]-3.4);q.vz*=-.8}}
     q.u+=s*dt/9;const w=Math.exp(-dt*PARC_R.frein);q.vx*=w;q.vz*=w;if(s<1.2){q.vx*=1-dt*2;q.vz*=1-dt*2}const t=Math.atan2(q.vx,q.vz);q.a+=Math.atan2(Math.sin(t-q.a),Math.cos(t-q.a))*Math.min(1,dt*5);R.s.x=R.x;R.s.z=R.z;R.zn=c.zoneAt(o,R.x,R.z);if((q.rt=(q.rt||0)-dt)<0){q.rt=.4;c.gr0=0}c.push(c,c.rad)}}
  // --- les animaux
  for(const b of o.betes){if(b.st==='sac')continue;const B=BETE[b.k],dx=b.x-c.x,dz=b.z-c.z,d=Math.hypot(dx,dz)||1;b.t-=dt;
   if(b.st==='cage'){if(o.furn.some(f=>!f.on&&(f.k==='cloture'||f.k==='clotv')&&f.t===b.e)){if(!o['ev'+b.e]){o['ev'+b.e]=1;c.ev.push({k:'evade',b,e:b.e,n:ENCLOS[b.e][3]})}b.st='libre';b.t=.3+b.i%5*.2}else{if(b.t<0){b.t=2+c.rnd(3);b.a=Math.atan2(b.cx-b.x,b.cz-b.z)+c.rnd(3)-1.5}if(b.t>1.6&&b.k!=='flamant'){b.x=clamp(b.x+Math.sin(b.a)*dt*.7,b.cx-10,b.cx+10);b.z=clamp(b.z+Math.cos(b.a)*dt*.7,b.cz-6,b.cz+6)}continue}}
   const ok=!(B.need&&o.g<B.need),pres=d<c.rad+B.r+.24*K;
   if(b.p>0||pres&&ok&&b.h<1&&c.sees(b)){if(b.k==='singe'&&!b.p&&!b.vole&&!b.sv&&c.bolts>=PARC_R.vol){b.sv=1;b.vole=PARC_R.vol;c.bolts-=b.vole;b.t=2.6;b.rap=3;c.ev.push({k:'chipe',b});b.x+=dx/d*2;b.z+=dz/d*2;continue}
    if(b.rap>0){}else{b.p+=dt*1.7;const k=Math.min(1,dt*(2+b.p*8));b.x-=dx*k;b.z-=dz*k;if(b.p>=1)this.mange(c,o,b);continue}}
   if(b.rap>0)b.rap-=dt;
   if(pres&&!ok&&c.t>(b.no||0)){b.no=c.t+7;c.ev.push({k:'haute',b})}
   let v=0,a=b.a;const peur=d<c.rad+9;
   b.las=clamp((b.las||0)+(peur?dt*A:-dt*.12),0,8);if(peur){a=Math.atan2(dx,dz);v=B.v*Math.max(.25,1-b.las*PARC_R.fatigue);if(b.rap>0)v=1.15;
    if(b.k==='elephant'&&b.t<0&&o.res>0){b.t=4.5;c.soil(o,c.x-dx/d*0,c.z,c.rad+1.5,26);c.ev.push({k:'trompe',b})}
    if(b.k==='lion'){v=.12;if(b.t<0&&d<c.rad+5){b.t=6;c.vx-=dx/d*V*2.2;c.vz-=dz/d*V*2.2;c.ev.push({k:'rugit',b})}}
    if(b.k==='flamant'&&b.h<=0&&b.t<0&&d<c.rad+4&&b.las<5&&(b.vo||0)<2){b.vo=(b.vo||0)+1;b.vol=2.2;b.t=5}
   }else if(b.t<0){b.t=1.5+c.rnd(3);b.a=a=c.rnd(6.3);b.va=c.rnd(1)<.5?0:B.v*.4}else v=b.va||0;
   if(b.vol>0){b.vol-=dt;b.h=Math.min(3,b.h+dt*4);v=.95}else if(b.k==='kangourou'){if(b.h<=0&&v>.1){b.vh=6;b.h=.01}if(b.h>0){b.vh-=13*dt;b.h=Math.max(0,b.h+b.vh*dt);v=v*1.3}}else b.h=Math.max(0,b.h-dt*2.4);
   if(v){// évite les bords : glisse le long, puis tourne
    const m=3;if(b.x<o.r[0]+m&&Math.sin(a)<0||b.x>o.r[2]-m&&Math.sin(a)>0)a=Math.cos(a)>0?.25*Math.sign(-Math.sin(a)):Math.PI-.25*Math.sign(-Math.sin(a));if(b.z<o.r[1]+m&&Math.cos(a)<0||b.z>o.r[3]-m&&Math.cos(a)>0)a=Math.sin(a)>0?Math.PI/2:-Math.PI/2;
    b.a+=Math.atan2(Math.sin(a-b.a),Math.cos(a-b.a))*Math.min(1,dt*6);b.x+=Math.sin(b.a)*v*V*dt;b.z+=Math.cos(b.a)*v*V*dt;b.x=clamp(b.x,o.r[0]+3,o.r[2]-3);b.z=clamp(b.z,o.r[1]+3,o.r[3]-3);if(b.h<.5)c.push(b,Math.min(1,B.r*.8))}b.v=v}
  if(!o.betes.some(b=>b.k==='elephant'&&b.st!=='sac'))o.res=0},
 tot(c,o,put){let any=0;if(o.pc>.1)for(const f of o.furn)if(f.on&&f.k==='cable'){put(f.x,f.z,c.rad*.5+.8);any=1}return any},
 seek(c,o,put){let any=0;for(const b of o.betes)if(b.st==='libre'&&!(BETE[b.k].need>o.g)){put(b.x+Math.sin(b.a)*(b.v||0)*2,b.z+Math.cos(b.a)*(b.v||0)*2,c.rad*.95+.8);any=1}return any},
 who:(c,o)=>o.betes.filter(b=>b.st!=='sac').length,
 task(c,o,v,t){const n=this.cables(o);if(n&&o.pc>.04){const f=o.furn.filter(f=>f.on&&f.k==='cable').sort((a,b)=>Math.hypot(a.x-c.x,a.z-c.z)-Math.hypot(b.x-c.x,b.z-c.z))[0];return{k:'roue',n:'Croque les câbles de la roue',v,t:t,at:[f.x,f.z]}}
  if(o.roue.on&&o.ro.libre&&o.g<.5&&o.furn.some(f=>f.on&&f.need>o.g))return{k:'roue',n:'Pousse la roue, elle casse tout',v,t,at:[o.roue.x,o.roue.z]};
  const L=o.betes.filter(b=>b.st==='libre'&&!(BETE[b.k].need>o.g));if(L.length>3||L.length&&!o.furn.some(f=>f.on)){const D=b=>Math.hypot(b.x-c.x,b.z-c.z),b=L.reduce((a,q)=>D(q)<D(a)?q:a);const N=o.betes.length,m=N-L.length;return{k:'bete',n:'Rattrape les animaux',v:o.pc>.98?m/N:v,t:o.pc>.98?m+' sur '+N:t,at:[b.x,b.z]}}return null},
 cibles:(c,o)=>o.betes.filter(b=>b.st==='libre'),
 reste(c,o){const n=o.betes.filter(b=>b.st==='sac').length;return{k:'bete',n:'Rattrape les animaux',v:n/o.betes.length,t:n+' sur '+o.betes.length}},
 save:(c,o)=>({b:o.betes.map(b=>b.st==='sac'?2:b.st==='libre'?1:0).join(''),r:[+o.roue.x.toFixed(1),+o.roue.z.toFixed(1),o.ro.libre],k:o.furn.filter(f=>f.on&&f.cas).map(f=>f.i)}),
 load(c,o,q,fini){if(fini){o.betes.forEach(b=>b.st='sac');o.eat+=o.xm;return}if(!q)return;o.betes.forEach((b,i)=>{const s=+q.b[i];if(s===2){b.st='sac';o.eat+=PARC_R.poids}else if(s===1){b.st='libre';o['ev'+b.e]=1}});const R=o.roue;R.x=R.s.x=q.r[0];R.z=R.s.z=q.r[1];o.ro.libre=q.r[2];for(const i of q.k||[]){const f=o.furn[i];f.cas=1;f.need=0;f.T*=PARC_R.casse}}};
