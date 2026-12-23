{const {Dig,Rider,KIND,UP,TRES,REF,END,PER,VEIN,depth}=CORE,$=s=>document.querySelector(s),nf=n=>Math.floor(n).toLocaleString('fr-FR');
const KEY='creuseur-1',ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem(k)}catch{}}};
const opt=Object.assign({who:'tranquille',free:false,son:true,voix:false},ls.get(KEY+'-opt'));let S=new Dig({ref:REF[opt.who]}),V,on=false,tr=null,rider=null,man=null,held=0,inp={w:0,cad:0},prev=0,saveT=0;
// — sons —
let A=null;function audio(){if(A){A.c.resume();return}try{const c=new AudioContext,g=c.createGain();g.gain.value=opt.son?.45:0;g.connect(c.destination);const o=c.createOscillator(),f=c.createBiquadFilter(),h=c.createGain();o.type='sawtooth';f.type='lowpass';f.frequency.value=240;h.gain.value=0;o.connect(f).connect(h).connect(g);o.start();A={c,g,o,h,f}}catch{}}
const note=(f,at=0,d=.12,v=.16,type='triangle')=>{if(!A||!opt.son)return;const t=A.c.currentTime+at,o=A.c.createOscillator(),g=A.c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(A.g);o.start(t);o.stop(t+d)};
const tune=(a,s=.08,v)=>a.forEach((f,i)=>note(f,i*s,.22,v));
const speak=t=>{if(opt.voix&&'speechSynthesis'in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';speechSynthesis.speak(u)}};
// — messages —
let mt=0,ct=0;const msg=(t,s=4.5,v=1)=>{const m=$('#msg');m.hidden=true;m.textContent=t;void m.offsetWidth;m.hidden=false;mt=s;if(v)speak(t)};
const EV={
 block(d){if(V){const[x,z]=V.pos(d.i);V.burst(x,-d.r-.5,z,S.kind.c,4)}if(d.i%2===0)note(90+Math.random()*50+(S.vein.k==='granite'?90:0),0,.06,.09,'square')},
 row(){if(V)V.shake=.6;note(60,0,.25,.25,'sine')},
 trip(){note(330,0,.1);note(440,.1,.1)},sold(v){tune([660,880,1100],.06,.1)},
 found(T){V?.show(T.id);const c=$('#card');c.hidden=true;c.replaceChildren(Object.assign(document.createElement('b'),{textContent:T.n}),document.createTextNode(T.t),Object.assign(document.createElement('strong'),{textContent:'+ '+nf(T.v)+' pièces'}));void c.offsetWidth;c.hidden=false;ct=6;$('#msg').hidden=true;tune([523,659,784,1047],.09,.16);speak(T.n+'. '+T.t)},
 vein(d){if(d.m)msg(d.m);else if(d.vary>1)msg(KIND[d.k].n+'. Tu as varié : tout vaut 20 % de plus.',3,0);else msg(KIND[d.k].n+', encore. Ça rapporte un peu moins.',3,0)},
 choice(){hold=null;tune([440,554],.1,.1)},chosen(k){msg('Ensuite : '+KIND[k].n+'.',2.5,0);note(784,0,.15)},
 pause(){msg('On souffle. La foreuse se repose, la résistance aussi.',6);tune([523,392],.18)},resume(){msg('On redescend.',2)},
 elan(){msg('Belle régularité : élan pendant 14 secondes !',4);tune([523,659,784,1047,1319],.06)},
 ref(r){msg(tr&&!tr.hasW?'C’est réglé sur ton allure.':'C’est réglé sur toi : ton allure confortable est de '+Math.round(r)+' watts.',6)},
 ease(){msg('La roche ramollit un peu, pour toi.',4)},softer(){msg('Tout est plus léger de 20 %.',3)},
 buy(id){tune([392,523,784],.07);msg(UP[id].n+', niveau '+S.lv[id]+'.',2.2,0)},
 end(){tr?.relax();setTimeout(()=>{$('#fin').hidden=false;const m=Math.round(S.ped/60);$('#stats').replaceChildren(...[`${nf(depth(END))} mètres vidés en ${m} minutes de pédalage`,`${S.found.length} trouvailles sur ${TRES.length}`,`${nf(S.total)} pièces gagnées`].map(t=>Object.assign(document.createElement('li'),{textContent:t})));speak('C’est fini, ce raffut ?')},4500);msg('Oh. Il y avait quelqu’un.',4);tune([784,659,523,392],.2)}};
// — mains libres : plus lent, pareil, plus vite —
let hold=null,buyT=0;function hands(dt){if(!opt.free||!S.choice)return;hold??={b:Math.max(40,S.cad),t:0,i:1};const r=S.cad/hold.b,i=!S.riding?1:r<.87?0:r>1.13?2:1;if(i!==hold.i){hold.i=i;hold.t=0}else if(i!==1&&(hold.t+=dt)>4){const k=S.choice[i];hold=null;S.choose(k)}}
// — interface —
let sig='';function el(tag,o,...k){const e=Object.assign(document.createElement(tag),o);e.append(...k);return e}
const card=(n,d,c,dark,f,dis)=>{const b=el('button',{className:'cd',disabled:!!dis},el('b',{textContent:n}),el('span',{textContent:d}),el('i'));b.style.setProperty('--c',c);if(dark)b.style.color='#fff';b.onclick=f;return b};
function ui(){const pause=S.phase==='pause',end=S.phase==='end',t=S.target(),e=S.e;
 $('#dep').textContent=nf(depth(S.row+S.k/PER))+' m';$('#pct').textContent='Vidé à '+Math.floor((S.row*PER+S.k)/(END*PER)*100)+' %';$('#mon').textContent=nf(S.money);$('#bag').textContent=S.trip?'Benne partie vendre':'Benne '+Math.min(100,Math.floor(S.load/S.cap*100))+' %';
 const T=t<0?.7:t||S.kind.t,sc=x=>Math.min(100,x/1.4*100);$('#zone').style.left=sc(T-.14)+'%';$('#zone').style.width=sc(.28)+'%';$('#me').style.left=sc(e)+'%';$('#el i').style.transform='scaleX('+(S.boost?S.boost/14:S.elan)+')';
 $('#say').textContent=end?'C’est vide':!S.riding?'Pédale quand tu veux':e>1.2?'Doucement, ça ne rapporte rien de plus':S.cal<75?'Échauffement : trouve ton allure':pause?'Récupération':(tr&&tr.on&&!tr.mode&&e<T-.16?'Monte d’une vitesse':tr&&tr.on&&!tr.mode&&e>T+.2?'Descends d’une vitesse':S.boost?'Élan !':KIND[S.vein.k].n);
 const b=!pause&&!S.choice&&!end?S.best():null,two=pause?Object.keys(UP).filter(i=>S.lv[i]<UP[i].max).sort((a,c)=>S.cost(a)-S.cost(c)).slice(0,2):[],g=[pause,end,S.choice?.join(),b,b&&S.lv[b],two.map(i=>i+S.lv[i]+S.can(i))].join('|');
 if(g!==sig){sig=g;const C=$('#choice'),H=$('#shop'),B=$('#buy');C.hidden=!S.choice;H.hidden=!pause;B.hidden=!b;
  if(S.choice)C.replaceChildren(...S.choice.map(k=>card(KIND[k].n,KIND[k].d,KIND[k].c,k==='tendre'||k==='mystere',()=>S.choose(k))));
  if(pause)H.replaceChildren(...two.map(i=>card(UP[i].n,UP[i].d+' · '+nf(S.cost(i))+' pièces',i==='trepan'?'#ff9d5c':'#8fdcf0',0,()=>S.buy(i),!S.can(i))),card('On redescend','Ou pédale plus fort, tout simplement','#ffd23f',0,()=>S.resume()));
  if(b){B.replaceChildren(el('b',{textContent:UP[b].n}),el('span',{textContent:nf(S.cost(b))+' pièces'}));B.onclick=()=>S.buy(b)}}
 const a=$('#ask');a.hidden=!S.choice;if(S.choice){a.textContent=opt.free?'Et ensuite ? Pédale moins vite, pareil ou plus vite pour choisir':'Et ensuite ? Sans réponse : terre tendre';[...$('#choice').children].forEach((c,i)=>{const h=opt.free&&hold?.i===i;c.classList.toggle('on',!!h);c.lastChild.style.width=h&&i!==1?hold.t/4*100+'%':'0'})}
 if(!$('#sim').hidden)$('#simt').textContent=(man===null?'Démo auto':'Manuel')+' · '+Math.round(inp.w)+' W · '+Math.round(inp.cad)+' tr/min';
 if(!$('#set').hidden)$('#info').textContent=tr?tr.name+' : '+(tr.on?tr.mode?'relié, lit et freine ('+({slope:'pente',level:'résistance',watts:'puissance'})[tr.mode]+')':'relié, lit seulement':'déconnecté')+'. '+Math.round(inp.w)+' W, '+Math.round(inp.cad)+' tr/min.':'Aucun home trainer relié.'}
// — boucle —
let mW=100,mC=75,mOn=true;function source(dt){if(tr)return tr.read(S.ref);if(man!==null){const k=Math.min(1,dt*2);return{w:inp.w+((mOn?mW:0)-inp.w)*k,cad:inp.cad+((mOn?mC:0)-inp.cad)*k}}return rider.step(dt,S.target())}
function tick(dt){inp=source(dt);S.step(dt,inp);tr?.drive(dt,S.target(),S.e,inp.cad,S.riding,S.ref);hands(dt);if(opt.free){const b=S.best();if(b&&!S.choice){if((buyT+=dt)>(S.phase==='pause'?3:5)){buyT=0;S.buy(b)}}else buyT=0}
 for(const e of S.ev)EV[e.t]?.(e.d);S.ev.length=0;if(mt>0&&(mt-=dt)<=0)$('#msg').hidden=true;if(ct>0&&(ct-=dt)<=0)$('#card').hidden=true;if((saveT+=dt)>5){saveT=0;save()}}
const save=()=>{if(on&&S.phase!=='end')ls.set(KEY,S.save())};
function loop(n){requestAnimationFrame(loop);const dt=Math.min(.1,(n-prev)/1000||0);prev=n;const run=on&&$('#set').hidden;if(run)tick(dt);if(A){const r=run&&S.riding&&S.phase==='dig';A.h.gain.setTargetAtTime(r&&opt.son?.10:0,A.c.currentTime,.15);A.o.frequency.setTargetAtTime(34+inp.cad*.35,A.c.currentTime,.1)}if(on)ui();V.frame(dt,S,run?inp:{w:0,cad:0})}
// — veille et plein écran —
let wl=null;const awake=async()=>{try{if(on&&document.visibilityState==='visible')wl=await navigator.wakeLock.request('screen')}catch{}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){save();tr?.relax();A?.c.suspend()}else{awake();A?.c.resume()}});addEventListener('pagehide',()=>{save();tr?.relax()});
const fs=()=>document.documentElement.requestFullscreen?.({navigationUI:'hide'}).catch(()=>{});
// — démarrage —
function begin(){audio();on=true;$('#menu').hidden=true;$('#top').hidden=$('#bot').hidden=false;$('#sim').hidden=!!tr;const s=ls.get(KEY);if(s&&s.phase!=='end'&&s.row>0){const r=REF[opt.who];S=new Dig({save:s});if(s.who!==opt.who){S.ref=r;S.cal=0}S.trip=0;S.pt=0;msg('Tu reprends à '+nf(depth(S.row))+' mètres.')}else{S=new Dig({ref:REF[opt.who]});msg('Échauffe-toi une minute, tranquillement. Le jeu se règle sur toi.',7)}S.who=opt.who;awake()}
async function link(){const E=$('#err');E.hidden=true;audio();const T=new BT.Trainer(s=>{if(s==='lost')msg('Bluetooth perdu. Je cherche…',8);if(s==='gone')msg('Home trainer introuvable. Relie-le dans les réglages.',12);if(s==='ready'&&on)msg('Relié : '+T.name+(T.mode?'':'. Il ne se freine pas tout seul, change de vitesse.'),5,0)});
 try{await T.connect();if(tr)tr.quit=true;tr=T;$('#sim').hidden=true;return true}catch(e){if(e.name!=='NotFoundError'){E.textContent='Connexion impossible : '+e.message+'. Ferme l’appli de la marque ou Zwift, puis réessaie.';E.hidden=false;if(on)msg(E.textContent,8,0)}return false}}
$('#link').onclick=async()=>{const f=!document.fullscreenElement;if(await link()){begin();if(f)fs()}};$('#demo').onclick=()=>{rider=new Rider({ref:REF[opt.who]*1.05,cad:opt.who==='enfant'?66:76});begin();fs()};
if(!BT.Trainer.ok()){$('#link').hidden=true;$('#err').hidden=false;$('#err').textContent=isSecureContext?'Ce navigateur ne sait pas parler aux home trainers. Ouvre la page dans Chrome sur Android.':'La liaison Bluetooth demande une adresse en https.'}
const paint=()=>{document.querySelectorAll('#who button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===opt.who));document.querySelectorAll('.tg').forEach(b=>b.setAttribute('aria-pressed',!!opt[b.dataset.o]));if(A)A.g.gain.value=opt.son?.45:0;ls.set(KEY+'-opt',opt)};
document.querySelectorAll('#who button').forEach(b=>b.onclick=()=>{opt.who=b.dataset.r;paint()});document.querySelectorAll('.tg').forEach(b=>b.onclick=()=>{opt[b.dataset.o]=!opt[b.dataset.o];paint()});paint();
$('#gear').onclick=()=>{$('#set').hidden=false;tr?.relax();ui()};$('#close').onclick=()=>$('#set').hidden=true;$('#soft').onclick=()=>{S.softer();$('#set').hidden=true};$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():fs();$('#relink').hidden=!BT.Trainer.ok();$('#relink').onclick=async()=>{if(await link())$('#set').hidden=true};
const restart=()=>{ls.del(KEY);on=false;const t=tr;if(t)t.close().finally(()=>location.reload());else location.reload()};let sure=0;$('#restart').onclick=e=>{if(!sure){sure=1;e.target.textContent='Sûr ? Tout sera remis à zéro';setTimeout(()=>{sure=0;e.target.textContent='Recommencer du début'},4000)}else restart()};$('#again').onclick=restart;
// — simulateur : boutons, ou flèches et espace —
const manual=()=>{if(man===null){man=1;mW=Math.round(inp.w/10)*10||100;mC=75;mOn=true}};document.querySelectorAll('#sim button').forEach(b=>b.onclick=()=>{const w=+b.dataset.w;if(!w){man=null;return}manual();mW=Math.max(0,Math.min(500,mW+w))});
addEventListener('keydown',e=>{if(!on||tr)return;const k=e.code;if(!/^(Arrow|Space)/.test(k)||(k==='Space'&&e.target.closest?.('button')))return;e.preventDefault();manual();if(k==='ArrowUp')mW=Math.min(500,mW+10);if(k==='ArrowDown')mW=Math.max(0,mW-10);if(k==='ArrowRight')mC=Math.min(130,mC+5);if(k==='ArrowLeft')mC=Math.max(30,mC-5);if(k==='Space')mOn=!mOn});
V=new View($('#c'));addEventListener('resize',()=>V.resize());requestAnimationFrame(loop);
window.DBG={get S(){return S},get tr(){return tr},opt,V,tick,ui}}
