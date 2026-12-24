// L'album : de vraies photos du jeu, un petit bonus définitif chacune, et la page des animaux et surprises.
const furnOff=(h,k)=>h&&h.furn.some(f=>f.k===k&&!f.on),qOff=(q,k)=>q&&q.lots.some(o=>o.furn.some(f=>f.k===k&&!f.on)),lotOk=(q,i)=>q&&q.lots[i].done,nTr=()=>AL.t.length,nEg=()=>AL.e.length,nBt=()=>AL.e.filter(i=>EGGS.find(e=>e.id===i)?.b).length;
const BN={gain:'boulons',moteur:'vitesse',brosse:'largeur',turbo:'aspiration'};
// b : ce que la photo améliore de 1 %. c : quand elle est prise. p : sur quoi viser
const PICS=[
 {id:'chaussette',n:'Ma première chaussette',d:'Elle sentait la victoire. Et le pied.',i:'Il en traîne une dans chaque pièce',b:'gain',c:(h)=>h.small.some(s=>!s.on)},
 {id:'piece',n:'Ma première pièce propre',d:'On voit le sol. Il y a un sol !',i:'Va au bout d’une pièce de la maison',b:'brosse',c:(h)=>h.rooms.some(r=>r.done)},
 {id:'module',n:'Bricolé maison',d:'Une pièce de plus. Je me sens plus grand.',i:'Un tour à l’atelier',b:'moteur',c:(h)=>Object.values(h.lv).some(v=>v>0)||h.def>0},
 {id:'meuble',n:'Mon premier meuble aspiré',d:'Il gênait. Il ne gêne plus.',i:'Il faut la bonne mise à jour',b:'turbo',c:(h)=>h.furn.some(f=>!f.on)},
 {id:'canape',n:'Le canapé est passé',d:'En biais. Comme dans un escalier.',i:'Le plus gros meuble du salon',b:'gain',c:(h)=>furnOff(h,'canape')},
 {id:'taxi',n:'Taxi pour Biscotte',d:'Elle n’a pas payé la course.',i:'Croise le chat assez longtemps',b:'moteur',c:()=>S.seen.cat},
 {id:'camille',n:'Camille aussi',d:'Elle avait une miette sur l’épaule.',i:'La dernière saleté de la maison',b:'gain',c:(h)=>!h.own.on},
 {id:'maison',n:'Maison propre à 100 %',d:'J’ai tout fait. Tout seul. À la main.',i:'Ne laisse rien, même sous les meubles',b:'brosse',c:(h)=>h.clear},
 {id:'dehors',n:'Le vaste monde',d:'Il est grand. Il est surtout très sale.',i:'Passe la porte d’entrée',b:'turbo',c:(h,q)=>q},
 {id:'chats3',n:'Trois chats au garage',d:'Ils ronronnent en stéréo.',i:'Chez Odette, ils aiment ce qui roule',b:'gain',c:()=>S.seen.chat3},
 {id:'chats10',n:'La tour de dix chats',d:'Ne pas éternuer.',i:'Chez Odette, prends-les tous à bord',b:'moteur',c:()=>S.seen.chat10},
 {id:'odette',n:'Chez Odette, impeccable',d:'Elle reprend du thé, dans le sac.',i:'La maison au toit de chaume',b:'gain',c:(h,q)=>lotOk(q,0)},
 {id:'chien',n:'Mon premier chien',d:'Il croyait que c’était un jeu. Il avait raison.',i:'Ils courent vite, mais pas longtemps',b:'moteur',c:(h,q)=>q&&q.dogs.some(d=>!d.on)},
 {id:'chiens',n:'Quatre chiens, zéro laisse',d:'Boudin, Patate, Rustine et Duchesse ont formé un groupe.',i:'Un chien par jardin',b:'moteur',c:(h,q)=>q&&q.dogs.every(d=>!d.on)},
 {id:'bebe',n:'Bébé à bord',d:'Il applaudit. Avec de la purée.',i:'Quelqu’un lance de la purée',b:'turbo',c:(h,q)=>q&&!q.baby.on},
 {id:'tornade',n:'Chez les Tornade, calme plat',d:'Papa a dormi quatre heures d’affilée.',i:'La maison aux jouets',b:'gain',c:(h,q)=>lotOk(q,1)},
 {id:'trampoline',n:'Trampoline avalé',d:'Il a rebondi deux fois à l’intérieur.',i:'Dans un jardin où l’on saute',b:'turbo',c:(h,q)=>qOff(q,'trampoline')},
 {id:'machines',n:'Trois machines de moins',d:'Elles faisaient de la saleté. Exprès.',i:'Chez l’inventeur, coupe la source',b:'turbo',c:(h,q)=>q&&ROTS.every(k=>!q.lots[2].furn.some(f=>f.k===k&&f.on))},
 {id:'gaston',n:'Chez Gaston, rangé',d:'Il a tout de suite inventé un désordre portable.',i:'La maison en tôle',b:'gain',c:(h,q)=>lotOk(q,2)},
 {id:'auto',n:'Ma première voiture',d:'Garée. Définitivement.',i:'Il y en a deux dans la rue',b:'gain',c:(h,q)=>qOff(q,'auto')},
 {id:'lustro',n:'Lustro, à plat',d:'Beau joueur. Belle batterie, aussi.',i:'Un rival brille chez M. Nickel',b:'brosse',c:(h,q)=>q&&!q.riv.on},
 {id:'nickel',n:'Plus propre que chez M. Nickel',d:'Il a pleuré. De joie, je crois.',i:'La maison trop blanche',b:'gain',c:(h,q)=>lotOk(q,3)},
 {id:'tresor',n:'Mon premier trésor',d:'Les gens jettent de ces choses.',i:'Quelque chose brille sous un meuble',b:'gain',c:()=>nTr()>0},
 {id:'tresors',n:'Douze trésors',d:'J’ai de quoi fabriquer un cousin.',i:'Fouille partout',b:'gain',c:()=>nTr()>11},
 {id:'surprises',n:'Dix surprises',d:'Cette ville est très mal habitée. J’adore.',i:'Regarde sous les meubles, dans les niches, dans la rue',b:'brosse',c:()=>nEg()>9},
 {id:'zoo',n:'Mon petit zoo',d:'Cinq bêtes qui n’avaient rien à faire là.',i:'Attrape cinq animaux rares',b:'turbo',c:()=>nBt()>4},
 {id:'quartier',n:'Quartier propre à 100 %',d:'Quatre maisons, une rue, un seul aspirateur.',i:'Finis toutes les maisons et la rue',b:'moteur',c:(h,q)=>q&&q.clear},
 {id:'miette',n:'Une miette de treize mètres',d:'C’était chez moi.',i:'Quand tout est propre, prends du recul',b:'brosse',c:(h,q)=>q&&q.clear===2},
 {id:'v_maison',n:'Une maison entière',d:'Avec la cheminée. La fumée est passée après.',i:'Dans la banlieue, grandis un peu d’abord',b:'gain',c:(h,q,c)=>c&&qOff(c,'maison')},
 {id:'v_file',n:'Cinq maisons à la file',d:'Comme des petits fours. En plus grand.',i:'Enchaîne les maisons d’une même rue',b:'moteur',c:(h,q,c)=>c&&c.ch>4},
 {id:'v_pyj',n:'Quarante pyjamas',d:'La plus grande soirée pyjama du monde.',i:'Les habitants sortent quand tu les réveilles',b:'gain',c:(h,q,c)=>c&&c.folk.filter(p=>p.st==='sac').length>39},
 {id:'v_banlieue',n:'La banlieue ne dort plus',d:'Elle dort ailleurs.',i:'Pyjama-les-Bains, de fond en comble',b:'turbo',c:(h,q,c)=>c&&c.lots[0].done},
 {id:'v_pasteque',n:'Salade de fruits',d:'La pastèque a fait « splatch ». J’ai fait « miam ».',i:'Un gros fruit, un peu d’élan',b:'brosse',c:(h,q,c)=>c&&S.seen.pas},
 {id:'v_halle',n:'Un toit de verre',d:'Fragile. C’était écrit dessus.',i:'Les grandes halles, quand tu seras assez grand',b:'gain',c:(h,q,c)=>c&&qOff(c,'halle')},
 {id:'v_pigeons',n:'Un, deux, trois, soleil',d:'Seize pigeons. Ils trichent tous.',i:'Attrape tous les pigeons du marché',b:'moteur',c:(h,q,c)=>c&&c.pig.every(p=>p.st==='sac')},
 {id:'v_marche',n:'Fin du marché',d:'Tout doit disparaître. C’est fait.',i:'Les Grandes Halles, jusqu’au dernier noyau',b:'turbo',c:(h,q,c)=>c&&c.lots[1].done},
 {id:'v_pile',n:'Patatras',d:'Trois conteneurs, un crachat. Je suis très propre, sinon.',i:'Bois au port, puis vise une pile',b:'brosse',c:(h,q,c)=>c&&c.lots[2]?.furn.some(f=>f.tb)},
 {id:'v_vide',n:'Le port est vide',d:'J’ai un peu envie d’aller aux toilettes.',i:'Bois le bassin jusqu’à la dernière goutte',b:'gain',c:(h,q,c)=>c&&c.lots[2]&&c.lots[2].vu&&c.lots[2].vol<=0},
 {id:'v_canard',n:'Michel',d:'Il fait couic. C’est maintenant moi qui fais couic.',i:'Il flotte au milieu du port, et il est jaune',b:'turbo',c:(h,q,c)=>c&&c.lots[2]?.vu&&qOff(c,'canard')},
 {id:'v_port',n:'Terminus, plus de port',d:'Même la bonde est partie.',i:'Port-Baignoire, du quai jusqu’au fond',b:'moteur',c:(h,q,c)=>c&&c.lots[2]?.done},
 {id:'v_wagon',n:'Le dernier wagon',d:'Il était à la queue. Moi aussi, mais plus vite.',i:'À la gare, rattrape un train par-derrière',b:'moteur',c:(h,q,c)=>c&&c.lots[3]?.vu&&c.lots[3].trains.some(t=>t.left<t.w)},
 {id:'v_train',n:'Train complet',d:'Loco comprise. Le conducteur fait tchou tout seul.',i:'Avale un train jusqu’à la locomotive',b:'brosse',c:(h,q,c)=>c&&c.lots[3]?.vu&&c.lots[3].trains.some(t=>!t.left)},
 {id:'v_gare',n:'La grande gare',d:'Je l’ai avalée à 8 h 12. Pile.',i:'Deviens assez gros pour la plus grande maison des trains',b:'turbo',c:(h,q,c)=>c&&c.lots[3]?.vu&&qOff(c,'gare')},
 {id:'v_rails',n:'Plus un retard',d:'Plus un train non plus.',i:'Retard-les-Rails, jusqu’au dernier rail',b:'gain',c:(h,q,c)=>c&&c.lots[3]?.done},
 {id:'v_roue',n:'La roue s’en va',d:'Elle tournait en rond depuis 1974. Elle avait envie de voir la mer.',i:'Au parc, quatre câbles retiennent quelque chose d’énorme',b:'moteur',c:(h,q,c)=>c&&c.lots[4]?.vu&&c.lots[4].ro.libre},
 {id:'v_strike',n:'Strike !',d:'Trois manèges d’un coup de roue. Je veux des chaussures de bowling.',i:'Fais tomber trois bâtiments avec la Grande Roue',b:'brosse',c:(h,q,c)=>c&&c.lots[4]?.vu&&c.lots[4].furn.filter(f=>f.cas&&f.T).length>2},
 {id:'v_zoo',n:'Tout le zoo',d:'39 animaux, un seul sac, aucune dispute.',i:'Rattrape tous les animaux échappés',b:'turbo',c:(h,q,c)=>c&&c.lots[4]?.vu&&c.lots[4].betes.every(b=>b.st==='sac')},
 {id:'v_parc',n:'Fermé pour cause de rien',d:'Il ne reste même pas la queue.',i:'Froussard-Land, jusqu’à la dernière barbe à papa',b:'gain',c:(h,q,c)=>c&&c.lots[4]?.done},
 {id:'v_tour',n:'Par le bas',d:'Le dernier étage est devenu le premier. Félicitations à lui.',i:'À Grandeville, croque dix étages',b:'moteur',c:(h,q,c)=>c&&c.lots[5]?.vu&&(c.lots[5].nf||0)>9},
 {id:'v_domino',n:'Dominos',d:'J’en ai poussé une. Les autres étaient d’accord.',i:'Fais tomber une tour sur une autre tour',b:'brosse',c:(h,q,c)=>c&&c.dom>1},
 {id:'v_pointue',n:'La moins pointue',d:'Elle piquait un peu en descendant.',i:'La plus haute tour a un chapeau rouge',b:'turbo',c:(h,q,c)=>c&&c.lots[5]?.vu&&qOff(c,'tfus')},
 {id:'v_centre',n:'Vue dégagée',d:'Du centre, on voit la mer. Et la mer. Et la mer.',i:'Grandeville, jusqu’au dernier tract',b:'gain',c:(h,q,c)=>c&&c.lots[5]?.done},
 {id:'v_piece',n:'Pièce détachée',d:'Elle n’en avait plus besoin. Moi non plus.',i:'Place de la Mairie, arrache une première pièce',b:'moteur',c:(h,q,c)=>c&&c.lots[6]?.vu&&c.lots[6].gb.n>0},
 {id:'v_demonte',n:'Balayeuse en kit',d:'Neuf pièces, aucune notice.',i:'Démonte toute la Grande Balayeuse',b:'brosse',c:(h,q,c)=>c&&c.lots[6]?.vu&&c.lots[6].gb.st==='fini'},
 {id:'v_maire',n:'Le maire au balcon',d:'Il salue. Il salue encore. Il est dans le sac.',i:'Avale la mairie et son maire',b:'turbo',c:(h,q,c)=>c&&c.lots[6]?.vu&&qOff(c,'hotel')},
 {id:'v_ville',n:'Une miette',d:'C’était la ville. Elle avait un goût de brioche.',i:'Finis la ville entière, puis recule un peu',b:'gain',c:(h,q,c)=>c&&S.seen.planete}];
const AK='zouip-album-v1',AL=Object.assign({p:{},e:[],t:[],im:{}},store.get(AK)||{});let alT=0,alQ=[],alV='photos',polT=0,alPend=null;
// place insuffisante : on garde les photos gagnées, on lâche les images les plus anciennes
function alSave(){for(let k=0;k<40;k++){if(store.set(AK,AL))return;const a=Object.keys(AL.im);if(!a.length)return;for(const i of a.slice(0,4))delete AL.im[i]}}
function alFree(){const a=Object.keys(AL.im);if(!a.length)return false;for(const i of a.slice(0,6))delete AL.im[i];store.set(AK,AL);return true}
function alBonus(){const o={gain:1,moteur:1,brosse:1,turbo:1};for(const p of PICS)if(AL.p[p.id])o[p.b]+=.01;return o}
function alApply(){const b=alBonus();if(S.h)S.h.bo=b;if(S.q)S.q.bo=b;if(S.c)S.c.bo=b}
// reprise : ce qui est déjà mérité entre dans l'album sans photo
function alStart(){let n=0;for(const o of[S.h,S.q,S.c])if(o?.x2){for(const s of o.x2.eggs)if(s.st==='fini'&&!AL.e.includes(s.e.id))AL.e.push(s.e.id);for(const r of o.x2.tr)if(r.st==='pris'){const k=(o.city?'v':o.lots?'q':'m')+r.i;if(!AL.t.includes(k))AL.t.push(k)}}for(const p of PICS)if(!AL.p[p.id]&&p.c(S.h,S.q,S.c)){AL.p[p.id]=1;n++}alApply();if(n)alSave();return n}
function crop(pos,w=360,h=270){const W0=gl.domElement.width,H0=gl.domElement.height,k=W0/innerWidth,m=innerWidth<760,X0=0,Y0=m?innerHeight*.1*k:0,X1=W0,Y1=m?H0-250*k:H0;let s=Math.min((X1-X0)/4,(Y1-Y0)/3)*.72;const p=pos?scr(pos):[(X0+X1)/2/k,(Y0+Y1)/2/k],x=clamp(p[0]*k-s*2,X0,X1-s*4),y=clamp(p[1]*k-s*1.6,Y0,Y1-s*3);return cv(w,h,q=>q.drawImage(gl.domElement,x,y,s*4,s*3,0,0,w,h)).toDataURL('image/jpeg',.7)}
const alN=[];function alShoot(id,egg){alPend={id,egg}}
function alTick(dt){if(S.phase==='menu'||!S.h)return;if(polT>0&&(polT-=dt)<=0)$('#pola').hidden=true;alT-=dt;if(alT<0){alT=.4;for(const p of PICS)if(!AL.p[p.id]&&!alQ.some(q=>q.p===p)&&p.c(S.h,S.q,S.c))alQ.push({p,t:p.id==='quartier'||p.id==='maison'?1:.15})}
 if(alN.length&&polT<=0&&cardT<=0&&S.phase!=='giant'&&S.phase!=='sortie'){const p=alN.shift(),n=alN.length,g=n>1,e=$('#pola');if(g)alN.length=0;e.innerHTML=fr(`<img src="${AL.im[p.id]||''}" alt=""><b>${p.n}</b><span>${g?`et ${n} autres photos`:`+1 % ${BN[p.b]}`}</span>`);e.hidden=false;e.style.animation='none';e.offsetWidth;e.style.animation='';polT=3.6;SFX.photo()}
 if(alQ.length&&!alPend){const q=alQ[0];q.t-=dt;if(q.t<=0){alQ.shift();AL.p[q.p.id]=1;alApply();alPend={id:q.p.id,p:q.p}}}
 // une surprise en cours se fait photographier au milieu de sa scène
 const x=who1()?.x2;if(x&&!alPend&&PLAY.includes(S.phase))for(const s of x.eggs)if((s.st==='joue'||s.st==='libre')&&!s.ph&&s.t>(s.e.b?1:s.e.T*.38)){s.ph=1;alPend={id:'e_'+s.e.id,pos:V(s.x,.3,s.z)};break}}
function alDraw(){if(!alPend)return;const a=alPend;alPend=null;try{const pos=a.pos||(S.phase==='giant'||S.phase==='city'?null:V(robot.position.x,.3,robot.position.z));AL.im[a.id]=crop(pos)}catch(e){}alSave();if(a.p)alN.push(a.p);if(tab==='album')tabs()}
const CAMI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3.500l1.500-2.500h6L16.500 8H20v11H4z"/><circle cx="12" cy="13" r="3.500"/></svg>',QM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.500 9a3.500 3.500 0 1 1 5 3.200c-1 .5-1.500 1-1.500 2.300M12 18h.01"/></svg>';
function pola(id,n,d,ok,i,extra=''){const im=AL.im[id];return ok?`<button class="po" data-i="${id}"><span class="im">${im?`<img src="${im}" alt="">`:CAMI}</span><b>${n}</b>${extra}</button>`:`<div class="po no"><span class="im">${QM}</span><small>${i}</small></div>`}
function album(P){const b=alBonus(),n=PICS.filter(p=>AL.p[p.id]).length;let h=`<div class="seg two"><button aria-pressed="${alV==='photos'}" data-v="photos">Photos</button><button aria-pressed="${alV!=='photos'}" data-v="surprises">Surprises</button></div>`;
 if(alV==='photos')h+=`<div class="bo"><b>${n} photos sur ${PICS.length}</b><div>${Object.keys(BN).map(k=>`<span><b>+${Math.round((b[k]-1)*100)} %</b>${BN[k]}</span>`).join('')}</div></div><div class="pos">${PICS.map(p=>pola(p.id,p.n,p.d,AL.p[p.id],p.i,`<small>+1 % ${BN[p.b]}</small>`)).join('')}</div>`;
 else{const A=EGGS.filter(e=>e.b),B=EGGS.filter(e=>!e.b),L=(t,E)=>{const c=E.filter(e=>AL.e.includes(e.id)).length;return`<h2>${t} : ${c} sur ${E.length}</h2><div class="pos">${E.map(e=>pola('e_'+e.id,e.n,e.d,AL.e.includes(e.id),e.i)).join('')}</div>`};h+=`<p class="tr0">Trésors trouvés : <b>${AL.t.length} sur ${TRES.maison.length+TRES.quartier.length+TRES.ville.length}</b></p>`+L('Animaux rares',A)+L('Surprises',B)}
 P.innerHTML=fr(h);P.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{alV=b.dataset.v;tabs();$('#panel').scrollTop=0});P.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const id=b.dataset.i,e=id.startsWith('e_')?EGGS.find(q=>'e_'+q.id===id):PICS.find(q=>q.id===id),im=AL.im[id];const v=$('#view');v.innerHTML=fr(`<figure>${im?`<img src="${im}" alt="">`:`<span class="im">${CAMI}</span>`}<figcaption><b>${e.n}</b>${im?e.d:e.d+' (Photo perdue, souvenir intact.)'}</figcaption><button class="pri">Ranger la photo</button></figure>`);v.hidden=false;v.querySelector('button').focus();v.onclick=()=>{v.hidden=true;b.focus()}})}
