{const {Dig,Rider,UP,GIFT,REF,PER,layer,start,layerOf,kindOf,depth,dist}=CORE,$=s=>document.querySelector(s),SUF=['','k','M','Md','Bn','Bd','Tn'],nf=n=>{if(n<1e4)return Math.floor(n).toLocaleString('fr-FR');const e=Math.floor(Math.log10(n)/3);return e<SUF.length?(n/10**(e*3)).toLocaleString('fr-FR',{maximumSignificantDigits:3})+' '+SUF[e]:(n/10**Math.floor(Math.log10(n))).toLocaleString('fr-FR',{maximumFractionDigits:1})+' × 10^'+Math.floor(Math.log10(n))};
const KEY='creuseur-2',ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem(k)}catch{}}};
const opt=Object.assign({who:'tranquille',free:false,son:true,voix:false,vib:true},ls.get(KEY+'-opt'));let S=new Dig({ref:REF[opt.who]}),V,on=false,tr=null,rider=null,man=null,held=0,inp={w:0,cad:0},prev=0,saveT=0;
// — sons —
let A=null;function audio(){if(A){A.c.resume();return}try{const c=new AudioContext,g=c.createGain();g.gain.value=opt.son?.45:0;g.connect(c.destination);const o=c.createOscillator(),f=c.createBiquadFilter(),h=c.createGain();o.type='sawtooth';f.type='lowpass';f.frequency.value=240;h.gain.value=0;o.connect(f).connect(h).connect(g);o.start();A={c,g,o,h,f}}catch{}}
const note=(f,at=0,d=.12,v=.16,type='triangle')=>{if(!A||!opt.son)return;const t=A.c.currentTime+at,o=A.c.createOscillator(),g=A.c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(A.g);o.start(t);o.stop(t+d)};
let nb=null;const thud=(v,f)=>{if(!A||!opt.son)return;const c=A.c;if(!nb){nb=c.createBuffer(1,c.sampleRate*.2,c.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3}const s=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();s.buffer=nb;q.type='lowpass';q.frequency.value=f;q.Q.value=4;g.gain.value=v;s.connect(q).connect(g).connect(A.g);s.start()};
const tune=(a,s=.08,v)=>a.forEach((f,i)=>note(f,i*s,.22,v));
const speak=t=>{if(opt.voix&&'speechSynthesis'in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';speechSynthesis.speak(u)}};
// — messages —
let mt=0,ct=0;const msg=(t,s=4.5,v=1)=>{const m=$('#msg');m.hidden=true;m.textContent=t;void m.offsetWidth;m.hidden=false;mt=s;$('#card').hidden=true;if(v)speak(t)};
const EV={
 block(d){if(V){const[x,z]=V.pos(d.i);V.burst(x,View.yr(d.r)-.5,z,S.kind.c,d.mole?2:4)}},
 // un coup de pédale : la foreuse mord, on l’entend et le guidon vibre
 stroke(d){V?.stroke(d.dig?d.n:0);if(!d.dig)return thud(.12,300);const h=S.vein.k==='granite';thud(d.n?.55:.25,h?900:480);if(d.n){note(h?150:95,0,.09,.2,'square');if(h)note(1500+Math.random()*500,0,.05,.03)}if(opt.vib&&!opt.free)navigator.vibrate?.(d.n?(h?26:16):7)},
 row(){if(V)V.shake=.6;note(60,0,.25,.25,'sine')},
 trip(){note(330,0,.1);note(440,.1,.1)},sold(v){tune([660,880,1100],.06,.1)},
 found(T){V?.show(T.r);const c=$('#card');c.hidden=true;c.replaceChildren(Object.assign(document.createElement('b'),{textContent:T.n+(T.L?' · '+layer(T.L).n:'')}),document.createTextNode(T.t),Object.assign(document.createElement('strong'),{textContent:'+ '+nf(T.v)+' pièces'}));void c.offsetWidth;c.hidden=false;ct=6;$('#msg').hidden=true;mt=0;tune([523,659,784,1047],.09,.16);speak(T.n+'. '+T.t)},
 vein(d){if(d.m)msg(d.m);else if(d.vary>1)msg(d.n+'. Tu as varié : tout vaut 20 % de plus.',3,0);else msg(d.n+', encore. Ça rapporte un peu moins.',3,0)},
 choice(){hold=null;tune([440,554],.1,.1)},chosen(k){msg('Ensuite : '+kindOf(k,S.row).n+'.',2.5,0);note(784,0,.15)},
 pause(){msg('On souffle. La foreuse se repose, la résistance aussi.',6);tune([523,392],.18)},resume(){msg('On redescend.',2)},
 elan(){msg('Belle régularité : élan pendant '+Math.round(S.boost)+' secondes !',4);tune([523,659,784,1047,1319],.06)},
 ref(r){msg(tr&&!tr.hasW?'C’est réglé sur ton allure.':'C’est réglé sur toi : ton allure confortable est de '+Math.round(r)+' watts.',6)},
 ease(){msg('La roche ramollit un peu, pour toi.',4)},softer(){msg('Tout est plus léger de 20 %.',3)},
 buy(id){tune([392,523,784],.07);msg(UP[id].n+', niveau '+S.lv[id]+'.',2.2,0)},
 etape(i){msg(['« C’est fini, ce raffut ? » Mme Taupin regardait son émission.','« Encore vous ? » Mme Taupin venait de finir les cartons.','« J’avais demandé un quartier calme. » Mme Taupin est lasse.','« Essuyez au moins les roues. » Mme Taupin s’habitue.','« Il fait 5 000 degrés et c’est VOUS qui me dérangez. »','« Le centre de la Terre, qu’ils disaient. Personne n’y passe. »'][i]||'« Je vous fais un café ? » Mme Taupin ne lutte plus.',14);tune([784,659,523,392,523,784],.16)},
 era(){msg('Nouvelle monnaie : les anciennes pièces ne rentraient plus dans la benne. Les prix ont suivi.',8)},
 gift(k){msg('Cadeau : '+GIFT[k].n+'.',3,0);tune([523,784,1047],.1)},leave(){const L=layerOf(S.row);setTimeout(()=>msg((L===6?'La Terre est vide. On attaque la suite : ':'Mme Taupin déménage plus bas. Étage suivant : ')+layer(L).n+'.',6),1500)}};
// — mains libres : plus lent, pareil, plus vite —
let hold=null,buyT=0;function hands(dt){if(!opt.free||!S.choice)return;hold??={b:Math.max(40,S.cad),t:0,i:1};const r=S.cad/hold.b,i=!S.riding?1:r<.87?0:r>1.13?2:1;if(i!==hold.i){hold.i=i;hold.t=0}else if((i!==1||S.phase==='etape')&&S.riding&&(hold.t+=dt)>(i===1?12:4)){const k=S.choice[i];hold=null;S.choose(k)}}
// — interface —
let sig='';function el(tag,o,...k){const e=Object.assign(document.createElement(tag),o);e.append(...k);return e}
const lum=c=>{const k=new THREE.Color(c).convertLinearToSRGB();return k.r*.3+k.g*.59+k.b*.11};
const card=(n,d,c,dark,f,dis)=>{const b=el('button',{className:'cd',disabled:!!dis},el('b',{textContent:n}),el('span',{textContent:d}),el('i'));b.style.setProperty('--c',c);if(dark||lum(c)<.5)b.style.color='#fff';b.onclick=f;return b};
function ui(){const pause=S.phase==='pause',et=S.phase==='etape',L=S.L,t=S.target(),e=S.e;
 $('#dep').textContent=dist(et?layer(L).d:depth(S.row+S.k/PER));$('#pct').textContent=layer(L).n+(et?', vidé':' '+Math.floor(((S.row-start(L))*PER+S.k)/(layer(L).rows*PER)*100)+' %');$('#w').textContent=Math.round(S.cad)+' tr/min'+(tr&&!tr.hasW?'':' · '+Math.round(S.pw)+' W');$('#mon').textContent=nf(S.money);$('#bag').textContent=S.trip?'Benne partie vendre':'Benne '+Math.min(100,Math.floor(S.load/S.cap*100))+' %';
 const T=t<0?.7:t||S.kind.t,sc=x=>Math.min(100,x/1.4*100);$('#zone').style.left=sc(T-.14)+'%';$('#zone').style.width=sc(.28)+'%';$('#me').style.left=sc(e)+'%';$('#el i').style.transform='scaleX('+(S.boost?S.boost/(14+6*S.gifts.ressort):S.elan)+')';
 $('#say').textContent=!S.riding?'Pédale quand tu veux':e>1.2?'Doucement, ça ne rapporte rien de plus':S.cal<75?'Échauffement : trouve ton allure':pause||et?'Récupération':(tr&&tr.on&&!tr.mode&&e<T-.16?'Monte d’une vitesse':tr&&tr.on&&!tr.mode&&e>T+.2?'Descends d’une vitesse':S.boost?'Élan !':S.kind.n);
 const b=!pause&&!S.choice?S.best():null,two=pause?Object.keys(UP).sort((a,c)=>S.cost(a)-S.cost(c)).slice(0,2):[],g=[pause,et,S.choice?.join(),b,b&&S.lv[b],two.map(i=>i+S.lv[i]+S.can(i))].join('|');
 if(g!==sig){sig=g;const C=$('#choice'),H=$('#shop'),B=$('#buy');C.hidden=!S.choice;H.hidden=!pause;B.hidden=!b;
  if(S.choice)C.replaceChildren(...S.choice.map(k=>{const o=et?GIFT[k]:kindOf(k,S.row);return card(o.n,o.d,o.c,!et&&k==='mystere',()=>S.choose(k))}));
  if(pause)H.replaceChildren(...two.map(i=>card(UP[i].n,UP[i].d+' · '+nf(S.cost(i))+' pièces',i==='trepan'?'#ff9d5c':'#8fdcf0',0,()=>S.buy(i),!S.can(i))),card('On redescend','Ou pédale plus fort, tout simplement','#ffd23f',0,()=>S.resume()));
  if(b){B.replaceChildren(el('b',{textContent:UP[b].n}),el('span',{textContent:nf(S.cost(b))+' pièces'}));B.onclick=()=>S.buy(b)}}
 const a=$('#ask');a.hidden=!S.choice;if(S.choice){a.textContent=et?opt.free?'Un cadeau à garder. Pédale moins vite, pareil ou plus vite pour choisir':'Un cadeau à garder, pour toujours':opt.free?'Et ensuite ? Pédale moins vite, pareil ou plus vite pour choisir':'Et ensuite ? Sans réponse : '+kindOf('tendre',S.row).n.toLowerCase();[...$('#choice').children].forEach((c,i)=>{const h=opt.free&&hold?.i===i;c.classList.toggle('on',!!h);c.lastChild.style.width=h&&i!==1?hold.t/4*100+'%':'0'})}
 if(!$('#sim').hidden)$('#simt').textContent=(man===null?'Démo auto':'Manuel')+' · '+Math.round(inp.w)+' W · '+Math.round(inp.cad)+' tr/min';
 if(!$('#set').hidden)$('#info').textContent=tr?tr.name+' : '+(tr.on?tr.mode?'relié, lit et freine ('+({slope:'pente',level:'résistance',watts:'puissance'})[tr.mode]+')':'relié, lit seulement':'déconnecté')+'. '+Math.round(inp.w)+' W, '+Math.round(inp.cad)+' tr/min.':'Aucun home trainer relié.'}
// — boucle —
let mW=100,mC=75,mOn=true;function source(dt){if(tr)return tr.read(S.ref);if(man!==null){const k=Math.min(1,dt*2);return{w:inp.w+((mOn?mW:0)-inp.w)*k,cad:inp.cad+((mOn?mC:0)-inp.cad)*k}}return rider.step(dt,S.target())}
function tick(dt){inp=source(dt);S.step(dt,inp);tr?.drive(dt,S.target(),S.e,inp.cad,S.riding,S.ref);hands(dt);if(opt.free){const b=S.best();if(b&&!S.choice){if((buyT+=dt)>(S.phase!=='dig'?3:5)){buyT=0;S.buy(b)}}else buyT=0}
 for(const e of S.ev)EV[e.t]?.(e.d);S.ev.length=0;if(mt>0&&(mt-=dt)<=0)$('#msg').hidden=true;if(ct>0&&(ct-=dt)<=0)$('#card').hidden=true;if((saveT+=dt)>5){saveT=0;save()}}
const save=()=>{if(on)ls.set(KEY,S.save())};
function loop(n){requestAnimationFrame(loop);const dt=Math.min(.1,(n-prev)/1000||0);prev=n;const run=on&&$('#set').hidden;if(run)tick(dt);if(A){const r=run&&S.riding&&S.phase==='dig';A.h.gain.setTargetAtTime(r&&opt.son?.05+(V.push||0)*.12:0,A.c.currentTime,.03);A.o.frequency.setTargetAtTime(30+S.cad*.4,A.c.currentTime,.1)}if(on)ui();V.frame(dt,S)}
// — veille et plein écran —
let wl=null;const awake=async()=>{try{if(on&&document.visibilityState==='visible')wl=await navigator.wakeLock.request('screen')}catch{}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){save();tr?.relax();A?.c.suspend()}else{awake();A?.c.resume()}});addEventListener('pagehide',()=>{save();tr?.relax()});
const fs=()=>document.documentElement.requestFullscreen?.({navigationUI:'hide'}).catch(()=>{});
// — démarrage —
function begin(){audio();on=true;$('#menu').hidden=true;$('#top').hidden=$('#bot').hidden=false;$('#sim').hidden=!!tr;const s=ls.get(KEY);if(s&&s.row>0){const r=REF[opt.who];S=new Dig({save:s});if(s.who!==opt.who){S.ref=r;S.cal=0}S.trip=0;S.pt=0;msg('Tu reprends à '+dist(depth(S.row))+' sous terre.')}else{S=new Dig({ref:REF[opt.who]});msg('Échauffe-toi une minute, tranquillement. Le jeu se règle sur toi.',7)}S.who=opt.who;awake()}
async function link(){const E=$('#err');E.hidden=true;audio();const T=new BT.Trainer(s=>{if(s==='lost')msg('Bluetooth perdu. Je cherche…',8);if(s==='gone')msg('Home trainer introuvable. Relie-le dans les réglages.',12);if(s==='ready'&&on)msg('Relié : '+T.name+(T.mode?'':'. Il ne se freine pas tout seul, change de vitesse.'),5,0)});
 try{await T.connect();if(tr)tr.quit=true;tr=T;$('#sim').hidden=true;return true}catch(e){if(e.name!=='NotFoundError'){E.textContent='Connexion impossible : '+e.message+'. Ferme l’appli de la marque ou Zwift, puis réessaie.';E.hidden=false;if(on)msg(E.textContent,8,0)}return false}}
$('#link').onclick=async()=>{const f=!document.fullscreenElement;if(await link()){begin();if(f)fs()}};$('#demo').onclick=()=>{rider=new Rider({ref:REF[opt.who]*1.05,cad:opt.who==='enfant'?66:76});begin();fs()};
if(!BT.Trainer.ok()){$('#link').hidden=true;$('#err').hidden=false;$('#err').textContent=isSecureContext?'Ce navigateur ne sait pas parler aux home trainers. Ouvre la page dans Chrome sur Android.':'La liaison Bluetooth demande une adresse en https.'}
const paint=()=>{document.querySelectorAll('#who button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===opt.who));document.querySelectorAll('.tg').forEach(b=>b.setAttribute('aria-pressed',!!opt[b.dataset.o]));if(A)A.g.gain.value=opt.son?.45:0;ls.set(KEY+'-opt',opt)};
document.querySelectorAll('#who button').forEach(b=>b.onclick=()=>{opt.who=b.dataset.r;paint()});document.querySelectorAll('.tg').forEach(b=>b.onclick=()=>{opt[b.dataset.o]=!opt[b.dataset.o];paint()});paint();
$('#gear').onclick=()=>{$('#set').hidden=false;tr?.relax();ui()};$('#close').onclick=()=>$('#set').hidden=true;$('#soft').onclick=()=>{S.softer();$('#set').hidden=true};$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():fs();$('#relink').hidden=!BT.Trainer.ok();$('#relink').onclick=async()=>{if(await link())$('#set').hidden=true};
const restart=()=>{ls.del(KEY);on=false;const t=tr;if(t)t.close().finally(()=>location.reload());else location.reload()};let sure=0;$('#restart').onclick=e=>{if(!sure){sure=1;e.target.textContent='Sûr ? Tout sera remis à zéro';setTimeout(()=>{sure=0;e.target.textContent='Recommencer du début'},4000)}else restart()};
// — simulateur : boutons, ou flèches et espace —
const manual=()=>{if(man===null){man=1;mW=Math.round(inp.w/10)*10||100;mC=75;mOn=true}};document.querySelectorAll('#sim button').forEach(b=>b.onclick=()=>{const w=+b.dataset.w;if(!w){man=null;return}manual();mW=Math.max(0,Math.min(500,mW+w))});
addEventListener('keydown',e=>{if(!on||tr)return;const k=e.code;if(!/^(Arrow|Space)/.test(k)||(k==='Space'&&e.target.closest?.('button')))return;e.preventDefault();manual();if(k==='ArrowUp')mW=Math.min(500,mW+10);if(k==='ArrowDown')mW=Math.max(0,mW-10);if(k==='ArrowRight')mC=Math.min(130,mC+5);if(k==='ArrowLeft')mC=Math.max(30,mC-5);if(k==='Space')mOn=!mOn});
V=new View($('#c'));addEventListener('resize',()=>V.resize());requestAnimationFrame(loop);
window.DBG={get S(){return S},get tr(){return tr},opt,V,tick,ui}}
