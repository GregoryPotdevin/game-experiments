// Règles du jeu, sans affichage : la même chose tourne dans le navigateur et dans bot.js.
// Tout se compte en effort relatif : 1 = l'allure où l'on peut encore parler. Jamais en watts bruts.
(root=>{
const NX=7,NZ=5,PER=NX*NZ,VEIN=6,END=60;
// t : effort visé, w : travail par bloc, v : valeur
const KIND={
 gazon:{n:'Gazon',t:.6,w:.85,v:1,c:'#6cc070'},
 tendre:{n:'Terre tendre',d:'Tranquille',t:.65,w:1,v:1,c:'#b5653a'},
 granite:{n:'Granite',d:'Ferme, rapporte le double',t:.95,w:1.45,v:2.2,c:'#8d93a8'},
 mystere:{n:'Mystère',d:'Personne ne sait',t:.7,w:1,v:1,c:'#8f74b8'},
 sable:{n:'Sable',t:.55,w:.6,v:.9,c:'#f2cf7a',m:'Du sable ! Ça file tout seul.'},
 guimauve:{n:'Guimauve',t:.6,w:.95,v:1.7,c:'#ff9ec4',m:'De la guimauve. Les géologues sont perplexes.'},
 gruyere:{n:'Gruyère',t:.7,w:.75,v:1.5,c:'#ffd23f',m:'Du gruyère. Les trous sont déjà faits.'},
 or:{n:'Filon d’or',t:.9,w:1.3,v:3.2,c:'#ffb21e',m:'De l’or ! Ou du chocolat emballé. On vend pareil.'}};
const UP={
 trepan:{n:'Trépan',d:'Creuse 22 % plus vite',c:22,g:2.35,max:9},
 benne:{n:'Benne',d:'Plus grande, moins de trajets',c:34,g:2.6,max:7},
 taupe:{n:'Taupe stagiaire',d:'Creuse un peu, même en pause',c:70,g:3,max:5},
 radar:{n:'Radar',d:'Tout vaut 25 % de plus',c:90,g:3.1,max:5}};
const TRES=[
 [4,'nain','Nain de jardin','Il descend chaque année un peu plus. Il refuse d’en parler.'],
 [9,'chaussette','L’autre chaussette','Celle qui manquait. Elle va bien. Elle a refait sa vie.'],
 [14,'canape','Canapé disparu','Avec, entre les coussins, 4 euros et une télécommande.'],
 [19,'telephone','Cabine téléphonique','Ça sonne. C’est pour toi. C’est une enquête de satisfaction.'],
 [24,'caddie','Caddie','La pièce est encore dedans. Record du monde.'],
 [29,'dino','Dinosaure au bain','Pas éteint du tout. Il demande juste une serviette.'],
 [34,'piano','Piano','Désaccordé depuis le Jurassique.'],
 [39,'laveuse','Machine à laver','Programme « très long ». Il reste 3 minutes, dit-elle depuis 1987.'],
 [44,'feu','Feu rouge','Aucune voiture à la ronde. Tu attends quand même un peu.'],
 [49,'ovni','Soucoupe','Mal garée. Le conducteur a laissé un mot d’excuse.'],
 [54,'coffre','Coffre au trésor','À l’intérieur : un coffre plus petit. Il faut toujours recommencer.']
].map(([r,id,n,t],i)=>({r,id,n,t,x:[-2,2,0,-1,2,0,-2,1,-2,1,0][i],v:Math.round(20*1.38**i)}));
const depth=r=>.35*r*r+.4*r;                       // mètres affichés
const gain=x=>x<=0?0:x<=1?x:Math.min(1.1,1+(x-1)*.5); // x : effort fourni sur effort visé. Forcer ne rapporte presque rien
const REF={enfant:45,tranquille:110,habitue:170};
class Dig{
 constructor(o={}){Object.assign(this,{ref:o.ref||110,row:0,k:0,acc:0,money:0,total:0,load:0,pend:0,trip:0,lv:{trepan:0,benne:0,taupe:0,radar:0},veins:[{k:'gazon',a:0,b:VEIN,m:1}],
  phase:'dig',choice:null,next:null,found:[],pw:0,cad:0,elan:0,boost:0,cal:0,calW:[],t:0,ped:0,pt:0,hot:0,stall:0,strong:0,easy:0,seed:o.seed||Math.random()},o.save||{});this.ev=[];this.hist=[]}
 save(){const{ev,hist,choice,...s}=this;return JSON.parse(JSON.stringify(s))}
 rnd(){this.seed=(this.seed*9301.13+.49297)%1;return this.seed}
 emit(t,d){this.ev.push({t,d})}
 get vein(){return this.veins[this.veins.length-1]}
 get kind(){return KIND[this.vein.k]}
 get cap(){return 26*1.75**this.lv.benne}
 get e(){return this.pw/this.ref}
 get riding(){return this.pt>0}
 get tripT(){return Math.max(2.5,5-this.lv.benne*.4)}
 // effort visé, transmis au home trainer
 target(){if(!this.riding||this.phase==='end')return 0;if(this.phase==='pause')return .4;if(this.cal<75)return -1;return this.kind.t}
 cost(id){const u=UP[id];return this.lv[id]>=u.max?Infinity:Math.round(u.c*u.g**this.lv[id])}
 can(id){return this.money>=this.cost(id)}
 best(){return ['trepan','taupe','benne','radar'].filter(i=>this.can(i)).sort((a,b)=>this.cost(a)*(a==='trepan'?.6:1)-this.cost(b)*(b==='trepan'?.6:1))[0]}
 buy(id){if(!this.can(id))return false;this.money-=this.cost(id);this.lv[id]++;this.emit('buy',id);return true}
 choose(k){if(!this.choice||!this.choice.includes(k))return;this.next=k;this.choice=null;this.emit('chosen',k)}
 softer(){this.ref*=.8;this.easy++;this.emit('softer')}
 resume(){if(this.phase==='pause'){this.phase='dig';this.open();this.emit('resume')}}
 open(){let k=this.next||'tendre';this.next=null;const last=this.vein.k;if(k==='mystere'){k=['sable','guimauve','gruyere','or'][Math.floor(this.rnd()*4)]}
  const m=k!==last?1.2:.8;this.veins.push({k,a:this.row,b:Math.min(END,this.row+VEIN),m});this.choice=null;this.emit('vein',{k,m:KIND[k].m,vary:m})}
 step(dt,inp){this.t+=dt;const w=Math.max(0,inp.w||0),c=Math.max(0,inp.cad||0);
  this.pw+=(w-this.pw)*(1-Math.exp(-dt/2));this.cad+=(c-this.cad)*(1-Math.exp(-dt/.8));
  this.pt=(c>20||w>12)?1.5:Math.max(0,this.pt-dt);const e=this.e;
  if(this.trip>0&&(this.trip-=dt)<=0){this.trip=0;this.money+=this.load;this.total+=this.load;this.emit('sold',this.load);this.load=this.pend;this.pend=0}
  if(this.phase==='end')return;
  if(this.riding){this.ped+=dt;this.regul(dt,c);this.adapt(dt,w,e,c)}
  let v=this.lv.taupe*.13*1.22**this.lv.trepan;
  if(this.phase==='pause'){this.hot+=dt;if(this.hot>20){this.strong=e>.62&&this.riding?this.strong+dt:0;if(this.strong>4||(this.hot>75&&this.riding))return this.resume()}v*=.5}
  else if(this.riding)v+=2*1.22**this.lv.trepan*gain(e/(this.cal<75?.72:this.kind.t))*(this.boost>0?1.4:1);
  this.boost=Math.max(0,this.boost-dt);
  this.acc+=v/this.kind.w*dt;while(this.acc>=1&&this.phase!=='end'){this.acc--;if(this.phase==='pause'&&this.row>=this.vein.b){this.acc=0;break}this.block()}}
 block(){const V=this.kind.v*this.vein.m*1.03**this.row*1.25**this.lv.radar;this.k++;this[this.trip>0?'pend':'load']+=V;this.emit('block',{r:this.row,i:this.k-1});
  if(!this.trip&&this.load>=this.cap){this.trip=this.tripT;this.emit('trip')}
  if(this.k>=PER){this.k=0;const T=TRES.find(t=>t.r===this.row);this.row++;this.emit('row',this.row);
   if(T){const v=T.v*1.25**this.lv.radar;this.money+=v;this.total+=v;this.found.push(T.id);this.emit('found',{...T,v:Math.round(v)})}
   if(this.row>=END){this.money+=this.load+this.pend;this.total+=this.load+this.pend;this.load=this.pend=0;this.trip=0;this.phase='end';this.choice=null;return this.emit('end')}
   if(this.row===this.vein.b-1&&this.vein.b<END){this.choice=['mystere','tendre','granite'];this.emit('choice')}
   if(this.row>=this.vein.b){if(this.veins.length%3===0){this.phase='pause';this.hot=0;this.strong=0;this.emit('pause')}else this.open()}}}
 // la régularité compte, quelle que soit la cadence ; un écart fige la jauge, il ne la vide pas
 regul(dt,c){this.ht=(this.ht||0)+dt;if(this.ht>=.5){this.ht=0;this.hist.push(c);if(this.hist.length>16)this.hist.shift()}
  const n=this.hist.length;if(n<10||this.boost>0)return;const m=this.hist.reduce((a,b)=>a+b)/n,s=Math.sqrt(this.hist.reduce((a,b)=>a+(b-m)**2,0)/n);this.steady=m>35&&s<4.5;
  if(this.steady&&(this.elan+=dt/28)>=1){this.elan=0;this.boost=14;this.emit('elan')}}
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
const API={NX,NZ,PER,VEIN,END,KIND,UP,TRES,REF,depth,gain,Dig,Rider};
if(typeof module!=='undefined')module.exports=API;else root.CORE=API;
})(typeof window!=='undefined'?window:globalThis);
