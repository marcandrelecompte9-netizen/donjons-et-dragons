# La Malédiction de Brumecreuse : table de Donjons & Dragons

Une application web pour jouer à Donjons & Dragons (5e) en français, seul, avec un Maître du Jeu IA propulsé par Claude.

## Fonctions

- **Aventure** : le Maître du Jeu raconte l'histoire, qui s'affiche au fur et à mesure. Il propose des actions, demande des jets de dés et applique les effets (PV, or, objets, expérience).
- **Mémoire de campagne** : le Maître du Jeu tient un résumé de toute la partie, pour ne rien oublier dans une longue aventure.
- **Création de personnage** : « Nouvelle partie » permet de choisir nom, race (Humain, Elfe, Nain, Tieffelin, Drakéide), classe (Guerrier, Magicien, Rôdeur, Roublard, Clerc, Barde) et passé. La fiche de niveau 1 est calculée selon les règles 5e.
- **Personnage** : fiche modifiable (caractéristiques, compétences avec maîtrise ou expertise, armes et sorts, inventaire, capacités). Touchez un bonus pour lancer le test.
- **Expérience et niveaux** : barre d'XP, montée de niveau automatique (PV, bonus de maîtrise), repos court (dé de vie) et repos long.
- **Dés** : d4 à d100, nombre de dés, bonus, avantage ou désavantage, formule libre (`2d6+1d4+3`), historique.
- **Journal** : quêtes, PNJ, indices et notes. Le Maître du Jeu le complète au fil de la partie.
- **Sauvegarde** : automatique dans le navigateur, avec export et import d'un fichier `.json` dans les Réglages.

- **Application installable** : sur téléphone, « Ajouter à l'écran d'accueil ». La fiche, les dés et le journal marchent aussi hors ligne.

La première partie commence avec Bobafett, roublard humain, à l'auberge du Crapaud Pendu.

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
- Modèle `claude-opus-5-5`, effort `medium`, réponse en streaming, sortie JSON structurée (`output_config.format`) et repli automatique côté serveur si une scène est refusée (`fallbacks: "default"`).
