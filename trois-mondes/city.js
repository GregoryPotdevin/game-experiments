// Ville des aliens : plan, circulation, passants et collisions. Sans affichage, tourne aussi dans Node.
// Le nombre, l'ordre et la valeur des cibles sont ceux des premières parties : les sauvegardes restent valables.
const CITY={P:120,LN:1.75,PK:4.55,CB:5.8,HR:8.3,IS:3.1,IH:4.7,Q:28.2,
 cellAt(c,x,z){return c.cells.get(Math.round(x/120)+','+Math.round(z/120))},
 edge(c,i,j,ax){return ax==='z'?c.cells.has(i+','+j)||c.cells.has((i+1)+','+j):c.cells.has(i+','+j)||c.cells.has(i+','+(j+1))},
 // hauteur du sol : chaussée à 0, trottoirs et îlots à 0,15
 gy(c,x,z){const I=Math.round(x/120-.5),J=Math.round(z/120-.5),ux=Math.abs(x-(I+.5)*120),uz=Math.abs(z-(J+.5)*120);
  if(ux<5.8&&this.edge(c,I,Math.round(z/120),'z'))return 0;if(uz<5.8&&this.edge(c,Math.round(x/120),J,'x'))return 0;
  const k=this.cellAt(c,x,z);if(k&&k.st){const lx=Math.abs(x-k.x),lz=Math.abs(z-k.z);if((lx<3.1&&lz<51.8)||(lz<3.1&&lx<51.8))return 0}return .15},
 layout(c,COUNT,TOTAL){const P=120,R=c.R,rn=()=>c.rnd(),T=c.T=[],sz=c.size=[.6,2.2,5,9,16,10,22,46];c.grid=new Map;c.props=[];c.sg=new Map;c.vg=new Map;c.towns=[];
  const cells=c.cells=new Map,all=[];
  for(let i=-7;i<=7;i++)for(let j=-7;j<=7;j++){const x=i*P,z=j*P,d=Math.hypot(x,z),coast=z>0&&Math.abs(Math.atan2(x,z))<.96;if(d>(coast?668:748))continue;const k={i,j,x,z,d,h:rn(),q:[]};cells.set(i+','+j,k);all.push(k)}
  const lots=[[],[],[],[],[],[],[],[]],prop=(k,x,z,a=0,s=1,r=0,hw=0,hd=0)=>c.props.push({k,x,z,a,s,r,hw,hd,v:rn()});c.prop=prop;
  cells.get('0,0').type='base';for(const k of[[1,-1],[-2,1]])cells.get(k+'').type='park';
  // mégapoles : au large, réparties en damier
  const far=all.filter(k=>!k.type&&k.d>450).sort((a,b)=>((a.i+a.j)&1)-((b.i+b.j)&1)||a.h-b.h);far.slice(0,28).forEach((k,n)=>{k.type='mega';lots[7].push({x:k.x,z:k.z,a:Math.floor(k.h*4)*Math.PI/2,v:n%3,cr:45})});
  const Q=[];for(const k of all)if(!k.type){k.st=1;for(const sx of[-1,1])for(const sz of[-1,1]){const q={k,sx,sz,x:k.x+sx*28.2,z:k.z+sz*28.2,n:rn()};q.d=Math.hypot(q.x,q.z);k.q.push(q);Q.push(q)}}
  for(const[ty,n,D]of[['R',48,165],['C',88,265],['T',28,350],['A',27,430],['S',60,500],['D',45,600]])for(let m=0;m<n;m++){let b=null,s=1e9;for(const q of Q)if(!q.ty){const v=Math.abs(q.d-D)+q.n*90-q.k.q.filter(o=>o.ty===ty).length*26;if(v<s&&(ty!=='R'||q.d>70)){s=v;b=q}}b.ty=ty}
  for(const q of Q)q.ty??=q.d>520?'F':'P';for(const k of all)if(k.st&&k.q.every(q=>q.ty==='F')){k.st=0;k.type=k.h<.35?'forest':k.h<.5?'lake':'farm'}
  const face=(sx,sz,x)=>x?(sx>0?1:-1)*Math.PI/2:(sz>0?0:Math.PI),H=.5;
  const lot4=[];for(const sx of[-1,1])for(const sz of[-1,1])lot4.push([sx*11.75,sz*11.75,sx,sz]);
  const park=(x,z,n,w)=>{for(let i=0;i<n;i++)prop(['tree','tree','birch','bush','bush','blossom'][Math.floor(rn()*6)],x+(rn()-.5)*w,z+(rn()-.5)*w,rn()*6,.8+rn()*.5,.4)};
  const slots=[],lotCars=(x,z,ax,n)=>{for(let i=0;i<n;i++)for(const s of[-1,1]){const u=(i-(n-1)/2)*2.95;slots.push({x:x+(ax?s*7.6:u),z:z+(ax?u:s*7.6),a:ax?(s>0?-1:1)*Math.PI/2:s>0?Math.PI:0,lot:1})}};
  Q.sort((a,b)=>a.d-b.d);
  for(const q of Q){const{x,z,ty}=q;
   if(ty==='R'){let n=0;const G=[-17.6,-5.87,5.87,17.6],S=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a%3===0||b%3===0)S.push([a,b,rn()]);S.sort((p,o)=>p[2]-o[2]);S.forEach(([a,b],i)=>{const X=x+G[a],Z=z+G[b],sx=a>1?1:-1,s2=b>1?1:-1,fx=a%3===0&&(b%3!==0||rn()<.5);if(i<10)lots[2].push({x:X,z:Z,a:face(sx,s2,fx),v:q.d<150?Math.floor(rn()*3):q.d<215?Math.floor(rn()*5)+1:3+Math.floor(rn()*5),w:4,d:4});else{prop('tree',X-2,Z-2,rn()*6,1,.4);prop('bush',X+2.6,Z+1,0,1,0);prop('bench',X+1.5,Z-2.5,0,1,.6)}});for(let i=0;i<5;i++)prop(['tree','blossom','birch'][i%3],x+(rn()-.5)*17,z+(rn()-.5)*17,rn()*6,.7+rn()*.3,.35);for(let i=0;i<8;i++)prop(i%2?'flower':'bush',x+(rn()-.5)*19,z+(rn()-.5)*19,rn()*6,.7+rn()*.5)}
   if(ty==='C'){const pk=Math.floor(q.n*4);lot4.forEach(([u,w,sx,s2],i)=>{const X=x+u,Z=z+w;if(i===pk){q.lot=[X,Z];if(q.n*8%1<.72){q.pk=1;lotCars(X,Z,0,7);prop('lamp2',X,Z,0,1,.2)}else{q.mk=1;for(let e=0;e<5;e++)prop('stall',X-7+e%3*7,Z-4+Math.floor(e/3)*8,0,1,0,1.5,1);prop('tree',X+7,Z+7,0,.8,.4)}}else lots[3].push({x:X,z:Z,a:face(sx,s2,rn()<.5),v:Math.floor(rn()*6),w:8.6,d:7.4})})}
   if(ty==='T'){const pk=Math.floor(q.n*4);lot4.forEach(([u,w,sx,s2],i)=>{const X=x+u,Z=z+w;if(i===pk){q.lot=[X,Z];q.pl=1;prop('fountain',X,Z,0,1,3.1);for(const e of[-1,1])for(const f of[-1,1]){prop('tree',X+e*8,Z+f*8,rn()*6,.75,.4);prop('bench',X+e*5.4,Z+f*5.4,Math.atan2(-e,-f),1,.6)}}else lots[5].push({x:X,z:Z,a:face(sx,s2,rn()<.5),v:Math.floor(rn()*5),w:8.2,d:8.2})})}
   if(ty==='A'){const pk=Math.floor(q.n*4);lot4.forEach(([u,w,sx,s2],i)=>{const X=x+u,Z=z+w;if(i===pk){park(X,Z,7,18)}else lots[4].push({x:X,z:Z,a:face(sx,s2,rn()<.5),v:2+Math.floor(rn()*4),w:9.8,d:9.2,r:11,sm:1})})}
   if(ty==='S'){lots[4].push({x,z,a:q.n<.5?0:Math.PI/2,v:Math.floor(rn()*2),cr:15.4});q.cr=1;for(const e of[-1,1])for(const f of[-1,1]){prop('tree',x+e*20.5,z+f*20.5,rn()*6,.9,.4);prop('birch',x+e*16.5,z+f*20.8,rn()*6,.8,.35);prop('lamp2',x+e*20.8,z+f*7,0,1,.2);prop('bush',x+e*20.8,z+f*14,0,1)}}
   if(ty==='D')lots[6].push({x,z,a:0,v:Math.floor(rn()*2),cr:21.6});
   if(ty==='P'){park(x,z,13,42);q.pond=q.n<.5;for(let i=0;i<14;i++)prop(i%2?'flower':'tuft',x+(rn()-.5)*44,z+(rn()-.5)*44,rn()*6,1);prop('bench',x+6,z,Math.PI/2,1,.6);if(q.pond)c.props=c.props.filter(p=>Math.hypot(p.x-x,p.z-z)>9||p.k==='flower'&&0)}
   if(ty==='F'){q.crop=Math.floor(rn()*4);for(let i=0;i<5;i++)prop('tree',x+(i-2)*10,z+q.sz*22.5,rn()*6,.9+rn()*.4,.4);if(q.crop===3)for(let i=0;i<9;i++)prop('bale',x+(rn()-.5)*36,z+(rn()-.5)*32,rn()*6,1,1)}}
  for(const k of all){const{x,z}=k;
   if(k.type==='base'){for(let i=0;i<44;i++){const a=i/44*6.283+.07,r=29+rn()*21;if(Math.abs(Math.sin(a*2))<.24)continue;prop(['tree','blossom','birch','tree'][i%4],x+Math.cos(a)*r,z+Math.sin(a)*r,rn()*6,.85+rn()*.4,.4)}for(let i=0;i<8;i++){const a=i/8*6.283+.39;prop('bench',Math.cos(a)*23.6,Math.sin(a)*23.6,Math.atan2(-Math.cos(a),-Math.sin(a)),1,.6);prop('lamp2',Math.cos(a+.2)*23,Math.sin(a+.2)*23,0,.8,.2)}for(let i=0;i<150;i++){const a=rn()*6.283,r=26+rn()*24;prop(['flower','tuft','tuft','flower','bush'][i%5],Math.cos(a)*r,Math.sin(a)*r,rn()*6,.7+rn()*.6)}}
   if(k.type==='park'){for(let i=0;i<64;i++){const X=(rn()-.5)*98,Z=(rn()-.5)*98;if(Math.hypot(X,Z)<27||Math.abs(X)<4||Math.abs(Z)<4)continue;prop(['tree','birch','blossom','pine'][i%4],x+X,z+Z,rn()*6,.9+rn()*.6,.45)}for(let i=0;i<130;i++){const X=(rn()-.5)*98,Z=(rn()-.5)*98;if(Math.hypot(X,Z)<24)continue;prop(i%2?'flower':'tuft',x+X,z+Z,rn()*6,.8+rn()*.6)}for(let i=0;i<8;i++){const a=i*.785+.4;prop('bench',x+Math.cos(a)*25.5,z+Math.sin(a)*25.5,Math.atan2(-Math.cos(a),-Math.sin(a)),1,.6)}c.props.push({k:'pond',x,z,a:0,s:1,r:20,hw:0,hd:0,v:0})}
   if(k.type==='forest')for(let i=0;i<120;i++)prop(rn()<.7?'pine':'tree',x+(rn()-.5)*100,z+(rn()-.5)*100,rn()*6,.9+rn()*.9,.5);
   if(k.type==='lake'){c.props.push({k:'pond',x,z,a:0,s:1.9,r:38,hw:0,hd:0,v:0});for(let i=0;i<50;i++){const a=rn()*6.28,r=42+rn()*20;prop(rn()<.6?'pine':'birch',x+Math.max(-49,Math.min(49,Math.cos(a)*r)),z+Math.max(-49,Math.min(49,Math.sin(a)*r)),rn()*6,1+rn()*.5,.4)}}
   if(k.type==='farm'){k.crop=Math.floor(rn()*4);prop('barn',x-30,z-32,0,1,0,6.2,8.2);prop('silo',x-19,z-35,0,1,2.6);prop('mill',x+34,z-36,.4,1,2.2);for(let i=0;i<10;i++)prop('bale',x-36+rn()*20,z-14+rn()*8,rn()*6,1,1);for(let i=0;i<9;i++)prop('tree',x-46+i*11.5,z+49,rn()*6,1,.4);for(let i=0;i<7;i++)prop('cow',x+8+rn()*20,z-44+rn()*20,rn()*6,1,1)}
   if(k.type==='mega')for(const e of[-1,1])for(const f of[-1,1]){prop('tree',x+e*47,z+f*47,rn()*6,1.1,.4);prop('pine',x+e*41.5,z+f*48,rn()*6,1,.4);prop('pine',x+e*48,z+f*41.5,rn()*6,1,.4)}}
  // rues : arbres, lampadaires, feux, places de stationnement
  const E=c.edges=[],N=c.nodes=new Map;
  for(let i=-8;i<=7;i++)for(let j=-8;j<=8;j++)for(const ax of['z','x']){const a=ax==='z'?i:j,b=ax==='z'?j:i,I=ax==='z'?i:i+0,J=j;if(!this.edge(c,I,J,ax))continue;const x=ax==='z'?(I+.5)*P:I*P,z=ax==='z'?J*P:(J+.5)*P,d=Math.hypot(x,z);const A=ax==='z'?[cells.get(I+','+J),cells.get((I+1)+','+J)]:[cells.get(I+','+J),cells.get(I+','+(J+1))];const rural=A.every(k=>!k||['farm','forest','lake'].includes(k.type));E.push({ax,x,z,d,rural,I,J});for(const s of[-.5,.5]){const X=ax==='z'?x:x+s*P,Z=ax==='z'?z+s*P:z,K=Math.round(X/P-.5)+','+Math.round(Z/P-.5);if(!N.has(K))N.set(K,{x:X,z:Z,I:Math.round(X/P-.5),J:Math.round(Z/P-.5),l:new Map,rural})}}
  for(const e of E){const at=(u,o)=>e.ax==='z'?[e.x+o,e.z+u]:[e.x+u,e.z+o];
   for(const s of[-1,1]){if(!e.rural){for(let u=-40;u<=40;u+=16){const[X,Z]=at(u,s*6.35);prop(d3(u)?'tree2':'lamp',X,Z,e.ax==='z'?(s>0?-Math.PI/2:Math.PI/2):(s>0?Math.PI:0),1,.22)}for(const[u,k,r]of[[-24,'bench',.5],[8,'bin',.3],[24,'hydrant',.25]])if(rn()<.5){const[X,Z]=at(u+rn()*4,s*7.9);prop(k,X,Z,e.ax==='z'?(s>0?-Math.PI/2:Math.PI/2):(s>0?Math.PI:0),1,r)}if(rn()<.22&&e.d<520){const[X,Z]=at(-8,s*7.75);prop('stop',X,Z,e.ax==='z'?(s>0?-Math.PI/2:Math.PI/2):(s>0?Math.PI:0),1,0,1.7,.35)}}
    else for(let u=-45;u<=45;u+=9){const[X,Z]=at(u,s*9.5);if(rn()<.55)prop(rn()<.5?'pine':'tree',X,Z,rn()*6,1,.4)}
    // stationnement : la voiture regarde dans le sens de sa voie
    const dx=e.ax==='z'?0:s,dz=e.ax==='z'?-s:0;for(let u=-41;u<=41;u+=6.3){const[X,Z]=at(u,s*4.55);if(!e.rural)slots.push({x:X,z:Z,a:Math.atan2(dx,dz)})}}}
  function d3(u){return Math.round((u+40)/16)%2===0}
  for(const n of N.values())if(!n.rural&&Math.hypot(n.x,n.z)<620)for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]])prop('signal',n.x+a*7,n.z+b*7,Math.atan2(-a,-b),1,.2);
  // véhicules : 130 roulent, les autres sont garés, surtout près du centre
  const mv=[];for(const e of E)if(e.d<470)for(const s of[-1,1])for(const u of[-36,-12,14,36])mv.push({e,s,u,k:rn()+(e.d/470)*.7});mv.sort((a,b)=>a.k-b.k);
  for(const{e,s,u}of mv.slice(0,130)){const D=e.ax==='z'?[0,s]:[s,0],rx=-D[1],rz=D[0];lots[1].push({x:(e.ax==='z'?e.x:e.x+u)+rx*1.75,z:(e.ax==='z'?e.z+u:e.z)+rz*1.75,a:Math.atan2(D[0],D[1]),v:Math.floor(rn()*7),w:1.05,d:2.25,mv:{I:Math.round((e.ax==='z'?e.x:e.x+s*60)/P-.5),J:Math.round((e.ax==='z'?e.z+s*60:e.z)/P-.5),D,s:u*s+48,L:96,sp:5+rn()*3.5,vv:0}})}
  slots.forEach(s=>{const d=Math.hypot(s.x,s.z);s.k=rn()*(d<300?1:d<430?2.6:9)*(s.lot?.62:1)});slots.sort((a,b)=>a.k-b.k);for(const s of slots.slice(0,COUNT[1]-130))lots[1].push({x:s.x,z:s.z,a:s.a+(rn()-.5)*.05,v:Math.floor(rn()*7),w:1.05,d:2.25,lot:s.lot});
  // passants : chacun fait les cent pas sur un bout de trottoir ou d'allée
  const W=[];for(const e of E)if(e.d<250&&!e.rural)for(const s of[-1,1])for(let i=0;i<26;i++){const u=-48+rn()*96,o=s*(6.95+rn()*.9),L=8+rn()*20,at=v=>e.ax==='z'?[e.x+o,e.z+v]:[e.x+v,e.z+o];W.push({p:at(Math.max(-50,u-L)),q:at(Math.min(50,u+L)),k:e.d*.7+rn()*150})}
  for(let i=0;i<330;i++){const a=rn()*6.283,r=16.5+rn()*8,b=a+(rn()-.5)*1.1;W.push({p:[Math.cos(a)*r,Math.sin(a)*r],q:[Math.cos(b)*r,Math.sin(b)*r],k:rn()*60})}
  for(let i=0;i<90;i++){const s=i%2?1:-1,u=i%4<2,r=rn()*2.4-1.2,a=24+rn()*10,b=38+rn()*14;W.push({p:u?[r,s*a]:[s*a,r],q:u?[r,s*b]:[s*b,r],k:rn()*60})}
  for(const k of all)if(k.st&&k.d<290)for(let i=0;i<40;i++){const s=i%2?1:-1,o=(i%4<2?1:-1)*(3.5+rn()*.8),u=8+rn()*20,w=u+8+rn()*14,f=i%8<4;W.push({p:f?[k.x+o,k.z+s*u]:[k.x+s*u,k.z+o],q:f?[k.x+o,k.z+s*w]:[k.x+s*w,k.z+o],k:k.d*.7+40+rn()*130})}
  W.sort((a,b)=>a.k-b.k);for(const w of W.slice(0,COUNT[0])){const u=rn();lots[0].push({x:w.p[0]+(w.q[0]-w.p[0])*u,z:w.p[1]+(w.q[1]-w.p[1])*u,a:rn()*6.28,v:Math.floor(rn()*8),wp:[w.p,w.q],wi:rn()<.5?0:1})}
  for(let t=2;t<8;t++)if(lots[t].length<COUNT[t])throw Error('plan incomplet '+t+' '+lots[t].length);
  let rest=TOTAL;for(let t=0;t<7;t++)rest-=COUNT[t]*16**t;
  for(let t=7;t>=0;t--)for(let i=0;i<COUNT[t];i++){const l=lots[t][i],m=t===7?rest/COUNT[7]:16**t,o={i:T.length,t,m,hp:m,on:1,h:rn(),cr:0,w:0,d:0,...l};o.k=undefined;o.r=l.r||sz[t];T.push(o);c.add(o);if(t===1)this.vadd(c,o);if(t>1)this.solid(c,o)}
  // terrains : ce que les cibles non retenues laissent devient jardin
  for(let t=2;t<7;t++)for(const l of lots[t].slice(COUNT[t]))for(let i=0;i<4;i++)prop(i?'tree':'birch',l.x+(i%2?3:-3),l.z+(i>1?3:-3),i,.8,.4);
  for(const p of c.props)if(p.r||p.hw){p.w=p.hw;p.d=p.hd;p.cr=p.hw?0:p.r;p.on=1;p.prop=1;this.solid(c,p)}
  for(const o of T)if(o.t===0){const h=this.resolve(c,o.x,o.z,.4);if(h.o){o.x=h.x;o.z=h.z;c.moved(o)}}
  c.movers=T.filter(o=>o.mv);c.pool=[...Array(8)].map((_,t)=>T.filter(o=>o.t===t))},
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
 resolve(c,x,z,R,noCar){const h=this.H;h.x=x;h.z=z;h.o=null;for(let q=0;q<5;q++){let t=false;const a=Math.floor(h.x/20),b=Math.floor(h.z/20);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const fx=h.x-(a+i)*20,fz=h.z-(b+j)*20;if(fx<-2||fz<-2||fx>22||fz>22)continue;const g=c.sg.get((a+i)*4096+b+j);if(g)for(const o of g)if(o.on&&this.push(h,o,R))t=true}
   if(!noCar)this.cars(c,h.x,h.z,4,o=>{if(this.push(h,o,R))t=true});if(!t)break}return h},
 // le joueur avance par petits pas, glisse sur les obstacles et les contourne tout seul
 move(c,mx,mz){const R=Math.min(.9,.5+.07*c.str),L=Math.hypot(mx,mz),n=Math.max(1,Math.ceil(L/.6)),sx=mx/n,sz=mz/n,l=L/n;for(let i=0;i<n;i++){const x0=c.x,z0=c.z,h=this.resolve(c,x0+sx,z0+sz,R);let X=h.x,Z=h.z;
   if(h.o){const go=(X-x0)*sx+(Z-z0)*sz;if(l>1e-4&&go<l*l*.55){let tx=-h.nz,tz=h.nx,d=(tx*sx+tz*sz)/l;const S=c.sl;if(S&&S.o===h.o)d=(tx*S.x+tz*S.z);else if(Math.abs(d)<.15){d=tx*(x0-h.o.x)+tz*(z0-h.o.z)||1}const g=d<0?-1:1;tx*=g;tz*=g;const p=this.resolve(c,X+tx*l*.8,Z+tz*l*.8,R);X=p.x;Z=p.z;c.sl={o:h.o,x:tx,z:tz,t:c.time};if(p.o&&p.o!==h.o&&Math.hypot(X-x0,Z-z0)<l*.15)c.sl={o:p.o,x:-tx,z:-tz,t:c.time}}}
   else if(c.sl&&c.time-c.sl.t>.5)c.sl=null;c.x=X;c.z=Z}
  const d=Math.hypot(c.x,c.z);if(d>c.R*1.02){c.x*=c.R*1.02/d;c.z*=c.R*1.02/d}},
 // vrai si l'on peut s'éloigner d'ici : sinon une partie reprise repart de la base
 escape(c){let ok=0;const X=c.x,Z=c.z;for(let e=0;e<16&&!ok;e++){c.sl=null;for(let k=0;k<60;k++)this.move(c,Math.cos(e*.3927)*.2,Math.sin(e*.3927)*.2);ok=Math.hypot(c.x-X,c.z-Z)>6;c.x=X;c.z=Z}c.sl=null;return ok},
 tall:[0,2,11,9,12,64,26,96],
 blocked(c,x,y,z){const g=c.sg.get(Math.floor(x/20)*4096+Math.floor(z/20));if(g)for(const o of g)if(o.on&&o.t>1&&y<(o.H||this.tall[o.t])){const h=this.H;h.x=x;h.z=z;if(this.push(h,o,.7))return true}return false},
 // --- circulation : à droite, feux remplacés par un carrefour réservé, freinage devant tout obstacle
 path(n,D,E){const rx=-D[1]*1.75,rz=D[0]*1.75,ex=-E[1]*1.75,ez=E[0]*1.75;return{a:[n.x-D[0]*12+rx,n.z-D[1]*12+rz],b:D[0]===E[0]&&D[1]===E[1]?[n.x+rx,n.z+rz]:[n.x+rx+ex,n.z+rz+ez],c:[n.x+E[0]*12+ex,n.z+E[1]*12+ez]}},
 free(n,o,D,E){const st=D[0]===E[0]&&D[1]===E[1];for(const[k,v]of n.l){if(!k.on){n.l.delete(k);continue}if(k!==o&&!(st&&v.st&&Math.abs(v.D[0])===Math.abs(D[0])))return false}return true},
 traffic(c,dt){for(const o of c.movers){const m=o.mv;if(!o.on){if(m.n){m.n.l.delete(o);m.n=null}continue}const fx=Math.sin(o.a),fz=Math.cos(o.a);let gap=99;
   this.cars(c,o.x,o.z,14,q=>{if(q===o)return;const dx=q.x-o.x,dz=q.z-o.z,f=dx*fx+dz*fz,l=Math.abs(dx*fz-dz*fx);if(f>0&&f<17&&l<(q.mv?1.95:1.9)){const ex=Math.abs(Math.sin(q.a-o.a))>.6?3.4:4.7;gap=Math.min(gap,f-ex)}});
   {const dx=c.x-o.x,dz=c.z-o.z,f=dx*fx+dz*fz,l=Math.abs(dx*fz-dz*fx);if(f>0&&l<2)gap=Math.min(gap,f-3.4)}
   const f0=Math.floor(o.x/40),g0=Math.floor(o.z/40);if(Math.hypot(o.x-c.x,o.z-c.z)<90)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const g=c.grid.get((f0+i)*4096+g0+j);if(g)for(const h of g)if(h.t===0&&h.on){const dx=h.x-o.x,dz=h.z-o.z,f=dx*fx+dz*fz;if(f>0&&f<12&&Math.abs(dx*fz-dz*fx)<1.45)gap=Math.min(gap,f-3)}}
   let end=99;if(!m.T){end=m.L-m.s;if(end<14&&!m.n){const n=c.nodes.get(m.I+','+m.J);if(!m.E){const O=[[0,1],[0,-1],[1,0],[-1,0]].filter(e=>!(e[0]===-m.D[0]&&e[1]===-m.D[1])&&this.has(c,m.I,m.J,e));m.E=O[Math.floor(c.rnd()*O.length)]||[-m.D[0],-m.D[1]]}
     if(end<9&&gap>end-1&&(m.w=(m.w||0)+dt)>6){m.w=0;m.E=null}else if(end<9&&gap>end-1&&this.free(n,o,m.D,m.E)){const p=this.path(n,m.D,m.E).c,X=p[0]+m.E[0]*2,Z=p[1]+m.E[1]*2;let ok=1;this.cars(c,X,Z,12,q=>{const dx=q.x-X,dz=q.z-Z;if(q!==o&&q.mv&&Math.abs(dx*m.E[0]+dz*m.E[1])<6&&Math.abs(dx*m.E[1]-dz*m.E[0])<1.7)ok=0});if(ok){m.w=0;m.n=n;n.l.set(o,{D:m.D,st:m.D[0]===m.E[0]&&m.D[1]===m.E[1]})}}}if(m.n)end=99}
   const lim=Math.min(gap,end),V=Math.min(m.T&&!m.T.st?4.2:m.sp,Math.sqrt(Math.max(0,(lim-.7)*9)));m.br=V<m.vv-.05||V<.3?1:0;m.vv+=Math.max(-13*dt,Math.min(3.4*dt,V-m.vv));if(lim<.5)m.vv=0;let q=m.vv*dt;if(q<=0)continue;
   m.s+=q;if(!m.T&&m.s>=m.L){m.s-=m.L;const p=this.path(m.n,m.D,m.E),st=m.D[0]===m.E[0]&&m.D[1]===m.E[1];m.T={...p,st};m.L=st?24:Math.hypot(p.b[0]-p.a[0],p.b[1]-p.a[1])*.62+Math.hypot(p.c[0]-p.b[0],p.c[1]-p.b[1])*.62+Math.hypot(p.c[0]-p.a[0],p.c[1]-p.a[1])*.36}
   if(m.T&&m.s>=m.L){m.s-=m.L;m.n.l.delete(o);m.n=null;m.D=m.E;m.E=null;m.T=null;m.L=96;m.I+=m.D[0];m.J+=m.D[1]}
   if(m.T){const u=m.s/m.L,{a,b,c:e}=m.T,w=1-u;o.x=w*w*a[0]+2*w*u*b[0]+u*u*e[0];o.z=w*w*a[1]+2*w*u*b[1]+u*u*e[1];o.a=Math.atan2(w*(b[0]-a[0])+u*(e[0]-b[0]),w*(b[1]-a[1])+u*(e[1]-b[1]))}
   else{const n=c.nodes.get(m.I+','+m.J),r=m.L-m.s+12;o.x=n.x-m.D[0]*r-m.D[1]*1.75;o.z=n.z-m.D[1]*r+m.D[0]*1.75;o.a=Math.atan2(m.D[0],m.D[1])}
   c.moved(o);this.vmove(c,o)}},
 has(c,I,J,e){return e[1]===1?this.edge(c,I,J+1,'z'):e[1]===-1?this.edge(c,I,J,'z'):e[0]===1?this.edge(c,I+1,J,'x'):this.edge(c,I,J,'x')},
 // --- passants proches : promenade, puis fuite devant le joueur
 people(c,dt){const n=Math.floor(c.x/40),m=Math.floor(c.z/40),L=[];for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)for(const o of c.grid.get((n+i)*4096+m+j)||[])if(o.t===0&&o.on)L.push(o);
  for(const o of L){const dx=o.x-c.x,dz=o.z-c.z,d=Math.hypot(dx,dz)||1;let a,v;if(d<19){o.fear=1;a=Math.atan2(dx,dz)+Math.sin(c.time*2.3+o.h*20)*.55;v=3.7}else{o.fear=Math.max(0,(o.fear||0)-dt*.5);const w=o.wp[o.wi],ex=w[0]-o.x,ez=w[1]-o.z,e=Math.hypot(ex,ez);if(e<.8)o.wi=1-o.wi;a=Math.atan2(ex,ez);v=o.fear>.1?2.6:1+o.h*.5}
   if(o.turn>0){o.turn-=dt;a=o.ta}const X=o.x+Math.sin(a)*v*dt,Z=o.z+Math.cos(a)*v*dt,h=this.resolve(c,X,Z,.36);if(h.o&&Math.hypot(h.x-o.x,h.z-o.z)<v*dt*.5){o.turn=.5+o.h;const s=(-h.nz*Math.sin(a)+h.nx*Math.cos(a))<0?-1:1;o.ta=Math.atan2(-h.nz*s+h.nx*.3,h.nx*s+h.nz*.3)}
   const q=Math.hypot(h.x,h.z);if(q>12.5||d<19&&q>11.6){o.vv=v;o.x=h.x;o.z=h.z}o.a+=Math.atan2(Math.sin(a-o.a),Math.cos(a-o.a))*Math.min(1,dt*9);c.moved(o)}}};
if(typeof module!=='undefined')module.exports={CITY};
