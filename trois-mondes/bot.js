// Robot : vise le plus gros accessible, vide son sac, achète ce qui se rembourse le plus vite.
const {Core,SK,STR,PERK,TOTAL}=require('./core.js');const id=process.argv[2],MAXH=+(process.argv[3]||14);const c=new Core(id,{hard:+process.argv[4]||0}),dt=.2;
const marks=[5,15,30,60,120,180,240,300,360,420,480,540,600],out=[],tiers=[];let mi=0,home=false,goal=null,wait=0,buys=0;const t0=Date.now();
function rate(s){const P=s.power,B=s.bag,trip=2*250/s.speed+4*B/P*0;return s.price*(B/(B/P+2*(80+c.str*55)/s.speed+3)*(1+.012*s.range)+s.help)}
function shop(){for(let g=0;g<200;g++){const S={};for(const k in SK)S[k]=c.val(k);S.price=c.price;const r0=rate(S);let best=null,bv=0;
  for(const k in SK){if(c.lv[k]>=SK[k].max||k==='radar')continue;const T={...S};T[k]=c.val(k,c.lv[k]+1);if(k==='price')T.price=c.price*SK.price.k;const v=(rate(T)-r0)/c.cost(k);if(v>bv){bv=v;best=k}
   const i=c.pk[k];if(i<2&&c.lv[k]>=PERK[i][0]){const U={...S};U[k]=S[k]*(k==='range'||k==='speed'?1.2:2);const w=(rate(U)-r0)/c.pcost(k,i);if(w>bv){bv=w;best=[k,i]}}}
  if(c.str<7&&c.money>=c.strCost()){c.buy('str');tiers.push((c.time/60).toFixed(0));goal=null;continue}
  if(!best)return;const cost=typeof best==='string'?c.cost(best):c.pcost(...best);
  if(c.str<7&&c.strCost()<cost*3&&c.strCost()/(r0)<900)return; if(cost>c.money)return;typeof best==='string'?c.buy(best):c.buyP(...best);buys++}}
function pick(){let b=null,m=-1e99;if(c.dig){for(let q=0;q<1500;q++){const i=Math.floor(Math.random()*c.N**2);if(!c.in[i]||c.L[i]>c.str)continue;const[x,z]=c.pos(i),v=c.L[i]*120-Math.hypot(x-c.x,z-c.z);if(v>m){m=v;b={x,z,r:0,i,L:c.L[i]}}}return b}
 for(const o of c.T)if(o.on&&o.t<=c.str){const d=Math.hypot(o.x-c.x,o.z-c.z),v=Math.min(o.hp,c.bagMax())/(d/c.speed+Math.min(o.hp,c.bagMax())/c.power+.3);if(v>m){m=v;b=o}}return b}
while(c.time<MAXH*3600&&!c.fin){let mx=0,mz=0;const full=c.bag>=c.bagMax()*.999;
 if(full)home=true;if(home){if(c.bag===0){home=false;goal=null;shop()}else{mx=-c.x;mz=-c.z}}
 if(!home){if(!goal||(c.dig?c.L[goal.i]>c.str||c.L[goal.i]>goal.L||c.time-wait>20:!goal.on)){goal=pick();wait=c.time}
  if(!goal){if(c.bag>0)home=true;else shop()}else{const d=Math.hypot(goal.x-c.x,goal.z-c.z);if(d>(c.dig?2:c.range*.8+goal.r)){mx=goal.x-c.x;mz=goal.z-c.z}}}
 if(c.sg&&(mx||mz)){if(globalThis.det>c.time){const q=Math.atan2(mx,mz)+globalThis.da;mx=Math.sin(q);mz=Math.cos(q)}else if(!(globalThis.ct>c.time-1.6)){const D=home?Math.hypot(c.x,c.z):Math.hypot(goal.x-c.x,goal.z-c.z);if(globalThis.cg===goal&&globalThis.ch===home&&globalThis.cd-D<c.speed*.25){globalThis.nb=(globalThis.nb||0)+1;globalThis.ns=(globalThis.ns||0)+1;globalThis.det=c.time+Math.min(14,(6+ns*8)/c.speed);globalThis.da=(ns%4<2?1:-1)*(1.1+ns%3*.35)}else globalThis.ns=0;globalThis.cg=goal;globalThis.ch=home;globalThis.cd=D;globalThis.ct=Math.max(c.time,globalThis.det||0)}}const px=c.x,pz=c.z;c.step(dt,mx,mz,+process.env.BOOST||0);if(c.sg){if(mx||mz){const D=home?Math.hypot(c.x,c.z):Math.hypot(goal.x-c.x,goal.z-c.z);if(globalThis.kg!==goal||globalThis.kh!==home||D<kb-1){globalThis.kg=goal;globalThis.kh=home;globalThis.kb=D;globalThis.kt=c.time}else if(c.time-kt>40){globalThis.nst=(globalThis.nst||0)+1;if(nst<6)console.log('BLOQUE',c.time.toFixed(0),c.x.toFixed(1),c.z.toFixed(1),'vers',home?'base':goal.t+' '+goal.x.toFixed(0)+','+goal.z.toFixed(0),'contre',c.sl&&(c.sl.o.k||c.sl.o.t));kt=c.time;goal=null}}};c.ev.length=0;if(c.time%30<dt)shop();
 for(const h of [1,2,5])if(process.env.SAVE&&c.time>=h*3600&&c.time<h*3600+dt){const o=JSON.parse(c.save());require('fs').mkdirSync('saves',{recursive:true});require('fs').writeFileSync(`saves/${id}-${h}.json`,JSON.stringify(o))}
 while(mi<marks.length&&c.time>=marks[mi]*60){out.push(marks[mi]+'min:'+(c.done/TOTAL*100).toPrecision(2)+'%');mi++}
 if(Date.now()-t0>100000){out.push('TIMEOUT');break}}
if(c.sg)console.log('détours',globalThis.nb,'blocages >40 s :',globalThis.nst||0);console.log(id,'fin',c.fin,(c.time/3600).toFixed(2)+'h','pct',(c.done/TOTAL*100).toFixed(3),'achats',buys,'\n ',out.join(' '),'\n  paliers(min)',tiers.join(','),JSON.stringify(c.lv),JSON.stringify(c.pk),((Date.now()-t0)/1000).toFixed(0)+'s');
