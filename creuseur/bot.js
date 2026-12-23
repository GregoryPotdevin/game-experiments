// Joue la couche en accéléré avec plusieurs cyclistes. Usage : node bot.js
const {Dig,Rider,END,depth}=require('./core.js'),dt=.1,m=s=>(s/60).toFixed(1);
for(const [n,start,r,f] of [['enfant',45,{ref:42,cad:66,jit:4}],['tranquille',110,{ref:115,cad:74}],['habitué',170,{ref:205,cad:88}],['profil mal choisi',170,{ref:90,cad:70}],['en pointillé',110,{ref:110,cad:72,jit:9,lazy:.4}],['ne touche à rien',110,{ref:110,cad:74},1],['force trop',110,{ref:110,cad:90,push:1.6}]]){
 const g=new Dig({ref:start,seed:.37}),R=new Rider(r);let buys=[],gap=0,last=0,maxE=0,think=0,i=0,ch={};
 while(g.phase!=='end'&&g.t<3600){const x=R.step(dt,g.target());if(r.push)x.w=R.ref*r.push;g.step(dt,x);if(g.cal>=75)maxE=Math.max(maxE,g.e);
  for(const e of g.ev){if(['buy','found','vein','pause','elan'].includes(e.t)){gap=Math.max(gap,g.t-last);last=g.t}if(e.t==='buy')buys.push(e.d+'@'+m(g.t))}g.ev.length=0;
  if(g.choice&&!f){const k=['tendre','granite','mystere'][i++%3];g.choose(k);ch[k]=1}
  if((think-=dt)<0){think=f?6:3;const b=g.best();if(b)g.buy(b)}}
 console.log(n.padEnd(18),g.phase,m(g.t)+' min',`repère ${Math.round(g.ref)} W`,`effort max ${maxE.toFixed(2)}`,`gagné ${Math.round(g.total)}`,`achats ${buys.length}, 1er ${buys[0]}`,`plus long creux ${Math.round(gap)} s`,JSON.stringify(g.lv))}
