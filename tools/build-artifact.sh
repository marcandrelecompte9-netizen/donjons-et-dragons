#!/bin/sh
# Construit la version « artefact claude.ai » dans dist-artifact/ :
# même code, avec le drapeau app-mode=artifact (Maître du Jeu via le forfait Claude,
# parties gardées dans le compte, dictée de claude.ai).
set -e
cd "$(dirname "$0")/.."
rm -rf dist-artifact && mkdir dist-artifact
cp app.js rules.js monsters.js style.css icon.svg dist-artifact/
sed -e 's#<title>Table de Donjons & Dragons</title>#<title>Table de Donjons \& Dragons</title>\n<meta name="claude:search" content="Table de jeu de rôle en français : un Maître du Jeu IA raconte l’aventure, avec fiche de personnage façon feuille papier, dés animés, écran de combat avec initiative et plateau, journal et règles 5e. Pour un groupe autour d’un seul appareil.">\n<meta name="app-mode" content="artifact">#' \
    -e '/rel="manifest"/d' -e '/apple-touch-icon/d' index.html > dist-artifact/index.html
grep -q 'app-mode' dist-artifact/index.html
echo "dist-artifact prêt"
