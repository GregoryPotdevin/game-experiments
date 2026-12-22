// Joue la maison tout seul, de trois façons, et affiche la durée simulée. Quartier : node botq.js
const S=require('./node.js'),T=s=>(s/60).toFixed(1),dt=.05;
for(const [nom,lazy,read0] of [['efficace',0,2],['normal',.25,4],['maladroit',.45,6]]){const h=new S.House();let w=0,rd=0,mode=0,dir=null,read=0;
 while(!h.clear&&w<3600){w+=dt;if(read>0){read-=dt;h.step(dt,{x:0,z:0});continue}
  if((rd-=dt)<0){rd=1+Math.random()*2;mode=Math.random()<lazy;const a=Math.random()*6.3;dir={x:Math.cos(a),z:Math.sin(a)}}
  h.step(dt,mode?dir:null,!mode);h.ev.length=0;
  if(Math.round(w/dt)%20===0){const up=Object.keys(S.UP).filter(k=>h.can(k)).sort((a,b)=>S.UP[a].c[h.lv[a]]-S.UP[b].c[h.lv[b]]);if(h.canDef()){h.buyDef();read=read0}else if(up.length&&!h.defOk()){h.buy(up[0]);read=read0}}}
 console.log(nom,h.clear?'fini':'bloqué',T(w)+' min')}
