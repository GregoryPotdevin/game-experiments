// Règles, sans affichage. Huit zones : chacune est une grille d'épaisseur de déchets que le faisceau creuse.
const TOTAL=8e9,N=140,S=6,NZ=8;
const RAD=[125,200,260,300,335,365,390,410],SHARE=9.1;
const ISL=[2,3,4,3,3,3,4,3],HULK=[2.6,3.6,5,6,7,8,9,10];
const BOATR=[1.4,2.4,4,6.5,9,13,17,22];
const SK={
 power:{b:1,k:1.27,c:8,g:1.6,max:60},bag:{b:14,k:1.31,c:10,g:1.6,max:60},range:{b:9,k:1.04,c:25,g:2,max:30},wide:{b:.32,k:1.035,c:40,g:2.1,max:28},
 speed:{b:9,k:1.045,c:20,g:1.95,max:32},price:{b:1,k:1.18,c:60,g:1.95,max:40},help:{b:.12,k:1.4,c:120,g:1.75,max:50},radar:{b:50,k:1.3,c:90,g:4,max:12}};
const SOFT={range:1,speed:1,wide:1};
const BOAT=[40,1500,3.6e4,9e5,2.2e7,5.5e8,1.4e10],TOOL=[60,1900,4.5e4,1.1e6,2.7e7,6.6e8,1.7e10,1.2e11];
const PERK=[[8,14],[20,14]];
let HARD=1.45;
class Core{
 constructor(o={}){this.hard=o.hard||HARD;this.x=0;this.z=16;this.vx=this.vz=0;this.head=0;this.aim=PI2/2;this.bag=0;this.money=0;this.sold=0;this.done=0;this.time=0;this.boat=0;this.tool=0;this.zone=0;this.fin=false;this.lv={};this.pk={};for(const k in SK){this.lv[k]=0;this.pk[k]=0}this.ev=[];this.dirty=new Set;this.acc=0;this.dug=[];
  const w=[];for(let i=0;i<NZ;i++)w.push(SHARE**i);const s=w.reduce((a,b)=>a+b);this.Z=w.map((v,i)=>this.make(i,TOTAL*v/s));this.tr=[];this.Z.forEach((z,i)=>{for(let k=0;k<3;k++)this.tr.push(this.hide(z,i,k))});this.calc()}
 make(i,tot){let sd=i*977+31;const r=()=>(sd=(sd*16807)%2147483647)/2147483647,P=[...Array(9)].map(()=>[r()*6.28,r()*6.28,.012+r()*.04]),R=RAD[i],D=new Float32Array(N*N),H=new Uint8Array(N*N),T=[],obs=[];let sum=0;
  // îlots : espacés d'au moins un gros bateau, jamais devant le phare
  const GAP=36,ok=(x,z,q)=>Math.hypot(x,z)>q+58&&obs.every(o=>Math.hypot(o.x-x,o.z-z)>o.r+q+GAP);for(let k=0,t=0;k<ISL[i]&&t<400;t++){const a=r()*6.283,q=(9+r()*9)*(i?1:.7),d=Math.min(R*(.5+r()*.42),R-2-q*1.25);const x=Math.cos(a)*d,z=Math.sin(a)*d;if(!ok(x,z,q)||(Math.abs(x)<q+26&&z>0))continue;obs.push({k:'isl',x,z,r:q,s:Math.floor(r()*1e6)});k++}
  for(let c=0;c<N*N;c++){const[x,z]=this.pos(c),d=Math.hypot(x,z);if(d>R||d<30||obs.some(o=>Math.hypot(o.x-x,o.z-z)<o.r+4))continue;let n=0;for(const[a,b,f]of P)n+=Math.sin(Math.cos(a)*x*f+Math.sin(a)*z*f+b);n/=3;
   const an=Math.atan2(z,x),arm=i>2?Math.sin(an*2+Math.log(d)*3.4+i)*.75:Math.sin(d*.05+an*3)*.3,e=.75+n*.5+arm-(d>R*.86?(d/R-.86)*9:0)+(d-30)/R*.35;if(e<.12)continue;const w=Math.min(3,.2+e*1.05+r()*.35);D[c]=w;sum+=w;T.push([w-(d<60?9:0),c])}
  T.sort((a,b)=>b[0]-a[0]);let q=0;for(const[,c]of T){if(q>sum*.3)break;H[c]=1;q+=D[c]}
  // épaves et amas géants : posés sur la croûte la plus épaisse, ils disparaissent quand on a mangé la croûte dessous
  const gr=HULK[i];let n=0;for(const[w,c]of T){if(n>=5+i)break;const[x,z]=this.pos(c);if(D[c]<.9||!ok(x,z,gr)||(Math.abs(x)<gr+20&&z>0))continue;obs.push({k:'gros',x,z,r:gr,c,s:n});n++}
  const ships=[...Array(i?3:2)].map((_,k)=>({a:k*2.2+i,rad:R+12,w:(k%2?1:1)*(3.2+k*.8)/(R+12),t:(k+i)%3,l:i?[24,30,36][(k+i)%3]:11,go:1}));
  return{obs,ships,D,H,W:D.slice(),m:tot/sum,tot,left:tot,R,clean:false}}
 hide(z,i,k){let b=null,m=-1;for(let t=0;t<400;t++){const c=(t*7919+i*331+k*4057)%(N*N);if(z.W[c]<=0)continue;const[x,y]=this.pos(c),d=Math.hypot(x,y)/z.R,v=-Math.abs(d-(.35+k*.27))+(z.H[c]?-.3:0);if(b===null||v>m){m=v;b=c}}const[x,y]=this.pos(b);return{id:i*3+k,zone:i,c:b,x,z:y,on:1}}
 pos(c){return[((c%N)-N/2+.5)*S,(Math.floor(c/N)-N/2+.5)*S]}
 cell(x,z){const a=Math.floor(x/S+N/2),b=Math.floor(z/S+N/2);return a<0||b<0||a>=N||b>=N?-1:b*N+a}
 get cur(){return this.Z[this.zone]}
 at(x,z){const c=this.cell(x,z);return c<0?0:this.cur.D[c]}
 val(k,l=this.lv[k],p=this.pk[k]){const s=SK[k];if(k==='help'&&!l)return 0;let v=s.b*s.k**l*(SOFT[k]?1.2:2)**p;if(k==='power')v*=1.5**this.tool;if(k==='bag')v*=1.5**this.boat;if(k==='range')v+=BOATR[this.boat]*1.3;if(k==='price')v*=1+.08*this.found()+.15*this.cleaned();if(k==='help')v*=1+.25*this.cleaned();if(k==='wide')v=Math.min(1.5,v);return v}
 calc(){for(const k in SK)if(k!=='bag')this[k]=this.val(k);this.cap=this.val('bag')}
 found(){return this.tr?this.tr.filter(o=>!o.on).length:0}
 cleaned(){return this.Z.filter(z=>z.clean).length}
 r(){return BOATR[this.boat]}
 why(i){const w=[];if(this.boat<i)w.push(['boat',i]);if(this.tool<i)w.push(['tool',i]);return w}
 open(i){return!this.why(i).length}
 grow(k){return 1+(SK[k].g-1)*this.hard}
 // anti-blocage : quand il ne reste presque plus rien à ramasser, bateau et outil sont soldés puis offerts
 reach(){const K=this.boat*10+this.tool;if(this.rt!==undefined&&this.time-this.rt<2&&this.rk===K)return this.rv;let a=0,b=0;this.Z.forEach((z,i)=>{if(!this.open(i))return;const h=this.tool>i;for(let c=0;c<N*N;c++)if(z.W[c]&&(h||!z.H[c])){a+=z.W[c]*z.m;b+=z.D[c]*z.m}});this.rt=this.time;this.rk=K;return this.rv=b/a<.004?0:b/a}
 cost(k){if(k==='boat')return this.boat>6?0:BOAT[this.boat]*this.hs**this.boat*Math.min(1,this.reach()/.3);if(k==='tool')return this.tool>7?0:TOOL[this.tool]*this.hs**this.tool*Math.min(1,this.reach()/.3);return SK[k].c*this.grow(k)**this.lv[k]}
 get hs(){return 1.3}
 max(k){return k==='boat'?7:k==='tool'?8:SK[k].max}
 lvl(k){return k==='boat'?this.boat:k==='tool'?this.tool:this.lv[k]}
 can(k){return this.lvl(k)<this.max(k)&&this.money>=this.cost(k)}
 pcost(k,i){return SK[k].c*this.grow(k)**PERK[i][0]*PERK[i][1]/4}
 canP(k,i){return this.pk[k]===i&&this.lv[k]>=PERK[i][0]&&this.money>=this.pcost(k,i)}
 buy(k){if(!this.can(k))return false;this.money-=this.cost(k);if(k==='boat')this.boat++;else if(k==='tool')this.tool++;else this.lv[k]++;this.calc();return true}
 buyP(k,i){if(!this.canP(k,i))return false;this.money-=this.pcost(k,i);this.pk[k]++;this.calc();return true}
 port(){return 20+this.r()*1.2}
 docked(){return Math.hypot(this.x,this.z)<this.port()}
 go(i){if(!this.open(i)||!this.docked())return false;this.zone=i;this.x=0;this.z=14+this.r();this.vx=this.vz=0;this.ev.push({k:'zone',i});return true}
 step(dt,mx,mz,aim=null,boost=0){this.time+=dt;const l=Math.hypot(mx,mz),Z=this.cur;
  // la croûte épaisse englue le bateau : il faut se tailler un chenal
  let th=0;const r=this.r()*.8;for(const[a,b]of[[0,0],[r,0],[-r,0],[0,r],[0,-r]])th=Math.max(th,this.at(this.x+a,this.z+b));this.stuck=th>.5;const f=th>.5?.13:th>.15?.6:1,V=this.speed*f,e=1-Math.exp(-dt*(3.2-this.boat*.2));const m=l>1?1/l:1;this.vx+=(mx*m*V-this.vx)*e;this.vz+=(mz*m*V-this.vz)*e;
  this.x+=this.vx*dt;this.z+=this.vz*dt;const d=Math.hypot(this.x,this.z),M=Z.R+34;const lo=8+this.r()*.4;if(d<lo&&!(this.ghost>0)){const q=lo/(d||1);this.x=d?this.x*q:0;this.z=d?this.z*q:lo}if(d>M){this.x*=M/d;this.z*=M/d}
  this.bang=Math.max(0,(this.bang||0)-dt);this.collide(mx,mz,l,dt);
  if(l>.1){const h=Math.atan2(mx,mz);this.head+=Math.atan2(Math.sin(h-this.head),Math.cos(h-this.head))*Math.min(1,dt*(5-this.boat*.4))}
  if(this.bag>0&&this.docked()){const g=this.bag*this.price;this.money+=g;this.sold+=g;this.bag=0;this.ev.push({k:'sell',g})}
  this.dug.length=0;this.lock=false;this.take=0;if(aim===null)aim=this.auto();if(aim!==null)this.aim+=Math.atan2(Math.sin(aim-this.aim),Math.cos(aim-this.aim))*Math.min(1,dt*9);
  if(this.bag<this.cap)this.beam(this.power*(dt+boost));
  if(this.bag>=this.cap){if(!this.full){this.full=1;this.ev.push({k:'full'})}}else this.full=0;
  if(this.help)this.team(dt);
  for(const o of this.tr)if(o.on&&o.zone===this.zone&&Z.D[o.c]<.05&&Math.hypot(o.x-this.x,o.z-this.z)<this.r()+9){o.on=0;const g=Math.max(40,this.sold*.04);this.money+=g;this.calc();this.ev.push({k:'loot',o,g})}
  Z.t=(Z.t||0)+dt;if(Z.t>1){Z.t=0;this.check()}}
 alive(o){return o.k!=='gros'||this.cur.D[o.c]>.05}
 hit(x,z,m,mx,mz,l,dt){let dx=this.x-x,dz=this.z-z,d=Math.hypot(dx,dz);if(d>=m)return false;if(d<.01){dx=0;dz=1;d=1}dx/=d;dz/=d;const inn=-(this.vx*dx+this.vz*dz);this.x+=dx*Math.min(m-d,30*dt+.05+Math.max(0,inn)*dt);this.z+=dz*Math.min(m-d,30*dt+.05+Math.max(0,inn)*dt);if(inn>0){this.vx+=dx*inn;this.vz+=dz*inn}
  // glisse le long de l'obstacle au lieu de s'y coller
  if(l>.1){const q=(mx*-dz+mz*dx)/l,s=Math.abs(q)<.5&&this.sd?this.sd:q>=0?1:-1,g=Math.max(0,-(mx*dx+mz*dz)/l)*this.speed*.55*dt;this.sd=s;this.sdt=.8;this.hits=.6;this.x+=-dz*s*g;this.z+=dx*s*g}
  if(inn>3&&!this.bang){this.bang=.8;this.ev.push({k:'bump',x:this.x-dx*this.r()*.6,z:this.z-dz*this.r()*.6})}return true}
 collide(mx,mz,l,dt){if((this.sdt=(this.sdt||0)-dt)<0)this.sd=0;
  // sécurité : 2 s à pousser contre un obstacle sans avancer, et on passe au travers un instant
  if(this.ghost>0){this.ghost-=dt;return}if(!this.anc||l<.1||!(this.hits>0)||Math.hypot(this.x-this.anc[0],this.z-this.anc[1])>3)this.anc=[this.x,this.z,0];else if((this.anc[2]+=dt)>2){this.ghost=1.5;this.anc=null;this.gn=(this.gn||0)+1}this.hits=(this.hits||0)-dt;
  const Z=this.cur,b=.5+this.r()*.5;for(const o of Z.obs)if(this.alive(o))this.hit(o.x,o.z,o.r*(o.k==='isl'?1.12:.85)+b,mx,mz,l,dt);
  {const u=Math.max(0,Math.min(1,-this.z/19));this.hit(0,-19*u,9.6-4.2*u+b,mx,mz,l,dt)}
  for(const s of Z.ships){const x=Math.cos(s.a)*s.rad,z=Math.sin(s.a)*s.rad,tx=-Math.sin(s.a),tz=Math.cos(s.a),h=s.l*.33,near=Math.hypot(this.x-x,this.z-z)<s.l*.75+b+5;if(near&&s.go>.5)this.ev.push({k:'horn'});s.go+=((near?0:1)-s.go)*Math.min(1,dt*2);if(near)s.go=Math.min(s.go,.4);s.a+=s.w*s.go*dt;for(const q of[-h,0,h])this.hit(x+tx*q,z+tz*q,s.l*.17+b,mx,mz,l,dt)}}
 check(){this.Z.forEach((z,i)=>{if(!z.clean&&z.left<z.tot*.015){z.clean=true;for(let c=0;c<N*N;c++)if(z.D[c]>0){z.D[c]=0;if(i===this.zone)this.dirty.add(c)}this.done+=z.left;z.left=0;this.calc();this.ev.push({k:'clean',i})}});if(!this.fin&&this.Z.every(z=>z.clean)){this.fin=true;this.ev.push({k:'end'})}}
 scan(f){const n=Math.ceil(this.range/S)+1,a=Math.floor(this.x/S+N/2),b=Math.floor(this.z/S+N/2),Z=this.cur;for(let j=Math.max(0,b-n);j<=Math.min(N-1,b+n);j++)for(let i=Math.max(0,a-n);i<=Math.min(N-1,a+n);i++){const c=j*N+i;if(Z.D[c]<=0)continue;const dx=(i-N/2+.5)*S-this.x,dz=(j-N/2+.5)*S-this.z,d=Math.hypot(dx,dz);if(d<this.range+3)f(c,dx,dz,d)}}
 auto(){let m=1e9,a=null;const h=this.tool>this.zone,Z=this.cur;this.scan((c,dx,dz,d)=>{if(Z.H[c]&&!h)return;const t=Math.atan2(dx,dz),q=Math.abs(Math.atan2(Math.sin(t-this.aim),Math.cos(t-this.aim))),v=d+q*3;if(v<m){m=v;a=t}});return a}
 beam(P){const Z=this.cur,h=this.tool>this.zone,L=[];this.scan((c,dx,dz,d)=>{if(d>5){const q=Math.atan2(dx,dz)-this.aim;if(Math.abs(Math.atan2(Math.sin(q),Math.cos(q)))>this.wide+2.5/d)return}if(Z.H[c]&&!h){this.lock=true;return}L.push([d,c])});if(!L.length)return;L.sort((a,b)=>a[0]-b[0]);let n=0,i=0;
  while(P>1e-9&&i<L.length&&this.bag<this.cap&&n++<60){let j=i;while(j<L.length&&L[j][0]<L[i][0]+4)j++;let G=L.slice(i,j).filter(q=>Z.D[q[1]]>0),w=0;while(G.length&&P>1e-9&&w++<8){const e=P/G.length;for(const q of G){const c=q[1],u=Math.min(e,Z.D[c]*Z.m,this.cap-this.bag);if(u<=0)continue;Z.D[c]-=u/Z.m;if(Z.D[c]<1e-4)Z.D[c]=0;P-=u;this.bag+=u;this.take+=u;this.done+=u;Z.left-=u;this.dirty.add(c);this.dug.push(c)}G=G.filter(q=>Z.D[q[1]]>0);if(this.bag>=this.cap)break}i=j}}
 team(dt){this.acc+=this.help*dt;if(this.acc<this.help*.5)return;let q=this.acc,g=0;this.acc=0;for(let i=NZ-1;i>=0&&q>0;i--){const z=this.Z[i];if(!this.open(i)||z.clean)continue;const h=this.tool>i;let n=0;while(q>0&&n<60){n++;let c=z.job;if(c===undefined||z.D[c]<=0){c=undefined;z.p=z.p||0;for(let t=0;t<N*N;t++){z.p=(z.p+7919)%(N*N);if(z.D[z.p]>0&&(h||!z.H[z.p])){c=z.p;break}}if(c===undefined)break;z.job=c}const u=Math.min(q,z.D[c]*z.m);z.D[c]-=u/z.m;if(z.D[c]<1e-4)z.D[c]=0;q-=u;g+=u;z.left-=u;this.done+=u;if(i===this.zone){this.dirty.add(c);this.jobc=c}}}
  this.money+=g*this.price;this.sold+=g*this.price}
 save(){const o={v:1};for(const k of['x','z','bag','money','sold','done','time','boat','tool','zone','fin','lv','pk'])o[k]=this[k];o.tr=this.tr.map(t=>t.on).join('');o.Z=this.Z.map(z=>{if(z.clean)return 1;if(z.left===z.tot)return 0;let s='';for(let c=0;c<N*N;c++)if(z.W[c])s+=String.fromCharCode(Math.ceil(z.D[c]/z.W[c]*255));return btoa(s)});return JSON.stringify(o)}
 load(j){const o=JSON.parse(j);for(const k of['x','z','bag','money','sold','time','boat','tool','zone','fin'])this[k]=o[k];Object.assign(this.lv,o.lv);Object.assign(this.pk,o.pk);[...o.tr].forEach((c,i)=>this.tr[i].on=+c);this.done=0;o.Z.forEach((s,i)=>{const z=this.Z[i];if(s===1){z.D.fill(0);z.left=0;z.clean=true}else if(s){const b=atob(s);let q=0,m=0;for(let c=0;c<N*N;c++)if(z.W[c]){z.D[c]=b.charCodeAt(q++)/255*z.W[c];m+=z.D[c]}z.left=m*z.m}this.done+=z.tot-z.left});this.calc()}
}
const PI2=Math.PI*2,MOOR=[[-3.7,-16],[3.7,-19],[3.7,-12]]; // bateaux de pêche amarrés derrière le phare
if(typeof module!=='undefined')module.exports={Core,SK,SOFT,PERK,TOTAL,N,S,NZ,BOATR,MOOR};
