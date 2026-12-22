if(typeof require!=='undefined'&&typeof Z==='undefined')globalThis.Z=require('./zdata.js').Z;
// Ville des aliens : plan, circulation, passants et collisions. Sans affichage, tourne aussi dans Node.
const CITY={P:120,LN:1.75,PK:4.55,CB:5.8,HR:8.3,IS:3.1,IH:4.7,Q:28.2,
 cellAt(c,x,z){return c.cells.get(Math.round(x/120)+','+Math.round(z/120))},
 edge(c,i,j,ax){return c.eset.has(ax+i+','+j)},
 // hauteur du sol : chaussée à 0, trottoirs et îlots à 0,15
 gy(c,x,z){const I=Math.round(x/120-.5),J=Math.round(z/120-.5),ux=Math.abs(x-(I+.5)*120),uz=Math.abs(z-(J+.5)*120);
  if(ux<5.8&&this.edge(c,I,Math.round(z/120),'z'))return 0;if(uz<5.8&&this.edge(c,Math.round(x/120),J,'x'))return 0;
  const k=this.cellAt(c,x,z);if(k&&k.st){const lx=Math.abs(x-k.x),lz=Math.abs(z-k.z);if((lx<3.1&&lz<51.8)||(lz<3.1&&lx<51.8))return 0}return k&&!this.WILD[k.type]&&!(k.type==='base'&&Math.max(Math.abs(x-k.x),Math.abs(z-k.z))>51.8)?.15:0},
 WILD:{forest:1,lake:1,oasis:1,desert:1,snow:1,camp:1},

 // hauteur de chaque modèle : un alien assez grand enjambe ce qui lui arrive sous le genou
 HT:[[2],[2],[8,8,9,12,11,14,7,11],[7,13,11,8,20,21],[11,11,9,4,6,9],[72,66,60,66,53],[24,24],[118,106,106]],
 PH:{tree:5.5,tree2:5,birch:6,blossom:4.5,pine:6,palm:6,bush:1.2,bench:1,lamp:5,lamp2:3.5,stall:2.6,fountain:3.6,bin:.8,hydrant:.6,stop:2.6,signal:4,bale:1.8,barn:9,silo:13,mill:14,cow:1.8,pond:0,flower:.4,tuft:.5,tent:2.2,caravan:2.7,para:2.4,cactus:4,pyramid:42,rock:3,igloo:3,snowman:2,lift:12,camel:2.4},
 zone(x,z){let b=null,m=1e9;for(const q of Z.ZONES){const d=Math.hypot(q.x-x,q.z-z)/q.r;if(d<m){m=d;b=q}}return[b,m]},
 // bord du monde : la côte au sud, la campagne ailleurs, sans marche entre les deux
 rim(x,z){return Math.max(0,Math.min(1,(Math.abs(Math.atan2(x,z))-.96)/.34))},
 lim(x,z){return 1336+169*this.rim(x,z)},
 // le monde : une grille de rues et d'espaces naturels, une région par zone d'atterrissage
 layout(c){const P=120,rn=()=>c.rnd(),COUNT=Z.COUNT,TOTAL=Z.TOTAL,T=c.T=[],O=c.O=[],C=Math.cos,S=Math.sin;c.grid=new Map;c.props=[];c.sg=new Map;c.vg=new Map;
  const cells=c.cells=new Map,all=[],prop=(k,x,z,a=0,s=1,r=0,hw=0,hd=0)=>c.props.push({k,x,z,a,s,r,hw,hd,v:rn(),H:(this.PH[k]||2)*s});
  for(let i=-13;i<=13;i++)for(let j=-13;j<=13;j++){const x=i*P,z=j*P,d=Math.hypot(x,z);if(d>1195+255*this.rim(x,z))continue;const[q,m]=this.zone(x,z),k={i,j,x,z,d,h:rn(),q:[],zn:q.id,Z:q,far:m};cells.set(i+','+j,k);all.push(k)}
  Z.ZONES.forEach(q=>{const k=cells.get(Math.round(q.x/P)+','+Math.round(q.z/P));k.type='base'});
  // nature des îlots, région par région
  const mix={camp:[['camp',1]],village:[['st',.62],['farm',.24],['park',.05],['forest',.09]],centre:[['st',.93],['park',.07]],jeux:[['st',.9],['park',.1]],desert:[['desert',.8],['st',.14],['oasis',.06]],tours:[['st',1]],neige:[['snow',.52],['st',.48]],mega:[['mega',.6],['st',.4]]};
  for(const k of all)if(!k.type){if(k.far>1.02+k.h*.16){k.type=k.zn==='desert'?'desert':k.zn==='neige'?'snow':k.h<.45?'forest':k.h<.55?'lake':'farm';continue}let h=rn();for(const[t,w]of mix[k.zn])if((h-=w)<=0){k.type=t;break}k.type??=mix[k.zn][0][0];if(k.type==='mega'&&((k.i+k.j)&1)&&k.h<.45)k.type='st'}
  {const M=all.filter(k=>k.type==='mega').length,W=all.filter(k=>k.zn==='mega'&&k.type==='st').sort((a,b)=>a.h-b.h);for(let i=M;i<16&&W.length>4;i++)W.shift().type='mega'}
  for(const k of all)if(k.type==='st'){k.st=1;k.type=undefined}
  const E0=c.eset=new Set,hi=(I)=>((I%5)+5)%5===0; // grandes routes à travers la campagne
  for(const k of all)for(const[ax,i,j,ni,nj]of[['z',k.i,k.j,k.i+1,k.j],['z',k.i-1,k.j,k.i-1,k.j],['x',k.i,k.j,k.i,k.j+1],['x',k.i,k.j-1,k.i,k.j-1]]){const n=cells.get(ni+','+nj),u=q=>q&&(q.st||q.type==='mega'||q.type==='park'||q.type==='base'&&!['camp','desert','neige'].includes(q.zn));if(u(k)||u(n)||hi(ax==='z'?i+1:j+1))E0.add(ax+i+','+j)}
  // bâtiments
  const obj=(t,x,z,a,v,o)=>{const q={i:0,t,x,z,a,v,h:rn(),on:1,cr:0,w:0,d:0,r:[0,2.2,5,9,16,10,22,46][t],...o};q.H=this.HT[t][v%this.HT[t].length];q.zn=this.zone(x,z)[0].id;O.push(q);return q};
  const face=(sx,sz,x)=>x?(sx>0?1:-1)*Math.PI/2:(sz>0?0:Math.PI),lot4=[[-1,-1],[-1,1],[1,-1],[1,1]].map(([a,b])=>[a*11.75,b*11.75,a,b]);
  const veg={desert:['cactus','palm','rock','cactus'],neige:['pine','pine','pine','snowman']},garden=(zn,x,z,n,w)=>{const L=veg[zn]||['tree','tree','birch','bush','bush','blossom'];for(let i=0;i<n;i++)prop(L[Math.floor(rn()*L.length)],x+(rn()-.5)*w,z+(rn()-.5)*w,rn()*6,.8+rn()*.5,.4)};
  const slots=[],lotCars=(x,z)=>{for(let i=0;i<7;i++)for(const s of[-1,1])slots.push({x:x+(i-3)*2.95,z:z+s*7.6,a:s>0?Math.PI:0,lot:1})};
  const QM={village:[['R',.72],['P',.14],['C',.14]],centre:[['C',.5],['R',.36],['P',.08],['T',.06]],jeux:[['A',.5],['S',.3],['P',.2]],desert:[['C',.5],['R',.3],['P',.2]],tours:[['T',.74],['C',.16],['P',.1]],neige:[['D',.62],['R',.38]],mega:[['T',.6],['C',.25],['P',.15]]};
  const Q=[];for(const k of all)if(k.st)for(const sx of[-1,1])for(const sz of[-1,1]){const q={k,sx,sz,x:k.x+sx*28.2,z:k.z+sz*28.2,n:rn(),zn:k.zn};let h=rn();for(const[t,w]of QM[k.zn])if((h-=w)<=0){q.ty=t;break}q.ty??=QM[k.zn][0][0];k.q.push(q);Q.push(q)}
  for(const q of Q){const{x,z,ty,zn}=q;
   if(ty==='R'){const G=[-17.6,-5.87,5.87,17.6],L=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a%3===0||b%3===0)L.push([a,b,rn()]);L.sort((p,o)=>p[2]-o[2]);L.forEach(([a,b],i)=>{const X=x+G[a],Y=z+G[b],sx=a>1?1:-1,s2=b>1?1:-1,fx=a%3===0&&(b%3!==0||rn()<.5);if(i<(zn==='village'||zn==='neige'?8:10))obj(2,X,Y,face(sx,s2,fx),zn==='centre'?3+Math.floor(rn()*5):zn==='desert'?[2,6,4][Math.floor(rn()*3)]:Math.floor(rn()*3),{w:4,d:4});else{prop(zn==='neige'?'pine':zn==='desert'?'palm':'tree',X-2,Y-2,rn()*6,1,.4);prop('bench',X+1.5,Y-2.5,0,1,.6)}});garden(zn,x,z,6,18);if(!veg[zn])for(let i=0;i<8;i++)prop(i%2?'flower':'bush',x+(rn()-.5)*19,z+(rn()-.5)*19,rn()*6,.7+rn()*.5)}
   if(ty==='C'){const pk=Math.floor(q.n*4);lot4.forEach(([u,w,sx,s2],i)=>{const X=x+u,Y=z+w;if(i===pk){q.lot=[X,Y];if(q.n*8%1<.65){q.pk=1;lotCars(X,Y);prop('lamp2',X,Y,0,1,.2)}else{q.mk=1;for(let e=0;e<5;e++)prop('stall',X-7+e%3*7,Y-4+Math.floor(e/3)*8,0,1,0,1.5,1);prop(zn==='desert'?'palm':'tree',X+7,Y+7,0,.8,.4)}}else obj(3,X,Y,face(sx,s2,rn()<.5),Math.floor(rn()*6),{w:8.6,d:7.4})})}
   if(ty==='T'){const pk=Math.floor(q.n*4);lot4.forEach(([u,w,sx,s2],i)=>{const X=x+u,Y=z+w;if(i===pk){q.lot=[X,Y];q.pl=1;prop('fountain',X,Y,0,1,3.1);for(const e of[-1,1])for(const f of[-1,1]){prop('tree',X+e*8,Y+f*8,rn()*6,.75,.4);prop('bench',X+e*5.4,Y+f*5.4,Math.atan2(-e,-f),1,.6)}}else obj(5,X,Y,face(sx,s2,rn()<.5),Math.floor(rn()*5),{w:8.2,d:8.2})})}
   if(ty==='A'){const pk=Math.floor(q.n*4);lot4.forEach(([u,w,sx,s2],i)=>{const X=x+u,Y=z+w;if(i===pk)garden(zn,X,Y,7,18);else obj(4,X,Y,face(sx,s2,rn()<.5),2+Math.floor(rn()*4),{w:9.8,d:9.2,r:11,sm:1})})}
   if(ty==='S'){obj(4,x,z,q.n<.5?0:Math.PI/2,Math.floor(rn()*2),{cr:15.4});for(const e of[-1,1])for(const f of[-1,1]){prop('tree',x+e*20.5,z+f*20.5,rn()*6,.9,.4);prop('lamp2',x+e*20.8,z+f*7,0,1,.2);prop('bush',x+e*20.8,z+f*14,0,1)}}
   if(ty==='D')obj(6,x,z,0,Math.floor(rn()*2),{cr:21.6});
   if(ty==='P'){garden(zn,x,z,13,42);q.pond=q.n<.5&&zn!=='neige';prop('bench',x+6,z,Math.PI/2,1,.6);if(!veg[zn])for(let i=0;i<16;i++)prop(i%2?'flower':'tuft',x+(rn()-.5)*44,z+(rn()-.5)*44,rn()*6,1);if(q.pond)c.props=c.props.filter(p=>Math.hypot(p.x-x,p.z-z)>9)}}
  const sc=(k,n,f)=>{for(let i=0;i<n;i++)f(k.x+(rn()-.5)*112,k.z+(rn()-.5)*112,i)};
  for(const k of all){const{x,z,zn}=k,V=veg[zn];
   if(k.type==='base'){for(let i=0;i<40;i++){const a=i/40*6.283+.07,r=30+rn()*20;if(Math.abs(S(a*2))<.24)continue;prop(V?V[i%4]:zn==='camp'?['palm','tree','palm','bush'][i%4]:['tree','blossom','birch','tree'][i%4],x+C(a)*r,z+S(a)*r,rn()*6,.85+rn()*.4,.4)}for(let i=0;i<8;i++){const a=i/8*6.283+.39;prop('bench',x+C(a)*23.6,z+S(a)*23.6,Math.atan2(-C(a),-S(a)),1,.6);prop('lamp2',x+C(a+.2)*23,z+S(a+.2)*23,0,.8,.2)}if(!V)for(let i=0;i<150;i++){const a=rn()*6.283,r=14+rn()*36;prop(['flower','tuft','tuft','flower','tuft'][i%5],x+C(a)*r,z+S(a)*r,rn()*6,.7+rn()*.6)}}
   if(k.type==='park'){for(let i=0;i<64;i++){const X=(rn()-.5)*98,Y=(rn()-.5)*98;if(Math.hypot(X,Y)<27||Math.abs(X)<4||Math.abs(Y)<4)continue;prop(['tree','birch','blossom','pine'][i%4],x+X,z+Y,rn()*6,.9+rn()*.6,.45)}for(let i=0;i<110;i++){const X=(rn()-.5)*98,Y=(rn()-.5)*98;if(Math.hypot(X,Y)<24)continue;prop(i%2?'flower':'tuft',x+X,z+Y,rn()*6,.8+rn()*.6)}for(let i=0;i<8;i++){const a=i*.785+.4;prop('bench',x+C(a)*25.5,z+S(a)*25.5,Math.atan2(-C(a),-S(a)),1,.6)}prop('pond',x,z,0,1,20)}
   if(k.type==='forest')for(let i=0;i<95;i++)prop(rn()<.6?'pine':'tree',x+(rn()-.5)*108,z+(rn()-.5)*108,rn()*6,.9+rn()*.9,.5);
   if(k.type==='lake'||k.type==='oasis'){const o=k.type==='oasis';prop('pond',x,z,0,o?1.2:1.9,o?24:38);for(let i=0;i<46;i++){const a=rn()*6.28,r=(o?28:42)+rn()*18;prop(o?'palm':rn()<.6?'pine':'birch',x+Math.max(-49,Math.min(49,C(a)*r)),z+Math.max(-49,Math.min(49,S(a)*r)),rn()*6,1+rn()*.5,.4)}}
   if(k.type==='farm'){k.crop=Math.floor(rn()*4);prop('barn',x-30,z-32,0,1,0,6.2,8.2);prop('silo',x-19,z-35,0,1,2.6);if(k.h>.7)prop('mill',x+34,z-36,.4,1,2.2);for(let i=0;i<8;i++)prop('bale',x-36+rn()*20,z-14+rn()*8,rn()*6,1,1);for(let i=0;i<9;i++)prop('tree',x-46+i*11.5,z+49,rn()*6,1,.4);for(let i=0;i<7;i++)prop('cow',x+8+rn()*20,z-44+rn()*20,rn()*6,1,1)}
   if(k.type==='camp'){for(let a=0;a<5;a++)for(let b=0;b<4;b++){const X=x-42+a*21+(rn()-.5)*3,Y=z-39+b*26+(rn()-.5)*4;if(rn()<.18)continue;const u=rn();if(u<.6)prop('tent',X,Y,rn()*6.3,1,1.5);else prop('caravan',X,Y,Math.floor(rn()*4)*1.5708,1,0,1.2,2.5);if(rn()<.6)prop('para',X+4,Y+3,rn()*6,.9);if(rn()<.5)prop('bench',X-4,Y+2,rn()*6,1,.6)}sc(k,12,(X,Y,i)=>prop(['palm','tree','bush'][i%3],X,Y,rn()*6,.9+rn()*.4,.4));sc(k,26,(X,Y,i)=>prop(i%3?'tuft':'flower',X,Y,rn()*6,1))}
   if(k.type==='desert'){if(k.far<1&&k.h<.3)prop('pyramid',x,z,Math.PI/4*0,.62+k.h*1.6,0,36*(.62+k.h*1.6)*.93,36*(.62+k.h*1.6)*.93);else sc(k,k.far<1?13:8,(X,Y,i)=>prop(['cactus','rock','cactus','palm'][i%4],X,Y,rn()*6,.8+rn()*.8,.5));if(k.far<1)sc(k,3,(X,Y)=>{if(k.h>=.3)prop('camel',X,Y,rn()*6,1,1)})}
   if(k.type==='snow'){sc(k,k.far<1?26:40,(X,Y,i)=>prop(i%9===0?'snowman':'pine',X,Y,rn()*6,.9+rn()*.8,.5));if(k.far<1){sc(k,2,(X,Y)=>prop('igloo',X,Y,rn()*6,1,2.4));if(k.h<.3)for(let i=0;i<4;i++)prop('lift',x-45+i*30,z+(k.h-.15)*90,0,1,.5)}}
   if(k.type==='mega'){obj(7,x,z,Math.floor(k.h*4)*Math.PI/2,Math.floor(k.h*97)%3,{cr:45});for(const e of[-1,1])for(const f of[-1,1]){prop('tree',x+e*47,z+f*47,rn()*6,1.1,.4);prop('pine',x+e*41.5,z+f*48,rn()*6,1,.4)}}}
  // plage : parasols et palmiers
  for(let i=0;i<190;i++){const t=(rn()-.5)*1.86,r=1272+rn()*48;prop(i%4?'para':'palm',S(t)*r,C(t)*r,rn()*6,1+rn()*.2,i%4?0:.35)}
  // rues
  const E=c.edges=[],N=c.nodes=new Map,wild=k=>!k||['farm','forest','lake','desert','oasis','snow','camp'].includes(k.type)||k.type==='base'&&['camp','desert','neige'].includes(k.zn);
  for(const id of E0){const ax=id[0],[I,J]=id.slice(1).split(',').map(Number),x=ax==='z'?(I+.5)*P:I*P,z=ax==='z'?J*P:(J+.5)*P,A=ax==='z'?[cells.get(I+','+J),cells.get((I+1)+','+J)]:[cells.get(I+','+J),cells.get(I+','+(J+1))],rural=A.every(wild),k=A.find(q=>q&&!wild(q))||A[0]||A[1];E.push({ax,x,z,rural,I,J,zn:k.zn,d:Math.hypot(x,z)});for(const s of[-.5,.5]){const X=ax==='z'?x:x+s*P,Y=ax==='z'?z+s*P:z,a=Math.round(X/P-.5),b=Math.round(Y/P-.5),K=a+','+b;if(!N.has(K))N.set(K,{x:X,z:Y,I:a,J:b,l:new Map,rural:1,zn:k.zn});if(!rural)N.get(K).rural=0}}
  const slow=new Set;for(const e of E){const at=(u,o)=>e.ax==='z'?[e.x+o,e.z+u]:[e.x+u,e.z+o],fa=s=>e.ax==='z'?(s>0?-Math.PI/2:Math.PI/2):(s>0?Math.PI:0),tr=e.zn==='desert'?'palm':e.zn==='neige'?'pine':'tree2';
   for(const s of[-1,1]){if(!e.rural){for(let u=-40,i=0;u<=40;u+=16,i++){const[X,Y]=at(u,s*6.35);prop(i%2?tr:'lamp',X,Y,fa(s),i%2&&tr!=='tree2'?.8:1,.22)}for(const[u,k,r]of[[-24,'bench',.5],[8,'bin',.3],[24,'hydrant',.25]])if(rn()<.5){const[X,Y]=at(u+rn()*4,s*7.9);prop(k,X,Y,fa(s),1,r)}if(rn()<.2){const[X,Y]=at(-8,s*7.75);prop('stop',X,Y,fa(s),1,0,1.7,.35)}}
    else for(let u=-45;u<=45;u+=9)if(rn()<(e.zn==='desert'?.2:.5)){const[X,Y]=at(u,s*9.5);prop(e.zn==='desert'?'cactus':e.zn==='neige'?'pine':'tree',X,Y,rn()*6,1,.4)}
    const dx=e.ax==='z'?0:s,dz=e.ax==='z'?-s:0;if(!e.rural)for(let u=-41;u<=41;u+=6.3){const[X,Y]=at(u,s*4.55);slots.push({x:X,z:Y,a:Math.atan2(dx,dz)})}}}
  for(const n of N.values())if(!n.rural)for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]])prop('signal',n.x+a*7,n.z+b*7,Math.atan2(-a,-b),1,.2);
  // véhicules
  const mv=[];for(const e of E)for(const s of[-1,1])for(const u of[-30,18])mv.push({e,s,u,k:rn()+(e.rural?.8:0)});mv.sort((a,b)=>a.k-b.k);
  for(const{e,s,u}of mv.slice(0,230)){const D=e.ax==='z'?[0,s]:[s,0],rx=-D[1],rz=D[0];obj(1,(e.ax==='z'?e.x:e.x+u)+rx*1.75,(e.ax==='z'?e.z+u:e.z)+rz*1.75,Math.atan2(D[0],D[1]),Math.floor(rn()*7),{w:1.05,d:2.25,mv:{I:Math.round((e.ax==='z'?e.x:e.x+s*60)/P-.5),J:Math.round((e.ax==='z'?e.z+s*60:e.z)/P-.5),D,s:u*s+48,L:96,sp:5+rn()*3.5,vv:0}})}
  for(const s of slots)s.k=rn()*(s.lot?.6:1);slots.sort((a,b)=>a.k-b.k);for(const s of slots.slice(0,1500))obj(1,s.x,s.z,s.a+(rn()-.5)*.05,Math.floor(rn()*7),{w:1.05,d:2.25,lot:s.lot});
  O.forEach((o,i)=>{o.i=i;if(o.t===1)this.vadd(c,o);else this.solid(c,o)});c.movers=O.filter(o=>o.mv);
  c.props=c.props.filter(p=>{if(!p.r&&!p.hw)return true;for(const b of c.pads=Z.ZONES)if(Math.hypot(p.x-b.x,p.z-b.z)<22)return false;return true});
  c.props.forEach((p,i)=>{p.w=p.hw;p.d=p.hd;p.cr=p.hw?0:p.r;p.on=1;p.i=i;p.prop=1;if(p.r||p.hw)this.solid(c,p);const k=Math.floor(p.x/40)*4096+Math.floor(p.z/40);(c.pg.get(k)||c.pg.set(k,[]).get(k)).push(p)});
  // --- humains : mêmes groupes, même ordre et même nombre que dans la première version
  const by=z=>all.filter(k=>k.zn===z),spots={};
  for(const q of Z.ZONES){const L=by(q.id),str=[],open=[],walk=[];for(const k of L){if(k.st)for(const f of[0,1])for(const s of[-1,1])str.push({x:k.x+(f?s*27:0),z:k.z+(f?0:s*27),ax:f,st:1,n:0});else if(['desert','snow','camp','farm','park'].includes(k.type)&&k.far<1.1&&!(k.type==='desert'&&k.h<.3))for(const a of[-1,1])for(const b of[-1,1])open.push({x:k.x+a*27,z:k.z+b*27,n:0});if(k.type==='base')for(let i=0;i<8;i++){const a=i*.785+.39;open.push({x:k.x+C(a)*38,z:k.z+S(a)*38,n:0})}}
   if(q.id==='camp')for(let i=0;i<16;i++){const t=.32+(i-8)*.045,r=1296;open.push({x:S(t)*r,z:C(t)*r,n:0,beach:1})}
   for(let i=0;i<150;i++){const a=rn()*6.283,r=15+rn()*24,b=a+(rn()-.5)*1.1;walk.push({p:[q.x+C(a)*r,q.z+S(a)*r],q:[q.x+C(b)*r,q.z+S(b)*r],k:rn()*.6})}
   for(const e of E)if(e.zn===q.id&&!e.rural)for(const s of[-1,1])for(let i=0;i<9;i++){const u=-48+rn()*96,o=s*(6.95+rn()*.9),l=8+rn()*20,at=v=>e.ax==='z'?[e.x+o,e.z+v]:[e.x+v,e.z+o];walk.push({p:at(Math.max(-50,u-l)),q:at(Math.min(50,u+l)),k:rn()+Math.hypot(e.x-q.x,e.z-q.z)/q.r*.8})}
   for(const s of open)for(let i=0;i<(q.id==='camp'?18:7);i++){const X=s.x+(rn()-.5)*(s.beach?70:44),Y=s.z+(rn()-.5)*(s.beach?34:44),a=rn()*6.283,l=6+rn()*12;walk.push({p:[X,Y],q:[X+C(a)*l,Y+S(a)*l],k:rn()+(s.beach?.2:.35),bch:s.beach})}
   walk.sort((a,b)=>a.k-b.k);spots[q.id]={str,open,walk,w:0}}
  const W=[{camp:640,village:380,centre:240,jeux:140,desert:130,tours:110,neige:90,mega:70},{camp:170,village:270,centre:170,jeux:90,desert:70,tours:50,neige:50,mega:30},{camp:16,village:110,centre:190,jeux:70,desert:44,tours:30,neige:20},{village:10,centre:100,jeux:70,desert:46,tours:34},{centre:8,jeux:52,desert:38,tours:34,neige:8},{desert:8,tours:44,neige:18,mega:10},{desert:4,tours:4,neige:27,mega:10},{neige:2,mega:26}],INB=[0,.34,.36,.4,.4,.42,.45,.4],BT=[0,2,2,3,4,5,6,7];
  let rest=TOTAL;for(let t=0;t<7;t++)rest-=COUNT[t]*16**t;
  const G=[];for(let t=0;t<8;t++){const L=G[t]=[];for(const zn in W[t])for(let i=0;i<W[t][zn];i++)L.push(zn);for(let i=L.length-1;i>0;i--){const j=Math.floor(rn()*(i+1));[L[i],L[j]]=[L[j],L[i]]}}
  const free={};for(const o of O)if(o.t>1)((free[o.zn]??={})[o.t]??=[]).push(o);
  const tys=Object.keys(Z.TYPE);
  for(let t=7;t>=0;t--)for(let i=0;i<COUNT[t];i++){const zn=G[t][i]||'mega',m=t===7?rest/COUNT[7]:16**t,sp=spots[zn],o={i:T.length,t,m,hp:m,on:1,h:rn(),v:Math.floor(rn()*8),zn,a:rn()*6.28,x:0,z:0,ty:'passant'};
   let h=rn()*100;for(const k of tys)if((h-=Z.TYPE[k].w)<=0){o.ty=k;break}if(t&&o.ty==='dormeur')o.ty='passant';
   const F=free[zn]?.[BT[t]];if(t&&F&&F.length&&rn()<INB[t]){const b=F.splice(Math.floor(rn()*F.length),1)[0];b.occ=o.i;o.in=b.i;o.x=b.x;o.z=b.z}
   else if(!t){const w=sp.walk[sp.w++%sp.walk.length],u=rn();o.x=w.p[0]+(w.q[0]-w.p[0])*u;o.z=w.p[1]+(w.q[1]-w.p[1])*u;o.wp=[w.p,w.q];o.wi=rn()<.5?0:1;if(w.bch&&rn()<.4)o.ty='dormeur'}
   else{const big=t>2,L=big&&sp.str.length?(sp.open.length&&rn()<.25?sp.open:sp.str):rn()<.5&&sp.open.length?sp.open:sp.str.length?sp.str:sp.open;let b=L[0],s=1e9;for(let q=0;q<9;q++){const k=L[Math.floor(rn()*L.length)],v=k.n+rn()*.5;if(v<s){s=v;b=k}}b.n+=big?1:.25;const j=big?6:34;o.x=b.x+(rn()-.5)*(b.st?(b.ax?j:5):j);o.z=b.z+(rn()-.5)*(b.st?(b.ax?5:j):j);if(b.st)o.ax=b.ax?1:0}
   this.shape(o);T.push(o);c.add(o)}
  for(const o of T)if(!o.in&&o.t<3){const h=this.resolve(c,o.x,o.z,.5);if(h.o){o.x=h.x;o.z=h.z;c.moved(o)}}},
 // emprise d'un groupe : en file dans une rue, en rond ailleurs
 shape(o){const n=Z.FIG[o.t],A=[0,2.4,6,16,34,78,170,340][o.t]*2.1;if(!o.t){o.r=.6;return}if(o.ax!==undefined){o.hw=Math.min(3.9,Math.sqrt(A)/2);o.hl=Math.min(46,A/o.hw/4)}else o.hw=o.hl=Math.sqrt(A/3.14);o.r=Math.max(o.hw,o.hl*.6)},
 // --- index des obstacles : fixes par cases de 20 m, véhicules par cases de 12 m
 solid(c,o){const e=o.cr||Math.hypot(o.w,o.d);for(let i=Math.floor((o.x-e)/20);i<=Math.floor((o.x+e)/20);i++)for(let j=Math.floor((o.z-e)/20);j<=Math.floor((o.z+e)/20);j++){const k=i*4096+j;(c.sg.get(k)||c.sg.set(k,[]).get(k)).push(o)}},
 vkey(x,z){return Math.floor(x/12)*4096+Math.floor(z/12)},
 vadd(c,o){o.vk=this.vkey(o.x,o.z);(c.vg.get(o.vk)||c.vg.set(o.vk,[]).get(o.vk)).push(o)},
 vmove(c,o){const k=this.vkey(o.x,o.z);if(k!==o.vk){const a=c.vg.get(o.vk);a.splice(a.indexOf(o),1);this.vadd(c,o)}},
 cars(c,x,z,d,f){const n=Math.ceil(d/12),a=Math.floor(x/12),b=Math.floor(z/12);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const g=c.vg.get((a+i)*4096+b+j);if(g)for(const o of g)if(o.on)f(o)}},
 // sort (x,z) de tous les obstacles ; H garde la dernière normale et l'obstacle touché
 H:{x:0,z:0,nx:0,nz:0,o:null},
 push(h,o,R){const dx=h.x-o.x,dz=h.z-o.z;if(o.cr){const m=o.cr+R,q=dx*dx+dz*dz;if(q<m*m){const l=Math.sqrt(q)||.01;h.nx=dx/l;h.nz=dz/l;h.x=o.x+h.nx*m;h.z=o.z+h.nz*m;h.o=o;return true}return false}
  const s=Math.sin(o.a),k=Math.cos(o.a),lx=dx*k-dz*s,lz=dx*s+dz*k,w=o.w,d=o.d;if(Math.abs(lx)>w+R||Math.abs(lz)>d+R)return false;let nx,nz,e;
  if(Math.abs(lx)<w&&Math.abs(lz)<d){const a=w-Math.abs(lx),b=d-Math.abs(lz);if(a<b){nx=Math.sign(lx)||1;nz=0;e=a+R}else{nx=0;nz=Math.sign(lz)||1;e=b+R}}
  else{const cx=Math.max(-w,Math.min(w,lx)),cz=Math.max(-d,Math.min(d,lz)),l=Math.hypot(lx-cx,lz-cz);if(l>=R)return false;nx=(lx-cx)/(l||1);nz=(lz-cz)/(l||1);e=R-l}
  h.nx=nx*k+nz*s;h.nz=-nx*s+nz*k;h.x+=h.nx*e;h.z+=h.nz*e;h.o=o;return true},
 resolve(c,x,z,R,noCar,sh=0){const h=this.H;h.x=x;h.z=z;h.o=null;for(let q=0;q<5;q++){let t=false;const a=Math.floor(h.x/20),b=Math.floor(h.z/20);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const fx=h.x-(a+i)*20,fz=h.z-(b+j)*20;if(fx<-R-1||fz<-R-1||fx>21+R||fz>21+R)continue;const g=c.sg.get((a+i)*4096+b+j);if(g)for(const o of g)if(o.on&&o.H>sh&&this.push(h,o,R))t=true}
   if(!noCar&&sh<2)this.cars(c,h.x,h.z,4+R,o=>{if(this.push(h,o,R))t=true});if(!t)break}return h},
 // le joueur avance par petits pas, glisse sur les obstacles et les contourne tout seul
 rad(c){return Math.min(7.2,Math.max(.32,c.H*.26))},
 move(c,mx,mz){const R=this.rad(c),sh=c.H*.36,L=Math.hypot(mx,mz),n=Math.max(1,Math.ceil(L/Math.max(.5,R*.7))),sx=mx/n,sz=mz/n,l=L/n;for(let i=0;i<n;i++){const x0=c.x,z0=c.z,h=this.resolve(c,x0+sx,z0+sz,R,0,sh);let X=h.x,Z=h.z;
   if(h.o){const go=(X-x0)*sx+(Z-z0)*sz;if(l>1e-4&&go<l*l*.55){let tx=-h.nz,tz=h.nx,d=(tx*sx+tz*sz)/l;const S=c.sl;if(S&&S.o===h.o)d=(tx*S.x+tz*S.z);else if(Math.abs(d)<.15){d=tx*(x0-h.o.x)+tz*(z0-h.o.z)||1}const g=d<0?-1:1;tx*=g;tz*=g;const p=this.resolve(c,X+tx*l*.8,Z+tz*l*.8,R,0,sh);X=p.x;Z=p.z;c.sl={o:h.o,x:tx,z:tz,t:c.time};c.hit=h.o;c.hitT=c.time;if(p.o&&p.o!==h.o&&Math.hypot(X-x0,Z-z0)<l*.15)c.sl={o:p.o,x:-tx,z:-tz,t:c.time}}}
   else if(c.sl&&c.time-c.sl.t>.5)c.sl=null;c.x=X;c.z=Z}
  const d=Math.hypot(c.x,c.z);const m=this.lim(c.x,c.z);if(d>m){c.x*=m/d;c.z*=m/d}},
 // vrai si l'on peut s'éloigner d'ici : sinon une partie reprise repart de la base
 escape(c){let ok=0;const X=c.x,Z=c.z;for(let e=0;e<16&&!ok;e++){c.sl=null;for(let k=0;k<60;k++)this.move(c,Math.cos(e*.3927)*(.2+c.H*.05),Math.sin(e*.3927)*(.2+c.H*.05));ok=Math.hypot(c.x-X,c.z-Z)>6+c.H;c.x=X;c.z=Z}c.sl=null;return ok},
 blocked(c,x,y,z){const g=c.sg.get(Math.floor(x/20)*4096+Math.floor(z/20));if(g)for(const o of g)if(o.on&&o.H>3&&y<o.H&&!(o.prop&&o.H<9)){const h=this.H;h.x=x;h.z=z;if(this.push(h,o,.25+c.H*.05))return true}return false},
 // --- circulation : à droite, feux remplacés par un carrefour réservé, freinage devant tout obstacle
 path(n,D,E){const rx=-D[1]*1.75,rz=D[0]*1.75,ex=-E[1]*1.75,ez=E[0]*1.75;return{a:[n.x-D[0]*12+rx,n.z-D[1]*12+rz],b:D[0]===E[0]&&D[1]===E[1]?[n.x+rx,n.z+rz]:[n.x+rx+ex,n.z+rz+ez],c:[n.x+E[0]*12+ex,n.z+E[1]*12+ez]}},
 free(n,o,D,E){const st=D[0]===E[0]&&D[1]===E[1];for(const[k,v]of n.l){if(!k.on){n.l.delete(k);continue}if(k!==o&&!(st&&v.st&&Math.abs(v.D[0])===Math.abs(D[0])))return false}return true},
 traffic(c,dt){for(const o of c.movers){const m=o.mv;if(Math.abs(o.x-c.x)>620||Math.abs(o.z-c.z)>620)continue;if(!o.on){if(m.n){m.n.l.delete(o);m.n=null}continue}const fx=Math.sin(o.a),fz=Math.cos(o.a);let gap=99;
   this.cars(c,o.x,o.z,14,q=>{if(q===o)return;const dx=q.x-o.x,dz=q.z-o.z,f=dx*fx+dz*fz,l=Math.abs(dx*fz-dz*fx);if(f>0&&f<17&&l<(q.mv?1.95:1.9)){const ex=Math.abs(Math.sin(q.a-o.a))>.6?3.4:4.7;gap=Math.min(gap,f-ex)}});
   {const dx=c.x-o.x,dz=c.z-o.z,f=dx*fx+dz*fz,l=Math.abs(dx*fz-dz*fx);if(f>0&&l<2+c.H*.2&&f<14+c.H)gap=Math.min(gap,f-3.4-c.H*.25)}
   const f0=Math.floor(o.x/40),g0=Math.floor(o.z/40);if(Math.hypot(o.x-c.x,o.z-c.z)<90)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const g=c.grid.get((f0+i)*4096+g0+j);if(g)for(const h of g)if(h.t===0&&h.on&&c.H<13){const dx=h.x-o.x,dz=h.z-o.z,f=dx*fx+dz*fz;if(f>0&&f<12&&Math.abs(dx*fz-dz*fx)<1.45)gap=Math.min(gap,f-3)}}
   let end=99;if(!m.T){end=m.L-m.s;if(end<14&&!m.n){const n=c.nodes.get(m.I+','+m.J);if(!m.E){const O=[[0,1],[0,-1],[1,0],[-1,0]].filter(e=>!(e[0]===-m.D[0]&&e[1]===-m.D[1])&&this.has(c,m.I,m.J,e));m.E=O[Math.floor(c.rnd()*O.length)]||[-m.D[0],-m.D[1]]}
     if(end<9&&gap>end-1&&(m.w=(m.w||0)+dt)>6){m.w=0;m.E=null}else if(end<9&&gap>end-1&&this.free(n,o,m.D,m.E)){const p=this.path(n,m.D,m.E).c,X=p[0]+m.E[0]*2,Z=p[1]+m.E[1]*2;let ok=1;this.cars(c,X,Z,12,q=>{const dx=q.x-X,dz=q.z-Z;if(q!==o&&q.mv&&Math.abs(dx*m.E[0]+dz*m.E[1])<6&&Math.abs(dx*m.E[1]-dz*m.E[0])<1.7)ok=0});if(ok){m.w=0;m.n=n;n.l.set(o,{D:m.D,st:m.D[0]===m.E[0]&&m.D[1]===m.E[1]})}}}if(m.n)end=99}
   const lim=Math.min(gap,end),V=Math.min(m.T&&!m.T.st?4.2:m.sp,Math.sqrt(Math.max(0,(lim-.7)*9)));m.br=V<m.vv-.05||V<.3?1:0;m.vv+=Math.max(-13*dt,Math.min(3.4*dt,V-m.vv));if(lim<.5)m.vv=0;let q=m.vv*dt;if(q<=0)continue;
   m.s+=q;if(!m.T&&m.s>=m.L){m.s-=m.L;const p=this.path(m.n,m.D,m.E),st=m.D[0]===m.E[0]&&m.D[1]===m.E[1];m.T={...p,st};m.L=st?24:Math.hypot(p.b[0]-p.a[0],p.b[1]-p.a[1])*.62+Math.hypot(p.c[0]-p.b[0],p.c[1]-p.b[1])*.62+Math.hypot(p.c[0]-p.a[0],p.c[1]-p.a[1])*.36}
   if(m.T&&m.s>=m.L){m.s-=m.L;m.n.l.delete(o);m.n=null;m.D=m.E;m.E=null;m.T=null;m.L=96;m.I+=m.D[0];m.J+=m.D[1]}
   if(m.T){const u=m.s/m.L,{a,b,c:e}=m.T,w=1-u;o.x=w*w*a[0]+2*w*u*b[0]+u*u*e[0];o.z=w*w*a[1]+2*w*u*b[1]+u*u*e[1];o.a=Math.atan2(w*(b[0]-a[0])+u*(e[0]-b[0]),w*(b[1]-a[1])+u*(e[1]-b[1]))}
   else{const n=c.nodes.get(m.I+','+m.J),r=m.L-m.s+12;o.x=n.x-m.D[0]*r-m.D[1]*1.75;o.z=n.z-m.D[1]*r+m.D[0]*1.75;o.a=Math.atan2(m.D[0],m.D[1])}
   this.vmove(c,o)}},
 has(c,I,J,e){return e[1]===1?this.edge(c,I,J+1,'z'):e[1]===-1?this.edge(c,I,J,'z'):e[0]===1?this.edge(c,I+1,J,'x'):this.edge(c,I,J,'x')}};
if(typeof module!=='undefined')module.exports={CITY};
