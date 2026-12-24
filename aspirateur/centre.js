// Le centre : on croque les tours par le bas, un étage à la fois. La tour descend d'un cran et penche à l'opposé de Zouip ;
// trop penchée, elle tombe, casse ce qui est dessous et fait basculer les tours voisines comme des dominos.
// Réglages faciles à changer
const CENTRE_R={H:2.3,       // hauteur d'un étage
 vite:.42,                     // vitesse de croque des étages
 pencher:1,                  // de combien la tour penche à chaque étage croqué
 redresse:.1,                // de combien elle se redresse par seconde
 chute:1.25,                 // durée de la chute, en secondes
 poids:4,                    // ce que pèse un étage pour grandir
 crasse:7,                   // poussière cachée dans chaque étage
 casse:.35,                  // un bâtiment écrasé se croque en cette part du temps normal
 bonus:80,helico:2,tracts:9,papier:55, // hélicoptères du maire, largages de tracts, poussière par largage
 pose:9};                    // bonus d'une tour mangée sans tomber ; secondes posé sur un toit
// tours : largeur, étages, faim nécessaire, secondes par étage, boulons par étage, étages croqués d'affilée avant la chute
const TOURS={tbri:[10,5,0,.62,18,3,'Immeuble de bureaux'],tver:[12,8,.16,.8,26,4,'Tour de verre'],tor:[13,11,.4,1,36,5,'Gratte-ciel'],tfus:[16,16,.72,1.15,50,6,'La Tour Pointue']};
for(const k in TOURS){const[w,n,need,,,,nom]=TOURS[k];VK[k]=[w,w,n*CENTRE_R.H,40,4,3,need,1,nom]}
Object.assign(VK,{opera:[18,13,8,300,46,9,.6,1,'Opéra'],musee:[18,12,6,240,36,8,.46,1,'Musée du Bouton'],banque:[12,10,5,170,22,5,.1,1,'Banque'],cinema:[13,11,6,180,24,5.4,.18,1,'Cinéma'],magasin:[14,10,6.4,210,28,6,.3,1,'Grand magasin'],fontaine:[9,9,3.4,120,16,4,.06,1,'Fontaine'],
 statue:[2.6,2.6,5,60,7,1.6,0,1,'Statue du maire'],metro:[4.4,2.6,2,50,6,1.3,0,1,'Bouche de métro'],journaux:[2.4,2.4,3,34,4,1,0,1,'Kiosque à journaux'],abri:[4.6,1.6,2.4,32,4,1,0,1,'Abribus'],taxi:[3,1.6,1.5,28,3.4,.6,0,0,'Taxi'],hotdog:[2.4,1.4,2.4,28,3,.7,0,0,'Hot-dogs'],platane:[2.8,2.8,5,22,3.4,.7,0,0,'Platane'],feuc:[.8,.8,4,16,1.6,.4,0,0,'Feu tricolore'],papiers:[1.6,1.6,1,14,1.4,.35,0,0,'Papiers en double'],pubc:[5,.8,4.4,44,5,1.1,0,1,'Panneau publicitaire']});
const ETAGES=['la cantine','la comptabilité','la salle de la photocopieuse','les archives','le bureau du chef','le bureau du chef du chef','la réunion sur les réunions','le service des agrafes','la machine à café','le club de tricot','la piscine à balles','les ascenseurs, coincés','le service qui dit non','les plantes en plastique','le stock de post-it','la sieste','le ping-pong','les objets trouvés','le karaoké','le service des excuses','personne ne sait','les stagiaires','la climatisation','le bocal du poisson','les trombones','l’étage sans fenêtre','le toboggan secret','les imprimantes en grève','la crèche','les moquettes'];
CITY.push({id:'centre',n:'Grandeville',s:'Croque les tours par le bas',x0:596,z0:-49,w:246,d:140,c:.72,r0:4.2,r1:6,av:.5,ponts:[[-12,70,14],[246,70,16]],
 zones:[['Quartier des Affaires',0,0,103,61],['Avenue du Maire',0,61,246,79],['Quartier de l’Opéra',0,79,103,140],['Les Hauts Gratte-Ciel',103,0,246,61],['Quartier du Musée',103,79,246,140]],
 route:[[53,36],[203,36],[203,104],[53,104]],
 sol:(x,z)=>z>62&&z<78||x>46&&x<60||x>96&&x<110||x>146&&x<160||x>196&&x<210||z>29&&z<43||z>97&&z<111?1:0,
 sale:[.34,.14,.14],
 plan(put,R){const X=[21,37,70,87,120,137,169,185,219,235],Z=[16,52,88,124],P=['tver tbri tor tbri tfus - tver tor tver tbri','tbri magasin tver tbri tbri tver banque tbri tor tver','tbri banque fontaine - musee - tver tbri tbri tver','opera - tbri tver tver tor cinema tbri tver tor'];
  P.forEach((l,j)=>l.split(' ').forEach((k,i)=>{if(k==='-')return;const un={tfus:1,fontaine:1,musee:1,opera:1}[k];put(k,un?(X[i]+X[i+1])/2:X[i],Z[j],{t:i+j*3})}));
  for(const[x,z,t]of[[67,88,0],[90,88,1],[111.6,70,2],[29,42,3],[180,111.6,1],[104,120,0],[227,42.6,1],[203,88,2],[227,110.6,0]])put('statue',x,z,{t});
  for(const[x,z,r]of[[14,81.6,0],[79,46,0],[114,81.6,0],[163,59,0],[62,96.6,0],[146,28,0],[211,81.6,0],[196,28,0]])put('metro',x,z,{r:0});
  for(const[x,z]of[[45,59],[45,81.4],[95,59],[95,81.4],[111.8,59],[145,81.4],[161.6,81.4],[61.6,28.2],[95,111.8],[195,59],[211,61],[195,81.4]])put('journaux',x,z);for(const[x,z]of[[29,61],[78,60],[125,60],[177,60],[29,80],[128,80],[177,80],[227,60],[227,80],[53,44.4],[153,44.4]])if(z!==44.4)put('abri',x,z);
  for(const[x,z]of[[45,44.4],[61.8,44.4],[95,44.4],[111.4,44.4],[145,44.4],[161.6,44.4],[45,96],[95,96],[111.4,96],[145,96],[161.6,96],[195,44.4],[211.4,44.4],[195,96],[211.4,96]])put('hotdog',x,z);
  for(const x of[45.4,60.8,95.2,110.8,145.2,160.8,195.2,210.8])for(const z of[28,111.2])put('feuc',x+(z>100?.6:0),z===111.2?113.4:z-2);
  for(let i=0;i<12;i++)put('platane',[6,6,6,6,6,6,6,6,243,243,243,243][i],[6,20,34,48,92,106,120,134,32,40,100,109][i]);for(const[x,z]of[[29,6],[29,26],[78.6,6],[78.6,27],[112,6],[145,6],[177,6],[177,27],[128.6,46],[29,45],[29,96.4],[177,94],[112,118],[128,111.4],[78.6,115],[78.6,134],[128.6,115],[128.6,134],[177,134],[177,115],[10,120],[14,111],[12,134],[227,6],[227,27],[227,116],[227,134],[228,29],[227,95]])put('platane',x,z);
  for(const[x,z]of[[103,6],[103,134],[53,6],[53,134],[153,6],[153,134],[203,6],[203,134]])put('pubc',x,z);
  for(let i=0;i<28;i++)put('papiers',[200,228,212,228,208,227,16,25,43,64,81,92,115,131,145,162.4,177.4,192.8,18,34,48,99,107,149,157,14,70,122][i],[20,45,95,60.4,120,131][i]??[43,7,7,27.6,16,44.4,43,59,59,26,43.6,60,95,111.8,124,16,128,20,122,60,80.4,111.6][i-6],{t:i});
  for(let i=0;i<20;i++)put('voyag',12+i*11.9,[63.4,76.8,66][i%3],{t:i,r:R(6)});for(let i=0;i<10;i++)put('taxi',53,36,{route:i/10,t:i});for(let i=0;i<5;i++)put('bus',28+i*46,i%2?66:74,{t:i%3})}});
DIST.centre={gros:'Avale les grands bâtiments',tour:f=>!!TOURS[f.k],
 prep(c,o){let n=0;for(const f of o.furn){const T=TOURS[f.k];if(T){f.fl=f.N=T[1];n+=T[1]}if(f.k==='taxi')f.gr=3.2}o.etg=n;o.res+=CENTRE_R.tracts*CENTRE_R.papier;o.xm=n*CENTRE_R.poids;o.res+=n*CENTRE_R.crasse},
 init(c,o){o.tours=o.furn.filter(f=>TOURS[f.k]);for(const f of o.tours)Object.assign(f,{ep:0,lx:0,lz:0,fa:0,dy:0,seul:1});o.blocs=[];o.bi=0;o.fx=[];o.hel=Array.from({length:CENTRE_R.helico},(_,i)=>({i,x:o.x0+(i?235:29),z:o.z0+(i?16:52),y:30,a:0,st:'vol',t:0,p:0,tr:i?4:5,sur:null}))},
 skip:(c,o,f)=>!!TOURS[f.k],
 // un étage de moins, avalé ou tombé : sa poussière sort de la réserve
 vide(c,o,q){o.res=Math.max(0,o.res-q)},
 tombe(c,o,f,dx,dz,n){const d=Math.hypot(dx,dz)||1;f.fa=1e-6;f.dx=dx/d;f.dz=dz/d;f.chn=n||1;c.ev.push({k:'tombe',o:f,n:f.chn})},
 atterrit(c,o,f){const H=CENTRE_R.H,L=f.fl*H,w=f.w/2,P=(x,z)=>[clamp(x,o.r[0]+4,o.r[2]-4),clamp(z,o.r[1]+4,o.r[3]-4)];
  for(let k=0;k<f.fl;k++){const s=w*.4+(k+.5)*Math.max(H,(L+w*.6)/f.fl),j=(c.rnd()-.5)*f.w*.5,[x,z]=P(f.x+f.dx*s-f.dz*j,f.z+f.dz*s+f.dx*j);o.blocs.push({i:o.bi++,x,z,k:f.k,j:f.fl-1-k,a:c.rnd(6.3),p:0,t:0});const q=c.soil(o,x,z,4,CENTRE_R.crasse);this.vide(c,o,CENTRE_R.crasse-q)}
  const S=g=>{const x=g.x-f.x,z=g.z-f.z,u=clamp(x*f.dx+z*f.dz,0,L+w),v=Math.hypot(Math.max(0,Math.abs(x-f.dx*u)-g.w/2),Math.max(0,Math.abs(z-f.dz*u)-g.d/2));return v<w*.62};let ecr=0;
  for(const g of o.furn){if(!g.on||g===f||!g.need&&!TOURS[g.k]||!S(g))continue;if(TOURS[g.k]){if(!g.fa)this.tombe(c,o,g,f.dx,f.dz,f.chn+1)}else if(!g.cas){g.cas=1;g.need=0;g.T*=CENTRE_R.casse;ecr++;c.gain(40,'Démolition');c.ev.push({k:'ecrase',o:g})}}
  f.fl=0;c.avale(o,f);c.ev.push({k:'boum',o:f,L})},
 step(c,o,dt,A){const K=c.K,D=dt*A;for(const f of o.tours){if(!f.on)continue;if(f.dy>0)f.dy=Math.max(0,f.dy-dt*9);
   if(f.fa){f.fa+=dt/CENTRE_R.chute;if(f.fa>=1)this.atterrit(c,o,f);continue}
   const T=TOURS[f.k],e=Math.hypot(Math.max(0,Math.abs(c.x-f.x)-f.w/2),Math.max(0,Math.abs(c.z-f.z)-f.d/2));
   if(o.g<f.need){if(e<c.rad+.08&&c.t>(f.no||0)){f.no=c.t+6;c.ev.push({k:'gros',o:f})}continue}
   const m=Math.hypot(f.lx,f.lz);if(e<c.rad+.3*K&&c.sees(f)&&f.dy<.5){f.ep+=D*CENTRE_R.vite*c.val('machoire')/T[3];f.mg=c.t;
    if(f.ep>=1){f.ep=0;f.fl--;o.fx.push({k:f.k,j:f.fl,x:f.x,z:f.z,t:0});f.dy=CENTRE_R.H;const dx=f.x-c.x,dz=f.z-c.z,d=Math.hypot(dx,dz)||1;f.lx+=dx/d*CENTRE_R.pencher;f.lz+=dz/d*CENTRE_R.pencher;o.eat+=CENTRE_R.poids;this.vide(c,o,CENTRE_R.crasse);c.gain(T[4],'Étages');c.ev.push({k:'etage',o:f,v:T[4],n:o.nf=(o.nf||0)+1});
     if(!f.fl){c.gain(CENTRE_R.bonus,'Tours');c.ev.push({k:'parfait',o:f,v:CENTRE_R.bonus});c.avale(o,f)}else if(Math.hypot(f.lx,f.lz)>=T[5]-.35&&f.fl>1)this.tombe(c,o,f,f.lx,f.lz)}}
   else if(m>0){const k=Math.max(0,1-CENTRE_R.redresse*D/m);f.lx*=k;f.lz*=k}}
  for(const b of o.blocs){if(b.on===0)continue;b.t+=dt;const dx=c.x-b.x,dz=c.z-b.z,d=Math.hypot(dx,dz);if(b.p>0||b.t>.5&&d<c.rad+.24*K+1&&c.sees(b)){b.p+=D*1.3;const k=Math.min(1,dt*(1.5+b.p*8));b.x+=dx*k;b.z+=dz*k;if(b.p>=1){b.on=0;const T=TOURS[b.k];o.eat+=CENTRE_R.poids;c.gain(T[4],'Étages');c.ev.push({k:'etage',b,v:T[4],n:o.nf=(o.nf||0)+1})}}}
  for(const q of o.fx)q.t+=dt/.5;if(o.fx.length&&o.fx[0].t>=1)o.fx=o.fx.filter(q=>q.t<1);
  for(const h of o.hel){if(h.st==='sac')continue;const F=o.tours.filter(f=>f.on&&!f.fa),dc=Math.hypot(h.x-c.x,h.z-c.z);h.t-=dt;
   if(h.st==='pose'){if(h.sur&&(h.sur.fa>.35||!h.sur.on)){h.st='tombe';h.t=0;h.vy=0;c.ev.push({k:'helitombe',h});continue}if(h.sur){h.y=h.sur.fl*CENTRE_R.H+1.2;if(h.t<0&&F.length>1){h.st='vol';h.sur=null}}else if(dc<c.rad+.24*K+1.4&&c.sees(h)){h.st='tombe';h.vy=0;c.ev.push({k:'helitombe',h})}continue}
   if(h.st==='tombe'){h.vy-=30*dt;h.y=Math.max(1,h.y+h.vy*dt);if(h.y<=1){h.p+=dt*1.2;const k=Math.min(1,dt*(2+h.p*9));h.x+=(c.x-h.x)*k;h.z+=(c.z-h.z)*k;if(h.p>=1){h.st='sac';o.res=Math.max(0,o.res-h.tr*CENTRE_R.papier);h.tr=0;c.gain(180,'Hélicoptères');c.ev.push({k:'helisac',h,n:o.hel.filter(q=>q.st==='sac').length})}}continue}
   // en vol : vers un autre toit ; sans tour debout, panne d'essence au milieu d'une rue
   if(!h.but){const L=F.filter(f=>f!==h.der&&f.fl>2&&Math.hypot(f.x-c.x,f.z-c.z)>24),f=L.length?L[Math.floor(c.rnd(L.length))]:null;if(f)h.but=f;else if(!F.length)h.but={x:clamp(c.x+(c.x<o.x0+o.w/2?40:-40),o.r[0]+20,o.r[2]-20),z:o.z0+70,sol:1};else h.but={x:h.x+c.rnd(40)-20,z:clamp(h.z+c.rnd(40)-20,o.r[1]+8,o.r[3]-8),tour:1}}
   const b=h.but,dx=b.x-h.x,dz=b.z-h.z,d=Math.max(.01,Math.hypot(dx,dz)),v=Math.min(d,17*dt),top=b.sol?1.2:b.tour?30:b.fl*CENTRE_R.H+1.2;h.a+=Math.atan2(Math.sin(Math.atan2(dx,dz)-h.a),Math.cos(Math.atan2(dx,dz)-h.a))*Math.min(1,dt*4);h.x+=dx/d*v;h.z+=dz/d*v;h.y+=clamp((d>7?Math.max(top+6,30):top)-h.y,-14*dt,14*dt);
   if(h.tr>0&&h.t<0&&!b.sol&&d>10&&h.x>o.r[0]+6&&h.x<o.r[2]-6&&h.z>o.r[1]+6&&h.z<o.r[3]-6){h.t=3.4;h.tr--;const q=c.soil(o,h.x,h.z,6.5,CENTRE_R.papier);this.vide(c,o,CENTRE_R.papier-q);c.ev.push({k:'tracts',h})}
   if(!b.tour&&!b.sol&&(!b.on||b.fa))h.but=null;else if(d<.6&&(b.tour||Math.abs(h.y-top)<.3)){h.but=null;if(b.tour)continue;h.st='pose';h.t=CENTRE_R.pose+c.rnd(5);if(!b.sol){h.sur=b;h.der=b}}}
  if(o.blocs.length>60)o.blocs=o.blocs.filter(b=>b.on!==0)},
 anneau(c,f,put){const E=(c.rad+.24*c.K)*.96,s=.8;for(let z=f.z-f.d/2-E;z<=f.z+f.d/2+E;z+=s)for(let x=f.x-f.w/2-E;x<=f.x+f.w/2+E;x+=s)if(Math.hypot(Math.max(0,Math.abs(x-f.x)-f.w/2),Math.max(0,Math.abs(z-f.z)-f.d/2))<E)put(x,z,.1)},
 seek(c,o,put){let a=0;for(const f of o.tours)if(f.on&&!f.fa&&o.g>=f.need){this.anneau(c,f,put);a=1}for(const b of o.blocs)if(b.on!==0){put(b.x,b.z,c.rad*.9+.8);a=1}for(const h of o.hel)if(h.st==='pose'&&!h.sur){put(h.x,h.z,c.rad*.9+1);a=1}return a},
 who:(c,o)=>o.hel.filter(h=>h.st!=='sac').length+o.blocs.filter(b=>b.on!==0).length+o.tours.filter(f=>f.on).length,
 task(c,o,v,t){const D=q=>Math.hypot(q.x-c.x,q.z-c.z),near=L=>L.reduce((a,q)=>D(q)<D(a)?q:a),T=o.tours.filter(f=>f.on&&!f.fa&&o.g>=f.need),B=o.blocs.filter(b=>b.on!==0);if(B.length>3||B.length&&!T.length){const b=near(B);return{k:'tour',n:'Ramasse les étages tombés',v,t,at:[b.x,b.z]}}if(T.length){const f=near(T);return{k:'tour',n:'Croque une tour par le bas',v,t,at:[f.x,f.z]}}return null},
 cibles:(c,o)=>{const B=o.blocs.filter(b=>b.on!==0);return B.length?B:o.hel.filter(h=>h.st!=='sac')},
 reste(c,o,v){if(!o.blocs.some(b=>b.on!==0)){const n=o.hel.filter(h=>h.st==='sac').length;return{k:'own',n:'Attrape l’hélicoptère du maire',v:n/o.hel.length,t:n+' sur '+o.hel.length}}return{k:'tour',n:'Ramasse les étages tombés',v,t:'reste '+o.blocs.filter(b=>b.on!==0).length}},
 save:(c,o)=>({t:o.tours.map(f=>f.fl),h:o.hel.map(h=>[+h.x.toFixed(1),+h.z.toFixed(1),h.st==='sac'||h.st==='tombe'?-1:h.tr]),n:o.nf||0,b:o.blocs.filter(b=>b.on!==0).map(b=>[+b.x.toFixed(1),+b.z.toFixed(1),b.k,b.j,+b.a.toFixed(1)]),k:o.furn.filter(f=>f.on&&f.cas).map(f=>f.i)}),
 load(c,o,q,fini){if(fini){o.hel.forEach(h=>h.st='sac');o.eat+=o.xm;for(const f of o.tours)f.fl=0;return}if(!q)return;let r=0;o.nf=q.n;(q.h||[]).forEach(([x,z,n],i)=>{const h=o.hel[i];h.x=x;h.z=z;if(n<0){h.st='sac';h.tr=0}else h.tr=n});o.tours.forEach((f,i)=>{f.fl=q.t[i];r+=f.fl});for(const[x,z,k,j,a]of q.b){o.blocs.push({i:o.bi++,x,z,k,j,a,p:0,t:1});r++}o.eat+=(o.etg-r)*CENTRE_R.poids;for(const i of q.k||[]){const f=o.furn[i];f.cas=1;f.need=0;f.T*=CENTRE_R.casse}}};
