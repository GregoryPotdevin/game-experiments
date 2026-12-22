// Terre à vider : textes, équipement, zones et améliorations. Aucun lien avec les deux autres jeux.
const Z={
H:[.8,1.6,3.2,6.4,12,23,45,90],
SIZE:['plus petit qu’un sac à dos','grand comme un humain','grand comme un éléphant','grand comme une maison','grand comme un immeuble','grand comme une grue','grand comme une grande roue','grand comme un gratte-ciel'],
GROW:['','Tu regardes enfin les humains dans les yeux.','Les portes sont devenues des chatières.','Tu enjambes les voitures sans lever les genoux.','Les pigeons font une pause sur ton épaule.','Les gens ressemblent à des souris. Des souris en chemise.','Les avions te demandent de baisser les antennes.','La Terre est un tapis. Les humains, des miettes qui courent.'],
WHO:['un passant','une famille','un groupe en sortie','une foule','un cortège','une marée humaine','un troupeau géant','une fourmilière humaine'],
WHOS:['les passants','les familles','les groupes en sortie','les foules','les cortèges','les marées humaines','les troupeaux géants','les fourmilières humaines'],
UP:{
 power:{n:'Souffle inversé',d:'avale les humains plus vite',u:'humains/s',c:'#7cf29a',m:['Paille cosmique','Trou noir de poche']},
 bag:{n:'Soute élastique',d:'garde plus d’humains dans le bocal',u:'places',c:'#ffb14a',m:['Humains pliables','Valise infinie']},
 shrink:{n:'Rayon rétrécissant',d:'rétrécit les humains : il en tient plus dans la même soute',u:'fois plus petits',c:'#ff6fd8',m:['Format poche','Format confetti']},
 range:{n:'Tuyau télescopique',d:'attrape de plus loin',u:'m',c:'#6fe3ff',m:['Cou extensible','Vue depuis Mars']},
 speed:{n:'Bottes à ressort',d:'fait courir plus vite',u:'m/s',c:'#ffe14d',m:['Trottinette à fusion','Tapis roulant spatial']},
 price:{n:'Marketing galactique',d:'Camping Galaxie paie plus cher chaque touriste',u:'pièces/humain',c:'#ffd23f',m:['« Élevé en plein air »','Édition limitée']},
 help:{n:'Stagiaires',d:'aspirent et vendent tout seuls, même quand tu fais autre chose',u:'humains/s',c:'#a78bff',m:['Stagiaires payés (enfin)','Les stagiaires ont des stagiaires']},
 radar:{n:'Oreille cosmique',d:'entend les VIP cachés de plus loin',u:'m',c:'#ff8fa3',m:['Annuaire de 1994','Ta grand-mère, qui sait tout']}},
DEM:['rien du tout','les arbres et les bancs','les voitures','les maisons','les magasins','les stades','les gratte-ciel','les dômes et les mégapoles'],
ZONES:[
 {id:'camp',n:'Camping des Flots Bleus',s:'Des tentes, des tongs et des gens en maillot.',x:360,z:1080,r:190,b:'#35b6e0',shop:'La Paillote'},
 {id:'village',n:'Trifouillis-les-Oies',s:'Un village tranquille. Il l’était.',x:-60,z:720,r:225,b:'#6fbf4f',shop:'Chez Mamie Ginette'},
 {id:'centre',n:'Centre-Bourg',s:'Les soldes. Des foules. Des caddies.',x:360,z:360,r:300,b:'#e2574c',shop:'Galerie Lafuyette'},
 {id:'jeux',n:'La Plaine des Jeux',s:'Stades, piscines et concerts à volonté.',x:-480,z:240,r:290,b:'#ff8a3c',shop:'Boutique du Champion'},
 {id:'desert',n:'Désert du Grand Tamis',s:'Que du sable. Et 200 cars de touristes.',x:-960,z:-360,r:370,b:'#d9a441',shop:'Souk du Chameau Pressé'},
 {id:'tours',n:'Tourville-les-Bureaux',s:'Tout le monde est en réunion.',x:720,z:-240,r:290,b:'#4a7de8',shop:'Costumes & Cravates Cosmiques'},
 {id:'neige',n:'Mont-Frisquet',s:'Ici, on vit sous cloche. Il fait frisquet.',x:-240,z:-960,r:380,b:'#7fc8f0',shop:'Le Chalet du Moufle'},
 {id:'mega',n:'Mégapole Infinie',s:'La moitié de la planète y cherche une place de parking.',x:840,z:-960,r:420,b:'#a35fe0',shop:'Tout-à-un-Milliard'}],
STAT:{power:'souffle',bag:'soute',range:'portée',speed:'vitesse',price:'prix',help:'équipe',radar:'oreille'},
SLOT:{hat:'Chapeau',face:'Visage',body:'Tenue',feet:'Pieds',back:'Dos'},
SETS:{
 turbo:{n:'Turbo-Tongs',c:'#ffe14d',f:{2:{speed:1.15},4:{speed:1.35,range:1.15}},t:'La panoplie du coureur en retard'},
 glouton:{n:'Grand Glouton',c:'#ff9a3c',f:{2:{bag:1.2},4:{bag:1.6}},t:'Pour ne laisser personne sur le trottoir'},
 tornade:{n:'Tornade de Salon',c:'#7cf29a',f:{2:{power:1.2},4:{power:1.6}},t:'Aspire les humains, les rideaux et le silence'},
 vendeur:{n:'Vendeur de l’Espace',c:'#ff6fd8',f:{2:{price:1.12},4:{price:1.35,help:1.4}},t:'Souris. Encore. Voilà, vendu.'}},
// src : v = VIP numéro n, z = boutique de la zone n
ITEMS:{
 slip:{n:'Maillot rayé 1900',s:'body',k:'turbo',z:0,f:{speed:1.12,bag:.94},t:'Couvre tout. Vraiment tout.'},
 tongs:{n:'Tongs à réaction',s:'feet',k:'turbo',v:0,f:{speed:1.18,power:.95},t:'Clac clac clac, à 80 km/h.'},
 bob:{n:'Bob « Camping 4 étoiles »',s:'hat',k:'vendeur',z:0,f:{price:1.08},t:'Une étoile par trou.'},
 bouee:{n:'Bouée canard',s:'back',k:'glouton',v:1,f:{bag:1.16,speed:.96},t:'Le canard a son mot à dire. C’est « coin ».'},
 beret:{n:'Béret et baguette',s:'hat',k:'glouton',z:1,f:{bag:1.12},t:'La baguette est rassise. Ne pas s’asseoir dessus.'},
 sabots:{n:'Sabots de vache',s:'feet',k:'glouton',z:1,f:{bag:1.2,speed:.92},t:'Meuh à chaque pas.'},
 passoire:{n:'Passoire de Mamie',s:'hat',k:'tornade',v:2,f:{power:1.14},t:'Protège des ondes et des pâtes.'},
 lunettes:{n:'Lunettes étoile',s:'face',k:'vendeur',z:2,f:{price:1.1,power:.96},t:'Tout le monde veut un autographe.'},
 costume:{n:'Costume à paillettes',s:'body',k:'vendeur',v:3,f:{price:1.14,speed:.96},t:'On te voit depuis Saturne.'},
 caddie:{n:'Caddie dorsal',s:'back',k:'glouton',z:2,f:{bag:1.22,speed:.94},t:'Une roue couine. Toujours la même.'},
 bandeau:{n:'Bandeau de tennis',s:'hat',k:'turbo',z:3,f:{speed:1.12},t:'Absorbe la sueur et les excuses.'},
 baskets:{n:'Baskets qui clignotent',s:'feet',k:'vendeur',v:4,f:{price:1.1,help:1.1},t:'Rouge, bleu, rouge, bleu, migraine.'},
 dossard:{n:'Dossard 000',s:'body',k:'turbo',z:3,f:{speed:1.1,range:1.08},t:'Dernier inscrit, premier servi.'},
 chameau:{n:'Bosses de chameau',s:'back',k:'tornade',z:4,f:{power:1.15,speed:.96},t:'Réserve de souffle. Et d’eau tiède.'},
 turban:{n:'Turban à ressort',s:'hat',k:'tornade',v:5,f:{power:1.1,range:1.08},t:'Boing.'},
 ski:{n:'Masque de ski',s:'face',k:'turbo',v:6,f:{speed:1.1,radar:1.3},t:'De la buée, mais avec style.'},
 cravate:{n:'Cravate-trompe',s:'body',k:'tornade',z:5,f:{power:1.18,price:.96},t:'Réunion à 9 h. Tornade à 9 h 05.'},
 mallette:{n:'Fusée-attaché-case',s:'back',k:'turbo',z:5,f:{speed:1.16,bag:.95},t:'Le patron est parti. Loin.'},
 monocle:{n:'Monocle de milliardaire',s:'face',k:'glouton',v:7,f:{bag:1.12,price:1.05},t:'Il voit grand d’un seul œil.'},
 moufles:{n:'Pantoufles-ventouses',s:'feet',k:'tornade',z:6,f:{power:1.16,speed:.95},t:'Schplop. Schplop. Schplop.'},
 bonnet:{n:'Bonnet-sapin',s:'hat',k:'glouton',v:8,f:{bag:1.18,help:1.1},t:'Livré avec les guirlandes et un écureuil.'},
 moustache:{n:'Fausse moustache',s:'face',k:'tornade',v:9,f:{power:1.12,price:1.05},t:'Personne ne t’a reconnu. Personne.'},
 cape:{n:'Cape en rideau de douche',s:'back',k:'vendeur',z:7,f:{price:1.2,help:1.15},t:'Avec les canards imprimés.'},
 couronne:{n:'Couronne de la galaxie',s:'hat',k:'vendeur',v:10,f:{price:1.18,range:1.08},t:'En carton. Mais en carton de la galaxie.'},
 ventre:{n:'Combinaison gonflable',s:'body',k:'glouton',z:7,f:{bag:1.3,speed:.93},t:'Pèse 900 grammes. Prend tout l’ascenseur.'},
 grandecape:{n:'Slip de super-héros',s:'body',k:'turbo',v:11,f:{speed:1.15,power:1.1},t:'Porté par-dessus. C’est la règle.'}},
VIP:['Elvis (il va bien)','Un homme déguisé en alien','Le voisin qui perce le dimanche','Un autre stagiaire, oublié en 1947','Le Yéti, en vacances','Le champion du monde de cache-cache','Une dame qui dit « je vous avais prévenus »','Un groupe scolaire de 1986','Le monsieur du GPS','Un ninja (sans doute)','Trois enfants dans un manteau','Ton propre chef, incognito'],
// types d'humains : v vitesse, e temps pour l'aspirer, p prix, w poids dans le tirage
TYPE:{passant:{n:'Passant',v:1,e:1,p:1,w:52},gourmand:{n:'Bon vivant',v:.5,e:3.5,p:6,w:12,d:'Pas pressé, bien ancré, très recherché : Camping Galaxie adore sa bonne humeur.'},sportif:{n:'Sportive du dimanche',v:1.75,e:1,p:2.5,w:10,d:'File à toute vitesse, puis s’arrête pour un point de côté.'},mamie:{n:'Mamie',v:.32,e:1.6,p:3,w:9,d:'N’a pas peur de toi. Elle a connu pire.'},touriste:{n:'Touriste',v:.9,e:1,p:2,w:10,d:'Court vers toi pour un selfie.'},dormeur:{n:'Dormeur',v:0,e:1.3,p:1.5,w:7,d:'Ne se réveille pas. Même dans la soute.'}},
SAY:{
 walk:{passant:['Il fait beau pour un lundi.','J’ai laissé le four allumé ?','C’est quoi ce truc vert ?','On mange quoi ce soir ?','J’ai encore perdu mes clés.','Tu as vu mon chien ?','Je marche. C’est ma passion.','Il paraît qu’ils arrivent.','Moi, les aliens, j’y crois pas.','Je cherche mon téléphone. Je suis dessus.','Ça sent le barbecue.','Mon pull gratte.','J’ai 10 000 pas à faire. Il en reste 9 998.','Quelqu’un a vu ma voiture ?','Bof. J’ai vu mieux à la télé.','C’est un costume, non ?','Demain, je me mets au sport.','Je suis garé en double file.'],
  gourmand:['Tarte ou gaufre ? Les deux.','La vie est belle quand le fromage est bon.','Je goûte, c’est pour vérifier.','On ne court pas après manger.','Tu veux un bout ? J’en ai trois.','Le secret, c’est le beurre.','Je connais un petit resto…','Moi, je profite.'],
  sportif:['Une, deux ! Une, deux !','Encore huit tours !','J’ai un point de côté.','Mon cœur dit oui, mes jambes disent aïe.','Je cours, donc je suis… essoufflée.','Record personnel !'],
  mamie:['De mon temps, on faisait la queue.','Mets une petite laine.','Tu es tout vert. Tu manges bien ?','J’ai des bonbons à la menthe.','Oh, un petit chat vert !','Mes genoux annoncent des aliens.','Tu ressembles à mon petit-fils.'],
  touriste:['Regarde, un spectacle de rue !','Selfie avec le lézard !','C’est compris dans le billet ?','Souriez ! Cheeeese !','La visite commence où ?','On est à Paris, là ?'],
  dormeur:['Zzz…','Rrron… pschitt…','Encore cinq minutes…','Zzz… non, le poney d’abord…']},
 flee:{passant:['AAAAAH !','Pas moi ! Prends mon voisin !','Je suis allergique à l’espace !','COURS, GÉRARD !','Maman !','J’avais dit PAS LE LUNDI !','Mes courses !','Je n’ai pas fini mon sandwich !','C’est par où, la fuite ?','Prenez mes impôts !','Je vais le dire à la mairie !','À GAUCHE ! NON, À DROITE !','Pourquoi je porte des tongs ?!','Il a un ASPIRATEUR !','Ça ne marche jamais dans les films !','Je me rends ! Non, je cours !','Mon horoscope ne l’avait pas dit !','Sauvez les glaces !'],
  gourmand:['Attendez, je finis ma crêpe !','Je cours ! …Voilà, j’ai couru.','Sauvez le gâteau d’abord !','Pas le goûter !','On peut en parler autour d’un café ?','Je marche vite, c’est déjà bien.'],
  sportif:['Tu m’auras pas !','ENFIN un vrai entraînement !','Chronomètre-moi !','Aïe, mon point de côté !','Je sprinte ! Je… pfff…'],
  mamie:['Je ne cours plus depuis 1974.','Approche, que je te coiffe.','Mon cabas est plus fort que toi.','Oh, du vent. Ça rafraîchit.','Tu as pris ton goûter ?','Je t’ai tricoté des antennes.'],
  touriste:['Plus près ! Ça va être flou !','Mets-toi à la lumière !','On peut avoir un autographe ?','C’est trop réaliste !','Cinq étoiles !'],dormeur:['Zzz… pas la glace…','Zzz…']},
 suck:['Ouiiiiii !','Ça chatouille !','Mes chaussures !','On décolle !','Je vole ! JE VOLE !','Ça sent la menthe !','Prévenez ma belle-mère !','Encore ! Encore !','Je veux un hublot !','C’est serré là-dedans ?','Oh, un tuyau !','Schlouuup !','Mon chapeau !','C’est mieux que le manège !','Je n’ai pas pris mon maillot !'],
 bag:['Poussez-vous un peu !','Qui a mangé de l’ail ?','Il y a le wifi ?','On joue aux cartes ?','C’est encore loin ?','Quelqu’un me marche sur la tête.','J’ai une jolie vue !','On est combien ?','Il reste une place côté fenêtre !','Je crois que je suis à l’envers.'],
 shrunk:['Pourquoi ma voix est aiguë ?','Je tiens dans une chaussette !','TOUT EST GÉANT !','Je suis format poche !','Mes vêtements ont suivi. Ouf.','Bonjour, monsieur la fourmi.'],
 crowd:['PAR LÀ !','NON, PAR LÀ !','Suivez-moi, je suis perdu !','Restez groupés !','Qui pousse ?','On se calme et on PANIQUE !','C’est une manif ?','Il arriiiive !','Le guide a dit à gauche !','Est-ce qu’on a payé le parking ?','Un, deux, trois, COUREZ !'],
 far:['iiiiih !','aaah !','oh non oh non','petit pas, petit pas','c’est quoi cette montagne ?','elle a des pieds !','il pleut des chaussures !','courez, minuscules amis !'],
 house:['ON ÉTAIT À TABLE !','Mon toit !','Qui a ouvert la fenêtre ?','J’étais sous la douche !','Le crédit n’est pas fini !','Et mon ficus ?','La maison ! Elle est partie sans moi !','J’avais passé l’aspirateur ! …Lui aussi.'],
 inside:['Chut. Il n’y a personne.','On est très bien, ici.','Fermé pour cause d’alien.','Je ne suis pas là !','C’est solide, une maison. Hein ?'],
 grow:['IL GRANDIT ?!','C’est pas du jeu !','On lui a donné de la soupe !','J’ai raté l’escalier ou il pousse ?','Appelez un plus grand !','Oh. Ah. D’accord.'],
 small:['Trop petit ! Trop petit !','Reviens quand tu seras grand !','On est trop nombreux pour toi !','Oh, il est mignon.'],
 zone:{camp:['Qui a pris ma serviette ?','L’eau est bonne !','C’est mon emplacement !','Crème solaire indice 200.'],village:['La boulangerie ferme à midi !','Les oies l’avaient dit.','Encore un gars de la ville.'],centre:['−50 % sur les parapluies !','C’est ma place de parking !','Je cherche la sortie depuis mardi.'],jeux:['ALLEZ LES VERTS ! …Ah non.','Carton rouge pour l’alien !','La ola ! LA OLA !'],desert:['Il y a du sable dans mon sable.','Le bar est encore à 40 km.','C’est un mirage vert !'],tours:['Je suis en réunion !','On se fait un point ?','Tu peux me l’envoyer par mail ?'],neige:['Tout schuuuss !','Mon nez est tombé.','Qui veut une fondue ?'],mega:['Je travaille au 214e étage.','Métro, boulot, soucoupe.','Trois heures de bouchons, minimum.']}},
CHEF:['Stagiaire ! La planète vide, pour ce soir. Commence par le camping.','Tu as grandi ! Moi aussi, à ton âge. Non, c’est faux.','Les familles, c’est bien. Il y a un tarif de groupe.','Une foule ! Souris, ils prennent des photos.','Un cortège entier ? La soute va devoir se serrer.','Les gens des bureaux demandent un compte rendu.','Sous cloche ! Comme les fromages. Ouvre.','Dernière taille, stagiaire. Vide-moi cette planète.'],
END:'Vide ! Enfin ! …Comment ça, j’ai acheté MARS ? Bon. Remets-les tous.'};
Z.S0={power:{b:1,k:1.25,c:7,g:1.72,max:60,s:1.85},bag:{b:12,k:1.27,c:9,g:1.75,max:60,s:1.9},shrink:{b:1,k:1.13,c:150,g:2.05,max:30,s:1},range:{b:3.1,k:1.03,c:25,g:2.2,max:22,s:1.6},speed:{b:5.4,k:1.035,c:18,g:2.0,max:24,s:1.48},price:{b:1,k:1.15,c:60,g:2.0,max:40,s:1},help:{b:.15,k:1.36,c:90,g:1.85,max:50,s:1},radar:{b:70,k:1.3,c:90,g:4,max:12,s:1.25}};
Z.LV=[8,20]; // niveaux qui offrent un module : double l'effet (portée et vitesse : + 15 %)
Z.NEED=[30,450,1e4,1.6e5,2.6e6,3.2e7,2.6e8];
Z.GCOST=[60,900,2.6e4,8e5,3e7,1.3e9,7e10];Z.HARD=1.54;
Z.DCOST=[40,300,4000,1.5e5,5e6,2e8,8e9]; // avaler les objets : niveau n demande la taille n-1
Z.ZCOST=[0,250,1.2e4,1.5e5,2e6,4e7,1.2e9,2.5e10];
Z.IC=[90,1800,3e4,4e5,8e6,1.6e8,4e9,9e10]; // prix de base des boutiques
Z.COUNT=[1800,900,480,260,140,80,45,28];Z.TOTAL=8.2e9;Z.FIG=[1,5,11,26,46,90,170,300];
if(typeof module!=='undefined')module.exports={Z};
