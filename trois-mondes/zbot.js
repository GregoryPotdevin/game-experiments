// Robot : marche dans le vrai monde (collisions), grandit, avale, débloque, s'équipe au mieux. Usage : node zbot.js [heuresMax] ; BOOST, HARD, SAVE, OLD
const {ZCore}=require('./zcore.js'),fs=require('fs');const c=new ZCore({hard:+process.env.HARD||0}),dt=.2,BO=+process.env.BOOST||0,MAXH=+(process.argv[2]||16);if(process.env.OLD)c.load(fs.readFileSync(process.env.OLD,'utf8'));
let goal=null,home=false,wait=0,buys=0,mi=0,det=0,da=0,ns=0,ct=0,cd=0,stuck=0,kt=0,kb=1e9,kg,sells=0,zero=0,maxgap=0,lastS=0;const marks=[2,5,10,15,30,60,120,180,240,300,360,420,480,540,600,660,720],out=[],gr=[],log=[],t0=Date.now();
const rate=(f,B=f.bag*f.shrink)=>{const L=150*1.32**c.s;return f.price*(B/(B*1.5/(f.power*(1+BO/dt))+L/f.speed+B/f.power*.2+3)*(1+.01*f.range)+f.help*1.4)};
const F=()=>{const f={};for(const k in Z.S0)f[k]=c.val(k);return f};
function dress(){let b=null,m=-1;const by={};for(const id of c.own)(by[Z.ITEMS[id].s]??=[]).push(id);const S=Object.keys(by),rec=(i,w)=>{if(i===S.length){c.worn=w;c.f=c.gear();const r=rate(F());if(r>m){m=r;b={...w}}return}for(const id of by[S[i]])rec(i+1,{...w,[S[i]]:id})};if(c.own.length<14)rec(0,{});else for(const k in Z.SETS){const w={};for(const s of S)w[s]=by[s].find(i=>Z.ITEMS[i].k===k)||by[s][0];c.worn=w;c.f=c.gear();const r=rate(F());if(r>m){m=r;b=w}}c.worn=b||{};c.calc()}
function shop(){for(let g=0;g<300;g++){
  if(c.canG()){c.grow();gr.push((c.time/60).toFixed(0));goal=null;continue}
  if(c.dem<7&&c.s>=c.dem&&c.canD()){c.buyD();goal=null;continue}
  for(let i=1;i<8;i++)if(!c.zn[i]&&c.zcost(i)<=c.money*.5&&i<=c.s+1)c.buyZ(i);
  for(const id in Z.ITEMS)if(!c.own.includes(id)&&Z.ITEMS[id].z!==undefined&&c.zn[Z.ITEMS[id].z]&&c.icost(id)<c.money*.4){c.buyI(id);dress()}
  const f=F(),r0=rate(f);let b=null,v=0;for(const k in Z.S0){if(c.lv[k]>=Z.S0[k].max||k==='radar')continue;const u={...f};u[k]=c.val(k,c.lv[k]+1);const w=(rate(u)-r0)/c.cost(k);if(w>v){v=w;b=k}}
  if(!b)return;const near=c.s<7&&c.done>=c.need()*.7;if(near&&c.gcost()<c.cost(b)*4+c.money*1.5&&c.money<c.gcost()&&c.gcost()/r0<900)return;if(c.dem<=c.s&&c.dem<7&&c.dcost()<c.cost(b)*2)return;if(c.cost(b)>c.money)return;c.buy(b);buys++}}
function pick(){let b=null,m=-1;for(const o of c.T){if(!o.on||o.t>c.s||!c.open(o))continue;const d=Math.max(0,Math.hypot(o.x-c.x,o.z-c.z)-o.r-c.range),T=Z.TYPE[o.ty],q=Math.min(o.hp,c.bagMax()-c.bag),D=Math.hypot(o.x-c.sx,o.z-c.sz)*.35,v=q*T.p**.5/((d+D)/c.speed+q*T.e/(c.power*(1+BO/dt))+(o.in!==undefined?2:0)+.4);if(v>m){m=v;b=o}}return b}
dress();while(c.time<MAXH*3600&&!c.fin){let mx=0,mz=0,D=0;if(c.full&&!home){home=true}
 if(home){if(c.bag<1){home=false;goal=null;shop()}else{mx=c.sx-c.x;mz=c.sz-c.z;D=Math.hypot(mx,mz);if(D<c.halo()*.8&&!c.fly)mx=mz=0;}}
 if(!home){if(!goal||!goal.on||goal.t>c.s){goal=pick();wait=c.time}else if(c.time-wait>25+goal.r/c.speed*3){goal=pick();wait=c.time}
  if(!goal){if(c.bag>=1)home=true;else shop()}else{mx=goal.x-c.x;mz=goal.z-c.z;D=Math.hypot(mx,mz);if(D<c.range*.7+goal.r*.6){const need=goal.in!==undefined&&c.ob&&c.ob.occ===goal.i;if(goal.in===undefined||need){mx=mz=0}else if(D<c.range*.4+goal.r)mx=mz=0}}}
 if(mx||mz){const key=home?'h':goal;if(det>c.time){const q=Math.atan2(mx,mz)+da;mx=Math.sin(q);mz=Math.cos(q)}else if(c.time-ct>1.6){if(kg===key&&cd-D<c.speed*.25){ns++;det=c.time+Math.min(14,(5+ns*8)/c.speed);da=(ns%4<2?1:-1)*(1.1+ns%3*.35)}else ns=0;cd=D;ct=Math.max(c.time,det)}
  if(kg!==key||D<kb-1){if(kg!==key)cd=1e9;kg=key;kb=D;kt=c.time}else if(c.time-kt>45){stuck++;if(stuck<5)log.push('BLOQUÉ '+[c.time|0,c.x|0,c.z|0,'s'+c.s,home?'base':'t'+goal.t+' '+(goal.x|0)+','+(goal.z|0)].join(' '));kt=c.time;goal=null}}
 c.step(dt,mx,mz,BO);for(const e of c.ev){if(e.k==='sell'){sells++;maxgap=Math.max(maxgap,c.time-lastS);lastS=c.time;if(e.g<.5)zero++}if(e.k==='vip')dress();if(e.k==='obj'&&process.env.V)log.push(e.o.t)}c.ev.length=0;if(c.time%20<dt)shop();
 if(process.env.SAVE&&gr.length>(globalThis.sv||0)){globalThis.sv=gr.length;globalThis.at=c.time+Math.min(900,60*gr.length*2)}if(globalThis.at&&c.time>=at){globalThis.at=0;fs.writeFileSync('saves/alien-'+c.s+'.json',c.save())}
 while(mi<marks.length&&c.time>=marks[mi]*60){out.push(marks[mi]+'min:'+(c.done/Z.TOTAL*100).toPrecision(2)+'%');mi++}
 if(Date.now()-t0>100000){out.push('TIMEOUT');break}}
console.log('fin',c.fin,(c.time/3600).toFixed(2)+'h',(c.done/Z.TOTAL*100).toFixed(2)+'%','achats',buys,'ventes',sells,'à zéro',zero,'écart max',(maxgap/60).toFixed(1)+'min','blocages>45s',stuck,log.join(' | '),'\n tailles(min)',gr+'','\n',out.join(' '),'\n',JSON.stringify(c.lv),'dem',c.dem,'zones',c.zn.join(''),'objets',c.own.length,JSON.stringify(c.worn),'VIP',c.found(),((Date.now()-t0)/1000|0)+'s');
