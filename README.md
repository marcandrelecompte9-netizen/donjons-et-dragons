# La Malédiction de Brumecreuse : table de Donjons & Dragons

Une application web pour jouer à Donjons & Dragons (5e) en français, seul, avec un Maître du Jeu IA propulsé par Claude.

## Fonctions

- **Aventure** : le Maître du Jeu raconte l'histoire, propose des actions, demande des jets de dés et applique les effets (PV, or, objets).
- **Personnage** : fiche modifiable (caractéristiques, compétences avec maîtrise ou expertise, armes, inventaire, capacités). Touchez un bonus pour lancer le test.
- **Dés** : d4 à d100, nombre de dés, bonus, avantage ou désavantage, formule libre (`2d6+1d4+3`), historique.
- **Journal** : quêtes, PNJ, indices et notes. Le Maître du Jeu le complète au fil de la partie.
- **Sauvegarde** : automatique dans le navigateur, avec export et import d'un fichier `.json` dans les Réglages.

La partie commence avec Bobafett, roublard humain, à l'auberge du Crapaud Pendu.

## Lancer l'application

C'est un seul fichier, `index.html`, sans installation ni serveur.

- **En local** : ouvrez `index.html` dans un navigateur récent (Chrome, Firefox, Safari, Edge). Une connexion Internet est nécessaire pour les polices, le SDK et l'API Claude.
- **En ligne avec GitHub Pages** : Settings > Pages > Source « Deploy from a branch », branche `main`, dossier `/`. Sur un compte GitHub gratuit, Pages n'est disponible que pour les dépôts publics.

## Clé API Claude

Le Maître du Jeu appelle l'API Claude directement depuis le navigateur, avec votre propre clé :

1. Créez une clé sur [console.anthropic.com](https://console.anthropic.com) (Settings > API Keys).
2. Dans l'application, ouvrez **Réglages** et collez la clé.

La clé est gardée dans le `localStorage` du navigateur et n'est envoyée qu'à `api.anthropic.com`. Chaque tour est facturé sur votre compte Anthropic. Ne partagez pas une page où votre clé est enregistrée. Pour une application publique avec plusieurs joueurs, il faudrait un petit serveur qui garde la clé.

## Technique

- HTML, CSS et JavaScript, sans étape de build.
- SDK officiel `@anthropic-ai/sdk` (1.21.0) chargé depuis esm.sh, avec `dangerouslyAllowBrowser: true`.
- Modèle `claude-opus-5-5`, effort `medium`, sortie JSON structurée (`output_config.format`) et repli automatique côté serveur si une scène est refusée (`fallbacks: "default"`).
