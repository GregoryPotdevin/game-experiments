// joueur simulé dans le quartier : node botq.js [paresse] [secondes de lecture par achat] [auto 0..1]
const S=require('./node.js'),fs=require('fs');const T=s=>(s/60).toFixed(1);
module.exports=(o={})=>{const{lazy=.25,read:rd0=3,auto=0,log=1,cap=9000,cb,bo,lv}=o;const q=new S.Quarter();q.bolts=o.bolts??60;if(bo)q.bo=bo;if(lv)Object.assign(q.lv,lv);const dt=.05;let w=0,dir=null,rd=0,mode=0,read=0,L=[],lastD=0;let phase=0,pt=0,isA=0;
while(!q.clear&&w<cap){w+=dt;if(auto){pt-=dt;if(pt<0){isA=!isA&&Math.random()<auto*2||auto>=1;pt=20+Math.random()*30}}
 if(read>0){read-=dt;q.step(dt,{x:0,z:0});}else if(isA&&q.lv.malin){q.step(dt,null)}else{if((rd-=dt)<0){rd=1+Math.random()*2;mode=Math.random()<lazy;const a=Math.random()*6.3;dir={x:Math.cos(a),z:Math.sin(a)}}q.step(dt,mode?dir:null,!mode)}
 for(const e of q.ev){if(e.k==='lot')L.push(`${q.lots[e.l].id} ${T(w)}`);if(e.k==='burst')L.push('lustro '+T(w)+` (toi ${q.riv.you|0}, lui ${q.riv.took|0})`);cb&&cb(e,q,w)}q.ev.length=0;
 if(Math.round(w/dt)%20===0){const k=Object.keys(S.QUP).filter(k=>q.can(k)&&(k!=='malin'||auto)).sort((a,b)=>S.QUP[a].c[q.lv[a]]-S.QUP[b].c[q.lv[b]])[0];if(k){q.buy(k);L.push('+'+k+q.lv[k]+' '+T(w));read=rd0}}
 if(log&&Math.round(w/dt)%4800===0)L.push(`[${T(w)} ${q.lot.id} ${(q.pc*100).toFixed(0)}% b${q.bolts|0} ${q.task().n}]`)}
return{q,w,L}};
if(require.main===module){const a=process.argv;const r=module.exports({lazy:+(a[2]||.25),read:+(a[3]||3),auto:+(a[4]||0),lv:+a[4]?{malin:1}:0});console.log(!!r.q.clear,T(r.w),'gagné',r.q.got|0,'reste',r.q.bolts|0,JSON.stringify(Object.fromEntries(Object.entries(r.q.src).map(([k,v])=>[k,v|0]))),'\n',r.L.join(' '))}
