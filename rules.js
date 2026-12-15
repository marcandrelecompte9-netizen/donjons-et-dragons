/* Règles de Donjons & Dragons 5e, résumées en français d'après le System Reference Document 5.1
   de Wizards of the Coast, publié sous licence Creative Commons Attribution 4.0 (CC-BY-4.0) :
   https://creativecommons.org/licenses/by/4.0/ — résumés et reformulations propres à cette application. */

export const mod=v=>Math.floor(((+v||10)-10)/2);
export const AB_N={for:'FOR',dex:'DEX',con:'CON',int:'INT',sag:'SAG',cha:'CHA'};

/* ---------- races ---------- */
export const RACES={
 'Humain':{b:{for:1,dex:1,con:1,int:1,sag:1,cha:1},v:9,t:"Humain : +1 à toutes les caractéristiques. Vitesse 9 m. Une langue supplémentaire."},
 'Elfe':{b:{dex:2,int:1},v:9,sk:['Perception'],t:"Haut-elfe : vision dans le noir (18 m), Sens aiguisés (maîtrise de Perception), Ascendance féerique (avantage contre le charme, la magie ne peut pas vous endormir), Transe (4 h de méditation remplacent le sommeil), un sort mineur de magicien. Vitesse 9 m."},
 'Nain':{b:{con:2,sag:1},v:7.5,hp:1,t:"Nain des collines : vision dans le noir (18 m), Résistance naine (avantage aux JS contre le poison, résistance aux dégâts de poison), Connaissance de la pierre, Ténacité naine (+1 PV par niveau). Vitesse 7,5 m, jamais réduite par une armure lourde."},
 'Halfelin':{b:{dex:2,cha:1},v:7.5,sk:['Discrétion'],t:"Halfelin pied-léger : Chanceux (relancez un 1 naturel aux jets d'attaque, de caractéristique et de sauvegarde), Brave (avantage contre la peur), Agilité halfeline (traverser l'espace d'une créature plus grande), Discrétion naturelle (se cacher derrière une créature plus grande). Vitesse 7,5 m."},
 'Gnome':{b:{int:2,con:1},v:7.5,t:"Gnome des roches : vision dans le noir (18 m), Ruse gnome (avantage aux JS d'INT, SAG et CHA contre la magie), Connaissance des artificiers, Bricoleur (petits mécanismes). Vitesse 7,5 m."},
 'Demi-elfe':{b:{cha:2,dex:1,con:1},v:9,sk:['Perspicacité','Persuasion'],t:"Demi-elfe : vision dans le noir (18 m), Ascendance féerique (avantage contre le charme, la magie ne peut pas vous endormir), Polyvalence (2 compétences au choix). Vitesse 9 m."},
 'Demi-orc':{b:{for:2,con:1},v:9,sk:['Intimidation'],t:"Demi-orc : vision dans le noir (18 m), Menaçant (maîtrise d'Intimidation), Endurance implacable (une fois par repos long, tomber à 1 PV au lieu de 0), Attaques sauvages (sur un critique au corps à corps, un dé de dégâts de l'arme en plus). Vitesse 9 m."},
 'Tieffelin':{b:{cha:2,int:1},v:9,t:"Tieffelin : vision dans le noir (18 m), Résistance infernale (feu), Héritage infernal (Thaumaturgie ; au niveau 3, Représailles infernales 1/jour ; au niveau 5, Ténèbres 1/jour ; CHA)."},
 'Drakéide':{b:{for:2,cha:1},v:9,t:"Drakéide (ascendance rouge) : Souffle de feu en cône de 4,5 m, 2d6 dégâts (3d6 au niv. 6, 4d6 au 11, 5d6 au 16), JS DEX DD 8 + CON + maîtrise, une fois par repos court ; résistance au feu."}};

/* ---------- classes ----------
 hd : dé de vie ; p : ordre des caractéristiques pour la répartition standard ; sv : jets de sauvegarde maîtrisés ;
 sk : compétences de départ ; w : armes [nom, carac, dégâts, 1 = sort (sans modificateur)] ;
 cast : {ab: carac d'incantation, t: full | half | pact, k: known | prepared} ; sp : sorts de départ */
export const CLASSES={
 'Barbare':{hd:12,p:['for','con','dex','sag','cha','int'],sv:['for','con'],ac:c=>10+mod(c.ab.dex)+mod(c.ab.con),sk:['Athlétisme','Intimidation'],
  arm:"Armures légères et intermédiaires, boucliers, armes courantes et de guerre.",
  w:[['Hache à deux mains','for','1d12'],['Hachette','for','1d6'],['Javeline','for','1d6']],it:["Sac d'explorateur",'4 javelines','Fourrure de loup'],gold:10,
  sum:"Guerrier primitif porté par la rage. Énormément de PV, résiste aux coups, frappe fort au corps à corps."},
 'Barde':{hd:8,p:['cha','dex','con','sag','int','for'],sv:['dex','cha'],ac:c=>11+mod(c.ab.dex),sk:['Persuasion','Représentation','Tromperie'],
  arm:"Armures légères, armes courantes, arbalète de poing, épée longue, rapière, épée courte, trois instruments de musique.",
  w:[['Rapière','dex','1d8'],['Moquerie cruelle (sort)','cha','1d4',1],['Dague','dex','1d4']],it:['Luth','Armure de cuir',"Sac d'artiste",'Costume de scène'],gold:15,
  cast:{ab:'cha',t:'full',k:'known'},sp:['Moquerie cruelle','Illusion mineure','Mot de guérison','Charme-personne','Fou rire','Héroïsme'],
  sum:"Artiste et magicien polyvalent. Soutient le groupe (Inspiration bardique), soigne, charme et sait un peu de tout."},
 'Clerc':{hd:8,p:['sag','con','for','dex','cha','int'],sv:['sag','cha'],ac:c=>16+Math.min(2,mod(c.ab.dex)),sk:['Médecine','Religion','Perspicacité'],
  arm:"Armures légères, intermédiaires et lourdes (domaine de la Vie), boucliers, armes courantes.",
  w:[["Masse d'armes",'for','1d6'],['Flamme sacrée (sort)','sag','1d8',1],['Arbalète légère','dex','1d8']],it:["Cotte d'écailles",'Bouclier','Symbole sacré',"Sac d'ecclésiastique"],gold:15,
  cast:{ab:'sag',t:'full',k:'prepared'},sp:['Flamme sacrée','Assistance','Lumière','Soins','Mot de guérison','Bénédiction','Bouclier de la foi'],
  sum:"Prêtre combattant au service d'une divinité. Meilleur soigneur du jeu, solide en armure lourde."},
 'Druide':{hd:8,p:['sag','con','dex','int','cha','for'],sv:['int','sag'],ac:c=>13+mod(c.ab.dex),sk:['Nature','Perception'],
  arm:"Armures légères et intermédiaires et boucliers non métalliques, gourdin, dague, fléchette, javeline, masse, bâton, cimeterre, serpe, fronde, lance.",
  w:[['Bâton (Gourdin magique)','sag','1d8'],['Produire une flamme (sort)','sag','1d8',1],['Cimeterre','dex','1d6']],it:['Armure de cuir','Bouclier en bois','Focaliseur druidique',"Sac d'explorateur"],gold:10,
  cast:{ab:'sag',t:'full',k:'prepared'},sp:['Gourdin magique','Produire une flamme','Soins','Enchevêtrement','Baies nourricières','Nappe de brouillard'],
  sum:"Gardien de la nature. Se transforme en animal (Forme sauvage), contrôle le terrain et soigne."},
 'Ensorceleur':{hd:6,p:['cha','con','dex','sag','int','for'],sv:['con','cha'],ac:c=>13+mod(c.ab.dex),sk:['Arcanes','Persuasion'],
  arm:"Dagues, fléchettes, frondes, bâtons, arbalètes légères. Pas d'armure (Résistance draconique : CA 13 + DEX).",
  w:[['Trait de feu (sort)','cha','1d10',1],['Dague','dex','1d4'],['Arbalète légère','dex','1d8']],it:['Focaliseur arcanique (cristal)',"Sac d'explorateur",'2 dagues'],gold:10,
  cast:{ab:'cha',t:'full',k:'known'},sp:['Trait de feu','Poigne électrique','Lumière','Prestidigitation','Projectile magique','Bouclier'],
  sum:"La magie coule dans son sang. Moins de sorts que le magicien, mais il les déforme grâce à la Métamagie."},
 'Guerrier':{hd:10,p:['for','con','dex','sag','cha','int'],sv:['for','con'],ac:c=>18,sk:['Athlétisme','Perception'],
  arm:"Toutes les armures, boucliers, armes courantes et de guerre.",
  w:[['Épée longue','for','1d8+2'],['Arbalète légère','dex','1d8'],['Hachette de lancer','for','1d6']],it:['Cotte de mailles','Bouclier',"Sac d'aventurier",'Torches','Corde de 15 m'],gold:10,
  sum:"Maître des armes et des armures. Le plus d'attaques du jeu, très résistant, simple à jouer."},
 'Magicien':{hd:6,p:['int','con','dex','sag','cha','for'],sv:['int','sag'],ac:c=>10+mod(c.ab.dex),sk:['Arcanes','Investigation'],
  arm:"Dagues, fléchettes, frondes, bâtons, arbalètes légères. Pas d'armure.",
  w:[['Trait de feu (sort)','int','1d10',1],['Bâton','for','1d6'],['Dague','dex','1d4']],it:['Grimoire','Baguette (focaliseur arcanique)',"Sac d'érudit",'Encre et plume'],gold:10,
  cast:{ab:'int',t:'full',k:'prepared'},sp:['Trait de feu','Lumière','Main de mage','Projectile magique','Bouclier','Sommeil','Armure de mage'],
  sum:"Érudit de la magie. Le plus grand choix de sorts, mais fragile : restez loin du corps à corps."},
 'Moine':{hd:8,p:['dex','sag','con','for','int','cha'],sv:['for','dex'],ac:c=>10+mod(c.ab.dex)+mod(c.ab.sag),sk:['Acrobaties','Discrétion'],
  arm:"Armes courantes, épées courtes. Pas d'armure ni de bouclier (Défense sans armure : CA 10 + DEX + SAG).",
  w:[['Épée courte','dex','1d6'],['Arts martiaux (mains nues)','dex','1d4'],['Fléchettes','dex','1d4']],it:["Sac d'explorateur",'10 fléchettes','Robe simple'],gold:5,
  sum:"Artiste martial rapide et mobile. Utilise le ki pour frapper plusieurs fois, esquiver et étourdir."},
 'Occultiste':{hd:8,p:['cha','con','dex','sag','int','for'],sv:['sag','cha'],ac:c=>11+mod(c.ab.dex),sk:['Arcanes','Tromperie'],
  arm:"Armures légères, armes courantes.",
  w:[['Décharge occulte (sort)','cha','1d10',1],['Dague','dex','1d4'],['Arbalète légère','dex','1d8']],it:['Armure de cuir','Focaliseur arcanique (orbe)',"Sac d'érudit",'2 dagues'],gold:10,
  cast:{ab:'cha',t:'pact',k:'known'},sp:['Décharge occulte','Illusion mineure','Charme-personne','Compréhension des langues'],
  sum:"A passé un pacte avec une puissance d'outre-monde. Peu d'emplacements de sorts, mais ils reviennent à chaque repos court."},
 'Paladin':{hd:10,p:['for','cha','con','sag','dex','int'],sv:['sag','cha'],ac:c=>18,sk:['Athlétisme','Persuasion'],
  arm:"Toutes les armures, boucliers, armes courantes et de guerre.",
  w:[['Épée longue','for','1d8'],['Javeline','for','1d6']],it:['Cotte de mailles','Bouclier','Symbole sacré',"Sac d'ecclésiastique",'5 javelines'],gold:10,
  cast:{ab:'cha',t:'half',k:'prepared'},sp:['Bénédiction','Soins','Faveur divine','Bouclier de la foi'],
  sum:"Chevalier sacré lié par un serment. Frappe très fort (Châtiment divin), soigne et protège ses alliés."},
 'Rôdeur':{hd:10,p:['dex','sag','con','for','int','cha'],sv:['for','dex'],ac:c=>12+mod(c.ab.dex),sk:['Survie','Perception','Discrétion'],
  arm:"Armures légères et intermédiaires, boucliers, armes courantes et de guerre.",
  w:[['Arc long','dex','1d8'],['Épée courte','dex','1d6'],['Épée courte (seconde main)','dex','1d6',1]],it:['Armure de cuir clouté','Carquois de 20 flèches',"Sac d'explorateur",'Cape de voyage'],gold:10,
  cast:{ab:'sag',t:'half',k:'known'},sp:['Soins','Baies nourricières'],
  sum:"Chasseur et pisteur des terres sauvages. Excellent à l'arc, connaît la nature et ses ennemis jurés."},
 'Roublard':{hd:8,p:['dex','con','cha','int','sag','for'],sv:['dex','int'],ac:c=>11+mod(c.ab.dex),sk:['Discrétion','Perception','Tromperie','Acrobaties','Escamotage'],exp:['Discrétion'],
  arm:"Armures légères, armes courantes, arbalète de poing, épée longue, rapière, épée courte, outils de voleur.",
  w:[['Rapière','dex','1d8'],['Arc court','dex','1d6'],['Dague de lancer','dex','1d4']],it:['Outils de voleur (expertise)','Armure de cuir','Cape sombre','Corde de 15 m','2 dagues de lancer'],gold:15,
  sum:"Spécialiste de la discrétion, des serrures et des coups bas. Énormes dégâts avec l'Attaque sournoise."}};

/* ---------- aptitudes de classe par niveau : [niveau, nom, description] ---------- */
const ASI="Augmentez une caractéristique de 2, ou deux caractéristiques de 1 (maximum 20).";
const asi=(...l)=>l.map(n=>[n,'Amélioration de caractéristiques',ASI]);
export const FEATS={
 'Barbare':[
  [1,'Rage',"Action bonus, 1 minute : avantage aux tests et JS de FOR, +2 aux dégâts au corps à corps avec la FOR (+3 au niv. 9, +4 au 16), résistance aux dégâts contondants, perforants et tranchants. Pas de sorts. Utilisations par repos long : 2 (3 au niv. 3, 4 au 6, 5 au 12, 6 au 17, illimité au 20)."],
  [1,'Défense sans armure',"Sans armure : CA = 10 + DEX + CON (bouclier permis)."],
  [2,'Attaque téméraire',"Au premier jet d'attaque du tour : avantage aux attaques de FOR au corps à corps, mais les attaques contre vous ont l'avantage jusqu'à votre prochain tour."],
  [2,'Sens du danger',"Avantage aux JS de DEX contre les effets que vous voyez (pièges, sorts), si vous n'êtes ni aveuglé, ni assourdi, ni neutralisé."],
  [3,'Voie du berserker : Frénésie',"Pendant la rage, une attaque au corps à corps en action bonus à chaque tour. À la fin de la rage : un niveau d'épuisement."],
  ...asi(4,8,12,16,19),
  [5,'Attaque supplémentaire',"Deux attaques au lieu d'une quand vous prenez l'action Attaquer."],
  [5,'Déplacement rapide',"+3 m de vitesse sans armure lourde."],
  [6,'Berserker : Rage aveugle',"Impossible d'être charmé ou effrayé pendant la rage."],
  [7,'Instinct sauvage',"Avantage à l'initiative ; surpris, vous pouvez agir si vous entrez en rage."],
  [9,'Critique brutal',"Un dé de dégâts de l'arme en plus sur un critique au corps à corps (2 dés au niv. 13, 3 au 17)."],
  [10,'Berserker : Présence intimidante',"Action : une créature à 9 m, JS SAG (DD 8 + maîtrise + CHA) ou effrayée."],
  [11,'Rage implacable',"En rage, tombé à 0 PV : JS CON DD 10 (+5 à chaque fois) pour rester à 1 PV."],
  [14,'Berserker : Représailles',"Blessé par une créature à 1,5 m : réaction pour l'attaquer au corps à corps."],
  [15,'Rage persistante',"La rage ne se termine que si vous tombez inconscient ou le décidez."],
  [18,'Puissance indomptable',"Si un test de FOR fait moins que votre valeur de FOR, utilisez la valeur."],
  [20,'Champion primitif',"+4 FOR et +4 CON (maximum 24)."]],
 'Barde':[
  [1,'Incantation',"Sorts de barde, caractéristique CHA. Focaliseur : instrument de musique."],
  [1,'Inspiration bardique',"Action bonus : un allié à 18 m gagne un dé (d6 ; d8 au niv. 5, d10 au 10, d12 au 15) à ajouter à un jet d'attaque, de caractéristique ou de sauvegarde dans les 10 minutes. Utilisations = modificateur de CHA par repos long."],
  [2,'Touche-à-tout',"Ajoutez la moitié du bonus de maîtrise aux tests de caractéristique où vous n'êtes pas maîtrisé."],
  [2,'Chant reposant',"Au repos court, les alliés qui dépensent des dés de vie récupèrent 1d6 PV de plus (d8 au niv. 9, d10 au 13, d12 au 17)."],
  [3,'Collège du savoir',"Maîtrise de 3 compétences au choix. Mots cinglants : réaction, dépensez une Inspiration pour retirer le dé à l'attaque, au test ou aux dégâts d'un ennemi."],
  [3,'Expertise',"Doublez le bonus de maîtrise pour 2 compétences (2 de plus au niv. 10)."],
  ...asi(4,8,12,16,19),
  [5,"Source d'inspiration","Les Inspirations bardiques reviennent aussi au repos court."],
  [6,'Contre-charme',"Action : vous et vos alliés à 9 m avez l'avantage contre la peur et le charme jusqu'à la fin de votre prochain tour."],
  [6,'Savoir : Secrets magiques supplémentaires',"Apprenez 2 sorts de n'importe quelle classe."],
  [10,'Secrets magiques',"Apprenez 2 sorts de n'importe quelle classe (encore 2 aux niv. 14 et 18)."],
  [14,'Savoir : Compétence hors pair',"Dépensez une Inspiration pour l'ajouter à votre propre test de caractéristique."],
  [20,'Inspiration supérieure',"À l'initiative, si vous n'avez plus d'Inspiration, vous en récupérez une."]],
 'Clerc':[
  [1,'Incantation',"Sorts de clerc préparés chaque jour (SAG + niveau), caractéristique SAG. Focaliseur : symbole sacré."],
  [1,'Domaine de la Vie',"Maîtrise des armures lourdes. Disciple de la vie : vos sorts de soin rendent en plus 2 + niveau du sort PV. Sorts de domaine toujours préparés : Bénédiction, Soins (niv. 1) ; Restauration partielle, Arme spirituelle (3) ; Lueur d'espoir, Revigorer (5) ; Gardien de la foi, Liberté de mouvement (7) ; Soins de groupe, Rappel à la vie (9)."],
  [2,'Conduit divin',"1 fois par repos court (2 au niv. 6, 3 au 18). Renvoi des morts-vivants : les morts-vivants à 9 m font un JS SAG ou fuient 1 minute. Préserver la vie : répartissez 5 × niveau PV entre les créatures à 9 m (jusqu'à la moitié de leurs PV max)."],
  ...asi(4,8,12,16,19),
  [5,'Destruction des morts-vivants',"Le Renvoi détruit les morts-vivants de FP 1/2 ou moins (FP 1 au niv. 8, 2 au 11, 3 au 14, 4 au 17)."],
  [6,'Vie : Guérisseur béni',"Quand vous soignez une autre créature avec un sort, vous récupérez 2 + niveau du sort PV."],
  [8,'Vie : Frappe divine',"Une fois par tour, +1d8 dégâts radiants avec une arme (2d8 au niv. 14)."],
  [10,'Intervention divine',"Action : implorez votre dieu ; réussite si le d100 fait au plus votre niveau. Réussi : 7 jours d'attente."],
  [17,'Vie : Guérison suprême',"Vos dés de soin donnent toujours leur maximum."],
  [20,'Intervention divine améliorée',"L'Intervention divine réussit toujours."]],
 'Druide':[
  [1,'Druidique',"Langue secrète des druides."],
  [1,'Incantation',"Sorts de druide préparés chaque jour (SAG + niveau), caractéristique SAG. Focaliseur druidique."],
  [2,'Forme sauvage',"Action : prenez la forme d'une bête déjà vue, 2 fois par repos court, pendant la moitié de votre niveau en heures. FP 1/4 sans vol ni nage ; FP 1/2 sans vol au niv. 4 ; FP 1 au niv. 8. Vous gardez votre esprit mais prenez les PV et caractéristiques physiques de la bête."],
  [2,'Cercle de la terre',"Un sort mineur de druide en plus. Récupération naturelle : au repos court, récupérez des emplacements de sorts pour un total égal à la moitié de votre niveau (1 fois par repos long)."],
  [3,'Sorts de cercle',"Des sorts liés à votre terrain (forêt, marais, montagne…) sont toujours préparés."],
  ...asi(4,8,12,16,19),
  [6,'Terre : Traversée des terrains',"Le terrain difficile non magique ne vous ralentit pas ; avantage contre les plantes magiques qui entravent."],
  [10,'Terre : Protection de la nature',"Immunité au poison et aux maladies ; ni charmé ni effrayé par les élémentaires et les fées."],
  [14,'Terre : Sanctuaire naturel',"Les bêtes et les plantes doivent réussir un JS SAG pour vous attaquer."],
  [18,'Jeunesse éternelle et Incantation bestiale',"Vous vieillissez 10 fois moins vite ; vous pouvez lancer des sorts en Forme sauvage."],
  [20,'Archidruide',"Forme sauvage illimitée ; pas de composantes verbales ni somatiques."]],
 'Ensorceleur':[
  [1,'Incantation',"Sorts d'ensorceleur connus, caractéristique CHA. Focaliseur arcanique."],
  [1,'Lignée draconique',"Ancêtre dragon (type de dégâts associé). Résistance draconique : +1 PV par niveau ; sans armure, CA = 13 + DEX."],
  [2,'Source de magie',"Points de sorcellerie = niveau, récupérés au repos long. Magie flexible : convertissez des points en emplacements de sorts et inversement."],
  [3,'Métamagie',"2 options (une de plus aux niv. 10 et 17) : Sort prudent, Sort distant, Sort renforcé, Sort étendu, Sort intensifié, Sort accéléré (action bonus), Sort subtil, Sort jumeau."],
  ...asi(4,8,12,16,19),
  [6,'Draconique : Affinité élémentaire',"Ajoutez le CHA aux dégâts des sorts de l'élément de votre ancêtre ; 1 point de sorcellerie pour y gagner la résistance 1 h."],
  [14,'Draconique : Ailes de dragon',"Action bonus : des ailes vous donnent une vitesse de vol égale à votre vitesse."],
  [18,'Draconique : Présence draconique',"5 points : aura de 18 m de crainte ou de fascination (JS SAG), 1 minute."],
  [20,'Restauration ensorcelée',"Récupérez 4 points de sorcellerie à chaque repos court."]],
 'Guerrier':[
  [1,'Style de combat',"Au choix : Archerie (+2 attaque à distance), Défense (+1 CA en armure), Duel (+2 dégâts à une main), Arme à deux mains (relancer 1 et 2 aux dégâts), Protection (désavantage à un ennemi qui attaque un allié proche), Combat à deux armes."],
  [1,'Second souffle',"Action bonus : récupérez 1d10 + niveau PV, une fois par repos court."],
  [2,"Fougue","Une action supplémentaire pendant votre tour, une fois par repos court (deux fois au niv. 17)."],
  [3,'Champion : Critique amélioré',"Vos attaques avec une arme sont critiques sur 19 ou 20."],
  ...asi(4,6,8,12,14,16,19),
  [5,'Attaque supplémentaire',"Deux attaques par action Attaquer (trois au niv. 11, quatre au 20)."],
  [7,'Champion : Athlète remarquable',"+ la moitié du bonus de maîtrise aux tests de FOR, DEX et CON non maîtrisés ; saut en longueur allongé."],
  [9,'Indomptable',"Relancez un jet de sauvegarde raté, une fois par repos long (2 fois au niv. 13, 3 au 17)."],
  [10,'Champion : Style de combat supplémentaire',"Un deuxième style de combat."],
  [15,'Champion : Critique supérieur',"Critique sur 18, 19 ou 20."],
  [18,'Champion : Survivant',"Au début de votre tour, si vous avez moins de la moitié de vos PV (mais plus de 0), récupérez 5 + CON PV."]],
 'Magicien':[
  [1,'Incantation',"Grimoire de 6 sorts (+2 par niveau ; on peut en recopier d'autres). Sorts préparés chaque jour : INT + niveau. Caractéristique INT. Rituels possibles depuis le grimoire."],
  [1,'Restauration arcanique',"Une fois par jour, au repos court, récupérez des emplacements pour un total égal à la moitié de votre niveau (niveau 6 maximum)."],
  [2,'École d\'évocation',"Savant en évocation : recopier ces sorts coûte moitié moins. Façonner les sorts : des alliés réussissent automatiquement leur JS contre vos évocations et ne subissent aucun dégât."],
  ...asi(4,8,12,16,19),
  [6,'Évocation : Sort mineur puissant',"Une cible qui réussit son JS contre votre sort mineur subit quand même la moitié des dégâts."],
  [10,'Évocation : Évocation renforcée',"Ajoutez l'INT aux dégâts de vos sorts d'évocation."],
  [14,'Évocation : Surcharge',"Les dégâts d'un sort de niveau 1 à 5 sont au maximum ; les fois suivantes avant un repos long, vous subissez des dégâts nécrotiques."],
  [18,'Maîtrise des sorts',"Un sort de niveau 1 et un de niveau 2 se lancent sans emplacement."],
  [20,'Sorts de prédilection',"Deux sorts de niveau 3 lancés une fois chacun sans emplacement par repos court."]],
 'Moine':[
  [1,'Défense sans armure',"Sans armure ni bouclier : CA = 10 + DEX + SAG."],
  [1,'Arts martiaux',"DEX pour les attaques à mains nues et les armes de moine ; dé d'arts martiaux d4 (d6 au niv. 5, d8 au 11, d10 au 17) ; une attaque à mains nues en action bonus après l'action Attaquer."],
  [2,'Ki',"Points de ki = niveau, récupérés au repos court. Déluge de coups (1 ki : deux attaques à mains nues en action bonus), Défense patiente (1 ki : Esquiver en action bonus), Déplacement aérien (1 ki : Foncer ou Se désengager en action bonus, saut doublé). DD du ki : 8 + maîtrise + SAG."],
  [2,'Déplacement sans armure',"+3 m de vitesse (augmente avec le niveau ; au niv. 9, courir sur les murs et l'eau)."],
  [3,'Main ouverte : Technique de la main ouverte',"Quand le Déluge de coups touche : la cible tombe à terre (JS DEX), est repoussée de 4,5 m (JS FOR) ou ne peut plus réagir."],
  [3,'Parade de projectiles',"Réaction : réduisez les dégâts d'un projectile de 1d10 + DEX + niveau ; à 0, attrapez-le et renvoyez-le pour 1 ki."],
  ...asi(4,8,12,16,19),
  [4,'Chute ralentie',"Réaction : réduisez les dégâts de chute de 5 × niveau."],
  [5,'Attaque supplémentaire',"Deux attaques par action Attaquer."],
  [5,'Frappe étourdissante',"1 ki quand vous touchez : la cible fait un JS CON ou est étourdie jusqu'à la fin de votre prochain tour."],
  [6,'Frappes de ki',"Vos coups à mains nues sont magiques."],
  [6,'Main ouverte : Plénitude',"Action : récupérez 3 × niveau PV, une fois par repos long."],
  [7,'Dérobade',"JS DEX pour moitié dégâts : aucun dégât si réussi, moitié si raté."],
  [7,"Tranquillité d'esprit","Action : mettez fin à un effet de charme ou de peur sur vous."],
  [10,'Pureté du corps',"Immunité aux maladies et au poison."],
  [11,'Main ouverte : Tranquillité',"Après un repos long, effet de Sanctuaire jusqu'au prochain repos long."],
  [13,'Langage du soleil et de la lune',"Vous comprenez toutes les langues parlées et tous vous comprennent."],
  [14,'Âme de diamant',"Maîtrise de tous les jets de sauvegarde ; 1 ki pour relancer un JS raté."],
  [15,'Jeunesse éternelle',"Vous ne souffrez plus de la vieillesse et n'avez plus besoin de manger ni de boire."],
  [17,'Main ouverte : Paume vibratoire',"3 ki : des vibrations mortelles ; plus tard, la cible fait un JS CON ou tombe à 0 PV (sinon 10d10 nécrotiques)."],
  [18,'Corps vide',"4 ki : invisible 1 minute avec résistance à tout sauf force ; 8 ki : Projection astrale."],
  [20,"Perfection de l'être","À l'initiative, sans ki, vous en récupérez 4."]],
 'Occultiste':[
  [1,'Protecteur Fiélon',"Bénédiction du ténébreux : quand vous réduisez une créature hostile à 0 PV, gagnez CHA + niveau PV temporaires."],
  [1,'Magie de pacte',"Sorts d'occultiste connus, caractéristique CHA. Peu d'emplacements, tous du même niveau (le plus haut possible), récupérés à chaque repos court ou long."],
  [2,'Manifestations occultes',"2 pouvoirs permanents au choix (3 au niv. 5, 4 au 7, 5 au 9, 6 au 12, 7 au 15, 8 au 18). Exemples : Décharge déchirante (+CHA aux dégâts de Décharge occulte), Armure d'ombres (Armure de mage à volonté), Vision du diable (voir dans les ténèbres magiques), Masque aux mille visages."],
  [3,'Faveur de pacte',"Pacte de la chaîne (familier spécial), de la lame (arme magique invoquée) ou du grimoire (3 sorts mineurs de n'importe quelle classe)."],
  ...asi(4,8,12,16,19),
  [6,'Fiélon : Chance du ténébreux',"Ajoutez 1d10 à un test de caractéristique ou de sauvegarde, une fois par repos court."],
  [10,'Fiélon : Résistance fiélonne',"Au repos court, choisissez un type de dégâts : vous y résistez."],
  [11,'Arcanum mystique',"Un sort de niveau 6 lancé une fois par repos long sans emplacement (niveau 7 au niv. 13, 8 au 15, 9 au 17)."],
  [14,"Fiélon : Traversée de l'enfer","Quand vous touchez, la cible est projetée dans les plans inférieurs jusqu'à votre prochain tour (10d10 psychiques si non fiélon)."],
  [20,"Maître de l'occulte","Une minute de supplique : récupérez tous vos emplacements de pacte, une fois par repos long."]],
 'Paladin':[
  [1,'Sens divin',"Action : détectez célestes, fiélons et morts-vivants à 18 m. 1 + CHA fois par repos long."],
  [1,'Imposition des mains',"Réserve de soins de 5 × niveau PV par repos long ; 5 PV de la réserve guérissent aussi une maladie ou un poison."],
  [2,'Style de combat',"Défense (+1 CA), Duel (+2 dégâts à une main), Arme à deux mains ou Protection."],
  [2,'Incantation',"Sorts de paladin préparés (CHA + moitié du niveau), caractéristique CHA."],
  [2,'Châtiment divin',"Quand vous touchez au corps à corps, dépensez un emplacement : +2d8 dégâts radiants, +1d8 par niveau d'emplacement au-delà du 1er (max 5d8), +1d8 contre morts-vivants et fiélons."],
  [3,'Santé divine',"Immunité aux maladies."],
  [3,'Serment de dévotion',"Conduit divin (1 par repos court) : Arme sacrée (+CHA aux attaques et lumière, 1 minute) ou Renvoi de l'impie (fiélons et morts-vivants fuient). Sorts de serment : Protection contre le mal et le bien, Sanctuaire (3) ; Restauration partielle, Zone de vérité (5) ; Lueur d'espoir, Dissipation de la magie (9) ; Liberté de mouvement, Gardien de la foi (13) ; Communion, Colonne de flamme (17)."],
  ...asi(4,8,12,16,19),
  [5,'Attaque supplémentaire',"Deux attaques par action Attaquer."],
  [6,'Aura de protection',"Vous et vos alliés à 3 m ajoutez votre CHA à tous vos jets de sauvegarde (9 m au niv. 18)."],
  [7,'Dévotion : Aura de dévotion',"Vous et vos alliés à 3 m ne pouvez pas être charmés."],
  [10,'Aura de courage',"Vous et vos alliés à 3 m ne pouvez pas être effrayés."],
  [11,'Châtiment divin amélioré',"Chaque coup au corps à corps inflige +1d8 radiants."],
  [14,'Contact purifiant',"Action : mettez fin à un sort sur vous ou un allié consentant, CHA fois par repos long."],
  [15,"Dévotion : Pureté d'esprit","Effet permanent de Protection contre le mal et le bien."],
  [20,'Dévotion : Nimbe sacré',"Action, 1 minute : lumière qui inflige 10 radiants aux ennemis proches, avantage aux JS contre les sorts des fiélons et morts-vivants."]],
 'Rôdeur':[
  [1,'Ennemi juré',"Un type de créature (ex. morts-vivants) : avantage pour le pister et se souvenir d'informations sur lui, une langue de plus (un autre ennemi aux niv. 6 et 14)."],
  [1,'Explorateur-né',"Un terrain de prédilection (ex. marais) : on ne s'y perd pas, voyage rapide et discret, toujours vigilant, nourriture trouvée en double (un autre terrain aux niv. 6 et 10)."],
  [2,'Style de combat',"Archerie (+2 à distance), Défense (+1 CA), Duel (+2 dégâts) ou Combat à deux armes."],
  [2,'Incantation',"Sorts de rôdeur connus, caractéristique SAG."],
  [3,'Chasseur : Proie du chasseur',"Au choix : Tueur de colosses (+1d8 une fois par tour contre une cible blessée), Tueur de géants (réaction contre une grande créature qui vous attaque) ou Briseur de hordes (une attaque de plus contre une créature voisine)."],
  [3,'Vigilance primitive',"Dépensez un emplacement pour sentir certains types de créatures à 1,5 km."],
  ...asi(4,8,12,16,19),
  [5,'Attaque supplémentaire',"Deux attaques par action Attaquer."],
  [7,'Chasseur : Tactiques défensives',"Au choix : Échapper à la horde, Défense contre les attaques multiples ou Volonté d'acier."],
  [8,'Traversée des terrains',"Le terrain difficile non magique ne vous ralentit pas."],
  [10,'Camouflage naturel',"1 minute de préparation : +10 en Discrétion tant que vous restez immobile."],
  [11,'Chasseur : Attaque multiple',"Volée (une attaque à distance contre chaque créature dans un rayon de 3 m) ou Attaque tourbillonnante (contre chaque créature à portée)."],
  [14,'Disparition',"Se cacher en action bonus ; impossible à pister par des moyens non magiques."],
  [15,'Chasseur : Défense supérieure',"Au choix : Dérobade, Riposte ou Esquive instinctive."],
  [18,'Sens sauvages',"Vous percevez les créatures invisibles à 9 m."],
  [20,"Tueur d'ennemis","Une fois par tour, ajoutez votre SAG à l'attaque ou aux dégâts contre un ennemi juré."]],
 'Roublard':[
  [1,'Expertise',"Doublez le bonus de maîtrise pour 2 compétences ou outils (2 de plus au niv. 6)."],
  [1,'Attaque sournoise',"Une fois par tour, dégâts en plus avec une arme de finesse ou à distance si vous avez l'avantage, ou si un allié est à côté de la cible : 1d6 au niv. 1, +1d6 tous les deux niveaux (10d6 au niv. 19)."],
  [1,'Jargon des voleurs',"Langage secret des bas-fonds."],
  [2,'Ruse',"Action bonus : Foncer, Se désengager ou Se cacher."],
  [3,'Voleur : Mains lestes et Monte-en-l\'air',"Ruse permet aussi Escamotage, outils de voleur ou Utiliser un objet. Escalade sans ralentir, saut allongé de DEX × 30 cm."],
  ...asi(4,8,10,12,16,19),
  [5,'Esquive instinctive',"Réaction : divisez par deux les dégâts d'une attaque que vous voyez."],
  [7,'Dérobade',"JS DEX pour moitié dégâts : aucun dégât si réussi, moitié si raté."],
  [9,'Voleur : Discrétion suprême',"Avantage en Discrétion si vous ne bougez que de la moitié de votre vitesse."],
  [11,'Talent fiable',"Sur un test maîtrisé, un 9 ou moins au d20 compte comme 10."],
  [13,"Voleur : Utilisation d'objets magiques","Vous ignorez les restrictions de classe, de race et de niveau des objets magiques."],
  [14,'Perception aveugle',"Vous savez où sont les créatures cachées ou invisibles à 3 m."],
  [15,'Esprit fuyant',"Maîtrise des JS de SAG."],
  [17,'Voleur : Réflexes de voleur',"Deux tours au premier round de combat."],
  [18,'Insaisissable',"Aucune attaque contre vous n'a l'avantage tant que vous n'êtes pas neutralisé."],
  [20,'Coup de chance',"Transformez un échec en réussite, ou un raté en 20 au test, une fois par repos court."]]};

/* sorts mineurs connus / sorts connus par niveau (index = niveau - 1) */
const R20=a=>Array.from({length:20},(_,i)=>a(i+1));
export const CANTRIPS={Barde:R20(l=>l<4?2:l<10?3:4),Clerc:R20(l=>l<4?3:l<10?4:5),Druide:R20(l=>l<4?2:l<10?3:4),Ensorceleur:R20(l=>l<4?4:l<10?5:6),Magicien:R20(l=>l<4?3:l<10?4:5),Occultiste:R20(l=>l<4?2:l<10?3:4)};
export const KNOWN={Barde:[4,5,6,7,8,9,10,11,12,14,15,15,16,18,19,19,20,22,22,22],Ensorceleur:[2,3,4,5,6,7,8,9,10,11,12,12,13,13,14,14,15,15,15,15],Occultiste:[2,3,4,5,6,7,8,9,10,10,11,11,12,12,13,13,14,14,15,15],'Rôdeur':[0,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11]};

/* emplacements : lanceurs complets ; demi-lanceurs = lanceur complet de la moitié du niveau ; pacte = occultiste */
export const FULL=[[2],[3],[4,2],[4,3],[4,3,2],[4,3,3],[4,3,3,1],[4,3,3,2],[4,3,3,3,1],[4,3,3,3,2],[4,3,3,3,2,1],[4,3,3,3,2,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1,1],[4,3,3,3,3,1,1,1,1],[4,3,3,3,3,2,1,1,1],[4,3,3,3,3,2,2,1,1]];
export function slotMax(c){const K=CLASSES[c.cls];const t=K&&K.cast&&K.cast.t;const l=Math.max(1,Math.min(20,+c.lvl||1));
  if(t==='full')return FULL[l-1];
  if(t==='half')return l<2?[]:FULL[Math.ceil(l/2)-1].slice(0,5);
  if(t==='pact'){const n=l<2?1:l<11?2:l<17?3:4,lv=Math.min(5,Math.ceil(l/2));const a=Array(lv).fill(0);a[lv-1]=n;return a}
  return []}
export const maxSpellLvl=c=>{const s=slotMax(c);return s.length};

/* ---------- sorts (sélection du SRD 5.1) ----------
 n nom, l niveau (0 = sort mineur), e école, t temps d'incantation, p portée, d durée, c concentration, r rituel,
 k classes : B barde, C clerc, D druide, E ensorceleur, M magicien, O occultiste, P paladin, R rôdeur ; x effet */
const S=(n,l,e,t,p,d,k,x,f='')=>({n,l,e,t,p,d,k,x,c:f.includes('c'),r:f.includes('r')});
const A='1 action',BA='1 action bonus',RE='1 réaction',I='instantanée',M1='1 minute',H1='1 heure';
export const SPELLS=[
 S('Aspersion acide',0,'Invocation',A,'18 m',I,'EM',"Une ou deux créatures voisines : JS DEX ou 1d6 acide. Dégâts accrus aux niv. 5, 11 et 17 (comme tous les sorts mineurs de dégâts)."),
 S('Assistance',0,'Divination',A,'contact',M1,'CD',"La cible ajoute 1d4 à un test de caractéristique de son choix.",'c'),
 S('Bouffée de poison',0,'Invocation',A,'3 m',I,'DEMO',"JS CON ou 1d12 poison."),
 S('Contact glacial',0,'Nécromancie',A,'36 m','1 round','EMO',"Attaque de sort à distance : 1d8 nécrotiques, la cible ne peut pas récupérer de PV jusqu'à votre prochain tour."),
 S('Coup au but',0,'Divination',A,'9 m','1 round','BEMO',"Avantage à votre première attaque contre la cible au prochain tour.",'c'),
 S('Décharge occulte',0,'Évocation',A,'36 m',I,'O',"Attaque de sort à distance : 1d10 force. Deux rayons au niv. 5, trois au 11, quatre au 17."),
 S('Druidisme',0,'Transmutation',A,'9 m',I,'D',"Petits effets naturels : prédire la météo, faire éclore une fleur, allumer une bougie."),
 S('Flamme sacrée',0,'Évocation',A,'18 m',I,'C',"JS DEX ou 1d8 radiants. Ignore les abris."),
 S('Gourdin magique',0,'Transmutation',BA,'contact',M1,'D',"Votre bâton ou gourdin utilise votre SAG et inflige 1d8."),
 S('Illusion mineure',0,'Illusion',A,'9 m',M1,'BEMO',"Un son ou une image immobile (cube de 1,5 m). Test d'Investigation pour la percer."),
 S('Lumière',0,'Évocation',A,'contact',H1,'BCEM',"Un objet émet une vive lumière sur 6 m."),
 S('Lumières dansantes',0,'Évocation',A,'36 m',M1,'BEM',"Jusqu'à quatre lumières flottantes que vous déplacez.",'c'),
 S('Main de mage',0,'Invocation',A,'9 m',M1,'BEMO',"Une main spectrale manipule un objet (5 kg max), ouvre une porte, verse une fiole."),
 S('Message',0,'Transmutation',A,'36 m','1 round','BEM',"Chuchotez un message à une créature, qui peut répondre."),
 S('Moquerie cruelle',0,'Enchantement',A,'18 m',I,'B',"Une insulte magique : JS SAG ou 1d4 psychiques et désavantage à sa prochaine attaque."),
 S('Poigne électrique',0,'Évocation',A,'contact',I,'EM',"Attaque de sort au corps à corps (avantage contre armure de métal) : 1d8 foudre, la cible ne peut pas réagir."),
 S('Prestidigitation',0,'Transmutation',A,'3 m',H1,'BEMO',"Petits tours : nettoyer, chauffer, parfumer, étincelles, petit objet illusoire."),
 S('Produire une flamme',0,'Invocation',A,'personnelle','10 minutes','D',"Une flamme dans la main : éclaire, ou se lance (attaque de sort à 9 m, 1d8 feu)."),
 S('Rayon de givre',0,'Évocation',A,'18 m',I,'EM',"Attaque de sort à distance : 1d8 froid et vitesse -3 m."),
 S('Réparation',0,'Transmutation','1 minute','contact',I,'BCDEM',"Répare une cassure ou une déchirure."),
 S('Résistance',0,'Abjuration',A,'contact',M1,'CD',"La cible ajoute 1d4 à un jet de sauvegarde.",'c'),
 S('Stabilisation',0,'Nécromancie',A,'contact',I,'C',"Une créature à 0 PV devient stable."),
 S('Thaumaturgie',0,'Transmutation',A,'9 m',M1,'C',"Voix tonitruante, flammes qui vacillent, sol qui tremble, portes qui claquent."),
 S('Trait de feu',0,'Évocation',A,'36 m',I,'EM',"Attaque de sort à distance : 1d10 feu ; enflamme les objets."),
 // niveau 1
 S('Alarme',1,'Abjuration','1 minute','9 m','8 heures','MR',"Une alarme sonore ou mentale si une créature entre dans la zone.",'r'),
 S('Amitié avec les animaux',1,'Enchantement',A,'9 m','24 heures','BDR',"Une bête (INT 3 ou moins) : JS SAG ou charmée."),
 S('Armure de mage',1,'Abjuration',A,'contact','8 heures','EM',"Sans armure, la CA devient 13 + DEX."),
 S('Baies nourricières',1,'Transmutation',A,'contact',I,'DR',"10 baies : chacune nourrit une journée et rend 1 PV."),
 S('Bénédiction',1,'Enchantement',A,'9 m',M1,'CP',"Trois créatures ajoutent 1d4 à leurs attaques et sauvegardes.",'c'),
 S('Blessure',1,'Nécromancie',A,'contact',I,'C',"Attaque de sort au corps à corps : 3d10 nécrotiques (+1d10 par niveau d'emplacement)."),
 S('Bouclier',1,'Abjuration',RE,'personnelle','1 round','EM',"+5 CA jusqu'à votre prochain tour, Projectile magique sans effet."),
 S('Bouclier de la foi',1,'Abjuration',BA,'18 m','10 minutes','CP',"+2 CA à une créature.",'c'),
 S('Charme-personne',1,'Enchantement',A,'9 m',H1,'BDEMO',"Un humanoïde : JS SAG (avantage si combat) ou il vous considère comme un ami."),
 S('Compréhension des langues',1,'Divination',A,'personnelle',H1,'BEMO',"Vous comprenez toute langue parlée ou écrite.",'r'),
 S('Déguisement',1,'Illusion',A,'personnelle',H1,'BEM',"Changez votre apparence (illusion)."),
 S('Détection de la magie',1,'Divination',A,'personnelle','10 minutes','BCDMPR',"Sentez la magie à 9 m et son école.",'cr'),
 S('Détection du mal et du bien',1,'Divination',A,'personnelle','10 minutes','CP',"Sentez aberrations, célestes, élémentaires, fées, fiélons et morts-vivants à 9 m.",'c'),
 S('Éclair traçant',1,'Évocation',A,'36 m','1 round','C',"Attaque de sort à distance : 4d6 radiants, et la prochaine attaque contre la cible a l'avantage."),
 S('Enchevêtrement',1,'Invocation',A,'27 m',M1,'D',"Carré de 6 m de plantes : JS FOR ou entravé.",'c'),
 S('Faveur divine',1,'Évocation',BA,'personnelle',M1,'P',"+1d4 radiants à vos attaques avec une arme.",'c'),
 S('Fléau',1,'Enchantement',A,'9 m',M1,'BC',"Trois créatures : JS CHA ou -1d4 à leurs attaques et sauvegardes.",'c'),
 S('Fou rire',1,'Enchantement',A,'9 m',M1,'BM',"JS SAG ou la cible tombe à terre, prise de fou rire, neutralisée.",'c'),
 S('Feuille morte',1,'Transmutation',RE,'18 m',M1,'BEM',"Jusqu'à cinq créatures qui tombent descendent doucement."),
 S('Graisse',1,'Invocation',A,'18 m',M1,'M',"Carré de 3 m glissant : JS DEX ou à terre."),
 S('Grande foulée',1,'Transmutation',A,'contact',H1,'BDMR',"+3 m de vitesse."),
 S('Héroïsme',1,'Enchantement',A,'contact',M1,'BP',"Immunité à la peur et PV temporaires = votre modificateur d'incantation chaque tour.",'c'),
 S('Image silencieuse',1,'Illusion',A,'18 m','10 minutes','BEM',"Image d'un objet ou d'une créature (cube de 4,5 m), sans son.",'c'),
 S('Injonction',1,'Enchantement',A,'18 m','1 round','CP',"Un ordre d'un mot (fuis, tombe, lâche…) : JS SAG ou obéit."),
 S('Mains brûlantes',1,'Évocation',A,'personnelle (cône 4,5 m)',I,'EM',"JS DEX : 3d6 feu, moitié si réussi."),
 S('Mot de guérison',1,'Évocation',BA,'18 m',I,'BCD',"Une créature récupère 1d4 + modificateur d'incantation PV (+1d4 par niveau d'emplacement)."),
 S('Nappe de brouillard',1,'Invocation',A,'36 m',H1,'DEMR',"Sphère de brouillard de 6 m de rayon : zone fortement obscurcie.",'c'),
 S('Projectile magique',1,'Évocation',A,'36 m',I,'EM',"Trois fléchettes qui touchent toujours, 1d4+1 force chacune (+1 fléchette par niveau d'emplacement)."),
 S('Protection contre le mal et le bien',1,'Abjuration',A,'contact','10 minutes','CMOP',"Contre aberrations, célestes, élémentaires, fées, fiélons et morts-vivants : désavantage à leurs attaques, pas de charme ni de peur.",'c'),
 S('Repli expéditif',1,'Transmutation',BA,'personnelle','10 minutes','EMO',"Foncer en action bonus à chaque tour.",'c'),
 S('Sanctuaire',1,'Abjuration',BA,'9 m',M1,'C',"Qui veut attaquer la cible doit réussir un JS SAG ou choisir une autre cible."),
 S('Soins',1,'Évocation',A,'contact',I,'BCDPR',"Une créature récupère 1d8 + modificateur d'incantation PV (+1d8 par niveau d'emplacement)."),
 S('Sommeil',1,'Enchantement',A,'27 m',M1,'BEM',"5d8 PV de créatures s'endorment, des plus faibles aux plus fortes (+2d8 par niveau d'emplacement)."),
 S('Vague tonnante',1,'Évocation',A,'personnelle (cube 4,5 m)',I,'BDEM',"JS CON : 2d8 tonnerre et repoussé de 3 m ; moitié si réussi."),
 S('Lueurs féeriques',1,'Évocation',A,'18 m',M1,'BD',"Cube de 6 m : JS DEX ou les cibles brillent ; avantage contre elles, plus d'invisibilité.",'c'),
 // niveau 2
 S('Aide',2,'Abjuration',A,'9 m','8 heures','CP',"Trois créatures : +5 PV max et PV actuels."),
 S('Amélioration de caractéristique',2,'Transmutation',A,'contact',H1,'BCDE',"Avantage aux tests d'une caractéristique (ou autre bénéfice selon le choix).",'c'),
 S('Arme magique',2,'Transmutation',BA,'contact',H1,'MP',"Une arme devient magique : +1 à l'attaque et aux dégâts.",'c'),
 S('Arme spirituelle',2,'Évocation',BA,'18 m',M1,'C',"Arme spectrale : attaque de sort en action bonus, 1d8 + mod. de force."),
 S('Augure',2,'Divination','1 minute','personnelle',I,'C',"Présage pour une action dans les 30 minutes : bonheur, malheur, les deux ou rien.",'r'),
 S('Cécité/Surdité',2,'Nécromancie',A,'9 m',M1,'BCEM',"JS CON ou aveuglé ou assourdi."),
 S('Détection des pensées',2,'Divination',A,'personnelle',M1,'BEM',"Lisez les pensées de surface ; sondez plus loin (JS SAG).",'c'),
 S('Flou',2,'Illusion',A,'personnelle',M1,'EM',"Désavantage aux attaques contre vous.",'c'),
 S('Fracassement',2,'Évocation',A,'18 m',I,'BEMO',"Sphère de 3 m : JS CON, 3d8 tonnerre, moitié si réussi."),
 S('Immobilisation de personne',2,'Enchantement',A,'18 m',M1,'BCDEMO',"Un humanoïde : JS SAG ou paralysé ; nouveau JS à chaque tour.",'c'),
 S('Image miroir',2,'Illusion',A,'personnelle',M1,'EMO',"Trois doubles illusoires détournent les attaques."),
 S('Invisibilité',2,'Illusion',A,'contact',H1,'BEMO',"Une créature devient invisible jusqu'à ce qu'elle attaque ou lance un sort.",'c'),
 S('Lévitation',2,'Transmutation',A,'18 m','10 minutes','EM',"Une créature ou un objet s'élève de 6 m.",'c'),
 S('Localisation d\'objet',2,'Divination',A,'personnelle','10 minutes','BCDMPR',"Sentez la direction d'un objet connu à 300 m.",'c'),
 S('Pas brumeux',2,'Invocation',BA,'personnelle',I,'EMO',"Téléportez-vous à 9 m."),
 S('Passage sans trace',2,'Abjuration',A,'personnelle',H1,'DR',"Vous et vos alliés gagnez +10 en Discrétion et ne laissez pas de traces.",'c'),
 S('Patte d\'araignée',2,'Transmutation',A,'contact',H1,'EMO',"Marcher sur les murs et au plafond.",'c'),
 S('Peau d\'écorce',2,'Transmutation',A,'contact',H1,'DR',"La CA ne peut pas être inférieure à 16.",'c'),
 S('Prière de guérison',2,'Évocation','10 minutes','9 m',I,'C',"Six créatures récupèrent 2d8 + modificateur d'incantation PV."),
 S('Rayon ardent',2,'Évocation',A,'36 m',I,'EM',"Trois rayons (attaques de sort), 2d6 feu chacun."),
 S('Restauration partielle',2,'Abjuration',A,'contact',I,'BCDPR',"Met fin à une maladie ou à un état : aveuglé, assourdi, paralysé ou empoisonné."),
 S('Silence',2,'Illusion',A,'36 m','10 minutes','BCR',"Sphère de 6 m de silence : pas de son, pas de sorts à composante verbale.",'cr'),
 S('Sphère de feu',2,'Invocation',A,'18 m',M1,'DM',"Boule de feu roulante : JS DEX, 2d6 feu.",'c'),
 S('Suggestion',2,'Enchantement',A,'9 m','8 heures','BEMO',"Suggérez une action raisonnable : JS SAG ou la cible la suit.",'c'),
 S('Ténèbres',2,'Évocation',A,'18 m','10 minutes','EMO',"Sphère de 4,5 m de ténèbres magiques.",'c'),
 S('Toile d\'araignée',2,'Invocation',A,'18 m',H1,'EM',"Cube de 6 m de toiles : JS DEX ou entravé.",'c'),
 S('Vision dans le noir',2,'Transmutation',A,'contact','8 heures','DMR',"La cible voit dans le noir à 18 m."),
 S('Zone de vérité',2,'Enchantement',A,'18 m','10 minutes','BCP',"Sphère de 4,5 m : JS CHA ou impossible de mentir délibérément."),
 S('Chauffer le métal',2,'Transmutation',A,'18 m',M1,'BD',"Un objet métallique brûle : 2d8 feu à qui le tient ou le porte.",'c'),
 // niveau 3
 S('Animation des morts',3,'Nécromancie','1 minute','3 m',I,'CM',"Crée un squelette ou un zombie qui vous obéit 24 heures."),
 S('Appel de la foudre',3,'Invocation',A,'36 m','10 minutes','D',"Un nuage d'orage : chaque tour, un éclair de 3d10 (JS DEX, moitié).",'c'),
 S('Boule de feu',3,'Évocation',A,'45 m',I,'EM',"Explosion de 6 m de rayon : JS DEX, 8d6 feu, moitié si réussi (+1d6 par niveau d'emplacement)."),
 S('Clairvoyance',3,'Divination','10 minutes','1,5 km','10 minutes','BCEM',"Un capteur invisible voit ou entend un lieu connu.",'c'),
 S('Clignotement',3,'Transmutation',A,'personnelle',M1,'EM',"À la fin de chaque tour, 50 % de chances de passer dans le plan éthéré."),
 S('Communication avec les morts',3,'Nécromancie',A,'3 m','10 minutes','BC',"Un cadavre répond à cinq questions."),
 S('Contresort',3,'Abjuration',RE,'18 m',I,'EMO',"Interrompez un sort de niveau 3 ou moins (au-delà : test de caractéristique DD 10 + niveau)."),
 S('Dissipation de la magie',3,'Abjuration',A,'36 m',I,'BCDEMOP',"Met fin aux sorts de niveau 3 ou moins sur une cible (au-delà : test DD 10 + niveau)."),
 S('Don des langues',3,'Divination',A,'contact',H1,'BEMO',"La cible comprend et parle toutes les langues."),
 S('Esprits gardiens',3,'Invocation',A,'personnelle (4,5 m)','10 minutes','C',"Les ennemis proches sont ralentis : JS SAG, 3d8 radiants ou nécrotiques, moitié si réussi.",'c'),
 S('Éclair',3,'Évocation',A,'personnelle (ligne 30 m)',I,'EM',"JS DEX : 8d6 foudre, moitié si réussi."),
 S('Forme gazeuse',3,'Transmutation',A,'contact',H1,'EMO',"La cible devient une brume volante.",'c'),
 S('Glyphe de garde',3,'Abjuration',H1,'contact','jusqu\'à dissipation','BCM',"Un piège magique : explosion (5d8) ou sort stocké."),
 S('Lenteur',3,'Transmutation',A,'36 m',M1,'EM',"Six créatures : JS SAG ou vitesse divisée par deux, -2 CA, une seule action ou action bonus.",'c'),
 S('Lever une malédiction',3,'Abjuration',A,'contact',I,'CMOP',"Met fin aux malédictions sur une créature ou un objet."),
 S('Lueur d\'espoir',3,'Abjuration',A,'9 m',M1,'C',"Avantage aux JS de SAG et contre la mort ; les soins sont au maximum.",'c'),
 S('Lumière du jour',3,'Évocation',A,'18 m',H1,'CDPR',"Sphère de 18 m de lumière du jour ; dissipe les ténèbres magiques de niveau 3 ou moins."),
 S('Motif hypnotique',3,'Illusion',A,'36 m',M1,'BEMO',"Cube de 9 m : JS SAG ou charmé et neutralisé.",'c'),
 S('Mot de guérison de groupe',3,'Évocation',BA,'18 m',I,'C',"Six créatures récupèrent 1d4 + modificateur d'incantation PV."),
 S('Nuage puant',3,'Invocation',A,'27 m',M1,'BEM',"Sphère de 6 m : JS CON ou perd son action, nauséeux.",'c'),
 S('Peur',3,'Illusion',A,'personnelle (cône 9 m)',M1,'BEMO',"JS SAG ou effrayé, lâche ce qu'il tient et fuit.",'c'),
 S('Protection contre l\'énergie',3,'Abjuration',A,'contact',H1,'CDEMPR',"Résistance à l'acide, au froid, au feu, à la foudre ou au tonnerre.",'c'),
 S('Rapidité',3,'Transmutation',A,'9 m',M1,'EM',"Vitesse doublée, +2 CA, avantage aux JS de DEX, une action de plus ; ensuite léthargie d'un tour.",'c'),
 S('Respiration aquatique',3,'Transmutation',A,'9 m','24 heures','DEMR',"Dix créatures respirent sous l'eau.",'r'),
 S('Revigorer',3,'Nécromancie',A,'contact',I,'CP',"Une créature morte depuis moins d'une minute revient à 1 PV (diamant de 300 po)."),
 S('Vol',3,'Transmutation',A,'contact','10 minutes','EMO',"Vitesse de vol de 18 m.",'c'),
 // niveau 4
 S('Bannissement',4,'Abjuration',A,'18 m',M1,'CEMOP',"JS CHA ou la cible est envoyée dans un autre plan.",'c'),
 S('Confusion',4,'Enchantement',A,'27 m',M1,'BDEM',"Sphère de 3 m : JS SAG ou comportement aléatoire.",'c'),
 S('Flétrissement',4,'Nécromancie',A,'9 m',I,'DEMO',"JS CON : 8d8 nécrotiques, moitié si réussi."),
 S('Gardien de la foi',4,'Invocation',A,'9 m','8 heures','CP',"Un gardien spectral inflige 20 radiants aux ennemis qui approchent (60 au total)."),
 S('Invisibilité supérieure',4,'Illusion',A,'contact',M1,'BEM',"La cible reste invisible même en attaquant.",'c'),
 S('Liberté de mouvement',4,'Abjuration',A,'contact',H1,'BCDR',"Ignore le terrain difficile, la paralysie et l'entrave magiques."),
 S('Mur de feu',4,'Évocation',A,'36 m',M1,'DEM',"Mur de flammes : JS DEX, 5d8 feu.",'c'),
 S('Peau de pierre',4,'Abjuration',A,'contact',H1,'DEMR',"Résistance aux dégâts non magiques contondants, perforants et tranchants.",'c'),
 S('Polymorphie',4,'Transmutation',A,'18 m',H1,'BDEM',"JS SAG ou la créature devient une bête.",'c'),
 S('Porte dimensionnelle',4,'Invocation',A,'150 m',I,'BEMO',"Téléportez-vous (avec un passager) à 150 m."),
 S('Tempête de grêle',4,'Évocation',A,'90 m',I,'DEM',"Cylindre de 6 m : JS DEX, 2d8 contondants + 4d6 froid."),
 // niveau 5
 S('Animation d\'objets',5,'Transmutation',A,'36 m',M1,'BEM',"Dix objets s'animent et combattent pour vous.",'c'),
 S('Cercle de téléportation',5,'Invocation','1 minute','3 m','1 round','BEM',"Un portail vers un cercle de téléportation connu."),
 S('Colonne de flamme',5,'Évocation',A,'18 m',I,'C',"Cylindre de 3 m : JS DEX, 4d6 feu + 4d6 radiants."),
 S('Cône de froid',5,'Évocation',A,'personnelle (cône 18 m)',I,'EM',"JS CON : 8d8 froid, moitié si réussi."),
 S('Domination de personne',5,'Enchantement',A,'18 m',M1,'BEM',"JS SAG ou l'humanoïde vous obéit.",'c'),
 S('Fléau d\'insectes',5,'Invocation',A,'90 m','10 minutes','CDE',"Sphère de 6 m d'insectes : JS CON, 4d10 perforants.",'c'),
 S('Immobilisation de monstre',5,'Enchantement',A,'27 m',M1,'BEMO',"Une créature : JS SAG ou paralysée.",'c'),
 S('Modification de mémoire',5,'Enchantement',A,'9 m',M1,'BM',"JS SAG ou modifiez ses souvenirs des dernières 24 heures.",'c'),
 S('Mur de pierre',5,'Évocation',A,'36 m','10 minutes','DEM',"Un mur de pierre solide, permanent si la concentration dure.",'c'),
 S('Passe-muraille',5,'Transmutation',A,'9 m',H1,'M',"Un passage à travers un mur."),
 S('Rappel à la vie',5,'Nécromancie',H1,'contact',I,'BCP',"Ramène un mort depuis moins de 10 jours (diamant de 500 po)."),
 S('Restauration supérieure',5,'Abjuration',A,'contact',I,'BCD',"Met fin au charme, à la pétrification, à une malédiction, à un niveau d'épuisement ou à une réduction de caractéristique."),
 S('Scrutation',5,'Divination','10 minutes','personnelle','10 minutes','BCDMO',"Voyez et entendez une créature, où qu'elle soit (JS SAG).",'c'),
 S('Soins de groupe',5,'Évocation',A,'18 m',I,'BCD',"Six créatures récupèrent 3d8 + modificateur d'incantation PV."),
 // niveaux 6 à 9
 S('Chaîne d\'éclairs',6,'Évocation',A,'45 m',I,'EM',"Un éclair frappe une cible puis trois autres : JS DEX, 10d8 foudre."),
 S('Désintégration',6,'Transmutation',A,'18 m',I,'EM',"JS DEX ou 10d6+40 force ; réduit en poussière à 0 PV."),
 S('Guérison',6,'Évocation',A,'18 m',I,'CD',"Rend 70 PV et met fin à la cécité, la surdité et aux maladies."),
 S('Mur de glace',6,'Évocation',A,'36 m','10 minutes','M',"Un mur de glace ; 10d6 froid à l'apparition.",'c'),
 S('Doigt de mort',7,'Nécromancie',A,'18 m',I,'EMO',"JS CON : 7d8+30 nécrotiques ; un humanoïde tué devient zombie."),
 S('Résurrection',7,'Nécromancie',H1,'contact',I,'BC',"Ramène un mort depuis moins d'un siècle (diamant de 1 000 po)."),
 S('Téléportation',7,'Invocation',A,'3 m',I,'BEM',"Vous et huit créatures partez vers un lieu connu sur le même plan."),
 S('Mot de pouvoir étourdissant',8,'Enchantement',A,'18 m',I,'BEMO',"Une créature à 150 PV ou moins est étourdie."),
 S('Tremblement de terre',8,'Évocation',A,'150 m',M1,'CDE',"Un séisme de 30 m de rayon renverse et fissure.",'c'),
 S('Arrêt du temps',9,'Transmutation',A,'personnelle',I,'EM',"Le temps s'arrête pour tous sauf vous pendant 1d4 + 1 tours."),
 S('Mot de pouvoir mortel',9,'Enchantement',A,'18 m',I,'BEMO',"Une créature à 100 PV ou moins meurt."),
 S('Pluie de météores',9,'Évocation',A,'1,5 km',I,'EM',"Quatre explosions de 12 m : JS DEX, 20d6 feu + 20d6 contondants."),
 S('Résurrection suprême',9,'Nécromancie',H1,'contact',I,'CD',"Ramène un mort depuis moins de 200 ans, en pleine santé."),
 S('Souhait',9,'Invocation',A,'personnelle',I,'EM',"Le sort le plus puissant : reproduit n'importe quel sort de niveau 8 ou moins, ou bien plus, au risque de tout perdre.")];
export const CLASS_LETTER={Barde:'B',Clerc:'C',Druide:'D',Ensorceleur:'E',Magicien:'M',Occultiste:'O',Paladin:'P','Rôdeur':'R'};
export const spellBy=n=>SPELLS.find(s=>s.n.toLowerCase()===String(n).toLowerCase());

/* ---------- chapitres de règles ---------- */
export const XPT=[0,300,900,2700,6500,14000,23000,34000,48000,64000,85000,100000,120000,140000,165000,195000,225000,265000,305000,355000];
export const RULES=[
 ['Les six caractéristiques',`Force (FOR) : puissance physique, athlétisme, attaques au corps à corps.
Dextérité (DEX) : agilité, réflexes, discrétion, attaques à distance et armes de finesse, CA en armure légère.
Constitution (CON) : endurance et points de vie.
Intelligence (INT) : mémoire, raisonnement, savoir ; magie des magiciens.
Sagesse (SAG) : perception, intuition, volonté ; magie des clercs, druides et rôdeurs.
Charisme (CHA) : présence, persuasion, tromperie ; magie des bardes, ensorceleurs, occultistes et paladins.

Modificateur = (valeur - 10) / 2, arrondi à l'inférieur : 1 → -5 · 2-3 → -4 · 4-5 → -3 · 6-7 → -2 · 8-9 → -1 · 10-11 → +0 · 12-13 → +1 · 14-15 → +2 · 16-17 → +3 · 18-19 → +4 · 20 → +5.
Répartition standard à la création : 15, 14, 13, 12, 10, 8, puis les bonus de race.`],
 ['Niveaux, expérience et bonus de maîtrise',`[[XP]]

À chaque niveau : +1 dé de vie, PV max + (moyenne du dé de vie + CON) — par ex. +6 + CON pour un d10 — et les nouvelles aptitudes de la classe.
Le bonus de maîtrise s'ajoute aux attaques avec les armes maîtrisées, aux sorts, aux compétences et aux jets de sauvegarde maîtrisés.
Amélioration de caractéristiques (niv. 4, 8, 12, 16, 19, plus quelques niveaux selon la classe) : +2 à une caractéristique ou +1 à deux, maximum 20.`],
 ['Tests, avantage et désavantage',`Test = d20 + modificateur de caractéristique (+ bonus de maîtrise si la compétence est maîtrisée ; le double avec l'Expertise). Réussite si le total atteint le degré de difficulté (DD).
DD typiques : très facile 5 · facile 10 · moyen 15 · difficile 20 · très difficile 25 · quasi impossible 30.
Avantage : lancez deux d20 et gardez le meilleur. Désavantage : gardez le pire. Les deux s'annulent, quel que soit leur nombre.
Test opposé : les deux camps lancent, le plus haut l'emporte (ex. Discrétion contre Perception).
Perception passive = 10 + bonus de Perception.
Jet de sauvegarde = d20 + modificateur (+ maîtrise si la classe le maîtrise), contre le DD de l'effet.
Compétences : FOR Athlétisme ; DEX Acrobaties, Discrétion, Escamotage ; INT Arcanes, Histoire, Investigation, Nature, Religion ; SAG Dressage, Médecine, Perception, Perspicacité, Survie ; CHA Intimidation, Persuasion, Représentation, Tromperie.`],
 ['Combat : déroulement d\'un tour',`1. Initiative : chacun lance d20 + DEX ; on joue du plus haut au plus bas. Un round dure 6 secondes.
2. À son tour : un déplacement (jusqu'à sa vitesse, qu'on peut fractionner), une action, éventuellement une action bonus si une aptitude le permet, et une interaction simple (ouvrir une porte, dégainer).
Actions : Attaquer · Lancer un sort · Foncer (doubler le déplacement) · Se désengager (pas d'attaque d'opportunité) · Esquiver (désavantage aux attaques contre vous) · Aider (avantage à un allié) · Se cacher · Se tenir prêt (réagir à un déclencheur) · Chercher · Utiliser un objet.
Réaction : une par round, par ex. attaque d'opportunité quand un ennemi quitte votre allonge.
Surprise : les créatures surprises ne bougent ni n'agissent pendant leur premier tour.`],
 ['Combat : attaques et dégâts',`Jet d'attaque = d20 + modificateur (FOR au corps à corps, DEX à distance ou avec une arme de finesse) + bonus de maîtrise. Touché si le total atteint la CA de la cible.
20 naturel : coup critique, toujours touché, on lance deux fois les dés de dégâts. 1 naturel : toujours raté.
Dégâts = dé de l'arme + même modificateur. Attaque de sort = d20 + modificateur d'incantation + maîtrise.
Attaque à distance avec un ennemi au contact, ou au-delà de la portée normale : désavantage.
Abri : partiel +2 CA et JS DEX ; trois quarts +5 ; total : impossible à cibler.
Combat à deux armes : avec deux armes légères, attaque avec la seconde en action bonus (sans modificateur aux dégâts).
Résistance : dégâts divisés par deux. Vulnérabilité : doublés.
Le plateau de l'application compte 1,5 m par case ; une diagonale compte comme une case.`],
 ['Points de vie, mort et repos',`À 0 PV, on tombe inconscient. Au début de chacun de ses tours : jet contre la mort (d20, sans bonus). 10 ou plus = réussite, moins = échec ; 1 naturel = deux échecs ; 20 naturel = le héros revient à 1 PV. Trois réussites : stable. Trois échecs : mort.
Subir des dégâts à 0 PV = un échec (un critique = deux). Mort instantanée si les dégâts restants atteignent les PV max.
Stabiliser : test de Médecine DD 10 ou sort Stabilisation. Tout soin relève le héros.
Repos court (1 heure) : dépensez des dés de vie, chacun rend son résultat + CON.
Repos long (8 heures) : tous les PV, la moitié des dés de vie (au moins 1), et tous les emplacements de sorts. Un seul repos long par 24 heures.
PV temporaires : absorbent les dégâts en premier, ne s'additionnent pas.`],
 ['La magie',`Emplacements de sorts : lancer un sort de niveau 1 ou plus dépense un emplacement de ce niveau ou plus haut (un sort lancé plus haut est souvent plus puissant). Les sorts mineurs (niveau 0) sont gratuits et à volonté.
DD de sauvegarde des sorts = 8 + bonus de maîtrise + modificateur d'incantation.
Bonus d'attaque des sorts = bonus de maîtrise + modificateur d'incantation.
Caractéristique d'incantation : INT (magicien), SAG (clerc, druide, rôdeur), CHA (barde, ensorceleur, occultiste, paladin).
Sorts connus (barde, ensorceleur, occultiste, rôdeur) : une liste fixe, échangeable d'un sort à chaque niveau.
Sorts préparés (clerc, druide, magicien, paladin) : chaque jour, choisissez un nombre de sorts = modificateur d'incantation + niveau (moitié du niveau pour le paladin).
Concentration : un seul sort de concentration à la fois. Si vous subissez des dégâts : JS CON DD 10 ou la moitié des dégâts (le plus haut) pour le maintenir. Il cesse si vous êtes neutralisé ou tué.
Rituel : un sort marqué « rituel » peut être lancé en 10 minutes de plus sans dépenser d'emplacement (si la classe le permet).
Composantes : V (verbale, parler), S (somatique, une main libre), M (matérielle, un focaliseur ou une sacoche suffit, sauf composante avec un prix).
Une action bonus de sort ne permet, ce tour-là, qu'un sort mineur de 1 action en plus.
Occultiste : peu d'emplacements, tous au plus haut niveau, récupérés à chaque repos court.`],
 ['États',`À terre : désavantage aux attaques ; attaques contre lui avec avantage au contact, désavantage à distance ; se relever coûte la moitié de la vitesse.
Agrippé : vitesse 0. Se libérer : Athlétisme ou Acrobaties contre l'Athlétisme de l'agrippeur.
Assourdi : n'entend rien, échoue aux tests basés sur l'ouïe.
Aveuglé : ne voit rien ; désavantage à ses attaques, avantage contre lui.
Charmé : ne peut pas attaquer le charmeur ; le charmeur a l'avantage aux tests sociaux contre lui.
Effrayé : désavantage aux tests et attaques tant qu'il voit la source ; ne peut pas s'en approcher.
Empoisonné : désavantage aux attaques et aux tests de caractéristique.
Entravé : vitesse 0, désavantage aux attaques et aux JS de DEX ; avantage contre lui.
Épuisé (niveaux cumulatifs) : 1 désavantage aux tests · 2 vitesse ÷ 2 · 3 désavantage aux attaques et JS · 4 PV max ÷ 2 · 5 vitesse 0 · 6 mort. Un repos long retire un niveau.
Étourdi : neutralisé, ne bouge pas, parle à peine ; échoue aux JS de FOR et DEX ; avantage contre lui.
Inconscient : neutralisé, lâche ce qu'il tient, tombe à terre ; échoue aux JS de FOR et DEX ; avantage contre lui ; toute attaque au contact qui touche est critique.
Invisible : avantage à ses attaques, désavantage contre lui.
Neutralisé : ni action ni réaction.
Paralysé : neutralisé, ne bouge pas ; échoue aux JS de FOR et DEX ; avantage contre lui ; critique au contact.
Pétrifié : changé en pierre, neutralisé, résistance à tous les dégâts.`],
 ['Équipement : armures et armes',`Armures légères : matelassée 11 + DEX · cuir 11 + DEX · cuir clouté 12 + DEX.
Armures intermédiaires (DEX max +2) : peaux 12 · chemise de mailles 13 · écailles 14 · cuirasse 14 · demi-plate 15.
Armures lourdes (pas de DEX, FOR requise) : broigne 14 · cotte de mailles 16 · clibanion 17 · harnois 18.
Bouclier : +2 CA.
Armes courantes : dague 1d4 (finesse, lancer) · gourdin 1d4 · javeline 1d6 · masse 1d6 · bâton 1d6 (1d8 à deux mains) · lance 1d6 · arbalète légère 1d8 · arc court 1d6 · fronde 1d4.
Armes de guerre : épée courte 1d6 (finesse) · rapière 1d8 (finesse) · cimeterre 1d6 (finesse) · épée longue 1d8 (1d10 à deux mains) · hache d'armes 1d8 · marteau de guerre 1d8 · fléau 1d8 · morgenstern 1d8 · hallebarde 1d10 · épée à deux mains 2d6 · hache à deux mains 1d12 · arc long 1d8 · arbalète lourde 1d10.
Monnaie : 1 pièce d'or (po) = 10 pièces d'argent = 100 pièces de cuivre.`],
 ['Récompenses en XP des monstres',`FP 0 : 10 XP · FP 1/8 : 25 · FP 1/4 : 50 · FP 1/2 : 100 · FP 1 : 200 · FP 2 : 450 · FP 3 : 700 · FP 4 : 1 100 · FP 5 : 1 800 · FP 6 : 2 300 · FP 7 : 2 900 · FP 8 : 3 900 · FP 9 : 5 000 · FP 10 : 5 900.
Exemples : gobelin (1/4) 50 · bandit (1/8) 25 · cultiste (1/8) 25 · loup (1/4) 50 · squelette (1/4) 50 · zombie (1/4) 50 · goule (1) 200 · ogre (2) 450 · nécrophage (3) 700 · troll (5) 1 800 · jeune dragon rouge (10) 5 900.
L'XP se partage entre les héros présents.`]];

/* ---------- équipement (SRD 5.1) : description affichée quand on touche un objet ----------
   Chaque entrée : [mots-clés (expression régulière, sans accents, minuscules), titre, texte]. La première qui correspond l'emporte. */
export const ITEMS=[
 // armures
 ['armure de cuir clout|cuir clout','Armure de cuir clouté','Armure légère. CA 12 + modificateur de Dextérité. 20 po, 6,5 kg.'],
 ['armure de cuir','Armure de cuir','Armure légère : plastron et épaulières de cuir bouilli. CA 11 + modificateur de Dextérité. 10 po, 5 kg.'],
 ['armure matelass','Armure matelassée','Armure légère. CA 11 + modificateur de Dextérité. Désavantage aux tests de Discrétion. 5 po, 4 kg.'],
 ['peaux|armure de peau','Armure de peaux','Armure intermédiaire. CA 12 + modificateur de Dextérité (max +2). 10 po, 6 kg.'],
 ['chemise de mailles','Chemise de mailles','Armure intermédiaire. CA 13 + modificateur de Dextérité (max +2). 50 po, 10 kg.'],
 ['cotte d.ecailles|ecailles','Cotte d\'écailles','Armure intermédiaire. CA 14 + modificateur de Dextérité (max +2). Désavantage aux tests de Discrétion. 50 po, 22,5 kg.'],
 ['cuirasse','Cuirasse','Armure intermédiaire. CA 14 + modificateur de Dextérité (max +2). 400 po, 10 kg.'],
 ['demi.plate','Demi-plate','Armure intermédiaire. CA 15 + modificateur de Dextérité (max +2). Désavantage aux tests de Discrétion. 750 po, 20 kg.'],
 ['cotte de mailles','Cotte de mailles','Armure lourde. CA 16. Force 13 requise, sinon la vitesse baisse de 3 m. Désavantage aux tests de Discrétion. 75 po, 27,5 kg.'],
 ['clibanion','Clibanion','Armure lourde. CA 17. Force 15 requise. Désavantage aux tests de Discrétion. 200 po, 30 kg.'],
 ['harnois|armure de plates','Harnois','Armure lourde. CA 18. Force 15 requise. Désavantage aux tests de Discrétion. 1 500 po, 32,5 kg.'],
 ['bouclier','Bouclier','+2 à la CA tant qu\'il est tenu en main. Il occupe une main. 10 po, 3 kg.'],
 // sacs d'équipement
 ['sac d.explorateur','Sac d\'explorateur','Sac à dos, sac de couchage, gamelle, boîte d\'allume-feu, 10 torches, 10 jours de rations, outre d\'eau, 15 m de corde de chanvre. 10 po.'],
 ['sac d.aventurier|sac d.exploration souterraine','Sac d\'aventurier','Sac à dos, pied-de-biche, marteau, 10 pitons, 10 torches, boîte d\'allume-feu, 10 jours de rations, outre d\'eau, 15 m de corde de chanvre. 12 po.'],
 ['sac d.artiste','Sac d\'artiste','Sac à dos, sac de couchage, 2 costumes, 5 bougies, 5 jours de rations, outre d\'eau, nécessaire de déguisement. 40 po.'],
 ['sac d.ecclesiastique','Sac d\'ecclésiastique','Sac à dos, couverture, 10 bougies, boîte d\'allume-feu, boîte à aumônes, 2 bâtonnets d\'encens, encensoir, habits de cérémonie, 2 jours de rations, outre d\'eau. 19 po.'],
 ['sac d.erudit','Sac d\'érudit','Sac à dos, livre de connaissances, encre, plume, 10 feuilles de parchemin, petit sac de sable, petit couteau. 40 po.'],
 ['sac de cambrioleur','Sac de cambrioleur','Sac à dos, 1 000 billes, 3 m de ficelle, clochette, 5 bougies, pied-de-biche, marteau, 10 pitons, lanterne à capote, 2 flasques d\'huile, 5 jours de rations, boîte d\'allume-feu, outre d\'eau, 15 m de corde. 16 po.'],
 // focaliseurs et objets de classe
 ['focaliseur druidique','Focaliseur druidique','Branche de gui, totem, bâton de bois vivant… Un druide peut s\'en servir comme focaliseur pour ses sorts, à la place des composantes matérielles sans coût indiqué.'],
 ['focaliseur arcanique|baguette|orbe|cristal','Focaliseur arcanique','Cristal, orbe, baguette ou bâton. Un ensorceleur, un magicien ou un occultiste peut s\'en servir comme focaliseur pour ses sorts, à la place des composantes matérielles sans coût indiqué.'],
 ['symbole sacre','Symbole sacré','Amulette, emblème gravé sur un bouclier ou reliquaire. Un clerc ou un paladin peut s\'en servir comme focaliseur pour ses sorts. Il sert aussi à Renvoi des morts-vivants.'],
 ['grimoire','Grimoire','Le livre de sorts du magicien : il contient tous les sorts qu\'il connaît. Sans lui, impossible de préparer de nouveaux sorts. Copier un sort trouvé coûte 2 heures et 50 po par niveau du sort.'],
 ['outils de voleur','Outils de voleur','Lime, crochets, petit miroir à manche, ciseaux et pinces. Permettent de crocheter les serrures et de désamorcer les pièges (test de Dextérité avec la maîtrise des outils). 25 po.'],
 ['luth|flute|lyre|tambour|cornemuse|instrument','Instrument de musique','Un barde peut s\'en servir comme focaliseur pour ses sorts. Avec la maîtrise, il ajoute son bonus de maîtrise aux tests pour en jouer.'],
 ['necessaire de deguisement|deguisement|costume','Costume, déguisement','Vêtements et accessoires pour se faire passer pour quelqu\'un d\'autre. Avec un nécessaire de déguisement maîtrisé, avantage pour créer une fausse identité crédible.'],
 // équipement courant
 ['torche','Torche','Brûle 1 heure : lumière vive sur 6 m, puis faible sur 6 m de plus. En arme improvisée : 1 dégât de feu. 1 pc.'],
 ['corde','Corde','15 m de corde de chanvre (2 PV, se rompt sur un test de Force DD 17). Pour grimper, attacher, descendre dans un puits. 1 po.'],
 ['lanterne','Lanterne','Lumière vive sur 9 m et faible sur 9 m de plus, pendant 6 heures par flasque d\'huile. 5 po.'],
 ['huile','Flasque d\'huile','Peut être lancée (portée 6 m) : la cible est couverte d\'huile, et si elle prend feu, elle subit 5 dégâts de feu. Répandue au sol sur 1,5 m, elle brûle 2 rounds. 1 pa.'],
 ['potion de soins? superieure','Potion de soins supérieure','Rend 4d4 + 4 PV quand on la boit. Boire ou faire boire une potion prend une action.'],
 ['potion de soin','Potion de soins','Liquide rouge et scintillant. Rend 2d4 + 2 PV quand on la boit. Boire ou faire boire une potion prend une action. 50 po.'],
 ['potion','Potion','Une potion magique : ses effets se révèlent quand on la boit, ou avec le sort Identification.'],
 ['antidote','Antidote','Avantage aux jets de sauvegarde contre le poison pendant 1 heure. 50 po.'],
 ['trousse de soins|kit de soins|soins','Trousse de soins','10 utilisations. Une action pour stabiliser une créature à 0 PV sans test de Médecine. 5 po.'],
 ['eau benite','Eau bénite','Lancée sur une créature (portée 6 m) : un fiélon ou un mort-vivant subit 2d6 dégâts radiants. 25 po.'],
 ['ration','Rations','Nourriture sèche pour une journée : viande séchée, fruits secs, biscuits. 5 pa.'],
 ['outre','Outre d\'eau','Contient 2 litres d\'eau. 2 pa.'],
 ['sac de couchage','Sac de couchage','Pour dormir au chaud pendant les repos longs en extérieur. 1 po.'],
 ['pied.de.biche','Pied-de-biche','Avantage aux tests de Force quand le levier aide (forcer une porte, une caisse). 2 po.'],
 ['grappin','Grappin','Avec une corde, permet d\'escalader un mur ou de franchir un gouffre.'],
 ['menottes|chaines','Menottes','Entravent une créature de taille Petite ou Moyenne. S\'en libérer : test de Dextérité DD 20 ; les briser : Force DD 20.'],
 ['cape|robe|manteau|vetement','Vêtement','Vêtement ordinaire, sans effet en jeu sauf mention contraire du Maître du Jeu.'],
 ['carquois|fleche','Carquois et flèches','Munitions pour arc. Après un combat, on récupère la moitié des flèches tirées en une minute de recherche. 20 flèches : 1 po.'],
 ['carreau','Carreaux','Munitions pour arbalète. Après un combat, on récupère la moitié des carreaux tirés.'],
 ['encre|plume|parchemin','Encre et plume','Pour écrire, copier une carte ou un sort.'],
 ['fourrure|trophee','Trophée','Souvenir d\'une chasse ou d\'une victoire. Il peut se vendre ou impressionner un interlocuteur.'],
 // armes (propriétés SRD)
 ['dague','Dague','Arme courante de corps à corps : 1d4 perforants. Finesse (Force ou Dextérité), légère, lancer (portée 6/18 m). 2 po.'],
 ['javeline','Javeline','Arme courante : 1d6 perforants. Lancer (portée 9/36 m). 5 pa.'],
 ['flechette','Fléchettes','Arme courante à distance : 1d4 perforants. Finesse, lancer (portée 6/18 m). 5 pc pièce.'],
 ['baton','Bâton','Arme courante : 1d6 contondants, 1d8 à deux mains (polyvalente). Avec Gourdin magique, il utilise la Sagesse et inflige 1d8. 2 pa.'],
 ['gourdin','Gourdin','Arme courante : 1d4 contondants, légère. 1 pa.'],
 ['masse','Masse d\'armes','Arme courante : 1d6 contondants. 5 po.'],
 ['hachette','Hachette','Arme courante : 1d6 tranchants. Légère, lancer (portée 6/18 m). 5 po.'],
 ['lance','Lance','Arme courante : 1d6 perforants, 1d8 à deux mains. Lancer (portée 6/18 m). 1 po.'],
 ['arbalete legere','Arbalète légère','Arme courante à distance : 1d8 perforants. Portée 24/96 m, chargement, deux mains. 25 po.'],
 ['arc court','Arc court','Arme courante à distance : 1d6 perforants. Portée 24/96 m, deux mains. 25 po.'],
 ['fronde','Fronde','Arme courante à distance : 1d4 contondants. Portée 9/36 m. 1 pa.'],
 ['hache a deux mains','Hache à deux mains','Arme de guerre : 1d12 tranchants. Lourde, deux mains. 30 po.'],
 ['hache d.armes','Hache d\'armes','Arme de guerre : 1d8 tranchants, 1d10 à deux mains. 10 po.'],
 ['epee longue','Épée longue','Arme de guerre : 1d8 tranchants, 1d10 à deux mains (polyvalente). 15 po.'],
 ['epee courte','Épée courte','Arme de guerre : 1d6 perforants. Finesse, légère. 10 po.'],
 ['epee a deux mains|espadon','Épée à deux mains','Arme de guerre : 2d6 tranchants. Lourde, deux mains. 50 po.'],
 ['rapiere','Rapière','Arme de guerre : 1d8 perforants. Finesse (Force ou Dextérité au choix). 25 po.'],
 ['cimeterre','Cimeterre','Arme de guerre : 1d6 tranchants. Finesse, légère. 25 po.'],
 ['marteau de guerre','Marteau de guerre','Arme de guerre : 1d8 contondants, 1d10 à deux mains. 15 po.'],
 ['morgenstern|etoile du matin','Morgenstern','Arme de guerre : 1d8 perforants. 15 po.'],
 ['arc long','Arc long','Arme de guerre à distance : 1d8 perforants. Portée 45/180 m, lourde, deux mains. 50 po.'],
 ['arbalete lourde','Arbalète lourde','Arme de guerre à distance : 1d10 perforants. Portée 30/120 m, chargement, lourde, deux mains. 50 po.'],
 ['moquerie cruelle','Moquerie cruelle (sort mineur)','Une insulte chargée de magie (18 m) : la cible fait un jet de sauvegarde de Sagesse ou subit 1d4 dégâts psychiques et a un désavantage à son prochain jet d\'attaque. Dégâts augmentés aux niveaux 5, 11 et 17.'],
 ['flamme sacree','Flamme sacrée (sort mineur)','Une flamme radieuse frappe une créature visible (18 m) : jet de sauvegarde de Dextérité ou 1d8 dégâts radiants. L\'abri ne protège pas. Dégâts augmentés aux niveaux 5, 11 et 17.'],
 ['produire une flamme','Produire une flamme (sort mineur)','Une flamme dans la main éclaire (lumière vive 3 m). On peut la lancer (9 m) : attaque de sort, 1d8 dégâts de feu. Dégâts augmentés aux niveaux 5, 11 et 17.'],
 ['arts martiaux|mains nues','Arts martiaux','Coup à mains nues du moine : Force ou Dextérité, dégâts 1d4 (1d6 au niveau 5, 1d8 au niveau 11, 1d10 au niveau 17). Après une attaque, un coup à mains nues bonus par action bonus.'],
 ['trait de feu','Trait de feu (sort mineur)','Attaque de sort à distance (36 m) : 1d10 dégâts de feu ; enflamme les objets non portés. 2d10 au niveau 5, 3d10 au niveau 11, 4d10 au niveau 17.'],
 ['decharge occulte','Décharge occulte (sort mineur)','Attaque de sort à distance (36 m) : 1d10 dégâts de force. Un rayon de plus aux niveaux 5, 11 et 17.'],
];
const _n=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
export function itemInfo(name){const n=_n(name);{const m=MAGIC.find(m=>_n(m.n)===n.replace(/^\d+\s+/,''));if(m)return {t:m.n+' (objet magique '+m.r+')',x:m.x,mg:m}}for(const[k,t,x]of ITEMS)if(new RegExp(k).test(n))return {t,x};return null}

/* prix SRD lus dans les descriptions (« 25 po », « 5 pa », « 1 pc ») : sert au catalogue de base et au prix de revente */
export function itemPrice(name){const n=_n(name);let i=null;for(const[k,t,x]of ITEMS)if(new RegExp(k).test(n)){i={t,x};break}if(!i)return null;const m=i.x.match(/(\d[\d ]*)\s*(po|pa|pc)\.?\s*(?:,|$)/)||i.x.match(/(\d[\d ]*)\s*(po|pa|pc)\b/);if(!m)return null;const v=+m[1].replace(/\s/g,'');return m[2]==='po'?v:m[2]==='pa'?v/10:v/100}
export const SHOP_BASE=['Potion de soins','Antidote','Trousse de soins','Torche','Corde','Lanterne','Flasque d\'huile','Rations','Outre d\'eau','Sac de couchage','Pied-de-biche','Sac d\'explorateur','Eau bénite','Dague','Javeline','Arc court','Épée courte','Rapière','Épée longue','Arbalète légère','Armure de cuir','Chemise de mailles','Bouclier','Outils de voleur','Carquois et flèches'];

/* sorts de zone : forme sur le plateau (cases de 1,5 m), durée et effet à appliquer.
   s : sphere (rayon n autour du point visé), cube (côté n), cone et line (depuis le lanceur, longueur n), aura (rayon n autour du lanceur, le suit), wall (mur de n cases entre deux points).
   p : la zone reste sur le plateau ; tp : apparence ; e : ce que le MJ applique à chaque tour. */
export const AREA={
 'Mains brûlantes':{s:'cone',n:3,tp:'feu'},
 'Vague tonnante':{s:'aura',n:1,tp:'son'},
 'Enchevêtrement':{s:'cube',n:4,p:1,tp:'plante',e:"terrain difficile ; une créature dans la zone quand elle apparaît : JS de Force ou entravée (elle peut retenter par une action)"},
 'Graisse':{s:'cube',n:2,p:1,tp:'graisse',e:"terrain difficile ; qui y entre ou y finit son tour : JS de Dextérité ou à terre"},
 'Nappe de brouillard':{s:'sphere',n:4,p:1,tp:'brume',e:"zone fortement obscurcie : on y est aveuglé, attaques à l'aveugle"},
 'Lueurs féeriques':{s:'cube',n:4,tp:'lumiere'},
 'Fracassement':{s:'sphere',n:2,tp:'son'},
 'Silence':{s:'sphere',n:4,p:1,tp:'silence',e:"aucun son : pas de sort à composante verbale, immunité au tonnerre, assourdi"},
 'Ténèbres':{s:'sphere',n:3,p:1,tp:'nuit',e:"ténèbres magiques : la vision dans le noir n'y voit pas"},
 "Toile d'araignée":{s:'cube',n:4,p:1,tp:'toile',e:"terrain difficile, légèrement obscurci ; qui y entre ou y commence son tour : JS de Dextérité ou entravé ; la toile brûle (2d4 feu) si on l'enflamme"},
 'Sphère de feu':{s:'sphere',n:0,p:1,tp:'feu',e:"une créature qui finit son tour à 1,5 m de la sphère : JS de Dextérité, 2d6 feu (moitié si réussi) ; le lanceur la déplace de 9 m par une action bonus"},
 'Boule de feu':{s:'sphere',n:4,tp:'feu'},
 'Éclair':{s:'line',n:20,tp:'foudre'},
 'Motif hypnotique':{s:'cube',n:6,tp:'lumiere'},
 'Nuage puant':{s:'sphere',n:4,p:1,tp:'poison',e:"fortement obscurci ; une créature qui commence son tour dedans : JS de Constitution ou perd son action (nauséeuse)"},
 'Peur':{s:'cone',n:6,tp:'nuit'},
 'Esprits gardiens':{s:'aura',n:3,p:1,tp:'sacre',e:"terrain difficile pour les ennemis (vitesse divisée par deux) ; un ennemi qui y entre ou y commence son tour : JS de Sagesse, 3d8 radiants (nécrotiques si le lanceur est mauvais), moitié si réussi"},
 'Appel de la foudre':{s:'sphere',n:0,p:1,tp:'foudre',e:"le lanceur peut, par une action à chacun de ses tours, faire tomber un éclair : cylindre de 1,5 m, JS de Dextérité, 3d10 foudre, moitié si réussi"},
 'Confusion':{s:'sphere',n:2,tp:'lumiere'},
 'Mur de feu':{s:'wall',n:12,p:1,tp:'feu',e:"bloque la vue ; à son apparition, les créatures sur sa ligne : JS de Dextérité, 5d8 feu (moitié si réussi) ; une créature qui entre dans le mur, ou qui finit son tour dedans ou à 3 m de son côté brûlant : 5d8 feu"},
 'Tempête de grêle':{s:'sphere',n:4,tp:'glace'},
 'Colonne de flamme':{s:'sphere',n:2,tp:'feu'},
 'Cône de froid':{s:'cone',n:12,tp:'glace'},
 "Fléau d'insectes":{s:'sphere',n:4,p:1,tp:'insecte',e:"terrain difficile, légèrement obscurci ; qui y entre ou y commence son tour : JS de Constitution, 4d10 perforants (moitié si réussi)"},
 'Gardien de la foi':{s:'sphere',n:2,p:1,tp:'sacre',e:"un ennemi qui y entre ou y commence son tour : JS de Dextérité, 20 radiants (moitié si réussi) ; le gardien disparaît après 60 dégâts infligés"},
 'Mur de pierre':{s:'wall',n:20,p:1,tp:'pierre',b:1,e:"mur infranchissable qui bloque la vue (on peut le briser : CA 15, 30 PV par section)"},
 'Mur de glace':{s:'wall',n:12,p:1,tp:'glace',b:1,e:"mur infranchissable ; à son apparition : JS de Dextérité, 10d6 froid (moitié) ; traverser une section brisée : JS de Constitution, 5d6 froid"},
};

/* ---------- partie rapide : 5 héros prêts à jouer, liés entre eux ---------- */
export const PREGENS=[
 {name:'Brenna',race:'Nain',cls:'Guerrier',bg:'Ancienne soldate de la garde de Fer-Rouge',align:'Loyal bon',
  pTraits:'Parle fort, rit plus fort encore. Ne recule jamais devant une porte fermée.',pIdeals:'Protéger ceux qui ne peuvent pas se battre.',pBonds:'A juré à Frère Aldric de le ramener vivant de chaque expédition.',pFlaws:'Ne fait pas confiance à la magie, et le dit.'},
 {name:'Lys',race:'Halfelin',cls:'Roublard',bg:'Pickpocket repentie (presque)',align:'Chaotique bon',
  pTraits:'Toujours de bonne humeur, toujours les mains dans les poches des autres.',pIdeals:'La liberté avant tout.',pBonds:'Doit une grosse somme à une guilde de voleurs ; Ysolde est la seule à le savoir.',pFlaws:'Ne résiste pas à un objet brillant.'},
 {name:'Frère Aldric',race:'Humain',cls:'Clerc',bg:'Moine-soigneur d\'un monastère brûlé',align:'Neutre bon',
  pTraits:'Calme, patient, cite des proverbes que personne ne connaît.',pIdeals:'Chaque vie compte, même celle d\'un gobelin.',pBonds:'Cherche qui a incendié son monastère ; Brenna l\'a sorti des flammes.',pFlaws:'Pardonne trop vite, même à ses ennemis.'},
 {name:'Ysolde',race:'Elfe',cls:'Magicien',bg:'Érudite chassée de l\'Académie pour curiosité excessive',align:'Neutre',
  pTraits:'Prend des notes sur tout, surtout au mauvais moment.',pIdeals:'Le savoir doit être partagé.',pBonds:'Son grimoire contient une page qu\'elle n\'arrive pas à lire, volée par Lys à un mage étrange.',pFlaws:'Méprise un peu ceux qui ne lisent pas.'},
 {name:'Sylvan',race:'Demi-elfe',cls:'Druide',bg:'Gardien d\'une forêt qui se meurt',align:'Neutre bon',
  pTraits:'Parle aux animaux, et parfois aux arbres. Déteste les villes.',pIdeals:'La nature reprend toujours ses droits.',pBonds:'Sa forêt dépérit depuis que la brume est apparue ; il suit le groupe pour en trouver la cause.',pFlaws:'Préfère les bêtes aux gens, et ne le cache pas.'},
];

/* ---------- objets magiques (SRD 5.1) ---------- r rareté ; ac bonus de CA ; sv bonus aux sauvegardes ; w arme de base et b bonus */
export const MAGIC=[
 {n:'Potion de soins',r:'commun',x:'Rend 2d4 + 2 PV. Boire : une action.'},
 {n:'Potion de soins supérieurs',r:'peu commun',x:'Rend 4d4 + 4 PV.'},
 {n:'Potion de soins majeurs',r:'rare',x:'Rend 8d4 + 8 PV.'},
 {n:'Potion d\'escalade',r:'commun',x:'1 heure : vitesse d\'escalade égale à la vitesse, avantage aux tests d\'Athlétisme pour grimper.'},
 {n:'Potion de force de géant des collines',r:'peu commun',x:'1 heure : Force 21.'},
 {n:'Potion de résistance',r:'peu commun',x:'1 heure : résistance à un type de dégâts (feu, froid…).'},
 {n:'Potion d\'invisibilité',r:'très rare',x:'1 heure : invisible, jusqu\'à ce que vous attaquiez ou lanciez un sort.'},
 {n:'Potion de vol',r:'très rare',x:'1 heure : vitesse de vol égale à la vitesse.'},
 {n:'Parchemin de sort',r:'commun à légendaire',x:'Contient un sort qu\'un lanceur de la bonne classe peut lancer une fois sans emplacement.'},
 {n:'Cape de protection',r:'peu commun',ac:1,sv:1,x:'+1 à la CA et aux jets de sauvegarde (harmonisation).'},
 {n:'Anneau de protection',r:'rare',ac:1,sv:1,x:'+1 à la CA et aux jets de sauvegarde (harmonisation).'},
 {n:'Bouclier +1',r:'peu commun',ac:1,x:'Bouclier magique : +1 à la CA en plus du bonus normal du bouclier.'},
 {n:'Armure +1',r:'rare',ac:1,x:'Armure magique : +1 à la CA.'},
 {n:'Épée longue +1',r:'peu commun',w:'Épée longue',b:1,x:'+1 aux jets d\'attaque et de dégâts. Arme magique.'},
 {n:'Dague +1',r:'peu commun',w:'Dague',b:1,x:'+1 aux jets d\'attaque et de dégâts. Arme magique, finesse, lancer.'},
 {n:'Arc long +1',r:'peu commun',w:'Arc long',b:1,x:'+1 aux jets d\'attaque et de dégâts. Arme magique.'},
 {n:'Hache d\'armes +1',r:'peu commun',w:'Hache d\'armes',b:1,x:'+1 aux jets d\'attaque et de dégâts. Arme magique.'},
 {n:'Masse d\'armes +1',r:'peu commun',w:'Masse d\'armes',b:1,x:'+1 aux jets d\'attaque et de dégâts. Arme magique.'},
 {n:'Rapière +1',r:'peu commun',w:'Rapière',b:1,x:'+1 aux jets d\'attaque et de dégâts. Arme magique.'},
 {n:'Épée longue +2',r:'rare',w:'Épée longue',b:2,x:'+2 aux jets d\'attaque et de dégâts. Arme magique.'},
 {n:'Épée ardente',r:'rare',w:'Épée longue',b:0,x:'Par une action bonus, la lame s\'enflamme : +2d6 feu aux dégâts et lumière vive sur 12 m (harmonisation).'},
 {n:'Arme de givre',r:'très rare',w:'Épée longue',b:0,x:'+1d6 froid aux dégâts, résistance au feu (harmonisation).'},
 {n:'Baguette de projectiles magiques',r:'peu commun',x:'7 charges : lancer Projectile magique (1 charge par niveau, jusqu\'au niveau 3). Récupère 1d6+1 charges à l\'aube.'},
 {n:'Baguette de boules de feu',r:'rare',x:'7 charges : lancer Boule de feu (DD 15), 1 charge par niveau de sort. Harmonisation par un lanceur de sorts.'},
 {n:'Bâton de soins',r:'rare',x:'10 charges : Soins (1 charge par niveau), Restauration partielle (5), Soins de groupe (5). Druide, clerc ou barde.'},
 {n:'Bottes elfiques',r:'peu commun',x:'Pas silencieux : avantage aux tests de Discrétion pour se déplacer en silence.'},
 {n:'Cape elfique',r:'peu commun',x:'Avantage aux tests de Discrétion pour se cacher ; désavantage aux tests de Perception pour vous voir (harmonisation).'},
 {n:'Bottes de rapidité',r:'rare',x:'Par une action bonus, vitesse doublée pendant 10 minutes par jour ; les attaques d\'opportunité contre vous ont le désavantage (harmonisation).'},
 {n:'Sac sans fond',r:'peu commun',x:'Contient jusqu\'à 250 kg dans 1,8 m³, ne pèse que 7,5 kg.'},
 {n:'Amulette de santé',r:'rare',x:'Constitution 19 tant qu\'elle est portée (harmonisation).'},
 {n:'Gantelets de force d\'ogre',r:'peu commun',x:'Force 19 tant qu\'ils sont portés (harmonisation).'},
 {n:'Bandeau d\'intellect',r:'peu commun',x:'Intelligence 19 tant qu\'il est porté (harmonisation).'},
 {n:'Anneau de saut',r:'peu commun',x:'Lancer Saut sur soi par une action bonus, à volonté (harmonisation).'},
 {n:'Anneau de nage',r:'peu commun',x:'Vitesse de nage de 12 m.'},
 {n:'Pierre de bonne fortune',r:'peu commun',sv:1,x:'+1 aux tests de caractéristique et aux jets de sauvegarde (harmonisation).'},
 {n:'Lunettes de nuit',r:'peu commun',x:'Vision dans le noir sur 18 m.'},
 {n:'Corde d\'escalade',r:'peu commun',x:'Corde de 18 m qui s\'anime sur commande : s\'attache, se noue, grimpe.'},
 {n:'Perle de thaumaturgie',r:'peu commun',x:'Par une action bonus, récupérez un emplacement de sort dépensé de niveau 3 ou moins, une fois par jour (harmonisation).'},
 {n:'Broche de défense',r:'peu commun',x:'Résistance aux dégâts de force ; immunité à Projectile magique (harmonisation).'},
 {n:'Heaume de compréhension des langues',r:'peu commun',x:'Lancer Compréhension des langues à volonté.'},
];

/* ---------- succès de la table ---------- */
export const ACH=[
 ['crit','Coup de maître','Obtenir un 20 naturel.'],['fumble','Ça arrive aux meilleurs','Obtenir un 1 naturel.'],
 ['kill1','Premier sang','Vaincre un premier ennemi.'],['kill10','Faucheuse','Vaincre 10 ennemis.'],['kill25','Légende des champs de bataille','Vaincre 25 ennemis.'],
 ['undead','Repos éternel','Vaincre 5 morts-vivants.'],['boss','Tombeur de géants','Vaincre un ennemi de FP 3 ou plus.'],
 ['flawless','Sans une égratignure','Gagner un combat sans qu\'aucun héros ne tombe à 0 PV.'],['saved','Revenu de loin','Survivre après être tombé à 0 PV.'],
 ['level','Plus fort','Gagner un niveau.'],['lvl5','Héros confirmé','Atteindre le niveau 5.'],
 ['shop','Client fidèle','Acheter chez un marchand.'],['haggle','Marchandeur','Marchander un prix.'],['rich','Bourse pleine','Avoir 100 po ou plus.'],
 ['magic','Trésor ancien','Obtenir un objet magique.'],['zone','Maître des éléments','Lancer un sort de zone.'],['wild','Bête intérieure','Utiliser la Forme sauvage.'],
 ['conc','Esprit d\'acier','Garder sa concentration après un coup.'],['session','Chroniqueur','Terminer une séance avec sa chronique.'],
];
