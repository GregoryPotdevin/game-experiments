// Équipement : 6 panoplies × 5 emplacements. Valeurs en % par étoile (1 à 3).
const SLOTS=['hat','top','bot','feet','acc'],SLOTN={hat:'Chapeau',top:'Haut',bot:'Bas',feet:'Pieds',acc:'Accessoire'};
const STAT={power:'Rayon',bag:'Cale',range:'Portée',wide:'Largeur',speed:'Vitesse',price:'Prix de vente',help:'Amis marins',shrink:'Rétrécissement',radar:'Sonar'};
const SETS={
 speed:{n:'Régate',c:'#2f8fe0',up:{speed:[5,8,11]},dn:{bag:3},b3:{speed:10},b5:{speed:20},x:'la croûte te freine deux fois moins',
  it:['Bonnet de bain à hélice','Marinière de course','Slip de bain profilé','Palmes de compétition','Voile dans le dos']},
 power:{n:'Démolition',c:'#f0702a',up:{power:[5,8,11]},dn:{speed:2},b3:{power:12},b5:{power:30},x:'',
  it:['Casque à gyrophare','Gilet orange fluo','Salopette blindée','Bottes ferrées','Pile géante']},
 bag:{n:'Déménageur',c:'#b07a3c',up:{bag:[9,14,19]},dn:{speed:2},b3:{bag:20},b5:{bag:50},x:'',
  it:['Chapeau en carton','Marcel du déménageur','Short à douze poches','Gros sabots','Sac à dos frigo']},
 price:{n:'Bains de mer 1900',c:'#d8385e',up:{price:[4,6,8]},dn:{power:2},b3:{price:6},b5:{price:12},x:'',
  it:['Canotier et moustache','Maillot rayé 1900','Bas de maillot 1900','Sandales-chaussettes','Homard de compagnie']},
 help:{n:'Ami des bêtes',c:'#8a5fd0',up:{help:[15,25,35]},dn:{range:2},b3:{help:40},b5:{help:100},x:'',
  it:['Chapeau poulpe','Pull dauphin','Jupe méduse','Chaussons crabes','Bouée flamant rose']},
 scout:{n:'Explorateur',c:'#1f9e86',up:{range:[4,6,8],radar:[15,25,35]},dn:{price:1},b3:{range:8,wide:8},b5:{range:14,wide:14},x:'bouteilles et phares apparaissent sur la carte de la zone',
  it:['Casque de scaphandrier','Ciré de tempête','Pantalon de pont','Bottes de sept lieues','Longue-vue géante']}};
const SK6=Object.keys(SETS),ITEMS=SK6.flatMap(s=>SLOTS.map(l=>s+'.'+l)),itn=id=>{const[s,l]=id.split('.');return SETS[s].it[SLOTS.indexOf(l)]};
const BASEN={hat:'Chapeau de pluie',top:'Ciré jaune',bot:'Culotte de ciré',feet:'Bottes en caoutchouc',acc:'Rien du tout'};
// effet d'un ensemble de pièces : {stat:multiplicateur}, panoplie complète, compte par panoplie
function gearOf(eq,own){const p={},n={},o={};for(const l of SLOTS){const id=eq[l];if(!id||!own[id])continue;const s=id.split('.')[0],S=SETS[s],t=own[id]-1;n[s]=(n[s]||0)+1;for(const k in S.up)p[k]=(p[k]||0)+S.up[k][t];for(const k in S.dn)p[k]=(p[k]||0)-S.dn[k]}let full=null;for(const s in n){if(n[s]>=3)for(const k in SETS[s].b3)p[k]=(p[k]||0)+SETS[s].b3[k];if(n[s]>=5){full=s;for(const k in SETS[s].b5)p[k]=(p[k]||0)+SETS[s].b5[k]}}for(const k in p)o[k]=Math.max(.4,1+p[k]/100);return{m:o,p,n,full}}
// une bouteille = un coffre : ce que contient chacune des 24
const BOTTLE=['price.hat','speed.feet','help.acc', 'bag.hat','price.top','speed.hat', 'help.hat','power.acc','scout.hat', 'speed.acc','bag.acc','price.acc', 'help.bot','power.hat','scout.acc', 'speed.bot','help.top','price.bot', 'scout.top','bag.bot','help.feet', 'power.top','price.feet','speed.top'];
const starOf=z=>z<3?1:z<5?2:3;
// zones : positions en fractions du rayon, z vers le sud. land = capsules [x1,z1,x2,z2,rayon]
const GEO=[{ports:[['Phare de Kerplouf',0,0]]},
{bowl:[1.12,.82],land:[[.02,-.95,.06,-.38,.11],[.06,-.38,.28,-.14,.07],[.28,-.14,.24,-.02,.04],[.08,.24,.2,.21,.06],[-.38,-.26,-.36,-.04,.065],[.55,.1,.76,.08,.035]],
 ports:[['Phare des Deux-Sardines',-.76,.26],['Phare de la Sieste',.56,-.36],['Phare du Souk aux Bottes',-.08,.54],['Phare des Olives',.68,.47]],route:[[-.62,-.1],[-.4,-.52],[-.18,-.35],[-.14,.06],[-.36,.2],[-.6,.12]]},
{land:[[-1.3,.5,-.35,-1.1,.35],[1.35,.2,.55,-1.15,.35],[-.4,-1.3,.5,-1.3,.42],[-.62,.66,-.6,.76,.1],[.42,-.02,.43,.03,.04],[.47,.26,.47,.32,.04],[.44,.54,.45,.58,.035],[-.14,-.6,-.12,-.58,.045]],
 ports:[['Phare du Tigre enrhumé',.76,.56],['Phare du Delta',.2,-.45],['Phare de la Cannelle',-.46,.26],['Phare du Grand Sud',-.12,.9]],route:[[.02,.62],[.22,.2],[.2,-.12],[-.04,-.14],[-.16,.25],[-.22,.55]]},
{land:[[.52,-.6,.68,-.5,.13],[-1.2,-.62,-.55,-1.2,.3],[.22,.1,.24,.12,.05],[.44,.22,.46,.25,.055],[.16,.4,.18,.4,.045],[-.46,.16,-.46,.18,.05]],
 ports:[['Phare du Homard',-.72,-.22],['Phare de la Pinte',.66,-.14],['Phare du Triangle',-.24,.72],['Phare du Fromage',.7,.52]],route:[[-.42,-.3],[-.05,-.55],[.28,-.4],[.3,-.12],[.02,-.08],[-.25,-.05]]},
{land:[[.02,-.86,-.1,-.5,.065],[-.1,-.16,.05,.18,.07],[.1,.56,-.02,.88,.065],[.52,.08,.54,.12,.07],[-.6,.3,-.58,.34,.055]],
 ports:[['Phare du Manchot',.7,-.5],['Phare de la Samba',-.62,-.38],['Phare du Bout du bout',-.36,.74],['Phare de l’Empereur',.58,.62]],route:[[.28,-.33],[-.1,-.33],[-.34,-.1],[-.32,.34],[.08,.37],[.3,.28]]},
{land:[[-.62,-.06,-.72,.3,.1],[.0,-.78,.0,-.76,.035],[.03,-.52,.03,-.5,.04],[-.01,-.26,-.01,-.24,.035],[.22,.64,.38,.72,.09],[-.32,.22,-.31,.24,.05]],
 ports:[['Phare du Curry',.72,-.5],['Phare de la Vanille',-.44,-.6],['Phare du Dodo',-.36,.72],['Phare de la Tortue',.74,.32]],route:[[.42,-.42],[.44,.14],[.04,.38],[-.14,.06],[.2,-.08]]},
{land:[...[[20,60],[60,98],[142,180],[180,218],[262,300],[300,338]].map(([a,b])=>{const f=t=>[Math.cos(t/57.3)*.38,-.05+Math.sin(t/57.3)*.38];return[...f(a),...f(b),.036]}),[.93,-.22,.94,-.2,.06]],
 ports:[['Phare du Moaï boudeur',.72,.58],['Phare du Lagon secret',0,-.05],['Phare du Coco',-.8,-.28],['Phare du Kiwi',.34,-.84],['Phare du Perdu',-.42,.8]],route:[...Array(10)].map((_,k)=>[Math.cos(k*.628)*.66,-.05+Math.sin(k*.628)*.66])},
{land:[[-.1,.68,-.08,.7,.075],[-.38,.5,-.36,.52,.055],[-.62,.26,-.61,.27,.045],[-.5,-1.12,.5,-1.16,.2]],
 ports:[['Phare de l’Ukulélé',-.68,.6],['Phare du Continent',.04,-.02],['Phare du Saumon',-.62,-.56],['Phare de l’Ours',.56,-.6],['Phare du Surf',.76,.46]],route:[[-.42,.12],[-.1,.38],[.44,.38],[.52,-.2],[.14,-.52],[-.38,-.42]]}];
// boutique d'un phare : cinq pièces, prises dans deux panoplies
const SHOP=(z,p)=>{if(!z)return['speed.hat','power.top','bag.bot','price.feet','scout.acc'];const a=(z*2+p+(z>4?1:0))%6,b=(a+2+(p%2)*2)%6,o=(z+p)%5;return SLOTS.map((l,i)=>SK6[(i+o)%5<3?a:b]+'.'+l)};
if(typeof module!=='undefined')module.exports={SLOTS,SETS,SK6,ITEMS,gearOf,BOTTLE,starOf,GEO,SHOP,itn};
