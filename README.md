# Archipels — Arts & Sociétés en Outre-mer : plateforme web de l'offre (v3)

Ouvrir `index.html` par double-clic (file://), sans serveur ni build. Aucun `fetch()` : les données sont des `.js` qui posent des variables globales. Bibliothèques locales dans `vendor/` (d3, topojson, gsap, lenis). Polices Google Fonts via `<link>` (repli Georgia / system-ui). Aucun montant en euros n'est affiché (offre : temps de travail en jours).

## Parcours
1. **Ouverture** (`#ch-intro`, séquence épinglée de ~2700 vh pilotée par le défilement) : « Il était une fois… » sur un ciel hétérogène ; plongée dans un champ d'étoiles 3D ; titre Art & Société ; les œuvres de `OEUVRES` (`sequence !== false`) traversent le champ comme des étoiles (apparition, légende, fuite latérale) avec 3 citations intercalées ; la Terre grossit et tourne ; les territoires s'allument un à un, puis le réseau (qui tourne avec le globe) et les 4 chiffres clés. Bouton « Passer l'introduction » dans la barre haute.
2. **Comprendre les Outre-mer** (`#ch-outre`) : la Terre se déplie en carte (morph globe/carte), tous les territoires en une image ; clic sur un territoire ou sur la liste ouvre la fiche (4 onglets, `territory.js`) ; bouton « Comparer les indicateurs » (fenêtre latérale, `A.panels.custom.comparatif` dans `js/pro.js`) ; la carte se replie ensuite en globe.
3. **La mission** (`#ch-mission`) : globe très proche, horizon dans la moitié haute ; le défilement pilote la rotation (un territoire après l'autre, par longitude croissante). Trois lunes apparaissent tour à tour au-dessus de l'horizon (Brique 1, 2, 3) ; clic ouvre la fenêtre de la brique (chapitre, sous-tâches et jours TEMPS sans tarif, livrables) ; « Retour »/Échap referme. Le vol vers Paris de la Brique 2 est conservé.
4. **Vision pro** (`#ch-pro`) : planète filaire cyan (clé caméra `pro` de `sky.js`) à gauche, onglets à droite : Méthode (briques 1 à 3), Calendrier, Temps de travail, Consultant & partenariat (Villaume / Chiribiquete mis en avant), Acteurs, Lien, Ressources (bibliothèque, citations, Art & Société). Rendu paresseux par `js/pro.js`.
5. **Conclusion** (épilogue « Revenir sur Terre ») avec « Retour à la vision pro » et « Revoir l'ouverture ».
Hash conservés : `#p=<id>` (les ids bibliothèque, citations, art-societe, temps, calendrier, equipe, partenariat, acteurs, lien ouvrent l'onglet de la vision pro ; les autres le tiroir), `#map` (carte du parcours), `#t=<territoire>`. La barre haute reste, discrète (opacité réduite) ; la barre de progression de droite compte 5 étapes (Ouverture, Comprendre les Outre-mer, La mission, Vision pro, Conclusion). Textes de ces étapes : `SITE.dashboard.parcours`. L'ancien tableau de tuiles est supprimé, aucun contenu n'est perdu (tout est accessible par les onglets, les lunes ou les menus).
Archipels (satellite) : décagone (10 initiatives) tournant dans l'étoile à 8 branches (8 ateliers), deux liens pointillés lumineux (2 bourses), légende à droite, titre de la sphère horizontal ; barre « Comprendre Archipels en partage » sous l'artefact avec les boutons Programme, 10 initiatives, 8 ateliers, Bourses, Calendrier, Volet 1, Volet 2, Bibliothèque.

## Fichiers
- `index.html` squelette ; `css/style.css` identité + blocs + fiche territoire (v2) ; `css/v3.css` ouverture, carte-œuvre, menus, tuiles, tiroir, panneaux, annuaire, bibliothèque, responsive.
- `js/util.js`, `icons.js`, `blocks.js` : utilitaires, pictogrammes, rendu des blocs (inchangés).
- `js/stars.js` ciel (loi de puissance, températures, voie lactée, amas, scintillement et aigrettes près du centre, météores) et champ 3D (`A.stars.target` = profondeur, traînées selon la vitesse, dérive résiduelle ; ≤ 2000 étoiles).
- `js/intro.js` plans-œuvres en DOM transformé (translate3d/scale/rotateY pilotés par la profondeur), carte-œuvre typographique génératrice (motif SVG propre à chaque œuvre) quand `image` est null ou ne charge pas.
- `js/build.js` construit l'ouverture, la conclusion, le pied ; `js/story.js` états caméra (`states()`, `introKeys()`), séquences épinglées (`data-w` = fenêtre d'opacité), verrous de défilement nommés `S.lock(bool, clé)`, `S.cam(nom)` / `S.camRelease()`.
- `js/sky.js` moteur globe ↔ carte, réseau, Paris (v2) ; ajouts : fond d'étoiles délégué à `A.stars`, rotation continue (`spin` agit sur la caméra), `Sky.goto`, `Sky.release(état)`.
- `js/dash.js` barre, menus, tiroir, routage par hash ; `js/pro.js` vision pro et comparatif ; `js/panels.js` panneaux (chapitres génériques, Art & Société, Diagnostic, Partenariat, Temps de travail, lightbox) ; `js/acteurs.js` annuaire + constellation + CSV ; `js/library.js` bibliothèque ; `js/territory.js` fiche territoire à 4 onglets (v2).
- Données : `contenu.fr.js` (`SITE`, avec `SITE.dashboard` : tuiles, menus, libellés), `oeuvres.js`, `partenariat.js`, `temps.js`, `territoires.js` (champs facultatifs `type_norm`, `disciplines`, `publics`, `ce_quil_fait`, `pertinence_etude` utilisés par l'annuaire).

## Éditer
- Tuiles et menus : `SITE.dashboard.panneaux` (clé = id de panneau ; `src` = id du chapitre rendu) et `menus`.
- Œuvres : `OEUVRES[]` (`sequence:false` = galerie seulement). Timeline de l'ouverture : `A.INTRO_TL` dans `build.js`, clés caméra dans `story.js › introKeys()`.
- `prefers-reduced-motion` : pas de Lenis, voyages instantanés, pas de dérive ni de météores. Rendu en pause quand l'onglet est caché ; DPR ≤ 2.

## Tests
`../qa/v3/` : `s1.js` (ouverture), `s2.js` (tableau de bord), `s3.js` (panneaux ; `node s3.js m` = mobile), `s4.js` (Paris, carte, fiche, conclusion). Captures PNG dans le même dossier.

## Ouverture (retours client, v3b)
- Étoiles : points très variés (loi de puissance), couleurs et scintillements individuels, aigrettes fines rares (~1–2 %), générations qui naissent au loin et sortent par les bords ; vitesse liée au défilement + dérive au repos. Pas de traînées.
- Chaque œuvre naît d'une étoile (disque rond, image révélée par masque circulaire), relief (ombre, inclinaison 3D, liseré) ; trajectoires décalées (droite, bas-gauche, haut-gauche, bas-droite, gauche, haut-droite, droite) ; texte côté centre. Sans numérotation ; 7 œuvres `sequence !== false`.
- Terre centrée, territoires allumés d'un coup, réseau tissé au défilement, rotation lente ; citations une à une ensuite (vérifiées d'abord, puis « à vérifier »). Pas de chiffres.
- Plein écran : bouton en haut à droite et touche F (masqué si l'API manque). `video` {src, poster} / `audio` {src} supportés dans la visionneuse.

## Satellites (fin de l'ouverture)
`js/sats.js` : tableau `A.SATS` (id, panel, t, size, from, tri, orbit). Une entrée = un satellite ; la synthèse « Comprendre … » vient de `SITE.dashboard.syntheses[id]`. Clic : la Terre se cale sur Paris (état caméra `satf`), la sphère se pose en haut à droite, le triangle 3D émerge (Metis), bouton « Comprendre … » puis « Tout lire » vers le panneau détaillé. Territoires allumés un à un pendant l'approche (`hl`), liens tracés dès que leurs deux nœuds existent (clé caméra `link`). Plus de remplissage de triangles (matrice de Delaunay supprimée).

## Passe 10 : repères d'édition

- Typographie : titres en Bodoni Moda (`--font-title`), corps en Inter. Jetons de titres `--h1..--h3`, fenêtres `--win-*` dans `:root`.
- Fenêtres Metis / Archipels : textes dans `SITE.dashboard.syntheses.metis|archipels` (`data/contenu.fr.js`). La citation de Metis
  (`citation.texte`, `auteur`, `fonction`) est modifiable à cet endroit ; l'attribution à Tiphaine de Mombynes est à faire confirmer.
- Bibliothèques dédiées : `js/library.js`, périmètres `SCOPES` (`metis`, `archipels`), sections toujours repliées.
- Comparatif des indicateurs : `js/pro.js` (tous les indicateurs numériques des fiches territoires, rangés par thème via `THEMES`).
- Géométrie : une seule résolution filtrée (`cleanLand` dans `js/sky.js`) ; les points lumineux sont recalés au centroïde visuel au chargement
  (`coords_src` conserve les coordonnées d'origine).
- Plus de tiroir latéral : tous les détails sont des fenêtres flottantes (fondu, clic extérieur ou Échap pour fermer).

## Passe 11 : repères d'édition

- Ouverture : sous-titre-citation (`.sub-q`) sous le titre. Mission : lunes dans `placeMoons` (`js/story.js`), survol dans `js/dash.js`.
- Organisation : onglets Équipe, Approche méthodologique (`SITE.dashboard.approche`, `enjeu_contrat`), Calendrier (Gantt groupé par brique), Estimation des temps passés et coûts.
- Temps : `data/temps.js` est généré par `offre/build_temps.py`, qui produit aussi `docs/03_Estimation_du_temps.xlsx`. Jours au demi-jour, total 86 j (78 + 8 d'imprévus).
- Base de Laurent : Paris. Option de sous-traitance sans profil nommé ; fenêtres horaires et trajets carbone calculés depuis Paris.

## Passe 12 : repères d'édition

- Chargement (`js/main.js`, `boot()`) : écran noir, fondu vers le ciel, « Il était une fois… » s'écrit, la barre de plan apparaît, le défilement se débloque, puis « Faites défiler ». Sans animation (reduced-motion ou lien profond `#…`), tout est immédiat.
- Planète : l'opacité de la Terre ne dépend plus que de `earth` (plus de clé `dim`). Les nœuds des territoires sont posés sur l'île la plus proche (`snapTerritories`) ; les arcs vont jusqu'au limbe exact.
- Caméra de la carte (`js/sky.js`) : une seule cible, suivie par un ressort amorti critique (`springStep`). L'île se pose à `LAND` (x .34, y .41 de l'écran). Le clic accélère, le survol reste doux.
- Lunes (`js/sats.js`) : naissance d'Archipels chronométrée (3 s), le survol ralentit (x 0,15), occultation géométrique par le disque terrestre, orbite hors du disque au passage devant/derrière.
- Archipels (`A.arch3d`, `js/panels.js`) : rond des 10 initiatives de face, rosace des 8 ateliers presque couchée, 2 arcs de bourse extérieurs.
- Fiche territoire (`js/territory.js`) : synthèse d'abord, tuiles d'indicateurs, pop-up de détail. Comparateur (`js/pro.js`) : sommaire à gauche, barres à droite, les neuf territoires dans l'ordre fixe.

## Passe 13 : repères d'édition

- Plan de droite (`js/story.js`) : le point reste sur l'entrée du chapitre (`max(start, target)`), Mission atterrit à `landing .245`. Matrice 7 x 7 en clic : `offre/qa/v3/pass13/matrix.js`.
- Mission : trois lunes sur l'arc de la planète (`placeMoons`, la brique 2 au sommet), actives seulement quand les trois sont sorties ; les fenêtres s'ouvrent au clic (plus de survol dans `js/dash.js`). Fenêtres de briques en style éditorial sombre (`.dpanel.mission-card`).
- `js/briques.js` : fenêtres des briques 1 à 3, pop-up de détail (`A.popup`), annexes (`data/annexes.js` et `assets/docs/*.docx`, générés par `offre/build_annexes.py`).
- Pré-diagnostic (`js/prediag.js`, `A.pd`) : fond bleu uni, relief MNT géoréférencé Web Mercator dessiné sur le globe (`drawMNT` dans `js/sky.js`, données `data/mnt.js` et `assets/img/mnt/`), contenus `data/prediag.js` (généré par `offre/build_prediag.py`). Pastille grise = référence « à vérifier » ; auteurs et années vides masqués.
- Enter the Matrix (`js/matrix.js`) : séquence plein écran, Échap ou clic pour passer, « Rendez-vous en 2028 » puis Retour.
- « Retour d'expérience et recommandations » devient « Retex et reco » partout ; point sur les technologies mobilisées ajouté à Organisation > Approche méthodologique.
