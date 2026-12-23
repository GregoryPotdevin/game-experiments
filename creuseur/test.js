// Vérifie la liaison avec un faux home trainer. Usage : node test.js
const assert=require('assert'),BT=require('./trainer.js'),{Dig}=require('./core.js');
const hex=(...a)=>new DataView(Uint8Array.from(a).buffer),le=(n)=>[n&255,n>>8&255];
// décodage
let r=BT.bike(hex(0x44,0,...le(2500),...le(180),...le(145)));assert.deepEqual(r,{speed:25,cad:90,w:145});
r=BT.bike(hex(0x7f,0,...le(2400),...le(170),...le(168),1,0,0,...le(12),...le(210)));assert.equal(r.w,210);assert.equal(r.cad,85); // tous les champs, sans la vitesse
let c=new BT.Crank;BT.power(hex(0x20,0,...le(200),...le(65535),...le(65000)),c,0);r=BT.power(hex(0x20,0,...le(205),...le(0),...le((65000+682)&65535)),c,700);assert.equal(r.w,205);assert(Math.abs(r.cad-90)<1,'compteur qui repasse par zéro');
c=new BT.Crank;BT.csc(hex(3,1,0,0,0,1,0,...le(10),...le(1000)),c,0);r=BT.csc(hex(3,2,0,0,0,1,0,...le(11),...le(1000+1024)),c,1000);assert.equal(Math.round(r.cad),60);
assert.deepEqual([...new Uint8Array(BT.enc.slope(-2.5))],[0x11,0,0,6,255,40,51]);assert.deepEqual([...new Uint8Array(BT.enc.watts(180))],[5,180,0]);assert.deepEqual([...new Uint8Array(BT.enc.level(12.5))],[4,125,0]);
// faux appareil
const now={t:1e12};Date.now=()=>now.t;Object.defineProperty(globalThis,'isSecureContext',{value:true});
function fake({services=[0x1826],feat=1<<13,refuse=[]}={}){const log=[],L={},dev=new EventTarget;const ch=u=>({addEventListener:(e,f)=>L[u]=f,startNotifications:async()=>{},readValue:async()=>u===0x2ACC?hex(0,0,0,0,feat&255,feat>>8&255,0,0):hex(0,0,...le(1000),1,0),
  writeValueWithResponse:async b=>{const a=[...new Uint8Array(b)];log.push(a);L[u]?.({target:{value:hex(0x80,a[0],refuse.includes(a[0])?2:1)}})}});
 Object.assign(dev,{name:'Faux trainer',gatt:{connect:async()=>({getPrimaryService:async s=>{if(!services.includes(s))throw Error('absent');return{getCharacteristic:async u=>ch(u)}}}),disconnect(){}}});
 Object.defineProperty(globalThis,'navigator',{configurable:true,value:{bluetooth:{requestDevice:async()=>dev}}});return{dev,log,push:(u,v)=>L[u]({target:{value:v}})}}
const flush=()=>new Promise(r=>setImmediate(r));
(async()=>{
 // boucle complète : le cycliste garde sa cadence et son braquet, seul le freinage change son effort
 for(const [nom,ref,mul] of [['enfant',45,.55],['tranquille',110,1],['sportif',200,1.5]]){const f=fake(),tr=new BT.Trainer(()=>{});await tr.connect();assert.equal(tr.mode,'slope');assert.deepEqual(f.log.slice(0,2),[[0],[7]]);
  const g=new Dig({ref,seed:.4});let sl=0,max=0,gr=[],te=[],jump=0,last=0;for(let i=0;i<20*60*20&&g.phase!=='etape';i++){now.t+=50;if(i%10===0){const w=Math.max(8,mul*(62+22*sl)*(1+.05*Math.sin(i/90)));f.push(0x2AD2,hex(0x44,0,...le(2500),...le(156),...le(Math.round(w))))}
   const x=tr.read(g.ref);g.step(.05,x);tr.drive(.05,g.target(),g.e,x.cad,g.riding,g.ref);if(i%20===0)await flush();const s=f.log.filter(a=>a[0]===0x11).pop();if(s){sl=((s[3]|s[4]<<8)<<16>>16)/100;jump=Math.max(jump,Math.abs(sl-last));last=sl}
   if(g.cal>=75){max=Math.max(max,g.e);const T=g.t-(g.vt||0);if(g.phase==='dig')(g.vein.k==='granite'?gr:g.vein.k==='tendre'?te:[]).push(g.e)}if(g.choice)g.choose(g.veins.length%2?'granite':'tendre');const b=g.best();if(b)g.buy(b);g.ev.length=0}
  const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;console.log(nom.padEnd(11),`fin ${(g.t/60).toFixed(1)} min, repère ${Math.round(g.ref)} W, tendre ${avg(te).toFixed(2)}, granite ${avg(gr).toFixed(2)}, max ${max.toFixed(2)}, plus gros saut de pente ${jump.toFixed(1)} %`);
  assert(max<1.2,'jamais au-dessus du plafond');assert(avg(gr)>avg(te)+.12,'le granite se sent');assert(jump<=1,'pas d’à-coup');
  for(let i=0;i<120;i++){now.t+=50;g.step(.05,{w:0,cad:0});tr.drive(.05,g.target(),0,0,g.riding,g.ref);await flush()}assert(tr.sent<=-.5+.01,'arrêt : tout se relâche, reste '+tr.sent)}
 // commande refusée : on passe à la suivante
 let f=fake({feat:1<<13|1<<3,refuse:[0x11]}),t=new BT.Trainer(()=>{});await t.connect();now.t+=2000;t.drive(.05,.6,.3,80,true,110);await flush();assert.equal(t.mode,'watts');now.t+=2000;t.drive(.05,.6,.3,80,true,110);await flush();assert.equal(f.log.pop()[0],5);
 // capteur de puissance seul : lecture, pas de freinage, silence = zéro
 f=fake({services:[0x1818]});t=new BT.Trainer(()=>{});await t.connect();assert.equal(t.mode,null);f.push(0x2A63,hex(0,0,...le(130)));assert.equal(t.read(110).w,130);now.t+=5000;assert.equal(t.read(110).w,0);
 // coupure puis retour
 const ev=[];f=fake();t=new BT.Trainer(s=>ev.push(s));await t.connect();f.dev.dispatchEvent(new Event('gattserverdisconnected'));await new Promise(r=>setTimeout(r,1100));assert.deepEqual(ev,['ready','lost','ready']);assert(t.on);
 console.log('Bluetooth : tout passe');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
// très longue partie, avec sauvegarde et reprise : rien ne déborde, et un étage ne devient ni éclair ni interminable
{const {Dig,Rider}=require('./core.js');let g=new Dig({ref:110}),R=new Rider({}),n=0,lt=0,min=[];while(g.t<36e4){g.step(.4,R.step(.4,g.target()));const et=g.ev.some(e=>e.t==='etape');g.ev.length=0;if(et){min.push((g.t-lt)/60);lt=g.t;}if(g.choice)g.choose(g.choice[n++%3]);const b=g.best();if(b)g.buy(b);if(et)g=new Dig({save:JSON.parse(JSON.stringify(g.save()))})}
const late=min.slice(6),a=Math.min(...late),b=Math.max(...late);require('assert')(Number.isFinite(g.money+g.load+g.acc+g.macc+g.speed)&&a>20&&b<90,`longue partie : ${a} à ${b} min`);console.log(`100 h de jeu : ${min.length} étages, de ${a.toFixed(0)} à ${b.toFixed(0)} min chacun après la Terre`)}
