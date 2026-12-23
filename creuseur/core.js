// Règles du jeu, sans affichage : la même chose tourne dans le navigateur et dans bot.js.
// Tout se compte en effort relatif : 1 = l'allure où l'on peut encore parler. Jamais en watts bruts.
(root=>{
const NX=7,NZ=5,PER=NX*NZ,VEIN=6;
// t : effort visé, w : travail par bloc, v : valeur
const K=(n,t,w,v,c,m,d)=>({n,t,w,v,c,m,d});
const KIND={gazon:K('Gazon',.6,.85,1,'#6cc070'),
 sable:K('Sable',.55,.6,.9,'#f2cf7a','Du sable ! Ça file tout seul.'),guimauve:K('Guimauve',.6,.95,1.7,'#ff9ec4','De la guimauve. Les géologues sont perplexes.'),gruyere:K('Gruyère',.7,.75,1.5,'#ffd23f','Du gruyère. Les trous sont déjà faits.'),or:K('Filon d’or',.9,1.3,3.2,'#ffb21e','De l’or ! Ou du chocolat emballé. On vend pareil.'),
 sel:K('Sel',.6,.7,1.2,'#f1f3f7','Du sel. Il manquait les frites.'),charbon:K('Charbon',.7,.9,1.6,'#2f2d38','Du charbon. Les taupes sont encore plus noires.'),cristal:K('Cristal',.9,1.25,3,'#7fe3ee','Du cristal ! Ça tinte à chaque coup de pédale.'),nougat:K('Nougat',.85,1.2,2.6,'#f3dcc0','Du nougat dur. Pense à tes dents.'),
 grenat:K('Grenat',.9,1.3,3.2,'#b3123d','Du grenat. Très chic, très lourd.'),caramel:K('Caramel',.75,1.15,2.1,'#c97a26','Du caramel. La foreuse colle un peu.'),confiture:K('Confiture',.55,.65,1.1,'#d6245f','De la confiture de roche. Tranche épaisse.'),
 diamant:K('Diamant',.95,1.5,4,'#c9f4ff','Du diamant ! La foreuse fait la fière, puis moins.'),soupe:K('Soupe de fer',.55,.6,1,'#ff7a2e','De la soupe de fer. Servie brûlante.'),aimants:K('Aimants',.8,1,2.2,'#d8324a','Des aimants. Ta sonnette reste collée au plafond.'),disco:K('Boules disco',.7,.85,1.9,'#e58cff','Personne ne sait qui a mis ça là. Mais ça brille.')};
const M4=['sable','guimauve','gruyere','or'],M5=['sel','charbon','cristal','nougat'],M6=['grenat','caramel','confiture','cristal'],M7=['diamant','grenat','caramel','disco'],M8=['soupe','aimants','disco','or'],MX=[...M4,...M5,...M6,...M8,'diamant'];
// n : nom, rows : rangées, d : profondeur atteinte en mètres, s : tendre, h : dur, col : couleurs de la coupe
const LAYERS=[
 {n:'Le jardin',rows:60,d:1284,s:['Terre tendre','#b5653a'],h:['Granite','#8d93a8'],m:M4,col:['#8a5232','#c0603a','#7d5a6e','#8c3a6d']},
 {n:'La croûte',rows:100,d:35e3,s:['Calcaire','#d9c9a3'],h:['Basalte','#5a6378'],m:M5,col:['#7a5a4a','#5d6a78','#3e5a70','#2f6a62']},
 {n:'Le manteau supérieur',rows:120,d:660e3,s:['Olivine','#8fc25a'],h:['Péridotite','#3f7a4c'],m:M6,col:['#2f7a55','#4a8f3f','#8a7a2c','#b0552a']},
 {n:'Le manteau inférieur',rows:140,d:289e4,s:['Roche chaude','#e8743c'],h:['Bridgmanite','#8a3050'],m:M7,col:['#b0432a','#8f2a3c','#a83a24','#d0601e']},
 {n:'Le noyau liquide',rows:160,d:515e4,s:['Fer coulant','#ffa53a'],h:['Nickel','#c9b58a'],m:M8,col:['#d8701a','#e8921e','#e0a52c','#c9a866']},
 {n:'La graine',rows:180,d:6371e3,s:['Fer tiède','#d9cdb0'],h:['Fer serré','#9a94a6'],m:[...M8,'diamant'],col:['#b3a483','#8f8a94','#b8b2bd','#e6d9b0']},
 {n:'La Lune',rows:180,d:1737e3,w:1,s:['Poussière de Lune','#c9ccd6'],h:['Croûte de fromage','#e8c65a'],m:M4,col:['#8b8f9c','#6f7486','#a39a72','#5a5f78']},
 {n:'Mars',rows:200,d:3390e3,w:1,s:['Rouille','#d2643a'],h:['Lave froide','#6a4048'],m:M5,col:['#b04a2a','#8f3a2a','#c86a3a','#5f2f3c']},
 {n:'Jupiter',rows:220,d:69911e3,w:1,s:['Nuage tassé','#ecd3b0'],h:['Tempête figée','#b8603c'],m:M6,col:['#d8a878','#b87850','#e0c09a','#8f5a48']},
 {n:'Le Soleil',rows:240,d:6957e5,w:1,s:['Lumière molle','#ffe27a'],h:['Lumière dure','#ff9a2e'],m:M8,col:['#f0a020','#ffc23a','#f07a1e','#ffe07a']}];
const SYL=['Bou','Zi','Plo','Mar','Ka','Tu','Glou','Ré','Pam','Vo'],END2=['bulle','tron','zine','plouf','gnon','teuil','rus','boule'];
const STARTS=[0];
// après le Soleil, des mondes inventés, toujours plus gros, sans fin
function layer(i){while(LAYERS.length<=i){const j=LAYERS.length,q=j*37%360,c=(h,l)=>`hsl(${(q+h)%360},${45+j*7%25}%,${l}%)`;LAYERS.push({n:SYL[j*7%10]+END2[j*5%8]+(j>49?' '+(j-9):''),rows:240,d:Math.min(1e300,LAYERS[j-1].d*3),w:1,s:['Croûte molle',c(20,62)],h:['Croûte têtue',c(200,42)],m:MX,col:[c(0,38),c(25,46),c(340,36),c(50,50)]})}return LAYERS[i]}
const start=i=>{while(STARTS.length<=i)STARTS.push(STARTS[STARTS.length-1]+layer(STARTS.length-1).rows);return STARTS[i]};
const layerOf=r=>{let i=0;while(start(i+1)<=r)i++;return i};
const kindOf=(k,r)=>{const L=layer(layerOf(r));return k==='tendre'?{n:L.s[0],d:'Tranquille',t:.65,w:1,v:1,c:L.s[1]}:k==='granite'?{n:L.h[0],d:'Ferme, rapporte le double',t:.95,w:1.45,v:2.2,c:L.h[1]}:k==='mystere'?{n:'Mystère',d:'Personne ne sait',c:'#8f74b8'}:KIND[k]};
const UP={
 trepan:{n:'Trépan',d:'Creuse 22 % plus vite',c:22,g:2.35},
 benne:{n:'Benne',d:'Plus grande, moins de trajets',c:34,g:2.6},
 taupe:{n:'Taupe stagiaire',d:'Creuse un peu, même en pause',c:70,g:3},
 radar:{n:'Radar',d:'Tout vaut 25 % de plus',c:90,g:3.1}};
// un cadeau à chaque étage vidé, gardé pour toujours
const GIFT={lime:{n:'Huile de coude',d:'Creuse 15 % plus vite',c:'#ff9d5c'},gants:{n:'Beau parleur',d:'Tout se vend 30 % plus cher',c:'#ffd23f'},ressort:{n:'Grand élan',d:'L’élan dure 6 secondes de plus',c:'#6cc070'},aimant:{n:'Flair',d:'Les trouvailles rapportent beaucoup plus',c:'#8fdcf0'},equipe:{n:'Pause café',d:'Les taupes creusent moitié plus vite',c:'#d9b48f'}},GK=Object.keys(GIFT);
const OBJ={
 nain:['Nain de jardin','Il descend chaque année un peu plus. Il refuse d’en parler.','Il pêche. Il n’y a pas d’eau. Il est patient.','Son bonnet indique le nord. Ou l’heure du goûter.'],
 chaussette:['L’autre chaussette','Celle qui manquait. Elle va bien. Elle a refait sa vie.','Encore une. Ce n’est toujours pas la bonne paire.','Taille 58. Quelqu’un a froid quelque part.'],
 canape:['Canapé disparu','Avec, entre les coussins, 4 euros et une télécommande.','Il fait lit. Il fait surtout mal au dos.','Un chat est passé par là. Longtemps.'],
 telephone:['Cabine téléphonique','Ça sonne. C’est pour toi. C’est une enquête de satisfaction.','Le réseau est meilleur ici que chez toi.','Quelqu’un a laissé un message : « Je suis en bas. »'],
 caddie:['Caddie','La pièce est encore dedans. Record du monde.','Une roue part à gauche. C’est la tradition.','Avec la liste de courses : lait, œufs, pelle.'],
 dino:['Dinosaure au bain','Pas éteint du tout. Il demande juste une serviette.','Il était là le premier. Il a réservé.','L’eau est froide depuis 66 millions d’années.'],
 piano:['Piano','Désaccordé depuis le Jurassique.','Une seule touche marche. Elle fait « meuh ».','Livré à la mauvaise adresse, de peu.'],
 laveuse:['Machine à laver','Programme « très long ». Il reste 3 minutes, dit-elle depuis 1987.','Dedans : une seule chaussette. Évidemment.','Elle essore si fort qu’elle a creusé toute seule.'],
 feu:['Feu rouge','Aucune voiture à la ronde. Tu attends quand même un peu.','Il passe au vert quand on ne le regarde pas.','Une taupe a eu une amende.'],
 ovni:['Soucoupe','Mal garée. Le conducteur a laissé un mot d’excuse.','Location, retour prévu en 1954.','Le GPS disait « continuez tout droit ».'],
 coffre:['Coffre au trésor','À l’intérieur : un coffre plus petit. Il faut toujours recommencer.','La clé est dans le coffre.','Un pirate a noté : « penser à revenir ».'],
 canard:['Canard de bain','Il n’a jamais vu la mer. Il dit que ça lui va.','Il couine. Le dinosaure le cherchait.','Il flotte sur la roche. Personne n’ose lui dire.'],
 fusee:['Fusée','Elle visait la Lune. Elle a mal lu la notice.','Compte à rebours bloqué à 1. On chuchote.','Le hublot est embué. Quelqu’un a dessiné un cœur.'],
 reveil:['Réveil','Il sonne à 6 heures. Il est 6 heures. Toujours.','Cinq minutes de plus, dit-il aussi.','En retard de deux ères géologiques.'],
 guitare:['Guitare','Elle connaît trois accords et en est très fière.','C’était donc ça, le rock.','Il manque une corde. Une taupe s’en sert de laisse.']},OK=Object.keys(OBJ),
 ADJ=['','','fossilisé','un peu fondu','brûlant','magnétique','compressé'];
const first=['nain','chaussette','canape','telephone','caddie','dino','piano','laveuse','feu','ovni','coffre','canard'];
function find(r){if(r%5!==4)return null;const i=(r-4)/5,id=i<12?first[i]:OK[(i*7+Math.floor(i/15))%15],o=OBJ[id];return{r,id,i,n:o[0],t:o[1+Math.floor(i/15)%3],x:[-2,2,0,-1,2,0,-2,1,-2,1,0][i%11]}}
// Tout est en logarithmes, pour que les nombres ne débordent jamais. Réglé avec bot.js : à partir de la Lune, un étage dure environ une séance
const ln=Math.log,LV=ln(1.035),lval=r=>ln(1.03)*Math.min(r,60)+LV*Math.max(0,r-60),W1=ln(1.014),W2=ln(1.0107),MOON=760,PACE=.8,cap=x=>Math.exp(Math.min(690,x));
const depth=x=>{const i=layerOf(x),L=layer(i),f=(x-start(i))/L.rows;if(!i)return .35*x*x+.4*x;const a=L.w?8:layer(i-1).d;return a*(L.d/a)**f};
const dist=m=>{const f=(n,d)=>n.toLocaleString('fr-FR',{maximumFractionDigits:d});return m<1e4?f(Math.floor(m),0)+' m':m<1e9?f(m/1e3,m<1e5?1:0)+' km':m<1e15?f(m/1e9,m<1e11?1:0)+' millions de km':m<1e22?f(m/9.46e15,m<1e18?1:0)+' années-lumière':'Très, très loin'};
const gain=x=>x<=0?0:x<=1?x:Math.min(1.1,1+(x-1)*.5); // x : effort fourni sur effort visé. Forcer ne rapporte presque rien
const REF={enfant:45,tranquille:110,habitue:170};
class Dig{
 constructor(o={}){Object.assign(this,{ref:o.ref||110,row:0,k:0,acc:0,S:0,hard:0,money:0,total:0,load:0,pend:0,trip:0,lv:{trepan:0,benne:0,taupe:0,radar:0},veins:[{k:'gazon',a:0,b:VEIN,m:1}],
  phase:'dig',choice:null,next:null,found:[],pw:0,cad:0,elan:0,boost:0,cal:0,ph:0,macc:0,nv:1,gifts:{lime:0,gants:0,ressort:0,aimant:0,equipe:0},finds:0,calW:[],t:0,ped:0,pt:0,hot:0,stall:0,strong:0,easy:0,seed:o.seed||Math.random()},o.save||{});this.ev=[];this.hist=[]}
 save(){const{ev,hist,...s}=this;return JSON.parse(JSON.stringify(s))}
 rnd(){this.seed=(this.seed*9301.13+.49297)%1;return this.seed}
 emit(t,d){this.ev.push({t,d})}
 get vein(){return this.veins[this.veins.length-1]}
 get kind(){return kindOf(this.vein.k,this.vein.a)}
 get L(){return layerOf(Math.max(0,this.row-(this.phase==='etape'?1:0)))}
 get cap(){return cap(ln(26)+this.lv.benne*ln(1.75)-this.S)}
 get e(){return this.pw/this.ref}
 get riding(){return this.pt>0}
 get tripT(){return Math.max(2.5,5-this.lv.benne*.4)}
 // effort visé, transmis au home trainer
 target(){if(!this.riding)return 0;if(this.phase!=='dig')return .4;if(this.cal<75)return -1;return this.kind.t}
 cost(id){const u=UP[id];return Math.max(1,Math.round(cap(ln(u.c)+this.lv[id]*ln(u.g)-this.S)))}
 can(id){return this.money>=this.cost(id)}
 best(){return ['trepan','taupe','benne','radar'].filter(i=>this.can(i)).sort((a,b)=>this.cost(a)*(a==='trepan'?.6:1)-this.cost(b)*(b==='trepan'?.6:1))[0]}
 buy(id){if(!this.can(id))return false;this.money-=this.cost(id);this.lv[id]++;this.emit('buy',id);return true}
 choose(k){if(!this.choice||!this.choice.includes(k))return;if(this.phase==='etape'){this.gifts[k]++;this.choice=null;this.emit('gift',k);this.phase='dig';this.open();return this.emit('leave')}this.next=k;this.choice=null;this.emit('chosen',k)}
 softer(){this.ref*=.8;this.easy++;this.emit('softer')}
 resume(){if(this.phase==='etape')return this.choose(this.choice[1]);if(this.phase==='pause'){this.phase='dig';this.open();this.emit('resume')}}
 open(){let k=this.next||'tendre';this.next=null;const last=this.vein.k;if(k==='mystere'){const m=layer(layerOf(this.row)).m;k=m[Math.floor(this.rnd()*m.length)]}
  const m=k!==last?1.2:.8;this.veins.push({k,a:this.row,b:Math.min(start(layerOf(this.row)+1),this.row+VEIN),m});this.nv++;if(this.veins.length>5)this.veins.shift();this.choice=null;this.emit('vein',{k,m:KIND[k]?.m,n:this.kind.n,vary:m})}
 step(dt,inp){this.t+=dt;const w=Math.max(0,inp.w||0),c=Math.max(0,inp.cad||0);
  this.pw+=(w-this.pw)*(1-Math.exp(-dt/2));this.cad+=(c-this.cad)*(1-Math.exp(-dt/.8));
  this.pt=(c>20||w>12)?1.5:Math.max(0,this.pt-dt);const e=this.e;
  if(this.trip>0&&(this.trip-=dt)<=0){this.trip=0;this.money+=this.load;this.total+=this.load;this.emit('sold',this.load);this.load=this.pend;this.pend=0}
  if(this.riding){this.ped+=dt;this.regul(dt,c);this.adapt(dt,w,e,c)}
  const sp=this.speed/this.kind.w,rest=this.phase!=='dig';
  if(rest){this.hot+=dt;if(this.hot>20){this.strong=e>.62&&this.riding?this.strong+dt:0;if(this.strong>4||(this.hot>75&&this.riding))return this.resume()}}
  // les taupes grignotent toutes seules ; le cycliste, lui, casse la roche à chaque coup de pédale
  this.macc+=1.3*this.lv.taupe/(this.lv.taupe+7)*sp*(1+.5*this.gifts.equipe/(1+.5*this.gifts.equipe))*(rest?.5:1)*dt;while(this.macc>=1){this.macc--;if(this.phase==='etape'||(this.phase==='pause'&&this.row>=this.vein.b))break;this.block(1)}
  if(!rest&&this.riding)this.acc+=2*sp*gain(e/(this.cal<75?.72:this.kind.t))*(this.boost>0?1.4:1)*dt;
  this.boost=Math.max(0,this.boost-dt);const p=Math.floor(this.ph);this.ph+=this.cad/30*dt;
  if(Math.floor(this.ph)>p&&this.riding){const n=this.phase==='dig'?Math.floor(this.acc):0;this.acc-=n;this.emit('stroke',{n,dig:this.phase==='dig'});for(let i=0;i<n&&this.phase==='dig';i++)this.block()}}
 // puissance de la foreuse, puis ce qu'il en reste face à la roche
 get power(){return ln(1.22)*this.lv.trepan+ln(1.02)*this.lv.taupe+ln(1.15)*this.gifts.lime}
 get speed(){const r=this.row;return Math.exp(this.power-(r<MOON||!this.hard?W1*Math.min(MOON-60,Math.max(0,r-60)):this.hard+W2*(r-start(layerOf(r)))))}
 get worth(){return cap(lval(this.row)+ln(1.25)*this.lv.radar+ln(1.3)*this.gifts.gants-this.S)}
 block(mole){const V=this.kind.v*this.vein.m*this.worth;this.k++;this[this.trip>0?'pend':'load']+=V;this.emit('block',{r:this.row,i:this.k-1,mole});
  if(!this.trip&&this.load>=this.cap){this.trip=this.tripT;this.emit('trip')}
  if(this.k<PER)return;this.k=0;const T=find(this.row),L0=layerOf(this.row);this.row++;this.emit('row',this.row);
  if(this.row>=MOON&&this.row===start(layerOf(this.row)))this.hard=this.power-ln(PACE);
  // les pièces ne rentrent plus dans la benne : nouvelle monnaie, prix et avoirs divisés pareil
  if(this.cost('trepan')>1e45){const d=ln(1e42);this.S+=d;for(const k of ['money','total','load','pend'])this[k]*=Math.exp(-d);this.emit('era')}
  if(T){const v=24*this.worth*(1+this.gifts.aimant);this.money+=v;this.total+=v;this.finds++;this.emit('found',{...T,L:L0,v})}
  const edge=start(L0+1);
  if(this.row>=edge){this.phase='etape';this.hot=0;this.strong=0;this.acc=0;this.choice=[0,1,2].map(i=>GK[(L0*3+i)%5]);return this.emit('etape',L0)}
  if(this.row===this.vein.b-1&&this.vein.b<edge){this.choice=['mystere','tendre','granite'];this.emit('choice')}
  if(this.row>=this.vein.b){if(this.nv%3===0&&edge-this.row>6){this.phase='pause';this.hot=0;this.strong=0;this.emit('pause')}else this.open()}}
 // la régularité compte, quelle que soit la cadence ; un écart fige la jauge, il ne la vide pas
 regul(dt,c){this.ht=(this.ht||0)+dt;if(this.ht>=.5){this.ht=0;this.hist.push(c);if(this.hist.length>16)this.hist.shift()}
  const n=this.hist.length;if(n<10||this.boost>0)return;const m=this.hist.reduce((a,b)=>a+b)/n,s=Math.sqrt(this.hist.reduce((a,b)=>a+(b-m)**2,0)/n);this.steady=m>35&&s<4.5;
  if(this.steady&&(this.elan+=dt/28)>=1){this.elan=0;this.boost=14+6*this.gifts.ressort;this.emit('elan')}}
 // repère personnel : trouvé pendant l'échauffement, puis il bouge doucement
 adapt(dt,w,e,c){if(this.cal<75){const b=this.cal;this.cal+=dt;if(b>25){this.cs=(this.cs||0)+w*dt;this.cn=(this.cn||0)+dt}
   if(this.cal>=75&&this.cn){const m=this.cs/this.cn/.72;this.ref=Math.max(25,Math.min(this.ref*1.7,Math.max(this.ref*.5,m)));this.emit('ref',this.ref)}return}
  this.stall=c<48&&e>.45?this.stall+dt:0;if(this.stall>8){this.stall=0;this.ref*=.93;this.emit('ease')}
  this.fast=e>1.12&&c>68?(this.fast||0)+dt:Math.max(0,(this.fast||0)-dt);if(this.fast>75){this.fast=0;this.ref*=1.04}}
}
// Cycliste simulé : sert au robot, et au mode « sans home trainer »
class Rider{constructor(o){Object.assign(this,{ref:110,cad:78,jit:2,lazy:0,phi:0},o);this.x=0;this.c=0}
 step(dt,target,on=true){this.phi+=dt;const t=target<0?.7:target||.6,go=on&&!(this.lazy&&Math.sin(this.phi/17)>1-this.lazy);
  this.x+=((go?t*this.ref*(1+.07*Math.sin(this.phi*.6)+(Math.random()-.5)*.08):0)-this.x)*Math.min(1,dt*1.2);
  this.c+=((go?this.cad+this.jit*Math.sin(this.phi*.9)+(Math.random()-.5)*this.jit:0)-this.c)*Math.min(1,dt*2);return{w:this.x,cad:this.c}}}
const API={NX,NZ,PER,VEIN,KIND,UP,GIFT,OBJ,REF,layer,start,layerOf,kindOf,find,depth,dist,gain,Dig,Rider};
if(typeof module!=='undefined')module.exports=API;else root.CORE=API;
})(typeof window!=='undefined'?window:globalThis);
