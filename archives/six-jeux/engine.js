{
const $=(s,r=document)=>r.querySelector(s);
$('#nav').innerHTML=GAMES.map(g=>`<a href="#${g.id}" style="--b:#22162b;--c:#fff">${g.name}</a>`).join('');
const li=a=>a.map(([t,d])=>`<li><b>${t}</b> : ${d}</li>`).join('');
const nb=t=>t.replace(/ ([?!:;»%])/g,'\u00a0$1').replace(/« /g,'«\u00a0');
$('#main').innerHTML=nb(GAMES.map(g=>`<section id="${g.id}" style="--b:${g.b};--c:${g.c};--f:${g.f}"><div class="in">
<div class="top"><div><h2>${g.name}</h2><b>${g.pitch}</b></div><p>${g.concept}</p></div>
<div class="stage"><canvas tabindex="0" role="img" aria-label="Maquette 3D jouable de ${g.name} Touche la scène, ou appuie sur Espace, pour vider."></canvas>
<div class="hud"><div class="pill gold"><i></i><span class="n">0</span></div><div class="pill bar"><i></i><span class="pc"></span></div></div>
<div class="say" aria-live="polite"></div><div class="shop">${g.shop.map((s,i)=>`<button data-i="${i}"></button>`).join('')}</div><button class="again" hidden>Rejouer</button></div>
<div class="cols"><div><h3>Les améliorations</h3><ul>${li(g.ups)}</ul></div><div><h3>Les gags prévus</h3><ul>${li(g.fun)}</ul></div></div></div></section>`).join(''));

const T=THREE,V=(x,y,z)=>new T.Vector3(x,y,z),PI=Math.PI,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed=7;const R=(a=1,b)=>{seed=(seed*16807)%2147483647;const r=seed/2147483647;return b===undefined?r*a:a+r*(b-a)};
const pick=a=>a[Math.floor(R(a.length))];
const gl=new T.WebGLRenderer({antialias:true,alpha:true});
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.setClearColor(0,0);
gl.toneMapping=T.NoToneMapping;
// environnement doux pour les reflets
const env=(()=>{const s=new T.Scene();s.background=new T.Color(.55,.55,.6);
 const p=(x,y,z,w,h,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 p(0,6,2,8,5,3);p(-6,2,3,3,6,2);p(6,1,2,2,5,1.5);return new T.PMREMGenerator(gl).fromScene(s,.03).texture})();

const mats={};
const mat=(c,o={})=>{const k=c+JSON.stringify(o);return mats[k]??=new T.MeshStandardMaterial({color:c,roughness:.62,envMapIntensity:.45,...o})};
const mesh=(g,m,x=0,y=0,z=0,p)=>{const o=new T.Mesh(g,typeof m==='object'?m:mat(m));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p?.add(o);return o};
const SG=new T.SphereGeometry(1,32,24);
const ball=(p,c,x,y,z,a,b=a,d=a)=>{const o=mesh(SG,c,x,y,z,p);o.scale.set(a,b,d);return o};
const cyl=(p,c,x,y,z,r1,r2,h,n=32)=>mesh(new T.CylinderGeometry(r1,r2,h,n),c,x,y,z,p);
const cap=(p,c,a,b,r)=>{const d=b.clone().sub(a),o=mesh(new T.CapsuleGeometry(r,d.length(),6,16),c,0,0,0,p);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o};
const rbox=(w,h,d,r=.08)=>{const s=new T.Shape(),a=w/2-r,b=h/2-r,k=Math.min(r,.12);s.moveTo(-a,-b-r+k);
 const x=w/2-k,y=h/2-k,q=r;s.curves=[];s.moveTo(-x+q,-y);s.lineTo(x-q,-y);s.quadraticCurveTo(x,-y,x,-y+q);s.lineTo(x,y-q);s.quadraticCurveTo(x,y,x-q,y);s.lineTo(-x+q,y);s.quadraticCurveTo(-x,y,-x,y-q);s.lineTo(-x,-y+q);s.quadraticCurveTo(-x,-y,-x+q,-y);
 const g=new T.ExtrudeGeometry(s,{depth:d-2*k,bevelSize:k,bevelThickness:k,bevelSegments:3,curveSegments:5});g.translate(0,0,-d/2+k);return g};
const box=(p,c,x,y,z,w,h,d,r)=>mesh(rbox(w,h,d,r),c,x,y,z,p);
const tex=(w,h,f,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t};
const eyes=(p,x,y,z,r,gap)=>[-1,1].map(s=>ball(p,'#1d1226',x+s*gap,y,z,r,r*1.25,r*.6));
function guy(p,x,y,z,s,c,o={}){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);
 mesh(new T.CapsuleGeometry(.34,.42,6,20),c,0,.72,0,g);ball(g,o.skin||'#f7c29b',0,1.5,0,.42);
 eyes(g,0,1.52,.38,.055,.15);ball(g,o.skin||'#f2ad83',0,1.42,.42,.07);
 for(const k of[-1,1]){cap(g,o.leg||'#2b3a67',V(k*.16,.05,0),V(k*.16,.35,0),.13);cap(g,c,V(k*.36,.95,0),V(k*.55,.62,.18),.1);ball(g,o.skin||'#f7c29b',k*.57,.56,.21,.11)}
 if(o.hat){mesh(new T.SphereGeometry(.46,24,12,0,PI*2,0,PI/2),o.hat,0,1.6,0,g);cyl(g,o.hat,0,1.61,.12,.52,.52,.05)}
 if(o.lamp)ball(g,mat('#fff6c0',{emissive:'#ffe88a',emissiveIntensity:.8}),0,1.84,.42,.1);
 if(o.hair)ball(g,o.hair,0,1.68,-.08,.45,.34,.42);
 g.userData.y=y;return g}
const pine=(p,x,y,z,s,c='#2f8f6b',snow)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);cyl(g,'#7a4a2f',0,.2,0,.1,.13,.4);for(let i=0;i<3;i++){mesh(new T.ConeGeometry(.6-i*.14,.75,14),c,0,.65+i*.42,0,g);if(snow)mesh(new T.ConeGeometry(.34-i*.08,.4,14),'#fff',0,.86+i*.42,0,g)}};

// ---- objets à vider : une seule InstancedMesh par scène
function stock(S,geo,m,list){S.items=list;const I=S.inst=new T.InstancedMesh(geo,m,list.length);I.castShadow=I.receiveShadow=true;I.frustumCulled=false;S.sc.add(I);
 list.forEach((o,i)=>{o.i=i;o.on=true;o.home=o.p.clone();o.q??=new T.Quaternion();o.ty=o.p.y;I.setColorAt(i,new T.Color(o.c));put(S,o)})}
const M4=new T.Matrix4(),v0=V(),Z=V(0,0,0);
function put(S,o,k=1){v0.copy(o.s).multiplyScalar(o.hid&&o.on?0:k);M4.compose(o.p,o.q,v0);S.inst.setMatrixAt(o.i,M4);S.inst.instanceMatrix.needsUpdate=true}
const cols=(cells,h,y0,mk)=>{const L=[];for(const c of cells){c.st=[];c.y0=y0;c.h=h;for(let j=0;j<c.n;j++){const o=mk(c,j);o.p.y=y0+j*h;o.col=c;c.st.push(o);L.push(o)}}return L};
const settle=(S,c)=>c.st.forEach((o,j)=>{o.ty=c.y0+j*c.h;if(o.p.y!==o.ty)S.act.add(o)});
function take(S,pt,k,quiet){const L=S.items.filter(o=>o.on);if(!L.length)return 0;
 if(!S.liquid){for(const o of L)o.d=o.p.distanceToSquared(pt);L.sort((a,b)=>a.d-b.d)}
 const n=Math.min(k,L.length),C=new Set;
 for(let i=0;i<n;i++){const o=L[i];o.on=false;if(o.col){o.col.st.splice(o.col.st.indexOf(o),1);C.add(o.col)}
  if(quiet){o.t=1;put(S,o,0);continue}
  if(S.liquid)o.p.set(pt.x+R(-.4,.4),pt.y,pt.z+R(-.3,.3));
  o.t=-i/n*.12;o.v=V(R(-2,2),R(3,6),R(1,3.5));S.act.add(o)}
 C.forEach(c=>settle(S,c));if(quiet)C.forEach(c=>c.st.forEach(o=>{o.p.y=o.ty;put(S,o)}));
 S.left=L.length-n;return n}
function give(S,k){const L=S.items.filter(o=>!o.on&&o.t>=1);for(const o of L.sort(()=>R()-.5).slice(0,k)){o.on=true;S.left++;if(o.col){o.col.st.push(o);o.p.x=o.home.x;o.p.z=o.home.z;o.p.y=5+R(2);settle(S,o.col)}S.act.add(o)}}
function step(S,dt){for(const o of S.act){if(o.on){o.vy=(o.vy||0)-14*dt;o.p.y+=o.vy*dt;if(o.p.y<=o.ty){o.p.y=o.ty;o.vy=0;S.act.delete(o)}put(S,o)}
 else{o.t+=dt*1.7;if(o.t>0){o.p.addScaledVector(o.v,dt);o.v.y-=9*dt}if(o.t>=1)S.act.delete(o);put(S,o,o.t<=0?1:Math.max(0,1-o.t**3))}}}

// ---- les six scènes
const B={
nez(S){const s=S.sc,sk='#f5a27c',sk2='#e98a68';S.cam=[0,-.3,15.4];S.look=[0,.35,0];
 ball(s,'#3f74d1',0,-5.6,-3,6.4,3,3);cyl(s,'#fff',0,-3.1,-2.6,2.6,3,.7);
 ball(s,sk,0,.6,-3.2,4.2,3.9,3);
 for(const k of[-1,1]){ball(s,sk2,k*4.1,.7,-3.2,.8,1.15,.5);
  mesh(new T.TorusGeometry(.98,.4,20,48),sk,k*1.1,-.1,1.5,s);
  const o=cyl(s,sk,k*1.1,-.1,.65,1.36,1.5,1.7);o.rotation.x=PI/2;o.geometry.dispose();o.geometry=new T.CylinderGeometry(1.36,1.5,1.7,40,1,true);
  const h=mesh(new T.CylinderGeometry(.98,.98,1.7,40,1,true),mat('#8e2f41',{side:1}),k*1.1,-.1,.72,s);h.rotation.x=PI/2;h.castShadow=false;
  mesh(new T.CircleGeometry(1,40),'#5d1930',k*1.1,-.1,.02,s);
  ball(s,'#fff',k*1.75,2.15,-.85,.72,.72,.6);ball(s,'#1d1226',k*1.62,1.98,-.36,.24,.27,.14);
  const lid=mesh(new T.SphereGeometry(.78,32,16,0,PI*2,0,PI*.5),sk2,k*1.75,2.15,-.83,s);lid.rotation.x=.45;(S.lid??=[]).push(lid);
  const b=cap(s,'#8a3f1d',V(k*1.1,3.05,-.4),V(k*2.4,3.2,-.8),.2);b.rotation.z+=k*.1;
  ball(s,'#ff8d7a',k*2.7,.2,-.75,.75,.6,.3);
  const mo=ball(s,'#a24a1e',k*1.45,-1.85,.85,1.65,.5,.65);mo.rotation.z=k*-.2;const m2=ball(s,'#a24a1e',k*2.95,-2,.45,.75,.36,.4);m2.rotation.z=k*.5}
 ball(s,sk,0,1.62,1.25,1.1,1.02,1.05);cap(s,sk,V(0,1.7,.6),V(0,3,-.6),.62);ball(s,'#ffd0b5',-.35,2.05,2.05,.2,.15,.1);
 mesh(new T.SphereGeometry(.5,24,12),'#7a2533',0,-2.6,-.45,s).scale.set(1.3,.5,.5);
 guy(s,1.1,-.93,.55,.52,'#7d5fd0',{hair:'#ddd',skin:'#f7c29b'});box(s,'#d8574a',.62,-.72,.5,.28,.4,.4);
 S.guy=guy(s,2.75,-1.62,1.35,.72,'#ff7a2f',{hat:'#ffd23f',lamp:1});cap(S.guy,'#7a4a2f',V(.55,.3,.3),V(.75,1.4,.3),.05);
 const L=[];for(const k of[-1,1])for(let z=0;z<6;z++)for(let r=0;r<4;r++)for(let a=0,n=r?r*6:1;a<n;a++){const q=a/n*PI*2+z,rr=r*.27;
  L.push({p:V(k*1.1+Math.cos(q)*rr+R(-.04,.04),-.1+Math.sin(q)*rr,.35+z*.27+(z>4?(1-r/4)*.3:0)),s:V(1,1,1).multiplyScalar(R(.19,.27)),c:pick(['#8fd12f','#a6e043','#76b822','#bdea5c','#8fd12f'])})}
 stock(S,new T.IcosahedronGeometry(1,2),new T.MeshStandardMaterial({roughness:.18,envMapIntensity:.7}),L);
 S.tick=(t,p)=>{const w=Math.sin(t*1.6)*.05;S.lid.forEach(l=>l.rotation.x=.55+w-(S.shake>0?.9:0));S.guy.position.y=-1.62+Math.abs(Math.sin(t*4))*.06}},

yeti(S){const s=S.sc,sk='#6fb7e8';S.cam=[2.5,1.6,15];S.look=[0,-.15,0];
 const d=cyl(s,'#fff',0,-3.05,0,4.9,4.5,.6,64);cyl(s,'#bfe6f7',0,-3.5,0,4.5,3.6,.5,64);
 for(const[x,z,q]of[[-3.7,-2,1.3],[-2.7,-3,1.7],[3.4,-2.6,1.6],[4.1,-1.2,1]])pine(s,x,-2.8,z,q,'#2c8d7d',1);
 ball(s,sk,0,-.4,0,.72,1.15,.6);ball(s,sk,0,1.45,0,.82,.85,.75);
 ball(s,'#a8dcf7',0,1.35,.42,.66,.62,.5);
 for(const k of[-1,1]){ball(s,'#fff',k*.26,1.55,.86,.2,.22,.12);ball(s,'#1d1226',k*.24,1.53,.97,.09,.11,.05);
  cap(s,sk,V(k*.3,-1.4,0),V(k*.36,-2.55,0),.2);ball(s,sk,k*.42,-2.62,.25,.42,.2,.6);
  cap(s,sk,V(k*.6,.2,0),V(k*1.75,-.75,.5),.16);ball(s,sk,k*1.95,-.9,.6,.32);
  const h=mesh(new T.ConeGeometry(.16,.55,16),'#f6e3b4',k*.62,2.25,.1,s);h.rotation.z=-k*.4;ball(s,'#1d1226',k*.12,.12,.56,.03)}
 ball(s,'#ef7f9a',0,1.32,.95,.13,.09,.09);const mo=mesh(new T.TorusGeometry(.2,.035,8,20,PI),'#1d1226',0,1.02,.88,s);S.mo=mo;
 mesh(new T.BoxGeometry(.09,.13,.05),'#fff',.1,1.12,.9,s);
 const dots=tex(128,128,c=>{c.fillStyle='#ff4d6d';c.fillRect(0,0,128,128);c.fillStyle='#fff';for(const[x,y]of[[32,32],[96,96]]){c.beginPath();c.arc(x-9,y-6,11,0,7);c.arc(x+9,y-6,11,0,7);c.fill();c.beginPath();c.moveTo(x-19,y-1);c.lineTo(x+19,y-1);c.lineTo(x,y+22);c.fill()}},5,2);
 const bx=mat('#fff',{});const bm=new T.MeshStandardMaterial({map:dots,roughness:.8});
 const hip=mesh(new T.CylinderGeometry(.66,.78,.75,32),bm,0,-1.15,0,s);hip.scale.z=.85;for(const k of[-1,1])mesh(new T.CylinderGeometry(.36,.44,.6,24),bm,k*.36,-1.6,0,s);
 const pole=tex(64,64,c=>{c.fillStyle='#fff';c.fillRect(0,0,64,64);for(const[i,q]of[[0,'#e5383b'],[32,'#2667d9']]){c.fillStyle=q;c.beginPath();for(const o of[-64,0,64]){c.moveTo(i+o,64);c.lineTo(i+o+16,64);c.lineTo(i+o+80,0);c.lineTo(i+o+64,0)}c.fill()}},2,3);
 S.pole=pole;mesh(new T.CylinderGeometry(.24,.24,1.9,24),new T.MeshStandardMaterial({map:pole,roughness:.3}),3.3,-1.5,.9,s);ball(s,'#ffd23f',3.3,-.42,.9,.3);cyl(s,'#ffd23f',3.3,-2.6,.9,.34,.42,.35);
 S.guy=guy(s,-3.1,-2.75,1.7,.85,'#fff',{hair:'#e2762b'});for(const k of[-1,1]){const c=cap(S.guy,'#8b97a8',V(.6,.6,.3),V(.6+k*.12,1.25,.4),.04);mesh(new T.TorusGeometry(.1,.035,8,16),'#ff4d6d',.6+k*.11,.5,.3,S.guy)}
 S.pg=[[2.2,2.1],[-1.6,3]].map(([x,z])=>{const g=new T.Group();g.position.set(x,-2.75,z);s.add(g);ball(g,'#22304a',0,.45,0,.32,.45,.3);ball(g,'#fff',0,.42,.1,.24,.36,.24);eyes(g,0,.68,.27,.04,.1);const b=mesh(new T.ConeGeometry(.08,.2,10),'#ff9f1c',0,.6,.38,g);b.rotation.x=PI/2;for(const k of[-1,1])ball(g,'#ff9f1c',k*.13,.03,.12,.12,.05,.16);return g});
 const L=[],up=V(0,1,0),fur=(c,n,ax,ay,az,len,skip,hd)=>{for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.39996,dr=V(Math.cos(a)*r,y,Math.sin(a)*r);if(skip(dr))continue;
  const l=len*R(.85,1.2),dir=dr.clone().add(V(R(-.15,.15),hd&&dr.y>.45?.25:-.75,R(-.15,.15)-(hd&&dr.y>.45?.5:0))).normalize();
  L.push({p:V(c.x+dr.x*ax,c.y+dr.y*ay,c.z+dr.z*az),s:V(1,l,1),q:new T.Quaternion().setFromUnitVectors(up,dir),c:pick(['#ffffff','#f1f8ff','#dcecfb','#ffffff','#cfe4f8'])})}};
 const no=()=>false;
 fur(V(0,-.45,0),230,.75,1.15,.65,1.15,no);fur(V(0,-.45,0),330,1.4,1.65,1.2,1.05,q=>q.y>.72&&q.z>0);
 fur(V(0,1.5,-.05),230,.95,.95,.8,.8,q=>q.z>.05&&Math.abs(q.x)<.78&&q.y<.8&&q.y>-.8,1);
 for(const k of[-1,1])fur(V(k*1.35,-.25,.25),70,.55,.6,.45,.75,no);
 const pts=[[0,0],[.17,.04],[.25,.2],[.23,.45],[.13,.8],[0,1.1]].map(a=>new T.Vector2(...a));
 stock(S,new T.LatheGeometry(pts,9),new T.MeshStandardMaterial({roughness:.95,envMapIntensity:.35}),L);
 S.tick=(t,p)=>{pole.offset.y=-t*.25;S.pg.forEach((g,i)=>g.rotation.z=Math.sin(t*5+i*2)*.12);S.guy.rotation.y=.7+Math.sin(t*2)*.1;mo.rotation.z=p>.5?0:PI;mo.position.y=p>.5?1:1.16}},

dragon(S){const s=S.sc,g1='#35c49a',g2='#1f9b83';S.cam=[0,5.2,14.6];S.look=[0,.55,0];
 cyl(s,'#6b3b85',0,-1.15,0,5.2,4.6,.7,64);cyl(s,'#542a6d',0,-1.7,0,4.6,3.4,.6,64);
 for(const[x,z,h,r]of[[-4.3,-1.6,2.6,.6],[-3.5,-2.9,3.8,.8],[-1.8,-3.9,4.6,1],[.4,-4.2,3.6,.9],[2.3,-3.7,5,1],[3.8,-2.6,3.4,.8],[4.5,-1,2,.5]]){const c=mesh(new T.ConeGeometry(r,h,9),x%1>.4?'#5d3178':'#74438f',x,h/2-.8,z,s)}
 const st=tex(128,32,c=>{c.fillStyle='#fff';c.fillRect(0,0,128,32);c.fillStyle='#74b8ff';for(let i=0;i<8;i++)c.fillRect(i*16,0,7,32)},.7,1);
 const mt=mesh(rbox(3.4,.42,2.2,.12),new T.MeshStandardMaterial({map:st,roughness:.8}),0,-.58,0,s);box(s,'#fff',-1.2,-.27,0,.75,.24,1.4,.1);
 const D=S.D=new T.Group();s.add(D);const N=46;
 for(let i=0;i<N;i++){const u=i/(N-1),a=-2.55+u*5.1,rad=1.45-.25*u,x=Math.sin(a)*rad*1.25,z=-Math.cos(a)*rad*.85,r=.12+.58*Math.sin(Math.min(1,u*1.35)*PI*.62)-(u>.8?(u-.8)*1.1:0);
  ball(D,g1,x,r*.75,z,r,r*.95,r);if(i%3===1&&u<.93){const c=mesh(new T.ConeGeometry(.12+r*.12,.2+r*.42,8),'#ffb03a',x,r*1.6+.05,z,D)}}
 const H=S.H=new T.Group();H.position.set(.55,.55,1.35);H.rotation.y=-.35;D.add(H);
 ball(H,g1,0,.1,0,.68,.56,.62);ball(H,'#58dcb0',0,-.08,.52,.5,.34,.46);
 for(const k of[-1,1]){ball(H,'#145e55',k*.17,.1,.92,.06);const h=mesh(new T.ConeGeometry(.13,.6,12),'#fff0c9',k*.36,.72,-.2,H);h.rotation.set(-.5,0,-k*.35);
  const e=mesh(new T.TorusGeometry(.13,.035,8,16,PI),'#10352f',k*.36,.3,.5,H);e.rotation.z=PI;e.rotation.y=k*.4;(S.cl??=[]).push(e);
  const o=new T.Group();ball(o,'#ffe14d',k*.36,.36,.44,.2);ball(o,'#1d1226',k*.35,.36,.61,.05,.13,.05);H.add(o);(S.op??=[]).push(o);
  const w=new T.Shape();w.moveTo(0,0);w.quadraticCurveTo(.5,1.3,1.7,1.25);w.quadraticCurveTo(1.5,.9,1.55,.5);w.quadraticCurveTo(1.2,.6,1.05,.2);w.quadraticCurveTo(.7,.3,.5,-.1);w.lineTo(0,0);
  const W=mesh(new T.ExtrudeGeometry(w,{depth:.05,bevelSize:.03,bevelThickness:.03}),'#ff8f4a',k*.35,1.05,-1.15,D);W.scale.x=k;W.rotation.x=-.25;(S.w??=[]).push(W)}
 S.z=[0,1,2].map(i=>ball(D,mat('#fff',{transparent:true,opacity:.75}),0,0,0,.1));
 S.guy=guy(s,3.7,-.8,1.7,.75,'#2b2140',{hat:'#2b2140',leg:'#111'});ball(S.guy,'#c79a5b',-.55,1,-.35,.5,.55,.45);S.guy.rotation.y=-.7;
 box(s,'#8a4b2a',-3.6,-.5,1.6,1.1,.6,.7);const lid=cyl(s,'#a55c33',-3.6,-.18,1.35,.36,.36,1.1);lid.rotation.z=PI/2;box(s,'#ffc21a',-3.6,-.42,1.97,.22,.26,.06,.03);
 const C=[],rm=3.25,sp=.37;for(let i=-9;i<=9;i++)for(let j=-10;j<=10;j++){const x=(i+(j%2)*.5)*sp,z=j*sp*.87,r=Math.hypot(x,z)/rm;if(r<1)C.push({x,z,n:Math.max(1,Math.round(15*(1-r**1.7)))})}
 const L=cols(C,.115,-.76,(c,j)=>({p:V(c.x+R(-.09,.09),0,c.z+R(-.09,.09)),s:V(1,1,1),q:new T.Quaternion().setFromEuler(new T.Euler(R(-.35,.35),R(6),R(-.35,.35))),c:R()<.03?'#ff4d7a':R()<.03?'#4db8ff':pick(['#ffc21a','#ffb000','#ffd450','#ffc21a'])}));
 stock(S,new T.CylinderGeometry(.215,.215,.085,18),new T.MeshStandardMaterial({roughness:.28,metalness:.35,envMapIntensity:.9}),L);
 S.tick=(t,p)=>{const y=.95-1.3*p**1.3;D.position.y+=(y-D.position.y)*.08;const b=Math.sin(t*1.5);D.scale.y=1+b*.025;S.H.rotation.x=b*.04;const aw=p>=1||S.shake>0;S.op.forEach((o,i)=>o.visible=aw&&(p>=1||i));S.cl.forEach((o,i)=>o.visible=!(aw&&(p>=1||i)));S.w.forEach((w,i)=>w.rotation.z=(i?1:-1)*b*.05);
  S.z.forEach((o,i)=>{const u=(t*.35+i/3)%1;o.visible=!aw;o.position.set(1+u*.8,1+u*1.7,2+Math.sin(u*6)*.1);o.scale.setScalar(.06+u*.17)})}},

fondue(S){const s=S.sc;S.cam=[0,3.4,16.2];S.look=[0,.35,0];S.liquid=1;
 const y0=-2.3,top=2.35,inn=y=>1.95+.32*Math.sin((y-y0)/(top-y0)*PI)-(y>1.6?(y-1.6)*.35:0)-(y<-2?(-2-y)*1.2:0);
 const out=[];for(let i=0;i<=10;i++){const u=i/10;out.push([4.7-2.65*u**.62,-2.9+5.5*u])}
 const ip=[];for(let i=0;i<=16;i++){const y=top-(top-y0)*i/16;ip.push([inn(y),y])}
 const prof=[...out,...ip,[0,y0]].map(a=>new T.Vector2(...a));
 const v=mesh(new T.LatheGeometry(prof,48,PI/2,PI),mat('#8a5a44',{side:2}),0,0,0,s);
 const cut=(pts,m,z)=>[-1,1].map(k=>{const h=new T.Shape(pts.map(([x,y])=>new T.Vector2(x*k,y)));const o=mesh(new T.ShapeGeometry(h),m,0,0,z,s);o.castShadow=false;return o});
 cut([...out,...ip,[0,y0],[0,-2.9]],mat('#6a3b33',{side:2}),0);
 cut([[4.2,-2.9],[3.1,-1.6],[2.75,-.5],[2.55,.6],[2.4,-.4],[2.45,-1.6],[2.1,-2.55],[0,-2.6],[0,-2.9]],mat('#8f5141',{side:2}),.012);
 mesh(new T.CylinderGeometry(5.3,4.8,.6,64),'#5fae57',0,-3.2,0,s);
 for(const[x,z,q]of[[-4.2,1.6,.9],[-4.6,.6,1.2],[4.5,1,1.1],[3.9,2.1,.8],[-3.3,2.7,.7]])pine(s,x,-2.9,z,q);
 const chal=(x,y,z,q,c,roof,p=s)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(q);p.add(g);box(g,c,0,.4,0,1,.8,.8,.04);const r=mesh(new T.ExtrudeGeometry(new T.Shape([[-.68,0],[.68,0],[0,.62]].map(a=>new T.Vector2(...a))),{depth:.95,bevelSize:.04,bevelThickness:.04,bevelSegments:2}),roof,0,.8,-.47,g);mesh(new T.BoxGeometry(.22,.4,.05),'#5a2f1d',0,.2,.42,g);for(const k of[-1,1])mesh(new T.BoxGeometry(.18,.18,.05),mat('#ffe9a0',{emissive:'#ffd76a',emissiveIntensity:.5}),k*.3,.5,.42,g);return g};
 // le village englouti, sur des terrasses
 const ter=(x,y,w)=>{const o=box(s,'#a5735a',x,y-.13,-.72,w,.26,1.1,.08)};
 ter(-1.35,-.75,1.3);chal(-1.4,-.75,-.75,.75,'#f4dcc0','#3a7bd5');ter(1.4,-1.35,1.3);chal(1.4,-1.35,-.75,.8,'#ffd9d0','#2f9e6e');
 box(s,'#fff4e2',.1,-1.35,-1,.62,1.9,.6,.04);mesh(new T.ConeGeometry(.52,1.3,4),'#d1473f',.1,.2,-1,s).rotation.y=PI/4;ball(s,'#ffd23f',.1,.92,-1,.09);mesh(new T.CircleGeometry(.17,24),'#22162b',.1,-.75,-.69,s);
 S.br=new T.Group();S.br.position.set(-.2,y0+.42,-.55);s.add(S.br);box(S.br,'#e9b566',0,0,0,1.5,.8,.8,.12);box(S.br,'#fff0cd',0,0,.06,1.3,.62,.75,.1);
 S.cow=new T.Group();s.add(S.cow);ball(S.cow,'#fff',0,.1,0,.5,.32,.32);ball(S.cow,'#2b2028',.2,.22,.12,.2,.17,.2);ball(S.cow,'#fff',-.5,.38,.08,.24,.24,.22);ball(S.cow,'#ffb3b8',-.62,.3,.2,.17,.13,.13);eyes(S.cow,-.55,.46,.27,.035,.09);
 for(const k of[-1,1])ball(S.cow,'#2b2028',-.5+k*.25,.5,.02,.1,.06,.05);cap(S.cow,'#ff5fa2',V(-.28,.3,.2),V(-.24,.95,.15),.045);const tb=mesh(new T.TorusGeometry(.52,.13,12,32),'#4dc4ff',0,.02,0,S.cow);tb.rotation.x=PI/2;
 S.guy=guy(s,-2.35,2.48,-.35,.62,'#2f7de1',{hat:'#fff'});S.guy.position.x=2.3;S.guy.rotation.y=-.4;S.fk=new T.Group();s.add(S.fk);cap(S.fk,'#cfd6de',V(0,.3,0),V(-.3,2.6,.1),.045);cap(S.fk,'#d1473f',V(-.3,2.6,.1),V(-.38,3.2,.13),.1);box(S.fk,'#e9b566',0,.15,0,.5,.4,.4,.1);
 const cm=mat('#ffc02e',{roughness:.25,envMapIntensity:.7,side:2}),cf=mat('#ffd65c',{roughness:.35,side:2});let ch,cq,last=-1;
 const lev=S.level=l=>{if(Math.abs(l-last)<.004)return;last=l;const y=y0+.02+(top-.35-y0)*l,P=[[0,y]];for(let i=0;i<=14;i++){const q=y-(y-y0)*i/14;P.push([inn(q)-.01,q])}
  if(ch){s.remove(ch);ch.geometry.dispose();cq.forEach(o=>{s.remove(o);o.geometry.dispose()})}
  ch=mesh(new T.LatheGeometry(P.map(a=>new T.Vector2(...a)),40,PI/2,PI),cm,0,0,0,s);cq=cut([...P,[0,y0]],cf,.03);S.y=y;ch.visible=l>.005;cq.forEach(o=>o.visible=l>.005)};
 S.ho=[[-1.3,1.2,.2],[-.3,.6,.3],[1.1,1,.24],[.5,-.3,.17],[-1.2,-.4,.32],[1.5,-.5,.2],[-.2,-1.2,.24],[1,-1.5,.3],[-1.1,-1.6,.18],[.5,1.45,.12],[-.8,.15,.1]].map(([x,y,q])=>{const o=mesh(new T.CircleGeometry(q,28),'#f0a51e',x,y,.04,s);o.castShadow=false;const i=mesh(new T.CircleGeometry(q*.86,28),'#ffb92e',.02,-.03,.005,o);i.castShadow=false;return o});
 S.bb=[...Array(16)].map((_,i)=>{const o=ball(s,cm,0,0,0,.1);const a=R(PI),r=R(.3,1.6);o.userData=[Math.cos(a)*r,-Math.sin(a)*r*.95-.05,R(6),R(.1,.24)];return o});
  // coulures sur le bord
 for(const[a,h]of[[.35,1.5],[.8,.8],[2.2,1.1],[2.75,1.8]]){const x=Math.cos(a)*2.25,z=-Math.sin(a)*2.25;ball(s,cm,x,2.5,z,.42,.22,.42)}
 for(const[x,h,r]of[[2.45,1.5,.2],[2.12,.6,.16],[-2.75,1.1,.17]]){const k=Math.sign(x);cap(s,cm,V(k*2.02,2.6,-.15),V(k*(2.1+h*.42),2.6-h,.02),r)}
 const L=[...Array(520)].map(()=>({p:V(0,0,0),hid:1,s:V(1,1,1).multiplyScalar(R(.1,.24)),c:pick(['#ffc02e','#ffd65c','#ffab1a'])}));
 stock(S,new T.SphereGeometry(1,12,10),new T.MeshStandardMaterial({roughness:.25,envMapIntensity:.7}),L);
 let l=1,dip=9;S.onDig=pt=>{dip=0;S.fk.position.x=T.MathUtils.clamp(pt.x,-1.5,1.6)};S.fk.position.set(.9,0,-.4);
 S.surf=()=>V(R(-1.2,1.2),S.y,-.4);
 S.tick=(t,p,dt)=>{l+=((1-p)-l)*.1;lev(p>=1&&l<.01?0:l);const w=Math.sin(t*1.4)*.05;dip+=dt*3;S.ho.forEach(o=>o.visible=l>.01&&o.position.y+o.geometry.parameters.radius<S.y-.08);S.fk.position.y=S.y+(dip<1?-.35+dip*1.1:.75+w);
  S.cow.position.set(-.55+Math.sin(t*.3)*.25,Math.max(S.y+.05+w,y0+.75),-.25);S.cow.rotation.z=w*1.5;
  S.bb.forEach(o=>{const[x,z,f,r]=o.userData,u=(t*.5+f)%1,m=Math.min(1,(inn(S.y)-.2)/1.95);o.visible=l>.03;o.position.set(x*m,S.y-.05,z*m);o.scale.set(r,r*Math.sin(u*PI)*.9+.001,r)})}},

balles(S){const s=S.sc;S.cam=[-1.5,6.4,14.4];S.look=[0,.1,0];const P=['#ff4d6d','#ffd23f','#3f8cff','#ff8f2e','#a463f2','#ffffff'];
 box(s,'#0f8d86',0,-1.75,0,9.6,.5,7,.2);box(s,'#f7f0ff',0,-1.45,0,6.4,.2,4.4,.05);
 const wl=(x,z,w,d,c)=>box(s,c,x,-.55,z,w,1.9,d,.2);wl(0,-2.4,6.9,.5,'#ff4d6d');wl(-3.4,0,.5,4.4,'#ffd23f');wl(3.4,0,.5,4.4,'#3f8cff');
 const gls=mesh(rbox(6.9,1.45,.12,.05),new T.MeshStandardMaterial({color:'#dffcff',transparent:true,opacity:.16,roughness:.1}),0,-.75,2.35,s);gls.castShadow=false;box(s,'#a463f2',0,-1.4,2.4,7.1,.5,.45,.15);
 for(const[x,z]of[[-3.4,-2.4],[3.4,-2.4]]){cyl(s,'#ff8f2e',x,.7,z,.2,.2,4.4);ball(s,'#ffd23f',x,3,z,.32)}
 [...Array(9)].forEach((_,i)=>{const u=(i+.5)/9,f=mesh(new T.ConeGeometry(.3,.55,3),P[i%5],-3.2+u*6.4,2.45-Math.sin(u*PI)*.6,-2.4,s);f.rotation.set(PI,0,0);f.scale.z=.15});
 // toboggan
 const cv=new T.CatmullRomCurve3([V(4.6,2.1,-1.6),V(4.1,2,-1.2),V(3.4,1.2,-.6),V(2.9,.85,-.3),V(2.4,.75,-.1)]);
 for(const[r,c,o]of[[.55,'#ffd23f',0]]){const n=24,g=new T.BufferGeometry(),A=[],I=[];for(let i=0;i<=n;i++){const q=cv.getPoint(i/n),t=cv.getTangent(i/n),sd=V(0,1,0).cross(t).normalize(),u=t.clone().cross(sd);for(let j=0;j<=12;j++){const a=PI+j/12*PI;const w=q.clone().addScaledVector(sd,Math.cos(a)*r).addScaledVector(u,Math.sin(a)*r+.3);A.push(w.x,w.y,w.z);if(i<n&&j<12){const k=i*13+j;I.push(k,k+1,k+13,k+1,k+14,k+13)}}}g.setAttribute('position',new T.Float32BufferAttribute(A,3));g.setIndex(I);g.computeVertexNormals();mesh(g,mat(c,{side:2,roughness:.3}),0,0,0,s)}
 for(const z of[-2.2,-1.1])cyl(s,'#ff4d6d',4.6,.25,z,.1,.1,3.7);for(let i=0;i<5;i++)cap(s,'#fff',V(4.7,-1.2+i*.6,-2.2),V(4.7,-1.2+i*.6,-1.1),.06);
 const G=S.G=guy(s,-.6,-1.35,.2,1,'#2456c7',{leg:'#d9c39a',hair:'#8d8d95'});box(G,'#fff',0,.85,.33,.34,.36,.06,.03);box(G,'#333',.62,.75,.3,.14,.32,.1,.03);ball(G,'#8d8d95',0,1.33,.42,.17,.06,.06);
 cyl(s,'#8b97a8',1.7,-1.33,.6,.5,.5,.06);const rg=mesh(new T.TorusGeometry(.18,.05,8,20),'#5b6675',1.7,-1.22,.6,s);
 for(const[x,z,c]of[[-2.2,1.2,'#ff8f2e'],[2.4,-1,'#a463f2'],[.7,1.6,'#19b3a6'],[-2,-1.2,'#ff4d6d']]){const a=cap(s,c,V(x,-1.25,z),V(x+.35,-1.25,z+.1),.1);cap(s,c,V(x+.35,-1.25,z+.1),V(x+.45,-1.25,z+.35),.1)}
 S.guy=guy(s,-4.25,-1.5,2.2,.95,'#ffd23f',{hair:'#7b2d26'});S.guy.rotation.y=.8;
 const C=[];for(let i=0;i<15;i++)for(let j=0;j<10;j++)C.push({x:-2.94+i*.42,z:-1.95+j*.43,n:5+Math.round(R(-.2,1.1)+Math.sin(i*.6)*.5+(j<4?.6:0))});
 const L=cols(C,.345,-1.14,(c,j)=>({p:V(T.MathUtils.clamp(c.x+(j%2?.1:-.1)+R(-.05,.05),-2.94,2.94),0,T.MathUtils.clamp(c.z+(j%2?.1:-.1)+R(-.05,.05),-1.95,2.05)),s:V(1,1,1).multiplyScalar(.215),c:pick(P)}));
 stock(S,new T.SphereGeometry(1,16,12),new T.MeshStandardMaterial({roughness:.22,envMapIntensity:.75}),L);
 S.tick=(t,p)=>{G.rotation.z=Math.sin(t*3)*.05*(p>.3);G.position.y=-1.35+(p>=1?Math.abs(Math.sin(t*5))*.25:0);S.guy.rotation.z=Math.sin(t*2)*.03}},

grenier(S){const s=S.sc;S.cam=[-4.5,4.4,15.6];S.look=[0,.55,0];
 const pl=(a,b,n)=>tex(256,256,c=>{c.fillStyle=a;c.fillRect(0,0,256,256);c.fillStyle=b;for(let i=0;i<n;i++){c.fillRect(0,i*256/n,256,3);c.fillRect((i*97)%256,i*256/n,3,256/n)}});
 const F=new T.MeshStandardMaterial({map:pl('#c98552','#9c5f36',6),roughness:.8}),Wd=new T.MeshStandardMaterial({map:pl('#e7a877','#c07f51',8),roughness:.9,side:2});
 box(s,'#8c5230',0,-2.15,0,8.8,.5,5.8,.08);const fl=mesh(new T.PlaneGeometry(8.6,5.6),F,0,-1.89,0,s);fl.rotation.x=-PI/2;fl.castShadow=false;
 const bk=new T.Shape([[-4.3,-1.9],[4.3,-1.9],[4.3,-.4],[0,4.1],[-4.3,-.4]].map(a=>new T.Vector2(...a)));const hol=new T.Path();hol.absarc(0,2.1,.6,0,PI*2);bk.holes.push(hol);
 const bg=new T.ShapeGeometry(bk,24),uv=bg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/4,uv.getY(i)/4);mesh(bg,Wd,0,0,-2.8,s);
 mesh(new T.CircleGeometry(.62,32),mat('#bdeaff',{emissive:'#9fe0ff',emissiveIntensity:.45}),0,2.1,-2.88,s);mesh(new T.TorusGeometry(.62,.09,10,32),'#fff4e2',0,2.1,-2.78,s);box(s,'#fff4e2',0,2.1,-2.78,.07,1.2,.07,.02);box(s,'#fff4e2',0,2.1,-2.78,1.2,.07,.07,.02);
 // toit : pan droit complet, pan gauche en poutres
 const len=Math.hypot(4.3,4.5),an=Math.atan2(4.5,4.3);const rf=box(s,'#b5423c',2.25,1.98,-1.6,len+.4,.2,2.5,.05);rf.rotation.z=-an;
 for(const k of[-1,1])for(const z of[-2.55,2.6]){const b=box(s,'#7a4527',k*2.12,1.82,z,len+.2,.24,.24,.04);b.rotation.z=-k*an}
 const rg=box(s,'#7a4527',0,4.05,0,.28,.28,5.6,.04);for(const k of[-1,1])box(s,'#7a4527',k*4.15,-1.1,2.6,.26,1.6,.26,.04);
 cap(s,'#333',V(-1.2,2.8,1.2),V(-1.2,3.9,1.2),.02);ball(s,mat('#fff3b8',{emissive:'#ffdf6b',emissiveIntensity:.9}),-1.2,2.62,1.2,.2);
 // trappe
 box(s,'#4e2a17',.6,-1.87,.1,1.5,.08,1.3,.03);box(s,'#a5653a',.6,-1.82,.1,1.28,.08,1.1,.03);const an2=mesh(new T.TorusGeometry(.13,.035,8,18),'#ffc21a',.95,-1.76,.1,s);an2.rotation.x=PI/2;
 // mamie
 const M=S.M=new T.Group();M.position.set(-3.1,-1.9,1.75);M.rotation.y=.5;s.add(M);box(M,'#4b8f8c',0,.4,-.05,1.35,.6,1.1,.15);box(M,'#4b8f8c',0,1.05,-.5,1.35,1.5,.35,.17);for(const k of[-1,1])box(M,'#3b7673',k*.64,.62,0,.28,.8,1.1,.13);
 const m=S.gm=new T.Group();m.position.y=.55;M.add(m);ball(m,'#c65b9b',0,.45,0,.44,.55,.4);ball(m,'#f9cba8',0,1.18,.06,.38);ball(m,'#eceaf2',0,1.36,-.08,.43,.34,.4);ball(m,'#eceaf2',0,1.76,-.1,.2);eyes(m,0,1.2,.42,.045,.15);
 for(const k of[-1,1]){mesh(new T.TorusGeometry(.12,.022,8,20),'#ffc21a',k*.15,1.2,.44,m);cap(m,'#c65b9b',V(k*.4,.6,.05),V(k*.2,.42,.5),.12);cap(m,'#c65b9b',V(k*.2,.05,.2),V(k*.2,-.05,.65),.17);cap(m,'#ddd',V(k*.05,.5,.55),V(-k*.3,.85,.6),.02)}ball(m,'#f5b48e',0,1.1,.44,.06);ball(m,'#ff5f6d',0,.36,.62,.2,.14,.14);
 ball(s,'#ff5f6d',-2.2,-1.68,2.5,.22);const cat=S.cat=new T.Group();cat.position.set(3.3,-1.9,2.1);s.add(cat);ball(cat,'#ff9a3c',0,.3,0,.3,.34,.4);ball(cat,'#ff9a3c',0,.72,.2,.26);eyes(cat,0,.76,.43,.04,.1);for(const k of[-1,1])mesh(new T.ConeGeometry(.09,.2,4),'#ff9a3c',k*.15,.97,.18,cat);S.tl=cap(cat,'#ff9a3c',V(.1,.2,-.35),V(.4,.7,-.5),.07);
 const C=[];for(let i=0;i<9;i++)for(let j=0;j<6;j++){const x=-3.15+i*.8,z=-2.25+j*.72;if(j>3&&i<3||j>4&&i>6)continue;const mx=Math.min(6,(4.1-Math.abs(x)*1.05+1.5)/.58);C.push({x,z,n:Math.max(1,Math.round(mx-(j>2?(j-2)*1.25:0)+R(-.7,.3)))})}
 const L=cols(C,.56,-1.6,(c,j)=>({p:V(c.x+R(-.04,.04),0,c.z+R(-.04,.04)),s:V(R(.85,1.02),1,R(.85,1.02)),q:new T.Quaternion().setFromEuler(new T.Euler(0,R(-.13,.13)+(R()<.5?0:PI/2),0)),c:pick(['#ffffff','#ffffff','#f3d3b0','#ffffff','#ffb3a8','#a9dbe8','#c8e6a0'])}));
 const lab=['PULLS','CARTONS','FICELLES','NOËL 87','VASES'],ct=k=>tex(128,128,c=>{c.fillStyle='#d9a266';c.fillRect(0,0,128,128);c.fillStyle='#f3dcae';if(k)c.fillRect(0,54,128,20);else{c.fillRect(52,0,24,46);c.fillStyle='#fff8e8';c.fillRect(18,58,92,40);c.fillStyle='#5a2f1d';c.font='900 21px Nunito,sans-serif';c.textAlign='center';c.fillText('À GARDER',64,85,84)}});
 const a=new T.MeshStandardMaterial({map:ct(0),roughness:.85}),b=new T.MeshStandardMaterial({map:ct(1),roughness:.85});
 stock(S,new T.BoxGeometry(.7,.55,.64),[a,a,b,b,a,a],L);
 S.tick=(t,p)=>{S.gm.rotation.z=Math.sin(t*2)*.03;S.gm.position.y=.55+(S.shake>0?Math.abs(Math.sin(t*14))*.18:0);cat.rotation.y=-.5+Math.sin(t*.7)*.2;S.cat.scale.y=1+Math.sin(t*2)*.02}}
};

// ---- jeu
const PR=[[45,220,800],[35,160,600],[60,280,900]],ray=new T.Raycaster(),W=[];
const fmt=n=>Math.floor(n).toLocaleString('fr-FR');
function start(g){const el=document.getElementById(g.id),S={g,el,sc:new T.Scene(),act:new Set,cv:$('canvas',el),shake:0,vis:true,big:.45};seed=11+g.id.length*31;
 S.cx=S.cv.getContext('2d');S.sc.environment=env;
 const dark=g.id==='dragon';S.sc.add(new T.HemisphereLight('#ffffff',dark?'#7a4a9a':'#ffd9c0',dark?1.05:1.25));
 const l=new T.DirectionalLight('#fff3e0',2.1);l.position.set(-5,9,8);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-7,right:7,top:7,bottom:-7,far:30});l.shadow.radius=4;l.shadow.normalBias=.03;S.sc.add(l);
 S.camr=new T.PerspectiveCamera(30,1,1,60);B[g.id](S);
 const cf=S.cf=new T.InstancedMesh(new T.PlaneGeometry(.16,.24),new T.MeshBasicMaterial({side:2}),110);cf.visible=false;cf.frustumCulled=false;S.cd=[...Array(110)].map((_,i)=>{cf.setColorAt(i,new T.Color(pick(['#ff4d6d','#ffd23f','#3f8cff','#7ddc5a','#fff'])));return[R(-5,5),R(4,11),R(-1,4),R(6),R(1.5,3)]});S.sc.add(cf);
 reset(S);
 const hit=e=>{const r=S.cv.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},S.camr);dig(S,ray.ray)};
 let last=0;S.cv.onpointerdown=e=>{hit(e);last=e.timeStamp};S.cv.onpointermove=e=>{if(e.buttons&&e.timeStamp-last>110){last=e.timeStamp;hit(e)}};
 S.cv.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();const o=near(S);if(o)gain(S,o,true)}};
 el.querySelectorAll('.shop button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,c=PR[i][S.lv[i]];if(c&&S.money>=c){S.money-=c;S.lv[i]++;hud(S)}});
 $('.again',el).onclick=()=>reset(S);W.push(S);return S}
function near(S){if(S.liquid)return S.surf();let b=null,m=-1e9;for(const o of S.items)if(o.on){const v=o.p.z+o.p.y*1.2;if(v>m){m=v;b=o}}return b&&b.p.clone()}
function dig(S,r){if(S.left<=0)return;
 if(S.liquid){const t=(-.1-r.origin.z)/r.direction.z,p=r.at(t,V());if(Math.abs(p.x)<2.7&&p.y<4&&p.y>-2.6){p.y=S.y+.1;p.z=-.2;gain(S,p,true)}return}
 let b=null,m=1e9;for(const o of S.items)if(o.on){const t=v0.copy(o.p).sub(r.origin).dot(r.direction);if(r.distanceSqToPoint(o.p)<S.big**2&&t<m){m=t;b=o}}
 if(b)gain(S,b.p.clone(),true)}
function gain(S,p,me){const N=S.items.length,k=me?Math.max(2,Math.round([.011,.024,.05,.1][S.lv[0]]*N)):Math.max(1,Math.round(N*.006));
 const n=take(S,p,k);if(me)S.onDig?.(p);S.money+=n*600/N*[1,2,4,8][S.lv[1]];after(S)}
function after(S){const p=1-S.left/S.items.length,q=S.g.say;while(S.said<q.length&&p>=q[S.said][0]){talk(S,q[S.said]);const i=S.said++;
  if(i===2){S.shake=.9;if(S.g.id==='nez'){const o=near(S);if(o)take(S,o,Math.round(S.items.length*.12))}}
  if(S.g.id==='grenier'&&(i===1||i===2)){S.shake=.9;give(S,12)}}
 hud(S);if(S.left<=0&&!S.end){S.end=true;S.ct=0;S.cf.visible=!calm;$('.shop',S.el).hidden=true;$('.shop',S.el).style.display='none';setTimeout(()=>{if(S.end)$('.again',S.el).hidden=false},2600)}}
function talk(S,[,w,t]){$('.say',S.el).innerHTML=`<b>${w}</b>${nb(t)}`}
function hud(S){const p=1-S.left/S.items.length,e=S.el;$('.n',e).textContent=fmt(S.money);$('.bar i',e).style.width=p*100+'%';$('.pc',e).textContent=`Vidé à ${p>=1?100:Math.min(99,Math.floor(p*100))} %`;
 e.querySelectorAll('.shop button').forEach((b,i)=>{const n=S.lv[i],c=PR[i][n],s=S.g.shop[i],h=c?`${s[n+1]}<small>${s[0]} · ${c} pièces</small>`:`${s[3]}<small>Au maximum</small>`;if(b._h!==h)b.innerHTML=b._h=h;b.disabled=!c;b.classList.toggle('ok',!!c&&S.money>=c)})}
function reset(S){S.act.clear();for(const o of S.items){if(o.col)o.col.st=[]}for(const o of S.items){o.on=true;o.vy=0;o.p.copy(o.home);o.ty=o.p.y;o.col?.st.push(o);put(S,o)}
 S.left=S.items.length;S.money=60;S.lv=[0,0,0];S.said=0;S.end=false;S.shake=0;S.acc=0;S.cf.visible=false;$('.again',S.el).hidden=true;$('.shop',S.el).style.display='';
 const o=near(S);take(S,o,Math.round(S.items.length*.06),true);after(S)}
const need=[0,.035,.09,.2];
function frame(S,t,dt){const r=S.cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),w=Math.round(r.width*d),h=Math.round(r.height*d);if(!w)return;
 if(S.cv.width!==w||S.cv.height!==h){S.cv.width=w;S.cv.height=h}
 const z=gl.getSize(new T.Vector2);if(z.x<w||z.y<h)gl.setSize(Math.max(z.x,w),Math.max(z.y,h),false);
 const p=1-S.left/S.items.length,H=gl.getSize(new T.Vector2).y;
 if(S.lv[2]&&S.left>0){S.acc+=dt*need[S.lv[2]]*S.items.length*.35;const u=Math.max(1,Math.round(S.items.length*.006));while(S.acc>u&&S.left>0){S.acc-=u;const L=S.items.filter(o=>o.on);gain(S,S.liquid?S.surf():pick(L).p.clone(),false)}}
 step(S,dt);const c=S.camr,a=w/h,k=Math.max(1,1.32/a)*(a<1?.93:1),tt=calm?1:t;S.tick(tt,p,dt);S.shake=Math.max(0,S.shake-dt);
 const q=calm?0:Math.sin(t*.35)*.12,L=V(...S.look),o=V(...S.cam).sub(L).multiplyScalar(k*1.1).applyAxisAngle(V(0,1,0),q);
 c.aspect=a;c.position.copy(L).add(o);if(S.shake>0&&!calm)c.position.add(V(R(-.12,.12),R(-.12,.12),0));c.lookAt(L);c.updateProjectionMatrix();c.updateMatrixWorld();
 if(S.cf.visible){S.ct+=dt;S.cd.forEach(([x,y,z,f,v],i)=>{M4.makeRotationFromEuler(new T.Euler(S.ct*3+f,f,S.ct*2)).setPosition(x+Math.sin(S.ct*2+f)*.3,y-S.ct*v,z);S.cf.setMatrixAt(i,M4)});S.cf.instanceMatrix.needsUpdate=true;if(S.ct>8)S.cf.visible=false}
 gl.setViewport(0,0,w,h);gl.setScissor(0,0,w,h);gl.setScissorTest(true);gl.render(S.sc,c);
 S.cx.clearRect(0,0,w,h);S.cx.drawImage(gl.domElement,0,H-h,w,h,0,0,w,h)}
const io=new IntersectionObserver(E=>E.forEach(e=>{const S=W.find(s=>s.cv===e.target);if(S)S.vis=e.isIntersecting}),{rootMargin:'80px'});
let i=0;const next=()=>{if(i>=GAMES.length)return;const S=start(GAMES[i++]);frame(S,1,.016);io.observe(S.cv);setTimeout(next,30)};next();
let was=0;const loop=n=>{const dt=Math.min(.05,(n-was)/1000);was=n;for(const S of W)if(S.vis)frame(S,n/1000,dt);requestAnimationFrame(loop)};requestAnimationFrame(loop);
window.W=W;window.GAME={gain,near,frame};
}
