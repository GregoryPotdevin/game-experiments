// joueur simulé dans la ville : node botv.js [paresse] [marge] [secondes de lecture par achat]
// marge : distance de sécurité gardée autour des obstacles, en part de la taille de Zouip (0,08 à 0,14 = joueur prudent)
const S=require('./node.js');const T=s=>(s/60).toFixed(1);
module.exports=(o={})=>{const{lazy=.25,marge=0,read:rd0=3,cap=5400,q0,c:c0,cb,log=1,stop}=o;const c=c0||new S.City(q0||{bolts:o.bolts??300,got:0,lv:o.lv||{brosse:2,moteur:2,turbo:2,boost:1,mop:1}});c.marge=marge*2;const dt=.05;let w=0,dir=null,rd=0,mode=0,read=0;const L=[];let sg=0;
while(!c.end&&w<cap&&!(stop&&stop(c))){w+=dt;if(read>0){read-=dt;c.step(dt,{x:0,z:0})}else{if((rd-=dt)<0){rd=1+Math.random()*2;mode=Math.random()<lazy;const a=Math.random()*6.3;dir={x:Math.cos(a),z:Math.sin(a)}}
  if(marge){// le prudent ne touche jamais rien : il suit son propre chemin, en marche manuelle
   if(mode)c.step(dt,dir);else{const p=c.sp;c.step(dt,null,1)}}else c.step(dt,mode?dir:null,!mode)}
 for(const e of c.ev){if(e.k==='lot')L.push(`\n** ${c.lots[e.l].id} ${T(w)}`);if(e.k==='assez')L.push(`${e.w} ${T(w)}`);if(e.k==='zone')L.push(`z${e.i} ${T(w)}`);cb&&cb(e,c,w)}c.ev.length=0;
 if(Math.round(w/dt)%20===0&&!o.sobre){const k=Object.keys(S.VUP).filter(k=>c.can(k)&&k!=='malin').sort((a,b)=>S.VUP[a].c[c.lv[a]]-S.VUP[b].c[c.lv[b]])[0];if(k){c.buy(k);L.push('+'+k+c.lv[k]+' '+T(w));read=rd0}}
 if(log&&Math.round(w/dt)%2400===0)L.push(`\n[${T(w)} ${(c.lot.pc*100).toFixed(1)}% g${(c.lot.g||0).toFixed(2)} r${c.rad.toFixed(2)} b${c.bolts|0} ${c.task().n} ${c.task().t}]`)}
return{c,w,L}};
if(require.main===module){const a=process.argv,r=module.exports({lazy:+(a[2]||.25),marge:+(a[3]||0),read:+(a[4]||3),cap:+(a[5]||2400)});console.log(!!r.c.end,T(r.w),'gagné',r.c.got|0,'reste',r.c.bolts|0,JSON.stringify(Object.fromEntries(Object.entries(r.c.src).map(([k,v])=>[k,v|0]))),r.L.join(' '))}
