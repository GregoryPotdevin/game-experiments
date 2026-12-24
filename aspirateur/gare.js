// La gare : quatre trains tournent sur deux boucles. On les croque par la queue, wagon après wagon ; les feux qu'on touche passent au rouge.
// Réglages faciles à changer
const GARE_R={vit:.7,  // allure des trains, en part de la vitesse de Zouip
 sprint:1.02,durS:2.6,    // coup de panique quand Zouip arrive par derrière, et sa durée
 fatigue:.46,durF:3.4,   // puis le train s'essouffle
 croque:1.9,             // secondes pour avaler un wagon
 rouge:13,               // durée du feu rouge
 poids:3.2,              // ce que pèse un wagon pour grandir
 crasse:160,suie:140};      // poussière que chaque balayeuse du maire a en réserve ; suie de chaque train à vapeur
Object.assign(VK,{
 gare:[34,13,11,420,90,12,.86,1,'Grande gare'],horloge:[3.6,3.6,13,220,34,8,.62,1,'Tour de l’horloge'],hotelg:[8,5,9,240,38,8,.52,1,'Hôtel du Retard'],depot:[9,5,4.4,130,24,6.5,.3,1,'Dépôt'],eauv:[3.2,3.2,6,90,14,3,.16,1,'Réservoir'],poste:[3.6,2.6,4,60,9,2.2,.08,1,'Poste d’aiguillage'],charbon:[3.2,3.2,1.6,30,6,1.2,0,1,'Tas de charbon'],
 vieux:[4.6,1.7,1.7,45,6,1.1,.06,1,'Vieux wagon'],tableau:[4.6,.8,3.4,50,7,1.4,.04,1,'Tableau des départs'],bus:[4.2,1.5,1.9,40,6,.9,0,0,'Bus'],voyag:[1.8,1.3,.9,12,1.6,.4,0,0,'Voyageurs en retard'],valise:[.8,.5,.6,6,.6,.25,0,0,'Valises'],chariot:[1.6,.9,1.1,14,1.6,.4,0,0,'Chariot à bagages'],billet:[.8,.7,1.4,16,1.4,.4,0,0,'Distributeur de billets'],traverses:[2.6,1.3,.8,12,2.2,.5,0,0,'Traverses'],feu:[.6,.6,3.6,20,1,.5,0,0,'Feu'],balayeuse:[1.9,1,1.3,70,4,.7,0,0,'Balayeuse du maire']});
CITY.push({id:'gare',n:'Retard-les-Rails',s:'Attrape les trains par le dernier wagon',x0:248,z0:-29,w:148,d:100,c:.45,r0:2.4,r1:3.2,av:.8,ponts:[[-12,50,9],[148,50,11]],
 boucles:[[12,13,136,87,10],[40,29,108,71,8]],
 zones:[['Voies du Nord',0,0,148,25],['Cimetière des Trains',0,25,36,75],['Place de la Gare',36,25,112,75],['Quais de l’Est',112,25,148,75],['Avenue du Retard',0,75,148,100]],
 sol(x,z){for(const[a,b,c,d]of this.boucles)if((Math.abs(x-a)<1.7||Math.abs(x-c)<1.7)&&z>b&&z<d||(Math.abs(z-b)<1.7||Math.abs(z-d)<1.7)&&x>a&&x<c)return 0;return z>47&&z<53&&(x<44||x>104)||x>44&&x<104&&z>54&&z<60||z>91&&z<96&&x>5&&x<143?1:2},
 sale:[.45,.2,.16],
 plan(put,R){const P=[];const lp=(k,L,q)=>L.forEach((a,i)=>put(k,a[0],a[1],{t:i,r:a[2]!==undefined?a[2]:R(6),...q}));
  put('gare',74,41);put('horloge',96,41);put('tableau',50,41,{r:Math.PI/2});put('tableau',98.6,63,{r:Math.PI/2});
  for(let i=0;i<5;i++)put('depot',29+i*21,21,{t:i});put('depot',120,34,{r:Math.PI/2,t:1});put('depot',120,67,{r:Math.PI/2,t:2});put('depot',21,33,{r:Math.PI/2,t:0});lp('eauv',[[39.5,21,0],[81.6,21,0],[123,21,0],[21,71,0],[128,58,0]]);
  lp('poste',[[21,21,0],[102.6,20.4,0],[126,79,0],[60,65.6,0],[31,40,Math.PI/2],[117,43,Math.PI/2]]);
  put('hotelg',74,79);put('hotelg',128.6,41,{r:Math.PI/2});for(const x of[24,31.5,39,46.5,54,61.5,86.5,94,101.5,109,116.5])put('immeuble',x,79,{t:(x|0)%4});
  lp('charbon',[[31.6,33,0],[26,59.6,0],[31,66,0],[8.6,24,0],[60.4,20.4,0],[118,55,0]]);
  // le cimetière des trains
  for(let i=0;i<5;i++)put('vieux',21,41+(i>1?6.6:0)+i*3+(i>2?1.4:0),{r:(i%2?1:-1)*.12,t:i});lp('vieux',[[31,57.6,Math.PI/2],[31.4,46.2,0],[128,28,0],[128.6,68,0],[120,26,0]]);
  for(let i=0;i<9;i++)put('bus',i<4?49+i*13:12+(i-4)*29,i<4?57:93.6,{t:i%3});for(let i=0;i<11;i++)put('auto',i<4?55.6+i*13:22+(i-4)*17,i<4?[55.4,58.6][i%2]:[92.4,94.8][i%2],{t:R(5)|0});
  for(let i=0;i<30;i++)put('voyag',i<9?46+i*7:i<17?47.6+(i-9)*7.6:i<24?16+(i-17)*17:i<27?6.4:141.6,i<9?32.6:i<17?68:i<24?9.2:i<27?30+(i-24)*18.6:29+(i-27)*19,{t:i,r:R(6)});
  for(let i=0;i<26;i++)put('valise',47+(i%13)*4.4,i<13?51.6+R():62.2+R(),{t:i,r:R(3)});for(let i=0;i<9;i++)put('chariot',[53,70,86,98,8,140,113,26,52][i],[65,63.8,66,51.4,60.8,60.6,30.6,26.4,34.8][i],{r:R(6)});for(let i=0;i<8;i++)put('billet',[56,59,90,93,47,102,8,140][i],[49.8,49.8,49.8,49.8,46,46,44,44][i],{r:0});
  for(let i=0;i<12;i++)put('traverses',[26,54,96,112,16.4,16.4,132,132,34,64,110,125][i],[16.4,16.6,16.4,16.6,36,64,34,72,83.4,83.4,83.6,83.6][i],{r:i>3&&i<8?Math.PI/2:0});
  for(let i=0;i<14;i++){put('lampe',7+i*10.3,7);put('lampe',9+i*10.3,89.9)}for(let i=0;i<15;i++){put('arbre',5+i*9.8,3+R());put('arbre',6+i*9.7,98)}for(let i=0;i<8;i++){const z=[10,19,28,37,63,72,81,89.4][i];put('arbre',3.4,z);put('arbre',144.6,z)}
  for(let i=0;i<10;i++)put('banc',[52,67,84,96,30,58,90,122,144,3.6][i],[66.4,66.4,64.6,66.4,9.6,9.8,9.6,9.8,42,42][i],{r:i>7?Math.PI/2:0});for(let i=0;i<16;i++)put('caisses',[27,28.2,34.6,35,113.4,114,124,125,45,46.2,105,105.6,88,89,37,38][i],[37,38,62,63.6,37,38,50.6,49.4,37,38,33.8,35,17,18,83,84][i]);put('kioj',68,64.6);put('kioj',80,64.6);put('kioj',56,37);
  lp('feu',[[33,10.4,0],[110,90.4,0],[43.6,38,0],[104.6,62.4,0],[139,30,0],[9,70,0]]);
  for(let i=0;i<5;i++)put('balayeuse',0,0,{route:.04+i*.2})},
 // tournée des balayeuses du maire
 route:[[16,48.6],[16,51.6],[36.4,51.6],[36.4,75],[74,74.6],[111.6,75],[111.6,51.6],[132,51.6],[132,48.4],[111.8,48.4],[111.8,25.4],[74,25.4],[36.2,25.4],[36.2,48.4]]});
// boucle de rails à coins ronds, découpée en pas égaux
const VOIE=([x0,z0,x1,z1,r],X,Z)=>{const P=[],arc=(cx,cz,a)=>{for(let i=0;i<=16;i++){const t=a+i*Math.PI/32;P.push([X+cx+Math.cos(t)*r,Z+cz+Math.sin(t)*r])}};arc(x1-r,z0+r,-Math.PI/2);arc(x1-r,z1-r,0);arc(x0+r,z1-r,Math.PI/2);arc(x0+r,z0+r,Math.PI);P.push(P[0]);let L=0;const D=[0];for(let i=1;i<P.length;i++)D.push(L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const n=Math.round(L/.5),Q=[];let j=0;for(let i=0;i<n;i++){const s=i*L/n;while(D[j+1]<s)j++;const k=(s-D[j])/(D[j+1]-D[j]||1);Q.push([P[j][0]+(P[j+1][0]-P[j][0])*k,P[j][1]+(P[j+1][1]-P[j][1])*k])}
 return{L,at(s){const u=((s/L)%1+1)%1*n,i=Math.floor(u)%n,k=u-Math.floor(u),a=Q[i],b=Q[(i+1)%n];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}}};
const TRAINS=[{n:'Le Tortillard',b:0,d:1,w:7,k:'vap'},{n:'Le Très Grand Vacarme',b:0,d:1,w:8,k:'tgv'},{n:'Le fret du canard',b:0,d:1,w:7,k:'fret'},{n:'Le métro perdu',b:1,d:-1,w:5,k:'metro'},{n:'Le Tacot de 8 h 12',b:1,d:-1,w:5,k:'vap'},{n:'L’express du dimanche',b:1,d:-1,w:5,k:'tgv'}],LW=4.1;
const segD=(px,pz,x,z,a,h)=>{const s=Math.sin(a),c=Math.cos(a),t=clamp((px-x)*s+(pz-z)*c,-h,h);return[px-x-s*t,pz-z-c*t]};
DIST.gare={gros:'Avale les dépôts et la gare',
 prep(c,o){const n=TRAINS.reduce((a,t)=>a+t.w,0);o.xm=n*GARE_R.poids;for(const f of o.furn)if(f.k==='balayeuse'){f.gr=2;o.res+=GARE_R.crasse}o.res+=TRAINS.filter(t=>t.k==='vap').length*GARE_R.suie;o.rail=o.boucles.map(b=>VOIE(b,o.x0,o.z0))},
 init(c,o){o.trains=TRAINS.map((q,i)=>({i,...q,s:o.rail[q.b].L*(.05+i%3*.333)*q.d,v:0,left:q.w,p:0,fu:0,rep:0,al:1,c:Array.from({length:q.w},()=>({x:0,z:0,a:0}))}));o.trains.forEach(t=>this.pose(o,t));o.feux=o.furn.filter(f=>f.k==='feu').map((f,i)=>{const b=i===2||i===3?1:0,R=o.rail[b];let m=1e9,s=0;for(let u=0;u<R.L;u+=.5){const[x,z]=R.at(u),d=Math.hypot(x-f.x,z-f.z);if(d<m){m=d;s=u}}return{f,b,s,r:0,z:0}})},
 pose(o,t){const R=o.rail[t.b];for(let j=0;j<t.left;j++){const s=t.s-t.d*j*LW,a=R.at(s+t.d*1.5),b=R.at(s-t.d*1.5),q=t.c[j];q.x=(a[0]+b[0])/2;q.z=(a[1]+b[1])/2;q.a=Math.atan2(a[0]-b[0],a[1]-b[1])}},
 reste0:o=>o.trains.reduce((a,t)=>a+t.left,0),
 skip(c,o,f){return f.k==='feu'&&this.reste0(o)>0},
 step(c,o,dt,A){const K=c.K,V=c.val('moteur')*Math.pow(K,.8)*(o.av||1)*A,H=LW/2-.3;
  for(const g of o.feux){g.z-=dt;if(g.r>0)g.r-=dt;if(g.f.on&&g.r<=0&&g.z<=0&&this.reste0(o)&&Math.hypot(g.f.x-c.x,g.f.z-c.z)<c.rad+1){g.r=GARE_R.rouge;g.z=GARE_R.rouge+3;c.ev.push({k:'feu',o:g.f})}}
  o.bous=(o.bous||0)-dt;o.que=(o.que||0)-dt;
  for(const t of o.trains){if(!t.left)continue;const R=o.rail[t.b],q=t.c[t.left-1],lo=t.c[0],sa=Math.sin(q.a),ca=Math.cos(q.a),d=Math.hypot(c.x-q.x,c.z-q.z),der=(c.x-q.x)*sa+(c.z-q.z)*ca<1;
   t.fu-=dt;t.rep-=dt;if(t.left>1&&d<c.rad+5&&der&&t.fu<=0&&t.rep<=0&&t.v>.3){t.fu=GARE_R.durS;t.rep=GARE_R.durS+GARE_R.durF;c.ev.push({k:'fuite',t})}
   let v=Math.min(V*GARE_R.vit,8)*t.al;if(t.fu>0)v=V*GARE_R.sprint;else if(t.rep>0)v*=GARE_R.fatigue;t.stop=0;
   for(const g of o.feux)if(g.b===t.b&&g.r>0){const e=(((g.s-t.s)*t.d)%R.L+R.L)%R.L;if(e<6){v=0;t.stop=1}}
   for(const u of o.trains)if(u!==t&&u.b===t.b&&u.left){const e=(((u.s-u.d*(u.left-1)*LW-t.s)*t.d)%R.L+R.L)%R.L;if(e<LW+3)v=Math.min(v,u.v*.9)}
   // Zouip devant : le train pousse et klaxonne
   const ls=Math.sin(lo.a),lc=Math.cos(lo.a),fx=lo.x+ls*2,fz=lo.z+lc*2;if(Math.hypot(c.x-fx,c.z-fz)<c.rad+.9&&(c.x-lo.x)*ls+(c.z-lo.z)*lc>0){v=Math.min(v,V*.25);if(o.bous<=0){o.bous=3;c.ev.push({k:'tchou',t})}}
   t.v+=(v-t.v)*Math.min(1,dt*(v<t.v?6:2.5));t.s+=t.d*t.v*dt;this.pose(o,t);
   for(let j=0;j<t.left;j++){const w=t.c[j],[dx,dz]=segD(c.x,c.z,w.x,w.z,w.a,H),e=Math.hypot(dx,dz)-.75-c.rad,last=j===t.left-1;
    if(last){if((e<.3*K||t.p>.55&&e<.6*K)&&c.sees(w)){t.p+=dt/GARE_R.croque*c.val('machoire')}else t.p=Math.max(0,t.p-dt*.8);
     if(t.p>=1){t.left--;t.p=0;t.al*=1.04;o.eat+=GARE_R.poids;const v=j?38:120;c.gain(v,'Trains');c.ap=null;c.ev.push({k:'wagon',t,v,x:w.x,z:w.z,n:t.w-t.left});break}}
    else if(e<.25*K&&o.que<=0&&t.left>1&&c.t>3){o.que=16;c.ev.push({k:'queue',x:w.x,z:w.z})}
    if(e<0&&!(last&&t.p>.25)){const l=Math.hypot(dx,dz)||1,m=Math.min(-e,dt*14);c.x+=dx/l*m;c.z+=dz/l*m;c.push(c,c.rad)}}}
  // les balayeuses du maire remettent de la poussière partout, puisée dans la réserve
  const B=o.furn.filter(f=>f.on&&f.k==='balayeuse');const Y=o.trains.filter(t=>t.k==='vap'&&t.left);if(!B.length&&!Y.length)o.res=0;for(const t of Y){t.ts=(t.ts||0)-dt;if(t.ts<0&&o.res>0&&t.v>1){t.ts=.6;const q=t.c[t.left-1],z=c.rnd(4)-2;c.soil(o,q.x-Math.sin(q.a)*3+Math.cos(q.a)*z,q.z-Math.cos(q.a)*3-Math.sin(q.a)*z,1.1,1.6)}}for(const f of B){f.ts=(f.ts||0)-dt;if(f.ts<0&&o.res>0&&!f.p){f.ts=.45;c.soil(o,f.x,f.z,.9,2.2)}}},
 seek(c,o,put){let any=0;for(const t of o.trains)if(t.left){const q=t.c[t.left-1],l=t.v*.4;put(q.x+Math.sin(q.a)*l,q.z+Math.cos(q.a)*l,c.rad*.8+.8);any=1}return any},
 who(c,o){return this.reste0(o)},
 task(c,o,v,t){const L=o.trains.filter(t=>t.left);if(!L.length)return null;const D=t=>Math.hypot(t.c[t.left-1].x-c.x,t.c[t.left-1].z-c.z),b=L.reduce((a,t)=>D(t)<D(a)?t:a),q=b.c[b.left-1];return{k:'train',n:b.left>1?'Attrape le dernier wagon':'Attrape la locomotive',v,t,at:[q.x,q.z]}},
 cibles:(c,o)=>o.trains.filter(t=>t.left).map(t=>t.c[t.left-1]),
 reste(c,o){const n=TRAINS.reduce((a,t)=>a+t.w,0),r=n-this.reste0(o);return{k:'train',n:'Attrape les trains',v:r/n,t:r+' sur '+n}},
 save:(c,o)=>({t:o.trains.map(t=>[t.left,+(t.s%o.rail[t.b].L).toFixed(1)])}),
 load(c,o,q,fini){const n=TRAINS.reduce((a,t)=>a+t.w,0);if(fini){o.trains.forEach(t=>t.left=0);o.eat+=n*GARE_R.poids;return}if(!q)return;o.trains.forEach((t,i)=>{if(q.t[i]){t.left=q.t[i][0];t.s=q.t[i][1];t.al=Math.pow(1.04,t.w-t.left);this.pose(o,t)}});o.eat+=(n-this.reste0(o))*GARE_R.poids}};
