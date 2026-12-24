// Surprises, animaux rares et trésors. Toujours en plus : rien ici ne compte dans les 100 %.
// a = ce qui les cache : nom de meuble, ou [x,z] au sol. to = sortie. b:1 = animal à attraper.
const EGGS=[
 {id:'souris_tele',w:'maison',a:'canape',to:[-1.35,.62],T:6.5,n:'Soirée télé chez les souris',d:'Popcorn compris. Elles étaient abonnées à ton Wi-Fi.',i:'Sous un meuble où l’on regarde la télé'},
 {id:'souris_disco',w:'maison',a:'grand_lit',to:[2.9,-4.88],T:8,n:'La boîte de nuit du lit',d:'Entrée : un grain de riz.',i:'Il y a du bruit sous un grand lit'},
 {id:'taupe',w:'maison',a:'baignoire',T:7,n:'Taupe perdue',d:'Elle cherchait la plage. Elle tenait la carte à l’envers.',i:'Quelqu’un creuse sous la baignoire'},
 {id:'ver',w:'maison',a:'biblio',T:7,n:'Le ver de bibliothèque',d:'Il en était à la dernière page.',i:'Un grand lecteur vit derrière les livres'},
 {id:'chaussettes',w:'maison',a:'armoire',to:[3.6,-.7],T:8,n:'Le train des chaussettes seules',d:'Voilà donc où elles vont.',i:'Derrière une armoire, un départ se prépare'},
 {id:'fourmis',w:'maison',a:'table_basse',to:[-1.7,4.75],T:8,n:'Déménagement de biscuit',d:'Treize fourmis, un biscuit, zéro patience.',i:'Sous une table basse, on travaille en équipe'},
 {id:'jouet',w:'maison',a:'coffre',T:7,n:'Mini-Zouip',d:'Un jouet à remonter. Il t’admire beaucoup.',i:'Au fond d’un coffre à jouets'},
 {id:'pingouin',w:'maison',a:'frigo',b:1,sp:1.1,T:3,n:'Pingouin du frigo',d:'C’est lui qui mangeait les yaourts.',i:'Il aime le froid et les yaourts'},
 {id:'herisson',w:'maison',a:'tipi',b:1,sp:.8,T:3,n:'Hérisson en bonnet',d:'Il hibernait. Il hiberne maintenant dans le sac.',i:'Il campe dans une chambre d’enfant'},
 {id:'bernard',w:'maison',a:'linge',b:1,sp:.6,T:3,n:'Bernard-l’ermite',d:'Il habite dans la tasse préférée de Camille.',i:'Cherche dans le linge'},
 {id:'coucou',w:'odette',a:'horloge',T:8,n:'Le coucou libéré',d:'Il a crié midi pendant quarante ans. Il prend sa retraite.',i:'Il vit dans une horloge'},
 {id:'souris_valises',w:'odette',a:'fauteuil',to:[-.4,-15.2],T:8,n:'Encore vous ?',d:'Elles avaient déménagé exprès.',i:'Des souris avec des valises'},
 {id:'araignee',w:'odette',a:'pelotes',T:8,n:'L’araignée tricoteuse',d:'Huit pattes, huit manches.',i:'Elle adore la laine'},
 {id:'nains',w:'odette',a:'gnome',to:[-17,-9.5],T:9,n:'La chenille des nains',d:'Ils bougent dès que tu tournes le dos.',i:'Dérange un nain de jardin'},
 {id:'tortue',w:'odette',a:'niche',b:1,sp:.45,T:3,n:'Tortue de course',d:'Elle a un numéro sur le dos. Elle n’a jamais fini.',i:'Une niche n’abrite pas toujours un chien'},
 {id:'mouton',w:'famille',a:'lit_bebe',T:7,n:'Le mouton de poussière',d:'Un vrai. Il bêle.',i:'Sous un petit lit à barreaux'},
 {id:'carotte',w:'famille',a:'table_ronde',to:[-5,15.7],T:7,n:'La carotte évadée',d:'Elle a échappé à la purée.',i:'Une survivante se cache dans la cuisine à purée'},
 {id:'dino',w:'famille',a:'bac_sable',T:8,n:'Dinosaure de bac à sable',d:'Soixante-six millions d’années de sieste.',i:'Très vieux, très enterré'},
 {id:'souris_the',w:'famille',a:'maison_poupee',to:[-7.8,14],T:7,n:'L’heure du thé',d:'Les souris louaient la maison de poupée.',i:'Une toute petite maison est habitée'},
 {id:'grenouille',w:'famille',a:'piscine',b:1,sp:1.6,T:3,n:'Grenouille maître-nageuse',d:'Interdiction de courir au bord de la piscine.',i:'Elle surveille la baignade'},
 {id:'raton',w:'famille',a:'niche',b:1,sp:1.9,T:3,n:'Raton masqué',d:'La niche de Patate avait un colocataire.',i:'Un voleur loge chez un chien'},
 {id:'theiere',w:'gaston',a:'caisse',T:8,n:'La théière qui marche',d:'Gaston la cherche depuis mardi.',i:'Une invention oubliée dans une caisse'},
 {id:'souris_fusee',w:'gaston',a:'fusee',T:9,n:'Mission fromage',d:'La Lune, un petit pas pour une souris.',i:'La fusée a un équipage'},
 {id:'ovni',w:'gaston',a:'soucoupe',T:9,n:'La vraie soucoupe',d:'La grande était en carton. La petite, non.',i:'Sous une soucoupe en ferraille'},
 {id:'hamster',w:'gaston',a:'machine_confettis',b:1,sp:2.1,T:3,n:'Hamster-moteur',d:'C’était lui, l’énergie renouvelable.',i:'Il fait tourner une machine'},
 {id:'cameleon',w:'gaston',a:'niche',b:1,sp:.7,T:3,n:'Caméléon hésitant',d:'Il change de couleur, pas d’avis.',i:'Il est dans la niche de Rustine. Ou pas'},
 {id:'tapis',w:'nickel',a:'table_basse',T:7,n:'Le secret de M. Nickel',d:'Vingt ans de poussière sous le tapis.',i:'Il cache quelque chose sous sa table'},
 {id:'orchestre',w:'nickel',a:'piano',to:[37.8,14.8],T:9,n:'Les souris en concert',d:'Symphonie pour un piano disparu.',i:'Un orchestre répète dans un piano'},
 {id:'buis',w:'nickel',a:'topiaire',to:[43,27],T:8,n:'Le buis canard',d:'Il attendait la bonne occasion pour partir.',i:'Un buis taillé n’est pas un buis'},
 {id:'flamant',w:'nickel',a:'niche',b:1,sp:1.3,T:3,n:'Flamant rose sur une patte',d:'Il a rétréci au lavage.',i:'Duchesse prête sa niche'},
 {id:'crocodile',w:'rue',a:[13.2,9],T:8,n:'Le crocodile des égouts',d:'Il demandait juste l’heure.',i:'Nettoie autour d’une bouche d’égout'},
 {id:'escargot',w:'rue',a:[13,-13],T:11,n:'Nain sur escargot',d:'Parti en vacances en 1987.',i:'Un voyageur très lent traverse la rue'},
 {id:'lettres',w:'rue',a:'boite',T:7,n:'Lettres migratrices',d:'Elles partent vers le sud, sans timbre.',i:'Une boîte aux lettres trop pleine'},
 {id:'souris_camping',w:'banlieue',a:'caravane',to:[63,24],T:9,n:'Les souris au camping',d:'Elles ont grandi, elles aussi. Tes boulons sont très nourrissants.',i:'Quelqu’un campe au bout de la banlieue'},
 {id:'moutons',w:'banlieue',a:'villa',T:9,n:'Les moutons à compter',d:'Ils sautaient toute la nuit. Personne ne leur avait dit que c’était le matin.',i:'Une grande maison où l’on s’endort très bien'},
 {id:'baleine',w:'banlieue',a:'chateau',T:9,n:'La baleine du château d’eau',d:'Voilà pourquoi l’eau avait un goût de vacances.',i:'Elle occupe toute l’eau du quartier'},
 {id:'hibou',w:'banlieue',a:'cabane',b:1,sp:1.1,T:3,n:'Hibou en bonnet de nuit',d:'Il travaille de nuit. Tu l’as réveillé.',i:'Il dort le jour, au fond d’une cabane'},
 {id:'koala',w:'banlieue',a:'linge',b:1,sp:.6,T:3,n:'Koala dans une chaussette',d:'Il cherchait un eucalyptus. Il a trouvé une taille 46.',i:'Quelque chose dort sur une corde à linge'},
 {id:'souris_fromage',w:'marche',a:'camion',to:[100,-2],T:9,n:'Le casse du siècle',d:'Une meule de 200 kilos. Le plan était parfait, sauf la roue.',i:'Un camion du marché est surveillé'},
 {id:'ananas',w:'marche',a:'parasol',to:[96,47.5],T:8,n:'L’ananas incognito',d:'Personne ne l’a reconnu. Il avait des lunettes.',i:'Un client bizarre est assis en terrasse'},
 {id:'cloche',w:'marche',a:'eglise',T:9,n:'Les sonneuses de cloches',d:'Trois souris, une corde, beaucoup trop d’élan.',i:'Qui fait sonner le clocher ?'},
 {id:'crabe',w:'marche',a:'fontaine',b:1,sp:1.5,T:3,n:'Crabe échappé du poissonnier',d:'Il marche de travers, mais il va droit au but.',i:'Il a pris un bain au milieu de la place'},
 {id:'poule',w:'marche',a:'charrette',b:1,sp:1.7,T:3,n:'Poule pressée',d:'Elle avait un œuf au four.',i:'Elle se cache sous une charrette'},
 {id:'souris_pirates',w:'port',a:'epave',to:[204,-2],T:9,n:'Les souris pirates',d:'Elles cherchaient un trésor. Elles ont trouvé une baignoire.',i:'Au fond de l’eau, une épave est habitée'},
 {id:'pieuvre',w:'port',a:'filet',T:9,n:'La pieuvre jongleuse',d:'Huit bras, sept balles. Elle garde une main pour dire bonjour.',i:'Un filet de pêche a beaucoup de bras'},
 {id:'sirene',w:'port',a:'phare',T:9,n:'Le gardien et sa baignoire',d:'Il gardait le phare sans sortir du bain. Trente ans de service.',i:'Qui habite tout en haut du phare ?'},
 {id:'otarie',w:'port',a:'fenwick',b:1,sp:1.5,T:3,n:'Otarie manutentionnaire',d:'Elle portait tout sur le nez. Rien n’arrivait entier.',i:'Une employée du port travaille avec un ballon'},
 {id:'pelican',w:'port',a:'frites',b:1,sp:1.8,T:3,n:'Pélican livreur de frites',d:'Grande barquette, petite livraison.',i:'Il attend devant la baraque à frites'},
 {id:'souris_train',w:'gare',a:'billet',T:10,n:'Le petit train du gruyère',d:'Toujours à l’heure. Elles se moquent beaucoup des grands.',i:'Un distributeur de billets cache une ligne privée'},
 {id:'paresseux',w:'gare',a:'tableau',T:9,n:'Le paresseux pressé',d:'Il court après le train de 8 h 12. Celui de 1987.',i:'Quelqu’un traîne sous le tableau des départs'},
 {id:'ecrevisses',w:'gare',a:'vieux',T:9,n:'L’orchestre du wagon-lit',d:'Trois chats, une contrebasse, zéro dormeur.',i:'On entend de la musique dans un vieux wagon'},
 {id:'herisson',w:'gare',a:'valise',b:1,sp:2.2,T:3,n:'Hérisson voyageur',d:'Personne ne veut s’asseoir à côté de lui.',i:'Une valise voyage toute seule'},
 {id:'manchot',w:'gare',a:'chariot',b:1,sp:2.4,T:3,n:'Manchot porteur',d:'Il glisse, les bagages aussi.',i:'Un chariot à bagages est très bien habillé'},
 {id:'souris_manege',w:'parc',a:'glace',T:10,n:'Le manège à souris',d:'Un parapluie, trois gommes, et ça tourne.',i:'Un marchand de glaces cache un tout petit parc'},
 {id:'taupes',w:'parc',a:'stand',T:10,n:'Les taupes tapent',d:'Elles ont récupéré le maillet. Les règles ont changé.',i:'Au stand de tir, la revanche se prépare'},
 {id:'cameleon',w:'parc',a:'hutte',T:10,n:'Le caméléon qui hésite',d:'Il s’habille pour sortir. Depuis mardi.',i:'Dans une hutte du zoo, quelqu’un change d’avis'},
 {id:'raton',w:'parc',a:'poub',b:1,sp:3,T:3,n:'Raton au hot-dog',d:'Il l’avait lavé trois fois. Le pain n’a pas tenu.',i:'Une poubelle du parc a un locataire'},
 {id:'dodo',w:'parc',a:'mare',b:1,sp:3,T:3,n:'Dodo discret',d:'Il n’a pas disparu. Il était à la mare.',i:'Il attend que tout le monde soit parti, au bord de l’eau'},
 {id:'souris_kong',w:'centre',a:'journaux',T:10,n:'Souris Kong',d:'Elle est montée tout en haut du gruyère. Personne ne sait pourquoi.',i:'Un kiosque à journaux cache une toute petite tour'},
 {id:'croco',w:'centre',a:'metro',T:10,n:'Le crocodile du métro',d:'Il a son abonnement. Il composte avec les dents.',i:'On raconte qu’il y a quelqu’un sous la bouche de métro'},
 {id:'directeur',w:'centre',a:'abri',T:10,n:'Le poisson directeur',d:'Il a une cravate et sept secondes de mémoire. Excellent directeur.',i:'Le grand patron attend le bus'},
 {id:'escargot',w:'centre',a:'feuc',b:1,sp:3,T:3,n:'Escargot livreur',d:'Livré en vingt-quatre ans. Emballage intact.',i:'Au feu rouge, un livreur attend que ça passe au vert'},
 {id:'castor',w:'centre',a:'pubc',b:1,sp:3.2,T:3,n:'Castor de chantier',d:'Casque, gilet, et aucun permis de construire.',i:'Il a commencé à ronger un panneau publicitaire'},
 {id:'cabinet',w:'mairie',a:'tribune',T:11,n:'Le vrai gouvernement',d:'Cinq souris, une réunion, un seul sujet : le fromage.',i:'Sous une tribune, on prend les vraies décisions'},
 {id:'sosie',w:'mairie',a:'statueg',T:10,n:'Le remplaçant du maire',d:'Un manchot en écharpe. Personne n’avait remarqué.',i:'Sous une grande statue, quelqu’un répète un discours'},
 {id:'machine_cafe',w:'mairie',a:'annexe',T:10,n:'La machine à café',d:'Elle dirige la ville depuis 1998. Tout le monde lui parle.',i:'Dans une annexe, la vraie patronne fait des bulles'},
 {id:'paon',w:'mairie',a:'buisson',b:1,sp:3.4,T:3,n:'Paon décoré',d:'Il a reçu toutes les médailles. Il les a demandées.',i:'Dans les jardins, un buisson fait la roue'},
 {id:'huissier',w:'mairie',a:'dossiers',b:1,sp:3,T:3,n:'Tortue huissier',d:'Elle vous prie de patienter. Depuis 1974.',i:'Un dossier urgent avance très, très lentement'}];
// trésors électroniques : genre, meuble ou point qui les cache, boulons
const TRES={maison:[['carte','tele',26],['telephone','lit_enfant',34],['telecommande','canape',22],['moteur',[-5.7,4.4],14],['console',[-3.4,-1.6],30]],quartier:[['radio','odette','commode',45],['telecommande','odette',[-14,-15.5],35],['telephone','odette','rosier',40],['console','famille','tele',60],['telephone','famille',[-9.6,23],45],['moteur','famille','lave_linge',45],['carte','gaston','etabli',55],['moteur','gaston','eolienne',55],['carte','gaston',[41,-18],50],['console','nickel','trophees',70],['radio','nickel',[26,20.5],50],['carte','rue','auto',50],['telephone','rue',[15,14],40]],ville:[['radio','banlieue','kiosque',70],['telephone','banlieue','piscine',60],['console','banlieue','trampo',60],['carte','banlieue',[62.6,25],60],['moteur','marche','kioj',80],['telecommande','marche','banc',80],['radio','marche',[92,40],90],['carte','marche','immeuble',100],['radio','port','coffre',130],['console','port','pneu',110],['moteur','port',[172,28],110],['telephone','port','caddie',120],['radio','gare','vieux',160],['carte','gare','billet',160],['moteur','gare',[131,22],170],['console','gare','hotelg',180],['console','parc','cirque',170],['moteur','parc','manege',150],['telephone','parc','peluche',130],['carte','parc','rocher',150],['telephone','centre','opera',190],['console','centre','cinema',180],['radio','centre','magasin',190],['carte','centre','tver',170],['radio','mairie','gazette',200],['telephone','mairie','promesses',210],['console','mairie','ecole',200],['moteur','mairie','caserne',210]]};
const TRN={carte:'Circuit imprimé',telephone:'Vieux téléphone',telecommande:'Télécommande',moteur:'Petit moteur',console:'Console de jeu',radio:'Radio'};
class Extras{
 constructor(h){this.h=h;this.q=h.lots?1:0;this.v=h.city?1:0;const ids=h.lots?h.lots.map(l=>l.id):['maison'];const find=(w,a)=>{if(Array.isArray(a))return{x:a[0],z:a[1],f:null};const L=this.q?h.lots.find(l=>l.id===w).furn:h.furn,f=L.find(f=>f.k===a);return{x:f.x,z:f.z,f,k:a,L}};
  this.eggs=EGGS.filter(e=>ids.includes(e.w)).map(e=>({e,...find(e.w,e.a),st:'wait',t:0,a:0,p:0}));this.tr=(this.v?TRES.ville:this.q?TRES.quartier:TRES.maison.map(a=>[a[0],'maison',a[1],a[2]])).map(([k,w,a,v],i)=>({...find(w,a),k,v,i,st:'cache',p:0,t:0}))}
 dust(x,z){const h=this.h;if(!this.q){const i=h.cell(x,z);return i<0?1:h.cov[i]>=0?1:h.m[i]}const o=h.lotAt(x,z),i=h.cell(o,x,z);return i<0?1:o.cov[i]>=0?1:o.m[i]}
 step(dt){const h=this.h,U=this.q?h.size:1,Y=this.v?h.size/1.6:1,D=o=>Math.hypot(o.x-h.x,o.z-h.z);
  for(const s of this.eggs){if(s.st==='fini')continue;const e=s.e,d=D(s);if(s.st==='wait'){if(s.k==='gnome'||s.k==='topiaire'){const f=s.L.find(f=>f.k===s.k&&!f.on&&f.fresh);if(f){s.x=f.x;s.z=f.z;s.f=f}}const free=s.f?!s.f.on:this.dust(s.x,s.z)<.12;if(free&&d<(this.q?6*Y:3)){s.wt=(s.wt||0)+dt;if(s.wt>.35){s.st='joue';s.t=0;s.x0=s.x;s.z0=s.z;h.ev.push({k:'oeuf',s})}}continue}
   s.t+=dt;if(s.st==='joue'){if(s.t>=e.T){if(e.b){s.st='libre';s.t=0}else{s.st='fini';h.ev.push({k:'oeuffini',s})}}continue}
   // animal en liberté : il s'éloigne tranquillement, on l'attrape en le touchant
   if(s.p>0||d<h.rad+.42*U&&h.sees({x:s.x,z:s.z})){s.p+=dt*2;s.x+=(h.x-s.x)*Math.min(1,dt*6);s.z+=(h.z-s.z)*Math.min(1,dt*6);if(s.p>=1){s.st='fini';const v=this.v?40:this.q?25:15;h.gain(v,'Animaux rares');h.ev.push({k:'bete',s,v})}continue}
   s.w=(s.w||0)-dt;if(!s.path||!s.path.length||s.w<0&&d<1.6*U){s.w=1.2;s.path=this.q?h.goal(s,h.lotAt(s.x,s.z),(z=>z<0?0:z)(h.lotAt(s.x,s.z).zi[h.cell(h.lotAt(s.x,s.z),s.x,s.z)]),1):h.goal(s,1)}h.follow(s,e.sp*(this.q?1.25*Y**.6:1),dt)}
  const mg=this.q?h.val('aimant')*(this.v?h.K*1.5:1):0;for(const r of this.tr){if(r.st==='pris')continue;const d=D(r);if(r.st==='cache'){if((r.f?!r.f.on:1)&&this.dust(r.x,r.z)<.15&&d<8*Y){r.st='vu';r.t=0;h.ev.push({k:'tresorvu',r})}continue}r.t+=dt;if(r.t<.7)continue;if(r.p>0||d<Math.max(h.rad+.35*U,mg)&&h.sees({x:r.x,z:r.z})){r.p+=dt*2.2;const k=Math.min(1,dt*(2+r.p*8));r.x+=(h.x-r.x)*k;r.z+=(h.z-r.z)*k;if(r.p>=1&&D(r)<.5*U){r.st='pris';const v=Math.round(r.v*(1+(this.q?h.lv.aimant*.3:0)));h.gain(v,'Trésors');h.ev.push({k:'tresor',r,v})}}}}
 save(){return{e:this.eggs.filter(s=>s.st==='fini').map(s=>s.e.id),t:this.tr.filter(r=>r.st==='pris').map(r=>r.i)}}
 load(d){if(!d)return;this.eggs.forEach(s=>{if(d.e.includes(s.e.id))s.st='fini'});this.tr.forEach(r=>{if(d.t.includes(r.i))r.st='pris'})}
}
