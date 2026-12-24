# game-experiments

Prototypes de jeux 3D où il faut tout vider : on remplit son sac, on vend, on améliore, et la courbe s'emballe. Pensés pour durer au moins 6 heures.

| Dossier | Contenu |
|---|---|
| `trois-mondes/` | Terre à vider (aliens), La maison du géant (fourmi), Où est mon os ? (chien) |
| `ocean/` | Opération océan propre : dépolluer les océans, zone par zone |
| `aspirateur/` | L'aspirateur trop loin : la maison, le quartier, puis la ville (banlieue, marché, port, gare, parc et zoo, centre et tours, mairie ; la planète arrive) |
| `creuseur/` | Le Creuseur : pédaler sur un home trainer Bluetooth fait tourner la foreuse, dent pour dent. Descente sans fin : la Terre, la Lune, Mars, puis des mondes inventés |
| `archives/six-jeux/` | Premier essai : six petites maquettes, abandonnées |

## Lancer un jeu

```sh
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000/ocean/ ou http://localhost:8000/trois-mondes/. Il n'y a rien à compiler. Une connexion est nécessaire : three.js et les polices viennent d'un CDN. Les parties sont gardées dans le navigateur.

## Vérifier la durée

`bot.js` joue une partie entière en accéléré et affiche le temps de jeu simulé :

```sh
cd trois-mondes && node zbot.js            # aliens
cd trois-mondes && node bot.js fourmi 24   # ou chien
cd ocean && node bot.js
cd aspirateur && node bot.js              # la maison
cd aspirateur && node botq.js             # le quartier
cd aspirateur && node botv.js             # la ville
```

## Le Creuseur et le home trainer

Un seul appareil suffit : la page, ouverte dans Chrome sur Android ou sur ordinateur, lit et freine le home trainer (Bluetooth FTMS), et se branche à la télé. Un capteur de puissance ou de cadence seul marche aussi, sans le freinage. Sans rien, une démo pédale toute seule ; flèches et espace pour piloter.

```sh
cd creuseur && node bot.js    # durée des étages, avec sept cyclistes différents
cd creuseur && node test.js   # liaison Bluetooth, avec un faux home trainer
```

Le dossier `creuseur/`, et lui seul, est publié sur GitHub Pages par `.github/workflows/creuseur.yml` à chaque changement sur `main`. À activer une fois dans Settings > Pages > Source > GitHub Actions.

## Idées à explorer

- **La suite de l'aspirateur** : après la maison et le quartier, la ville, la planète et l'espace, car la saleté revient toujours de l'échelle du dessus.
- **Le chat qui pousse tout** : d'un verre sur la table jusqu'aux continents.
- **Le monde en tricot** : tirer un fil et tout détricoter.
- **Une seule pichenette** : préparer une réaction en chaîne, recommencer, faire mieux.
