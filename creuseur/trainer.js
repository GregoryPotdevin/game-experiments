// Home trainer en Bluetooth, depuis Chrome sur Android ou ordinateur.
// FTMS (0x1826) lit et freine ; puissance (0x1818) et cadence (0x1816) lisent seulement.
(root=>{
const u16=(d,o)=>d.getUint16(o,true),s16=(d,o)=>d.getInt16(o,true);
// Indoor Bike Data, 0x2AD2. Un champ absent reste undefined : certains appareils envoient les données en deux messages.
function bike(d){const f=u16(d,0),r={};let o=2;const has=b=>f>>b&1;
 if(!has(0)){r.speed=u16(d,o)/100;o+=2}if(has(1))o+=2;if(has(2)){r.cad=u16(d,o)/2;o+=2}if(has(3))o+=2;if(has(4))o+=3;if(has(5)){r.level=s16(d,o);o+=2}if(has(6)){r.w=s16(d,o);o+=2}return r}
// Compteur de tours de pédalier : cadence entre deux messages
class Crank{read(rev,t,now){const p=this.p;if(!p||rev!==p.rev){this.p={rev,t,now};if(p){const dt=((t-p.t)&65535)/1024,n=(rev-p.rev)&65535;if(dt>0&&n<20)this.cad=n/dt*60}else this.cad=0}else if(now-p.now>2500)this.cad=0;return Math.min(200,this.cad||0)}}
function power(d,cr,now){const f=u16(d,0),r={w:s16(d,2)};let o=4;if(f&1)o+=1;if(f&4)o+=2;if(f&16)o+=6;if(f&32)r.cad=cr.read(u16(d,o),u16(d,o+2),now);return r}
function csc(d,cr,now){const f=d.getUint8(0);let o=1;if(f&1)o+=6;return f&2?{cad:cr.read(u16(d,o),u16(d,o+2),now)}:{}}
const enc={slope(p){const v=new DataView(new ArrayBuffer(7));v.setUint8(0,0x11);v.setInt16(1,0,true);v.setInt16(3,Math.round(p*100),true);v.setUint8(5,40);v.setUint8(6,51);return v.buffer},
 level(x){const v=new DataView(new ArrayBuffer(3));v.setUint8(0,4);v.setInt16(1,Math.round(x*10),true);return v.buffer},
 watts(w){const v=new DataView(new ArrayBuffer(3));v.setUint8(0,5);v.setInt16(1,Math.round(w),true);return v.buffer}};
// Dosage du freinage, de 0 (roue libre) à 1. Monte lentement, relâche vite.
class Brake{constructor(){this.L=.12}
 step(dt,target,e,cad,riding){let v=0;if(!riding||target===0)v=this.L>.08?-.3:0;else if(e>1.2)v=-.15;else if(cad<50)v=-.12;else if(target<0)v=this.L<.14?.03:-.03*(this.L>.16);else{const x=target-e;v=Math.abs(x)<.07?0:Math.max(-.09,Math.min(.055,x*.22))}
  return this.L=Math.max(.05,Math.min(1,this.L+v*dt))}}
class Trainer{
 constructor(cb){this.cb=cb;this.d={w:0,cad:0};this.at=0;this.brake=new Brake;this.mode=null;this.sent=null;this.sentAt=0;this.name='';this.on=false;this.bad={}}
 static ok(){return typeof navigator!=='undefined'&&!!navigator.bluetooth&&isSecureContext}
 async connect(){const S=[0x1826,0x1818,0x1816];this.dev=await navigator.bluetooth.requestDevice({filters:S.map(s=>({services:[s]})),optionalServices:S});this.name=this.dev.name||'Appareil sans nom';
  if(!this.bound){this.bound=1;this.dev.addEventListener('gattserverdisconnected',()=>{if(this.quit)return;this.on=false;this.cb('lost');this.retry()})}await this.open()}
 async retry(){for(let i=0;i<30&&!this.on&&!this.quit;i++){await new Promise(r=>setTimeout(r,Math.min(1000*(i+1),6000)));try{await this.open();return}catch{}}if(!this.on)this.cb('gone')}
 async open(){const g=await this.dev.gatt.connect();this.cp=null;this.mode=null;this.sent=null;let ok=0;const svc=async u=>{try{return await g.getPrimaryService(u)}catch{return null}};
  const f=await svc(0x1826);if(f){await this.sub(f,0x2AD2,d=>bike(d));ok=1;await this.control(f)}
  if(!f){const p=await svc(0x1818),c=new Crank;if(p){await this.sub(p,0x2A63,d=>power(d,c,Date.now()));ok=1;this.hasW=true}const s=await svc(0x1816),k=new Crank;if(s){await this.sub(s,0x2A5B,d=>csc(d,k,Date.now()));ok=1}}
  if(!ok){this.dev.gatt.disconnect();throw Error('Aucune mesure de vélo sur cet appareil')}this.on=true;this.at=Date.now();this.cb('ready')}
 async sub(s,u,parse){const c=await s.getCharacteristic(u);c.addEventListener('characteristicvaluechanged',e=>{const r=parse(e.target.value);if(r.w!==undefined){this.d.w=r.w;this.hasW=true}if(r.cad!==undefined){this.d.cad=r.cad;this.hasC=true}if(r.speed!==undefined)this.d.speed=r.speed;this.at=Date.now()});await c.startNotifications()}
 async control(f){try{let feat=0;try{feat=(await(await f.getCharacteristic(0x2ACC)).readValue()).getUint32(4,true)}catch{}
   try{const r=await(await f.getCharacteristic(0x2AD6)).readValue();this.range=[s16(r,0)/10,s16(r,2)/10]}catch{this.range=[0,100]}
   const cp=await f.getCharacteristic(0x2AD9);cp.addEventListener('characteristicvaluechanged',e=>{const v=e.target.value;if(v.getUint8(0)===0x80&&v.getUint8(2)!==1)this.refused(v.getUint8(1))});await cp.startNotifications();this.cp=cp;
   this.modes=[feat>>13&1&&'slope',feat>>2&1&&'level',feat>>3&1&&'watts'].filter(Boolean);if(!this.modes.length)this.modes=['slope'];
   await this.write(new Uint8Array([0]).buffer);await this.write(new Uint8Array([7]).buffer);this.mode=this.modes.find(m=>!this.bad[m])||null}catch(e){this.cp=null;this.mode=null}}
 refused(op){const m={0x11:'slope',4:'level',5:'watts'}[op];if(m&&m===this.mode){this.bad[m]=1;this.mode=this.modes.find(x=>!this.bad[x])||null;this.sent=null;this.cb('mode')}}
 write(b){return this.q=(this.q||Promise.resolve()).catch(()=>{}).then(()=>this.cp&&(this.cp.writeValueWithResponse?this.cp.writeValueWithResponse(b):this.cp.writeValue(b)))}
 // sans capteur de puissance, l'effort est estimé avec la cadence seule
 read(ref){const old=Date.now()-this.at>4000;if(old||!this.on)return{w:0,cad:0};const c=this.hasC?this.d.cad:(this.d.speed||0)*2.6;return{w:this.hasW?this.d.w:ref*.75*(c/75)**1.5,cad:this.hasC?c:this.d.w>12?Math.max(c,60):c}}
 drive(dt,target,e,cad,riding,ref){const L=this.brake.step(dt,target,e,cad,riding);if(!this.on||!this.mode||this.busy||Date.now()-this.sentAt<1000)return;
  const x=this.mode==='slope'?Math.round((L*9-1)*10)/10:this.mode==='level'?Math.round(this.range[0]+(this.range[1]-this.range[0])*L*.7):Math.round(Math.max(20,Math.min(ref*1.05,(target<0?.6:target)*ref*Math.min(1,cad/55)))/3)*3;
  if(x===this.sent)return;this.sent=x;this.sentAt=Date.now();this.busy=true;this.write(enc[this.mode](x)).catch(()=>{this.sent=null}).finally(()=>this.busy=false)}
 // page cachée ou partie finie : on relâche tout de suite
 relax(){this.brake.L=.05;if(!this.on||!this.mode)return;const x=this.mode==='slope'?0:this.mode==='level'?this.range[0]:25;this.sent=x;this.sentAt=Date.now();this.write(enc[this.mode](x)).catch(()=>{})}
 async close(){this.quit=true;try{if(this.cp&&this.on){if(this.mode==='slope')await this.write(enc.slope(0));await this.write(new Uint8Array([1]).buffer)}}catch{}try{this.dev?.gatt.disconnect()}catch{}this.on=false}}
const API={bike,power,csc,Crank,enc,Brake,Trainer};if(typeof module!=='undefined')module.exports=API;else root.BT=API;
})(typeof window!=='undefined'?window:globalThis);
