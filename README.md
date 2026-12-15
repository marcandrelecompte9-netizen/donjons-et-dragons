# La Malédiction de Brumecreuse : table de Donjons & Dragons

Une application web pour jouer à Donjons & Dragons (5e) en français, seul ou à plusieurs autour du même écran, avec un Maître du Jeu IA propulsé par Claude.

## Fonctions

- **Aventure** : le Maître du Jeu raconte l'histoire, qui s'affiche au fur et à mesure. Il propose des actions, demande des jets de dés et applique les effets (PV, or, objets, expérience).
- **Mémoire de campagne** : le Maître du Jeu tient un résumé de toute la partie, pour ne rien oublier dans une longue aventure.
- **Création de personnage** : « Nouvelle partie » permet de choisir nom, race (Humain, Elfe, Nain, Tieffelin, Drakéide), classe (Guerrier, Magicien, Rôdeur, Roublard, Clerc, Barde) et passé. La fiche de niveau 1 est calculée selon les règles 5e.
- **Personnage** : fiche modifiable (caractéristiques, compétences avec maîtrise ou expertise, armes et sorts, inventaire, capacités). Touchez un bonus pour lancer le test.
- **Plusieurs joueurs** : « + Héros » ajoute un joueur au groupe (jusqu'à 6). Touchez un héros en haut pour jouer avec lui. Le Maître du Jeu voit toutes les fiches, s'adresse à chacun et passe la main au héros qui doit agir.
- **Mode combat** : quand un combat commence, l'application tire l'initiative des héros et affiche l'ordre du tour avec les PV et la CA de chaque héros et ennemi. Le Maître du Jeu joue les ennemis à leur tour.
- **Emplacements de sorts** : cases à cocher pour Magicien, Clerc, Barde et Rôdeur, selon le niveau. Le Maître du Jeu les coche quand un sort est lancé, et le repos long les rend.
- **Carte** : carte de Brumecreuse et de ses environs. Le marqueur suit le groupe, les lieux visités s'allument, et un lieu caché apparaît quand on le découvre. Touchez un lieu puis « S'y rendre » pour y aller.
- **Fiches du monde** : PNJ, lieux, objets, factions et règles maison que le Maître du Jeu ne doit pas oublier. Une fiche lui est rappelée dès que son nom ou un mot-clé revient dans l'histoire (ou toujours, si on le demande). Le Maître du Jeu crée lui-même des fiches pour les éléments importants.
- **Consignes au Maître du Jeu** : ton, difficulté, longueur du récit, sujets à éviter et consignes libres, par partie (Réglages).
- **Le Maître du Jeu ne reste jamais muet** : si la dernière entrée de l'histoire n'est pas de lui (jet, note, fin de combat), le bouton « Le Maître du Jeu continue ▶ » le relance.
- **Sorts en combat** (panneau « Que fait … ? ») :
  - les sorts du héros sont listés avec leur niveau ; choix du **niveau d'emplacement** (sort amélioré), emplacements restants affichés, fiche du sort (portée, durée, concentration) ;
  - **sorts de zone** (Enchevêtrement, Toile d'araignée, Boule de feu, Mur de feu, Esprits gardiens, Nappe de brouillard…) : « Placer la zone » montre la zone sur le plateau (sphère, cube, cône, ligne, mur entre deux cases, aura autour du lanceur) et la liste des créatures touchées avant de lancer ;
  - les **zones durables** restent dessinées sur le plateau ; le Maître du Jeu reçoit à chaque tour leurs cases, leur effet et qui est dedans, et applique les dégâts aux monstres qui y entrent ou y restent. Il peut aussi poser les zones des sorts lancés par les monstres. Un mur de pierre ou de glace bloque le passage ;
  - **concentration** : elle est suivie (🔮) ; un nouveau sort de concentration remplace l'ancien ; quand le lanceur est touché, un encadré demande le jet de Constitution (DD 10 ou moitié des dégâts), à lancer ici ou avec les dés de la table ; s'il est raté ou si le héros tombe à 0 PV, le sort et sa zone disparaissent ;
  - l'emplacement est décompté par l'application.
- **Forme sauvage** (druide niveau 2 et plus) : choix d'une bête permise par le niveau (FP, nage, vol), 2 utilisations par repos court ; le druide prend les PV, la CA et les attaques de la bête ; les dégâts vont d'abord sur la bête, le surplus passe sur le druide.
- **Bestiaire** : 50 monstres des règles 5e (SRD 5.1), du kobold au mage : CA, PV, vitesse, caractéristiques, défenses, capacités, attaques avec bonus et dégâts, et sorts. Le Maître du Jeu connaît la liste et choisit ses ennemis selon le niveau du groupe ; pendant un combat, il reçoit à chaque tour la fiche complète des monstres présents et l'applique. Sur l'écran de combat, touchez un ennemi pour voir sa fiche ; « Ajouter un ennemi » propose le bestiaire et remplit PV et CA. Tout le bestiaire se consulte dans l'onglet Règles.
- **Marchand** (onglet Marchand, marqué 💰 quand une boutique est ouverte) : quand les héros entrent chez un marchand, le Maître du Jeu ouvre sa boutique avec des articles cohérents avec le lieu, leurs prix (règles 5e) et leur stock.
  - On choisit le héros qui achète : sa bourse s'affiche (po, pa, pc, pe, pp) et l'achat paie et rend la monnaie tout seul. L'objet arrive dans l'inventaire avec sa description, et une arme s'ajoute aussi à la liste des armes.
  - Vendre : le marchand rachète à moitié prix ce qu'il connaît ; « Proposer » demande un prix au Maître du Jeu pour le reste.
  - « Marchander » envoie la négociation au Maître du Jeu, qui peut baisser le prix.
  - On peut aussi ouvrir une boutique à la main (catalogue de base), ajouter un article ou quitter la boutique. Chaque transaction est signalée au Maître du Jeu.
- **Description des objets** : dans la fiche, touchez un objet ou une arme pour voir sa description (armures, sacs d'équipement, focaliseurs, outils, potions, armes avec leurs propriétés, d'après les règles 5e). Ajoutez votre propre note (origine, charges…), ou touchez « Demander au Maître du Jeu » pour qu'il décrive un objet inconnu. Le Maître du Jeu décrit lui-même les objets magiques ou importants qu'il donne.
- **Plateau de combat** : grille de 14 × 10 cases de 1,5 m avec un pion par héros et par ennemi (mini barre de PV, point doré s'il a un état). Le Maître du Jeu place et déplace les ennemis ; touchez un pion pour voir en vert les cases à sa portée ce tour, puis une case pour le déplacer.
- **Obstacles posés par le Maître du Jeu** : au début de chaque combat, Claude dessine lui-même le terrain qui correspond à la scène : murs, colonnes, rochers, arbres, tables et caisses, broussailles, eau ou boue, feu, fosses, portes. Il applique les règles : infranchissable, terrain difficile (3 m par case), abri partiel (+2 CA), trois quarts (+5), total (pas de ligne de vue), 1d10 de feu. Il redessine le plan quand le terrain change (mur détruit, incendie). Légende sous le plateau ; « Modifier le terrain » permet de corriger à la main, et le Maître du Jeu en est informé.
- **Portraits** : une image par héros, affichée sur la fiche, dans le groupe et sur le plateau.
- **Guide de démarrage** au premier lancement, à revoir depuis les Réglages.
- **Jets contre la mort et états** : un héros à 0 PV fait ses jets contre la mort (3 réussites : stable, 3 échecs : mort, 20 naturel : il se relève). Les états 5e (empoisonné, à terre, effrayé…) sont suivis par héros et ajoutés par le Maître du Jeu.
- **Dés animés** : un d20 roule à l'écran avec un bruit de dés, en or pour un 20 naturel et en rouge pour un 1.
- **Écran de combat** (onglet Combat, marqué ⚔️ pendant un combat) pour que toute la table suive :
  - round et combattant dont c'est le tour, en grand, avec les deux suivants ; « Tour suivant » et « ◀ » pour avancer à la main ;
  - ordre d'initiative avec PV, CA et états de chacun ; touchez un combattant pour lui infliger des dégâts, le soigner, changer son initiative ou sa CA, ajouter ou retirer un état, ou dire que c'est son tour ;
  - dernier récit du Maître du Jeu, en direct, avec le jet demandé (lancer ici ou entrer le total des vrais dés) : plus besoin de revenir à l'onglet Aventure ;
  - panneau « Que fait … ? » au tour d'un héros : arme ou sort, cible (avec distance et abri calculés depuis le plateau), puis Attaquer, Foncer, Se désengager, Esquiver, Se cacher, Aider ou une action libre ; au tour d'un ennemi, un bouton le fait jouer par le Maître du Jeu ;
  - fin de combat : quand tous les ennemis sont à 0 PV, un bouton fait conclure le Maître du Jeu ; « Fin du combat » le relance aussi (butin, XP, suite). « Tour suivant » sur un ennemi le fait jouer aussitôt par le Maître du Jeu ;
  - plateau de combat, ajout d'ennemis à la main (initiative lancée si laissée vide), journal du combat, plein écran pour montrer l'écran à la table ;
  - on peut aussi commencer un combat sans l'IA ; toutes les corrections sont transmises au Maître du Jeu.
- **Fiche de personnage disposée comme la feuille papier de la 5e édition** : en-tête (nom, classe et niveau, historique, joueur, race, alignement, XP) ; à gauche les caractéristiques, l'inspiration, le bonus de maîtrise, les jets de sauvegarde, les compétences (○ ● ◆), la Perception passive et les autres maîtrises ; au centre la CA, l'initiative, la vitesse, les PV (actuels, maximum, temporaires), les dés de vie, les jets contre la mort, les attaques et l'équipement avec les pièces (pc, pa, pe, po, pp) ; à droite les traits de personnalité, idéaux, liens, défauts, capacités et états ; puis la page des sorts.
- **Règles de D&D 5e intégrées** (d'après le SRD 5.1, licence CC-BY-4.0) :
  - 12 classes (Barbare, Barde, Clerc, Druide, Ensorceleur, Guerrier, Magicien, Moine, Occultiste, Paladin, Rôdeur, Roublard) et 9 races, avec leurs bonus.
  - Aptitudes de classe du niveau 1 au 20, affichées sur la fiche selon le niveau ; à chaque montée de niveau, les nouvelles aptitudes sont annoncées.
  - Jets de sauvegarde avec maîtrise de classe, bonus de maîtrise, PV par niveau.
  - Magie : DD des sorts, bonus d'attaque de sort, sorts mineurs et sorts connus ou préparés, emplacements pour lanceurs complets, demi-lanceurs et magie de pacte (occultiste, récupérée au repos court), plus de 150 sorts décrits.
  - Onglet **Règles** avec recherche : caractéristiques, niveaux et XP, tests et avantage, combat, mort et repos, magie, états, équipement, XP des monstres, classes, races et sorts.
  - Le Maître du Jeu reçoit les sauvegardes, les aptitudes et les sorts de chaque héros et applique les règles 5e.
- **Pensé pour une table de 5 joueurs et un seul appareil** :
  - « + Héros », puis « Ajouter et créer le suivant », pour inscrire tous les joueurs d'affilée ; on peut recopier le niveau, les PV et la CA de chaque fiche papier.
  - **Tour de table** : « Qui agit ? » choisit le joueur, on écrit ou dicte son action, « Ajouter au tour » passe au joueur suivant, et « Envoyer » transmet toutes les actions au Maître du Jeu en une seule fois (moins cher et plus rapide). Si une phrase dictée commence par le nom d'un héros (« Arya escalade le mur »), elle lui est attribuée.
  - **Vrais dés** : pour chaque jet demandé, on peut lancer dans l'application ou taper le total obtenu avec ses propres dés.
  - **Chacun son tour** : le Maître du Jeu est prévenu quand un héros n'a pas agi depuis plusieurs tours, et lui donne une occasion de briller.
  - **Grand texte** (Réglages) pour lire le récit à voix haute à la table.
- **Dictée vocale** : touchez « 🎤 Dicter » et dites ce que fait votre héros au lieu de l'écrire (français). Option dans Réglages : envoyer l'action automatiquement dès que vous avez fini de parler. Fonctionne dans Chrome, Edge et Safari (pas Firefox) ; le navigateur demande l'accès au micro la première fois.
- **Narration à voix haute** : le récit peut être lu automatiquement, ou à la demande avec « Écouter ».
- **Plusieurs parties** : chaque nouvelle partie est gardée à part. Réglages, Mes parties, pour reprendre ou supprimer une partie.
- **Aventure libre** : à la création, décrivez le monde, le ton et le point de départ ; le Maître du Jeu invente l'intrigue et écrit la scène d'ouverture.
- **Choix du modèle et coût** : Claude Opus 5.5 (par défaut), Sonnet 5.5 ou Haiku 5.5, avec une estimation du coût de chaque tour et de la partie. Le prompt système est mis en cache pour réduire le coût.
- **Expérience et niveaux** : barre d'XP, montée de niveau automatique (PV, bonus de maîtrise), repos court (dé de vie) et repos long.
- **Dés** : d4 à d100, nombre de dés, bonus, avantage ou désavantage, formule libre (`2d6+1d4+3`), historique.
- **Journal** : quêtes, PNJ, indices et notes. Le Maître du Jeu le complète au fil de la partie.
- **Sauvegarde** : automatique dans le navigateur, avec export et import d'un fichier `.json` dans les Réglages.
- **Application installable** : sur téléphone, « Ajouter à l'écran d'accueil ». La fiche, les dés et le journal marchent aussi hors ligne.

La première partie commence avec Bobafett, roublard humain, à l'auberge du Crapaud Pendu.
- **Écran de combat** : ruban d'initiative avec portraits et anneaux de PV, plateau toujours visible à côté des actions sur grand écran, portée de déplacement en vert, ligne de visée avec distance et abri, dégâts et soins affichés sur les pions, outils rangés.
- **Ennemis intelligents** : chaque monstre a un comportement calculé d'après son intelligence et sa nature (instinct, rusé, tacticien, stratège) et un moral (fuite, reddition). Le Maître du Jeu reçoit aussi les distances et les abris entre ennemis et héros pour les déplacer.
- **Partie rapide** : « ⚡ 5 héros prêts à jouer » (Brenna, Lys, Frère Aldric, Ysolde, Sylvan), fiches complètes et liens entre les héros.
- **💡 Que puis-je faire ?** : sur la fiche et pendant le combat, la liste des options du héros (attaques, sorts et emplacements, aptitudes, potions, inspiration).
- **Montée de niveau guidée** : PV (moyenne ou dé), nouvelles aptitudes, bonus de maîtrise, emplacements, nouveaux sorts à choisir, amélioration de caractéristiques.
- **« Précédemment… »** : en reprenant une partie après une pause, le Maître du Jeu résume l'histoire.
- **Ambiance sonore** générée dans le navigateur (taverne, forêt, pluie, donjon, ville, nuit, feu de camp, combat), choisie par le Maître du Jeu à chaque scène. Bouton « Ambiance » en haut, volume dans les réglages.
- **Voix des personnages** : la lecture à voix haute donne une voix et un ton différents à chaque PNJ (répliques `**Nom** : « … »`).
- **Moments épiques** : coup critique, échec critique et ennemi vaincu sont célébrés.
- **Objets magiques SRD** : une quarantaine d'objets dont les effets s'appliquent (CA, sauvegardes, armes +1, +2, +3).
- **Quêtes personnelles** : le Maître du Jeu donne à chaque héros une quête liée à son passé, marquée de son nom dans le journal.
- **🌙 Fin de séance** : vote du héros de la soirée (inspiration), chronique de la soirée écrite par le Maître du Jeu (onglet Journal, à copier), XP de séance.

## Lancer l'application

Pas d'installation ni de build : `index.html`, `style.css`, `app.js`.

- **En local** : lancez un petit serveur dans le dossier, par exemple `python3 -m http.server`, puis ouvrez http://localhost:8000. Ouvrir `index.html` directement ne marche pas, car le navigateur bloque les modules JavaScript en `file://`. Une connexion Internet est nécessaire pour les polices, le SDK et l'API Claude.
- **En ligne avec GitHub Pages** : Settings > Pages > Source « Deploy from a branch », branche `main`, dossier `/`. Sur un compte GitHub gratuit, Pages n'est disponible que pour les dépôts publics.

## Clé API Claude

Le Maître du Jeu appelle l'API Claude directement depuis le navigateur, avec votre propre clé :

1. Créez une clé sur [console.anthropic.com](https://console.anthropic.com) (Settings > API Keys).
2. Dans l'application, ouvrez **Réglages** et collez la clé.

La clé est gardée dans le `localStorage` du navigateur et n'est envoyée qu'à `api.anthropic.com`. Chaque tour est facturé sur votre compte Anthropic. Ne partagez pas une page où votre clé est enregistrée. Pour une application publique avec plusieurs joueurs, il faudrait un petit serveur qui garde la clé.

## Technique

- HTML, CSS et JavaScript, sans étape de build. `sw.js` garde le site en cache pour le hors ligne.
- SDK officiel `@anthropic-ai/sdk` (1.21.0) chargé depuis esm.sh, avec `dangerouslyAllowBrowser: true`.
- Modèle `claude-opus-5-5` par défaut (Sonnet 5.5 et Haiku 5.5 au choix), effort `medium`, prompt système en cache (`cache_control`), réponse en streaming, sortie JSON structurée (`output_config.format`) et repli automatique côté serveur si une scène est refusée (`fallbacks: "default"`, sauf pour Haiku).

## Version claude.ai (sans clé API)

La même application existe en « artefact » sur claude.ai : le Maître du Jeu utilise alors le forfait Claude de la personne connectée (aucune clé API), les parties sont gardées dans son compte claude.ai (retrouvées sur tous ses appareils) et la dictée passe par celle de claude.ai. Chaque tour du Maître du Jeu compte dans les limites d'utilisation du forfait.

Pour la construire : `./tools/build-artifact.sh` crée `dist-artifact/` (même code, avec le drapeau `<meta name="app-mode" content="artifact">`), à publier comme artefact.
