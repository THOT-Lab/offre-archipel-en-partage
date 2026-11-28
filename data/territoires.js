/* data/territoires.js — généré par assemble.py à partir de research/territoires/*.json. Ne pas éditer à la main. */
window.TERRITOIRES = [
 {
  "id": "guadeloupe",
  "nom": "Guadeloupe",
  "statut": "Collectivité d'outre-mer régie par l'article 73 : région et département d'outre-mer (DROM), deux collectivités distinctes (Région, Département)",
  "bassin": "Atlantique — Caraïbes",
  "chef_lieu": "Basse-Terre (préfecture) ; Pointe-à-Pitre, pôle économique",
  "coords": {
   "lat": 16.0,
   "lon": -61.73
  },
  "fuseau": "UTC-4",
  "accroche": "Un archipel qui garde vivants le gwoka et le kannaval comme formes de lien social, tandis que l'eau, le chlordécone et le chômage des jeunes appellent des récits que seule la création partagée peut porter.",
  "fiche_developpement": {
   "synthese": "La Guadeloupe compte environ 380 400 habitants au 1er janvier 2025 et en perd chaque année (-0,3 % par an entre 2017 et 2023). Le PIB par habitant avoisine 29 000 € (2024) mais la pauvreté monétaire reste très élevée (34,5 % en 2017, contre 15,3 % pour la référence nationale en 2021). Le chômage atteint 16,6 % en 2025 et 32 % chez les 15-24 ans ; un quart des 15-29 ans n'est ni en emploi, ni en études, ni en formation, et un jeune sur trois est en difficulté de lecture à la JDC. Le territoire est aussi confronté à une crise de l'eau durable (réseau de la SMGEAG), à la contamination des sols par le chlordécone et à l'arrivée récurrente des sargasses.",
   "indicateurs": [
    {
     "cle": "population",
     "label": "Population",
     "valeur": 380400,
     "valeur_affichee": "380 400",
     "unite": "habitants",
     "annee": "1er janvier 2025",
     "reference_france": "68,4 M (France entière, estimation 2024)",
     "lecture": "384 160 au 1er janvier 2023 : le territoire continue de perdre des habitants.",
     "source": "Insee, Chiffres clés Guadeloupe, édition 2025 (estimations de population)",
     "url": "https://www.insee.fr/fr/statistiques/fichier/2017385/guadeloupe_chiffres_cles.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "evolution_demo",
     "label": "Évolution démographique",
     "valeur": -0.3,
     "valeur_affichee": "-0,3 % par an",
     "unite": "% par an",
     "annee": "2017-2023",
     "reference_france": "France : croissance positive",
     "lecture": "Environ 6 100 habitants en moins en six ans ; environ -6,6 % entre 2010 et 2020 (HCFEA).",
     "source": "Insee, L'essentiel sur la Guadeloupe ; HCFEA 2025",
     "url": "https://www.insee.fr/fr/statistiques/4481456",
     "fiabilite": "verifie"
    },
    {
     "cle": "moins_20",
     "label": "Part des moins de 20 ans",
     "valeur": 25.9,
     "valeur_affichee": "25,9 %",
     "unite": "%",
     "annee": "2017",
     "reference_france": null,
     "lecture": "Contre 37,6 % en 1990 ; âge médian 45,6 ans en 2020 (France métropolitaine : 41,1). Part des moins de 25 ans non trouvée.",
     "source": "HCFEA, Diversité des DROM : Guadeloupe (déc. 2025), d'après Insee",
     "url": "https://hcfea.gouv.fr/sites/hcfea/files/2025-12/07_diversite_des_drom_guadeloupe.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "pib_hab",
     "label": "PIB par habitant",
     "valeur": 28700,
     "valeur_affichee": "28 700 €",
     "unite": "euros",
     "annee": "2024",
     "reference_france": "Moyenne nationale non vérifiée ici : ratio non calculé",
     "lecture": "La page « L'essentiel » donne 29 100 € pour la même année ; écart entre deux publications Insee à signaler, ordre de grandeur 29 000 €.",
     "source": "Insee, Chiffres clés Guadeloupe 2025 ; Insee, L'essentiel sur la Guadeloupe",
     "url": "https://www.insee.fr/fr/statistiques/fichier/2017385/guadeloupe_chiffres_cles.pdf",
     "fiabilite": "probable"
    },
    {
     "cle": "pauvrete",
     "label": "Taux de pauvreté (seuil national, 60 %)",
     "valeur": 34.5,
     "valeur_affichee": "34,5 %",
     "unite": "%",
     "annee": "2017",
     "reference_france": "15,3 % (France métropolitaine, Martinique et La Réunion, 2021, Filosofi) ; 14 % France métropolitaine en 2017 selon HCFEA",
     "lecture": "Plus de deux fois le niveau national ; donnée ancienne (enquête Budget de famille 2017), non comparable strictement aux données Filosofi. Niveau de vie médian : 15 720 €/an.",
     "source": "Insee, Niveau de vie et pauvreté par région ; HCFEA 2025",
     "url": "https://www.insee.fr/fr/statistiques/7941411?sommaire=7941491",
     "fiabilite": "verifie",
     "reference_valeur": 15.3
    },
    {
     "cle": "chomage",
     "label": "Taux de chômage (BIT)",
     "valeur": 16.6,
     "valeur_affichee": "16,6 %",
     "unite": "%",
     "annee": "2025 (moyenne annuelle)",
     "reference_france": "France : environ 7 % (non vérifié dans cette session)",
     "lecture": "17 % en 2024 ; le texte Insee arrondit à 17 % pour 2025.",
     "source": "Insee, L'essentiel sur la Guadeloupe (enquête Emploi)",
     "url": "https://www.insee.fr/fr/statistiques/4481456",
     "fiabilite": "verifie",
     "reference_valeur": 7.0
    },
    {
     "cle": "chomage_jeunes",
     "label": "Chômage des 15-24 ans",
     "valeur": 32,
     "valeur_affichee": "32 %",
     "unite": "%",
     "annee": "2025",
     "reference_france": "Non vérifié",
     "lecture": "En hausse de 4 points sur un an.",
     "source": "Insee, L'essentiel sur la Guadeloupe",
     "url": "https://www.insee.fr/fr/statistiques/4481456",
     "fiabilite": "verifie"
    },
    {
     "cle": "neet",
     "label": "Jeunes ni en emploi, ni en études, ni en formation (15-29 ans)",
     "valeur": 27.3,
     "valeur_affichee": "27,3 %",
     "unite": "%",
     "annee": "moyenne 2015-2019",
     "reference_france": "13,3 % en France (Insee Analyses n°63)",
     "lecture": "Environ 16 900 jeunes, soit deux fois le niveau national. Pour les 15-24 ans : environ 21 % en 2019 contre environ 10,6 % en France métropolitaine (Eurostat, via HCFEA).",
     "source": "Insee Analyses Guadeloupe n°63, 19 janvier 2023",
     "url": "https://www.insee.fr/fr/statistiques/6689926",
     "fiabilite": "verifie",
     "reference_valeur": 13.3
    },
    {
     "cle": "emploi_jeunes",
     "label": "Taux d'emploi des 15-24 ans",
     "valeur": 16.2,
     "valeur_affichee": "16,2 %",
     "unite": "%",
     "annee": "2017",
     "reference_france": "29,2 % (France métropolitaine)",
     "lecture": "Presque moitié moins qu'en France métropolitaine.",
     "source": "HCFEA 2025, d'après Insee",
     "url": "https://hcfea.gouv.fr/sites/hcfea/files/2025-12/07_diversite_des_drom_guadeloupe.pdf",
     "fiabilite": "verifie",
     "reference_valeur": 29.2
    },
    {
     "cle": "sans_diplome",
     "label": "Non-scolarisés de 15 ans et plus sans diplôme ou avec un diplôme de niveau collège",
     "valeur": 36.0,
     "valeur_affichee": "36,0 %",
     "unite": "%",
     "annee": "2023",
     "reference_france": "Non vérifié",
     "lecture": "Attention : ce n'est pas le taux « sans diplôme » des 25-34 ans demandé dans la liste commune, qui n'a pas été trouvé.",
     "source": "Insee, L'essentiel sur la Guadeloupe",
     "url": "https://www.insee.fr/fr/statistiques/4481456",
     "fiabilite": "probable"
    },
    {
     "cle": "lecture_jdc",
     "label": "Jeunes en difficulté de lecture (JDC)",
     "valeur": 33,
     "valeur_affichee": "33 %",
     "unite": "%",
     "annee": "2025",
     "reference_france": "13,7 % en France (environ 14 %)",
     "lecture": "Environ un jeune sur trois à la Journée défense et citoyenneté, soit plus du double de la moyenne nationale.",
     "source": "Ministère de l'Éducation nationale, DEPP, Note d'information JDC (2026-43)",
     "url": "https://www.education.gouv.fr/sites/default/files/document/educationnationaledepp-ni-2026-43-jdcpdf-521326.pdf",
     "fiabilite": "verifie",
     "reference_valeur": 13.7
    },
    {
     "cle": "prix",
     "label": "Écart de prix avec l'Hexagone",
     "valeur": 16,
     "valeur_affichee": "+16 %",
     "unite": "%",
     "annee": "2022",
     "reference_france": "Base 100 : France métropolitaine",
     "lecture": "Niveau général des prix ; écarts bien supérieurs pour l'alimentation (non attribué avec certitude dans la source consultée).",
     "source": "Insee, Chiffres clés Guadeloupe 2025 (comparaison spatiale de prix 2022)",
     "url": "https://www.insee.fr/fr/statistiques/fichier/2017385/guadeloupe_chiffres_cles.pdf",
     "fiabilite": "probable"
    },
    {
     "cle": "monoparentalite",
     "label": "Ménages monoparentaux (spécifique)",
     "valeur": 41.1,
     "valeur_affichee": "41,1 %",
     "unite": "% des ménages avec enfants/familles (selon HCFEA)",
     "annee": "2017",
     "reference_france": "16,2 % (France métropolitaine)",
     "lecture": "53,4 % des mineurs vivent dans une famille monoparentale ; 18,1 % des 15-64 ans sont allocataires du RSA (fin 2017, contre 4,1 %).",
     "source": "HCFEA 2025, d'après Insee/Cnaf",
     "url": "https://hcfea.gouv.fr/sites/hcfea/files/2025-12/07_diversite_des_drom_guadeloupe.pdf",
     "fiabilite": "probable",
     "reference_valeur": 16.2
    },
    {
     "cle": "mortalite_inf",
     "label": "Mortalité infantile",
     "valeur": 6.8,
     "valeur_affichee": "6,8 ‰",
     "unite": "‰",
     "annee": "2024 (provisoire)",
     "reference_france": "3,6 ‰ (France métropolitaine)",
     "lecture": "Décès avant 1 an pour 1 000 naissances vivantes. Ancienne valeur : 8,5 ‰ en 2017 (HCFEA).",
     "source": "Eurostat, mortalité infantile par région NUTS 2 (demo_r_minfind)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_minfind/default/table",
     "fiabilite": "verifie"
    },
    {
     "cle": "idh",
     "label": "Indice de développement humain",
     "valeur": 0.86,
     "valeur_affichee": "0,86",
     "unite": "indice",
     "annee": "2022",
     "reference_france": null,
     "lecture": "IDH calculé pour les territoires ultramarins dans le cadre de la méthodologie PNUD ; France : 0,91.",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026) (IDH, rang mondial équivalent 44e)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "medecins",
     "label": "Médecins généralistes",
     "valeur": 156,
     "valeur_affichee": "156",
     "unite": "pour 100 000 hab.",
     "annee": "2025",
     "reference_france": null,
     "lecture": "Densité de médecins généralistes libéraux et salariés ; Hexagone : 147 (2023).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "emploi_15_64",
     "label": "Taux d'emploi des 15-64 ans",
     "valeur": 54,
     "valeur_affichee": "54 %",
     "unite": "%",
     "annee": "2024",
     "reference_france": null,
     "lecture": "Taux d'emploi tel que publié dans le tableau de bord IEDOM-IEOM (enquêtes Emploi Insee, ISEE, ISPF).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "fecondite",
     "label": "Indice de fécondité",
     "valeur": 1.81,
     "valeur_affichee": "1,81",
     "unite": "enfants par femme",
     "annee": "2024 (provisoire)",
     "reference_france": null,
     "lecture": "France entière : environ 1,6.",
     "source": "Eurostat, taux de fécondité par région NUTS 2 (demo_r_frate2)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_frate2/default/table",
     "fiabilite": "verifie"
    },
    {
     "cle": "niveau_vie",
     "label": "Niveau de vie médian annuel",
     "valeur": 15720,
     "valeur_affichee": "15 720 €",
     "unite": "€ par an",
     "annee": "2017",
     "reference_france": null,
     "lecture": "Enquête Budget de famille 2017 : non comparable strictement à Filosofi 2021. Hexagone : environ 23 000 € (2021).",
     "source": "Insee, Les revenus et le patrimoine des ménages, édition 2024 (fiche 21, niveau de vie et pauvreté par région)",
     "url": "https://www.insee.fr/fr/statistiques/fichier/7941411/RPM2024-F21.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "esperance_vie_f",
     "label": "Espérance de vie des femmes à la naissance",
     "valeur": 83.3,
     "valeur_affichee": "83,3 ans",
     "unite": "années",
     "annee": "2024",
     "reference_france": null,
     "lecture": "Ancienne valeur : 76,4 ans (hommes, 2019).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "esperance_vie_h",
     "label": "Espérance de vie des hommes à la naissance",
     "valeur": 76.0,
     "valeur_affichee": "76,0 ans",
     "unite": "années",
     "annee": "2024",
     "reference_france": null,
     "lecture": "Ancienne valeur : 76,4 ans (hommes, 2019).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    }
   ],
   "enjeux_cles": [
    "Emploi et insertion des jeunes : chômage de 32 % et 27 % de NEET chez les 15-29 ans.",
    "Maîtrise de la lecture et réussite éducative : 33 % de jeunes en difficulté de lecture à la JDC.",
    "Crise de l'eau : coupures répétées, défiance envers les institutions et le service public.",
    "Santé environnementale : chlordécone, maladies chroniques, obésité (57 % de surpoids chez les adultes en 2013).",
    "Pauvreté et familles monoparentales : 34,5 % de pauvreté, 41 % de familles monoparentales.",
    "Déclin démographique et vieillissement : âge médian de 45,6 ans, départ des jeunes.",
    "Mémoire et identité : esclavage, créole, gwoka et mas comme ressources de cohésion."
   ],
   "odd_prioritaires": [
    1,
    3,
    4,
    6,
    8,
    10,
    13
   ]
  },
  "fiche_as": {
   "synthese": "Les pratiques culturelles guadeloupéennes sont structurées par le gwoka (inscrit à l'UNESCO en 2014), le léwòz et le kannaval avec ses groupes de mas, qui sont aussi des formes collectives d'éducation et de lien social. L'écosystème institutionnel repose sur la DAC, la Scène nationale L'Artchipel, le Mémorial ACTe, des festivals (Terre de Blues, Gwoka de Sainte-Anne) et des collectivités actives via des appels à projets. Le dispositif Culture et Santé (convention ARS-DAC du 17 juillet 2024) et les appels à projets de politique de la ville ouvrent des financements. Les angles morts sont les structures hybrides entre ONG de développement et artistes, la fragilité des lieux (Centre des arts de Pointe-à-Pitre, gouvernance du Mémorial ACTe) et la faible visibilité des collectifs de quartier. Cette fiche est incomplète : la recherche a été limitée par l'épuisement des outils de recherche en cours de session ; les acteurs de niche et les contacts nominatifs restent à compléter.",
   "ecosysteme_institutionnel": "L'État intervient par la DAC (Baillif), le rectorat (DAAC) et l'ARS ; les contrats de ville sont pilotés notamment par Cap Excellence pour Pointe-à-Pitre, Les Abymes et Baie-Mahault, avec des appels à projets annuels (2025, 2026) et la Cité éducative. La Région (Ary Chalus) préside le conseil d'administration du Mémorial ACTe ; le Département (Guy Losbar) cofinance L'Artchipel et soutient la création et les tiers-lieux. L'EAC est cofinancée par l'État, le rectorat, la Région et le Département selon la DAC.",
   "acteurs": [
    {
     "nom": "Direction des affaires culturelles (DAC) de Guadeloupe, Saint-Barthélemy et Saint-Martin",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Service déconcentré du ministère de la Culture, installé au 476 rue des Pères Blancs, 97123 Baillif (accueil sur rendez-vous). Deux pôles : Patrimoines ; Création et transmission (arts visuels, cinéma, EAC, livre, musées, spectacle vivant).",
     "pratiques_as": "Action culturelle et territoriale : EAC avec le rectorat (ateliers artistiques, appel à projets), CLEA, résidences-mission en quartiers prioritaires de la politique de la ville, convention Culture et Santé signée avec l'ARS le 17 juillet 2024, appels à projets Culture-Santé 2025 et 2026.",
     "point_focal": {
      "nom": "Laurence Selbonne",
      "fonction": "Conseillère Action culturelle et territoriale (Pôle Création et Transmission)",
      "email": "laurence.selbonne@culture.gouv.fr (publié sur la page DAC)",
      "telephone": "0590 41 14 54 (la page indique aussi 0590 41 14 59 : à confirmer par appel)",
      "source_contact": "https://www.culture.gouv.fr/regions/dac-guadeloupe/Disciplines-et-secteurs-a-la-DAC-Guadeloupe/action-culturelle-et-territoriale-en-guadeloupe-saint-barthelemy-et-saint-martin"
     },
     "site": "https://www.culture.gouv.fr/regions/dac-guadeloupe",
     "fiabilite": "verifie",
     "sources": [
      "https://www.culture.gouv.fr/regions/dac-guadeloupe/la-direction-des-affaires-culturelles-dac-de-guadeloupe",
      "https://www.culture.gouv.fr/regions/dac-guadeloupe/Disciplines-et-secteurs-a-la-DAC-Guadeloupe/action-culturelle-et-territoriale-en-guadeloupe-saint-barthelemy-et-saint-martin",
      "https://www.culture.gouv.fr/regions/dac-guadeloupe/signature-de-la-convention-culture-et-sante-entre-l-ars-et-la-dac-guadeloupe-le-17-juillet-2024"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "scolaires",
      "quartiers prioritaires",
      "établissements de santé"
     ],
     "ce_quil_fait": "Service de l'État qui pilote l'EAC avec le rectorat, le dispositif CLEA, des résidences-mission en quartiers prioritaires et la convention Culture et Santé.",
     "pertinence_etude": "Financeur et prescripteur public incontournable ; entretien 1 pour cartographier les dispositifs A&S existants.",
     "source_url": "https://www.culture.gouv.fr/regions/dac-guadeloupe/la-direction-des-affaires-culturelles-dac-de-guadeloupe",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "L'Artchipel, Scène nationale de la Guadeloupe",
     "type": "Scène nationale",
     "categorie": "culture",
     "description": "Scène nationale installée à Basse-Terre, dirigée par Gérard Poumaroux (nomination annoncée en 2016, toujours cité comme directeur en octobre 2024). Budget annuel de 2,6 M€ en 2022 (environ 70 % de subventions). Bâtiment en réhabilitation (2,6 M€ État/Département) avec reprise de la grande salle annoncée pour fin janvier 2025.",
     "pratiques_as": "Programmation de spectacle vivant et de pièces à portée mémorielle (Toussaint Louverture, « Zengenlen »), accueil de scolaires (bulletins de réservation du rectorat), sujet chlordécone porté sur des scènes nationales (« Tropique du Képone »). Pratiques participatives propres à documenter par entretien.",
     "point_focal": {
      "nom": "Gérard Poumaroux",
      "fonction": "Directeur général (page « équipe » du site officiel)",
      "email": null,
      "telephone": null,
      "source_contact": "https://lartchipel.com/equipe/ (consulté le 2026-11-26)"
     },
     "site": "https://lartchipel.com",
     "fiabilite": "verifie",
     "sources": [
      "https://rci.fm/guadeloupe/infos/Culture/LArtchipel-doit-composer-entre-des-travaux-et-la-continuite-de-la-vie-culturelle",
      "https://outremers360.com/bassin-atlantique-appli/guadeloupe-letat-signe-un-investissement-d1-3-million-deuros-pour-poursuivre-la-rehabilitation-de-lartchipel",
      "https://www.culture.gouv.fr/Presse/Archives-Presse/Archives-Communiques-de-presse-2012-2018/Annee-2016/Nomination-de-Gerard-Poumaroux-a-la-direction-de-l-Artchipel-scene-nationale-de-Guadeloupe",
      "https://rci.fm/guadeloupe/node/5042333",
      "https://lartchipel.com/contact/",
      "https://lartchipel.com/equipe/"
     ],
     "contact_generique": {
      "email": "contact@lartchipel.com",
      "telephone": "+33 590 99 97 22",
      "adresse": "Boulevard du Gouverneur Général Félix Eboué, 97100 Basse-Terre",
      "formulaire": "https://lartchipel.com/contact/"
     },
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "théâtre",
      "musique",
      "danse"
     ],
     "publics": [
      "scolaires"
     ],
     "ce_quil_fait": "Scène nationale de Basse-Terre : programmation de spectacle vivant, pièces à portée mémorielle, accueil de scolaires et sujet chlordécone porté sur scène.",
     "pertinence_etude": "Organisateur potentiel (salle, notoriété) et acteur de l'entretien 2 sur la médiation artistique.",
     "source_url": "https://rci.fm/guadeloupe/infos/Culture/LArtchipel-doit-composer-entre-des-travaux-et-la-continuite-de-la-vie-culturelle",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Mémorial ACTe (Caribbean Centre of Expressions and Memory of the Slave Trade and Slavery)",
     "type": "Établissement culturel (société publique locale / SAS à capitaux publics)",
     "categorie": "hybride",
     "description": "Centre de mémoire de la traite et de l'esclavage à Pointe-à-Pitre, ouvert en 2015, présidé au conseil d'administration par le président de la Région. Isabelle Vestris a été nommée directrice générale fin 2024 (portrait Ouest-France, décembre 2024 ; JOHO, avril 2025). Gouvernance historiquement instable (révocations en 2023, enquête de la Cour des comptes citée dans la presse) ; un article de septembre 2026 évoque un lieu « toujours en tension » : situation actuelle à confirmer.",
     "pratiques_as": "Mémoire, histoire et création contemporaine ; potentiel d'accueil de formats d'ateliers et de médiation vers les jeunes. Pratiques A&S précises non vérifiées.",
     "point_focal": {
      "nom": "Isabelle Vestris",
      "fonction": "Directrice générale (nommée sur proposition du CA, RCI, 9-11 déc. 2024)",
      "email": null,
      "telephone": "0590 25 16 00 (annuaire public acceslibre.beta.gouv.fr, à confirmer sur le site officiel)",
      "source_contact": "https://rci.fm/guadeloupe/infos/Societe/Isabelle-Vestris-nouvelle-directrice-generale-du-Memorial-ACTe (consulté le 2026-11-26)"
     },
     "site": "https://memorial-acte.fr",
     "fiabilite": "probable",
     "sources": [
      "https://www.ouest-france.fr/region-guadeloupe/portrait-qui-est-isabelle-vestris-nouvelle-directrice-du-memorial-de-lesclavage-en-guadeloupe-6a56eda4-b92f-11ef-a8ef-6a33ebd211b2",
      "https://joho-magazine.com/2025/04/isabelle-vestris-et-le-macte-une-longue-histoire",
      "https://www.antanlontan-guadeloupe.fr/2026/09/18/memorial-acte-lhistoire-dun-lieu-de-memoire-toujours-en-tension/",
      "https://lecourrierdeguadeloupe.com/clash-rincon-chalus-le-memorial-acte-a-nouveau-sans-directeur/",
      "https://rci.fm/guadeloupe/infos/Societe/Isabelle-Vestris-nouvelle-directrice-generale-du-Memorial-ACTe",
      "https://acceslibre.beta.gouv.fr/app/971-pointe-a-pitre/a/musee/erp/memorial-acte/"
     ],
     "contact_generique": {
      "adresse": "Rue Vincent Raspail, 97110 Pointe-à-Pitre"
     },
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "patrimoine",
      "arts visuels"
     ],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "Centre de mémoire de la traite et de l'esclavage à Pointe-à-Pitre : mémoire, histoire et création contemporaine ; pratiques A&S précises non vérifiées.",
     "pertinence_etude": "Lieu symbolique et neutre, recommandé comme hôte de l'atelier ; capacité d'accueil et programme A&S à confirmer.",
     "source_url": "https://www.ouest-france.fr/region-guadeloupe/portrait-qui-est-isabelle-vestris-nouvelle-directrice-du-memorial-de-lesclavage-en-guadeloupe-6a56eda4-b92f-11ef-a8ef-6a33ebd211b2",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Région Guadeloupe",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Collectivité régionale, présidée par Ary Chalus (cité comme président de la Région en juillet 2023). Préside le conseil d'administration du Mémorial ACTe. Compétences : développement économique, formation, culture/patrimoine en partenariat avec l'État.",
     "pratiques_as": "Cofinance l'EAC avec le rectorat et la DAC (conventions citées par la DAC). Dispositifs régionaux précis de soutien aux arts : non trouvés dans cette session.",
     "point_focal": {
      "nom": "Ary Chalus",
      "fonction": "Président du Conseil régional",
      "email": null,
      "telephone": null,
      "source_contact": "https://lecourrierdeguadeloupe.com/clash-rincon-chalus-le-memorial-acte-a-nouveau-sans-directeur/"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://lecourrierdeguadeloupe.com/clash-rincon-chalus-le-memorial-acte-a-nouveau-sans-directeur/"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "ce_quil_fait": "Collectivité régionale, cofinance l'EAC avec le rectorat et la DAC et préside le CA du Mémorial ACTe.",
     "pertinence_etude": "Cofinanceur potentiel et tutelle du Mémorial ACTe ; à informer de la démarche.",
     "source_url": "https://lecourrierdeguadeloupe.com/clash-rincon-chalus-le-memorial-acte-a-nouveau-sans-directeur/",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Département de la Guadeloupe (Conseil départemental)",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Collectivité présidée par Guy Losbar (investiture en juillet 2021 ; lettre ouverte publiée sur cg971.fr en mai 2026). Cofinance la réhabilitation de L'Artchipel avec l'État ; gère les appels à création et à projets de tiers-lieux.",
     "pratiques_as": "Appel à création « Créations hybrides » (règlement édition V, 2026) et programme d'appui aux tiers-lieux (2025) : dispositifs à examiner pour le financement A&S.",
     "point_focal": {
      "nom": "Guy Losbar",
      "fonction": "Président du Conseil départemental",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.cg971.fr/wp-content/uploads/2021/07/Discours-investiture-PCD-01072021.pdf"
     },
     "site": "https://www.cg971.fr",
     "fiabilite": "probable",
     "sources": [
      "https://www.cg971.fr/wp-content/uploads/2026/03/REGLEMENT-AAC-CREATIONS-HYBRIDES-2026-EDITION-V.pdf",
      "https://cg971.fr/wp-content/uploads/2025/02/2025025_PROG_Tiers-Lieux.pdf",
      "https://www.cg971.fr/wp-content/uploads/2026/05/LETTRE-OUVERTE_Guy-LOSBAR.pdf"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "ce_quil_fait": "Collectivité départementale : appel « Créations hybrides » (2026), appui aux tiers-lieux (2025) et cofinancement de la réhabilitation de L'Artchipel.",
     "pertinence_etude": "Dispositifs de financement à examiner pour un futur soutien A&S ; compétence sociale du Département.",
     "source_url": "https://www.cg971.fr/wp-content/uploads/2026/03/REGLEMENT-AAC-CREATIONS-HYBRIDES-2026-EDITION-V.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Agence régionale de santé (ARS) Guadeloupe, programme Culture et Santé",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Cosignataire avec la DAC de la convention « Culture et Santé » du 17 juillet 2024 ; publie des appels à projets Culture et Santé (2024, 2025) et un appel à projets contre les impacts du chlordécone.",
     "pratiques_as": "Financement de projets artistiques en établissements de santé et médico-sociaux ; appui à la prévention (chlordécone).",
     "point_focal": {
      "nom": null,
      "fonction": "Référent Culture et Santé : nom non trouvé",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.guadeloupe.ars.sante.fr/culture-et-sante_?parent=16140"
     },
     "site": "https://www.guadeloupe.ars.sante.fr",
     "fiabilite": "verifie",
     "sources": [
      "https://www.guadeloupe.ars.sante.fr/culture-et-sante_?parent=16140",
      "https://www.guadeloupe.ars.sante.fr/media/134558/download",
      "https://www.karibinfo.com/news/guadeloupe-lars-sengage-au-cote-de-la-dac-pour-la-culture/",
      "https://rci.fm/guadeloupe/infos/Sante/LARS-lance-un-appel-projet-contre-les-impacts-du-chlordecone-en-Guadeloupe"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "patients",
      "établissements médico-sociaux"
     ],
     "ce_quil_fait": "Cosignataire de la convention Culture et Santé (17 juillet 2024) ; publie des appels à projets Culture et Santé et chlordécone.",
     "pertinence_etude": "Passerelle entre art et santé publique, utile pour les projets chlordécone.",
     "source_url": "https://www.guadeloupe.ars.sante.fr/culture-et-sante_?parent=16140",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Communauté d'agglomération Cap Excellence (contrat de ville)",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Intercommunalité de Pointe-à-Pitre, Les Abymes et Baie-Mahault, pilote du contrat de ville ; publie chaque année une note de cadrage et un appel à projets (2025, 2026), avec les volets Cité éducative et « Quartiers en vacances ».",
     "pratiques_as": "Appels à projets politique de la ville pouvant financer des actions culturelles en quartiers prioritaires.",
     "point_focal": {
      "nom": null,
      "fonction": "Service cohésion sociale / contrat de ville : nom non trouvé",
      "email": null,
      "telephone": null,
      "source_contact": "https://capexcellence.net/docs/cohesion-sociale/contrat-de-ville/annee-2026-1/2877-note-de-cadrage-2026"
     },
     "site": "https://www.capexcellence.net",
     "fiabilite": "verifie",
     "sources": [
      "https://capexcellence.net/docs/cohesion-sociale/contrat-de-ville/annee-2026-1/2877-note-de-cadrage-2026",
      "https://www.capexcellence.net/mon-agglo/la-communaute/documentation/cohesion-sociale/contrat-de-ville/annee-2025/2279-note-de-cadrage-appel-a-projets-2025-v6/file",
      "https://rci.fm/guadeloupe/communiques/APPEL-PROJETS-2026-CONTRAT-DE-VILLE-CITE-EDUCATIVE-QUARTIERS-EN-VACANCES"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "quartiers prioritaires"
     ],
     "ce_quil_fait": "Intercommunalité de Pointe-à-Pitre, Les Abymes et Baie-Mahault ; pilote le contrat de ville et son appel à projets annuel pouvant financer des actions culturelles.",
     "pertinence_etude": "Source de financement en quartiers prioritaires ; interlocuteur pour l'ancrage local.",
     "source_url": "https://capexcellence.net/docs/cohesion-sociale/contrat-de-ville/annee-2026-1/2877-note-de-cadrage-2026",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Festival Terre de Blues (Marie-Galante)",
     "type": "Festival",
     "categorie": "culture",
     "description": "Festival de musique de Marie-Galante dont la 24e édition (2026) était placée sous le thème « Mémoire et pulsations ». Cyril Coudou en détaille la programmation dans RCI (rôle exact non vérifié).",
     "pratiques_as": "Festival de rayonnement caribéen sur l'île ; dimension sociale et mémorielle à documenter.",
     "point_focal": {
      "nom": "Cyril Coudou",
      "fonction": "Interlocuteur du festival cité par RCI (fonction à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://rci.fm/node/5523909"
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://outremers360.com/bassin-atlantique-appli/festival-terre-de-blues-2026-de-marie-galante-une-24eme-edition-placee-sous-le-double-theme-de-la-memoire-et-des-pulsations",
      "https://rci.fm/node/5523909"
     ],
     "type_norm": "festival",
     "disciplines": [
      "musique"
     ],
     "ce_quil_fait": "Festival de musique de Marie-Galante (24e édition en 2026, thème « Mémoire et pulsations »).",
     "pertinence_etude": "Terrain insulaire hors Grande-Terre ; dimension sociale à documenter avant toute invitation.",
     "source_url": "https://outremers360.com/bassin-atlantique-appli/festival-terre-de-blues-2026-de-marie-galante-une-24eme-edition-placee-sous-le-double-theme-de-la-memoire-et-des-pulsations",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Festival de Gwoka de Sainte-Anne",
     "type": "Festival",
     "categorie": "culture",
     "description": "Festival consacré au gwoka (inscrit au patrimoine culturel immatériel de l'humanité de l'UNESCO en 2014) ; 39e édition en 2026 d'après Outremers360.",
     "pratiques_as": "Transmission et valorisation du gwoka, tambour ka, chant et danse ; ancrage identitaire et intergénérationnel.",
     "point_focal": {
      "nom": null,
      "fonction": "Organisation : nom non trouvé",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://outremers360.com/bassin-atlantique-appli/festival-de-gwoka-2026-de-sainte-anne-en-guadeloupe-une-39eme-edition-qui-met-en-lumiere-le-rayonnement-international-du-gwoka",
      "https://ich.unesco.org/fr/RL/le-gwoka-musique-chants-danses-et-pratique-culturelle-representatif-de-l-identite-guadeloupeenne-00991"
     ],
     "type_norm": "festival",
     "disciplines": [
      "musique",
      "danse",
      "patrimoine"
     ],
     "publics": [
      "intergénérationnel"
     ],
     "ce_quil_fait": "Festival de valorisation du gwoka (tambour ka, chant, danse), patrimoine UNESCO ; 39e édition en 2026.",
     "pertinence_etude": "Illustre la transmission du patrimoine immatériel ; invité pertinent pour l'axe identité.",
     "source_url": "https://outremers360.com/bassin-atlantique-appli/festival-de-gwoka-2026-de-sainte-anne-en-guadeloupe-une-39eme-edition-qui-met-en-lumiere-le-rayonnement-international-du-gwoka",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Kolectif mas Kiltirel",
     "type": "Collectif d'artistes",
     "categorie": "culture",
     "description": "Collectif carnavalesque guadeloupéen qui a lancé sa saison carnavalesque (RCI). Date de création, effectifs et responsables à vérifier.",
     "pratiques_as": "Mas, kannaval et transmission culturelle ; lien avec les groupes à po (Akiyo, Voukoum, etc.) à documenter.",
     "point_focal": {
      "nom": null,
      "fonction": "Responsable : nom non trouvé",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://rci.fm/guadeloupe/infos/Culture/Le-Kolectif-mas-Kiltirel-lance-sa-saison-carnavalesque"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "danse",
      "musique"
     ],
     "ce_quil_fait": "Collectif de mas (carnaval) guadeloupéen ayant lancé sa saison carnavalesque ; effectifs et responsables à vérifier.",
     "pertinence_etude": "Représente les groupes à po et la culture populaire ; à confirmer avant invitation.",
     "source_url": "https://rci.fm/guadeloupe/infos/Culture/Le-Kolectif-mas-Kiltirel-lance-sa-saison-carnavalesque",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Mas Ka Klé",
     "type": "Association",
     "categorie": "hybride",
     "description": "Association de mas ayant mené un projet « mêlant culture et pédagogie » au carnaval de Dakar (RCI).",
     "pratiques_as": "Projet de médiation culturelle et pédagogique à l'international, lien avec la diaspora.",
     "point_focal": {
      "nom": null,
      "fonction": "Responsable : nom non trouvé",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://rci.fm/guadeloupe/infos/Societe/Mas-Ka-Kle-au-carnaval-de-Dakar-un-projet-melant-culture-et-pedagogie"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "danse",
      "musique"
     ],
     "publics": [
      "diaspora"
     ],
     "ce_quil_fait": "Association de mas ayant mené un projet culture et pédagogie au carnaval de Dakar.",
     "pertinence_etude": "Exemple de médiation culturelle internationale ; invité possible, existence à confirmer.",
     "source_url": "https://rci.fm/guadeloupe/infos/Societe/Mas-Ka-Kle-au-carnaval-de-Dakar-un-projet-melant-culture-et-pedagogie",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Centre des arts de Pointe-à-Pitre (projet de reconstruction) et ancien squat artistique",
     "type": "Tiers-lieu",
     "categorie": "hybride",
     "description": "Équipement municipal/intercommunal de Pointe-à-Pitre, au cœur d'un projet de réhabilitation (concertation 2022, nouveaux travaux) ; l'ancien squat d'artistes a pris fin (Outremers360).",
     "pratiques_as": "Lieu symbole du manque de politique culturelle structurée à Pointe-à-Pitre ; potentiel de lieu d'atelier selon avancement du chantier.",
     "point_focal": {
      "nom": null,
      "fonction": "Porteur du projet : nom non trouvé",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://rci.fm/guadeloupe/infos/Culture/Les-travaux-du-Centre-des-arts-et-de-la-culture-sont-lances",
      "https://outremers360.com/bassin-atlantique-appli/en-guadeloupe-la-fin-dun-squat-artistique-emblematique-ne-du-vide-des-politiques-culturelles"
     ],
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "arts visuels"
     ],
     "ce_quil_fait": "Équipement de Pointe-à-Pitre en projet de réhabilitation ; l'ancien squat d'artistes a pris fin.",
     "pertinence_etude": "Révèle les besoins en lieux de création ; lieu d'atelier possible selon l'avancement du chantier.",
     "source_url": "https://rci.fm/guadeloupe/infos/Culture/Les-travaux-du-Centre-des-arts-et-de-la-culture-sont-lances",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Université des Antilles, pôle Guadeloupe (AIHP-GEODE, LC2S)",
     "type": "Université/Laboratoire",
     "categorie": "recherche",
     "description": "Établissement bi-pôles (Guadeloupe, Martinique). Le laboratoire AIHP-GEODE (histoire, géographie) et le LC2S (sociologie, société et culture) ont été évalués par l'Hceres en 2022. L'université a adhéré à la charte des sciences et recherche participative en 2024.",
     "pratiques_as": "Recherche sur mémoires, territoires et société caribéenne ; recherche participative (délibération 2024-41).",
     "point_focal": {
      "nom": null,
      "fonction": "Direction des laboratoires : nom non vérifié",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.univ-antilles.fr",
     "fiabilite": "probable",
     "sources": [
      "https://hceres.fr/sites/default/files/media/publications/rapports_evaluations/pdf/B2022-EV-9710585J-DER-PUR220022440-035112-RF.pdf",
      "https://univ-antilles.fr/sites/default/files/medias/deliberation_2024-41_adhesion_a_la_charte_des_sciences_et_recherche_participative_en_france.pdf",
      "https://aihp-geode.univ-antilles.fr"
     ],
     "type_norm": "université / recherche",
     "disciplines": [
      "patrimoine",
      "arts visuels"
     ],
     "ce_quil_fait": "Laboratoires AIHP-GEODE et LC2S sur mémoires, territoires et société caribéenne ; recherche participative.",
     "pertinence_etude": "Réservoir d'évaluateurs ; universitaire de l'entretien 3 à identifier.",
     "source_url": "https://hceres.fr/sites/default/files/media/publications/rapports_evaluations/pdf/B2022-EV-9710585J-DER-PUR220022440-035112-RF.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Rectorat de la Guadeloupe, DAAC (délégation académique à l'action artistique et culturelle)",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Pilote l'éducation artistique et culturelle en temps scolaire avec la DAC ; cités par la DAC (appels à projets, commissions académiques).",
     "pratiques_as": "Ateliers artistiques, Collège et cinéma, Lycéens et apprentis au cinéma ; réservations spectacles scolaires.",
     "point_focal": {
      "nom": null,
      "fonction": "DAAC : nom non trouvé",
      "email": null,
      "telephone": null,
      "source_contact": "https://pedagogie.ac-guadeloupe.fr"
     },
     "site": "https://pedagogie.ac-guadeloupe.fr",
     "fiabilite": "probable",
     "sources": [
      "https://www.culture.gouv.fr/regions/dac-guadeloupe/Disciplines-et-secteurs-a-la-DAC-Guadeloupe/action-culturelle-et-territoriale-en-guadeloupe-saint-barthelemy-et-saint-martin",
      "https://pedagogie.ac-guadeloupe.fr/sites/default/files/2025-01/bulletin_de_reservation_3.pdf"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "scolaires"
     ],
     "ce_quil_fait": "Délégation académique à l'action culturelle : EAC en temps scolaire, Collège et cinéma, Lycéens et apprentis au cinéma.",
     "pertinence_etude": "Relais vers les établissements scolaires et jeunes publics.",
     "source_url": "https://www.culture.gouv.fr/regions/dac-guadeloupe/Disciplines-et-secteurs-a-la-DAC-Guadeloupe/action-culturelle-et-territoriale-en-guadeloupe-saint-barthelemy-et-saint-martin",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Santé publique France (Antilles) / INRAE Antilles, volet chlordécone",
     "type": "Service de l'État",
     "categorie": "recherche",
     "description": "Instances travaillant à la prévention et à la recherche sur le chlordécone ; SpF documente la co-conception de la prévention avec la population ; l'ANR a financé six projets « Chlordécone II ».",
     "pratiques_as": "Co-conception de prévention avec les habitants : porte d'entrée pour des démarches artistiques sur la contamination.",
     "point_focal": {
      "nom": null,
      "fonction": "Non trouvé",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.santepubliquefrance.fr",
     "fiabilite": "probable",
     "sources": [
      "https://www.santepubliquefrance.fr/regions-et-territoires/antilles/article/concevoir-la-prevention-avec-et-pour-la-population",
      "https://anr.fr/en/latest-news/read/news/appel-a-projets-chlordecone-ii-six-projets-laureats-pour-mieux-apprehender-les-situations-de-m/"
     ],
     "type_norm": "université / recherche",
     "disciplines": [
      "arts visuels"
     ],
     "publics": [
      "habitants"
     ],
     "ce_quil_fait": "Santé publique France et INRAE travaillent sur la prévention et la recherche chlordécone ; co-conception avec la population documentée.",
     "pertinence_etude": "Porte d'entrée scientifique pour une démarche artistique sur la contamination.",
     "source_url": "https://www.santepubliquefrance.fr/regions-et-territoires/antilles/article/concevoir-la-prevention-avec-et-pour-la-population",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Fonds Metis (AFD), précédent sargasses 2021",
     "type": "Fondation",
     "categorie": "financeur",
     "description": "Le Fonds Metis a soutenu en 2021 un projet Caraïbes sur les sargasses (roman graphique « Sargassum : story of a brown tide »), à la suite de la conférence internationale sur les sargasses tenue en Guadeloupe du 23 au 26 octobre 2019.",
     "pratiques_as": "Précédent régional de mobilisation artistique sur un enjeu environnemental.",
     "point_focal": {
      "nom": null,
      "fonction": "Non applicable",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://metis.afd.fr",
     "fiabilite": "verifie",
     "sources": [
      "https://metis.afd.fr/en/project/sargassum-story-of-a-brown-tide/",
      "https://metis.afd.fr/wp-content/uploads/2024/09/CARAIBES_2021.pdf",
      "https://anr.fr/actus/details/news/conference-internationale-sur-les-sargasses-du-23-au-26-octobre-2019-en-guadeloupe/"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "arts visuels"
     ],
     "ce_quil_fait": "Le Fonds Metis a soutenu en 2021 un projet Caraïbes sur les sargasses (roman graphique).",
     "pertinence_etude": "Précédent régional de mobilisation artistique à capitaliser dans l'étude.",
     "source_url": "https://metis.afd.fr/en/project/sargassum-story-of-a-brown-tide/",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Agora Kilti — espace de coworking culturel de Cap Excellence (Les Abymes)",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Espace de la Communauté d'agglomération Cap Excellence (zone de Morne Vergain, Les Abymes) ouvert aux professionnels, amateurs et associations culturels ; appel à projets 2026 (lettrage et fresque).",
     "pratiques_as": "Accès à des espaces de travail, soutien à des projets, petits événements culturels (cahier des charges 2026).",
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "arts visuels",
      "théâtre",
      "danse",
      "musique",
      "cinéma/audiovisuel"
     ],
     "publics": [
      "acteurs culturels",
      "associations"
     ],
     "ce_quil_fait": "Tiers-lieu culturel intercommunal à destination des professionnels et associations de la culture.",
     "pertinence_etude": "Lieu d'accueil possible pour un atelier hors Basse-Terre ; à relier au contrat de ville de Cap Excellence.",
     "site": "https://capexcellence.net/docs/publications/3048-cahier-des-charges-agrora-kilti-2026",
     "source_url": "https://capexcellence.net/docs/publications/3048-cahier-des-charges-agrora-kilti-2026",
     "fiabilite": "verifie",
     "point_focal": null,
     "sources": [
      "https://capexcellence.net/docs/publications/3048-cahier-des-charges-agrora-kilti-2026"
     ],
     "fiabilite_enrichissement": "verifie",
     "ajout_passe3": true
    }
   ],
   "pratiques": [
    "Gwoka et léwòz : transmission intergénérationnelle (festival de Gwoka de Sainte-Anne, 39e édition en 2026).",
    "Mas et kannaval : collectifs comme le Kolectif mas Kiltirel, projet pédagogique Mas Ka Klé à Dakar.",
    "Théâtre et mémoire à L'Artchipel (Toussaint Louverture, « Zengenlen ») avec accueil de scolaires.",
    "Culture et santé : appels à projets ARS-DAC 2024-2026 pour des projets en établissements de santé.",
    "Chlordécone en scène : « Tropique du Képone » sur des scènes nationales, et projets de prévention co-conçus avec la population (Santé publique France).",
    "Politique de la ville : appels à projets annuels, Cité éducative Pointe-à-Pitre/Les Abymes, résidences-mission en QPV.",
    "Éducation artistique et culturelle : ateliers artistiques, CLEA, Collège et cinéma.",
    "Roman graphique sur les sargasses (Metis, 2021), suite à la conférence internationale de 2019."
   ],
   "difficultes": [
    "Fragilité de lieux emblématiques (Centre des arts de Pointe-à-Pitre, réhabilitation de L'Artchipel).",
    "Gouvernance instable du Mémorial ACTe.",
    "Financements dépendants d'appels à projets annuels de courte durée.",
    "Peu de passerelles entre acteurs du développement (eau, santé, éducation) et artistes.",
    "Insularité et dispersion (Marie-Galante, Les Saintes, Basse-Terre/Grande-Terre) qui renchérissent les déplacements.",
    "Pauvreté et précarité des artistes et des publics visés (pauvreté 34,5 %).",
    "Départ des jeunes et vieillissement des pratiquants des formes traditionnelles.",
    "Lien parfois tendu avec les institutions (crise de l'eau, défiance)."
   ],
   "conditions_developpement": [
    "Ancrer les projets dans les quartiers prioritaires via les contrats de ville.",
    "S'appuyer sur la convention Culture et Santé ARS-DAC.",
    "Associer les praticiens du gwoka et du mas comme médiateurs.",
    "Contractualiser sur plusieurs années et non par appel à projets annuel.",
    "Mutualiser les lieux (L'Artchipel, Mémorial ACTe, tiers-lieux).",
    "Relier la recherche (Université des Antilles) aux projets pour l'évaluation.",
    "Traiter en priorité les thèmes de l'eau, du chlordécone et des sargasses."
   ],
   "politiques_financements": [
    {
     "nom": "Culture et Santé (ARS et DAC)",
     "description": "Appels à projets 2024, 2025 et 2026 issus de la convention du 17 juillet 2024.",
     "url": "https://www.guadeloupe.ars.sante.fr/culture-et-sante_?parent=16140"
    },
    {
     "nom": "Contrat de ville, Cité éducative et Quartiers en vacances",
     "description": "Appels à projets annuels portés par l'État et Cap Excellence.",
     "url": "https://rci.fm/guadeloupe/communiques/APPEL-PROJETS-2026-CONTRAT-DE-VILLE-CITE-EDUCATIVE-QUARTIERS-EN-VACANCES"
    },
    {
     "nom": "CLEA et EAC (DAC, rectorat, collectivités)",
     "description": "Contrats locaux d'éducation artistique ; ateliers artistiques en temps scolaire.",
     "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Guadeloupe/Files/Appel-a-projet-CLEA"
    },
    {
     "nom": "Appel à création « Créations hybrides » 2026 (Département)",
     "description": "Règlement édition V publié en mars 2026.",
     "url": "https://www.cg971.fr/wp-content/uploads/2026/03/REGLEMENT-AAC-CREATIONS-HYBRIDES-2026-EDITION-V.pdf"
    },
    {
     "nom": "Programme Tiers-lieux (Département)",
     "description": "Programme de soutien daté de 2025.",
     "url": "https://cg971.fr/wp-content/uploads/2025/02/2025025_PROG_Tiers-Lieux.pdf"
    },
    {
     "nom": "Appel à projets ARS chlordécone",
     "description": "Financement d'actions contre les impacts du chlordécone.",
     "url": "https://rci.fm/guadeloupe/infos/Sante/LARS-lance-un-appel-projet-contre-les-impacts-du-chlordecone-en-Guadeloupe"
    }
   ],
   "precedents_metis": [
    "Caraïbes 2021 : roman graphique sur les sargasses (« Sargassum: story of a brown tide »), après la conférence internationale sur les sargasses de Guadeloupe (23-26 octobre 2019). Partenaires et artistes à vérifier dans la plaquette Metis."
   ],
   "bibliographie": [
    {
     "ref": "Insee, « L'essentiel sur… la Guadeloupe », consulté en novembre 2026.",
     "url": "https://www.insee.fr/fr/statistiques/4481456",
     "type": "web"
    },
    {
     "ref": "Insee, « Guadeloupe : chiffres clés », édition 2025.",
     "url": "https://www.insee.fr/fr/statistiques/fichier/2017385/guadeloupe_chiffres_cles.pdf",
     "type": "rapport"
    },
    {
     "ref": "Insee, « En Guadeloupe, un quart des jeunes de 15 à 29 ans ne sont ni en emploi, ni en études, ni en formation », Insee Analyses Guadeloupe n°63, 19 janvier 2023.",
     "url": "https://www.insee.fr/fr/statistiques/6689926",
     "type": "rapport"
    },
    {
     "ref": "Insee, « Insertion sociale et professionnelle des jeunes en Guadeloupe », Insee Analyses Guadeloupe n°15.",
     "url": "https://www.insee.fr/fr/statistiques/2501636",
     "type": "rapport"
    },
    {
     "ref": "HCFEA, « Diversité des DROM : la Guadeloupe », décembre 2025.",
     "url": "https://hcfea.gouv.fr/sites/hcfea/files/2025-12/07_diversite_des_drom_guadeloupe.pdf",
     "type": "rapport"
    },
    {
     "ref": "Observatoire des inégalités, « Outre-mer : une pauvreté et des inégalités de revenus bien plus élevées ».",
     "url": "https://www.inegalites.fr/pauvrete-outremer",
     "type": "web"
    },
    {
     "ref": "Ministère de l'Éducation nationale (DEPP), Note d'information, Journée défense et citoyenneté, 2026 (n°43).",
     "url": "https://www.education.gouv.fr/sites/default/files/document/educationnationaledepp-ni-2026-43-jdcpdf-521326.pdf",
     "type": "rapport"
    },
    {
     "ref": "UNESCO, « Le gwoka : musique, chants, danse et pratique culturelle représentatifs de l'identité guadeloupéenne », inscrit en 2014 (9.COM 10.17).",
     "url": "https://ich.unesco.org/fr/RL/le-gwoka-musique-chants-danses-et-pratique-culturelle-representatif-de-l-identite-guadeloupeenne-00991",
     "type": "web"
    },
    {
     "ref": "Ministère de la Culture, « Le gwoka, un pilier culturel de la Guadeloupe ».",
     "url": "https://www.culture.gouv.fr/fr/thematiques/patrimoine-culturel-immateriel/vivre-le-patrimoine-culturel-immateriel/reportages/le-gwoka-un-pilier-culturel-de-la-guadeloupe",
     "type": "web"
    },
    {
     "ref": "DAC Guadeloupe, Schéma d'orientation du développement des arts visuels (SODAVI), phase 1, mars 2023.",
     "url": "https://www.culture.gouv.fr/fr/Media/medias-creation-rapide/sodavi-phase-1-version-double-a4-mars-2023.pdf2",
     "type": "rapport"
    },
    {
     "ref": "Santé publique France, « Concevoir la prévention avec et pour la population » (chlordécone, Antilles).",
     "url": "https://www.santepubliquefrance.fr/regions-et-territoires/antilles/article/concevoir-la-prevention-avec-et-pour-la-population",
     "type": "web"
    },
    {
     "ref": "Fonds Metis, Caraïbes 2021 (sargasses).",
     "url": "https://metis.afd.fr/wp-content/uploads/2024/09/CARAIBES_2021.pdf",
     "type": "rapport"
    },
    {
     "ref": "Hceres, rapports d'évaluation des unités de recherche de l'Université des Antilles, 2022.",
     "url": "https://hceres.fr/sites/default/files/media/publications/rapports_evaluations/pdf/B2022-EV-9710585J-DER-PUR220022440-035112-RF.pdf",
     "type": "rapport"
    }
   ],
   "itw_strategiques": [
    {
     "nom": "Laurence Selbonne",
     "profil": "expert local",
     "fonction": "Conseillère Action culturelle et territoriale, DAC Guadeloupe, Saint-Barthélemy et Saint-Martin",
     "pourquoi": "Connaît l'ensemble des dispositifs (EAC, politique de la ville, culture-santé) et les porteurs de projets.",
     "contact": "0590 41 14 54 (ou 0590 41 14 59), publié sur la page DAC",
     "source": "https://www.culture.gouv.fr/regions/dac-guadeloupe/Disciplines-et-secteurs-a-la-DAC-Guadeloupe/action-culturelle-et-territoriale-en-guadeloupe-saint-barthelemy-et-saint-martin"
    },
    {
     "nom": "Gérard Poumaroux",
     "profil": "acteur de long cours",
     "fonction": "Directeur général, L'Artchipel Scène nationale de la Guadeloupe",
     "pourquoi": "Dix ans de direction d'une scène nationale ultramarine : regard sur les publics, les partenariats et les limites institutionnelles.",
     "contact": "contact@lartchipel.com ; +33 590 99 97 22 (contact générique publié)",
     "source": "https://rci.fm/guadeloupe/infos/Culture/LArtchipel-doit-composer-entre-des-travaux-et-la-continuite-de-la-vie-culturelle"
    },
    {
     "nom": "Universitaire à identifier (laboratoire AIHP-GEODE ou LC2S, Université des Antilles)",
     "profil": "universitaire",
     "fonction": "Enseignant-chercheur, pôle Guadeloupe",
     "pourquoi": "Éclairage scientifique sur mémoire, société et participation ; nom non vérifié dans cette session, ne pas inventer.",
     "contact": null,
     "source": "https://aihp-geode.univ-antilles.fr"
    }
   ]
  },
  "entites_a_convier": [
   {
    "nom": "DAC Guadeloupe, Saint-Barthélemy et Saint-Martin",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Pilote la politique A&S de l'État et connaît le tissu associatif.",
    "contact": "Laurence Selbonne, 0590 41 14 54",
    "url": "https://www.culture.gouv.fr/regions/dac-guadeloupe",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "scolaires",
     "quartiers prioritaires",
     "établissements de santé"
    ],
    "ce_quil_fait": "Service de l'État qui pilote l'EAC avec le rectorat, le dispositif CLEA, des résidences-mission en quartiers prioritaires et la convention Culture et Santé.",
    "pertinence_etude": "Financeur et prescripteur public incontournable ; entretien 1 pour cartographier les dispositifs A&S existants.",
    "source_url": "https://www.culture.gouv.fr/regions/dac-guadeloupe/la-direction-des-affaires-culturelles-dac-de-guadeloupe",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "L'Artchipel, Scène nationale",
    "type": "Scène nationale",
    "role_atelier": "organisateur_potentiel",
    "justification": "Lieu labellisé, équipe professionnelle, réseau scolaire et artistique.",
    "contact": "Gérard Poumaroux, directeur général ; contact@lartchipel.com ; +33 590 99 97 22 (site officiel, consulté le 2026-11-26)",
    "url": "https://lartchipel.com/contact/",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "théâtre",
     "musique",
     "danse"
    ],
    "publics": [
     "scolaires"
    ],
    "ce_quil_fait": "Scène nationale de Basse-Terre : programmation de spectacle vivant, pièces à portée mémorielle, accueil de scolaires et sujet chlordécone porté sur scène.",
    "pertinence_etude": "Organisateur potentiel (salle, notoriété) et acteur de l'entretien 2 sur la médiation artistique.",
    "source_url": "https://rci.fm/guadeloupe/infos/Culture/LArtchipel-doit-composer-entre-des-travaux-et-la-continuite-de-la-vie-culturelle",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Mémorial ACTe",
    "type": "Établissement culturel",
    "role_atelier": "organisateur_potentiel",
    "justification": "Capacité d'accueil à Pointe-à-Pitre, légitimité mémorielle ; gouvernance à surveiller.",
    "contact": "Isabelle Vestris, directrice générale (RCI, déc. 2024 ; à reconfirmer) ; 0590 25 16 00 (annuaire acceslibre)",
    "url": "https://memorial-acte.fr",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "patrimoine",
     "arts visuels"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Centre de mémoire de la traite et de l'esclavage à Pointe-à-Pitre : mémoire, histoire et création contemporaine ; pratiques A&S précises non vérifiées.",
    "pertinence_etude": "Lieu symbolique et neutre, recommandé comme hôte de l'atelier ; capacité d'accueil et programme A&S à confirmer.",
    "source_url": "https://www.ouest-france.fr/region-guadeloupe/portrait-qui-est-isabelle-vestris-nouvelle-directrice-du-memorial-de-lesclavage-en-guadeloupe-6a56eda4-b92f-11ef-a8ef-6a33ebd211b2",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Université des Antilles, pôle Guadeloupe",
    "type": "Université/Laboratoire",
    "role_atelier": "organisateur_potentiel",
    "justification": "Neutralité académique, locaux, lien avec la recherche participative.",
    "contact": null,
    "url": "https://www.univ-antilles.fr",
    "type_norm": "université / recherche",
    "disciplines": [
     "patrimoine",
     "arts visuels"
    ],
    "ce_quil_fait": "Laboratoires AIHP-GEODE et LC2S sur mémoires, territoires et société caribéenne ; recherche participative.",
    "pertinence_etude": "Réservoir d'évaluateurs ; universitaire de l'entretien 3 à identifier.",
    "source_url": "https://hceres.fr/sites/default/files/media/publications/rapports_evaluations/pdf/B2022-EV-9710585J-DER-PUR220022440-035112-RF.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "ARS Guadeloupe (Culture et Santé)",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Cofinance l'art en santé.",
    "contact": null,
    "url": "https://www.guadeloupe.ars.sante.fr/culture-et-sante_?parent=16140",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "patients",
     "établissements médico-sociaux"
    ],
    "ce_quil_fait": "Cosignataire de la convention Culture et Santé (17 juillet 2024) ; publie des appels à projets Culture et Santé et chlordécone.",
    "pertinence_etude": "Passerelle entre art et santé publique, utile pour les projets chlordécone.",
    "source_url": "https://www.guadeloupe.ars.sante.fr/culture-et-sante_?parent=16140",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Cap Excellence (contrat de ville)",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Finance l'action culturelle en quartiers prioritaires.",
    "contact": null,
    "url": "https://www.capexcellence.net",
    "type_norm": "collectivité",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "quartiers prioritaires"
    ],
    "ce_quil_fait": "Intercommunalité de Pointe-à-Pitre, Les Abymes et Baie-Mahault ; pilote le contrat de ville et son appel à projets annuel pouvant financer des actions culturelles.",
    "pertinence_etude": "Source de financement en quartiers prioritaires ; interlocuteur pour l'ancrage local.",
    "source_url": "https://capexcellence.net/docs/cohesion-sociale/contrat-de-ville/annee-2026-1/2877-note-de-cadrage-2026",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Département de la Guadeloupe",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Cofinanceur de L'Artchipel et de la création.",
    "contact": null,
    "url": "https://www.cg971.fr",
    "type_norm": "collectivité",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "ce_quil_fait": "Collectivité départementale : appel « Créations hybrides » (2026), appui aux tiers-lieux (2025) et cofinancement de la réhabilitation de L'Artchipel.",
    "pertinence_etude": "Dispositifs de financement à examiner pour un futur soutien A&S ; compétence sociale du Département.",
    "source_url": "https://www.cg971.fr/wp-content/uploads/2026/03/REGLEMENT-AAC-CREATIONS-HYBRIDES-2026-EDITION-V.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Région Guadeloupe",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Présidente du CA du Mémorial ACTe.",
    "contact": null,
    "url": null,
    "type_norm": "collectivité",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "ce_quil_fait": "Collectivité régionale, cofinance l'EAC avec le rectorat et la DAC et préside le CA du Mémorial ACTe.",
    "pertinence_etude": "Cofinanceur potentiel et tutelle du Mémorial ACTe ; à informer de la démarche.",
    "source_url": "https://lecourrierdeguadeloupe.com/clash-rincon-chalus-le-memorial-acte-a-nouveau-sans-directeur/",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Rectorat, DAAC",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Pilote de l'EAC en milieu scolaire.",
    "contact": null,
    "url": "https://pedagogie.ac-guadeloupe.fr",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "scolaires"
    ],
    "ce_quil_fait": "Délégation académique à l'action culturelle : EAC en temps scolaire, Collège et cinéma, Lycéens et apprentis au cinéma.",
    "pertinence_etude": "Relais vers les établissements scolaires et jeunes publics.",
    "source_url": "https://www.culture.gouv.fr/regions/dac-guadeloupe/Disciplines-et-secteurs-a-la-DAC-Guadeloupe/action-culturelle-et-territoriale-en-guadeloupe-saint-barthelemy-et-saint-martin",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Festival Terre de Blues",
    "type": "Festival",
    "role_atelier": "invite",
    "justification": "Festival majeur de Marie-Galante.",
    "contact": null,
    "url": "https://rci.fm/node/5523909",
    "type_norm": "festival",
    "disciplines": [
     "musique"
    ],
    "ce_quil_fait": "Festival de musique de Marie-Galante (24e édition en 2026, thème « Mémoire et pulsations »).",
    "pertinence_etude": "Terrain insulaire hors Grande-Terre ; dimension sociale à documenter avant toute invitation.",
    "source_url": "https://outremers360.com/bassin-atlantique-appli/festival-terre-de-blues-2026-de-marie-galante-une-24eme-edition-placee-sous-le-double-theme-de-la-memoire-et-des-pulsations",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Festival de Gwoka de Sainte-Anne",
    "type": "Festival",
    "role_atelier": "invite",
    "justification": "Porte le gwoka, patrimoine UNESCO.",
    "contact": null,
    "url": "https://outremers360.com/bassin-atlantique-appli/festival-de-gwoka-2026-de-sainte-anne-en-guadeloupe-une-39eme-edition-qui-met-en-lumiere-le-rayonnement-international-du-gwoka",
    "type_norm": "festival",
    "disciplines": [
     "musique",
     "danse",
     "patrimoine"
    ],
    "publics": [
     "intergénérationnel"
    ],
    "ce_quil_fait": "Festival de valorisation du gwoka (tambour ka, chant, danse), patrimoine UNESCO ; 39e édition en 2026.",
    "pertinence_etude": "Illustre la transmission du patrimoine immatériel ; invité pertinent pour l'axe identité.",
    "source_url": "https://outremers360.com/bassin-atlantique-appli/festival-de-gwoka-2026-de-sainte-anne-en-guadeloupe-une-39eme-edition-qui-met-en-lumiere-le-rayonnement-international-du-gwoka",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Kolectif mas Kiltirel",
    "type": "Collectif d'artistes",
    "role_atelier": "invite",
    "justification": "Voix du kannaval.",
    "contact": null,
    "url": "https://rci.fm/guadeloupe/infos/Culture/Le-Kolectif-mas-Kiltirel-lance-sa-saison-carnavalesque",
    "type_norm": "association / collectif",
    "disciplines": [
     "danse",
     "musique"
    ],
    "ce_quil_fait": "Collectif de mas (carnaval) guadeloupéen ayant lancé sa saison carnavalesque ; effectifs et responsables à vérifier.",
    "pertinence_etude": "Représente les groupes à po et la culture populaire ; à confirmer avant invitation.",
    "source_url": "https://rci.fm/guadeloupe/infos/Culture/Le-Kolectif-mas-Kiltirel-lance-sa-saison-carnavalesque",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Mas Ka Klé",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Expérience de médiation culturelle à l'international.",
    "contact": null,
    "url": "https://rci.fm/guadeloupe/infos/Societe/Mas-Ka-Kle-au-carnaval-de-Dakar-un-projet-melant-culture-et-pedagogie",
    "type_norm": "association / collectif",
    "disciplines": [
     "danse",
     "musique"
    ],
    "publics": [
     "diaspora"
    ],
    "ce_quil_fait": "Association de mas ayant mené un projet culture et pédagogie au carnaval de Dakar.",
    "pertinence_etude": "Exemple de médiation culturelle internationale ; invité possible, existence à confirmer.",
    "source_url": "https://rci.fm/guadeloupe/infos/Societe/Mas-Ka-Kle-au-carnaval-de-Dakar-un-projet-melant-culture-et-pedagogie",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Centre des arts de Pointe-à-Pitre (porteur du projet)",
    "type": "Tiers-lieu",
    "role_atelier": "invite",
    "justification": "Enjeu de lieu pour les artistes de la ville.",
    "contact": null,
    "url": "https://rci.fm/guadeloupe/infos/centre-des-arts",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "arts visuels"
    ],
    "ce_quil_fait": "Équipement de Pointe-à-Pitre en projet de réhabilitation ; l'ancien squat d'artistes a pris fin.",
    "pertinence_etude": "Révèle les besoins en lieux de création ; lieu d'atelier possible selon l'avancement du chantier.",
    "source_url": "https://rci.fm/guadeloupe/infos/Culture/Les-travaux-du-Centre-des-arts-et-de-la-culture-sont-lances",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Agora Kilti — espace de coworking culturel de Cap Excellence (Les Abymes)",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Lieu d'accueil possible pour un atelier hors Basse-Terre ; à relier au contrat de ville de Cap Excellence.",
    "contact": null,
    "url": "https://capexcellence.net/docs/publications/3048-cahier-des-charges-agrora-kilti-2026",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "arts visuels",
     "théâtre",
     "danse",
     "musique",
     "cinéma/audiovisuel"
    ],
    "publics": [
     "acteurs culturels",
     "associations"
    ],
    "ce_quil_fait": "Tiers-lieu culturel intercommunal à destination des professionnels et associations de la culture.",
    "pertinence_etude": "Lieu d'accueil possible pour un atelier hors Basse-Terre ; à relier au contrat de ville de Cap Excellence.",
    "source_url": "https://capexcellence.net/docs/publications/3048-cahier-des-charges-agrora-kilti-2026",
    "fiabilite_enrichissement": "verifie"
   }
  ],
  "organisateur_recommande": {
   "nom": "Mémorial ACTe (Pointe-à-Pitre)",
   "justification": "Situé dans l'agglomération la plus accessible (aéroport, transports), lieu de mémoire reconnu, capacité d'accueil. Réserve : gouvernance instable et sujet politiquement exposé, à vérifier avant d'engager la relation (neutralité). Cette recommandation est provisoire. Vérification 2026-11-26 : la presse (RCI, 9 déc. 2024) cite Raphaël Lapin comme président du conseil d'administration, et non Ary Chalus comme indiqué ailleurs dans la fiche ; page contact du site officiel inaccessible (JavaScript).",
   "alternative": "L'Artchipel, Scène nationale (Basse-Terre), ou à défaut l'Université des Antilles, pôle Guadeloupe"
  },
  "sources_generales": [
   "https://www.insee.fr/fr/statistiques/4481456",
   "https://www.insee.fr/fr/statistiques/fichier/2017385/guadeloupe_chiffres_cles.pdf",
   "https://hcfea.gouv.fr/sites/hcfea/files/2025-12/07_diversite_des_drom_guadeloupe.pdf",
   "https://www.culture.gouv.fr/regions/dac-guadeloupe",
   "https://metis.afd.fr/wp-content/uploads/2024/09/CARAIBES_2021.pdf"
  ],
  "date_verification": "2026-11-26"
 },
 {
  "id": "martinique",
  "nom": "Martinique",
  "statut": "Collectivité territoriale unique (DROM, art. 73 de la Constitution)",
  "bassin": "Atlantique — Caraïbes",
  "chef_lieu": "Fort-de-France",
  "coords": {
   "lat": 14.64,
   "lon": -61.02
  },
  "fuseau": "UTC-4",
  "accroche": "Une île vieillissante, chlordécone dans les corps et jeunesse qui part : l'art y est un outil de réparation et de reconnaissance encore peu outillé, que le défilé de Saint-Pierre a montré possible.",
  "fiche_developpement": {
   "synthese": "La Martinique perd 0,7 % d'habitants par an depuis 2014 (≈ 356 500 en 2024), vieillit (133 seniors de 65 ans et plus pour 100 jeunes de moins de 20 ans) et voit partir ses jeunes adultes. Le PIB par habitant atteint 29 300 € (2024), mais 30 % des ménages sont sous le seuil de pauvreté (2021), le chômage est de 13 % (2025) et touche 33 % des 15-29 ans, dont près d'un sur quatre est NEET. Un adulte sur huit est en difficulté face à l'écrit (2022-23) et les prix dépassent de 13,8 % ceux de l'Hexagone (2022). La pollution au chlordécone concerne 85,5 % des adultes (Kannari 2, 2024). La croissance dépend fortement du secteur public.",
   "indicateurs": [
    {
     "cle": "population",
     "label": "Population",
     "valeur": 356500,
     "valeur_affichee": "≈ 356 500",
     "unite": "habitants",
     "annee": "2024 (moyenne annuelle)",
     "reference_france": null,
     "lecture": "Recul de 0,7 % par an en moyenne depuis 2014. L'IEDOM retient 355 000 (2024) ; l'Insee indiquait 360 630 au 1er janvier 2023.",
     "source": "Insee Analyses Martinique n° 79, 30/09/2025",
     "url": "https://www.insee.fr/fr/statistiques/8649134",
     "fiabilite": "verifie"
    },
    {
     "cle": "evolution_demo",
     "label": "Évolution démographique",
     "valeur": -0.7,
     "valeur_affichee": "-0,7 % / an",
     "unite": "% par an (moyenne)",
     "annee": "2014-2024",
     "reference_france": null,
     "lecture": "Solde naturel négatif six années de suite (2025 : 2 920 naissances, 3 732 décès, provisoire) et départ des jeunes adultes.",
     "source": "Insee Analyses Martinique n° 79 ; Insee Flash Martinique n° 232 (mars 2026)",
     "url": "https://www.insee.fr/fr/statistiques/8902294",
     "fiabilite": "verifie"
    },
    {
     "cle": "vieillissement",
     "label": "Personnes de 60 ans et plus",
     "valeur": 36,
     "valeur_affichee": "36 %",
     "unite": "% de la population",
     "annee": "1er janvier 2026",
     "reference_france": null,
     "lecture": "133 personnes de 65 ans ou plus pour 100 de moins de 20 ans : part de seniors la plus élevée des régions françaises (chiffre rapporté par Outremers 360 d'après l'Insee Flash n° 232). Part des moins de 25 ans : non trouvée.",
     "source": "Insee Flash Martinique n° 232, mars 2026",
     "url": "https://www.insee.fr/fr/statistiques/8902294",
     "fiabilite": "verifie"
    },
    {
     "cle": "pib_hab",
     "label": "PIB par habitant",
     "valeur": 29300,
     "valeur_affichee": "29 300",
     "unite": "€ courants",
     "annee": "2024",
     "reference_france": null,
     "lecture": "PIB de 10,44 Md€ (+1,0 % en volume en 2024). Croissance portée par le secteur public. Ratio avec la moyenne nationale : non calculé (valeur France non recueillie).",
     "source": "Insee Analyses Martinique n° 79, 30/09/2025",
     "url": "https://www.insee.fr/fr/statistiques/8649134",
     "fiabilite": "verifie"
    },
    {
     "cle": "pauvrete",
     "label": "Taux de pauvreté (seuil à 60 % du niveau de vie médian)",
     "valeur": 30,
     "valeur_affichee": "30 %",
     "unite": "% des ménages",
     "annee": "2021",
     "reference_france": "15 % (Hexagone, ménages, même source)",
     "lecture": "Le double de l'Hexagone ; 12 % chez les ménages dont le revenu principal est l'activité. Plus élevé chez les familles monoparentales et dans les QPV.",
     "source": "Insee Analyses Martinique n° 80, 11/12/2025",
     "url": "https://www.insee.fr/fr/statistiques/8674292",
     "fiabilite": "verifie",
     "reference_valeur": 15.0
    },
    {
     "cle": "chomage",
     "label": "Taux de chômage (BIT, 15 ans et plus)",
     "valeur": 13,
     "valeur_affichee": "13 %",
     "unite": "% de la population active",
     "annee": "2025",
     "reference_france": "≈ 8 % (Hexagone : 5 points de moins)",
     "lecture": "12 % en 2024. Taux d'emploi des 15-64 ans : 61 % (Hexagone 70 %). Chômage de longue durée 6 %, environ trois fois l'Hexagone.",
     "source": "Insee Analyses Martinique n° 83, 21/05/2026",
     "url": "https://www.insee.fr/fr/statistiques/8994356",
     "fiabilite": "verifie",
     "reference_valeur": 8.0
    },
    {
     "cle": "chomage_jeunes",
     "label": "Chômage des 15-29 ans",
     "valeur": 33,
     "valeur_affichee": "33 %",
     "unite": "% des actifs 15-29 ans",
     "annee": "2025",
     "reference_france": "Plus de deux fois le taux hexagonal",
     "lecture": "+4 points en un an (29 % en 2024). Taux d'emploi des 15-29 ans : 30 %.",
     "source": "Insee Analyses Martinique n° 83, 21/05/2026",
     "url": "https://www.insee.fr/fr/statistiques/8994356",
     "fiabilite": "verifie"
    },
    {
     "cle": "neet",
     "label": "Jeunes NEET (15-29 ans, ni emploi, ni études, ni formation)",
     "valeur": 24,
     "valeur_affichee": "près d'1 sur 4",
     "unite": "% des 15-29 ans",
     "annee": "2025",
     "reference_france": "Environ deux fois le niveau hexagonal",
     "lecture": "+3 points en un an ; 21 % en 2024. Valeur exacte non publiée dans le résumé consulté (« près d'un jeune sur quatre »), 24 est donc un ordre de grandeur.",
     "source": "Insee Analyses Martinique n° 83, 21/05/2026 ; Outremers 360 (19/09/2025) pour 2024",
     "url": "https://www.insee.fr/fr/statistiques/8994356",
     "fiabilite": "probable"
    },
    {
     "cle": "sans_diplome",
     "label": "Sans diplôme ni certificat d'études (15 ans et plus non scolarisés)",
     "valeur": 29.2,
     "valeur_affichee": "29,2 %",
     "unite": "% des non-scolarisés de 15 ans et plus",
     "annee": "2022",
     "reference_france": "non recueillie",
     "lecture": "41,8 % en 2011. La tranche 25-34 ans n'a pas été trouvée ; cet indicateur la remplace.",
     "source": "Insee, Diplômes et formation 2022, région Martinique",
     "url": "https://www.insee.fr/en/statistiques/8584601?geo=REG-02",
     "fiabilite": "verifie"
    },
    {
     "cle": "illettrisme",
     "label": "Adultes (18-64 ans) en difficulté face à l'écrit",
     "valeur": 12.5,
     "valeur_affichee": "1 adulte sur 8",
     "unite": "% des 18-64 ans",
     "annee": "2022-2023 (enquête IVQ)",
     "reference_france": "Illettrisme 8 % en Martinique contre 4 % dans l'Hexagone ; 8 % des 18-24 ans en difficulté (6 % Hexagone)",
     "lecture": "Chiffre JDC/DEPP non obtenu (page indisponible) : indicateur remplacé par l'enquête Insee ; le titre de la publication parle d'« un adulte sur huit ».",
     "source": "Insee Analyses Martinique n° 72, 07/11/2024",
     "url": "https://www.insee.fr/fr/statistiques/8275668",
     "fiabilite": "probable",
     "reference_valeur": 8.0
    },
    {
     "cle": "prix",
     "label": "Écart de prix avec l'Hexagone",
     "valeur": 13.8,
     "valeur_affichee": "+ 13,8 %",
     "unite": "%",
     "annee": "2022",
     "reference_france": "Base : Hexagone",
     "lecture": "Inflation 2,8 % fin 2024.",
     "source": "IEDOM, Rapport annuel 2024, chiffres clés",
     "url": "https://www.iedom.fr/IMG/pdf/iedom_ra_24_-chiffres-cles.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "chlordecone",
     "label": "Adultes avec chlordécone détecté dans le sang (spécifique)",
     "valeur": 85.5,
     "valeur_affichee": "85,5 %",
     "unite": "% des adultes",
     "annee": "2024 (Kannari 2)",
     "reference_france": "Kannari 1 (2013) : plus de 9 adultes sur 10",
     "lecture": "18,7 % dépassent la valeur toxicologique de référence interne (0,4 µg/L) ; environ 10 % des femmes de 18-49 ans en Martinique. Résidents des zones contaminées : niveaux 2 à 3 fois plus élevés.",
     "source": "Santé publique France, communiqué Kannari 2, juin 2026",
     "url": "https://www.santepubliquefrance.fr/sites/default/files/2026-06/cp_lps_kannari2.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "moins_20",
     "label": "Part des moins de 20 ans",
     "valeur": 20.4,
     "valeur_affichee": "20,4 %",
     "unite": "%",
     "annee": "1er janvier 2025",
     "reference_france": null,
     "lecture": "Calculé : 73 197 habitants de 0 à 19 ans sur 359 419 (somme des classes 0-4  5-9  10-14  15-19 ans).",
     "source": "Eurostat, population par groupe d'âge et région NUTS 2 (demo_r_pjangroup)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_pjangroup/default/table",
     "fiabilite": "probable"
    },
    {
     "cle": "lecture_jdc",
     "label": "Jeunes en difficulté de lecture (JDC)",
     "valeur": 36,
     "valeur_affichee": "36 %",
     "unite": "%",
     "annee": "2025",
     "reference_france": null,
     "lecture": "Moyenne nationale : 13,7 %.",
     "source": "Ministère de l'Éducation nationale, DEPP, Note d'information 26.43, JDC 2025",
     "url": "https://www.education.gouv.fr/sites/default/files/document/educationnationaledepp-ni-2026-43-jdcpdf-521326.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "idh",
     "label": "Indice de développement humain",
     "valeur": 0.85,
     "valeur_affichee": "0,85",
     "unite": "indice",
     "annee": "2022",
     "reference_france": null,
     "lecture": "IDH calculé pour les territoires ultramarins dans le cadre de la méthodologie PNUD ; France : 0,91.",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026) (IDH, rang mondial équivalent 47e)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "medecins",
     "label": "Médecins généralistes",
     "valeur": 154,
     "valeur_affichee": "154",
     "unite": "pour 100 000 hab.",
     "annee": "2025",
     "reference_france": null,
     "lecture": "Densité de médecins généralistes libéraux et salariés ; Hexagone : 147 (2023).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "emploi_15_64",
     "label": "Taux d'emploi des 15-64 ans",
     "valeur": 61,
     "valeur_affichee": "61 %",
     "unite": "%",
     "annee": "2024",
     "reference_france": null,
     "lecture": "Taux d'emploi tel que publié dans le tableau de bord IEDOM-IEOM (enquêtes Emploi Insee, ISEE, ISPF).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "fecondite",
     "label": "Indice de fécondité",
     "valeur": 1.55,
     "valeur_affichee": "1,55",
     "unite": "enfants par femme",
     "annee": "2024 (provisoire)",
     "reference_france": null,
     "lecture": "France entière : environ 1,6.",
     "source": "Eurostat, taux de fécondité par région NUTS 2 (demo_r_frate2)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_frate2/default/table",
     "fiabilite": "verifie"
    },
    {
     "cle": "mortalite_inf",
     "label": "Mortalité infantile",
     "valeur": 6.9,
     "valeur_affichee": "6,9 ‰",
     "unite": "‰",
     "annee": "2024 (provisoire)",
     "reference_france": null,
     "lecture": "Décès avant 1 an pour 1 000 naissances vivantes.",
     "source": "Eurostat, mortalité infantile par région NUTS 2 (demo_r_minfind)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_minfind/default/table",
     "fiabilite": "verifie"
    },
    {
     "cle": "niveau_vie",
     "label": "Niveau de vie médian annuel",
     "valeur": 19770,
     "valeur_affichee": "19 770 €",
     "unite": "€ par an",
     "annee": "2021",
     "reference_france": null,
     "lecture": "Filosofi 2021. Hexagone : environ 23 000 € (2021).",
     "source": "Insee, Les revenus et le patrimoine des ménages, édition 2024 (fiche 21, niveau de vie et pauvreté par région)",
     "url": "https://www.insee.fr/fr/statistiques/fichier/7941411/RPM2024-F21.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "esperance_vie_f",
     "label": "Espérance de vie des femmes à la naissance",
     "valeur": 84.1,
     "valeur_affichee": "84,1 ans",
     "unite": "années",
     "annee": "2024",
     "reference_france": null,
     "lecture": "Insee Flash Martinique n° 232 (mars 2026) donne H 77,5 / F 85,1 en 2025 (provisoire).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "esperance_vie_h",
     "label": "Espérance de vie des hommes à la naissance",
     "valeur": 78.4,
     "valeur_affichee": "78,4 ans",
     "unite": "années",
     "annee": "2024",
     "reference_france": null,
     "lecture": "Insee Flash Martinique n° 232 (mars 2026) donne H 77,5 / F 85,1 en 2025 (provisoire).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    }
   ],
   "enjeux_cles": [
    "Vieillissement et départ des jeunes adultes, avec un solde naturel négatif depuis six ans.",
    "Chômage et inactivité des jeunes (33 % de chômage des 15-29 ans, près d'un NEET sur quatre).",
    "Pauvreté des familles monoparentales et des quartiers prioritaires.",
    "Contamination au chlordécone et enjeu de santé environnementale et de mémoire.",
    "Égalité de genre, violences faites aux femmes et insertion des femmes migrantes caribéennes.",
    "Illettrisme et difficultés face à l'écrit, créole et français.",
    "Pollutions marines, déchets et filière pêche (précédent Metis)."
   ],
   "odd_prioritaires": [
    1,
    3,
    4,
    5,
    8,
    10,
    12,
    14
   ]
  },
  "fiche_as": {
   "synthese": "La dynamique A&S existe mais reste peu structurée. Le précédent Metis « Filets du futur » (2024-25, Saint-Pierre) montre l'effet de visibilité pour les femmes et les partenaires (100 personnes présentes, 14 tenues, 7 femmes). Le Retex relève que le tissu associatif est assez faible, que l'AFD n'a aucun outil de financement de la culture et que les moyens existants profitent aux acteurs qui connaissent les institutions. Côté institutions, une DAC (nouveau directeur depuis 2025), une scène nationale, une école d'art, une fondation privée d'art contemporain et des temps forts (Biennale de danse 2026, FIAP 2026). Les angles morts : culture-santé et chlordécone, vieillissement, créole et mémoire, jeunes NEET. Ces constats restent à instruire car la recherche web a été limitée en fin de mission (voir notes).",
   "ecosysteme_institutionnel": "État : DAC Martinique (directeur Johan-Hilel Hamel depuis février 2025), rectorat (EAC, Mois des arts 2026), ARS, préfecture (politique de la ville, à vérifier). Collectivités : CTM, villes (Fort-de-France/SERMAC, Saint-Pierre). Lieux : Tropiques Atrium Scène nationale, Campus Caraïbéen des Arts, Fondation Clément. Financeurs : AFD (via Metis), ADEME (appel à projets), FEAC et fondations à vérifier.",
   "acteurs": [
    {
     "nom": "Direction des affaires culturelles (DAC) de la Martinique",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Service déconcentré du ministère de la Culture en Martinique. Directeur : Johan-Hilel Hamel, en poste depuis le 3 février 2025 pour quatre ans (arrêté du 8 janvier 2025). Conseillère action culturelle / EAC publiée : Séverine Huby (pôle Création – Diffusion – Industries culturelles), 05 96 60 87 60.",
     "pratiques_as": "Pilote l'EAC, les labels (scène nationale), les conventions de développement culturel et les crédits Culture-Santé, politique de la ville, Culture et justice. Vade-mecum et conventions publiés sur son site.",
     "point_focal": {
      "nom": "Johan-Hilel Hamel",
      "fonction": "Directeur des affaires culturelles de la Martinique (organigramme-annuaire officiel)",
      "email": null,
      "telephone": "05 96 60 05 36",
      "source_contact": "https://www.culture.gouv.fr/regions/dac-martinique/la-direction-des-affaires-culturelles-dac/organigramme-annuaire (consulté le 2026-11-26)"
     },
     "site": "https://www.culture.gouv.fr/regions/dac-martinique",
     "fiabilite": "verifie",
     "sources": [
      "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000050963096",
      "https://x.com/Prefet972/status/1886430250491396097",
      "https://actualitte.com/article/121322/politique-publique/martinique-johan-hilel-hamel-nomme-directeur-des-affaires-culturelles",
      "https://www.karibinfo.com/news/martinique-le-nouveau-directeur-des-affaires-culturelles-sappelle-johan-hilel-hamel/",
      "https://www.culture.gouv.fr/regions/dac-martinique"
     ],
     "contact_generique": {
      "email": "secretaire.martinique@culture.gouv.fr",
      "telephone": "0596 60 05 36",
      "adresse": "Villa les Pergolas, 54 rue du Professeur Raymond Garcin, 97200 Fort-de-France"
     },
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "scolaires",
      "jeunesse sous main de justice"
     ],
     "ce_quil_fait": "Service de l'État : EAC, labels, conventions de développement culturel, Culture-Santé, politique de la ville, Culture et justice.",
     "pertinence_etude": "Entretien 2 : vision institutionnelle et financeurs de l'A&S.",
     "source_url": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000050963096",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Tropiques Atrium Scène Nationale",
     "type": "Scène nationale",
     "categorie": "culture",
     "description": "Scène nationale de Fort-de-France, labellisée de nouveau scène nationale. La direction est confiée à Manuel Césaire selon un communiqué du ministère de la Culture (date de nomination à vérifier). Propose le festival Ceiba (4e édition annoncée) et le dispositif Emergence.",
     "pratiques_as": "Programmation pluridisciplinaire caribéenne ; partenariat avec la Protection judiciaire de la jeunesse pour l'accès des jeunes à la culture ; actions de médiation.",
     "point_focal": {
      "nom": "Manuel Césaire",
      "fonction": "Directeur (page « contacts » du site officiel)",
      "email": null,
      "telephone": null,
      "source_contact": "https://tropiques-atrium.fr/scene-nationale/tropiques-atrium/pratique/contacts/ (consulté le 2026-11-26)"
     },
     "site": "https://tropiques-atrium.fr",
     "fiabilite": "verifie",
     "sources": [
      "https://www.culture.gouv.fr/Presse/Communiques-de-presse/Nomination-de-Manuel-Cesaire-a-la-direction-de-Tropiques-Atrium-scene-nationale-de-Martinique",
      "https://tropiques-atrium.fr/scene-nationale/tropiques-atrium/pratique/contacts/",
      "https://antilla-martinique.com/tropiques-atrium-et-la-protection-judiciaire-de-la-jeunesse-renforcent-lacces-des-jeunes-a-la-culture/",
      "https://www.scenes-nationales.fr/tropiques-atrium-scene-nationale-de-fort-de-france-la-martinique"
     ],
     "contact_generique": {
      "note": "Aucun e-mail ni téléphone générique trouvé sur la page contacts (seulement des adresses nominatives, non reprises)."
     },
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "théâtre",
      "musique",
      "danse"
     ],
     "publics": [
      "jeunesse sous main de justice"
     ],
     "ce_quil_fait": "Scène nationale de Fort-de-France à programmation pluridisciplinaire caribéenne ; partenariat avec la PJJ et actions de médiation.",
     "pertinence_etude": "Organisateur recommandé : salle, légitimité et réseau.",
     "source_url": "https://www.culture.gouv.fr/Presse/Communiques-de-presse/Nomination-de-Manuel-Cesaire-a-la-direction-de-Tropiques-Atrium-scene-nationale-de-Martinique",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "D'Antilles et D'Ailleurs (DADA)",
     "type": "ONG",
     "categorie": "hybride",
     "description": "ONG de Martinique active en insertion des femmes, solidarité internationale et coopération caribéenne. Connaît l'AFD depuis 2020. Directrice : Lavinia Ruscigni (Retex Metis 2024-25). Dispose d'un tiers-lieu.",
     "pratiques_as": "Précédent Metis « Filets du futur » (2024-25) : atelier de couture d'insertion pour 7 femmes migrantes, 14 tenues en filets de pêche, défilé à Saint-Pierre ; projet « Filets de femmes » avec l'ADEME (2023-2025).",
     "point_focal": {
      "nom": "Lavinia Ruscigni",
      "fonction": "Directrice",
      "email": null,
      "telephone": null,
      "source_contact": "Retex Metis-Diapason Océan 2024-2025 ; coordonnées publiques : fiche Fonjep (non datée, priorités 2021), siège 1 quartier Morne Pavillon, 97240 Le François ; site dantillesetdailleurs.org non consultable (robots.txt) (consulté le 2026-11-26)"
     },
     "site": "https://dantillesetdailleurs.org",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://youth.europa.eu/volunteering/organisation/59413_fr",
      "https://www.fonjep.org/sites/default/files/public/fonjep_ckeditor/Images/Solidarite-Int/DADA.pdf",
      "https://www.mer.gouv.fr/mer-en-commun/filets-du-futur",
      "https://fishandclick.ifremer.fr/news/article/42?l=en"
     ],
     "contact_generique": {
      "adresse": "1 quartier Morne Pavillon, 97240 Le François (fiche Fonjep non datée)"
     },
     "type_norm": "association / collectif",
     "disciplines": [
      "artisanat d'art",
      "arts visuels"
     ],
     "publics": [
      "femmes en insertion",
      "femmes migrantes"
     ],
     "ce_quil_fait": "ONG d'insertion des femmes et de coopération caribéenne ; porteuse du projet Metis « Filets du futur » (atelier de couture, défilé à Saint-Pierre).",
     "pertinence_etude": "Entretien 1 : retour d'expérience Metis ; organisatrice potentielle (à confirmer).",
     "source_url": "https://youth.europa.eu/volunteering/organisation/59413_fr",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Agence AFD de Fort-de-France",
     "type": "Collectivité",
     "categorie": "financeur",
     "description": "Agence locale du groupe AFD. Directeur d'agence : Guillaume Chiron ; chargée de mission : Camille Guigonnet (Retex Metis 2024-25). Pas d'outil de financement de la culture selon le directeur.",
     "pratiques_as": "Relais du Fonds Metis en Martinique (Filets du futur). Intérêt exprimé pour égalité de genre, violences faites aux femmes, préservation ; vieillissement déjà traité.",
     "point_focal": {
      "nom": "Guillaume Chiron / Camille Guigonnet (affectations à reconfirmer)",
      "fonction": "Directeur d'agence / Chargée de mission",
      "email": null,
      "telephone": null,
      "source_contact": "Retex Metis-Diapason Océan 2024-2025, volet 1 ; coordonnées non publiées"
     },
     "site": "https://www.afd.fr",
     "fiabilite": "probable",
     "sources": [
      "https://www.afd.fr/fr/carte-des-projets/promouvoir-developpement-durable-territoire-fort-de-france",
      "https://metis.afd.fr/en/?p=4787"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "ce_quil_fait": "Agence locale de l'AFD, relais du Fonds Metis en Martinique ; pas d'outil de financement de la culture.",
     "pertinence_etude": "Commanditaire local ; intérêt exprimé pour genre, violences et préservation.",
     "source_url": "https://www.afd.fr/fr/carte-des-projets/promouvoir-developpement-durable-territoire-fort-de-france",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Fondation Clément",
     "type": "Fondation",
     "categorie": "culture",
     "description": "Fondation d'art contemporain et de patrimoine, sur l'habitation Clément (Le François). Programmation 2025 et 2026 attestée (Marché d'art caribéen 2026, expositions d'artistes martiniquais).",
     "pratiques_as": "Expositions, marché d'art, médiation ; ancrage caribéen. Pratiques A&S à documenter.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Direction / médiation",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.fondation-clement.org",
     "fiabilite": "probable",
     "sources": [
      "https://www.fondation-clement.org/en/the-foundation/",
      "https://www.fondation-clement.org/wp-content/uploads/2026/07/CAT_MACFC2026_web.pdf",
      "https://rci.fm/martinique/infos/Culture/Le-Marche-dart-de-la-Fondation-Clement-met-lhonneur-les-artistes-caribeens"
     ],
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "arts visuels",
      "patrimoine"
     ],
     "ce_quil_fait": "Fondation d'art contemporain et de patrimoine sur l'habitation Clément (Le François) : expositions, marché d'art caribéen, médiation.",
     "pertinence_etude": "Lieu d'accueil possible et réseau d'artistes ; pratiques A&S à documenter.",
     "source_url": "https://www.fondation-clement.org/en/the-foundation/",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Campus Caraïbéen des Arts (CCA) — établissement public territorial rattaché à la CTM",
     "type": "Université/Laboratoire",
     "categorie": "culture",
     "description": "École supérieure d'art de Martinique (Fort-de-France), calendrier de rentrée 2025 publié, évalué par le HCERES (2022).",
     "pratiques_as": "Formation aux arts plastiques, design et autres arts ; vivier d'artistes ; interface possible avec les projets de territoire.",
     "point_focal": {
      "nom": null,
      "fonction": "Direction (nom non publié sur la page d'accueil consultée ; mention d'une « Présidente »)",
      "email": null,
      "telephone": null,
      "source_contact": "https://cca-martinique.com/campus/contact/ (consulté le 2026-11-26)"
     },
     "site": "https://cca-martinique.com",
     "fiabilite": "verifie",
     "sources": [
      "https://cca-martinique.com/calendrier-de-rentree-2025/",
      "https://cca-martinique.com/campus/organisation/",
      "https://fr.wikipedia.org/wiki/Campus_cara%C3%AFb%C3%A9en_des_arts",
      "https://cca-martinique.com/campus/contact/"
     ],
     "contact_generique": {
      "email": "contact@cca-martinique.com",
      "telephone": "0596 60 65 29 (format affiché par le site : +596 596 60 65 29, à confirmer)",
      "adresse": "Ermitage, rue des artistes, 97200 Fort-de-France"
     },
     "type_norm": "institution publique",
     "disciplines": [
      "arts visuels"
     ],
     "publics": [
      "étudiants"
     ],
     "ce_quil_fait": "École supérieure d'art de Martinique, établissement public rattaché à la CTM ; formation en arts plastiques et design.",
     "pertinence_etude": "Organisateur potentiel et vivier d'artistes ; direction à confirmer.",
     "source_url": "https://cca-martinique.com/calendrier-de-rentree-2025/",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Académie de Martinique, mission EAC (rectorat)",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Pilote l'éducation artistique et culturelle ; programme du « Mois des arts 2026 » publié.",
     "pratiques_as": "EAC en milieu scolaire, Mois des arts, partenariats avec les structures culturelles.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Délégué·e académique à l'action culturelle",
      "email": null,
      "telephone": null,
      "source_contact": "https://site.ac-martinique.fr/eac"
     },
     "site": "https://site.ac-martinique.fr/eac",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://site.ac-martinique.fr/eac/wp-content/uploads/sites/103/2026/05/programme-mois-des-arts-2026-.pdf"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "scolaires"
     ],
     "ce_quil_fait": "Mission EAC du rectorat : EAC en milieu scolaire, Mois des arts 2026.",
     "pertinence_etude": "Relais vers l'école ; interlocuteur pour la dimension jeunesse.",
     "source_url": "https://site.ac-martinique.fr/eac/wp-content/uploads/sites/103/2026/05/programme-mois-des-arts-2026-.pdf",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "L'Intervalle, Biennale de danse de Martinique (édition 2026)",
     "type": "Festival",
     "categorie": "culture",
     "description": "Biennale de danse de Martinique, édition 2026 mettant à l'honneur les créatrices chorégraphiques et artistes femmes (article Outremers 360). Organisateur à identifier.",
     "pratiques_as": "Mise en avant des artistes femmes ; angle genre.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Direction",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://outremers360.com/bassin-atlantique-appli/les-creatrices-choregraphiques-et-les-artistes-femmes-au-coeur-de-la-scene-a-loccasion-de-lintervalle-biennale-de-danse-de-martinique-2026"
     ],
     "type_norm": "festival",
     "disciplines": [
      "danse"
     ],
     "ce_quil_fait": "Biennale de danse de Martinique, édition 2026 centrée sur les créatrices chorégraphiques.",
     "pertinence_etude": "Angle genre ; organisateur du festival à identifier.",
     "source_url": "https://outremers360.com/bassin-atlantique-appli/les-creatrices-choregraphiques-et-les-artistes-femmes-au-coeur-de-la-scene-a-loccasion-de-lintervalle-biennale-de-danse-de-martinique-2026",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "FIAP Martinique 2026 (festival des arts performatifs)",
     "type": "Festival",
     "categorie": "culture",
     "description": "Appel à candidatures 2026 pour artistes, curateurs et critiques en Martinique (On the Move).",
     "pratiques_as": "Arts performatifs, résidences : pistes à préciser.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Organisation",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://on-the-move.org/news/fiap-martinique-2026-open-call-performers-artists-curators-and-art-critics-martinique"
     ],
     "type_norm": "festival",
     "disciplines": [
      "arts visuels",
      "théâtre"
     ],
     "ce_quil_fait": "Festival des arts performatifs ; appel à candidatures 2026 pour artistes, curateurs et critiques.",
     "pertinence_etude": "Piste de réseau d'artistes contemporains ; pratiques à préciser.",
     "source_url": "https://on-the-move.org/news/fiap-martinique-2026-open-call-performers-artists-curators-and-art-critics-martinique",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Jaddict",
     "type": "Artiste",
     "categorie": "culture",
     "description": "Artiste et designeuse, co-créatrice de la collection « Filets du futur » (Metis 2024-25) ; compte Instagram suivi en Martinique selon le Retex.",
     "pratiques_as": "Mode / design à partir de filets de pêche, art-thérapie et image de soi avec des femmes en insertion.",
     "point_focal": {
      "nom": "Jaddict (nom d'artiste)",
      "fonction": "Artiste, designeuse",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "Retex Metis-Diapason Océan 2024-2025, volet 1",
      "https://www.mer.gouv.fr/mer-en-commun/filets-du-futur"
     ],
     "type_norm": "artiste indépendant",
     "disciplines": [
      "artisanat d'art",
      "arts visuels"
     ],
     "publics": [
      "femmes en insertion"
     ],
     "ce_quil_fait": "Artiste et designeuse, co-créatrice de la collection « Filets du futur » (Metis 2024-25) ; art-thérapie et image de soi.",
     "pertinence_etude": "Témoin du projet Metis ; contact via DADA.",
     "source_url": "Retex Metis-Diapason Océan 2024-2025, volet 1",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Alba Royo",
     "type": "Artiste",
     "categorie": "culture",
     "description": "Designeuse (marque non genrée), co-créatrice de la collection « Filets du futur ». Avait déjà été recrutée sur le projet ADEME de DADA.",
     "pratiques_as": "Design textile, accompagnement de l'atelier de couture.",
     "point_focal": {
      "nom": "Alba Royo",
      "fonction": "Designeuse",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "Retex Metis-Diapason Océan 2024-2025, volet 1",
      "https://www.mer.gouv.fr/mer-en-commun/filets-du-futur"
     ],
     "type_norm": "artiste indépendant",
     "disciplines": [
      "artisanat d'art"
     ],
     "publics": [
      "femmes en insertion"
     ],
     "ce_quil_fait": "Designeuse, co-créatrice de « Filets du futur » et accompagnatrice de l'atelier de couture.",
     "pertinence_etude": "Témoin du projet Metis ; contact via DADA.",
     "source_url": "Retex Metis-Diapason Océan 2024-2025, volet 1",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "ADEME Martinique",
     "type": "Service de l'État",
     "categorie": "developpement",
     "description": "Agence de la transition écologique ; appel à projets qui a financé « Filets de femmes » (DADA), à confirmer côté direction régionale.",
     "pratiques_as": "Économie circulaire, valorisation de filets de pêche, insertion.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Direction régionale",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://fishandclick.ifremer.fr/news/article/42?l=en",
      "Retex Metis-Diapason Océan 2024-2025, volet 1"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "artisanat d'art"
     ],
     "ce_quil_fait": "Agence de la transition écologique ; appel à projets ayant financé « Filets de femmes » (valorisation de filets de pêche).",
     "pertinence_etude": "Cofinanceur possible de projets A&S environnementaux.",
     "source_url": "https://fishandclick.ifremer.fr/news/article/42?l=en",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Ville de Saint-Pierre",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Commune du nord-Caraïbe, hôte du défilé 2025 dans les ruines du théâtre ; maire présent (Retex). AFD a pré-financé des projets structurants à Saint-Pierre.",
     "pratiques_as": "Redonne vie au patrimoine ; accueil de l'événement.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Maire / service culture",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://rci.fm/martinique/infos/Societe/Entre-ecologie-et-insertion-un-defile-en-filets-de-peche-dans-les-ruines-de-Saint",
      "https://www.afd.fr/fr/projets/prefinancement-des-projets-structurants-de-saint-pierre"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "patrimoine"
     ],
     "ce_quil_fait": "Commune hôte du défilé 2025 dans les ruines du théâtre de Saint-Pierre.",
     "pertinence_etude": "Exemple de patrimoine réinvesti ; lieu d'événement.",
     "source_url": "https://rci.fm/martinique/infos/Societe/Entre-ecologie-et-insertion-un-defile-en-filets-de-peche-dans-les-ruines-de-Saint",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Collectivité territoriale de Martinique (CTM), direction de la culture",
     "type": "Collectivité",
     "categorie": "financeur",
     "description": "Collectivité unique ; propose notamment la participation d'une délégation martiniquaise à un festival à la Barbade (Retex). Organisation interne non vérifiée en ligne.",
     "pratiques_as": "Financement des acteurs culturels, patrimoine, coopération régionale.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Direction de la culture",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "Retex Metis-Diapason Océan 2024-2025, volet 1"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "ce_quil_fait": "Collectivité unique : financement des acteurs culturels, patrimoine, coopération régionale (participation à un festival à la Barbade).",
     "pertinence_etude": "Financeur régional à associer ; organisation interne à confirmer.",
     "source_url": "Retex Metis-Diapason Océan 2024-2025, volet 1",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "SERMAC (Service municipal d'action culturelle de Fort-de-France)",
     "type": "Collectivité",
     "categorie": "culture",
     "description": "Service culturel de la Ville de Fort-de-France ; existence en 2026 non revérifiée dans cette session.",
     "pratiques_as": "Action culturelle de proximité, carnaval, événements.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Direction",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.culture.gouv.fr/Media/Regions/Dac-Martinique/Files/Actualites-2017/Atlas-culturel-des-communes-2017"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "ce_quil_fait": "Service culturel de la Ville de Fort-de-France : action de proximité, carnaval, événements ; existence en 2026 à reconfirmer.",
     "pertinence_etude": "Relais de terrain en quartiers ; à reconfirmer.",
     "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Martinique/Files/Actualites-2017/Atlas-culturel-des-communes-2017",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Université des Antilles, laboratoire CRILLASH",
     "type": "Université/Laboratoire",
     "categorie": "recherche",
     "description": "Laboratoire de lettres, langues, arts et sciences humaines de l'Université des Antilles ; direction actuelle non vérifiée.",
     "pratiques_as": "Recherche sur les cultures et créations caribéennes ; partenaire possible pour l'évaluation.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Directeur·rice du laboratoire",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [],
     "type_norm": "université / recherche",
     "disciplines": [
      "littérature/oralité",
      "arts visuels"
     ],
     "ce_quil_fait": "Laboratoire de lettres, langues, arts et sciences humaines de l'Université des Antilles.",
     "pertinence_etude": "Entretien 3 : évaluation et recherche sur les créations caribéennes ; direction à confirmer.",
     "source_url": null,
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "ARS Martinique (Culture-Santé)",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Agence régionale de santé ; convention Culture-Santé avec la DAC à vérifier.",
     "pratiques_as": "Dispositif Culture-Santé en établissements de santé et médico-sociaux.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Référent·e Culture-Santé",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "patients"
     ],
     "ce_quil_fait": "Agence régionale de santé : dispositif Culture-Santé en établissements de santé et médico-sociaux (convention avec la DAC à vérifier).",
     "pertinence_etude": "Passerelle art-santé ; à confirmer.",
     "source_url": null,
     "fiabilite_enrichissement": "a_confirmer"
    }
   ],
   "pratiques": [
    "Défilé-collection en filets de pêche recyclés avec des femmes en insertion couture (Filets du futur, Saint-Pierre, 2025).",
    "Art-thérapie et shooting d'estime de soi avec les participantes (Retex Metis).",
    "Atelier de couture d'insertion et alphabétisation en français (DADA).",
    "Partenariat scène nationale et Protection judiciaire de la jeunesse (Tropiques Atrium, titre d'article Antilla).",
    "Festival Ceiba et dispositif Emergence (Tropiques Atrium), accueil d'artistes caribéens.",
    "Mois des arts en milieu scolaire (rectorat, programme 2026).",
    "Expositions d'artistes martiniquais et marché d'art caribéen (Fondation Clément, 2026).",
    "Biennale de danse L'Intervalle 2026 centrée sur les créatrices."
   ],
   "difficultes": [
    "Absence d'outil de financement culturel à l'AFD ; dépendance à des financements ponctuels.",
    "Tissu associatif fragile, dépendant des élus et de quelques personnes (Retex).",
    "Lenteurs de recrutement et difficultés logistiques en outre-mer (Retex).",
    "Fragilité des publics (femmes migrantes, absence de papiers) : seules 3 des 7 femmes ont assisté au défilé.",
    "Mauvaise communication ou médias intrusifs (journalistes évoquant la prostitution sans accord).",
    "Intermittence mal adaptée à l'outre-mer (parlementaires ultramarins).",
    "Société conservatrice, thèmes féministes et queer peu portés politiquement.",
    "Distance, insularité et coûts de mobilité des artistes."
   ],
   "conditions_developpement": [
    "Financement pluriannuel et simple, comme la rapidité de décaissement de Metis saluée par l'AFD.",
    "Équipe projet solide avec valeurs partagées, avant le lancement.",
    "Associer artistes locaux, ONG et institutions (maires, préfecture, hôpital, ADEME).",
    "Lieux symboliques et patrimoine (théâtre de Saint-Pierre).",
    "Accompagnement de l'ONG pour éviter qu'un acteur AFD ne devienne chef de projet de fait.",
    "Relais interne à l'agence AFD et lien avec la DAC.",
    "Évaluation et trace écrite des messages (exposition itinérante prévue).",
    "Reconnaissance des artistes caribéens et mobilité régionale."
   ],
   "politiques_financements": [
    {
     "nom": "Fonds Metis (AFD)",
     "description": "Financement des projets A&S ; Filets du futur 2024-25.",
     "url": "https://metis.afd.fr"
    },
    {
     "nom": "Appel à projets ADEME (économie circulaire)",
     "description": "A financé Filets de femmes (DADA) ; détails à vérifier.",
     "url": "https://fishandclick.ifremer.fr/news/article/42?l=en"
    },
    {
     "nom": "Convention de développement culturel DAC Martinique",
     "description": "Cadre État-collectivités ; texte publié sur le site de la DAC (version à vérifier).",
     "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Martinique/Files/Convention-Developpement-Culturel"
    }
   ],
   "precedents_metis": [
    "Martinique 2024-25 « Filets du futur » : ONG D'Antilles et D'Ailleurs, artistes Jaddict et Alba Royo, agence AFD de Fort-de-France ; 14 tenues, 7 femmes, 100 participants, une dizaine de pêcheurs fournisseurs ; film « Rivages » ; collection destinée à une exposition itinérante.",
    "Caraïbe 2021 sargasses (Alliances françaises, Jessica Oublié) : voir fiche du bassin."
   ],
   "bibliographie": [
    {
     "ref": "Insee, « La croissance martiniquaise est portée par le secteur public », Insee Analyses Martinique n° 79, 2025.",
     "url": "https://www.insee.fr/fr/statistiques/8649134",
     "type": "rapport"
    },
    {
     "ref": "Insee, « Les revenus d'activité des ménages réduisent de plus de moitié le risque de pauvreté en Martinique », Insee Analyses Martinique n° 80, 2025.",
     "url": "https://www.insee.fr/fr/statistiques/8674292",
     "type": "rapport"
    },
    {
     "ref": "Insee, « En 2025, le marché du travail se stabilise en Martinique mais la situation des jeunes se détériore », Insee Analyses Martinique n° 83, 2026.",
     "url": "https://www.insee.fr/fr/statistiques/8994356",
     "type": "rapport"
    },
    {
     "ref": "Insee, « En Martinique, un adulte sur huit est en difficulté face à l'écrit », Insee Analyses Martinique n° 72, 2024.",
     "url": "https://www.insee.fr/fr/statistiques/8275668",
     "type": "rapport"
    },
    {
     "ref": "Insee, « Bilan démographique 2025 », Insee Flash Martinique n° 232, mars 2026.",
     "url": "https://www.insee.fr/fr/statistiques/8902294",
     "type": "rapport"
    },
    {
     "ref": "Santé publique France, Étude Kannari 2, imprégnation par le chlordécone et autres polluants aux Antilles, 2026.",
     "url": "https://www.santepubliquefrance.fr/regions-et-territoires/antilles/rapportsynthese/etude-kannari-2-impregnation-par-le-chlordecone-et-autres-polluants-environnementaux-aux-antilles",
     "type": "rapport"
    },
    {
     "ref": "IEDOM, Rapport annuel 2024, Martinique, chiffres clés.",
     "url": "https://www.iedom.fr/IMG/pdf/iedom_ra_24_-chiffres-cles.pdf",
     "type": "rapport"
    },
    {
     "ref": "Fonds Metis, Retex Metis-Diapason Océan 2024-2025, volet 1 (chapitre Martinique « Filets du futur »), AFD.",
     "url": "https://metis.afd.fr",
     "type": "rapport"
    },
    {
     "ref": "Fonds Metis, FICS, Arts, culture and development : why, what, how (synthèse bibliographique citée dans les TdR), 2025.",
     "url": "https://metis.afd.fr/wp-content/uploads/2025/12/2025-FICS-_PDBs_-ARTS-CULTURE-AND-DVPT_WHY-WHAT-HOW-1.pdf",
     "type": "rapport"
    },
    {
     "ref": "Ministère de la Culture, DAC Martinique, Atlas culturel des communes, 2017.",
     "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Martinique/Files/Actualites-2017/Atlas-culturel-des-communes-2017",
     "type": "rapport"
    },
    {
     "ref": "Ifremer, Fish&Click, « Filets de femmes : circular economy & inclusion ».",
     "url": "https://fishandclick.ifremer.fr/news/article/42?l=en",
     "type": "web"
    },
    {
     "ref": "Ministère de la Mer, « Filets du futur », Mer en commun.",
     "url": "https://www.mer.gouv.fr/mer-en-commun/filets-du-futur",
     "type": "web"
    },
    {
     "ref": "HCERES, évaluation du Campus Caraïbéen des Arts (code 9720670W), 2022.",
     "url": "https://www.hceres.fr/sites/default/files/media/publications/rapports_evaluations/pdf/B2022-EV-9720670W-DEF-FO220021856-RD.pdf",
     "type": "rapport"
    }
   ],
   "itw_strategiques": [
    {
     "nom": "Lavinia Ruscigni",
     "profil": "acteur de long cours",
     "fonction": "Directrice, D'Antilles et D'Ailleurs",
     "pourquoi": "Connaît le tissu associatif et les artistes ; a porté Filets du futur et Filets de femmes.",
     "contact": null,
     "source": "Retex Metis-Diapason Océan 2024-2025, volet 1"
    },
    {
     "nom": "Johan-Hilel Hamel",
     "profil": "expert local",
     "fonction": "Directeur des affaires culturelles de la Martinique",
     "pourquoi": "Vision des dispositifs d'État (EAC, culture-santé, politique de la ville) et de leurs angles morts.",
     "contact": "05 96 60 05 36 ; secretaire.martinique@culture.gouv.fr (contact DAC publié)",
     "source": "https://www.culture.gouv.fr/regions/dac-martinique/la-direction-des-affaires-culturelles-dac/organigramme-annuaire"
    },
    {
     "nom": "nom à confirmer",
     "profil": "universitaire",
     "fonction": "Chercheur·e, Université des Antilles (CRILLASH ou équivalent)",
     "pourquoi": "Éclairage scientifique sur arts, langues, mémoire et chlordécone ; identité à établir.",
     "contact": null,
     "source": "à identifier"
    }
   ]
  },
  "entites_a_convier": [
   {
    "nom": "Tropiques Atrium, Scène nationale",
    "type": "Scène nationale",
    "role_atelier": "organisateur_potentiel",
    "justification": "Lieu neutre à Fort-de-France, plusieurs salles, réseau culture, éducation et justice.",
    "contact": "Manuel Césaire, directeur (site officiel, 2026-11-26) ; contact générique non publié sur la page consultée",
    "url": "https://tropiques-atrium.fr/scene-nationale/tropiques-atrium/pratique/contacts/",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "théâtre",
     "musique",
     "danse"
    ],
    "publics": [
     "jeunesse sous main de justice"
    ],
    "ce_quil_fait": "Scène nationale de Fort-de-France à programmation pluridisciplinaire caribéenne ; partenariat avec la PJJ et actions de médiation.",
    "pertinence_etude": "Organisateur recommandé : salle, légitimité et réseau.",
    "source_url": "https://www.culture.gouv.fr/Presse/Communiques-de-presse/Nomination-de-Manuel-Cesaire-a-la-direction-de-Tropiques-Atrium-scene-nationale-de-Martinique",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "D'Antilles et D'Ailleurs (DADA)",
    "type": "ONG",
    "role_atelier": "organisateur_potentiel",
    "justification": "Précédent Metis direct, tiers-lieu, expertise insertion et genre.",
    "contact": "Lavinia Ruscigni, directrice (retex Metis, à confirmer) ; siège Le François (fiche Fonjep non datée)",
    "url": "https://dantillesetdailleurs.org",
    "type_norm": "association / collectif",
    "disciplines": [
     "artisanat d'art",
     "arts visuels"
    ],
    "publics": [
     "femmes en insertion",
     "femmes migrantes"
    ],
    "ce_quil_fait": "ONG d'insertion des femmes et de coopération caribéenne ; porteuse du projet Metis « Filets du futur » (atelier de couture, défilé à Saint-Pierre).",
    "pertinence_etude": "Entretien 1 : retour d'expérience Metis ; organisatrice potentielle (à confirmer).",
    "source_url": "https://youth.europa.eu/volunteering/organisation/59413_fr",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Campus Caraïbéen des Arts",
    "type": "Université/Laboratoire",
    "role_atelier": "organisateur_potentiel",
    "justification": "Établissement d'enseignement supérieur artistique, lieu d'accueil et vivier d'artistes.",
    "contact": "contact@cca-martinique.com ; 0596 60 65 29 (site officiel, 2026-11-26)",
    "url": "https://cca-martinique.com/campus/contact/",
    "type_norm": "institution publique",
    "disciplines": [
     "arts visuels"
    ],
    "publics": [
     "étudiants"
    ],
    "ce_quil_fait": "École supérieure d'art de Martinique, établissement public rattaché à la CTM ; formation en arts plastiques et design.",
    "pertinence_etude": "Organisateur potentiel et vivier d'artistes ; direction à confirmer.",
    "source_url": "https://cca-martinique.com/calendrier-de-rentree-2025/",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Fondation Clément",
    "type": "Fondation",
    "role_atelier": "invite",
    "justification": "Acteur culturel privé majeur du Sud.",
    "contact": null,
    "url": "https://www.fondation-clement.org",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "arts visuels",
     "patrimoine"
    ],
    "ce_quil_fait": "Fondation d'art contemporain et de patrimoine sur l'habitation Clément (Le François) : expositions, marché d'art caribéen, médiation.",
    "pertinence_etude": "Lieu d'accueil possible et réseau d'artistes ; pratiques A&S à documenter.",
    "source_url": "https://www.fondation-clement.org/en/the-foundation/",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "DAC Martinique",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Autorité culturelle de l'État et financeur.",
    "contact": null,
    "url": "https://www.culture.gouv.fr/regions/dac-martinique",
    "type_norm": "institution publique",
    "disciplines": [
     "artisanat d'art"
    ],
    "ce_quil_fait": "Agence de la transition écologique ; appel à projets ayant financé « Filets de femmes » (valorisation de filets de pêche).",
    "pertinence_etude": "Cofinanceur possible de projets A&S environnementaux.",
    "source_url": "https://fishandclick.ifremer.fr/news/article/42?l=en",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Agence AFD de Fort-de-France",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Relais local de Metis.",
    "contact": null,
    "url": "https://www.afd.fr",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "ce_quil_fait": "Agence locale de l'AFD, relais du Fonds Metis en Martinique ; pas d'outil de financement de la culture.",
    "pertinence_etude": "Commanditaire local ; intérêt exprimé pour genre, violences et préservation.",
    "source_url": "https://www.afd.fr/fr/carte-des-projets/promouvoir-developpement-durable-territoire-fort-de-france",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Collectivité territoriale de Martinique",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Principal financeur local de la culture et de l'insertion.",
    "contact": null,
    "url": null,
    "type_norm": "collectivité",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "ce_quil_fait": "Collectivité unique : financement des acteurs culturels, patrimoine, coopération régionale (participation à un festival à la Barbade).",
    "pertinence_etude": "Financeur régional à associer ; organisation interne à confirmer.",
    "source_url": "Retex Metis-Diapason Océan 2024-2025, volet 1",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Ville de Fort-de-France / SERMAC",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Action culturelle municipale.",
    "contact": null,
    "url": null,
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "ce_quil_fait": "Agence locale de l'AFD, relais du Fonds Metis en Martinique ; pas d'outil de financement de la culture.",
    "pertinence_etude": "Commanditaire local ; intérêt exprimé pour genre, violences et préservation.",
    "source_url": "https://www.afd.fr/fr/carte-des-projets/promouvoir-developpement-durable-territoire-fort-de-france",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Ville de Saint-Pierre",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Hôte du précédent Metis.",
    "contact": null,
    "url": null,
    "type_norm": "collectivité",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Commune hôte du défilé 2025 dans les ruines du théâtre de Saint-Pierre.",
    "pertinence_etude": "Exemple de patrimoine réinvesti ; lieu d'événement.",
    "source_url": "https://rci.fm/martinique/infos/Societe/Entre-ecologie-et-insertion-un-defile-en-filets-de-peche-dans-les-ruines-de-Saint",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Université des Antilles, CRILLASH",
    "type": "Université/Laboratoire",
    "role_atelier": "invite",
    "justification": "Recherche et évaluation.",
    "contact": null,
    "url": null,
    "type_norm": "université / recherche",
    "disciplines": [
     "littérature/oralité",
     "arts visuels"
    ],
    "ce_quil_fait": "Laboratoire de lettres, langues, arts et sciences humaines de l'Université des Antilles.",
    "pertinence_etude": "Entretien 3 : évaluation et recherche sur les créations caribéennes ; direction à confirmer.",
    "source_url": null,
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "ARS Martinique",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Culture-Santé.",
    "contact": null,
    "url": null,
    "type_norm": "institution publique",
    "disciplines": [
     "artisanat d'art"
    ],
    "ce_quil_fait": "Agence de la transition écologique ; appel à projets ayant financé « Filets de femmes » (valorisation de filets de pêche).",
    "pertinence_etude": "Cofinanceur possible de projets A&S environnementaux.",
    "source_url": "https://fishandclick.ifremer.fr/news/article/42?l=en",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Rectorat, mission EAC",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Éducation artistique en milieu scolaire.",
    "contact": null,
    "url": "https://site.ac-martinique.fr/eac",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "scolaires"
    ],
    "ce_quil_fait": "Mission EAC du rectorat : EAC en milieu scolaire, Mois des arts 2026.",
    "pertinence_etude": "Relais vers l'école ; interlocuteur pour la dimension jeunesse.",
    "source_url": "https://site.ac-martinique.fr/eac/wp-content/uploads/sites/103/2026/05/programme-mois-des-arts-2026-.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "ADEME Martinique",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Partenaire du projet filets de pêche.",
    "contact": null,
    "url": null,
    "type_norm": "institution publique",
    "disciplines": [
     "artisanat d'art"
    ],
    "ce_quil_fait": "Agence de la transition écologique ; appel à projets ayant financé « Filets de femmes » (valorisation de filets de pêche).",
    "pertinence_etude": "Cofinanceur possible de projets A&S environnementaux.",
    "source_url": "https://fishandclick.ifremer.fr/news/article/42?l=en",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Jaddict",
    "type": "Artiste",
    "role_atelier": "invite",
    "justification": "Artiste du précédent Metis.",
    "contact": null,
    "url": null,
    "type_norm": "artiste indépendant",
    "disciplines": [
     "artisanat d'art",
     "arts visuels"
    ],
    "publics": [
     "femmes en insertion"
    ],
    "ce_quil_fait": "Artiste et designeuse, co-créatrice de la collection « Filets du futur » (Metis 2024-25) ; art-thérapie et image de soi.",
    "pertinence_etude": "Témoin du projet Metis ; contact via DADA.",
    "source_url": "Retex Metis-Diapason Océan 2024-2025, volet 1",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Alba Royo",
    "type": "Artiste",
    "role_atelier": "invite",
    "justification": "Artiste du précédent Metis.",
    "contact": null,
    "url": null,
    "type_norm": "artiste indépendant",
    "disciplines": [
     "artisanat d'art"
    ],
    "publics": [
     "femmes en insertion"
    ],
    "ce_quil_fait": "Designeuse, co-créatrice de « Filets du futur » et accompagnatrice de l'atelier de couture.",
    "pertinence_etude": "Témoin du projet Metis ; contact via DADA.",
    "source_url": "Retex Metis-Diapason Océan 2024-2025, volet 1",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "L'Intervalle, Biennale de danse de Martinique",
    "type": "Festival",
    "role_atelier": "invite",
    "justification": "Biennale 2026, artistes femmes.",
    "contact": null,
    "url": "https://outremers360.com/bassin-atlantique-appli/les-creatrices-choregraphiques-et-les-artistes-femmes-au-coeur-de-la-scene-a-loccasion-de-lintervalle-biennale-de-danse-de-martinique-2026",
    "type_norm": "festival",
    "disciplines": [
     "danse"
    ],
    "ce_quil_fait": "Biennale de danse de Martinique, édition 2026 centrée sur les créatrices chorégraphiques.",
    "pertinence_etude": "Angle genre ; organisateur du festival à identifier.",
    "source_url": "https://outremers360.com/bassin-atlantique-appli/les-creatrices-choregraphiques-et-les-artistes-femmes-au-coeur-de-la-scene-a-loccasion-de-lintervalle-biennale-de-danse-de-martinique-2026",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "FIAP Martinique",
    "type": "Festival",
    "role_atelier": "invite",
    "justification": "Arts performatifs 2026.",
    "contact": null,
    "url": "https://on-the-move.org/news/fiap-martinique-2026-open-call-performers-artists-curators-and-art-critics-martinique",
    "type_norm": "institution publique",
    "disciplines": [
     "artisanat d'art"
    ],
    "ce_quil_fait": "Agence de la transition écologique ; appel à projets ayant financé « Filets de femmes » (valorisation de filets de pêche).",
    "pertinence_etude": "Cofinanceur possible de projets A&S environnementaux.",
    "source_url": "https://fishandclick.ifremer.fr/news/article/42?l=en",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Protection judiciaire de la jeunesse Martinique",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Partenaire de Tropiques Atrium pour l'accès des jeunes à la culture (existence du partenariat à vérifier).",
    "contact": null,
    "url": "https://antilla-martinique.com/tropiques-atrium-et-la-protection-judiciaire-de-la-jeunesse-renforcent-lacces-des-jeunes-a-la-culture/",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "scolaires",
     "jeunesse sous main de justice"
    ],
    "ce_quil_fait": "Service de l'État : EAC, labels, conventions de développement culturel, Culture-Santé, politique de la ville, Culture et justice.",
    "pertinence_etude": "Entretien 2 : vision institutionnelle et financeurs de l'A&S.",
    "source_url": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000050963096",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Associations féministes et Maison de la femme (à identifier)",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Thème genre/violences ; structures non vérifiées, à identifier par le diagnostic.",
    "contact": null,
    "url": null
   },
   {
    "nom": "Pêcheurs et comités des pêches (à identifier)",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Ont fourni les filets au précédent projet.",
    "contact": null,
    "url": null
   },
   {
    "nom": "Centre hospitalier (CHU de Martinique)",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Présent au défilé 2025 (Retex) ; culture-santé.",
    "contact": null,
    "url": null
   },
   {
    "nom": "Outre-mer La 1ère Martinique",
    "type": "Média",
    "role_atelier": "invite",
    "justification": "Relais média de service public.",
    "contact": null,
    "url": "https://la1ere.franceinfo.fr/martinique/",
    "type_norm": "institution publique",
    "disciplines": [
     "artisanat d'art"
    ],
    "ce_quil_fait": "Agence de la transition écologique ; appel à projets ayant financé « Filets de femmes » (valorisation de filets de pêche).",
    "pertinence_etude": "Cofinanceur possible de projets A&S environnementaux.",
    "source_url": "https://fishandclick.ifremer.fr/news/article/42?l=en",
    "fiabilite_enrichissement": "probable"
   }
  ],
  "organisateur_recommande": {
   "nom": "Tropiques Atrium, Scène nationale de Martinique",
   "justification": "Seule scène nationale du territoire, à Fort-de-France, accessible depuis les communes, avec lieux, équipes et partenariats avec l'éducation et la justice. Légitimité culturelle reconnue et position neutre vis-à-vis de l'AFD, tout en étant familière des publics jeunes.",
   "alternative": "D'Antilles et D'Ailleurs (tiers-lieu, précédent Metis) ; ou Campus Caraïbéen des Arts"
  },
  "sources_generales": [
   "https://www.insee.fr/fr/statistiques/4482393",
   "https://www.culture.gouv.fr/regions/dac-martinique",
   "https://metis.afd.fr",
   "https://outremers360.com/bassin-atlantique-appli/martinique-un-bilan-demographique-2025-marque-par-le-vieillissement-de-la-population"
  ],
  "date_verification": "2026-11-26"
 },
 {
  "id": "saint-martin",
  "nom": "Saint-Martin",
  "statut": "Collectivité d'outre-mer (art. 74 de la Constitution), partie française de l'île, séparée de Sint Maarten (Pays-Bas)",
  "bassin": "Atlantique — Caraïbes (Petites Antilles)",
  "chef_lieu": "Marigot",
  "coords": {
   "lat": 18.07,
   "lon": -63.08
  },
  "fuseau": "UTC-4",
  "accroche": "Une île de 87 km² partagée entre deux États, anglophone et francophone, créolophone, où l'ouragan Irma (2017) a fait de la création un outil de résilience et où le patrimoine immatériel est devenu un projet de collectivité.",
  "fiche_developpement": {
   "synthese": "Saint-Martin (partie française) comptait 31 496 habitants en 2022 (INSEE), en recul moyen de 2,1 % par an entre 2016 et 2022 après le passage d'Irma ; environ 42 000 personnes vivent du côté néerlandais (IEDOM, 2022). L'ouragan du 6 septembre 2017 a fait 11 morts à Saint-Martin et détruit ou gravement endommagé 31 % du bâti ; en 2021, le PIB restait 17,2 % sous son niveau de 2016 (IEDOM). Le chômage atteint 28,8 % de la population active en 2022 (France : 7,3 %) et le taux d'emploi des 15-64 ans est de 54 % ; l'économie dépend du tourisme (85 % des emplois salariés privés dans les services en 2024, 97,4 % de la fréquentation de 2019). Les moins de 20 ans représentaient 30,3 % de la population en 2021, contre 35,1 % en 2013, et l'endettement privé atteignait 102,9 % du PIB en 2021. Les enjeux : emploi des jeunes, reconstruction et logement, cohésion sociale entre communautés et statuts d'une population très mobile, dépendance au tourisme et à une île à deux États.",
   "indicateurs": [
    {
     "cle": "population",
     "label": "Population (partie française)",
     "valeur": 31496,
     "valeur_affichee": "31 496",
     "unite": "habitants",
     "annee": "2022",
     "reference_france": "68,4 M (France entière)",
     "lecture": "Population municipale en vigueur au 1er janvier 2025, référence 2022.",
     "source": "INSEE, Populations des collectivités d'outre-mer en 2022",
     "url": "https://www.insee.fr/fr/statistiques/8290617",
     "fiabilite": "verifie"
    },
    {
     "cle": "evol_demo",
     "label": "Évolution démographique",
     "valeur": -2.1,
     "valeur_affichee": "-2,1 % par an",
     "unite": "% par an",
     "annee": "2016-2022",
     "reference_france": "—",
     "lecture": "Perte de 4 200 habitants en dix ans selon une étude INSEE relayée par la presse locale (non revérifiée).",
     "source": "IEDOM, Rapport annuel 2024 Saint-Martin",
     "url": "https://www.iedom.fr/IMG/pdf/ra_iedom_2024_ed._2025_-_saint-martin.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "cote_nl",
     "label": "Population de Sint Maarten (partie néerlandaise)",
     "valeur": 42000,
     "valeur_affichee": "≈ 42 000",
     "unite": "habitants",
     "annee": "2022",
     "reference_france": "—",
     "lecture": "Ordre de grandeur donné par l'IEDOM.",
     "source": "IEDOM, Rapport annuel 2024 Saint-Martin",
     "url": "https://www.iedom.fr/IMG/pdf/ra_iedom_2024_ed._2025_-_saint-martin.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "moins_20",
     "label": "Part des moins de 20 ans",
     "valeur": 30.3,
     "valeur_affichee": "30,3 %",
     "unite": "%",
     "annee": "2021",
     "reference_france": "—",
     "lecture": "35,1 % en 2013.",
     "source": "IEDOM, chiffres clés 2023",
     "url": "https://www.iedom.fr/IMG/pdf/saint-martin_2023_chiffres_cles.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "plus_60",
     "label": "Part des 60 ans et plus",
     "valeur": 16.2,
     "valeur_affichee": "16,2 %",
     "unite": "%",
     "annee": "2021",
     "reference_france": "—",
     "lecture": "10,7 % en 2013.",
     "source": "IEDOM, chiffres clés 2023",
     "url": "https://www.iedom.fr/IMG/pdf/saint-martin_2023_chiffres_cles.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "pib_hab",
     "label": "PIB par habitant",
     "valeur": 16962,
     "valeur_affichee": "16 962",
     "unite": "€",
     "annee": "2021",
     "reference_france": "≈ 35 000 € en France (ordre de grandeur non vérifié ici)",
     "lecture": "PIB total 549 M€ (2021), 17,2 % sous 2016. Estimation 2019 : 17 800 €.",
     "source": "IEDOM, chiffres clés 2023 ; RA 2024",
     "url": "https://www.iedom.fr/IMG/pdf/saint-martin_2023_chiffres_cles.pdf",
     "fiabilite": "probable"
    },
    {
     "cle": "chomage",
     "label": "Taux de chômage",
     "valeur": 28.8,
     "valeur_affichee": "28,8 %",
     "unite": "%",
     "annee": "2022",
     "reference_france": "7,3 % (France)",
     "lecture": "30,1 % dans le tableau de chiffres clés (2021) : séries non strictement comparables.",
     "source": "IEDOM, Rapport annuel 2024 Saint-Martin",
     "url": "https://www.iedom.fr/IMG/pdf/ra_iedom_2024_ed._2025_-_saint-martin.pdf",
     "fiabilite": "verifie",
     "reference_valeur": 7.3
    },
    {
     "cle": "emploi",
     "label": "Taux d'emploi des 15-64 ans",
     "valeur": 54,
     "valeur_affichee": "54 %",
     "unite": "%",
     "annee": "2022",
     "reference_france": "—",
     "lecture": "+2,8 points ; 7 696 salariés du privé fin 2024 (record).",
     "source": "IEDOM, Rapport annuel 2024 Saint-Martin",
     "url": "https://www.iedom.fr/IMG/pdf/ra_iedom_2024_ed._2025_-_saint-martin.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "chom_jeunes",
     "label": "Chômage des jeunes",
     "valeur": 31,
     "valeur_affichee": "31 % (18-24 ans)",
     "unite": "%",
     "annee": "2022",
     "reference_france": "—",
     "lecture": "Part des 18-24 ans au chômage ; en baisse sur la décennie. Tranche d'âge différente des autres territoires.",
     "source": "Insee, Insee Analyses Guadeloupe n° 92 (juillet 2026), Saint-Martin",
     "url": "https://www.insee.fr/fr/statistiques/9018278",
     "fiabilite": "verifie"
    },
    {
     "cle": "prix",
     "label": "Écart de prix avec l'Hexagone",
     "valeur": 12,
     "valeur_affichee": "12 %",
     "unite": "%",
     "annee": "année non précisée",
     "reference_france": "—",
     "lecture": "Année non attribuée dans la source.",
     "source": "IEDOM, chiffres clés 2023",
     "url": "https://www.iedom.fr/IMG/pdf/saint-martin_2023_chiffres_cles.pdf",
     "fiabilite": "probable"
    },
    {
     "cle": "irma_bati",
     "label": "Bâti détruit ou gravement endommagé par Irma",
     "valeur": 31,
     "valeur_affichee": "31 %",
     "unite": "%",
     "annee": "2017",
     "reference_france": "5 % à Saint-Barthélemy",
     "lecture": "11 décès à Saint-Martin.",
     "source": "IEDOM, Rapport annuel 2024 Saint-Martin",
     "url": "https://www.iedom.fr/IMG/pdf/ra_iedom_2024_ed._2025_-_saint-martin.pdf",
     "fiabilite": "verifie",
     "reference_valeur": 5.0
    },
    {
     "cle": "hotel",
     "label": "Capacité hôtelière",
     "valeur": 1214,
     "valeur_affichee": "1 214 chambres",
     "unite": "chambres",
     "annee": "2022",
     "reference_france": "1 678 en 2014",
     "lecture": "Perte structurelle post-Irma ; arrivées aériennes 577 818 en 2024 vs 635 610 avant Irma.",
     "source": "IEDOM, RA 2024 ; chiffres clés 2023",
     "url": "https://www.iedom.fr/IMG/pdf/ra_iedom_2024_ed._2025_-_saint-martin.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "dette",
     "label": "Endettement privé",
     "valeur": 102.9,
     "valeur_affichee": "102,9 % du PIB",
     "unite": "%",
     "annee": "2021",
     "reference_france": "34,1 % en 2010",
     "lecture": "Fragilité financière des ménages et entreprises.",
     "source": "IEDOM, chiffres clés 2023",
     "url": "https://www.iedom.fr/IMG/pdf/saint-martin_2023_chiffres_cles.pdf",
     "fiabilite": "verifie",
     "reference_valeur": 34.1
    },
    {
     "cle": "non_trouves",
     "label": "Pauvreté, NEET, sans diplôme, difficultés de lecture, espérance de vie, IDH",
     "valeur": null,
     "valeur_affichee": "non trouvé",
     "unite": "—",
     "annee": "—",
     "reference_france": "—",
     "lecture": "Non documentés dans les sources consultées (budget de requêtes épuisé) ; à compléter (INSEE, DREES, JDC).",
     "source": "—",
     "url": "—",
     "fiabilite": "a_confirmer"
    },
    {
     "cle": "idh",
     "label": "Indice de développement humain",
     "valeur": 0.702,
     "valeur_affichee": "0,702",
     "unite": "indice",
     "annee": "2000",
     "reference_france": null,
     "lecture": "Donnée ancienne (2000), seule disponible ; non comparable à l'IDH 2022 des autres territoires.",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "a_confirmer"
    }
   ],
   "enjeux_cles": [
    "Emploi et insertion des jeunes dans une économie de services dépendante du tourisme.",
    "Reconstruction post-Irma (bâti, logement, équipements publics).",
    "Cohésion entre communautés, langues (français, anglais, créoles) et statuts migratoires.",
    "Relation avec Sint Maarten : frontière ouverte, marché du travail et culture partagés.",
    "Transmission du patrimoine immatériel (langue, traditions, Sandy Ground, Quartier d'Orléans).",
    "Résilience climatique (ouragans, sargasses) et gouvernance des risques.",
    "Fragilité financière des ménages et des entreprises."
   ],
   "odd_prioritaires": [
    1,
    4,
    8,
    10,
    11,
    13,
    16
   ]
  },
  "fiche_as": {
   "synthese": "L'écosystème A&S de Saint-Martin est plus dense et plus visible que celui de Saint-Pierre-et-Miquelon : la Collectivité a un pôle culture structuré (expression artistique, patrimoine et histoire, patrimoine immatériel), prépare un Centre de promotion de la culture et du patrimoine immatériel dans l'ancien office de tourisme, soutient un projet de street art « Faces of St. Martin », des journées européennes du patrimoine (2025) et la future Maison des associations de Grand-Case (actualité du 29 octobre 2025 sur la pose de la première pierre). Le bilinguisme, la binationalité de l'île et l'après-Irma (la Collectivité parle de création et d'émotions stimulées par l'ouragan) fondent des projets d'art et de médiation (art comme médiateur, jeunes et images, Art Saves Lives 2025). Les angles morts : peu de dispositifs dédiés à l'A&S, dépendance aux subventions, relation à clarifier avec la DAC de Guadeloupe, Saint-Barthélemy et Saint-Martin, difficulté de mesurer l'impact. NB : fiche fondée sur un nombre limité de pages réellement lues ; la plupart des acteurs reposent sur des titres/URL de recherche et sont donc a_confirmer. Argument de choix territorial : Saint-Martin offre plus d'acteurs, des enjeux de développement lourds (28,8 % de chômage, 30 % de moins de 20 ans, reconstruction post-Irma), un contexte bilingue et binational qui enrichit un programme surtout francophone, et une proximité de la Caraïbe où Metis a déjà travaillé (sargasses, 2021) ; SPM apporte une diversité géographique et un coût logistique minimal mais un tissu A&S plus mince. Recommandation : Saint-Martin, sauf contrainte d'atelier en format très léger.",
   "ecosysteme_institutionnel": "La Direction des affaires culturelles (DAC) de Guadeloupe, Saint-Barthélemy et Saint-Martin couvre l'île pour l'État ; un député a proposé une DAC dédiée à Saint-Barthélemy et Saint-Martin (avril 2025, controversé). La Collectivité de Saint-Martin (président Louis Mussington) a un site thématique « culture » (expression artistique, patrimoine et histoire, patrimoine immatériel), un programme d'investissement (Maison des associations de Grand-Case, Centre de promotion de la culture et du patrimoine immatériel, restauration d'œuvres d'art en 2026). Dispositifs d'État : Passeurs d'images 2025 (cinéma et éducation à l'image), EAC. La partie néerlandaise (Sint Maarten) abrite plusieurs institutions voisines (Amuseum Naturalis, Art Saves Lives). Financements précis non vérifiés.",
   "acteurs": [
    {
     "nom": "Collectivité de Saint-Martin — pôle culture",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Collectivité d'outre-mer présidée par Louis Mussington ; site thématique culture (expression artistique, patrimoine et histoire, patrimoine immatériel).",
     "pratiques_as": "Projet « Faces of St. Martin » (street art), Journées européennes du patrimoine 2025, restauration d'œuvres d'art (communiqué du 2 février 2026), Maison des associations de Grand-Case.",
     "point_focal": {
      "nom": "Louis Mussington",
      "fonction": "Président de la Collectivité de Saint-Martin",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.com-saint-martin.fr/en/actualites/les-voeux-2026-du-president-louis-mussington ; contact général : https://www.com-saint-martin.fr/en/contactez_nous (consulté le 2026-11-26). Le service culture et son responsable ne sont pas nommés sur le site."
     },
     "site": "https://www.com-saint-martin.fr/",
     "fiabilite": "probable",
     "sources": [
      "https://www.com-saint-martin.fr/en/thematiques/culture/lexpression-artistique",
      "https://www.com-saint-martin.fr/en/thematiques/culture/le-patrimoine-immateriel",
      "https://www.com-saint-martin.fr/en/thematiques/culture/le-patrimoine-et-lhistoire",
      "https://www.com-saint-martin.fr/en/actualites/journees-europeennes-du-patrimoine",
      "https://www.com-saint-martin.fr/en/actualites/pose-de-1ere-pierre-de-la-maison-des-associations-de-grand-case",
      "https://www.com-saint-martin.fr/en/actualites/les-voeux-2026-du-president-louis-mussington",
      "https://www.com-saint-martin.fr/en/contactez_nous"
     ],
     "contact_generique": {
      "email": "dircom@com-saint-martin.fr",
      "telephone": "05 90 87 50 04",
      "adresse": "Hôtel de la Collectivité, Rue de la Mairie, Marigot, 97801 Saint-Martin",
      "formulaire": "https://www.com-saint-martin.fr/en/contactez_nous"
     },
     "type_norm": "collectivité",
     "disciplines": [
      "patrimoine",
      "arts visuels"
     ],
     "publics": [
      "habitants",
      "jeunesse"
     ],
     "ce_quil_fait": "Collectivité d'outre-mer dotée d'un site thématique culture (expression artistique, patrimoine, patrimoine immatériel) ; porte le projet de street art « Faces of St. Martin », les Journées européennes du patrimoine 2025 et la future Maison des associations de Grand-Case.",
     "pertinence_etude": "Entretien 1 : seule institution locale structurant une politique culturelle ; le responsable du pôle culture n'est pas nommé publiquement.",
     "source_url": "https://www.com-saint-martin.fr/en/thematiques/culture/lexpression-artistique",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Centre de promotion de la culture et du patrimoine immatériel de Saint-Martin",
     "type": "Collectivité",
     "categorie": "hybride",
     "description": "Projet de la Collectivité installé dans l'ancien office de tourisme rénové (d'après Outremers 360). Maître d'ouvrage : Collectivité de Saint-Martin ; restitution des travaux de façade annoncée pour début 2026 (Outremers360, 30/07/2024) ; ouverture au public non confirmée.",
     "pratiques_as": "Promotion de la langue, des traditions et des savoir-faire ; statut opérationnel en 2026 à vérifier.",
     "point_focal": {
      "nom": null,
      "fonction": "Direction : non publiée (Damien Chaillot est cité comme responsable du projet par Outremers360, 30 juillet 2024, sans fonction précisée)",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://outremers360.com/bassin-atlantique-appli/saint-martin-renovation-de-lancien-office-de-tourisme-pour-accueillir-le-centre-de-promotion-de-la-culture-et-du-patrimoine-immateriel",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://outremers360.com/bassin-atlantique-appli/saint-martin-renovation-de-lancien-office-de-tourisme-pour-accueillir-le-centre-de-promotion-de-la-culture-et-du-patrimoine-immateriel",
      "https://www.com-saint-martin.fr/en/thematiques/culture/le-patrimoine-immateriel"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "patrimoine"
     ],
     "publics": [
      "habitants"
     ],
     "ce_quil_fait": "Centre en cours d'aménagement dans l'ancien office de tourisme rénové, consacré au patrimoine culturel immatériel (restitution des façades prévue début 2026, ouverture non confirmée).",
     "pertinence_etude": "Organisateur recommandé à confirmer : lieu institutionnel neutre entre quartiers, mais capacité d'accueil et ouverture effective à vérifier.",
     "source_url": "https://outremers360.com/bassin-atlantique-appli/saint-martin-renovation-de-lancien-office-de-tourisme-pour-accueillir-le-centre-de-promotion-de-la-culture-et-du-patrimoine-immateriel",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "DAC Guadeloupe, Saint-Barthélemy et Saint-Martin",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Direction des affaires culturelles de l'État couvrant les trois territoires.",
     "pratiques_as": "Patrimoine, création, EAC ; antenne à Saint-Martin à confirmer.",
     "point_focal": {
      "nom": null,
      "fonction": "Directeur·rice : nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.culture.gouv.fr/regions/Dac-Guadeloupe/la-direction-des-affaires-culturelles-dac-de-guadeloupe",
     "fiabilite": "verifie",
     "sources": [
      "https://www.culture.gouv.fr/regions/Dac-Guadeloupe/la-direction-des-affaires-culturelles-dac-de-guadeloupe",
      "https://www.journaldesaintbarth.com/en/actualites/culture-loisirs/une-dac-pour-saint-barthelemy-et-saint-martin-la-proposition-controversee-du-depute-frantz-gumbs-202504151758.html"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "scolaires",
      "quartiers prioritaires"
     ],
     "ce_quil_fait": "Direction des affaires culturelles de l'État couvrant Guadeloupe, Saint-Barthélemy et Saint-Martin ; pilote EAC et action culturelle territoriale.",
     "pertinence_etude": "Prescripteur public à associer ; son éloignement (Basse-Terre) est une difficulté relevée pour Saint-Martin.",
     "source_url": "https://www.culture.gouv.fr/regions/Dac-Guadeloupe/la-direction-des-affaires-culturelles-dac-de-guadeloupe",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Les Fruits de Mer",
     "type": "Association",
     "categorie": "hybride",
     "description": "Structure de Saint-Martin dont un document « The Old House » est publié sur lesfruitsdemer.com (nature exacte : association/musée à confirmer).",
     "pratiques_as": "Patrimoine bâti et mémoire (maison traditionnelle) : à documenter.",
     "point_focal": {
      "nom": null,
      "fonction": "Nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.lesfruitsdemer.com/",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.lesfruitsdemer.com/wp-content/uploads/2023/03/The-Old-House.pdf"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "patrimoine"
     ],
     "ce_quil_fait": "Structure de Saint-Martin dont un document « The Old House » est publié sur son site ; nature exacte (association ou musée) non établie.",
     "pertinence_etude": "Invité potentiel sur le patrimoine bâti ; à qualifier avant sollicitation.",
     "source_url": "https://www.lesfruitsdemer.com/wp-content/uploads/2023/03/The-Old-House.pdf",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Association Artistica",
     "type": "Association",
     "categorie": "culture",
     "description": "Association enregistrée sur HelloAsso ; lien avec Saint-Martin non vérifié.",
     "pratiques_as": "À confirmer.",
     "point_focal": {
      "nom": null,
      "fonction": "Nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.helloasso.com/associations/association-artistica",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.helloasso.com/associations/association-artistica"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "ce_quil_fait": "Association enregistrée sur HelloAsso ; lien avec Saint-Martin non vérifié.",
     "pertinence_etude": "À confirmer ; ne pas solliciter avant vérification.",
     "source_url": "https://www.helloasso.com/associations/association-artistica",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Projet « Faces of St. Martin » (Collectivité)",
     "type": "Collectivité",
     "categorie": "culture",
     "description": "Projet de street art dévoilé par la Collectivité (presse de Sint Maarten).",
     "pratiques_as": "Fresques ancrant des visages locaux dans l'espace public.",
     "point_focal": {
      "nom": null,
      "fonction": "Nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.thedailyherald.sx/islands/collectivite-unveils-faces-of-st-martin-street-art-project",
     "fiabilite": "probable",
     "sources": [
      "https://www.thedailyherald.sx/islands/collectivite-unveils-faces-of-st-martin-street-art-project"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "arts visuels"
     ],
     "publics": [
      "habitants"
     ],
     "ce_quil_fait": "Projet de street art dévoilé par la Collectivité (presse de Sint Maarten) valorisant des visages de l'île.",
     "pertinence_etude": "Illustre l'usage de l'art urbain par la collectivité ; sujet d'entretien 1.",
     "source_url": "https://www.thedailyherald.sx/islands/collectivite-unveils-faces-of-st-martin-street-art-project",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Art Saves Lives (Sint Maarten / Saint-Martin)",
     "type": "Association",
     "categorie": "hybride",
     "description": "Initiative 2025 présentée comme éveillant confiance culturelle et lien chez les jeunes des deux côtés de l'île.",
     "pratiques_as": "Ateliers artistiques pour jeunes ; organisateur exact à confirmer.",
     "point_focal": {
      "nom": null,
      "fonction": "Nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.sxm-talks.com/soualiga-newsday/art-saves-lives-2025-ignites-cultural-confidence-and-connection-in-youth-across-st-maarten-st-martin/",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.sxm-talks.com/soualiga-newsday/art-saves-lives-2025-ignites-cultural-confidence-and-connection-in-youth-across-st-maarten-st-martin/"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "Initiative 2025 présentée par la presse comme éveillant la confiance culturelle et le lien chez les jeunes des deux côtés de l'île.",
     "pertinence_etude": "Témoin de la dimension transfrontalière de l'A&S ; à confirmer.",
     "source_url": "https://www.sxm-talks.com/soualiga-newsday/art-saves-lives-2025-ignites-cultural-confidence-and-connection-in-youth-across-st-maarten-st-martin/",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Amuseum Naturalis (côté néerlandais)",
     "type": "Association",
     "categorie": "culture",
     "description": "Musée narrant l'histoire de l'île, relance en 2025 avec bénévoles et donateurs.",
     "pratiques_as": "Mémoire et patrimoine ; hors périmètre français mais partenaire naturel.",
     "point_focal": {
      "nom": null,
      "fonction": "Nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.thedailyherald.sx/islands/volunteers-and-donors-support-amuseum-naturalis-relaunch",
      "https://www.globalgiving.org/projects/amuseum-naturalis/reports/?subid=323187"
     ],
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "patrimoine"
     ],
     "ce_quil_fait": "Musée côté néerlandais racontant l'histoire de l'île, relancé en 2025 avec des bénévoles et des donateurs.",
     "pertinence_etude": "Perspective binationale et patrimoniale ; à confirmer.",
     "source_url": "https://www.thedailyherald.sx/islands/volunteers-and-donors-support-amuseum-naturalis-relaunch",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Médias locaux : le97150.fr",
     "type": "Média",
     "categorie": "culture",
     "description": "Journal en ligne de Saint-Martin couvrant culture et société (« Art as a mediator », « Image makers over to the young people »).",
     "pratiques_as": "Relais et valorisation des projets A&S.",
     "point_focal": {
      "nom": null,
      "fonction": "Rédaction : nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.le97150.fr/",
     "fiabilite": "probable",
     "sources": [
      "https://www.le97150.fr/en/society/social/art-as-a-mediator",
      "https://www.le97150.fr/en/culture-and-leisure/culture/image-makers-over-to-the-young-people"
     ],
     "type_norm": "média",
     "disciplines": [
      "littérature/oralité"
     ],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "Journal en ligne couvrant culture et société à Saint-Martin, y compris des sujets d'art médiateur et de jeunes et images.",
     "pertinence_etude": "Relais de diffusion et source de repérage des acteurs ; média probable.",
     "source_url": "https://www.le97150.fr/en/society/social/art-as-a-mediator",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Passeurs d'images (dispositif d'éducation à l'image)",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Dispositif national d'éducation à l'image, appel à projets 2025.",
     "pratiques_as": "Ateliers cinéma auprès de jeunes ; porteurs locaux à confirmer.",
     "point_focal": {
      "nom": null,
      "fonction": "Nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.culture.gouv.fr/Media/medias-creation-rapide/appel-a-projets-passeurs-d-images-2025",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.culture.gouv.fr/Media/medias-creation-rapide/appel-a-projets-passeurs-d-images-2025"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "cinéma/audiovisuel"
     ],
     "publics": [
      "jeunesse",
      "quartiers prioritaires"
     ],
     "ce_quil_fait": "Dispositif national d'éducation à l'image (appel à projets 2025) déployé via des porteurs locaux.",
     "pertinence_etude": "Porteurs locaux à identifier ; à confirmer.",
     "source_url": "https://www.culture.gouv.fr/Media/medias-creation-rapide/appel-a-projets-passeurs-d-images-2025",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Musée de Saint-Martin (Marigot)",
     "type": "Collectivité",
     "categorie": "culture",
     "description": "Musée archéologique de Saint-Martin référencé par Lonely Planet ; statut actuel à confirmer.",
     "pratiques_as": "À documenter.",
     "point_focal": {
      "nom": null,
      "fonction": "Nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.lonelyplanet.com/points-of-interest/musee-de-saint-martin/1061421"
     ],
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "patrimoine"
     ],
     "ce_quil_fait": "Musée archéologique de Marigot référencé par un guide touristique ; statut actuel non établi.",
     "pertinence_etude": "Lieu possible d'accueil ou invité ; à confirmer.",
     "source_url": "https://www.lonelyplanet.com/points-of-interest/musee-de-saint-martin/1061421",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Madtwoz Family (Sandy Ground)",
     "type": "Association",
     "categorie": "association",
     "description": "Association à but non lucratif active depuis 2012 sur la jeunesse, la culture et l'éducation à Sandy Ground.",
     "pratiques_as": "Street art et appels à projets avec des artistes locaux ; collecte de dons pour acheter du matériel (article FAXINFO).",
     "type_norm": "association / collectif",
     "disciplines": [
      "arts visuels"
     ],
     "publics": [
      "jeunesse",
      "quartiers prioritaires"
     ],
     "ce_quil_fait": "Association de Sandy Ground qui mène des projets de street art, de jeunesse et d'éducation, avec appels à projets pour artistes locaux.",
     "pertinence_etude": "Acteur de quartier à inviter ou interroger (entretien 2 : acteur de Sandy Ground) ; ancrage jeunesse et art urbain.",
     "site": "https://www.sxm-talks.com/local-news/initiative-sandy-ground-thinks-big-through-art-faxinfo/",
     "source_url": "https://www.sxm-talks.com/local-news/initiative-sandy-ground-thinks-big-through-art-faxinfo/",
     "fiabilite": "probable",
     "point_focal": null,
     "sources": [
      "https://www.sxm-talks.com/local-news/initiative-sandy-ground-thinks-big-through-art-faxinfo/"
     ],
     "fiabilite_enrichissement": "probable",
     "ajout_passe3": true
    }
   ],
   "pratiques": [
    "Street art : « Faces of St. Martin » (Collectivité) et fresques (Mercure Wall of Art, côté néerlandais).",
    "Art comme médiateur auprès des jeunes (article le97150).",
    "Éducation à l'image : « Image makers over to the young people », Passeurs d'images 2025.",
    "Valorisation du patrimoine : Journées européennes du patrimoine 2025, patrimoine immatériel.",
    "Création et émotions post-Irma (article Collectivité, 2023).",
    "Art Saves Lives 2025 : jeunes des deux côtés de l'île.",
    "Poésie et portrait (Portrait & Poetry Corner, Marigot).",
    "Maison des associations de Grand-Case (équipement, 2025)."
   ],
   "difficultes": [
    "Reconstruction post-Irma et priorités d'urgence sociale.",
    "Chômage de 28,8 % et fragilité financière des ménages.",
    "Fonds limités et dépendance aux subventions.",
    "Frontière et mobilités, statuts différents entre côté français et néerlandais.",
    "Plurilinguisme (français, anglais, créoles) à valoriser.",
    "Manque de données et de suivi d'impact.",
    "Accès difficile aux dispositifs nationaux depuis la Guadeloupe."
   ],
   "conditions_developpement": [
    "Appui de la Collectivité (Centre culture/patrimoine immatériel, Maison des associations).",
    "Cadre commun avec Sint Maarten et la DAC.",
    "Associer les quartiers (Sandy Ground, Quartier d'Orléans).",
    "Co-financements (AFD, Fondation de France, État).",
    "Formation et structuration des associations.",
    "Format hybride à distance."
   ],
   "politiques_financements": [
    {
     "nom": "Passeurs d'images 2025",
     "description": "Appel à projets national d'éducation à l'image.",
     "url": "https://www.culture.gouv.fr/Media/medias-creation-rapide/appel-a-projets-passeurs-d-images-2025"
    }
   ],
   "precedents_metis": [
    "Caraïbe 2021 : sargasses (Alliances françaises, Jessica Oublié) — projet régional dont Saint-Martin n'est pas confirmé comme terrain."
   ],
   "bibliographie": [
    {
     "ref": "IEDOM/IEOM, « Rapport annuel 2024 (éd. 2025) — Saint-Martin ».",
     "url": "https://www.iedom.fr/IMG/pdf/ra_iedom_2024_ed._2025_-_saint-martin.pdf",
     "type": "rapport"
    },
    {
     "ref": "IEDOM, « Saint-Martin 2023 — chiffres clés ».",
     "url": "https://www.iedom.fr/IMG/pdf/saint-martin_2023_chiffres_cles.pdf",
     "type": "rapport"
    },
    {
     "ref": "INSEE, « Populations des collectivités d'outre-mer en 2022 ».",
     "url": "https://www.insee.fr/fr/statistiques/8290617",
     "type": "rapport"
    },
    {
     "ref": "Collectivité de Saint-Martin, « L'expression artistique ».",
     "url": "https://www.com-saint-martin.fr/en/thematiques/culture/lexpression-artistique",
     "type": "web"
    },
    {
     "ref": "Collectivité de Saint-Martin, « Le patrimoine immatériel ».",
     "url": "https://www.com-saint-martin.fr/en/thematiques/culture/le-patrimoine-immateriel",
     "type": "web"
    },
    {
     "ref": "Collectivité de Saint-Martin, « Irma a stimulé la créativité et les émotions », 2023.",
     "url": "https://www.com-saint-martin.fr/en/actualites/irma_a_stimule_la_creativite_et_les_emotions_dune",
     "type": "web"
    },
    {
     "ref": "Outremers 360, « Rénovation de l'ancien office de tourisme pour accueillir le Centre de promotion de la culture et du patrimoine immatériel ».",
     "url": "https://outremers360.com/bassin-atlantique-appli/saint-martin-renovation-de-lancien-office-de-tourisme-pour-accueillir-le-centre-de-promotion-de-la-culture-et-du-patrimoine-immateriel",
     "type": "web"
    }
   ],
   "itw_strategiques": [
    {
     "nom": "À confirmer (direction culture / patrimoine, Collectivité de Saint-Martin)",
     "profil": "expert local",
     "fonction": "Responsable du pôle culture de la Collectivité",
     "pourquoi": "Cartographie des acteurs, calendrier du Centre du patrimoine immatériel.",
     "contact": null,
     "source": "https://www.com-saint-martin.fr/en/thematiques/culture/lexpression-artistique"
    },
    {
     "nom": "À confirmer (membre d'une association de quartier ou d'un collectif d'artistes)",
     "profil": "acteur de long cours",
     "fonction": "Acteur culturel de Sandy Ground / Quartier d'Orléans / Grand-Case",
     "pourquoi": "Vision de terrain, mémoire des pratiques.",
     "contact": null,
     "source": "https://www.com-saint-martin.fr/en/actualites/pose-de-1ere-pierre-de-la-maison-des-associations-de-grand-case"
    },
    {
     "nom": "À confirmer (Université des Antilles)",
     "profil": "universitaire",
     "fonction": "Chercheur·e en sciences humaines (Antilles, Caraïbe, langues)",
     "pourquoi": "Cadre scientifique : plurilinguisme, migration, post-catastrophe.",
     "contact": null,
     "source": "https://www.univ-antilles.fr/"
    }
   ]
  },
  "entites_a_convier": [
   {
    "nom": "Collectivité de Saint-Martin — culture",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Pilote de la politique locale.",
    "contact": null,
    "url": "https://www.com-saint-martin.fr/en/thematiques/culture/lexpression-artistique",
    "type_norm": "collectivité",
    "disciplines": [
     "patrimoine",
     "arts visuels"
    ],
    "publics": [
     "habitants",
     "jeunesse"
    ],
    "ce_quil_fait": "Collectivité d'outre-mer dotée d'un site thématique culture (expression artistique, patrimoine, patrimoine immatériel) ; porte le projet de street art « Faces of St. Martin », les Journées européennes du patrimoine 2025 et la future Maison des associations de Grand-Case.",
    "pertinence_etude": "Entretien 1 : seule institution locale structurant une politique culturelle ; le responsable du pôle culture n'est pas nommé publiquement.",
    "source_url": "https://www.com-saint-martin.fr/en/thematiques/culture/lexpression-artistique",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Centre de promotion de la culture et du patrimoine immatériel",
    "type": "Collectivité",
    "role_atelier": "organisateur_potentiel",
    "justification": "Lieu et programme dédiés au patrimoine immatériel.",
    "contact": "Via la Collectivité : dircom@com-saint-martin.fr ; 05 90 87 50 04 (contact général publié, 2026-11-26)",
    "url": "https://outremers360.com/bassin-atlantique-appli/saint-martin-renovation-de-lancien-office-de-tourisme-pour-accueillir-le-centre-de-promotion-de-la-culture-et-du-patrimoine-immateriel",
    "type_norm": "collectivité",
    "disciplines": [
     "patrimoine"
    ],
    "publics": [
     "habitants"
    ],
    "ce_quil_fait": "Centre en cours d'aménagement dans l'ancien office de tourisme rénové, consacré au patrimoine culturel immatériel (restitution des façades prévue début 2026, ouverture non confirmée).",
    "pertinence_etude": "Organisateur recommandé à confirmer : lieu institutionnel neutre entre quartiers, mais capacité d'accueil et ouverture effective à vérifier.",
    "source_url": "https://outremers360.com/bassin-atlantique-appli/saint-martin-renovation-de-lancien-office-de-tourisme-pour-accueillir-le-centre-de-promotion-de-la-culture-et-du-patrimoine-immateriel",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Maison des associations de Grand-Case",
    "type": "Tiers-lieu",
    "role_atelier": "organisateur_potentiel",
    "justification": "Équipement associatif en construction (actualité de la Collectivité publiée le 29 oct. 2025 : pose de la première pierre).",
    "contact": null,
    "url": "https://www.com-saint-martin.fr/en/actualites/pose-de-1ere-pierre-de-la-maison-des-associations-de-grand-case",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "associations",
     "habitants"
    ],
    "ce_quil_fait": "Équipement associatif de la Collectivité, première pierre posée le 29 octobre 2025 (actualité de la Collectivité).",
    "pertinence_etude": "Alternative d'organisation à Grand-Case, une fois livré ; calendrier d'ouverture à confirmer.",
    "source_url": "https://www.com-saint-martin.fr/en/actualites/pose-de-1ere-pierre-de-la-maison-des-associations-de-grand-case",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "DAC Guadeloupe, Saint-Barthélemy et Saint-Martin",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Service de l'État compétent.",
    "contact": "Laurence Selbonne, conseillère action culturelle et territoriale ; 0590 41 14 54 ou 0590 41 14 59 (page DAC)",
    "url": "https://www.culture.gouv.fr/regions/Dac-Guadeloupe/la-direction-des-affaires-culturelles-dac-de-guadeloupe",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "scolaires",
     "quartiers prioritaires"
    ],
    "ce_quil_fait": "Direction des affaires culturelles de l'État couvrant Guadeloupe, Saint-Barthélemy et Saint-Martin ; pilote EAC et action culturelle territoriale.",
    "pertinence_etude": "Prescripteur public à associer ; son éloignement (Basse-Terre) est une difficulté relevée pour Saint-Martin.",
    "source_url": "https://www.culture.gouv.fr/regions/Dac-Guadeloupe/la-direction-des-affaires-culturelles-dac-de-guadeloupe",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Les Fruits de Mer",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Patrimoine et mémoire.",
    "contact": null,
    "url": "https://www.lesfruitsdemer.com/",
    "type_norm": "association / collectif",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Structure de Saint-Martin dont un document « The Old House » est publié sur son site ; nature exacte (association ou musée) non établie.",
    "pertinence_etude": "Invité potentiel sur le patrimoine bâti ; à qualifier avant sollicitation.",
    "source_url": "https://www.lesfruitsdemer.com/wp-content/uploads/2023/03/The-Old-House.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Association Artistica",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "À confirmer.",
    "contact": null,
    "url": "https://www.helloasso.com/associations/association-artistica",
    "type_norm": "association / collectif",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "ce_quil_fait": "Association enregistrée sur HelloAsso ; lien avec Saint-Martin non vérifié.",
    "pertinence_etude": "À confirmer ; ne pas solliciter avant vérification.",
    "source_url": "https://www.helloasso.com/associations/association-artistica",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Amuseum Naturalis (Sint Maarten)",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Musée voisin, partenariat binational.",
    "contact": null,
    "url": "https://www.thedailyherald.sx/islands/volunteers-and-donors-support-amuseum-naturalis-relaunch",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Musée côté néerlandais racontant l'histoire de l'île, relancé en 2025 avec des bénévoles et des donateurs.",
    "pertinence_etude": "Perspective binationale et patrimoniale ; à confirmer.",
    "source_url": "https://www.thedailyherald.sx/islands/volunteers-and-donors-support-amuseum-naturalis-relaunch",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Art Saves Lives",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Jeunes et art des deux côtés de l'île.",
    "contact": null,
    "url": "https://www.sxm-talks.com/soualiga-newsday/art-saves-lives-2025-ignites-cultural-confidence-and-connection-in-youth-across-st-maarten-st-martin/",
    "type_norm": "association / collectif",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Initiative 2025 présentée par la presse comme éveillant la confiance culturelle et le lien chez les jeunes des deux côtés de l'île.",
    "pertinence_etude": "Témoin de la dimension transfrontalière de l'A&S ; à confirmer.",
    "source_url": "https://www.sxm-talks.com/soualiga-newsday/art-saves-lives-2025-ignites-cultural-confidence-and-connection-in-youth-across-st-maarten-st-martin/",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Le97150.fr",
    "type": "Média",
    "role_atelier": "invite",
    "justification": "Relais média.",
    "contact": null,
    "url": "https://www.le97150.fr/",
    "type_norm": "média",
    "disciplines": [
     "littérature/oralité"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Journal en ligne couvrant culture et société à Saint-Martin, y compris des sujets d'art médiateur et de jeunes et images.",
    "pertinence_etude": "Relais de diffusion et source de repérage des acteurs ; média probable.",
    "source_url": "https://www.le97150.fr/en/society/social/art-as-a-mediator",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Musée de Saint-Martin (Marigot)",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Musée archéologique à confirmer.",
    "contact": null,
    "url": "https://www.lonelyplanet.com/points-of-interest/musee-de-saint-martin/1061421",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Musée archéologique de Marigot référencé par un guide touristique ; statut actuel non établi.",
    "pertinence_etude": "Lieu possible d'accueil ou invité ; à confirmer.",
    "source_url": "https://www.lonelyplanet.com/points-of-interest/musee-de-saint-martin/1061421",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Passeurs d'images — porteurs locaux",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Éducation à l'image.",
    "contact": null,
    "url": "https://www.culture.gouv.fr/Media/medias-creation-rapide/appel-a-projets-passeurs-d-images-2025",
    "type_norm": "institution publique",
    "disciplines": [
     "cinéma/audiovisuel"
    ],
    "publics": [
     "jeunesse",
     "quartiers prioritaires"
    ],
    "ce_quil_fait": "Dispositif national d'éducation à l'image (appel à projets 2025) déployé via des porteurs locaux.",
    "pertinence_etude": "Porteurs locaux à identifier ; à confirmer.",
    "source_url": "https://www.culture.gouv.fr/Media/medias-creation-rapide/appel-a-projets-passeurs-d-images-2025",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "IEDOM/IEOM — Saint-Martin",
    "type": "Autre",
    "role_atelier": "invite",
    "justification": "Données économiques.",
    "contact": null,
    "url": "https://www.iedom.fr/IMG/pdf/ra_iedom_2024_ed._2025_-_saint-martin.pdf",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Musée archéologique de Marigot référencé par un guide touristique ; statut actuel non établi.",
    "pertinence_etude": "Lieu possible d'accueil ou invité ; à confirmer.",
    "source_url": "https://www.lonelyplanet.com/points-of-interest/musee-de-saint-martin/1061421",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "AFD — agence de rattachement (à confirmer)",
    "type": "Financeur",
    "role_atelier": "invite",
    "justification": "Bailleur du programme.",
    "contact": null,
    "url": "https://www.afd.fr/"
   },
   {
    "nom": "Madtwoz Family (Sandy Ground)",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Acteur de quartier à inviter ou interroger (entretien 2 : acteur de Sandy Ground) ; ancrage jeunesse et art urbain.",
    "contact": null,
    "url": "https://www.sxm-talks.com/local-news/initiative-sandy-ground-thinks-big-through-art-faxinfo/",
    "type_norm": "association / collectif",
    "disciplines": [
     "arts visuels"
    ],
    "publics": [
     "jeunesse",
     "quartiers prioritaires"
    ],
    "ce_quil_fait": "Association de Sandy Ground qui mène des projets de street art, de jeunesse et d'éducation, avec appels à projets pour artistes locaux.",
    "pertinence_etude": "Acteur de quartier à inviter ou interroger (entretien 2 : acteur de Sandy Ground) ; ancrage jeunesse et art urbain.",
    "source_url": "https://www.sxm-talks.com/local-news/initiative-sandy-ground-thinks-big-through-art-faxinfo/",
    "fiabilite_enrichissement": "probable"
   }
  ],
  "organisateur_recommande": {
   "nom": "Collectivité de Saint-Martin — Centre de promotion de la culture et du patrimoine immatériel (à confirmer)",
   "justification": "Lieu institutionnel en cours de mise en service, légitime pour le patrimoine immatériel, neutre entre quartiers ; à vérifier : ouverture effective et capacité d'accueil.",
   "alternative": "Maison des associations de Grand-Case"
  },
  "sources_generales": [
   "https://www.iedom.fr/IMG/pdf/ra_iedom_2024_ed._2025_-_saint-martin.pdf",
   "https://www.iedom.fr/IMG/pdf/saint-martin_2023_chiffres_cles.pdf",
   "https://www.insee.fr/fr/statistiques/8290617",
   "https://www.com-saint-martin.fr/en/thematiques/culture/lexpression-artistique",
   "https://www.com-saint-martin.fr/en/thematiques/culture/le-patrimoine-immateriel",
   "https://www.com-saint-martin.fr/en/thematiques/culture/le-patrimoine-et-lhistoire",
   "https://www.culture.gouv.fr/regions/Dac-Guadeloupe/la-direction-des-affaires-culturelles-dac-de-guadeloupe",
   "https://outremers360.com/bassin-atlantique-appli/saint-martin-renovation-de-lancien-office-de-tourisme-pour-accueillir-le-centre-de-promotion-de-la-culture-et-du-patrimoine-immateriel"
  ],
  "date_verification": "2026-11-26"
 },
 {
  "id": "guyane",
  "nom": "Guyane",
  "statut": "Collectivité territoriale unique (DROM, art. 73 de la Constitution)",
  "bassin": "Atlantique – Amazonie (Plateau des Guyanes)",
  "chef_lieu": "Cayenne",
  "coords": {
   "lat": 4.94,
   "lon": -52.33
  },
  "fuseau": "UTC-3",
  "accroche": "Un territoire amazonien et créole où la jeunesse nombreuse, les langues autochtones et businenge et les mémoires du bagne font de la création un outil de lien entre le littoral et l'intérieur.",
  "fiche_developpement": {
   "synthese": "La Guyane compte 293 996 habitants (2023) et croît de 1,5 % par an (2017-2023), l'une des plus fortes croissances françaises ; environ la moitié de la population a moins de 25 ans. Le PIB par habitant est de 17 700 € (2024), très inférieur à la moyenne nationale, et le taux de pauvreté avoisine 53 % (2017). Le chômage atteint 16,9 % en 2025 et 47,9 % des 15 ans ou plus non scolarisés n'ont pas de diplôme ou au plus le brevet (2023). L'isolement des communes de l'intérieur, accessibles surtout par voie fluviale ou aérienne, et la pluralité linguistique complexifient l'accès aux services.",
   "indicateurs": [
    {
     "cle": "population",
     "label": "Population",
     "valeur": 293996,
     "valeur_affichee": "293 996",
     "unite": "habitants",
     "annee": "2023 (au 1er janvier)",
     "reference_france": "68,4 M (France entière, ordre de grandeur)",
     "lecture": "Population légale du recensement 2023 ; l'IEDOM indique 295,4 milliers au 01/01/2024.",
     "source": "INSEE, « L'essentiel sur… la Guyane » (recensement 2023) ; IEDOM, Guyane chiffres clés 2023",
     "url": "https://www.insee.fr/fr/statistiques/4313999",
     "fiabilite": "verifie"
    },
    {
     "cle": "evolution_demo",
     "label": "Évolution démographique",
     "valeur": 1.5,
     "valeur_affichee": "+1,5 % par an",
     "unite": "% par an (moyenne)",
     "annee": "2017-2023",
     "reference_france": null,
     "lecture": "Plus forte croissance française après Mayotte.",
     "source": "INSEE, L'essentiel sur… la Guyane",
     "url": "https://www.insee.fr/fr/statistiques/4313999",
     "fiabilite": "verifie"
    },
    {
     "cle": "moins_20",
     "label": "Part des moins de 20 ans",
     "valeur": 40.7,
     "valeur_affichee": "40,7 %",
     "unite": "% de la population",
     "annee": "2024 (au 1er janvier)",
     "reference_france": "23,0 % (Hexagone)",
     "lecture": "Population très jeune ; l'INSEE indique qu'environ la moitié des habitants a moins de 25 ans. Lecture de colonne du tableau IEDOM à confirmer (43,0 % en 2013).",
     "source": "IEDOM, Guyane chiffres clés 2023 (d'après INSEE)",
     "url": "https://www.iedom.fr/IMG/pdf/guyane_2023_chiffres_cles.pdf",
     "fiabilite": "probable",
     "reference_valeur": 23.0
    },
    {
     "cle": "pib_hab",
     "label": "PIB par habitant",
     "valeur": 17700,
     "valeur_affichee": "17 700",
     "unite": "euros",
     "annee": "2024",
     "reference_france": "IEDOM : 15 700 € en 2022 contre 38 547 € en Hexagone, soit environ 41 %",
     "lecture": "PIB total 5,2 Md€ en 2024. Le ratio à l'Hexagone n'est calculé que sur 2022 (données IEDOM).",
     "source": "INSEE, L'essentiel sur… la Guyane (2024) ; IEDOM chiffres clés 2023 (2022)",
     "url": "https://www.insee.fr/fr/statistiques/4313999",
     "fiabilite": "verifie"
    },
    {
     "cle": "pauvrete",
     "label": "Taux de pauvreté (seuil à 60 %)",
     "valeur": 53,
     "valeur_affichee": "53 %",
     "unite": "% de la population",
     "annee": "2017 (selon la note de l'IEDOM)",
     "reference_france": "14,5 % (Hexagone, 2021)",
     "lecture": "Environ une personne sur deux sous le seuil de pauvreté ; chiffre 2023 non disponible (« nd ») sur la page INSEE.",
     "source": "IEDOM, Guyane chiffres clés 2023 ; INSEE, L'essentiel sur… la Guyane",
     "url": "https://www.iedom.fr/IMG/pdf/guyane_2023_chiffres_cles.pdf",
     "fiabilite": "probable",
     "reference_valeur": 14.5
    },
    {
     "cle": "chomage",
     "label": "Taux de chômage (BIT)",
     "valeur": 16.9,
     "valeur_affichee": "16,9 %",
     "unite": "% de la population active",
     "annee": "2025 (moyenne annuelle)",
     "reference_france": "7,3 % (Hexagone, 2023, source IEDOM)",
     "lecture": "Hausse par rapport à 13,9 % en 2023 (IEDOM) ; l'INSEE signale une progression qui touche surtout femmes et jeunes (à documenter).",
     "source": "INSEE, L'essentiel sur… la Guyane (2025) ; IEDOM (2023)",
     "url": "https://www.insee.fr/fr/statistiques/4313999",
     "fiabilite": "verifie",
     "reference_valeur": 7.3
    },
    {
     "cle": "sans_diplome",
     "label": "15 ans ou plus non scolarisés sans diplôme (ou au plus le brevet)",
     "valeur": 47.9,
     "valeur_affichee": "47,9 %",
     "unite": "% des 15 ans ou plus non scolarisés",
     "annee": "2023 (recensement)",
     "reference_france": null,
     "lecture": "Près d'un adulte sur deux ; comparaison avec la France entière à ajouter.",
     "source": "INSEE, L'essentiel sur… la Guyane (recensement 2023)",
     "url": "https://www.insee.fr/fr/statistiques/4313999",
     "fiabilite": "verifie"
    },
    {
     "cle": "plus_60",
     "label": "Part des 60 ans et plus",
     "valeur": 11.4,
     "valeur_affichee": "11,4 %",
     "unite": "%",
     "annee": "1er janvier 2025",
     "reference_france": null,
     "lecture": "Calculé : 34 028 habitants de 60 ans et plus (60-64  65-69  70-74  75 et plus) sur 297 455.",
     "source": "Eurostat, population par groupe d'âge et région NUTS 2 (demo_r_pjangroup)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_pjangroup/default/table",
     "fiabilite": "probable"
    },
    {
     "cle": "chomage_jeunes",
     "label": "Chômage des 15-24 ans",
     "valeur": 33.6,
     "valeur_affichee": "33,6 %",
     "unite": "%",
     "annee": "2025",
     "reference_france": null,
     "lecture": "Effectifs faibles : résultat à interpréter avec prudence (fiabilité réduite signalée par Eurostat).",
     "source": "Eurostat, taux de chômage par âge et région NUTS 2 (lfst_r_lfu3rt, enquête Emploi)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/lfst_r_lfu3rt/default/table",
     "fiabilite": "probable"
    },
    {
     "cle": "neet",
     "label": "Jeunes ni en emploi, ni en études, ni en formation (15-29 ans)",
     "valeur": 31.9,
     "valeur_affichee": "31,9 %",
     "unite": "%",
     "annee": "2025",
     "reference_france": null,
     "lecture": "Définition Eurostat (enquête Emploi) ; Mayotte 47 %, Réunion 25 %.",
     "source": "Eurostat, jeunes NEET par région NUTS 2 (edat_lfse_22, enquête Emploi)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/edat_lfse_22/default/table",
     "fiabilite": "probable"
    },
    {
     "cle": "lecture_jdc",
     "label": "Jeunes en difficulté de lecture (JDC)",
     "valeur": 53,
     "valeur_affichee": "53 %",
     "unite": "%",
     "annee": "2025",
     "reference_france": null,
     "lecture": "Moyenne nationale : 13,7 %.",
     "source": "Ministère de l'Éducation nationale, DEPP, Note d'information 26.43, JDC 2025",
     "url": "https://www.education.gouv.fr/sites/default/files/document/educationnationaledepp-ni-2026-43-jdcpdf-521326.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "prix",
     "label": "Écart de prix avec l'Hexagone",
     "valeur": 13.7,
     "valeur_affichee": "+13,7 %",
     "unite": "%",
     "annee": "2022",
     "reference_france": null,
     "lecture": "Indice de Fisher.",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026) ; Insee, comparaison spatiale de prix 2022",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "idh",
     "label": "Indice de développement humain",
     "valeur": 0.79,
     "valeur_affichee": "0,79",
     "unite": "indice",
     "annee": "2022",
     "reference_france": null,
     "lecture": "IDH calculé pour les territoires ultramarins dans le cadre de la méthodologie PNUD ; France : 0,91.",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026) (IDH, rang mondial équivalent 74e)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "medecins",
     "label": "Médecins généralistes",
     "valeur": 111,
     "valeur_affichee": "111",
     "unite": "pour 100 000 hab.",
     "annee": "2025",
     "reference_france": null,
     "lecture": "Densité de médecins généralistes libéraux et salariés ; Hexagone : 147 (2023).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "emploi_15_64",
     "label": "Taux d'emploi des 15-64 ans",
     "valeur": 42,
     "valeur_affichee": "42 %",
     "unite": "%",
     "annee": "2024",
     "reference_france": null,
     "lecture": "Taux d'emploi tel que publié dans le tableau de bord IEDOM-IEOM (enquêtes Emploi Insee, ISEE, ISPF).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "fecondite",
     "label": "Indice de fécondité",
     "valeur": 3.11,
     "valeur_affichee": "3,11",
     "unite": "enfants par femme",
     "annee": "2024 (provisoire)",
     "reference_france": null,
     "lecture": "France entière : environ 1,6.",
     "source": "Eurostat, taux de fécondité par région NUTS 2 (demo_r_frate2)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_frate2/default/table",
     "fiabilite": "verifie"
    },
    {
     "cle": "mortalite_inf",
     "label": "Mortalité infantile",
     "valeur": 9.9,
     "valeur_affichee": "9,9 ‰",
     "unite": "‰",
     "annee": "2024 (provisoire)",
     "reference_france": null,
     "lecture": "Décès avant 1 an pour 1 000 naissances vivantes.",
     "source": "Eurostat, mortalité infantile par région NUTS 2 (demo_r_minfind)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_minfind/default/table",
     "fiabilite": "verifie"
    },
    {
     "cle": "niveau_vie",
     "label": "Niveau de vie médian annuel",
     "valeur": 11040,
     "valeur_affichee": "11 040 €",
     "unite": "€ par an",
     "annee": "2017",
     "reference_france": null,
     "lecture": "Enquête Budget de famille 2017 : non comparable strictement à Filosofi 2021. Hexagone : environ 23 000 € (2021).",
     "source": "Insee, Les revenus et le patrimoine des ménages, édition 2024 (fiche 21, niveau de vie et pauvreté par région)",
     "url": "https://www.insee.fr/fr/statistiques/fichier/7941411/RPM2024-F21.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "esperance_vie_f",
     "label": "Espérance de vie des femmes à la naissance",
     "valeur": 81.8,
     "valeur_affichee": "81,8 ans",
     "unite": "années",
     "annee": "2024",
     "reference_france": null,
     "lecture": "",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "esperance_vie_h",
     "label": "Espérance de vie des hommes à la naissance",
     "valeur": 76.1,
     "valeur_affichee": "76,1 ans",
     "unite": "années",
     "annee": "2024",
     "reference_france": null,
     "lecture": "",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    }
   ],
   "enjeux_cles": [
    "Insertion et éducation d'une jeunesse très nombreuse, avec un fort taux de non-diplômés.",
    "Désenclavement des communes de l'intérieur (Maroni, Oyapock) et accès à la culture hors du littoral.",
    "Reconnaissance et transmission des langues amérindiennes, businenge et du créole guyanais.",
    "Cohésion sociale dans une société multiculturelle et frontalière (Brésil, Suriname).",
    "Mémoire du bagne et de l'esclavage, valorisation du patrimoine (Camp de la Transportation).",
    "Santé et prévention, notamment en milieu autochtone et isolé.",
    "Pauvreté élevée et chômage des jeunes et des femmes."
   ],
   "odd_prioritaires": [
    1,
    3,
    4,
    8,
    10,
    11,
    16
   ]
  },
  "fiche_as": {
   "synthese": "La dynamique Arts & Sociétés en Guyane s'organise autour de deux pôles, Cayenne et Saint-Laurent-du-Maroni, et de quelques projets en zone isolée comme le Journal de Camopi. Le spectacle vivant est structuré par des opérateurs forts (Kokolampoe et son Théâtre-École, Touka Danses CDCN), qui articulent création et formation de professionnels locaux. Les langues et la mémoire constituent le terrain le plus évident d'A&S (appel CTG « Garder la parole », projet SAWA). Les angles morts sont l'intérieur du territoire, le lien avec les acteurs du développement (santé, éducation, insertion) et la documentation de l'impact. Cette fiche repose sur des sources incomplètes : plusieurs structures ciblées par la mission (Zéphyr, Atelier-Médiathèque, Fondation Camp de la Transportation, Tropenbos, Rencontres photographiques 2025) n'ont pas pu être vérifiées.",
   "ecosysteme_institutionnel": "L'État intervient par la DCJS Guyane (Cayenne), l'ARS (démarche culture-santé 2026) et la préfecture (politique de la ville, Cité éducative). La CTG finance langues, créoles et espaces pluridisciplinaires (appels 2025-2026). Les villes de Saint-Laurent-du-Maroni, Kourou et Macouria portent équipements et appels à projets. Lieux labellisés : Kokolampoe (scène conventionnée), Théâtre de Macouria (SCIN), Touka Danses (CDCN depuis 2015). Le Parc amazonien et l'Université de Guyane complètent le paysage.",
   "acteurs": [
    {
     "nom": "Kokolampoe – Centre dramatique « pour un théâtre équitable » / Festival Les Tréteaux du Maroni",
     "type": "Festival",
     "categorie": "hybride",
     "description": "Scène de Saint-Laurent-du-Maroni installée au Camp de la Transportation, dirigée par Ewlyne Guillaume (direction artistique) et Serge Abatucci. Elle porte le festival international des arts de la scène Les Tréteaux du Maroni (19e édition 10-13 avril 2025, 20e édition en 2026, thème « Traversées »). Le site officiel présente le « Centre dramatique Kokolampoe », structure gérée par la Compagnie Ks&Co.",
     "pratiques_as": "Théâtre-École Kokolampoe (formation de techniciens et artistes locaux, première promotion 2012-2015), scène ouverte avec le lycée Lumina Sophie, spectacles jeunes publics, tarif scolaire à 5 €, rencontres professionnelles, ateliers et masterclass ; partenariats avec l'ENSATT et le CFPTS.",
     "point_focal": {
      "nom": "Ewlyne Guillaume",
      "fonction": "Directrice artistique (édito du site officiel)",
      "email": "secretariat.ksandco@gmail.com (publié sur le site ; compagnie Ks&Co)",
      "telephone": "05 94 34 26 88",
      "source_contact": "https://kokolampoe.fr (consulté le 2026-11-26)"
     },
     "contact_generique": {
      "email": "communication@kokolampoe.fr",
      "telephone": "05 94 34 26 88",
      "adresse": "Camp de la Transportation, Case n°7, 97320 Saint-Laurent-du-Maroni"
     },
     "site": "https://kokolampoe.fr",
     "fiabilite": "verifie",
     "sources": [
      "https://kokolampoe.fr/festival-les-treteaux-du-maroni-2025/",
      "https://www.franceguyane.fr/actualite/culture-et-patrimoine/teteaux-du-maroni-entre-defis-internationaux-et-recolte-locale-1077082.php",
      "https://lesarchivesduspectacle.net/o/53729-Kokolampoe"
     ],
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "théâtre"
     ],
     "publics": [
      "scolaires",
      "jeunesse",
      "populations transfrontalières"
     ],
     "ce_quil_fait": "Scène de Saint-Laurent-du-Maroni (Camp de la Transportation) : théâtre-école de formation, scène ouverte avec le lycée, jeune public à tarif scolaire, festival international.",
     "pertinence_etude": "Organisateur recommandé et entretien 1 : fort ancrage local et public jeune.",
     "source_url": "https://kokolampoe.fr/festival-les-treteaux-du-maroni-2025/",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Touka Danses – Centre de développement chorégraphique national (CDCN) de Guyane / Festival Danses Métisses",
     "type": "Association",
     "categorie": "culture",
     "description": "Association labellisée par l'État en septembre 2015 (12e CDC de France), présente sur l'ensemble du territoire. Elle organise le festival Danses Métisses (20e édition du 21 novembre au 1er décembre 2024).",
     "pratiques_as": "Plus de vingt ans de sensibilisation et de formation en danse, professionnalisation de danseurs guyanais, stages et initiations pour le grand public, festival dans plusieurs communes (Cayenne, Matoury, Remire-Montjoly, Kourou, Saint-Laurent-du-Maroni, Maripasoula), lieux partenaires dont l'EPCC des Trois Fleuves et L'Encre.",
     "point_focal": {
      "nom": "Norma Claire",
      "fonction": "Chorégraphe, directrice de Touka Danses (selon le communiqué du ministère de la Culture, 2015 ; fonction actuelle à confirmer)",
      "email": null,
      "telephone": "05 94 28 27 03 / 06 94 38 11 11 (contact publié dans l'article Outremers360 sur la 20e édition)",
      "source_contact": "https://outremers360.com/bassin-atlantique-appli/la-danse-dans-tous-ses-eclats-et-son-rayonnement-a-la-20eme-edition-du-festival-danses-metisses-de-guyane ; site officiel non consultable (robots.txt), non revérifié (consulté le 2026-11-26)"
     },
     "site": "https://www.toukadanses-cde-guyane.com",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.culture.gouv.fr/presse/archives-presse/Archives-Communiques-de-presse-2012-2018/Annee-2015/Labellisation-de-Touka-Danses-en-tant-que-douzieme-Centre-de-Developpement-Choregraphique",
      "https://outremers360.com/bassin-atlantique-appli/la-danse-dans-tous-ses-eclats-et-son-rayonnement-a-la-20eme-edition-du-festival-danses-metisses-de-guyane"
     ],
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "danse"
     ],
     "publics": [
      "grand public"
     ],
     "ce_quil_fait": "Centre de développement chorégraphique : sensibilisation, formation et professionnalisation de danseurs, festival Danses Métisses dans plusieurs communes.",
     "pertinence_etude": "Organisateur potentiel et entretien 2 ; maillage territorial. Site non lisible, à confirmer.",
     "source_url": "https://www.culture.gouv.fr/presse/archives-presse/Archives-Communiques-de-presse-2012-2018/Annee-2015/Labellisation-de-Touka-Danses-en-tant-que-douzieme-Centre-de-Developpement-Choregraphique",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Direction de la Culture, de la Jeunesse et des Sports (DCJS) Guyane",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Service déconcentré (ex-DAC) créé par la réforme des services de l'État en Guyane (depuis janvier 2020), rattaché à la Direction générale de la Cohésion et des Populations ; environ 40 agents.",
     "pratiques_as": "Conduit les politiques culturelles, éducatives et sportives : patrimoine, spectacle vivant, industries culturelles, livre et lecture, éducation populaire, vie associative, SNU. Soutient notamment le projet SAWA. Programmes EAC, culture-santé et politique de la ville non détaillés sur la page consultée (la démarche « culture-santé Guyane 2026 » existe sur demarche.numerique.gouv.fr).",
     "point_focal": {
      "nom": "Cyril Goyer (annuaire d'août 2022, à reconfirmer)",
      "fonction": "Directeur culture, jeunesse et sports ; conseillère EAC : Ludivine Pindard (annuaire 2022)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.culture.gouv.fr/en/Media/Regions/Dac-Guyane/Files/DCJS-Annuaire-aout-2022 (consulté le 2026-11-26)"
     },
     "contact_generique": {
      "email": "guyane@culture.gouv.fr",
      "telephone": "+594 5 94 25 54 00",
      "adresse": "4 rue du Vieux Port, 97321 Cayenne Cedex"
     },
     "site": "https://www.culture.gouv.fr/fr/Regions/DCJS-Guyane",
     "fiabilite": "probable",
     "sources": [
      "https://www.culture.gouv.fr/en/Regions/Dac-Guyane",
      "https://www.culture.gouv.fr/fr/Regions/DCJS-Guyane"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "Service déconcentré (ex-DAC) : patrimoine, spectacle vivant, livre, éducation populaire, vie associative.",
     "pertinence_etude": "Prescripteur public ; direction à reconfirmer (annuaire 2022).",
     "source_url": "https://www.culture.gouv.fr/en/Regions/Dac-Guyane",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Collectivité territoriale de Guyane (CTG) – direction en charge de la culture et du patrimoine",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Collectivité unique ; publie en 2025-2026 des appels à projets culturels : « Garder la parole, transmettre l'héritage » (langues, 2025, enveloppe 50 000 €, aide plafonnée à 5 000 € et 80 % du budget), AMI Journées créoles 2025, AMI Mois du créole 2026, cahier des charges PEAP 2025-2026, aide à la création d'espaces pluridisciplinaires (2026).",
     "pratiques_as": "Soutien aux langues amérindiennes, businenge et créole guyanais, priorité aux zones isolées, financement d'associations, collectifs et professionnels (ateliers de langues, création jeune public, collecte d'archives, plateformes numériques).",
     "point_focal": {
      "nom": null,
      "fonction": "Direction de la culture – nom et intitulé exact à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.ctguyane.fr",
     "fiabilite": "probable",
     "sources": [
      "https://www.ctguyane.fr/www/wp-content/uploads/2025/03/garder-la-parole-transmettre-lheritage-aap-langues.pdf",
      "https://www.ctguyane.fr/www/wp-content/uploads/2025/08/ami-organisation-journees-creoles-2025-1.pdf",
      "https://www.ctguyane.fr/www/wp-content/uploads/2026/07/cahier-des-charges-ami-mois-du-creole-2026-21juillet2026.pdf",
      "https://www.ctguyane.fr/www/wp-content/uploads/2026/02/aide-a-la-creation-despaces-pluridisciplinaires.pdf"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "littérature/oralité"
     ],
     "publics": [
      "zones isolées"
     ],
     "ce_quil_fait": "Collectivité unique : appels à projets « Garder la parole, transmettre l'héritage » (langues) et autres appels culturels 2025-2026.",
     "pertinence_etude": "Financeur clé des langues et de l'oralité.",
     "source_url": "https://www.ctguyane.fr/www/wp-content/uploads/2025/03/garder-la-parole-transmettre-lheritage-aap-langues.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Ville de Saint-Laurent-du-Maroni – Direction de la culture / Camp de la Transportation",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Commune de l'Ouest guyanais (maire : Sophie Charles selon l'agenda culturel 2025). Gère un pôle culturel au Camp de la Transportation : Micro-Folie, CIAP (patrimoine et archives), salle de la Relégation, bibliothèque Icek Baron, école municipale de musique et de danse.",
     "pratiques_as": "Programmation annuelle (Fête des Palmiers, commémoration de l'abolition, Nuit des musées, Partir en Livre), résidences d'artistes (photographie « Chants de Canne », projet « Ship of Fools » avec artistes néerlandais et surinamais), actions financées par la Cité éducative (Journées des métiers d'art).",
     "point_focal": {
      "nom": "Sophie Charles",
      "fonction": "Maire de Saint-Laurent-du-Maroni",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.saintlaurentdumaroni.fr/wp-content/uploads/2025/05/agenda-web-culture-ville-slm-avril-juillet2025-1.pdf"
     },
     "site": "https://www.saintlaurentdumaroni.fr",
     "fiabilite": "verifie",
     "sources": [
      "https://www.saintlaurentdumaroni.fr/wp-content/uploads/2025/05/agenda-web-culture-ville-slm-avril-juillet2025-1.pdf",
      "https://www.saintlaurentdumaroni.fr/wp-content/uploads/2026/01/agenda2-culturel-ville-slm-janv-mars2026.pdf"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "habitants"
     ],
     "ce_quil_fait": "Commune : pôle culturel du Camp de la Transportation (Micro-Folie, CIAP), programmation annuelle et résidences d'artistes.",
     "pertinence_etude": "Hôte potentiel ; partenaire de terrain à l'Ouest.",
     "source_url": "https://www.saintlaurentdumaroni.fr/wp-content/uploads/2025/05/agenda-web-culture-ville-slm-avril-juillet2025-1.pdf",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Maison de la photographie Guyane-Amazonie (MAZ) et association La tête dans les images – Journal de Camopi",
     "type": "Association",
     "categorie": "hybride",
     "description": "La MAZ (Cayenne) a lancé avec l'association La tête dans les images le Journal de Camopi, média participatif de la commune isolée de Camopi (note de la Fondation Jean-Jaurès, 31 octobre 2025).",
     "pratiques_as": "Formation de jeunes habitants à la photographie, à l'écriture et à l'interview ; valorisation des savoirs et traditions orales autochtones ; diffusion par WhatsApp, réseaux sociaux et une édition papier gratuite par an ; traductions prévues en wayãpi et teko.",
     "point_focal": {
      "nom": "Ronan Lietar",
      "fonction": "Photographe-reporter collaborant au Journal de Camopi (rôle de contact à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.jean-jaures.org/publication/en-guyane-lexemple-du-journal-de-camopi-pour-reinventer-la-presse/"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.jean-jaures.org/publication/en-guyane-lexemple-du-journal-de-camopi-pour-reinventer-la-presse/",
      "https://unidivers.fr/event/la-nuit-de-linstant-la-traversee-photographique-maz-maison-de-la-photographie-guyane-amazonie-cayenne-2027-04-16t2200000200/"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "arts visuels",
      "littérature/oralité"
     ],
     "publics": [
      "jeunesse",
      "communautés autochtones"
     ],
     "ce_quil_fait": "MAZ et association La tête dans les images : Journal de Camopi, média participatif formant des jeunes habitants à la photo, l'écriture et l'interview.",
     "pertinence_etude": "Exemple A&S en commune isolée, très proche des objectifs de l'étude.",
     "source_url": "https://www.jean-jaures.org/publication/en-guyane-lexemple-du-journal-de-camopi-pour-reinventer-la-presse/",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Théâtre de Macouria (scène conventionnée d'intérêt national) – ancienne Compagnie Théâtrale Guyanaise",
     "type": "Scène nationale",
     "categorie": "culture",
     "description": "Théâtre de Macouria, labellisé SCIN par le ministère de la Culture. Un article d'Outre-mer La 1ère indique qu'après près de 20 ans la Compagnie Théâtrale Guyanaise « passe la main » ; la nouvelle gouvernance n'a pas pu être vérifiée. ALERTE (site officiel, 2026-11-26) : théâtre temporairement fermé pour travaux pendant la saison 2026-2027, sans date de reprise précisée.",
     "pratiques_as": "Programmation de spectacle vivant et actions de médiation ; contenu A&S précis non vérifié.",
     "point_focal": {
      "nom": null,
      "fonction": "Direction : non publiée sur la page d'accueil",
      "email": "info@theatre-de-macouria.com",
      "telephone": "+594 694 22 95 04",
      "source_contact": "https://theatre-de-macouria.com/contact/ (consulté le 2026-11-26)"
     },
     "site": "https://theatre-de-macouria.com",
     "fiabilite": "probable",
     "sources": [
      "https://www.culture.gouv.fr/presse/communiques-de-presse/Attribution-de-l-appellation-scene-conventionnee-d-interet-national-SCIN-au-Theatre-de-Macouria-en-Guyane",
      "https://la1ere.franceinfo.fr/guyane/theatre-de-macouria-apres-pres-de-20-ans-la-compagnie-theatrale-guyanaise-passe-la-main-1744245.html",
      "https://www.macouria.fr/activite/theatre-de-macouria/"
     ],
     "contact_generique": {
      "adresse": "BP 19, 97355 Macouria"
     },
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "théâtre"
     ],
     "ce_quil_fait": "Théâtre labellisé scène conventionnée d'intérêt national ; fermé pour travaux sur la saison 2026-2027.",
     "pertinence_etude": "Peu adapté comme organisateur en 2026-2027 ; à informer.",
     "source_url": "https://www.culture.gouv.fr/presse/communiques-de-presse/Attribution-de-l-appellation-scene-conventionnee-d-interet-national-SCIN-au-Theatre-de-Macouria-en-Guyane",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Association Mélisse / Les Dionysiaques (Marc Alexandre Tareau et Clarisse Ansoe-Tareau)",
     "type": "Collectif d'artistes",
     "categorie": "culture",
     "description": "Artistes et association présentés à Saint-Laurent-du-Maroni dans l'agenda culturel municipal 2025 (événement Kalalou).",
     "pratiques_as": "Animation d'événements artistiques à Saint-Laurent-du-Maroni ; nature précise des actions à vérifier.",
     "point_focal": {
      "nom": "Clarisse Ansoe-Tareau",
      "fonction": "Association Mélisse (fonction à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.saintlaurentdumaroni.fr/wp-content/uploads/2025/05/agenda-web-culture-ville-slm-avril-juillet2025-1.pdf"
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.saintlaurentdumaroni.fr/wp-content/uploads/2025/05/agenda-web-culture-ville-slm-avril-juillet2025-1.pdf"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "musique",
      "théâtre"
     ],
     "ce_quil_fait": "Artistes et association présentés dans l'agenda culturel 2025 de Saint-Laurent-du-Maroni (Kalalou).",
     "pertinence_etude": "Acteur de terrain à confirmer.",
     "source_url": "https://www.saintlaurentdumaroni.fr/wp-content/uploads/2025/05/agenda-web-culture-ville-slm-avril-juillet2025-1.pdf",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Libi Naweli (ateliers de danse) et Sista Dréo (ateliers d'écriture de chansons et de rap)",
     "type": "Artiste",
     "categorie": "culture",
     "description": "Intervenants cités dans l'agenda culturel 2025 de Saint-Laurent-du-Maroni pour des ateliers participatifs.",
     "pratiques_as": "Ateliers de danse et de chant/rap avec des habitants.",
     "point_focal": {
      "nom": null,
      "fonction": "Contact à rechercher",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.saintlaurentdumaroni.fr/wp-content/uploads/2025/05/agenda-web-culture-ville-slm-avril-juillet2025-1.pdf"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "danse",
      "musique"
     ],
     "publics": [
      "habitants"
     ],
     "ce_quil_fait": "Intervenants d'ateliers participatifs de danse et d'écriture de chant/rap cités dans l'agenda 2025 de Saint-Laurent.",
     "pertinence_etude": "Pratique participative locale à confirmer.",
     "source_url": "https://www.saintlaurentdumaroni.fr/wp-content/uploads/2025/05/agenda-web-culture-ville-slm-avril-juillet2025-1.pdf",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Centre culturel Mama Bobi (Saint-Laurent-du-Maroni)",
     "type": "Association",
     "categorie": "culture",
     "description": "Centre culturel répertorié à Saint-Laurent-du-Maroni (Petit Futé, Journal officiel des associations 2012) ; lié aux cultures businenge. Activité en 2025-2026 non vérifiée.",
     "pratiques_as": "Non vérifié.",
     "point_focal": {
      "nom": null,
      "fonction": "Contact non trouvé",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.petitfute.com/v56396-saint-laurent-du-maroni-97320/c1173-visites-points-d-interet/c999-galerie-d-art-lieu-d-exposition-fondation-centre-culturel",
      "https://www.journal-officiel.gouv.fr/associations/detail-annonce/associations_a/2012/3112/394453203_31122012.pdf"
     ],
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "patrimoine"
     ],
     "ce_quil_fait": "Centre culturel répertorié à Saint-Laurent-du-Maroni, lié aux cultures businenge ; activité actuelle non vérifiée.",
     "pertinence_etude": "À confirmer avant toute sollicitation.",
     "source_url": "https://www.petitfute.com/v56396-saint-laurent-du-maroni-97320/c1173-visites-points-d-interet/c999-galerie-d-art-lieu-d-exposition-fondation-centre-culturel",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Université de Guyane – laboratoire MINEA (Migrations, Interculturalité et Éducation en Amazonie)",
     "type": "Université/Laboratoire",
     "categorie": "recherche",
     "description": "Laboratoire de l'Université de Guyane (Cayenne) évalué par le HCERES en 2022, répertorié au RNSR.",
     "pratiques_as": "Recherche sur migrations, interculturalité, éducation et plurilinguisme ; pas de programme A&S vérifié.",
     "point_focal": {
      "nom": null,
      "fonction": "Direction du laboratoire – nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://univ-droit.fr/structures-de-recherche/71-structure-laboratoire/28089-migrations-interculturalite-et-education-en-amazonie-minea-cayenne",
      "https://hceres.fr/sites/default/files/media/publications/rapports_evaluations/pdf/B2022-EV-9730429D-DER-PUR220022740-035699-RF.pdf"
     ],
     "type_norm": "université / recherche",
     "disciplines": [
      "littérature/oralité"
     ],
     "ce_quil_fait": "Laboratoire MINEA de l'Université de Guyane : migrations, interculturalité, plurilinguisme.",
     "pertinence_etude": "Relais académique pour l'évaluation ; pas de programme A&S vérifié.",
     "source_url": "https://univ-droit.fr/structures-de-recherche/71-structure-laboratoire/28089-migrations-interculturalite-et-education-en-amazonie-minea-cayenne",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Projet SAWA / portail WATAU (LESC CNRS-Université Paris Nanterre, musée du quai Branly, Musée des cultures guyanaises)",
     "type": "Université/Laboratoire",
     "categorie": "recherche",
     "description": "Projet collaboratif de restitution des savoirs wayana et apalaï (prefiguré en 2014, développé depuis 2015) : enregistrements audiovisuels, photographies et objets rendus accessibles aux communautés.",
     "pratiques_as": "Transcription et traduction en français et portugais, restitution collaborative avec des experts wayana et apalaï ; soutiens DAC Guyane, DGLFLF, ministère des Outre-mer, CTG.",
     "point_focal": {
      "nom": "Valentina Vapnarsky",
      "fonction": "Directrice de recherche CNRS (citée comme contact du projet sur le site du ministère de la Culture ; fonction exacte à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.culture.gouv.fr/Thematiques/Patrimoine-culturel-immateriel/Pour-les-acteurs-de-la-sauvegarde/Le-Patrimoine-culturel-immateriel-en-Outre-mer/Galerie-de-projets-inspirants/SAWA-les-savoirs-autochtones-des-Wayana-et-Apalai"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.culture.gouv.fr/Thematiques/Patrimoine-culturel-immateriel/Pour-les-acteurs-de-la-sauvegarde/Le-Patrimoine-culturel-immateriel-en-Outre-mer/Galerie-de-projets-inspirants/SAWA-les-savoirs-autochtones-des-Wayana-et-Apalai"
     ],
     "type_norm": "université / recherche",
     "disciplines": [
      "littérature/oralité",
      "cinéma/audiovisuel"
     ],
     "publics": [
      "communautés wayana et apalaï"
     ],
     "ce_quil_fait": "Projet collaboratif de restitution des savoirs wayana et apalaï : enregistrements, photos et objets rendus aux communautés via le portail WATAU.",
     "pertinence_etude": "Entretien 3 : modèle de restitution participative.",
     "source_url": "https://www.culture.gouv.fr/Thematiques/Patrimoine-culturel-immateriel/Pour-les-acteurs-de-la-sauvegarde/Le-Patrimoine-culturel-immateriel-en-Outre-mer/Galerie-de-projets-inspirants/SAWA-les-savoirs-autochtones-des-Wayana-et-Apalai",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Parc amazonien de Guyane",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Établissement public (parc national) couvrant le sud de la Guyane et les communes de l'intérieur ; publie livrets, rapport d'activité 2023 (mis en ligne en 2025) et un livret sur les Teko.",
     "pratiques_as": "Prise en compte des savoirs et cultures des communautés autochtones et businenge dans la charte du parc ; contenu A&S précis (médiation culturelle) à documenter.",
     "point_focal": {
      "nom": null,
      "fonction": "Contact à rechercher",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.parc-amazonien-guyane.fr",
     "fiabilite": "probable",
     "sources": [
      "https://parc-amazonien-guyane.fr/sites/parc-amazonien-guyane.fr/files/2025-03/RA%202023%20web_light.pdf",
      "https://www.parc-amazonien-guyane.fr/sites/parc-amazonien-guyane.fr/files/documents/downloads/livret_teko_vf.pdf"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "patrimoine"
     ],
     "publics": [
      "communautés autochtones"
     ],
     "ce_quil_fait": "Parc national du sud de la Guyane ; charte intégrant savoirs et cultures autochtones et businenge.",
     "pertinence_etude": "Relais auprès des communes de l'intérieur.",
     "source_url": "https://parc-amazonien-guyane.fr/sites/parc-amazonien-guyane.fr/files/2025-03/RA%202023%20web_light.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Guyane Promotion Santé (IREPS) – appel à projets Vak Ansanm et « Podcasts en terre indigène »",
     "type": "Association",
     "categorie": "developpement",
     "description": "Structure de promotion de la santé en Guyane ; héberge une boîte à outils audio « En terre indigène » et l'AAP Vak Ansanm 2025.",
     "pratiques_as": "Outils de santé par le théâtre-débat (fiche « VR théâtre débat ») et podcasts en terre autochtone ; contenu à approfondir.",
     "point_focal": {
      "nom": null,
      "fonction": "Contact à rechercher",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://guyane-promotion-sante.org",
     "fiabilite": "probable",
     "sources": [
      "https://guyane-promotion-sante.org/boite-a-outils-audio-podcasts-en-terre-indigene/14_vrtheatre-debat-fiche",
      "https://www.guyane-promotion-sante.org/wp-content/uploads/2025/05/AAP-Vak_Ansanm-2025-VF.pdf"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "théâtre",
      "arts numériques"
     ],
     "publics": [
      "communautés autochtones"
     ],
     "ce_quil_fait": "Structure de promotion de la santé : théâtre-débat, podcasts « En terre indigène », appel à projets Vak Ansanm.",
     "pertinence_etude": "Passerelle art-santé en communautés isolées.",
     "source_url": "https://guyane-promotion-sante.org/boite-a-outils-audio-podcasts-en-terre-indigene/14_vrtheatre-debat-fiche",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Agence régionale de santé (ARS) Guyane – dispositif Culture et Santé",
     "type": "Service de l'État",
     "categorie": "financeur",
     "description": "Une démarche en ligne « culture-santé Guyane 2026 » existe sur demarche.numerique.gouv.fr (titre repéré via recherche, contenu non lu).",
     "pratiques_as": "Appel à projets culture-santé (modalités à vérifier avec la DCJS et l'ARS).",
     "point_focal": {
      "nom": null,
      "fonction": "Référent culture-santé – nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.guyane.ars.sante.fr",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://demarche.numerique.gouv.fr/commencer/dev-culturel_culture-sante-guyane-2026/dossier_vide",
      "https://www.guyane.ars.sante.fr/media/132811/download"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "patients"
     ],
     "ce_quil_fait": "Démarche en ligne de culture-santé Guyane 2026 repérée ; contenu non lu.",
     "pertinence_etude": "À confirmer avec la DCJS.",
     "source_url": "https://demarche.numerique.gouv.fr/commencer/dev-culturel_culture-sante-guyane-2026/dossier_vide",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Préfecture de Guyane – politique de la ville et Cité éducative (Cayenne, Saint-Laurent-du-Maroni, Kourou, Macouria)",
     "type": "Service de l'État",
     "categorie": "financeur",
     "description": "Appels à projets politique de la ville publiés chaque année (2023, 2024, 2025 par la commune de Macouria ; contrat de ville 2026 par la ville de Kourou) ; AAP Cité éducative Kourou 2024.",
     "pratiques_as": "Financement d'actions de cohésion sociale pouvant inclure des démarches artistiques ; délégués du préfet pour Macouria-Kourou et Saint-Laurent (offres d'emploi publiées).",
     "point_focal": {
      "nom": null,
      "fonction": "Délégué(e) du préfet à la politique de la ville – nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.guyane.gouv.fr",
     "fiabilite": "probable",
     "sources": [
      "https://macouria.fr/wp-content/uploads/2025/01/APPEL-A-PROJETS-POLITIQUE-DE-LA-VILLE-2025.pdf",
      "https://www.ville-kourou.fr/wp-content/uploads/2026/01/APPEL-A-PROJETS-CONTRAT-DE-VILLLE-2026-VF-3-1.pdf"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "quartiers prioritaires"
     ],
     "ce_quil_fait": "Politique de la ville et Cité éducative : appels à projets annuels pouvant financer des démarches artistiques.",
     "pertinence_etude": "Source de financement en quartiers prioritaires.",
     "source_url": "https://macouria.fr/wp-content/uploads/2025/01/APPEL-A-PROJETS-POLITIQUE-DE-LA-VILLE-2025.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "AFD – agence de Cayenne",
     "type": "Service de l'État",
     "categorie": "financeur",
     "description": "Agence locale du groupe AFD en Guyane ; l'AFD publie un document « projets phares Guyane 2026 ».",
     "pratiques_as": "Financements aux collectivités et acteurs locaux ; lien potentiel avec le Fonds Metis (hébergé à l'AFD).",
     "point_focal": {
      "nom": null,
      "fonction": "Directeur/directrice d'agence – nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.afd.fr/fr/pays-regions/guyane",
     "fiabilite": "probable",
     "sources": [
      "https://www.afd.fr/fr/pays-regions/guyane",
      "https://www.afd.fr/sites/default/files/2026-10/v3correction_web_afd-projets-phares_guyane_2026.pdf"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "ce_quil_fait": "Agence locale de l'AFD en Guyane.",
     "pertinence_etude": "Relais local du commanditaire.",
     "source_url": "https://www.afd.fr/fr/pays-regions/guyane",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "G-CAM — festival La Toile des Palmistes (Cayenne)",
     "type": "Festival / Association",
     "categorie": "festival",
     "description": "Association de professionnels (Guyane Cinéma Audiovisuel et Multimédia) organisatrice depuis 2012 du festival de cinéma en plein air de la place des Palmistes.",
     "pratiques_as": "Projections gratuites de courts métrages locaux, concours de courts métrages, ateliers d'écriture et rencontres avec jeunes talents (article CNC, édition 2023).",
     "type_norm": "festival",
     "disciplines": [
      "cinéma/audiovisuel"
     ],
     "publics": [
      "grand public",
      "jeunesse"
     ],
     "ce_quil_fait": "Festival populaire gratuit de cinéma local, avec concours et ateliers de transmission pour jeunes talents.",
     "pertinence_etude": "Acteur de l'audiovisuel guyanais à Cayenne, complémentaire de l'Ouest ; données de 2023, à reconfirmer.",
     "site": "https://www.cnc.fr/cinema/actualites/nadine-bugnot---le-festival-la-toile-des-palmistes-doit-rester-une-experience-vivante_2057088",
     "source_url": "https://www.cnc.fr/cinema/actualites/nadine-bugnot---le-festival-la-toile-des-palmistes-doit-rester-une-experience-vivante_2057088",
     "fiabilite": "probable",
     "point_focal": null,
     "sources": [
      "https://www.cnc.fr/cinema/actualites/nadine-bugnot---le-festival-la-toile-des-palmistes-doit-rester-une-experience-vivante_2057088"
     ],
     "fiabilite_enrichissement": "probable",
     "ajout_passe3": true
    }
   ],
   "pratiques": [
    "Formation de professionnels du spectacle locaux (Théâtre-École Kokolampoe, promotion 2012-2015, anciens devenus régisseur ou entrepreneur).",
    "Festival itinérant de danse sur l'ensemble du territoire (Danses Métisses, plusieurs communes dont Maripasoula).",
    "Média participatif en zone isolée (Journal de Camopi, wayãpi et teko).",
    "Restitution collaborative de savoirs autochtones (SAWA / WATAU).",
    "Résidences d'artistes liées à la mémoire (« Chants de Canne », « Ship of Fools »).",
    "Scène ouverte et tarif scolaire à 5 € pour les élèves (Tréteaux du Maroni).",
    "Appels à projets sur les langues (CTG, 50 000 € en 2025).",
    "Théâtre-débat et podcasts pour la prévention santé en terre autochtone (Guyane Promotion Santé)."
   ],
   "difficultes": [
    "Isolement des communes de l'intérieur et coût des déplacements.",
    "Plusieurs langues (créole, amérindiennes, businenge, portugais, néerlandais) et besoins de traduction.",
    "Plafond d'aides faible (5 000 € par projet à la CTG) et financements annuels.",
    "Peu de passerelles entre acteurs culturels et acteurs du développement.",
    "Formation et professionnalisation limitées hors des deux pôles.",
    "Données d'impact rares.",
    "Gouvernance de certaines scènes en transition (Théâtre de Macouria)."
   ],
   "conditions_developpement": [
    "Ancrer les ateliers à Saint-Laurent-du-Maroni et Cayenne, avec une session ou un relais pour l'intérieur.",
    "Mobiliser les langues locales et la traduction dès la conception.",
    "Associer l'ARS, la politique de la ville et la CTG comme cofinanceurs.",
    "S'appuyer sur les opérateurs formateurs (Kokolampoe, Touka Danses).",
    "Impliquer les communautés autochtones et businenge dans la gouvernance des projets.",
    "Capitaliser l'impact avec l'Université de Guyane et le CNRS."
   ],
   "politiques_financements": [
    {
     "nom": "CTG – Garder la parole, transmettre l'héritage (langues)",
     "description": "Enveloppe 2025 de 50 000 €, aide jusqu'à 5 000 € et 80 % du budget.",
     "url": "https://www.ctguyane.fr/www/wp-content/uploads/2025/03/garder-la-parole-transmettre-lheritage-aap-langues.pdf"
    },
    {
     "nom": "CTG – Mois du créole 2026 / Journées créoles 2025",
     "description": "Appels à manifestation d'intérêt pour l'organisation d'événements.",
     "url": "https://www.ctguyane.fr/www/wp-content/uploads/2026/07/cahier-des-charges-ami-mois-du-creole-2026-21juillet2026.pdf"
    },
    {
     "nom": "CTG – Aide à la création d'espaces pluridisciplinaires",
     "description": "Dispositif 2026 (contenu non lu).",
     "url": "https://www.ctguyane.fr/www/wp-content/uploads/2026/02/aide-a-la-creation-despaces-pluridisciplinaires.pdf"
    },
    {
     "nom": "Culture-santé Guyane 2026",
     "description": "Démarche en ligne de l'État (DCJS/ARS) ; modalités à vérifier.",
     "url": "https://demarche.numerique.gouv.fr/commencer/dev-culturel_culture-sante-guyane-2026/dossier_vide"
    },
    {
     "nom": "Politique de la ville – appels à projets annuels",
     "description": "Appels à projets 2025 (Macouria) et 2026 (Kourou).",
     "url": "https://www.ville-kourou.fr/wp-content/uploads/2026/01/APPEL-A-PROJETS-CONTRAT-DE-VILLLE-2026-VF-3-1.pdf"
    },
    {
     "nom": "AAP Vak Ansanm 2025",
     "description": "Appel à projets relayé par Guyane Promotion Santé.",
     "url": "https://www.guyane-promotion-sante.org/wp-content/uploads/2025/05/AAP-Vak_Ansanm-2025-VF.pdf"
    }
   ],
   "precedents_metis": [],
   "bibliographie": [
    {
     "ref": "INSEE, « L'essentiel sur… la Guyane », 2025.",
     "url": "https://www.insee.fr/fr/statistiques/4313999",
     "type": "web"
    },
    {
     "ref": "IEDOM, « Guyane, chiffres clés 2023 ».",
     "url": "https://www.iedom.fr/IMG/pdf/guyane_2023_chiffres_cles.pdf",
     "type": "rapport"
    },
    {
     "ref": "Océane Larsonneur (Fondation Jean-Jaurès) avec la MAZ, « En Guyane, l'exemple du Journal de Camopi pour réinventer la presse », 31 octobre 2025.",
     "url": "https://www.jean-jaures.org/publication/en-guyane-lexemple-du-journal-de-camopi-pour-reinventer-la-presse/",
     "type": "rapport"
    },
    {
     "ref": "Ministère de la Culture, « SAWA, les savoirs autochtones des Wayana et Apalaï », galerie de projets inspirants (patrimoine culturel immatériel en Outre-mer).",
     "url": "https://www.culture.gouv.fr/Thematiques/Patrimoine-culturel-immateriel/Pour-les-acteurs-de-la-sauvegarde/Le-Patrimoine-culturel-immateriel-en-Outre-mer/Galerie-de-projets-inspirants/SAWA-les-savoirs-autochtones-des-Wayana-et-Apalai",
     "type": "web"
    },
    {
     "ref": "CTG, appel à projets « Garder la parole, transmettre l'héritage », 2025.",
     "url": "https://www.ctguyane.fr/www/wp-content/uploads/2025/03/garder-la-parole-transmettre-lheritage-aap-langues.pdf",
     "type": "rapport"
    },
    {
     "ref": "France-Guyane, article sur la 20e édition des Tréteaux du Maroni, 26 avril 2026.",
     "url": "https://www.franceguyane.fr/actualite/culture-et-patrimoine/teteaux-du-maroni-entre-defis-internationaux-et-recolte-locale-1077082.php",
     "type": "article"
    },
    {
     "ref": "Outremers360, « La danse dans tous ses éclats… 20e édition du festival Danses Métisses de Guyane », 2024.",
     "url": "https://outremers360.com/bassin-atlantique-appli/la-danse-dans-tous-ses-eclats-et-son-rayonnement-a-la-20eme-edition-du-festival-danses-metisses-de-guyane",
     "type": "article"
    },
    {
     "ref": "Ministère de la Culture, « Labellisation de Touka Danses en tant que douzième Centre de développement chorégraphique », 2015.",
     "url": "https://www.culture.gouv.fr/presse/archives-presse/Archives-Communiques-de-presse-2012-2018/Annee-2015/Labellisation-de-Touka-Danses-en-tant-que-douzieme-Centre-de-Developpement-Choregraphique",
     "type": "web"
    },
    {
     "ref": "HCERES, rapport d'évaluation du laboratoire MINEA, Université de Guyane, 2022 (contenu non lu).",
     "url": "https://hceres.fr/sites/default/files/media/publications/rapports_evaluations/pdf/B2022-EV-9730429D-DER-PUR220022740-035699-RF.pdf",
     "type": "rapport"
    },
    {
     "ref": "Migge B. et Léglise I., article sur les pratiques langagières et l'éducation en Guyane, 2010 (HAL halshs-00494413 ; titre exact à confirmer).",
     "url": "https://halshs.archives-ouvertes.fr/halshs-00494413/file/2010-Migge-Leglise-FG-education.pdf",
     "type": "article"
    }
   ],
   "itw_strategiques": [
    {
     "nom": "Ewlyne Guillaume",
     "profil": "acteur de long cours",
     "fonction": "Directrice artistique, Kokolampoe / Les Tréteaux du Maroni, Saint-Laurent-du-Maroni",
     "pourquoi": "Fondatrice avec Serge Abatucci d'un modèle de théâtre équitable et de formation locale, depuis le premier festival (2006).",
     "contact": "05 94 34 26 88 ; secretariat.ksandco@gmail.com (contact publié sur le site officiel)",
     "source": "https://kokolampoe.fr/festival-les-treteaux-du-maroni-2025/"
    },
    {
     "nom": "Norma Claire",
     "profil": "expert local",
     "fonction": "Chorégraphe, directrice de Touka Danses CDCN (fonction actuelle à confirmer)",
     "pourquoi": "Connaît le tissu artistique guyanais, la danse comme outil de professionnalisation et le festival Danses Métisses.",
     "contact": "05 94 28 27 03 (contact générique publié)",
     "source": "https://www.culture.gouv.fr/presse/archives-presse/Archives-Communiques-de-presse-2012-2018/Annee-2015/Labellisation-de-Touka-Danses-en-tant-que-douzieme-Centre-de-Developpement-Choregraphique"
    },
    {
     "nom": "Valentina Vapnarsky",
     "profil": "universitaire",
     "fonction": "Responsable du projet SAWA (LESC) ; rattachement CNRS non confirmé par la page LESC consultée",
     "pourquoi": "Expérience de restitution collaborative avec les Wayana et Apalaï ; point d'entrée vers les enjeux de langues et de patrimoine autochtone. Un chercheur de l'Université de Guyane (MINEA) reste à identifier.",
     "contact": null,
     "source": "https://www.culture.gouv.fr/Thematiques/Patrimoine-culturel-immateriel/Pour-les-acteurs-de-la-sauvegarde/Le-Patrimoine-culturel-immateriel-en-Outre-mer/Galerie-de-projets-inspirants/SAWA-les-savoirs-autochtones-des-Wayana-et-Apalai"
    }
   ]
  },
  "entites_a_convier": [
   {
    "nom": "Kokolampoe – Les Tréteaux du Maroni",
    "type": "Festival",
    "role_atelier": "organisateur_potentiel",
    "justification": "Scène au Camp de la Transportation, ancrage dans l'Ouest guyanais, formation de professionnels locaux et festival international.",
    "contact": "Ewlyne Guillaume, directrice artistique ; 05 94 34 26 88 ; secretariat.ksandco@gmail.com (site officiel, 2026-11-26). L'adresse communication@kokolampoe.fr de la première passe n'a pas été retrouvée.",
    "url": "https://kokolampoe.fr",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "théâtre"
    ],
    "publics": [
     "scolaires",
     "jeunesse",
     "populations transfrontalières"
    ],
    "ce_quil_fait": "Scène de Saint-Laurent-du-Maroni (Camp de la Transportation) : théâtre-école de formation, scène ouverte avec le lycée, jeune public à tarif scolaire, festival international.",
    "pertinence_etude": "Organisateur recommandé et entretien 1 : fort ancrage local et public jeune.",
    "source_url": "https://kokolampoe.fr/festival-les-treteaux-du-maroni-2025/",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Touka Danses CDCN",
    "type": "Association",
    "role_atelier": "organisateur_potentiel",
    "justification": "CDCN d'État présent sur tout le territoire, festival en plusieurs communes, réseau de danseurs.",
    "contact": "05 94 28 27 03 (publié dans Outremers360)",
    "url": "https://www.toukadanses-cde-guyane.com",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "danse"
    ],
    "publics": [
     "grand public"
    ],
    "ce_quil_fait": "Centre de développement chorégraphique : sensibilisation, formation et professionnalisation de danseurs, festival Danses Métisses dans plusieurs communes.",
    "pertinence_etude": "Organisateur potentiel et entretien 2 ; maillage territorial. Site non lisible, à confirmer.",
    "source_url": "https://www.culture.gouv.fr/presse/archives-presse/Archives-Communiques-de-presse-2012-2018/Annee-2015/Labellisation-de-Touka-Danses-en-tant-que-douzieme-Centre-de-Developpement-Choregraphique",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Théâtre de Macouria (SCIN)",
    "type": "Scène nationale",
    "role_atelier": "organisateur_potentiel",
    "justification": "Scène conventionnée proche de Cayenne ; gouvernance actuelle à vérifier avant tout engagement.",
    "contact": "info@theatre-de-macouria.com ; +594 694 22 95 04 (site officiel). Théâtre fermé pour travaux en 2026-2027 : organisateur peu adapté.",
    "url": "https://theatre-de-macouria.com/contact/",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "théâtre"
    ],
    "ce_quil_fait": "Théâtre labellisé scène conventionnée d'intérêt national ; fermé pour travaux sur la saison 2026-2027.",
    "pertinence_etude": "Peu adapté comme organisateur en 2026-2027 ; à informer.",
    "source_url": "https://www.culture.gouv.fr/presse/communiques-de-presse/Attribution-de-l-appellation-scene-conventionnee-d-interet-national-SCIN-au-Theatre-de-Macouria-en-Guyane",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "DCJS Guyane",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Service culture de l'État, dispositifs EAC et culture-santé.",
    "contact": "guyane@culture.gouv.fr ; +594 5 94 25 54 00",
    "url": "https://www.culture.gouv.fr/fr/Regions/DCJS-Guyane",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Service déconcentré (ex-DAC) : patrimoine, spectacle vivant, livre, éducation populaire, vie associative.",
    "pertinence_etude": "Prescripteur public ; direction à reconfirmer (annuaire 2022).",
    "source_url": "https://www.culture.gouv.fr/en/Regions/Dac-Guyane",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Collectivité territoriale de Guyane – culture",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Financeur des langues et créations (AAP 2025-2026).",
    "contact": null,
    "url": "https://www.ctguyane.fr",
    "type_norm": "collectivité",
    "disciplines": [
     "littérature/oralité"
    ],
    "publics": [
     "zones isolées"
    ],
    "ce_quil_fait": "Collectivité unique : appels à projets « Garder la parole, transmettre l'héritage » (langues) et autres appels culturels 2025-2026.",
    "pertinence_etude": "Financeur clé des langues et de l'oralité.",
    "source_url": "https://www.ctguyane.fr/www/wp-content/uploads/2025/03/garder-la-parole-transmettre-lheritage-aap-langues.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Ville de Saint-Laurent-du-Maroni – culture / Camp de la Transportation",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Micro-Folie, CIAP, résidences d'artistes, Cité éducative.",
    "contact": null,
    "url": "https://www.saintlaurentdumaroni.fr",
    "type_norm": "collectivité",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "habitants"
    ],
    "ce_quil_fait": "Commune : pôle culturel du Camp de la Transportation (Micro-Folie, CIAP), programmation annuelle et résidences d'artistes.",
    "pertinence_etude": "Hôte potentiel ; partenaire de terrain à l'Ouest.",
    "source_url": "https://www.saintlaurentdumaroni.fr/wp-content/uploads/2025/05/agenda-web-culture-ville-slm-avril-juillet2025-1.pdf",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Maison de la photographie Guyane-Amazonie (MAZ)",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Initiateur du Journal de Camopi, démarche participative en zone isolée.",
    "contact": null,
    "url": "https://www.jean-jaures.org/publication/en-guyane-lexemple-du-journal-de-camopi-pour-reinventer-la-presse/",
    "type_norm": "association / collectif",
    "disciplines": [
     "arts visuels",
     "littérature/oralité"
    ],
    "publics": [
     "jeunesse",
     "communautés autochtones"
    ],
    "ce_quil_fait": "MAZ et association La tête dans les images : Journal de Camopi, média participatif formant des jeunes habitants à la photo, l'écriture et l'interview.",
    "pertinence_etude": "Exemple A&S en commune isolée, très proche des objectifs de l'étude.",
    "source_url": "https://www.jean-jaures.org/publication/en-guyane-lexemple-du-journal-de-camopi-pour-reinventer-la-presse/",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "La tête dans les images (Journal de Camopi)",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Média participatif autochtone, formation de jeunes.",
    "contact": null,
    "url": "https://www.jean-jaures.org/publication/en-guyane-lexemple-du-journal-de-camopi-pour-reinventer-la-presse/",
    "type_norm": "association / collectif",
    "disciplines": [
     "arts visuels",
     "littérature/oralité"
    ],
    "publics": [
     "jeunesse",
     "communautés autochtones"
    ],
    "ce_quil_fait": "MAZ et association La tête dans les images : Journal de Camopi, média participatif formant des jeunes habitants à la photo, l'écriture et l'interview.",
    "pertinence_etude": "Exemple A&S en commune isolée, très proche des objectifs de l'étude.",
    "source_url": "https://www.jean-jaures.org/publication/en-guyane-lexemple-du-journal-de-camopi-pour-reinventer-la-presse/",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Association Mélisse / Les Dionysiaques",
    "type": "Collectif d'artistes",
    "role_atelier": "invite",
    "justification": "Artistes actifs à Saint-Laurent-du-Maroni (agenda 2025).",
    "contact": null,
    "url": "https://www.saintlaurentdumaroni.fr/wp-content/uploads/2025/05/agenda-web-culture-ville-slm-avril-juillet2025-1.pdf",
    "type_norm": "association / collectif",
    "disciplines": [
     "musique",
     "théâtre"
    ],
    "ce_quil_fait": "Artistes et association présentés dans l'agenda culturel 2025 de Saint-Laurent-du-Maroni (Kalalou).",
    "pertinence_etude": "Acteur de terrain à confirmer.",
    "source_url": "https://www.saintlaurentdumaroni.fr/wp-content/uploads/2025/05/agenda-web-culture-ville-slm-avril-juillet2025-1.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Libi Naweli",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Ateliers de danse à Saint-Laurent-du-Maroni.",
    "contact": null,
    "url": "https://www.saintlaurentdumaroni.fr/wp-content/uploads/2025/05/agenda-web-culture-ville-slm-avril-juillet2025-1.pdf",
    "type_norm": "association / collectif",
    "disciplines": [
     "danse",
     "musique"
    ],
    "publics": [
     "habitants"
    ],
    "ce_quil_fait": "Intervenants d'ateliers participatifs de danse et d'écriture de chant/rap cités dans l'agenda 2025 de Saint-Laurent.",
    "pertinence_etude": "Pratique participative locale à confirmer.",
    "source_url": "https://www.saintlaurentdumaroni.fr/wp-content/uploads/2025/05/agenda-web-culture-ville-slm-avril-juillet2025-1.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Centre culturel Mama Bobi",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Centre culturel businenge à Saint-Laurent ; activité à reconfirmer.",
    "contact": null,
    "url": "https://www.petitfute.com/v56396-saint-laurent-du-maroni-97320/c1173-visites-points-d-interet/c999-galerie-d-art-lieu-d-exposition-fondation-centre-culturel",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Centre culturel répertorié à Saint-Laurent-du-Maroni, lié aux cultures businenge ; activité actuelle non vérifiée.",
    "pertinence_etude": "À confirmer avant toute sollicitation.",
    "source_url": "https://www.petitfute.com/v56396-saint-laurent-du-maroni-97320/c1173-visites-points-d-interet/c999-galerie-d-art-lieu-d-exposition-fondation-centre-culturel",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Université de Guyane – MINEA",
    "type": "Université/Laboratoire",
    "role_atelier": "invite",
    "justification": "Recherche sur interculturalité et éducation en Amazonie.",
    "contact": null,
    "url": "https://univ-droit.fr/structures-de-recherche/71-structure-laboratoire/28089-migrations-interculturalite-et-education-en-amazonie-minea-cayenne",
    "type_norm": "institution publique",
    "disciplines": [
     "patrimoine"
    ],
    "publics": [
     "communautés autochtones"
    ],
    "ce_quil_fait": "Parc national du sud de la Guyane ; charte intégrant savoirs et cultures autochtones et businenge.",
    "pertinence_etude": "Relais auprès des communes de l'intérieur.",
    "source_url": "https://parc-amazonien-guyane.fr/sites/parc-amazonien-guyane.fr/files/2025-03/RA%202023%20web_light.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Projet SAWA (LESC / CNRS)",
    "type": "Université/Laboratoire",
    "role_atelier": "invite",
    "justification": "Restitution collaborative de savoirs wayana et apalaï.",
    "contact": null,
    "url": "https://www.culture.gouv.fr/Thematiques/Patrimoine-culturel-immateriel/Pour-les-acteurs-de-la-sauvegarde/Le-Patrimoine-culturel-immateriel-en-Outre-mer/Galerie-de-projets-inspirants/SAWA-les-savoirs-autochtones-des-Wayana-et-Apalai",
    "type_norm": "université / recherche",
    "disciplines": [
     "littérature/oralité",
     "cinéma/audiovisuel"
    ],
    "publics": [
     "communautés wayana et apalaï"
    ],
    "ce_quil_fait": "Projet collaboratif de restitution des savoirs wayana et apalaï : enregistrements, photos et objets rendus aux communautés via le portail WATAU.",
    "pertinence_etude": "Entretien 3 : modèle de restitution participative.",
    "source_url": "https://www.culture.gouv.fr/Thematiques/Patrimoine-culturel-immateriel/Pour-les-acteurs-de-la-sauvegarde/Le-Patrimoine-culturel-immateriel-en-Outre-mer/Galerie-de-projets-inspirants/SAWA-les-savoirs-autochtones-des-Wayana-et-Apalai",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Parc amazonien de Guyane",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Territoires autochtones de l'intérieur.",
    "contact": null,
    "url": "https://www.parc-amazonien-guyane.fr",
    "type_norm": "institution publique",
    "disciplines": [
     "patrimoine"
    ],
    "publics": [
     "communautés autochtones"
    ],
    "ce_quil_fait": "Parc national du sud de la Guyane ; charte intégrant savoirs et cultures autochtones et businenge.",
    "pertinence_etude": "Relais auprès des communes de l'intérieur.",
    "source_url": "https://parc-amazonien-guyane.fr/sites/parc-amazonien-guyane.fr/files/2025-03/RA%202023%20web_light.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Guyane Promotion Santé",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Santé et outils de théâtre-débat et podcasts.",
    "contact": null,
    "url": "https://guyane-promotion-sante.org",
    "type_norm": "association / collectif",
    "disciplines": [
     "théâtre",
     "arts numériques"
    ],
    "publics": [
     "communautés autochtones"
    ],
    "ce_quil_fait": "Structure de promotion de la santé : théâtre-débat, podcasts « En terre indigène », appel à projets Vak Ansanm.",
    "pertinence_etude": "Passerelle art-santé en communautés isolées.",
    "source_url": "https://guyane-promotion-sante.org/boite-a-outils-audio-podcasts-en-terre-indigene/14_vrtheatre-debat-fiche",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "ARS Guyane",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Financement culture-santé.",
    "contact": null,
    "url": "https://www.guyane.ars.sante.fr",
    "type_norm": "institution publique",
    "disciplines": [
     "patrimoine"
    ],
    "publics": [
     "communautés autochtones"
    ],
    "ce_quil_fait": "Parc national du sud de la Guyane ; charte intégrant savoirs et cultures autochtones et businenge.",
    "pertinence_etude": "Relais auprès des communes de l'intérieur.",
    "source_url": "https://parc-amazonien-guyane.fr/sites/parc-amazonien-guyane.fr/files/2025-03/RA%202023%20web_light.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Préfecture – politique de la ville / Cité éducative",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Crédits de cohésion sociale mobilisables.",
    "contact": null,
    "url": "https://www.guyane.gouv.fr",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "quartiers prioritaires"
    ],
    "ce_quil_fait": "Politique de la ville et Cité éducative : appels à projets annuels pouvant financer des démarches artistiques.",
    "pertinence_etude": "Source de financement en quartiers prioritaires.",
    "source_url": "https://macouria.fr/wp-content/uploads/2025/01/APPEL-A-PROJETS-POLITIQUE-DE-LA-VILLE-2025.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "AFD – agence de Cayenne",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Bailleur local et relais du Fonds Metis.",
    "contact": null,
    "url": "https://www.afd.fr/fr/pays-regions/guyane",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "ce_quil_fait": "Agence locale de l'AFD en Guyane.",
    "pertinence_etude": "Relais local du commanditaire.",
    "source_url": "https://www.afd.fr/fr/pays-regions/guyane",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "EPCC des Trois Fleuves / L'Encre (Cayenne)",
    "type": "Tiers-lieu",
    "role_atelier": "invite",
    "justification": "Lieux partenaires du festival Danses Métisses à Cayenne ; statut exact à vérifier.",
    "contact": null,
    "url": "https://outremers360.com/bassin-atlantique-appli/la-danse-dans-tous-ses-eclats-et-son-rayonnement-a-la-20eme-edition-du-festival-danses-metisses-de-guyane"
   },
   {
    "nom": "Pôle Image Maroni / FIFAC (partenaires des Tréteaux du Maroni)",
    "type": "Festival",
    "role_atelier": "invite",
    "justification": "Partenaires cinéma/image cités par Kokolampoe en 2025.",
    "contact": null,
    "url": "https://kokolampoe.fr/festival-les-treteaux-du-maroni-2025/"
   },
   {
    "nom": "ONDA – Rencontre itinérante Guyane",
    "type": "Institution",
    "role_atelier": "invite",
    "justification": "Réseau de diffusion du spectacle vivant partenaire des Tréteaux 2025.",
    "contact": null,
    "url": "https://kokolampoe.fr/festival-les-treteaux-du-maroni-2025/"
   },
   {
    "nom": "Ligue Roller Skateboard Guyane",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Partenaire sport/culture de la Rando Rollers des Tréteaux (inclusion à vérifier).",
    "contact": null,
    "url": "https://kokolampoe.fr/festival-les-treteaux-du-maroni-2025/"
   },
   {
    "nom": "A'Z SOUND (Romalo François)",
    "type": "Entreprise",
    "role_atelier": "invite",
    "justification": "Ancien du Théâtre-École Kokolampoe, entreprise de son et formation de jeunes (Mana).",
    "contact": null,
    "url": "https://www.franceguyane.fr/actualite/culture-et-patrimoine/teteaux-du-maroni-entre-defis-internationaux-et-recolte-locale-1077082.php"
   },
   {
    "nom": "G-CAM — festival La Toile des Palmistes (Cayenne)",
    "type": "Festival / Association",
    "role_atelier": "invite",
    "justification": "Acteur de l'audiovisuel guyanais à Cayenne, complémentaire de l'Ouest ; données de 2023, à reconfirmer.",
    "contact": null,
    "url": "https://www.cnc.fr/cinema/actualites/nadine-bugnot---le-festival-la-toile-des-palmistes-doit-rester-une-experience-vivante_2057088",
    "type_norm": "festival",
    "disciplines": [
     "cinéma/audiovisuel"
    ],
    "publics": [
     "grand public",
     "jeunesse"
    ],
    "ce_quil_fait": "Festival populaire gratuit de cinéma local, avec concours et ateliers de transmission pour jeunes talents.",
    "pertinence_etude": "Acteur de l'audiovisuel guyanais à Cayenne, complémentaire de l'Ouest ; données de 2023, à reconfirmer.",
    "source_url": "https://www.cnc.fr/cinema/actualites/nadine-bugnot---le-festival-la-toile-des-palmistes-doit-rester-une-experience-vivante_2057088",
    "fiabilite_enrichissement": "probable"
   }
  ],
  "organisateur_recommande": {
   "nom": "Kokolampoe – Les Tréteaux du Maroni (Saint-Laurent-du-Maroni)",
   "justification": "Scène conventionnée installée au Camp de la Transportation, avec festival international, formation locale et ancrage dans l'Ouest guyanais ; équipe habituée à accueillir des publics variés. Choix à arbitrer avec l'accessibilité : Saint-Laurent est à plusieurs heures de route de Cayenne.",
   "alternative": "Touka Danses CDCN (Cayenne)"
  },
  "sources_generales": [
   "https://www.insee.fr/fr/statistiques/4313999",
   "https://www.iedom.fr/IMG/pdf/guyane_2023_chiffres_cles.pdf",
   "https://www.culture.gouv.fr/en/Regions/Dac-Guyane",
   "https://www.ctguyane.fr",
   "https://kokolampoe.fr"
  ],
  "date_verification": "2026-11-26"
 },
 {
  "id": "saint-pierre-et-miquelon",
  "nom": "Saint-Pierre-et-Miquelon",
  "statut": "Collectivité d'outre-mer (art. 74 de la Constitution)",
  "bassin": "Atlantique Nord — Amérique du Nord (au large de Terre-Neuve)",
  "chef_lieu": "Saint-Pierre",
  "coords": {
   "lat": 46.78,
   "lon": -56.18
  },
  "fuseau": "UTC-3",
  "accroche": "Un archipel de moins de 6 000 habitants, dernier reste de la Nouvelle-France, où la mémoire de la pêche, des Basques, des Bretons-Normands et des Acadiens fait office de patrimoine commun et où l'isolement est à la fois la contrainte et la matière de la création.",
  "fiche_developpement": {
   "synthese": "Saint-Pierre-et-Miquelon comptait 5 819 habitants au recensement 2022 (INSEE), en recul d'environ 0,3 % par an depuis 1999 avec un solde naturel négatif depuis 2016 (IEDOM, 2022). La population vieillit : les plus de 60 ans représentaient 25,1 % des habitants en 2020 (15,6 % en 1999) et les jeunes de 15-29 ans 12,9 %, beaucoup partant pour les études sans revenir. L'économie est fortement administrée : les administrations publiques produisaient 45,3 % de la valeur ajoutée en 2015 (23 % en France), la pêche s'est effondrée (captures moyennes -62 % depuis 2017) et la commande publique pèse environ 24 M€ par an. Le chômage est faible (3,3 % en 2022, mais mesuré différemment des autres territoires) et le PIB par habitant élevé (environ 39 800 € en 2015), au prix d'une forte dépendance aux importations (41 % du PIB en 2015, surtout du Canada) et d'une vie chère (inflation de 9,3 % en 2022, 3 % fin 2024). Les enjeux sont donc moins la pauvreté monétaire que le renouvellement démographique, l'attractivité pour les jeunes, la diversification économique et l'entretien du lien social dans une société de petite taille.",
   "indicateurs": [
    {
     "cle": "population",
     "label": "Population",
     "valeur": 5819,
     "valeur_affichee": "5 819",
     "unite": "habitants",
     "annee": "2022",
     "reference_france": "68,4 M (France entière)",
     "lecture": "Population municipale en vigueur au 1er janvier 2025, référence statistique 1er janvier 2022.",
     "source": "INSEE, Populations des collectivités d'outre-mer en 2022",
     "url": "https://www.insee.fr/fr/statistiques/8290617",
     "fiabilite": "verifie"
    },
    {
     "cle": "population_2020",
     "label": "Population (repère antérieur)",
     "valeur": 5925,
     "valeur_affichee": "5 925",
     "unite": "habitants",
     "annee": "2020",
     "reference_france": "—",
     "lecture": "5 340 à Saint-Pierre et 585 à Miquelon-Langlade.",
     "source": "IEDOM, Panorama SPM 2022",
     "url": "https://www.iedom.fr/IMG/pdf/panorama_spm_2022.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "evolution_demo",
     "label": "Évolution démographique",
     "valeur": -0.3,
     "valeur_affichee": "-0,3 % par an environ",
     "unite": "% par an",
     "annee": "depuis 1999",
     "reference_france": "—",
     "lecture": "Croissance de +0,7 %/an de 1945 à 1999, puis déclin ; solde naturel -1,0 ‰ en 2020, négatif depuis 2016.",
     "source": "IEDOM, Panorama SPM 2022",
     "url": "https://www.iedom.fr/IMG/pdf/panorama_spm_2022.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "moins_20",
     "label": "Part des moins de 20 ans",
     "valeur": 21.4,
     "valeur_affichee": "21,4 %",
     "unite": "%",
     "annee": "2024",
     "reference_france": "—",
     "lecture": "Tableau de bord IEDOM 2024.",
     "source": "IEDOM, Rapport annuel 2024, chiffres clés",
     "url": "https://www.iedom.fr/IMG/pdf/iedom_ra_24_-chiffres-cles.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "part_15_29",
     "label": "Part des 15-29 ans",
     "valeur": 12.9,
     "valeur_affichee": "12,9 %",
     "unite": "%",
     "annee": "2020",
     "reference_france": "—",
     "lecture": "19,7 % en 1999 ; départs pour études supérieures, retours rares.",
     "source": "IEDOM, Panorama SPM 2022",
     "url": "https://www.iedom.fr/IMG/pdf/panorama_spm_2022.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "plus_60",
     "label": "Part des 60 ans et plus",
     "valeur": 25.1,
     "valeur_affichee": "25,1 %",
     "unite": "%",
     "annee": "2020",
     "reference_france": "—",
     "lecture": "15,6 % en 1999 ; rapport de dépendance 54,4 %. Le tableau IEDOM 2024 donne 18,8 % : définition ou année différente, à clarifier.",
     "source": "IEDOM, Panorama SPM 2022 ; IEDOM chiffres clés 2024",
     "url": "https://www.iedom.fr/IMG/pdf/panorama_spm_2022.pdf",
     "fiabilite": "probable"
    },
    {
     "cle": "pib_hab",
     "label": "PIB par habitant",
     "valeur": 39800,
     "valeur_affichee": "39 800",
     "unite": "€",
     "annee": "2015",
     "reference_france": "≈ 35 000 € en France (ordre de grandeur, non vérifié ici)",
     "lecture": "Dernière estimation disponible, ancienne ; PIB total 0,24 Md€.",
     "source": "IEDOM, Rapport annuel 2024, chiffres clés",
     "url": "https://www.iedom.fr/IMG/pdf/iedom_ra_24_-chiffres-cles.pdf",
     "fiabilite": "probable"
    },
    {
     "cle": "chomage",
     "label": "Taux de chômage",
     "valeur": 3.0,
     "valeur_affichee": "3 %",
     "unite": "%",
     "annee": "2024",
     "reference_france": "7,3 % (France, 2022)",
     "lecture": "Calculé sur les demandeurs de catégories A et B rapportés aux actifs du recensement 2019 : non comparable au chômage BIT. 3,3 % en 2022.",
     "source": "IEDOM, chiffres clés 2024 ; Panorama SPM 2022",
     "url": "https://www.iedom.fr/IMG/pdf/iedom_ra_24_-chiffres-cles.pdf",
     "fiabilite": "probable",
     "reference_valeur": 7.3
    },
    {
     "cle": "activite",
     "label": "Taux d'activité",
     "valeur": 81.6,
     "valeur_affichee": "81,6 %",
     "unite": "%",
     "annee": "fin 2020",
     "reference_france": "71,9 % (France)",
     "lecture": "Emploi total 3 021 postes en 2020 ; 86,7 % dans le tertiaire.",
     "source": "IEDOM, Panorama SPM 2022",
     "url": "https://www.iedom.fr/IMG/pdf/panorama_spm_2022.pdf",
     "fiabilite": "verifie",
     "reference_valeur": 71.9
    },
    {
     "cle": "emploi_public",
     "label": "Poids des administrations dans la valeur ajoutée",
     "valeur": 45.3,
     "valeur_affichee": "45,3 %",
     "unite": "%",
     "annee": "2015",
     "reference_france": "23,0 % (France)",
     "lecture": "Administration, enseignement, santé et action sociale ≈ la moitié des emplois.",
     "source": "IEDOM, Panorama SPM 2022",
     "url": "https://www.iedom.fr/IMG/pdf/panorama_spm_2022.pdf",
     "fiabilite": "verifie",
     "reference_valeur": 23.0
    },
    {
     "cle": "inflation",
     "label": "Inflation",
     "valeur": 3.0,
     "valeur_affichee": "3 %",
     "unite": "%",
     "annee": "fin 2024",
     "reference_france": "—",
     "lecture": "Moyenne 2022 : 9,3 %, écart de prix creusé ; Bouclier Qualité Prix (55 produits, 160 €) à Saint-Pierre seulement.",
     "source": "IEDOM, chiffres clés 2024 ; Panorama SPM 2022",
     "url": "https://www.iedom.fr/IMG/pdf/iedom_ra_24_-chiffres-cles.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "idh",
     "label": "Indice de développement humain",
     "valeur": 0.76,
     "valeur_affichee": "0,76",
     "unite": "indice",
     "annee": "2010",
     "reference_france": "—",
     "lecture": "Valeur ancienne (2010) ; pas d'IDH plus récent trouvé.",
     "source": "IEDOM, chiffres clés 2024",
     "url": "https://www.iedom.fr/IMG/pdf/iedom_ra_24_-chiffres-cles.pdf",
     "fiabilite": "probable"
    },
    {
     "cle": "medecins",
     "label": "Médecins généralistes",
     "valeur": 119,
     "valeur_affichee": "119",
     "unite": "pour 100 000 hab.",
     "annee": "2023",
     "reference_france": "—",
     "lecture": "Indicateur d'accès aux soins.",
     "source": "IEDOM, chiffres clés 2024",
     "url": "https://www.iedom.fr/IMG/pdf/iedom_ra_24_-chiffres-cles.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "pecheur",
     "label": "Captures de pêche (spécifique)",
     "valeur": -62,
     "valeur_affichee": "-62 %",
     "unite": "%",
     "annee": "moyenne depuis 2017 vs 2010-2017",
     "reference_france": "—",
     "lecture": "De 974 t à 367 t par an ; concombre de mer = 76,6 % des captures artisanales.",
     "source": "IEDOM, Panorama SPM 2022",
     "url": "https://www.iedom.fr/IMG/pdf/panorama_spm_2022.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "tourisme",
     "label": "Arrivées touristiques (spécifique)",
     "valeur": 11999,
     "valeur_affichee": "11 999",
     "unite": "visiteurs",
     "annee": "2022",
     "reference_france": "—",
     "lecture": "Canadiens : 60,5 % ; croisiéristes 4 650 ; ≈ 13 % sous la moyenne pré-Covid.",
     "source": "IEDOM, Panorama SPM 2022",
     "url": "https://www.iedom.fr/IMG/pdf/panorama_spm_2022.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "non_trouves",
     "label": "Pauvreté, NEET, sans diplôme, difficultés de lecture, espérance de vie, écart de prix INSEE 2022",
     "valeur": null,
     "valeur_affichee": "non trouvé",
     "unite": "—",
     "annee": "—",
     "reference_france": "—",
     "lecture": "Non documentés dans les sources consultées (budget de requêtes épuisé) ; à compléter (INSEE, DCSTEP, JDC).",
     "source": "—",
     "url": "—",
     "fiabilite": "a_confirmer"
    }
   ],
   "enjeux_cles": [
    "Enrayer le déclin et le vieillissement démographiques et rendre le retour des étudiants possible.",
    "Diversifier une économie dominée par la commande publique et la pêche en déclin.",
    "Faire face à la vie chère et à l'insularité (fret maritime, dépendance au Canada).",
    "Transmettre une mémoire plurielle (Basques, Bretons, Normands, Acadiens, Terre-Neuviens) à une jeunesse qui part.",
    "Maintenir le lien social et l'inclusion dans une société de petite taille (isolement des aînés, saisonnalité de l'emploi).",
    "Faire exister l'archipel dans l'espace francophone nord-américain (coopération avec Terre-Neuve, Canada, Normandie).",
    "Adapter l'archipel aux effets du climat et à la baisse de la ressource halieutique."
   ],
   "odd_prioritaires": [
    4,
    8,
    10,
    11,
    14,
    17
   ]
  },
  "fiche_as": {
   "synthese": "La dynamique A&S de l'archipel n'est pas structurée comme un champ à part : elle passe par un petit nombre de lieux (l'Arche, le Centre culturel et sportif, la Maison des Loisirs de Miquelon, la Maison de la nature et de l'environnement) et par des associations qui mêlent culture, loisirs, mémoire et solidarité. Les forces tiennent à la proximité : tout le monde se connaît, la Collectivité territoriale, l'État (Mission aux Affaires Culturelles, créée en 2020) et les associations peuvent se concerter en une demi-journée. Les angles morts sont l'absence d'université, de scène labellisée et de données publiées sur les projets A&S ; la jeunesse est surtout abordée par les dispositifs publics (Pass Collectivité Jeunes, Jeunes Engagés Citoyens). Les spécificités culturelles sont fortes : patrimoine de la pêche à la morue, héritage basque, mémoire acadienne et terre-neuvienne, relation transfrontalière avec le Canada, et la coopération en cours avec la Normandie (réseau de musées, archives). Un projet d'exposition « Fraternel.le.s » (2025, Collectivité, Mairie de St. John's) montre que la création et la mémoire sont déjà mobilisées comme diplomatie culturelle. NB : cette fiche repose sur un nombre limité de sources vérifiées (budget de recherche épuisé en cours de mission) ; les entrées marquées a_confirmer demandent une vérification avant usage. Argument de choix territorial : SPM (5 819 habitants) permet un atelier unique, une seule demi-journée réunissant la quasi-totalité des acteurs, un organisateur institutionnel évident et un coût logistique faible à distance ; il apporte au programme un terrain nord-américain et francophone, très différent des tropiques, et un cas d'étude d'isolement et de déclin démographique. En revanche, il offre un tissu A&S plus mince et moins documenté que Saint-Martin (31 496 habitants français, 28,8 % de chômage, reconstruction post-Irma, bilinguisme et binationalité) ; le choix de SPM favorise la diversité géographique du programme, celui de Saint-Martin la densité des enjeux de développement.",
   "ecosysteme_institutionnel": "Services de l'État : la Préfecture porte la Mission aux Affaires Culturelles (MAC), créée en 2020, qui accompagne le patrimoine matériel et immatériel, l'éducation artistique et culturelle, la création et la diffusion, et conseille collectivités et lieux (cheffe : Rosiane de Lizarraga). Le site des services de l'État liste la DTAM, la DCSTEP (cohésion sociale, travail, emploi, population), l'Administration Territoriale de Santé (ATS) et le service de l'Éducation nationale ; culture, jeunesse et sport n'y ont pas de service dédié. Collectivité territoriale : Conseil territorial présidé par Bernard Briand, 5 vice-présidents dont aucun n'est identifié comme délégué à la culture dans le numéro d'Archipel consulté ; elle gère l'Arche (musée et archives, convention de 1999), le Centre culturel et sportif, la Maison des Loisirs de Miquelon, le Pass Collectivité Jeunes (90 € par an, 3-19 ans) et la coopération avec la Normandie (réseau de musées, archives). Dispositifs : Journées européennes du patrimoine, Rencontres Patrimoniales et Culturelles (MAC, 2023), Jeunes Engagés Citoyens. L'IEDOM/IEOM suit l'économie. Financements : voir politiques_financements ; non vérifié de façon exhaustive.",
   "acteurs": [
    {
     "nom": "Mission aux Affaires Culturelles de Saint-Pierre-et-Miquelon (MAC)",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Antenne locale du ministère de la Culture, créée en 2020 et rattachée au Préfet, installée à la Préfecture.",
     "pratiques_as": "Accompagne patrimoine matériel et immatériel, EAC, création et diffusion ; gère le budget déconcentré ; organise les Rencontres Patrimoniales et Culturelles (2023) et relaie les Journées européennes du patrimoine.",
     "point_focal": {
      "nom": "Rosiane de Lizarraga",
      "fonction": "Cheffe de la Mission aux Affaires Culturelles (MAC), préfecture",
      "email": "rosiane.de-lizarraga@spm975.gouv.fr",
      "telephone": null,
      "source_contact": "https://www.culture.gouv.fr/Regions/Mission-aux-Affaires-Culturelles-de-Saint-Pierre-et-Miquelon (consulté le 2026-11-26)"
     },
     "site": "https://www.saint-pierre-et-miquelon.gouv.fr/",
     "fiabilite": "verifie",
     "sources": [
      "https://www.culture.gouv.fr/Regions/Mission-aux-Affaires-Culturelles-de-Saint-Pierre-et-Miquelon",
      "https://www.saint-pierre-et-miquelon.gouv.fr/index.php/contenu/telechargement/9863/93003/file/MAJ Rencontres Patrimoniales et Culturelles MAC SPM - Communication 2023.pdf"
     ],
     "contact_generique": {
      "adresse": "Préfecture, Place du Lieutenant-Colonel Pigeaud, B.P. 4200, 97500 Saint-Pierre-et-Miquelon"
     },
     "type_norm": "institution publique",
     "disciplines": [
      "patrimoine",
      "pluridisciplinaire"
     ],
     "publics": [
      "scolaires"
     ],
     "ce_quil_fait": "Antenne locale du ministère de la Culture créée en 2020, rattachée au Préfet ; anime notamment les Rencontres patrimoniales et culturelles et les Journées européennes du patrimoine.",
     "pertinence_etude": "Entretien 1 : principale interlocutrice publique pour l'A&S dans l'archipel.",
     "source_url": "https://www.culture.gouv.fr/Regions/Mission-aux-Affaires-Culturelles-de-Saint-Pierre-et-Miquelon",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Collectivité territoriale de Saint-Pierre-et-Miquelon",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Collectivité d'outre-mer ; Conseil territorial présidé par Bernard Briand ; éditrice du magazine Archipel et de l'agenda culturel et jeunesse.",
     "pratiques_as": "Gère l'Arche, le CCS, la Maison des Loisirs, la Maison de la nature et de l'environnement, le Pass Collectivité Jeunes, Jeunes Engagés Citoyens ; organise l'exposition « Fraternel.le.s » (St. John's, 2025) ; coopération Normandie (musées, archives).",
     "point_focal": {
      "nom": "Julie Trivier",
      "fonction": "Responsable de la communication institutionnelle et politique (contact presse)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.spm-ct975.fr/app/uploads/2025/10/CT-Cabinet-Exposition-Fraternel.le_.s-Communique-de-Presse-FR.pdf"
     },
     "site": "https://www.spm-ct975.fr/",
     "fiabilite": "verifie",
     "sources": [
      "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
      "https://www.spm-ct975.fr/app/uploads/2025/10/CT-Cabinet-Exposition-Fraternel.le_.s-Communique-de-Presse-FR.pdf"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "Collectivité d'outre-mer : édite le magazine Archipel et un agenda culturel et jeunesse, gère des équipements (CCS, L'Arche) et le Pass jeunes.",
     "pertinence_etude": "Financeur et gestionnaire des lieux candidats à l'organisation ; à informer.",
     "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "L'Arche – Musée et Archives (musée de l'Arche)",
     "type": "Collectivité",
     "categorie": "hybride",
     "description": "Musée de France (arrêté du 17 septembre 2003) et service des Archives de la Collectivité, inauguré en 1999 ; association du musée créée en 1964, premier musée inauguré en 1965. Le musée ne propose pas d'exposition permanente historique en 2026 (expositions virtuelles).",
     "pratiques_as": "Service pédagogique (pêche, préhistoire, maisons), circuits patrimoniaux, concours photo estival ; partenariat avec le Musée des Pêcheries de Fécamp ; travaux de musée en cours (peinture Gaston Roullet déposée fin 2023).",
     "point_focal": {
      "nom": null,
      "fonction": "Direction du musée/archives : nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": "https://pop.culture.gouv.fr/notice/museo/M1071 (consulté le 2026-11-26) ; direction non nommée"
     },
     "site": "https://www.arche-musee-et-archives.net/fr/",
     "fiabilite": "verifie",
     "sources": [
      "https://pop.culture.gouv.fr/notice/museo/M1071",
      "https://www.arche-musee-et-archives.net/fr/",
      "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf"
     ],
     "contact_generique": {
      "email": "arche@cheznoo.net",
      "telephone": "05 08 41 35 70",
      "adresse": "rue du 11 novembre, 97500 Saint-Pierre"
     },
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "patrimoine"
     ],
     "publics": [
      "scolaires",
      "habitants"
     ],
     "ce_quil_fait": "Musée de France (2003) et service des Archives de la Collectivité, inauguré en 1999 ; association du musée créée en 1964.",
     "pertinence_etude": "Organisateur recommandé : lieu patrimonial central et légitime à Saint-Pierre.",
     "source_url": "https://pop.culture.gouv.fr/notice/museo/M1071",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Centre culturel et sportif (CCS)",
     "type": "Tiers-lieu",
     "categorie": "culture",
     "description": "Équipement de la Collectivité à Saint-Pierre proposant concerts, cinéma mensuel, ateliers.",
     "pratiques_as": "Ateliers de loisirs créatifs animés par des bénévoles (macramé, laçage cuir, dessin), concerts (ex. Sarah McCoy, avril 2025), cinéma.",
     "point_focal": {
      "nom": null,
      "fonction": "Direction/animation : nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
      "https://en.spm-tourisme.fr/enjoy/cultural-sites/cultural-and-sports-center/"
     ],
     "contact_generique": {
      "telephone": "508 41 13 70 (site de l'office de tourisme)",
      "site_web": "boutique-ct975.fr"
     },
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "théâtre",
      "musique",
      "cinéma/audiovisuel"
     ],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "Équipement de la Collectivité à Saint-Pierre : concerts, cinéma mensuel, ateliers dont un atelier théâtre pour adolescents (pièce « Morues », juin 2026, diffusée par la 1ère).",
     "pertinence_etude": "Organisateur potentiel avec salle et pratique jeune documentée.",
     "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Maison des Loisirs de Miquelon",
     "type": "Tiers-lieu",
     "categorie": "culture",
     "description": "Maison de loisirs sur l'île de Miquelon-Langlade.",
     "pratiques_as": "Ateliers de couture pour adultes (mars 2025).",
     "point_focal": {
      "nom": null,
      "fonction": "Nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf"
     ],
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "habitants"
     ],
     "ce_quil_fait": "Maison de loisirs située sur l'île de Miquelon-Langlade.",
     "pertinence_etude": "Permettrait d'inclure Miquelon dans l'atelier ; activités et capacité à confirmer.",
     "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Maison de la nature et de l'environnement",
     "type": "Tiers-lieu",
     "categorie": "hybride",
     "description": "Lieu de la Collectivité à Saint-Pierre associant nature et ateliers.",
     "pratiques_as": "Ateliers de peinture sur porcelaine, cours de peinture (Vincent Gibeaux, avril 2025), ateliers de chocolat.",
     "point_focal": {
      "nom": null,
      "fonction": "Nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf"
     ],
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "patrimoine"
     ],
     "ce_quil_fait": "Lieu de la Collectivité à Saint-Pierre associant nature et ateliers.",
     "pertinence_etude": "Invité sur le lien nature et patrimoine ; à confirmer.",
     "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Cultur'îles",
     "type": "Association",
     "categorie": "culture",
     "description": "Association culturelle citée comme partenaire touristique et culturel dans le magazine Archipel.",
     "pratiques_as": "Non documenté en détail ; programmation culturelle à confirmer.",
     "point_focal": {
      "nom": null,
      "fonction": "Président·e : nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "ce_quil_fait": "Association culturelle citée comme partenaire touristique et culturel dans le magazine Archipel.",
     "pertinence_etude": "À confirmer avant invitation.",
     "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Associations basques de l'archipel",
     "type": "Association",
     "categorie": "culture",
     "description": "Associations qui entretiennent les racines basques de l'archipel (noms exacts à confirmer).",
     "pratiques_as": "Transmission de pratiques et fêtes basques (pelote, chants, danse) : à documenter.",
     "point_focal": {
      "nom": null,
      "fonction": "Nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "patrimoine"
     ],
     "ce_quil_fait": "Associations qui entretiennent les racines basques de l'archipel (noms exacts à confirmer).",
     "pertinence_etude": "Représente une composante identitaire ; à qualifier.",
     "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Restons chez nous / Vivre Ensemble",
     "type": "Association",
     "categorie": "developpement",
     "description": "Associations de solidarité soutenues par la Collectivité.",
     "pratiques_as": "Lien social, aide aux personnes : pistes pour des projets A&S inclusion/isolement, à documenter.",
     "point_focal": {
      "nom": null,
      "fonction": "Nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf"
     ],
     "type_norm": "association / collectif",
     "disciplines": [],
     "publics": [
      "personnes âgées",
      "publics éloignés"
     ],
     "ce_quil_fait": "Associations de solidarité soutenues par la Collectivité.",
     "pertinence_etude": "Accès à des publics éloignés de l'offre culturelle ; à confirmer.",
     "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Musée Archipélitude (île aux Marins) et Musée de Miquelon",
     "type": "Collectivité",
     "categorie": "culture",
     "description": "Lieux de mémoire de l'archipel : l'île aux Marins (ancien village de pêcheurs, monuments historiques inscrits) et le musée de Miquelon ; référencés par le Comité Régional du Tourisme.",
     "pratiques_as": "Valorisation du patrimoine de la pêche et de la vie insulaire ; gestion exacte (association / Collectivité) à confirmer.",
     "point_focal": {
      "nom": null,
      "fonction": "Nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://en.spm-tourisme.fr/enjoy/museums/musee-archipelitude-lile-aux-marins-en",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://en.spm-tourisme.fr/enjoy/museums/musee-archipelitude-lile-aux-marins-en",
      "https://monumentum.fr/monument-historique/pa97500009/saint-pierre-ancienne-mairie-de-lile-aux-marins-situee-sur-lile-aux-marins"
     ],
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "patrimoine"
     ],
     "ce_quil_fait": "Lieux de mémoire de l'archipel (île aux Marins, monuments historiques inscrits ; musée de Miquelon).",
     "pertinence_etude": "Invité pour le patrimoine ; statut à confirmer.",
     "source_url": "https://en.spm-tourisme.fr/enjoy/museums/musee-archipelitude-lile-aux-marins-en",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Lycée Émile Letournel",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Lycée de Saint-Pierre (cité en 2025 : formation bac pro cuisine).",
     "pratiques_as": "Ancrage EAC et insertion des jeunes ; partenaire naturel pour les ateliers jeunesse.",
     "point_focal": {
      "nom": null,
      "fonction": "Proviseur·e : nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf"
     ],
     "type_norm": "institution publique",
     "disciplines": [],
     "publics": [
      "scolaires",
      "jeunesse"
     ],
     "ce_quil_fait": "Lycée de Saint-Pierre (formation bac pro cuisine citée en 2025).",
     "pertinence_etude": "Relais scolaire possible.",
     "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Patrick Dérible",
     "type": "Artiste",
     "categorie": "culture",
     "description": "Artiste graphiste né à Saint-Pierre en 1956, ancien cameraman, technicien IFREMER et monteur TV ; expose dans l'archipel, en France et au Canada ; a dessiné des timbres et publié six ouvrages.",
     "pratiques_as": "Place l'identité de l'archipel au centre de sa démarche (« la petitesse du territoire et son histoire exceptionnelle »).",
     "point_focal": {
      "nom": null,
      "fonction": "Artiste ; pas de contact publié trouvé",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "verifie",
     "sources": [
      "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf"
     ],
     "type_norm": "artiste indépendant",
     "disciplines": [
      "arts visuels"
     ],
     "ce_quil_fait": "Artiste graphiste né à Saint-Pierre en 1956, ancien cameraman et monteur TV ; expose dans l'archipel, en France et au Canada.",
     "pertinence_etude": "Entretien 2 : regard d'artiste local.",
     "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Jeunes Engagés Citoyens / Pass Collectivité Jeunes",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Dispositifs jeunesse de la Collectivité : Pass (3-19 ans, 90 €/an) et programme d'engagement citoyen (saison 2 en 2025).",
     "pratiques_as": "Commémorations, voyages au Canada, en France et en Normandie : base pour des démarches A&S mémoire/citoyenneté.",
     "point_focal": {
      "nom": null,
      "fonction": "Service jeunesse : nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf"
     ],
     "type_norm": "collectivité",
     "disciplines": [],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "Dispositifs jeunesse de la Collectivité : Pass (3-19 ans) et programme d'engagement citoyen.",
     "pertinence_etude": "Levier pour toucher les jeunes.",
     "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Saint-Pierre-et-Miquelon la 1ère (France Télévisions)",
     "type": "Média",
     "categorie": "média",
     "description": "Station régionale de France Télévisions ; diffuse le rendez-vous « En scène » et des programmes sur le patrimoine de l'archipel.",
     "pratiques_as": "A diffusé le 12 novembre 2026 la pièce « Morues », créée par des adolescents de l'atelier théâtre du CCS (communiqué francetvpro).",
     "type_norm": "média",
     "disciplines": [
      "théâtre",
      "cinéma/audiovisuel"
     ],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "Média de service public qui capte et diffuse des créations de jeunes de l'archipel.",
     "pertinence_etude": "Seul média audiovisuel local identifié ; relais de valorisation et partenaire de captation possible.",
     "site": "https://www.francetvpro.fr/contenu-de-presse/79245248",
     "source_url": "https://www.francetvpro.fr/contenu-de-presse/79245248",
     "fiabilite": "probable",
     "point_focal": null,
     "sources": [
      "https://www.francetvpro.fr/contenu-de-presse/79245248"
     ],
     "fiabilite_enrichissement": "probable",
     "ajout_passe3": true
    }
   ],
   "pratiques": [
    "Ateliers de loisirs créatifs animés par des bénévoles au CCS et à la Maison de la nature (macramé, laçage cuir, dessin, peinture sur porcelaine, 2025).",
    "Valorisation de la mémoire de la pêche à la morue et partenariat musée Fécamp-Arche (Grand Banks).",
    "Commémorations et exposition « Fraternel.le.s » (Mairie de St. John's, 2025) : mémoire partagée avec Terre-Neuve-et-Labrador.",
    "Jeunes Engagés Citoyens : voyages et commémorations au Canada, en France et en Normandie.",
    "Journées européennes du patrimoine et Rencontres Patrimoniales et Culturelles (MAC).",
    "Pratiques basques conservées par des associations locales (détail à documenter).",
    "Programmation musicale au CCS (concert jazz, avril 2025) ; autres festivals (Francoforum, Dunefest) cités dans le brief mais NON confirmés."
   ],
   "difficultes": [
    "Population très réduite et vieillissante : bénévoles et publics peu nombreux.",
    "Absence d'université et de formation artistique supérieure sur place : départ des jeunes.",
    "Isolement géographique : coûts de transport et de fret pour artistes, matériel, publics.",
    "Dépendance à la Collectivité et à l'État : peu de mécénat privé documenté.",
    "Saisonnalité de l'emploi (hiver) et vie chère.",
    "Peu de données publiées sur les projets A&S, structuration associative à confirmer.",
    "Pas de scène labellisée ni de fonds dédié à l'A&S identifié."
   ],
   "conditions_developpement": [
    "Mobiliser la MAC et la Collectivité comme co-pilotes d'un atelier unique.",
    "Adosser les projets A&S à l'Arche et au Musée de France, et à la coopération Normandie.",
    "Utiliser la proximité avec le Canada (Terre-Neuve, Québec, Acadie) pour des résidences croisées.",
    "Associer les jeunes (Jeunes Engagés Citoyens, lycée) pour retenir les talents.",
    "Documenter et fédérer les associations (basques, Cultur'îles, solidarité).",
    "Prévoir un format hybride à distance pour limiter le coût carbone."
   ],
   "politiques_financements": [
    {
     "nom": "Budget déconcentré de la Mission aux Affaires Culturelles",
     "description": "Crédits du ministère de la Culture gérés localement par la MAC.",
     "url": "https://www.culture.gouv.fr/Regions/Mission-aux-Affaires-Culturelles-de-Saint-Pierre-et-Miquelon"
    },
    {
     "nom": "Pass Collectivité Jeunes",
     "description": "90 € par an pour les 3-19 ans (60 € inscription, 30 € fournitures).",
     "url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf"
    }
   ],
   "precedents_metis": [],
   "bibliographie": [
    {
     "ref": "IEDOM, « Panorama de l'économie de Saint-Pierre-et-Miquelon », 2022.",
     "url": "https://www.iedom.fr/IMG/pdf/panorama_spm_2022.pdf",
     "type": "rapport"
    },
    {
     "ref": "IEDOM/IEOM, « Rapport annuel 2024 — chiffres clés Saint-Pierre-et-Miquelon », 2025.",
     "url": "https://www.iedom.fr/IMG/pdf/iedom_ra_24_-chiffres-cles.pdf",
     "type": "rapport"
    },
    {
     "ref": "INSEE, « Populations des collectivités d'outre-mer en 2022 », recensement de la population.",
     "url": "https://www.insee.fr/fr/statistiques/8290617",
     "type": "rapport"
    },
    {
     "ref": "Collectivité territoriale de Saint-Pierre-et-Miquelon, Archipel n° 6, 2025.",
     "url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
     "type": "web"
    },
    {
     "ref": "Ministère de la Culture, « Mission aux Affaires Culturelles de Saint-Pierre-et-Miquelon ».",
     "url": "https://www.culture.gouv.fr/Regions/Mission-aux-Affaires-Culturelles-de-Saint-Pierre-et-Miquelon",
     "type": "web"
    },
    {
     "ref": "Base POP, Musée de l'Arche (M1071), Musée de France.",
     "url": "https://pop.culture.gouv.fr/notice/museo/M1071",
     "type": "web"
    }
   ],
   "itw_strategiques": [
    {
     "nom": "Rosiane de Lizarraga",
     "profil": "expert local",
     "fonction": "Cheffe de la Mission aux Affaires Culturelles, Préfecture de Saint-Pierre-et-Miquelon",
     "pourquoi": "Vision d'ensemble de l'écosystème culturel, des dispositifs de l'État et des acteurs associatifs ; relais pour convoquer l'atelier.",
     "contact": "rosiane.de-lizarraga@spm975.gouv.fr (publié)",
     "source": "https://www.culture.gouv.fr/Regions/Mission-aux-Affaires-Culturelles-de-Saint-Pierre-et-Miquelon"
    },
    {
     "nom": "Patrick Dérible",
     "profil": "acteur de long cours",
     "fonction": "Artiste graphiste, Saint-Pierre",
     "pourquoi": "Regard d'un créateur ancré dans l'identité insulaire depuis des décennies, rapports art/mémoire/territoire.",
     "contact": null,
     "source": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf"
    },
    {
     "nom": "À identifier (nom à confirmer)",
     "profil": "universitaire",
     "fonction": "Chercheur·e travaillant sur l'archipel (par ex. centre de recherche bretonne et celtique, Université de Bretagne occidentale ; ou universités canadiennes voisines)",
     "pourquoi": "Éclairer le contexte historique, ethnologique et démographique ; l'inventaire du fonds Yves Leroy (Brest) atteste d'un ancrage de recherche à vérifier.",
     "contact": null,
     "source": "https://nouveau.univ-brest.fr/crbc-bibliotheque/sites/crbc-bibliotheque.www.univ-brest.fr/files/2025-01/InventairePreDon-Fonds-Yves-Leroy-%28SPM---Terre-Neuve---Grande-P%C3%AAche%29.pdf"
    }
   ]
  },
  "entites_a_convier": [
   {
    "nom": "Mission aux Affaires Culturelles (Préfecture)",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Pilote de la politique culturelle de l'État.",
    "contact": "rosiane.de-lizarraga@spm975.gouv.fr (publié)",
    "url": "https://www.culture.gouv.fr/Regions/Mission-aux-Affaires-Culturelles-de-Saint-Pierre-et-Miquelon",
    "type_norm": "institution publique",
    "disciplines": [
     "patrimoine",
     "pluridisciplinaire"
    ],
    "publics": [
     "scolaires"
    ],
    "ce_quil_fait": "Antenne locale du ministère de la Culture créée en 2020, rattachée au Préfet ; anime notamment les Rencontres patrimoniales et culturelles et les Journées européennes du patrimoine.",
    "pertinence_etude": "Entretien 1 : principale interlocutrice publique pour l'A&S dans l'archipel.",
    "source_url": "https://www.culture.gouv.fr/Regions/Mission-aux-Affaires-Culturelles-de-Saint-Pierre-et-Miquelon",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Collectivité territoriale (Conseil territorial)",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Gère lieux et dispositifs culture et jeunesse.",
    "contact": "accueil@ct975.fr ; (+508) 41 01 02 (publié)",
    "url": "https://www.spm-ct975.fr/",
    "type_norm": "collectivité",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Collectivité d'outre-mer : édite le magazine Archipel et un agenda culturel et jeunesse, gère des équipements (CCS, L'Arche) et le Pass jeunes.",
    "pertinence_etude": "Financeur et gestionnaire des lieux candidats à l'organisation ; à informer.",
    "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "L'Arche — Musée et Archives",
    "type": "Collectivité",
    "role_atelier": "organisateur_potentiel",
    "justification": "Musée de France, salle et réseau patrimonial.",
    "contact": "arche@cheznoo.net ; 05 08 41 35 70 (base POP, ministère de la Culture, 2026-11-26)",
    "url": "https://www.arche-musee-et-archives.net/fr/",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "patrimoine"
    ],
    "publics": [
     "scolaires",
     "habitants"
    ],
    "ce_quil_fait": "Musée de France (2003) et service des Archives de la Collectivité, inauguré en 1999 ; association du musée créée en 1964.",
    "pertinence_etude": "Organisateur recommandé : lieu patrimonial central et légitime à Saint-Pierre.",
    "source_url": "https://pop.culture.gouv.fr/notice/museo/M1071",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Centre culturel et sportif (CCS)",
    "type": "Tiers-lieu",
    "role_atelier": "organisateur_potentiel",
    "justification": "Lieu polyvalent de la Collectivité à Saint-Pierre.",
    "contact": "508 41 13 70 (office de tourisme SPM, 2026-11-26) ; direction non publiée",
    "url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "théâtre",
     "musique",
     "cinéma/audiovisuel"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Équipement de la Collectivité à Saint-Pierre : concerts, cinéma mensuel, ateliers dont un atelier théâtre pour adolescents (pièce « Morues », juin 2026, diffusée par la 1ère).",
    "pertinence_etude": "Organisateur potentiel avec salle et pratique jeune documentée.",
    "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Maison des Loisirs de Miquelon",
    "type": "Tiers-lieu",
    "role_atelier": "organisateur_potentiel",
    "justification": "Seul lieu associatif de Miquelon : ancrage insulaire.",
    "contact": null,
    "url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "habitants"
    ],
    "ce_quil_fait": "Maison de loisirs située sur l'île de Miquelon-Langlade.",
    "pertinence_etude": "Permettrait d'inclure Miquelon dans l'atelier ; activités et capacité à confirmer.",
    "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Maison de la nature et de l'environnement",
    "type": "Tiers-lieu",
    "role_atelier": "invite",
    "justification": "Ateliers créatifs et lien nature/art.",
    "contact": null,
    "url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Lieu de la Collectivité à Saint-Pierre associant nature et ateliers.",
    "pertinence_etude": "Invité sur le lien nature et patrimoine ; à confirmer.",
    "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Délégation de Miquelon-Langlade (État)",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Relais de l'État à Miquelon.",
    "contact": null,
    "url": "https://www.saint-pierre-et-miquelon.gouv.fr/Services-de-l-Etat/Les-services-de-l-Etat"
   },
   {
    "nom": "DCSTEP",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Cohésion sociale, emploi, population.",
    "contact": null,
    "url": "https://www.saint-pierre-et-miquelon.gouv.fr/Services-de-l-Etat/Les-services-de-l-Etat"
   },
   {
    "nom": "Administration Territoriale de Santé (ATS)",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Entrée culture-santé.",
    "contact": null,
    "url": "https://www.saint-pierre-et-miquelon.gouv.fr/Services-de-l-Etat/Les-services-de-l-Etat",
    "type_norm": "collectivité",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Collectivité d'outre-mer : édite le magazine Archipel et un agenda culturel et jeunesse, gère des équipements (CCS, L'Arche) et le Pass jeunes.",
    "pertinence_etude": "Financeur et gestionnaire des lieux candidats à l'organisation ; à informer.",
    "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Service de l'Éducation nationale",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "EAC et établissements scolaires.",
    "contact": null,
    "url": "https://www.saint-pierre-et-miquelon.gouv.fr/Services-de-l-Etat/Les-services-de-l-Etat",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Lieu de la Collectivité à Saint-Pierre associant nature et ateliers.",
    "pertinence_etude": "Invité sur le lien nature et patrimoine ; à confirmer.",
    "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Lycée Émile Letournel",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Jeunes et formation professionnelle.",
    "contact": null,
    "url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "type_norm": "institution publique",
    "disciplines": [],
    "publics": [
     "scolaires",
     "jeunesse"
    ],
    "ce_quil_fait": "Lycée de Saint-Pierre (formation bac pro cuisine citée en 2025).",
    "pertinence_etude": "Relais scolaire possible.",
    "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Cultur'îles",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Association culturelle partenaire du tourisme.",
    "contact": null,
    "url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "type_norm": "association / collectif",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "ce_quil_fait": "Association culturelle citée comme partenaire touristique et culturel dans le magazine Archipel.",
    "pertinence_etude": "À confirmer avant invitation.",
    "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Associations basques",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Patrimoine basque vivant.",
    "contact": null,
    "url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "type_norm": "association / collectif",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Associations qui entretiennent les racines basques de l'archipel (noms exacts à confirmer).",
    "pertinence_etude": "Représente une composante identitaire ; à qualifier.",
    "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Restons chez nous",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Solidarité locale.",
    "contact": null,
    "url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "type_norm": "association / collectif",
    "disciplines": [],
    "publics": [
     "personnes âgées",
     "publics éloignés"
    ],
    "ce_quil_fait": "Associations de solidarité soutenues par la Collectivité.",
    "pertinence_etude": "Accès à des publics éloignés de l'offre culturelle ; à confirmer.",
    "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Vivre Ensemble",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Solidarité locale.",
    "contact": null,
    "url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "type_norm": "association / collectif",
    "disciplines": [],
    "publics": [
     "personnes âgées",
     "publics éloignés"
    ],
    "ce_quil_fait": "Associations de solidarité soutenues par la Collectivité.",
    "pertinence_etude": "Accès à des publics éloignés de l'offre culturelle ; à confirmer.",
    "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Musée Archipélitude (île aux Marins) / Musée de Miquelon",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Patrimoine de la pêche, île aux Marins.",
    "contact": null,
    "url": "https://en.spm-tourisme.fr/enjoy/museums/musee-archipelitude-lile-aux-marins-en",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Lieux de mémoire de l'archipel (île aux Marins, monuments historiques inscrits ; musée de Miquelon).",
    "pertinence_etude": "Invité pour le patrimoine ; statut à confirmer.",
    "source_url": "https://en.spm-tourisme.fr/enjoy/museums/musee-archipelitude-lile-aux-marins-en",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Comité Régional du Tourisme",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Relais de la promotion culturelle et patrimoniale.",
    "contact": null,
    "url": "https://en.spm-tourisme.fr/enjoy/the-main-events/"
   },
   {
    "nom": "Patrick Dérible",
    "type": "Artiste",
    "role_atelier": "invite",
    "justification": "Artiste graphiste de long cours.",
    "contact": null,
    "url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "type_norm": "artiste indépendant",
    "disciplines": [
     "arts visuels"
    ],
    "ce_quil_fait": "Artiste graphiste né à Saint-Pierre en 1956, ancien cameraman et monteur TV ; expose dans l'archipel, en France et au Canada.",
    "pertinence_etude": "Entretien 2 : regard d'artiste local.",
    "source_url": "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "IEDOM/IEOM — agence de Saint-Pierre",
    "type": "Autre",
    "role_atelier": "invite",
    "justification": "Source de données économiques et relais financeur.",
    "contact": null,
    "url": "https://www.iedom.fr/IMG/pdf/iedom_ra_24_-chiffres-cles.pdf"
   }
  ],
  "organisateur_recommande": {
   "nom": "L'Arche — Musée et Archives (Collectivité territoriale)",
   "justification": "Musée de France et service d'archives, lieu central de la mémoire et de la médiation, neutre entre État et associations, déjà partenaire d'un réseau Normandie. Capacité logistique à confirmer (musée en travaux depuis fin 2023).",
   "alternative": "Centre culturel et sportif (CCS), Saint-Pierre"
  },
  "sources_generales": [
   "https://www.iedom.fr/IMG/pdf/panorama_spm_2022.pdf",
   "https://www.iedom.fr/IMG/pdf/iedom_ra_24_-chiffres-cles.pdf",
   "https://www.insee.fr/fr/statistiques/8290617",
   "https://www.culture.gouv.fr/Regions/Mission-aux-Affaires-Culturelles-de-Saint-Pierre-et-Miquelon",
   "https://www.spm-ct975.fr/app/uploads/2025/09/Archipel-6.pdf",
   "https://pop.culture.gouv.fr/notice/museo/M1071",
   "https://www.saint-pierre-et-miquelon.gouv.fr/Services-de-l-Etat/Les-services-de-l-Etat"
  ],
  "date_verification": "2026-11-26"
 },
 {
  "id": "mayotte",
  "nom": "Mayotte",
  "statut": "Département et région d'outre-mer, collectivité unique (art. 73 de la Constitution)",
  "bassin": "Océan Indien — archipel des Comores",
  "chef_lieu": "Mamoudzou",
  "coords": {
   "lat": -12.78,
   "lon": 45.23
  },
  "fuseau": "UTC+3",
  "accroche": "Un département jeune, plurilingue et sinistré où l'art oral et le corps dansant sont à la fois mémoire collective et premier outil de réparation après Chido.",
  "fiche_developpement": {
   "synthese": "Mayotte compte 323 153 habitants au 1er janvier 2026 (+2,8 % par an depuis 2017), avec 3,5 enfants par femme et environ un habitant sur deux mineur. Le PIB par habitant est de 11 000 € (2023) ; 77 % de la population vit sous le seuil de pauvreté national et le niveau de vie médian est environ sept fois inférieur au niveau national. Le chômage BIT atteint 25 % en 2025 (taux d'emploi 30 %), 47 % des 15-29 ans ne sont ni en emploi ni en formation, et 68,5 % des 15 ans et plus sortis du système scolaire n'ont pas de diplôme ou au plus le brevet (2017). Le cyclone Chido (décembre 2024) a détruit ou endommagé 40 % des écoles et une grande partie de l'habitat en tôle, avec une crise de l'eau durable (25 % des ménages sans eau courante début 2024, 38 % buvant de l'eau non traitée en janvier 2025).",
   "indicateurs": [
    {
     "cle": "population",
     "label": "Population",
     "valeur": 323153,
     "valeur_affichee": "323 153",
     "unite": "habitants",
     "annee": "1er janvier 2026",
     "reference_france": null,
     "lecture": "Recensement exhaustif nov. 2025-janv. 2026 ; +26 % (≈ +66 600 hab.) depuis 2017 ; population doublée depuis 2002.",
     "source": "INSEE, communiqué « Au 1er janvier 2026 la population à Mayotte est de 323 153 habitants »",
     "url": "https://www.insee.fr/fr/information/9022279",
     "fiabilite": "verifie"
    },
    {
     "cle": "croissance",
     "label": "Croissance démographique annuelle moyenne",
     "valeur": 2.8,
     "valeur_affichee": "2,8",
     "unite": "% par an",
     "annee": "2017-2026",
     "reference_france": "Plus forte de tous les départements français (INSEE)",
     "lecture": "Uniquement due au solde naturel ; solde migratoire apparent légèrement négatif (≈ -800 par an). Densité 860 hab./km².",
     "source": "INSEE, « L'essentiel sur… Mayotte » et communiqué population 2026",
     "url": "https://www.insee.fr/fr/statistiques/4632225",
     "fiabilite": "verifie"
    },
    {
     "cle": "fecondite",
     "label": "Indice de fécondité",
     "valeur": 3.5,
     "valeur_affichee": "3,5",
     "unite": "enfants par femme",
     "annee": "2025",
     "reference_france": null,
     "lecture": "Cohérent avec le chiffre de population (INSEE).",
     "source": "INSEE, « L'essentiel sur… Mayotte »",
     "url": "https://www.insee.fr/fr/statistiques/4632225",
     "fiabilite": "verifie"
    },
    {
     "cle": "jeunesse",
     "label": "Part des enfants dans la population",
     "valeur": "≈ 1 sur 2",
     "valeur_affichee": "≈ 1 habitant sur 2",
     "unite": "mineurs",
     "annee": "2024",
     "reference_france": null,
     "lecture": "Environ un habitant sur deux est un enfant (part exacte des moins de 25 ans non relevée : à compléter).",
     "source": "UNICEF France, « Grandir à Mayotte » (nov. 2025), citant l'INSEE 2024",
     "url": "https://www.unicef.fr/wp-content/uploads/2025/12/2025-11-GRANDIR-A-MAYOTTE-WEB-planche.pdf",
     "fiabilite": "probable"
    },
    {
     "cle": "pib_hab",
     "label": "PIB par habitant",
     "valeur": 11000,
     "valeur_affichee": "11 000",
     "unite": "euros",
     "annee": "2023",
     "reference_france": null,
     "lecture": "PIB total 3,5 Md€ ; PIB par emploi 68 200 €. Ratio vs moyenne nationale non relevé dans la source consultée.",
     "source": "INSEE, « L'essentiel sur… Mayotte »",
     "url": "https://www.insee.fr/fr/statistiques/4632225",
     "fiabilite": "verifie"
    },
    {
     "cle": "pauvrete",
     "label": "Habitants sous le seuil de pauvreté national (60 % du niveau de vie médian national)",
     "valeur": 77,
     "valeur_affichee": "77",
     "unite": "%",
     "annee": "Année non précisée par l'INSEE (données de revenus 2018 les plus récentes citées)",
     "reference_france": "≈ 5 fois le taux de France métropolitaine (selon l'article cité)",
     "lecture": "Chiffre repris par l'INSEE et par l'UNICEF (« 8 enfants sur 10 vivent dans la pauvreté »). Année de référence à confirmer.",
     "source": "INSEE, « L'essentiel sur… Mayotte » ; UNICEF 2025",
     "url": "https://www.insee.fr/fr/statistiques/4632225",
     "fiabilite": "probable"
    },
    {
     "cle": "niveau_vie",
     "label": "Niveau de vie médian annuel",
     "valeur": 3140,
     "valeur_affichee": "3 140",
     "unite": "euros par an",
     "annee": "2018",
     "reference_france": "Environ 7 fois inférieur au niveau national",
     "lecture": "Donnée de 2018 (revenus), antérieure à Chido ; l'INSEE ne l'a pas actualisée dans les pages consultées.",
     "source": "INSEE via Boursorama/AFP (article « A Mayotte avant le cyclone… »), cf. INSEE Mayotte revenus et pauvreté 2018",
     "url": "https://www.insee.fr/fr/statistiques/4622454",
     "fiabilite": "probable"
    },
    {
     "cle": "chomage",
     "label": "Taux de chômage (BIT, 15 ans ou plus)",
     "valeur": 25,
     "valeur_affichee": "25",
     "unite": "%",
     "annee": "2025",
     "reference_france": null,
     "lecture": "Taux d'emploi des 15-64 ans : 30 % ; 68 300 personnes sans emploi souhaitent travailler. ATTENTION : un article AFP cite 37 % pour 2023 (autre mesure/année) : écart à expliciter, ne pas comparer sans précaution.",
     "source": "INSEE, « L'essentiel sur… Mayotte »",
     "url": "https://www.insee.fr/fr/statistiques/4632225",
     "fiabilite": "verifie"
    },
    {
     "cle": "neet",
     "label": "Jeunes de 15-29 ans ni en emploi, ni en études, ni en formation (NEET)",
     "valeur": 47,
     "valeur_affichee": "47",
     "unite": "%",
     "annee": "2025 (période exacte non précisée)",
     "reference_france": null,
     "lecture": "Près d'un jeune sur deux ; cadre de la jeunesse mahoraise avec fécondité élevée.",
     "source": "INSEE, « L'essentiel sur… Mayotte »",
     "url": "https://www.insee.fr/fr/statistiques/4632225",
     "fiabilite": "verifie"
    },
    {
     "cle": "sans_diplome",
     "label": "15 ans ou plus non scolarisés sans diplôme ou au plus le brevet",
     "valeur": 68.5,
     "valeur_affichee": "68,5",
     "unite": "%",
     "annee": "Recensement 2017",
     "reference_france": null,
     "lecture": "12,3 % ont un diplôme du supérieur. Donnée antérieure à Chido ; à actualiser avec l'étude INSEE annoncée fin 2026.",
     "source": "INSEE, « L'essentiel sur… Mayotte »",
     "url": "https://www.insee.fr/fr/statistiques/4632225",
     "fiabilite": "verifie"
    },
    {
     "cle": "non_scolarises",
     "label": "Enfants de 3 à 15 ans non scolarisés",
     "valeur": "5 379 à 9 575",
     "valeur_affichee": "5 379 à 9 575 (fourchette)",
     "unite": "enfants",
     "annee": "2022-2023",
     "reference_france": null,
     "lecture": "Estimation de recherche (Université Paris Nanterre) ; 1 200 classes manquaient avant Chido ; 40 % des écoles détruites ou endommagées par Chido.",
     "source": "UNICEF France, « Grandir à Mayotte » (nov. 2025)",
     "url": "https://www.unicef.fr/wp-content/uploads/2025/12/2025-11-GRANDIR-A-MAYOTTE-WEB-planche.pdf",
     "fiabilite": "probable"
    },
    {
     "cle": "eau_courante",
     "label": "Ménages sans eau courante dans leur logement",
     "valeur": 25,
     "valeur_affichee": "25",
     "unite": "%",
     "annee": "Début 2024",
     "reference_france": null,
     "lecture": "Après Chido, plus d'un tiers de la population sans eau courante pendant plusieurs semaines ; en janv. 2025, 38 % des ménages buvaient de l'eau non traitée (Santé publique France, via UNICEF).",
     "source": "INSEE, « L'essentiel sur… Mayotte » ; UNICEF 2025",
     "url": "https://www.insee.fr/fr/statistiques/4632225",
     "fiabilite": "verifie"
    },
    {
     "cle": "electricite",
     "label": "Ménages sans accès à l'électricité dans leur logement",
     "valeur": 19,
     "valeur_affichee": "19",
     "unite": "%",
     "annee": "Début 2024",
     "reference_france": null,
     "lecture": "Avant Chido ; le réseau a ensuite été en partie reconstruit.",
     "source": "INSEE, « L'essentiel sur… Mayotte »",
     "url": "https://www.insee.fr/fr/statistiques/4632225",
     "fiabilite": "verifie"
    },
    {
     "cle": "habitat_tole",
     "label": "Logements en tôle",
     "valeur": 40,
     "valeur_affichee": "≈ 40 (4 logements sur 10)",
     "unite": "%",
     "annee": "Début 2024",
     "reference_france": null,
     "lecture": "Seuls 39 % des ménages vivent dans un logement en dur proche des standards nationaux ; l'habitat en tôle a été le plus touché par Chido.",
     "source": "INSEE, « L'essentiel sur… Mayotte »",
     "url": "https://www.insee.fr/fr/statistiques/4632225",
     "fiabilite": "verifie"
    },
    {
     "cle": "moins_20",
     "label": "Part des moins de 20 ans",
     "valeur": 53.8,
     "valeur_affichee": "53,8 %",
     "unite": "%",
     "annee": "1er janvier 2025",
     "reference_france": null,
     "lecture": "Calculé : 176 951 habitants de 0 à 19 ans sur 329 208 (somme des classes 0-4  5-9  10-14  15-19 ans).",
     "source": "Eurostat, population par groupe d'âge et région NUTS 2 (demo_r_pjangroup)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_pjangroup/default/table",
     "fiabilite": "probable"
    },
    {
     "cle": "plus_60",
     "label": "Part des 60 ans et plus",
     "valeur": 4.3,
     "valeur_affichee": "4,3 %",
     "unite": "%",
     "annee": "1er janvier 2025",
     "reference_france": null,
     "lecture": "Calculé : 14 208 habitants de 60 ans et plus (60-64  65-69  70-74  75 et plus) sur 329 208.",
     "source": "Eurostat, population par groupe d'âge et région NUTS 2 (demo_r_pjangroup)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_pjangroup/default/table",
     "fiabilite": "probable"
    },
    {
     "cle": "chomage_jeunes",
     "label": "Chômage des 15-24 ans",
     "valeur": 40.2,
     "valeur_affichee": "40,2 %",
     "unite": "%",
     "annee": "2025",
     "reference_france": null,
     "lecture": "Rupture de série et définition spécifique signalées par Eurostat ; chômage global de 25 % (Insee, 2025).",
     "source": "Eurostat, taux de chômage par âge et région NUTS 2 (lfst_r_lfu3rt, enquête Emploi)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/lfst_r_lfu3rt/default/table",
     "fiabilite": "probable"
    },
    {
     "cle": "lecture_jdc",
     "label": "Jeunes en difficulté de lecture (JDC)",
     "valeur": 52,
     "valeur_affichee": "52 %",
     "unite": "%",
     "annee": "2025",
     "reference_france": null,
     "lecture": "Moyenne nationale : 13,7 %.",
     "source": "Ministère de l'Éducation nationale, DEPP, Note d'information 26.43, JDC 2025",
     "url": "https://www.education.gouv.fr/sites/default/files/document/educationnationaledepp-ni-2026-43-jdcpdf-521326.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "prix",
     "label": "Écart de prix avec l'Hexagone",
     "valeur": 10.3,
     "valeur_affichee": "+10,3 %",
     "unite": "%",
     "annee": "2022",
     "reference_france": null,
     "lecture": "Indice de Fisher (hors loyers).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026) ; Insee, comparaison spatiale de prix 2022",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "idh",
     "label": "Indice de développement humain",
     "valeur": 0.78,
     "valeur_affichee": "0,78",
     "unite": "indice",
     "annee": "2022",
     "reference_france": null,
     "lecture": "IDH calculé pour les territoires ultramarins dans le cadre de la méthodologie PNUD ; France : 0,91.",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026) (IDH, rang mondial équivalent 78e)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "medecins",
     "label": "Médecins généralistes",
     "valeur": 39,
     "valeur_affichee": "39",
     "unite": "pour 100 000 hab.",
     "annee": "2025",
     "reference_france": null,
     "lecture": "Densité de médecins généralistes libéraux et salariés ; Hexagone : 147 (2023).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "emploi_15_64",
     "label": "Taux d'emploi des 15-64 ans",
     "valeur": 29,
     "valeur_affichee": "29 %",
     "unite": "%",
     "annee": "2023",
     "reference_france": null,
     "lecture": "Taux d'emploi tel que publié dans le tableau de bord IEDOM-IEOM (enquêtes Emploi Insee, ISEE, ISPF).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "mortalite_inf",
     "label": "Mortalité infantile",
     "valeur": 10.6,
     "valeur_affichee": "10,6 ‰",
     "unite": "‰",
     "annee": "2024 (provisoire)",
     "reference_france": null,
     "lecture": "Décès avant 1 an pour 1 000 naissances vivantes.",
     "source": "Eurostat, mortalité infantile par région NUTS 2 (demo_r_minfind)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_minfind/default/table",
     "fiabilite": "verifie"
    },
    {
     "cle": "esperance_vie_f",
     "label": "Espérance de vie des femmes à la naissance",
     "valeur": 75.8,
     "valeur_affichee": "75,8 ans",
     "unite": "années",
     "annee": "2024",
     "reference_france": null,
     "lecture": "Écart de plus de 8 ans avec l'Hexagone.",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "esperance_vie_h",
     "label": "Espérance de vie des hommes à la naissance",
     "valeur": 72.8,
     "valeur_affichee": "72,8 ans",
     "unite": "années",
     "annee": "2024",
     "reference_france": null,
     "lecture": "Écart de plus de 8 ans avec l'Hexagone.",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    }
   ],
   "enjeux_cles": [
    "Reconstruction après Chido (écoles, habitat en tôle, réseaux) et loi de programmation pour la refondation de Mayotte (11 août 2025).",
    "Accès à l'eau potable : coupures, tours d'eau, risque sanitaire.",
    "Pauvreté massive et jeunesse nombreuse : 47 % de jeunes NEET, 1 200 classes manquantes avant Chido, enfants non scolarisés.",
    "Migrations et statut des populations étrangères (Comores), tensions sociales et discriminations.",
    "Plurilinguisme (shimaoré, kibushi, français) et illettrisme : place des langues à l'école.",
    "Santé mentale et traumatisme post-cyclone.",
    "Fragilité de l'ingénierie locale et des collectivités (finances communales difficiles)."
   ],
   "odd_prioritaires": [
    1,
    3,
    4,
    6,
    10,
    11,
    16
   ]
  },
  "fiche_as": {
   "synthese": "La dynamique Arts & Sociétés à Mayotte repose sur un tissu associatif dense mais précaire : danse hip-hop (Hip Hop Évolution, 20 ans), musiques traditionnelles et contemporaines (Milatsika), théâtre et conte, arts oratoires (utende) et patrimoine immatériel (debaa, mbiwi, mawlida shenge), porté par le Musée de Mayotte et le Département. Les formes vivantes sont profondément ancrées dans le quotidien (danses féminines, chants religieux, oralité) et en shimaoré/kibushi. Après Chido, des projets associent explicitement création et soin : « Mila Zema » (El-Had Dalane) a été soutenu par la DAC avec l'ARS en appui. Les forces sont la jeunesse, la tradition orale et le lien associatif ; les angles morts sont le financement pluriannuel (Hippocampus a suspendu sa programmation faute de subventions), la rareté des lieux, la quasi-absence de projets structurés avec les ONG de développement et de mesure d'impact. L'accès aux langues dans l'école reste un enjeu de plaidoyer (Shime).",
   "ecosysteme_institutionnel": "État : DAC Mayotte (culture), Vice-rectorat (EAC, pôle culture et société), ARS (santé), préfecture (politique de la ville, appels à projets). Collectivités : Département de Mayotte (Musée de Mayotte, Archives, Bibliothèque départementale), communes (Mamoudzou : contrat de ville, appels à projets 2025-2026, Quartiers d'été 2026 ; Chirongui : Pôle culturel ; Koungou, Chiconi, Sada). Enseignement supérieur : Université de Mayotte / CUFR. Financeurs : Fondation de France (Solidarité Mayotte, lignes directrices 2026), AFD (agence de Mamoudzou, prêts de reconstruction), Banque des Territoires. Dispositifs : loi de refondation de Mayotte 2025, appels à projets DAC (langues régionales, JEP).",
   "acteurs": [
    {
     "nom": "Direction des affaires culturelles (DAC) de Mayotte",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Service déconcentré du ministère de la Culture à Mayotte (BP 676, Mamoudzou). Pilote l'EAC, le patrimoine, le spectacle vivant et les appels à projets locaux.",
     "pratiques_as": "A financé en 2025 le projet « Mila Zema » (10 000 € annoncés) ; appels à projets de valorisation culturelle des langues régionales (2024) et Journées européennes du patrimoine ; publie le répertoire des structures ressources EAC.",
     "point_focal": {
      "nom": "nom à confirmer (une nomination de Franck Sénant comme directeur a été relevée par Acteurs publics, date non vérifiée)",
      "fonction": "Directeur·rice des affaires culturelles",
      "email": "dac-mayotte@culture.gouv.fr",
      "telephone": "0269 63 00 48",
      "source_contact": "https://www.culture.gouv.fr/regions/dac-mayotte (consulté le 2026-11-26) ; le nom du directeur n'est pas publié sur cette page"
     },
     "site": "https://www.culture.gouv.fr/fr/regions/DAC-Mayotte/la-direction-des-affaires-culturelles-dac-de-mayotte",
     "fiabilite": "verifie",
     "sources": [
      "https://www.culture.gouv.fr/fr/regions/DAC-Mayotte/la-direction-des-affaires-culturelles-dac-de-mayotte",
      "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
      "https://acteurspublics.fr/nomination/franck-senant-nouveau-directeur-des-affaires-culturelles-de-mayotte/",
      "https://www.mayottehebdo.com/actualite/culture/mila-zema-apres-chido-lart-pour-liberer-la-parole-a-mayotte/"
     ],
     "contact_generique": {
      "adresse": "BP 676, 97600 Mamoudzou"
     },
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "scolaires",
      "jeunesse"
     ],
     "ce_quil_fait": "Service de l'État : EAC, patrimoine, spectacle vivant, appels à projets locaux ; a financé en 2025 le projet « Mila Zema » et publie le répertoire des structures ressources EAC.",
     "pertinence_etude": "Entretien 1 : cartographie des acteurs et financeurs ; direction non publiée.",
     "source_url": "https://www.culture.gouv.fr/fr/regions/DAC-Mayotte/la-direction-des-affaires-culturelles-dac-de-mayotte",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Département de Mayotte (patrimoine, archives, Bibliothèque départementale)",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Collectivité unique (département et région d'outre-mer) gestionnaire du Musée de Mayotte, des Archives départementales et de la Bibliothèque départementale.",
     "pratiques_as": "Médiation scolaire et patrimoine immatériel (mawlida shenge inscrit au PCI) ; réouverture des salles de lecture de la Bibliothèque départementale après Chido.",
     "point_focal": {
      "nom": "Latufat Abdallah Ali",
      "fonction": "Cheffe du service des publics et de la communication, Archives départementales et documentation scientifique",
      "email": "latufat.abdoulkader@cg976.fr",
      "telephone": "0269 64 97 97 / 0269 64 97 92",
      "source_contact": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
     },
     "site": "https://www.mayotte.fr",
     "fiabilite": "probable",
     "sources": [
      "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
      "https://www.mayottehebdo.com/?p=80661",
      "https://www.mayottehebdo.com/actualite/breves/les-agents-du-muma-felicites-pour-linscription-du-mawlida-shenge-au-patrimoine-culturel-immateriel/"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "patrimoine"
     ],
     "ce_quil_fait": "Collectivité unique gestionnaire du Musée de Mayotte, des Archives et de la Bibliothèque départementale.",
     "pertinence_etude": "Financeur et gardien du patrimoine ; à associer.",
     "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Musée de Mayotte (MuMa)",
     "type": "Collectivité (musée du Département)",
     "categorie": "culture",
     "description": "Musée du Département dédié à l'histoire, aux cultures et au patrimoine immatériel de Mayotte. Frappé par les eaux après Chido : 98 % du patrimoine conservé sauvé selon Mayotte Hebdo ; fonctionnement « hors les murs ».",
     "pratiques_as": "Intègre le patrimoine culturel immatériel (debaa, mbiwi, mawlida) dans son projet scientifique et culturel ; partenaire de l'exposition « Mayotte / Maore » du Mucem (2025).",
     "point_focal": {
      "nom": "Noura Maanani",
      "fonction": "Chargée de programmation et de communication",
      "email": "museedemayotte@cg976.fr",
      "telephone": "0269 64 97 45",
      "source_contact": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
     },
     "site": "https://www.culture.gouv.fr/thematiques/patrimoine-culturel-immateriel/pour-les-acteurs-de-la-sauvegarde/le-patrimoine-culturel-immateriel-en-outre-mer/galerie-de-projets-inspirants/le-pci-dans-le-projet-scientifique-et-culturel-du-musee-de-mayotte-muma",
     "fiabilite": "probable",
     "sources": [
      "https://www.mayottehebdo.com/actualite/culture/au-musee-de-mayotte-98-du-patrimoine-sous-leau-sen-est-sorti/",
      "https://www.mayottehebdo.com/actualite/numerique/muma-exister-hors-murs",
      "https://mucem.org/en/presse-exposition/mayotte/",
      "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
     ],
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "patrimoine"
     ],
     "ce_quil_fait": "Musée du Département consacré à l'histoire, aux cultures et au patrimoine immatériel ; très touché par Chido.",
     "pertinence_etude": "Invité sur la sauvegarde du patrimoine post-crise.",
     "source_url": "https://www.mayottehebdo.com/actualite/culture/au-musee-de-mayotte-98-du-patrimoine-sous-leau-sen-est-sorti/",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Pôle culturel Moussa Tchangalana (Chirongui) — scène conventionnée d'intérêt national « art, enfance, jeunesse » 2024-2027",
     "type": "Collectivité (équipement communal)",
     "categorie": "culture",
     "description": "Équipement de la commune de Chirongui (sud) : cinéma (rouvert après Chido), expositions, éducation à l'image, spectacles de jeunes danseurs ; compositeur associé (Loya).",
     "pratiques_as": "Diffusion cinématographique, éducation à l'image, médiation avec les écoles ; spectacle de jeunes danseurs « Huka 2 » (reporté).",
     "point_focal": {
      "nom": "Lisa Patin",
      "fonction": "Directrice (communiqué du ministère de la Culture, 25 juin 2024) ; la page EAC de la DAC, non datée, citait Célia Travouillon comme préfiguratrice",
      "email": "poleculturel@chirongui.yt",
      "telephone": "0269 62 18 03",
      "source_contact": "https://www.culture.gouv.fr/fr/presse/communiques-de-presse/attribution-de-l-appellation-scene-conventionnee-d-interet-national-au-pole-culturel-moussa-tchangalana-a-chirongui-a-mayotte ; contact : page EAC DAC non datée (consulté le 2026-11-26)"
     },
     "site": "https://www.mayottehebdo.com/actualite/culture/le-cinema-du-pole-culturel-rouvre-ses-portes-les-films-a-laffiche",
     "fiabilite": "verifie",
     "sources": [
      "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
      "https://www.mayottehebdo.com/actualite/culture/le-cinema-du-pole-culturel-rouvre-ses-portes-les-films-a-laffiche",
      "https://www.mayottehebdo.com/?p=73558",
      "https://www.culture.gouv.fr/fr/presse/communiques-de-presse/attribution-de-l-appellation-scene-conventionnee-d-interet-national-au-pole-culturel-moussa-tchangalana-a-chirongui-a-mayotte"
     ],
     "contact_generique": {
      "adresse": "425 avenue Saïd Vitta, 97620 Chirongui"
     },
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "cinéma/audiovisuel",
      "danse"
     ],
     "publics": [
      "jeunesse",
      "enfance"
     ],
     "ce_quil_fait": "Équipement communal de Chirongui, scène conventionnée d'intérêt national « art, enfance, jeunesse » 2024-2027 : cinéma rouvert après Chido, expositions, éducation à l'image.",
     "pertinence_etude": "Organisateur recommandé : label officiel, public jeune, sud de l'île.",
     "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Hip Hop Évolution (HHE)",
     "type": "Association",
     "categorie": "hybride",
     "description": "Association de danse hip-hop de Mayotte qui a fêté ses 20 ans en 2025-2026 avec un festival itinérant et une finale annoncée le 8 mai 2026 à Sada.",
     "pratiques_as": "Formation à la danse, dispositif de réussite scolaire, festival itinérant dans l'île ; tournées hexagonales.",
     "point_focal": {
      "nom": "Sophie Huvet",
      "fonction": "Directrice",
      "email": "sophie.huvet@hhe-mayotte.yt",
      "telephone": "0639 69 12 10",
      "source_contact": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC (page non datée) ; adresse BP 1425 Kawéni, 97600 Mamoudzou"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
      "https://www.mayottehebdo.com/actualite/culture/hip-hop-evolution-fete-ses-20-ans-au-travers-dun-festival-itinerant-aux-4-coins-de-mayotte/",
      "https://info.fr/mayotte-hip-hop-evolution-20-ans-finale-sada-2026-05/"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "danse"
     ],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "Association de danse hip-hop de Mayotte (20 ans en 2025-2026) avec festival itinérant.",
     "pertinence_etude": "Organisateur potentiel ancré chez les jeunes.",
     "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Milatsika Émergence (Festival Milatsika)",
     "type": "Festival / Association",
     "categorie": "culture",
     "description": "Festival de musiques traditionnelles et contemporaines à Chiconi ; la 20e édition est annoncée par Mayotte Hebdo. L'association sœur Hippocampus a suspendu sa programmation faute de subventions : fragilité de financement.",
     "pratiques_as": "Musiques traditionnelles et création contemporaine, programmation annuelle.",
     "point_focal": {
      "nom": "Saindou Dimassi Zidini dit Del",
      "fonction": "Directeur (Milatsika Émergence) / Président (Hippocampus)",
      "email": null,
      "telephone": null,
      "source_contact": "Coordonnées publiées sur la page « Structures ressources EAC » de la DAC Mayotte (https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC) ; adresse personnelle et mobile non reprises (consulté le 2026-11-26)"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
      "https://www.mayottehebdo.com/?p=95248",
      "https://www.mayottehebdo.com/actualite/evenement/festival-milatsika-2025-quand-le-coeur-de-locean-indien-bat-au-rythme-du-monde/",
      "https://www.mayottehebdo.com/?p=75682"
     ],
     "type_norm": "festival",
     "disciplines": [
      "musique"
     ],
     "ce_quil_fait": "Festival de musiques traditionnelles et contemporaines à Chiconi (20e édition) ; association sœur Hippocampus.",
     "pertinence_etude": "Entretien 2 : 20 ans de recul sur la précarité de financement.",
     "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Association Shime",
     "type": "Association",
     "categorie": "hybride",
     "description": "Association de Dzoumogné consacrée à la recherche linguistique, l'écriture et l'édition en shimaoré et kibushi (notice BnF).",
     "pratiques_as": "Outillage des langues, édition, concours de poésie en langues mahoraises, plaidoyer pour l'entrée des langues à l'école.",
     "point_focal": {
      "nom": "Rastami Spelo",
      "fonction": "Président",
      "email": null,
      "telephone": null,
      "source_contact": "Coordonnées publiées sur la page « Structures ressources EAC » de la DAC Mayotte (https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC) ; adresse personnelle et mobile non reprises (consulté le 2026-11-26)"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
      "https://data.bnf.fr/16625963/association_shime_dzoumogne__mayotte/fr.pdf",
      "https://www.mayottehebdo.com/?p=78918",
      "https://www.mayottehebdo.com/?p=42081"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "littérature/oralité"
     ],
     "ce_quil_fait": "Association de Dzoumogné pour la recherche, l'écriture et l'édition en shimaoré et kibushi.",
     "pertinence_etude": "Entretien 1 : enjeu transversal des langues.",
     "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Université de Mayotte / CUFR (pôle culture)",
     "type": "Université/Laboratoire",
     "categorie": "recherche",
     "description": "Établissement d'enseignement supérieur de Mayotte (président en 2025 : Abal Kassim Cheik Ahamed d'après France Universités/Outremers 360). Accueille résidences (compagnie Soazara) et programmation musicale (Hippocampus) ; propose un DU sur les langues et cultures mahoraises (maquette 2026-2027).",
     "pratiques_as": "Politique culturelle universitaire, résidences d'écriture, programmation musicale, formation aux langues et cultures mahoraises.",
     "point_focal": {
      "nom": "Jean-Louis Rose",
      "fonction": "Responsable du pôle culture",
      "email": "jeanlouis.rose@univ-mayotte.fr",
      "telephone": "0639 69 62 39",
      "source_contact": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC ; le site officiel et des documents 2025-2026 emploient désormais « Université de Mayotte » (ex-CUFR) : intitulé à reconfirmer (consulté le 2026-11-26)"
     },
     "site": "https://www.univ-mayotte.fr",
     "fiabilite": "probable",
     "sources": [
      "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
      "https://franceuniversites.fr/wp-content/uploads/2025/03/News-Tank-Education-Recherche-Universite-de-Mayotte_-Continuite-et-qualite-de-la-formation-les-priorites-dA.-K.-Cheik-Ahamed.pdf",
      "https://outremers360.com/bassin-indien-appli/abal-kassim-cheik-ahamed-president-de-luniversite-de-mayotte-recoit-le-titre-de-docteur-honoris-causa-a-dakar"
     ],
     "type_norm": "université / recherche",
     "disciplines": [
      "patrimoine"
     ],
     "publics": [
      "étudiants"
     ],
     "ce_quil_fait": "Université de Mayotte (ex-CUFR) avec un pôle culture et résidences d'artistes.",
     "pertinence_etude": "Entretien 3 et organisateur potentiel (salles, neutralité) ; nom à reconfirmer.",
     "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "El-Had Dalane / projet « Mila Zema »",
     "type": "Artiste / Collectif d'artistes",
     "categorie": "hybride",
     "description": "Musicien et groupe El-Had Dalane, porteurs en 2025 d'ateliers « La culture au service du bien-être » après Chido (écriture, chant, percussions, MAO, arts plastiques ; Utende, art oratoire).",
     "pratiques_as": "Ateliers post-cyclone à Bandraboua, Chiconi, Pamandzi, Passamaïnty (≈ 50 participants par session), restitution et volet santé/bien-être prévus en octobre 2025 ; soutien DAC, ARS en appui, Fondation de France sollicitée.",
     "point_focal": {
      "nom": "El-Had",
      "fonction": "Musicien, porteur du projet",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.mayottehebdo.com/actualite/culture/mila-zema-apres-chido-lart-pour-liberer-la-parole-a-mayotte/"
     },
     "site": null,
     "fiabilite": "verifie",
     "sources": [
      "https://www.mayottehebdo.com/actualite/culture/mila-zema-apres-chido-lart-pour-liberer-la-parole-a-mayotte/"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "musique"
     ],
     "publics": [
      "personnes sinistrées"
     ],
     "ce_quil_fait": "Musicien et groupe El-Had Dalane : ateliers « La culture au service du bien-être » après Chido, financés par la DAC (Mila Zema).",
     "pertinence_etude": "Retour d'expérience A&S post-crise.",
     "source_url": "https://www.mayottehebdo.com/actualite/culture/mila-zema-apres-chido-lart-pour-liberer-la-parole-a-mayotte/",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Agence régionale de santé (ARS) Mayotte",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Autorité sanitaire ; gère la crise de l'eau et la santé mentale post-Chido.",
     "pratiques_as": "A proposé d'ajouter une dimension bien-être à Mila Zema et mis en relation avec des professionnels (sans financement direct) : porte d'entrée culture-santé.",
     "point_focal": {
      "nom": null,
      "fonction": "Chargé·e de prévention / promotion de la santé (à identifier)",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.mayotte.ars.sante.fr",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.mayottehebdo.com/actualite/culture/mila-zema-apres-chido-lart-pour-liberer-la-parole-a-mayotte/",
      "https://www.mayotte.ars.sante.fr/media/160934/download"
     ],
     "type_norm": "institution publique",
     "disciplines": [],
     "publics": [
      "patients"
     ],
     "ce_quil_fait": "Autorité sanitaire gérant la santé mentale post-Chido.",
     "pertinence_etude": "Passerelle art-santé ; à confirmer.",
     "source_url": "https://www.mayottehebdo.com/actualite/culture/mila-zema-apres-chido-lart-pour-liberer-la-parole-a-mayotte/",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Fondation de France — programme Solidarité Mayotte",
     "type": "Fondation",
     "categorie": "financeur",
     "description": "Fonds ouvert après Chido (environ 40 M€ collectés un mois après selon Carenews) ; lignes directrices 2026 publiées ; Mayotte Hebdo : à 2 ans de Chido, la Fondation veut financer « les acteurs structurants du territoire ».",
     "pratiques_as": "Financement de l'accès à l'eau, de la reconstruction durable et du soutien aux associations ; culture non prioritaire à ce jour mais éligible via cohésion/soutien psychosocial (à vérifier dans les lignes directrices 2026).",
     "point_focal": {
      "nom": null,
      "fonction": "Responsable du programme (nom non relevé)",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://fondationdefrance.org",
     "fiabilite": "probable",
     "sources": [
      "https://fondationdefrance.org/images/pdf/2025/Solidarite-Mayote_LIGNES_DIRECTRICES_2026.pdf",
      "https://fondationdefrance.org/images/pdf/2025/Bilan_Solidarit%C3%A9_Mayotte_1_An.pdf",
      "https://www.mayottehebdo.com/?p=95824"
     ],
     "type_norm": "institution publique",
     "disciplines": [],
     "ce_quil_fait": "Fondation (programme Solidarité Mayotte) mobilisée après Chido.",
     "pertinence_etude": "Cofinanceur philanthropique possible.",
     "source_url": "https://fondationdefrance.org/images/pdf/2025/Solidarite-Mayote_LIGNES_DIRECTRICES_2026.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Agence AFD de Mayotte (Mamoudzou)",
     "type": "Financeur / Entreprise publique",
     "categorie": "financeur",
     "description": "Agence locale du groupe AFD ; plaquette « AFD Mayotte » d'octobre 2025 ; prêt structurant de 15 M€ à la commune de Koungou pour la reconstruction post-cyclone.",
     "pratiques_as": "Financement de la reconstruction, de l'eau et de la protection des écosystèmes côtiers ; interlocuteur naturel du Fonds Metis.",
     "point_focal": {
      "nom": null,
      "fonction": "Directeur·rice d'agence (nom non confirmé)",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.afd.fr",
     "fiabilite": "probable",
     "sources": [
      "https://www.afd.fr/sites/default/files/2025-10/plaquette-afd-mayotte_web.pdf",
      "https://www.mayottehebdo.com/actualite/breves/lafd-et-la-commune-de-koungou-sengagent-pour-la-reconstruction-post-cyclone-signature-dun-pret-structurant-de-15-me/"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "ce_quil_fait": "Agence locale de l'AFD ; prêt de 15 M€ à Koungou pour la reconstruction.",
     "pertinence_etude": "Relais local du commanditaire.",
     "source_url": "https://www.afd.fr/sites/default/files/2025-10/plaquette-afd-mayotte_web.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Commune de Mamoudzou — Politique de la ville",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Chef-lieu (≈ 94 600 habitants en 2026) ; pilote le contrat de ville avec appels à projets annuels 2025 et 2026 et l'appel « Quartiers d'été 2026 ».",
     "pratiques_as": "Cofinance des actions de cohésion sociale en quartiers prioritaires (culture, jeunesse, été) ; porte d'entrée pour les projets A&S de proximité.",
     "point_focal": {
      "nom": null,
      "fonction": "Service Politique de la ville (contact via les AAP)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.mamoudzou.yt/app/uploads/2026/03/CDV-AAP_Mamoudzou_2026.pdf"
     },
     "site": "https://www.mamoudzou.yt",
     "fiabilite": "probable",
     "sources": [
      "https://www.mamoudzou.yt/app/uploads/2026/03/CDV-AAP_Mamoudzou_2026.pdf",
      "https://www.mamoudzou.yt/app/uploads/2025/04/CDV-AAP_Mamoudzou_2025.pdf",
      "https://www.mamoudzou.yt/app/uploads/2026/06/AAP-Quartiers-dete-2026.pdf"
     ],
     "type_norm": "collectivité",
     "disciplines": [],
     "publics": [
      "quartiers prioritaires"
     ],
     "ce_quil_fait": "Chef-lieu : contrat de ville avec appels à projets 2025-2026 et « Quartiers d'été 2026 ».",
     "pertinence_etude": "Financement en quartiers prioritaires.",
     "source_url": "https://www.mamoudzou.yt/app/uploads/2026/03/CDV-AAP_Mamoudzou_2026.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Agence régionale du livre et de la lecture (ARLL) Mayotte",
     "type": "Association",
     "categorie": "hybride",
     "description": "Agence de coordination du livre et de la lecture, active contre l'illettrisme.",
     "pratiques_as": "Animations de lecture, accompagnement des bibliothèques, lutte contre l'illettrisme.",
     "point_focal": {
      "nom": "Juliet Vathelet",
      "fonction": "Directrice",
      "email": "info@arll-mayotte.yt",
      "telephone": "0639 04 16 68",
      "source_contact": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
     ],
     "type_norm": "réseau / fédération",
     "disciplines": [
      "littérature/oralité"
     ],
     "publics": [
      "adultes en illettrisme"
     ],
     "ce_quil_fait": "Agence de coordination du livre et de la lecture, active contre l'illettrisme.",
     "pertinence_etude": "Relais pour oralité et lecture.",
     "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Cinémusafiri",
     "type": "Association",
     "categorie": "culture",
     "description": "Cinéma itinérant et éducation à l'image ; produit Mondze.TV.",
     "pratiques_as": "Programmation itinérante, éducation à l'image auprès des jeunes.",
     "point_focal": {
      "nom": "Anthony Boche",
      "fonction": "Directeur",
      "email": "cinemusafiri@gmail.com",
      "telephone": "0639 66 37 40",
      "source_contact": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "cinéma/audiovisuel"
     ],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "Cinéma itinérant et éducation à l'image ; produit Mondze.TV.",
     "pertinence_etude": "Invité : médiation image hors les murs.",
     "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Compagnie Kazyadance",
     "type": "Collectif d'artistes",
     "categorie": "culture",
     "description": "Compagnie et école de danse ; résidences et laboratoire chorégraphique.",
     "pratiques_as": "Formation à la danse, résidences, travail avec les jeunes.",
     "point_focal": {
      "nom": "Djodjo Kazadi",
      "fonction": "Directeur artistique",
      "email": "kazyadance@gmail.com",
      "telephone": "0639 60 18 50 / 0639 69 44 91",
      "source_contact": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "danse"
     ],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "Compagnie et école de danse ; résidences et laboratoire chorégraphique.",
     "pertinence_etude": "Invité côté danse contemporaine.",
     "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "CEMÉA Mayotte",
     "type": "Association (éducation populaire)",
     "categorie": "hybride",
     "description": "Association d'éducation populaire, formation d'animateurs ; conte et image.",
     "pratiques_as": "Éducation populaire, conte, éducation à l'image.",
     "point_focal": {
      "nom": "Archimède Said",
      "fonction": "Directeur",
      "email": "direction.cemeamayotte@cemea.asso.fr",
      "telephone": "0269 61 13 75",
      "source_contact": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
     ],
     "type_norm": "réseau / fédération",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "Association d'éducation populaire : formation d'animateurs, conte et image.",
     "pertinence_etude": "Relais de terrain éducation populaire.",
     "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Vice-rectorat de Mayotte (EAC, pôle culture et société)",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Éducation nationale à Mayotte ; 115 000 élèves repris en classe dans des conditions dégradées après Chido ; 40 % des écoles détruites ou endommagées.",
     "pratiques_as": "Référents arts et culture 1er et 2d degré, chargés de mission cinéma et théâtre, IA-IPR pôle culture et société.",
     "point_focal": {
      "nom": "Jean-Maurice Soldan",
      "fonction": "IA-IPR, pôle culture et société",
      "email": "jean-maurice.soldan@ac-mayotte.fr",
      "telephone": null,
      "source_contact": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
     },
     "site": "https://www.ac-mayotte.fr",
     "fiabilite": "probable",
     "sources": [
      "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
      "https://www.unicef.fr/wp-content/uploads/2025/12/2025-11-GRANDIR-A-MAYOTTE-WEB-planche.pdf"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "scolaires"
     ],
     "ce_quil_fait": "Éducation nationale : EAC, pôle culture et société ; 40 % des écoles touchées par Chido.",
     "pertinence_etude": "Relais scolaire ; contexte dégradé.",
     "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Association des Naturalistes, environnement et patrimoine de Mayotte (Naturalistes)",
     "type": "Association",
     "categorie": "developpement",
     "description": "Association de médiation sur le patrimoine naturel.",
     "pratiques_as": "Rallyes scolaires, circuits, sensibilisation environnement.",
     "point_focal": {
      "nom": "Élisabeth Chowanski",
      "fonction": "Directrice",
      "email": "animation@naturmay.org",
      "telephone": "0269 63 04 81 / 0639 69 15 21",
      "source_contact": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "patrimoine"
     ],
     "ce_quil_fait": "Association de médiation sur le patrimoine naturel.",
     "pertinence_etude": "Invité sur nature et patrimoine.",
     "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Musique à Mayotte (école de musique associative)",
     "type": "Association",
     "categorie": "association",
     "description": "Association loi 1901 créée en juillet 1998, siège à Mamoudzou et antenne à Petite-Terre (2014) ; plus de 330 adhérents, surtout de moins de 15 ans.",
     "pratiques_as": "Convention avec la DAC depuis 2017 visant les publics sans accès à la musique ; classes à option musique, atelier de lutherie, partenariat avec Démos.",
     "type_norm": "association / collectif",
     "disciplines": [
      "musique"
     ],
     "publics": [
      "jeunesse",
      "publics éloignés"
     ],
     "ce_quil_fait": "École de musique associative de Mamoudzou, qui vise la démocratisation de l'enseignement artistique pour les enfants et les publics éloignés.",
     "pertinence_etude": "Acteur historique de l'enseignement artistique avec une démarche d'accès élargi ; témoin possible pour l'entretien 2.",
     "site": "https://www.mayottehebdo.com/actualite/culture/vingt-cinq-ans-decole-de-musique-a-mayotte/",
     "source_url": "https://www.mayottehebdo.com/actualite/culture/vingt-cinq-ans-decole-de-musique-a-mayotte/",
     "fiabilite": "probable",
     "point_focal": null,
     "sources": [
      "https://www.mayottehebdo.com/actualite/culture/vingt-cinq-ans-decole-de-musique-a-mayotte/"
     ],
     "fiabilite_enrichissement": "probable",
     "ajout_passe3": true
    },
    {
     "nom": "Mayotte la 1ère (France Télévisions)",
     "type": "Média",
     "categorie": "média",
     "description": "Rédaction régionale du service public (rubrique culture sur la1ere.franceinfo.fr).",
     "pratiques_as": "Couverture de la scène culturelle locale (non détaillée ici).",
     "type_norm": "média",
     "disciplines": [
      "cinéma/audiovisuel"
     ],
     "publics": null,
     "ce_quil_fait": "Média régional de service public couvrant culture et société à Mayotte.",
     "pertinence_etude": "Relais de diffusion des résultats de l'étude ; implication à confirmer.",
     "site": "https://la1ere.franceinfo.fr/culture?r=mayotte",
     "source_url": "https://la1ere.franceinfo.fr/culture?r=mayotte",
     "fiabilite": "a_confirmer",
     "point_focal": null,
     "sources": [
      "https://la1ere.franceinfo.fr/culture?r=mayotte"
     ],
     "fiabilite_enrichissement": "a_confirmer",
     "ajout_passe3": true
    }
   ],
   "pratiques": [
    "Ateliers artistiques post-traumatiques et bien-être : « Mila Zema » (écriture, chant, percussions, MAO) à Bandraboua, Chiconi, Pamandzi, Passamaïnty en 2025.",
    "Danse hip-hop et réussite scolaire : dispositif de Hip Hop Évolution, festival itinérant dans l'île.",
    "Éducation à l'image itinérante : Cinémusafiri, cinéma du Pôle culturel de Chirongui.",
    "Patrimoine immatériel et médiation scolaire : MuMa, debaa, mbiwi, mawlida shenge.",
    "Valorisation des langues : édition et recherche (Shime), concours de poésie en langues mahoraises, DU universitaire.",
    "Livre et lecture contre l'illettrisme : ARLL, bibliothèques.",
    "Théâtre, conte et patrimoine oral : Ari'Art, Stratagème.",
    "Résidences d'écriture à l'université (compagnie Soazara, Jean-Luc Raharimanana)."
   ],
   "difficultes": [
    "Subventions annuelles incertaines, programmations suspendues (Hippocampus).",
    "Dégâts de Chido sur les équipements et collections (MuMa hors les murs).",
    "Peu de lieux de diffusion et d'ateliers ; insularité et mobilité limitées.",
    "Collectivités aux finances tendues ; certaines intercommunalités ont refusé de soutenir Mila Zema faute de moyens.",
    "Faible structuration professionnelle et formation des artistes à la médiation et au développement.",
    "Plurilinguisme non reconnu à l'école ; barrières de langue avec les bailleurs.",
    "Rotation des agents de l'État et turn-over local.",
    "Publics en situation de grande précarité (eau, logement, sans-papiers) peu captés par les dispositifs."
   ],
   "conditions_developpement": [
    "Financement pluriannuel et cofinancements DAC / ARS / Fondation de France / AFD.",
    "Ancrage dans les communes et la politique de la ville.",
    "Médiation en shimaoré et kibushi, avec artistes locaux.",
    "Articulation avec la reconstruction (écoles, quartiers) et l'eau.",
    "Formation des artistes et ONG à l'ingénierie A&S.",
    "Appui de l'université pour l'évaluation et la recherche.",
    "Usage de lieux fixes et de formes itinérantes."
   ],
   "politiques_financements": [
    {
     "nom": "Fondation de France — Solidarité Mayotte",
     "description": "Fonds post-Chido (eau, reconstruction durable, soutien aux associations) ; lignes directrices 2026.",
     "url": "https://fondationdefrance.org/images/pdf/2025/Solidarite-Mayote_LIGNES_DIRECTRICES_2026.pdf"
    },
    {
     "nom": "DAC Mayotte — appel à projets valorisation culturelle des langues régionales",
     "description": "Appel 2024 ; financement de projets de valorisation des langues de Mayotte.",
     "url": "https://www.culture.gouv.fr/catalogue-des-demarches-et-subventions/appels-a-projets-candidatures/valorisation-des-langues-regionales-de-mayotte"
    },
    {
     "nom": "Contrat de ville de Mamoudzou — appels à projets 2025, 2026 ; Quartiers d'été 2026",
     "description": "Financement d'actions de cohésion sociale en quartiers prioritaires.",
     "url": "https://www.mamoudzou.yt/app/uploads/2026/03/CDV-AAP_Mamoudzou_2026.pdf"
    },
    {
     "nom": "Loi n° 2025-797 de programmation pour la refondation de Mayotte",
     "description": "Cadre de la reconstruction et du rattrapage.",
     "url": "https://www.fhf.fr/sites/default/files/2025-08/LOI%20n%C2%B0%202025-797%20du%2011%20ao%C3%BBt%202025%20de%20programmation%20pour%20la%20refondation%20de%20Mayotte%20%281%29_0.pdf"
    },
    {
     "nom": "AFD — agence de Mayotte",
     "description": "Prêts de reconstruction (Koungou 15 M€) ; plaquette AFD Mayotte 2025.",
     "url": "https://www.afd.fr/sites/default/files/2025-10/plaquette-afd-mayotte_web.pdf"
    },
    {
     "nom": "DAC — Journées européennes du patrimoine Mayotte",
     "description": "Appel à projets patrimoine.",
     "url": "https://www.culture.gouv.fr/catalogue-des-demarches-et-subventions/appels-a-projets-candidatures/journees-europeennes-du-patrimoine-mayotte"
    }
   ],
   "precedents_metis": [],
   "bibliographie": [
    {
     "ref": "UNICEF France, « Grandir à Mayotte : la situation des droits de l'enfant après Chido », novembre 2025.",
     "url": "https://www.unicef.fr/wp-content/uploads/2025/12/2025-11-GRANDIR-A-MAYOTTE-WEB-planche.pdf",
     "type": "rapport"
    },
    {
     "ref": "Fondation pour le Logement, rapport « Mayotte, un an après Chido » (72 p.), décembre 2025 (titre exact à confirmer).",
     "url": "https://www.fondationpourlelogement.fr/wp-content/uploads/2025/12/final-4dec-mayotte-1anapre-schido-72pages.pdf",
     "type": "rapport"
    },
    {
     "ref": "INSEE, « L'essentiel sur… Mayotte », 2026.",
     "url": "https://www.insee.fr/fr/statistiques/4632225",
     "type": "web"
    },
    {
     "ref": "INSEE, « Au 1er janvier 2026, la population à Mayotte est de 323 153 habitants », communiqué, 2026.",
     "url": "https://www.insee.fr/fr/information/9022279",
     "type": "web"
    },
    {
     "ref": "INSEE, « Les inégalités de niveau de vie se sont creusées : revenus et pauvreté à Mayotte en 2018 ».",
     "url": "https://www.insee.fr/fr/statistiques/4622454",
     "type": "rapport"
    },
    {
     "ref": "Human Rights Watch, « France : de nombreux enfants à Mayotte privés d'éducation », 19 juin 2025.",
     "url": "https://www.hrw.org/fr/news/2025/06/19/france-de-nombreux-enfants-a-mayotte-prives-deducation",
     "type": "rapport"
    },
    {
     "ref": "Loi n° 2025-797 du 11 août 2025 de programmation pour la refondation de Mayotte.",
     "url": "https://www.fhf.fr/sites/default/files/2025-08/LOI%20n%C2%B0%202025-797%20du%2011%20ao%C3%BBt%202025%20de%20programmation%20pour%20la%20refondation%20de%20Mayotte%20%281%29_0.pdf",
     "type": "rapport"
    },
    {
     "ref": "Mayotte Hebdo, « Mayotte, symbole d'un rattrapage qui n'a pas eu lieu selon le Sénat ».",
     "url": "https://www.mayottehebdo.com/actualite/societe/mayotte-symbole-dun-rattrapage-qui-na-pas-eu-lieu-selon-le-senat/",
     "type": "article"
    },
    {
     "ref": "Fondation de France, « Solidarité Mayotte : un an » (bilan), 2025 ; lignes directrices 2026.",
     "url": "https://fondationdefrance.org/images/pdf/2025/Bilan_Solidarit%C3%A9_Mayotte_1_An.pdf",
     "type": "rapport"
    },
    {
     "ref": "AFD, plaquette « AFD Mayotte », octobre 2025.",
     "url": "https://www.afd.fr/sites/default/files/2025-10/plaquette-afd-mayotte_web.pdf",
     "type": "rapport"
    },
    {
     "ref": "Mayotte Hebdo, « Mila Zema : après Chido, l'art pour libérer la parole à Mayotte », 2025.",
     "url": "https://www.mayottehebdo.com/actualite/culture/mila-zema-apres-chido-lart-pour-liberer-la-parole-a-mayotte/",
     "type": "article"
    },
    {
     "ref": "Mayotte Hebdo, « Au musée de Mayotte, 98 % du patrimoine sous l'eau s'en est sorti », 2025.",
     "url": "https://www.mayottehebdo.com/actualite/culture/au-musee-de-mayotte-98-du-patrimoine-sous-leau-sen-est-sorti/",
     "type": "article"
    },
    {
     "ref": "Ministère de la Culture, « Le PCI dans le projet scientifique et culturel du Musée de Mayotte (MuMA) ».",
     "url": "https://www.culture.gouv.fr/thematiques/patrimoine-culturel-immateriel/pour-les-acteurs-de-la-sauvegarde/le-patrimoine-culturel-immateriel-en-outre-mer/galerie-de-projets-inspirants/le-pci-dans-le-projet-scientifique-et-culturel-du-musee-de-mayotte-muma",
     "type": "web"
    },
    {
     "ref": "Mucem, exposition « Mayotte / Maore », communiqué de presse, 2025.",
     "url": "https://mucem.org/en/presse-exposition/mayotte/",
     "type": "web"
    },
    {
     "ref": "Mayotte Hebdo, « Le rectorat doit ouvrir les portes de l'école à nos langues régionales » (entretien, langues shimaoré et kibushi).",
     "url": "https://www.mayottehebdo.com/actualite/patrimoine/le-rectorat-doit-ouvrir-les-portes-de-lecole-a-nos-langues-regionales",
     "type": "article"
    }
   ],
   "itw_strategiques": [
    {
     "nom": "Rastami Spelo",
     "profil": "expert local",
     "fonction": "Président, association Shime",
     "pourquoi": "Apporte l'expertise des langues shimaoré et kibushi, enjeu transversal de tout dispositif A&S à Mayotte.",
     "contact": "Coordonnées sur la page « Structures ressources EAC » de la DAC Mayotte (non reprises ici : adresse personnelle)",
     "source": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
    },
    {
     "nom": "Saindou Dimassi Zidini dit Del",
     "profil": "acteur de long cours",
     "fonction": "Directeur, Milatsika Émergence ; président, Hippocampus",
     "pourquoi": "Vingt ans de festival, lecture de la précarité de financement et de l'impact post-Chido sur la scène locale.",
     "contact": "Coordonnées sur la page « Structures ressources EAC » de la DAC Mayotte (non reprises ici : adresse personnelle)",
     "source": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
    },
    {
     "nom": "Jean-Louis Rose",
     "profil": "universitaire",
     "fonction": "Responsable du pôle culture, CUFR / Université de Mayotte",
     "pourquoi": "Relais pour la recherche, l'évaluation et les ateliers universitaires (fonction publiée sur page DAC non datée : à confirmer).",
     "contact": "jeanlouis.rose@univ-mayotte.fr (publié sur la page EAC de la DAC)",
     "source": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC"
    }
   ]
  },
  "entites_a_convier": [
   {
    "nom": "Pôle culturel Moussa Tchangalana (Chirongui)",
    "type": "Collectivité",
    "role_atelier": "organisateur_potentiel",
    "justification": "Équipement culturel public (cinéma, expositions) avec préfiguratrice identifiée, relié au réseau scolaire du sud.",
    "contact": "Lisa Patin, directrice (ministère de la Culture, 25/06/2024) ; poleculturel@chirongui.yt ; 0269 62 18 03 (page EAC DAC, non datée)",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "cinéma/audiovisuel",
     "danse"
    ],
    "publics": [
     "jeunesse",
     "enfance"
    ],
    "ce_quil_fait": "Équipement communal de Chirongui, scène conventionnée d'intérêt national « art, enfance, jeunesse » 2024-2027 : cinéma rouvert après Chido, expositions, éducation à l'image.",
    "pertinence_etude": "Organisateur recommandé : label officiel, public jeune, sud de l'île.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Université de Mayotte / CUFR",
    "type": "Université/Laboratoire",
    "role_atelier": "organisateur_potentiel",
    "justification": "Salles, neutralité académique, pôle culture et résidences d'artistes.",
    "contact": "Jean-Louis Rose, responsable du pôle culture, CUFR (page EAC DAC, non datée) ; jeanlouis.rose@univ-mayotte.fr ; 0639 69 62 39",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "université / recherche",
    "disciplines": [
     "patrimoine"
    ],
    "publics": [
     "étudiants"
    ],
    "ce_quil_fait": "Université de Mayotte (ex-CUFR) avec un pôle culture et résidences d'artistes.",
    "pertinence_etude": "Entretien 3 et organisateur potentiel (salles, neutralité) ; nom à reconfirmer.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Hip Hop Évolution",
    "type": "Association",
    "role_atelier": "organisateur_potentiel",
    "justification": "Réseau de jeunes et festival itinérant, 20 ans d'expérience, capacité logistique.",
    "contact": "Sophie Huvet, directrice ; sophie.huvet@hhe-mayotte.yt ; 0639 69 12 10 (page EAC DAC, non datée) ; BP 1425 Kawéni",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "association / collectif",
    "disciplines": [
     "danse"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Association de danse hip-hop de Mayotte (20 ans en 2025-2026) avec festival itinérant.",
    "pertinence_etude": "Organisateur potentiel ancré chez les jeunes.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Musée de Mayotte (MuMa)",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Patrimoine immatériel (debaa, mbiwi) et médiation scolaire.",
    "contact": "museedemayotte@cg976.fr / 0269 64 97 45",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Musée du Département consacré à l'histoire, aux cultures et au patrimoine immatériel ; très touché par Chido.",
    "pertinence_etude": "Invité sur la sauvegarde du patrimoine post-crise.",
    "source_url": "https://www.mayottehebdo.com/actualite/culture/au-musee-de-mayotte-98-du-patrimoine-sous-leau-sen-est-sorti/",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Archives départementales (Département de Mayotte)",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Médiation et publics scolaires.",
    "contact": "0269 64 97 97",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "scolaires",
     "jeunesse"
    ],
    "ce_quil_fait": "Service de l'État : EAC, patrimoine, spectacle vivant, appels à projets locaux ; a financé en 2025 le projet « Mila Zema » et publie le répertoire des structures ressources EAC.",
    "pertinence_etude": "Entretien 1 : cartographie des acteurs et financeurs ; direction non publiée.",
    "source_url": "https://www.culture.gouv.fr/fr/regions/DAC-Mayotte/la-direction-des-affaires-culturelles-dac-de-mayotte",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Milatsika Émergence / Hippocampus",
    "type": "Festival",
    "role_atelier": "invite",
    "justification": "Musiques traditionnelles et contemporaines.",
    "contact": "zid.del@hotmail.com",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "festival",
    "disciplines": [
     "musique"
    ],
    "ce_quil_fait": "Festival de musiques traditionnelles et contemporaines à Chiconi (20e édition) ; association sœur Hippocampus.",
    "pertinence_etude": "Entretien 2 : 20 ans de recul sur la précarité de financement.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Association Shime",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Langues shimaoré et kibushi.",
    "contact": "spelo.rastami@gmail.com",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "association / collectif",
    "disciplines": [
     "littérature/oralité"
    ],
    "ce_quil_fait": "Association de Dzoumogné pour la recherche, l'écriture et l'édition en shimaoré et kibushi.",
    "pertinence_etude": "Entretien 1 : enjeu transversal des langues.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "El-Had Dalane (Mila Zema)",
    "type": "Collectif d'artistes",
    "role_atelier": "invite",
    "justification": "Retour d'expérience arts et bien-être post-Chido.",
    "contact": null,
    "url": "https://www.mayottehebdo.com/actualite/culture/mila-zema-apres-chido-lart-pour-liberer-la-parole-a-mayotte/",
    "type_norm": "association / collectif",
    "disciplines": [
     "musique"
    ],
    "publics": [
     "personnes sinistrées"
    ],
    "ce_quil_fait": "Musicien et groupe El-Had Dalane : ateliers « La culture au service du bien-être » après Chido, financés par la DAC (Mila Zema).",
    "pertinence_etude": "Retour d'expérience A&S post-crise.",
    "source_url": "https://www.mayottehebdo.com/actualite/culture/mila-zema-apres-chido-lart-pour-liberer-la-parole-a-mayotte/",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "DAC Mayotte",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Tutelle culture de l'État, financeur de projets.",
    "contact": "dac-mayotte@culture.gouv.fr",
    "url": "https://www.culture.gouv.fr/Regions/Dac-Mayotte/Nous-contacter",
    "type_norm": "réseau / fédération",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Association d'éducation populaire : formation d'animateurs, conte et image.",
    "pertinence_etude": "Relais de terrain éducation populaire.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Vice-rectorat de Mayotte (EAC)",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Entrée école/EAC.",
    "contact": "jean-maurice.soldan@ac-mayotte.fr",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "scolaires"
    ],
    "ce_quil_fait": "Éducation nationale : EAC, pôle culture et société ; 40 % des écoles touchées par Chido.",
    "pertinence_etude": "Relais scolaire ; contexte dégradé.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "ARS Mayotte",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Culture-santé, bien-être post-Chido.",
    "contact": null,
    "url": "https://www.mayotte.ars.sante.fr",
    "type_norm": "réseau / fédération",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Association d'éducation populaire : formation d'animateurs, conte et image.",
    "pertinence_etude": "Relais de terrain éducation populaire.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Fondation de France (Solidarité Mayotte)",
    "type": "Fondation",
    "role_atelier": "invite",
    "justification": "Financeur post-Chido.",
    "contact": null,
    "url": "https://fondationdefrance.org",
    "type_norm": "institution publique",
    "disciplines": [],
    "ce_quil_fait": "Fondation (programme Solidarité Mayotte) mobilisée après Chido.",
    "pertinence_etude": "Cofinanceur philanthropique possible.",
    "source_url": "https://fondationdefrance.org/images/pdf/2025/Solidarite-Mayote_LIGNES_DIRECTRICES_2026.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Agence AFD de Mayotte",
    "type": "Financeur",
    "role_atelier": "invite",
    "justification": "Partenaire territorial de Metis.",
    "contact": null,
    "url": "https://www.afd.fr/sites/default/files/2025-10/plaquette-afd-mayotte_web.pdf",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "ce_quil_fait": "Agence locale de l'AFD ; prêt de 15 M€ à Koungou pour la reconstruction.",
    "pertinence_etude": "Relais local du commanditaire.",
    "source_url": "https://www.afd.fr/sites/default/files/2025-10/plaquette-afd-mayotte_web.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Ville de Mamoudzou (Politique de la ville)",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Contrat de ville et appels à projets 2025-2026.",
    "contact": null,
    "url": "https://www.mamoudzou.yt/app/uploads/2026/03/CDV-AAP_Mamoudzou_2026.pdf",
    "type_norm": "collectivité",
    "disciplines": [],
    "publics": [
     "quartiers prioritaires"
    ],
    "ce_quil_fait": "Chef-lieu : contrat de ville avec appels à projets 2025-2026 et « Quartiers d'été 2026 ».",
    "pertinence_etude": "Financement en quartiers prioritaires.",
    "source_url": "https://www.mamoudzou.yt/app/uploads/2026/03/CDV-AAP_Mamoudzou_2026.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Commune de Koungou",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Commune du nord, prêt AFD 15 M€, quartiers prioritaires.",
    "contact": null,
    "url": "https://www.mayottehebdo.com/actualite/breves/lafd-et-la-commune-de-koungou-sengagent-pour-la-reconstruction-post-cyclone-signature-dun-pret-structurant-de-15-me/",
    "type_norm": "collectivité",
    "disciplines": [],
    "publics": [
     "quartiers prioritaires"
    ],
    "ce_quil_fait": "Chef-lieu : contrat de ville avec appels à projets 2025-2026 et « Quartiers d'été 2026 ».",
    "pertinence_etude": "Financement en quartiers prioritaires.",
    "source_url": "https://www.mamoudzou.yt/app/uploads/2026/03/CDV-AAP_Mamoudzou_2026.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "ARLL Mayotte",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Livre, lecture, illettrisme.",
    "contact": "info@arll-mayotte.yt",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "réseau / fédération",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Association d'éducation populaire : formation d'animateurs, conte et image.",
    "pertinence_etude": "Relais de terrain éducation populaire.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Cinémusafiri",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Éducation à l'image itinérante.",
    "contact": "cinemusafiri@gmail.com",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "association / collectif",
    "disciplines": [
     "cinéma/audiovisuel"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Cinéma itinérant et éducation à l'image ; produit Mondze.TV.",
    "pertinence_etude": "Invité : médiation image hors les murs.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Compagnie Kazyadance",
    "type": "Collectif d'artistes",
    "role_atelier": "invite",
    "justification": "Danse, jeunes.",
    "contact": "kazyadance@gmail.com",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "association / collectif",
    "disciplines": [
     "danse"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Compagnie et école de danse ; résidences et laboratoire chorégraphique.",
    "pertinence_etude": "Invité côté danse contemporaine.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Compagnie Stratagème",
    "type": "Collectif d'artistes",
    "role_atelier": "invite",
    "justification": "Théâtre, marionnettes, ateliers.",
    "contact": "compagnie.stratageme@gmail.com",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "association / collectif",
    "disciplines": [
     "danse"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Compagnie et école de danse ; résidences et laboratoire chorégraphique.",
    "pertinence_etude": "Invité côté danse contemporaine.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Compagnie Ari'Art",
    "type": "Collectif d'artistes",
    "role_atelier": "invite",
    "justification": "Théâtre, contes et patrimoine oral.",
    "contact": "cie.ariart.theatre@gmail.com",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "association / collectif",
    "disciplines": [
     "danse"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Compagnie et école de danse ; résidences et laboratoire chorégraphique.",
    "pertinence_etude": "Invité côté danse contemporaine.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "CEMÉA Mayotte",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Éducation populaire.",
    "contact": "direction.cemeamayotte@cemea.asso.fr",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "réseau / fédération",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Association d'éducation populaire : formation d'animateurs, conte et image.",
    "pertinence_etude": "Relais de terrain éducation populaire.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Association Musique à Mayotte",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "École de musique et valorisation du patrimoine musical.",
    "contact": "musiqueamayotte@wanadoo.fr",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "association / collectif",
    "disciplines": [
     "littérature/oralité"
    ],
    "ce_quil_fait": "Association de Dzoumogné pour la recherche, l'écriture et l'édition en shimaoré et kibushi.",
    "pertinence_etude": "Entretien 1 : enjeu transversal des langues.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Naturalistes (NATUREMAY)",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Environnement et patrimoine naturel.",
    "contact": "animation@naturmay.org",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "association / collectif",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Association de médiation sur le patrimoine naturel.",
    "pertinence_etude": "Invité sur nature et patrimoine.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Association Kaja Kaona",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Pratiques artistiques pour jeunes inactifs.",
    "contact": "kajakaona@gmail.com",
    "url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "type_norm": "association / collectif",
    "disciplines": [
     "littérature/oralité"
    ],
    "ce_quil_fait": "Association de Dzoumogné pour la recherche, l'écriture et l'édition en shimaoré et kibushi.",
    "pertinence_etude": "Entretien 1 : enjeu transversal des langues.",
    "source_url": "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Mayotte la 1ère (France Télévisions)",
    "type": "Média",
    "role_atelier": "invite",
    "justification": "Relais de diffusion des résultats de l'étude ; implication à confirmer.",
    "contact": null,
    "url": "https://la1ere.franceinfo.fr/culture?r=mayotte",
    "type_norm": "média",
    "disciplines": [
     "cinéma/audiovisuel"
    ],
    "publics": null,
    "ce_quil_fait": "Média régional de service public couvrant culture et société à Mayotte.",
    "pertinence_etude": "Relais de diffusion des résultats de l'étude ; implication à confirmer.",
    "source_url": "https://la1ere.franceinfo.fr/culture?r=mayotte",
    "fiabilite_enrichissement": "a_confirmer"
   }
  ],
  "organisateur_recommande": {
   "nom": "Pôle culturel Moussa Tchangalana (Chirongui)",
   "justification": "Équipement culturel public récent dont le cinéma a rouvert après Chido, avec une préfiguratrice identifiée, un ancrage communal et une neutralité vis-à-vis des réseaux associatifs concurrents. Sa localisation au sud impose de prévoir le transport des participants du nord et du centre. Disponibilité et état des salles à confirmer.",
   "alternative": "Université de Mayotte / CUFR (pôle culture) ; seconde alternative : Hip Hop Évolution"
  },
  "sources_generales": [
   "https://www.insee.fr/fr/statistiques/4632225",
   "https://www.insee.fr/fr/information/9022279",
   "https://www.unicef.fr/wp-content/uploads/2025/12/2025-11-GRANDIR-A-MAYOTTE-WEB-planche.pdf",
   "https://www.culture.gouv.fr/Media/Regions/Dac-Mayotte/medias/Structures-ressources-EAC",
   "https://www.mayottehebdo.com",
   "https://fondationdefrance.org"
  ],
  "date_verification": "2026-11-26"
 },
 {
  "id": "reunion",
  "nom": "La Réunion",
  "statut": "Département et région d'outre-mer (DROM, article 73 de la Constitution) ; collectivités distinctes : Région et Département",
  "bassin": "Océan Indien",
  "chef_lieu": "Saint-Denis",
  "coords": {
   "lat": -20.88,
   "lon": 55.45
  },
  "fuseau": "UTC+4",
  "accroche": "Une île jeune, créole et plurielle, où le maloya, patrimoine de l'humanité, côtoie un chômage et une pauvreté parmi les plus élevés de France : l'art y est à la fois mémoire vivante et outil d'inclusion.",
  "fiche_developpement": {
   "synthese": "La Réunion compte 889 679 habitants (2023), en croissance de 0,7 % par an. Le PIB par habitant (27 500 € en 2024) reste nettement sous la moyenne nationale. 36,4 % de la population vit sous le seuil de pauvreté (15,9 % en France) et le chômage atteint 16 % en 2025, contre 21 % en 2019. Seuls 23 % des 15 ans ou plus non scolarisés ont un diplôme du supérieur et 39 % sont peu ou pas diplômés. L'illettrisme est l'enjeu éducatif central (chiffres à confirmer).",
   "indicateurs": [
    {
     "cle": "population",
     "label": "Population",
     "valeur": 889679,
     "valeur_affichee": "889 679",
     "unite": "habitants",
     "annee": "1er janvier 2023",
     "reference_france": "68,4 M (France entière, ordre de grandeur)",
     "lecture": "Environ 911 000 habitants attendus en 2026 selon l'Insee.",
     "source": "Insee, « L'essentiel sur… La Réunion »",
     "url": "https://www.insee.fr/fr/statistiques/4482473",
     "fiabilite": "verifie"
    },
    {
     "cle": "evolution_demo",
     "label": "Évolution démographique annuelle moyenne",
     "valeur": 0.7,
     "valeur_affichee": "+0,7 % par an",
     "unite": "%/an",
     "annee": "2017-2023",
     "reference_france": "+0,4 %/an (France)",
     "lecture": "Croissance près de deux fois plus rapide que la moyenne nationale.",
     "source": "Insee, « L'essentiel sur… La Réunion »",
     "url": "https://www.insee.fr/fr/statistiques/4482473",
     "fiabilite": "verifie",
     "reference_valeur": 0.4
    },
    {
     "cle": "jeunes_15_29",
     "label": "Jeunes de 15 à 29 ans",
     "valeur": 161000,
     "valeur_affichee": "161 000",
     "unite": "personnes",
     "annee": "2025",
     "reference_france": "≈ 17 % de la population nationale (ordre de grandeur, à confirmer)",
     "lecture": "≈ 18 % de la population réunionnaise (calcul propre : 161 000 / ~890 000 ; part exacte à confirmer).",
     "source": "Insee, « L'essentiel sur… La Réunion »",
     "url": "https://www.insee.fr/fr/statistiques/4482473",
     "fiabilite": "probable"
    },
    {
     "cle": "vieillissement",
     "label": "Indice de vieillissement",
     "valeur": 47,
     "valeur_affichee": "47",
     "unite": "personnes de 65 ans ou + pour 100 jeunes de moins de 20 ans",
     "annee": "2023",
     "reference_france": null,
     "lecture": "Population très jeune au regard de l'Hexagone : forte demande d'éducation, d'insertion et d'offre culturelle jeunesse.",
     "source": "Insee, « L'essentiel sur… La Réunion »",
     "url": "https://www.insee.fr/fr/statistiques/4482473",
     "fiabilite": "verifie"
    },
    {
     "cle": "pib_hab",
     "label": "PIB par habitant",
     "valeur": 27500,
     "valeur_affichee": "27 500",
     "unite": "€ par habitant",
     "annee": "2024",
     "reference_france": "≈ 40-43 k€/hab en France (à confirmer ; ratio ≈ 2/3, calcul propre)",
     "lecture": "PIB total : 24,5 Md€ en 2024.",
     "source": "Insee, « L'essentiel sur… La Réunion »",
     "url": "https://www.insee.fr/fr/statistiques/4482473",
     "fiabilite": "verifie"
    },
    {
     "cle": "pauvrete",
     "label": "Taux de pauvreté (seuil national à 60 % du niveau de vie médian)",
     "valeur": 36.4,
     "valeur_affichee": "36,4 %",
     "unite": "% de la population",
     "annee": "2023",
     "reference_france": "15,9 % (France, tableau Insee ; le texte de la page indique 15,4 %)",
     "lecture": "Plus de deux fois le taux national.",
     "source": "Insee, « L'essentiel sur… La Réunion »",
     "url": "https://www.insee.fr/fr/statistiques/4482473",
     "fiabilite": "verifie",
     "reference_valeur": 15.9
    },
    {
     "cle": "chomage",
     "label": "Taux de chômage (BIT)",
     "valeur": 16,
     "valeur_affichee": "16 % (16,3 % dans le tableau)",
     "unite": "% de la population active",
     "annee": "2025",
     "reference_france": "7,7 % (France)",
     "lecture": "Il était de 21 % en 2019 : forte baisse, mais niveau double de la moyenne nationale.",
     "source": "Insee, « L'essentiel sur… La Réunion »",
     "url": "https://www.insee.fr/fr/statistiques/4482473",
     "fiabilite": "verifie",
     "reference_valeur": 7.7
    },
    {
     "cle": "diplome_sup",
     "label": "Part des 15 ans ou plus non scolarisés diplômés du supérieur",
     "valeur": 23,
     "valeur_affichee": "23 %",
     "unite": "%",
     "annee": "2023",
     "reference_france": "34 % (France)",
     "lecture": "Écart de 11 points avec la France.",
     "source": "Insee, « L'essentiel sur… La Réunion »",
     "url": "https://www.insee.fr/fr/statistiques/4482473",
     "fiabilite": "verifie",
     "reference_valeur": 34.0
    },
    {
     "cle": "peu_diplomes",
     "label": "Part des 15 ans ou plus non scolarisés peu ou pas diplômés",
     "valeur": 39,
     "valeur_affichee": "39 %",
     "unite": "%",
     "annee": "2023",
     "reference_france": "≈ 1 sur 4 environ en France (à confirmer)",
     "lecture": "Le déficit de qualification est le principal obstacle d'insertion ; il nourrit l'enjeu illettrisme.",
     "source": "Insee, « L'essentiel sur… La Réunion »",
     "url": "https://www.insee.fr/fr/statistiques/4482473",
     "fiabilite": "verifie"
    },
    {
     "cle": "chomage_jeunes",
     "label": "Chômage des 15-29 ans",
     "valeur": 28,
     "valeur_affichee": "28 %",
     "unite": "%",
     "annee": "2025",
     "reference_france": null,
     "lecture": "28 % des jeunes actifs au chômage au sens du BIT, environ deux fois plus que dans l'Hexagone.",
     "source": "Insee, Insee Analyses Réunion n° 106 (juin 2026), insertion des jeunes",
     "url": "https://www.insee.fr/fr/statistiques/9003383",
     "fiabilite": "verifie"
    },
    {
     "cle": "neet",
     "label": "Jeunes NEET (ni en emploi, ni en études, ni en formation)",
     "valeur": 25,
     "valeur_affichee": "25 %",
     "unite": "%",
     "annee": "2025",
     "reference_france": null,
     "lecture": "Environ 40 300 jeunes de 15-29 ans ; Eurostat donne 25,2 % (2025).",
     "source": "Insee, Insee Analyses Réunion n° 106 (juin 2026), insertion des jeunes",
     "url": "https://www.insee.fr/fr/statistiques/9003383",
     "fiabilite": "verifie"
    },
    {
     "cle": "lecture",
     "label": "Difficultés de lecture / illettrisme (JDC et enquête IVQ)",
     "valeur": null,
     "valeur_affichee": "à compléter",
     "unite": "%",
     "annee": "à confirmer",
     "reference_france": "France JDC 2025 : 14 % de jeunes en difficulté de lecture (titre officiel DEPP)",
     "lecture": "L'illettrisme est un enjeu structurel réunionnais (ordre de grandeur communément cité : plus d'un adulte sur cinq en difficulté, à vérifier avant tout usage). Pages repérées, non lues : Insee Analyses Réunion n°92 ; DEPP JDC.",
     "source": "DEPP, Journée défense et citoyenneté 2025",
     "url": "https://www.education.gouv.fr/depp/journee-defense-et-citoyennete-2025-14-des-jeunes-rencontrent-des-difficultes-de-lecture-506086",
     "fiabilite": "a_confirmer",
     "reference_valeur": 14.0
    },
    {
     "cle": "prix",
     "label": "Écart de prix avec l'Hexagone",
     "valeur": 8.9,
     "valeur_affichee": "+8,9 %",
     "unite": "%",
     "annee": "2022",
     "reference_france": null,
     "lecture": "Indice de Fisher.",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026) ; Insee, comparaison spatiale de prix 2022",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "maloya",
     "label": "Patrimoine immatériel : maloya inscrit sur la liste représentative de l'UNESCO",
     "valeur": 2009,
     "valeur_affichee": "Inscrit en 2009",
     "unite": "année d'inscription",
     "annee": "2009",
     "reference_france": null,
     "lecture": "Le maloya (musique, chants et danse de La Réunion), issu des héritages de l'esclavage et de l'engagisme, est un patrimoine vivant et un levier A&S (mémoire, identité, langue créole).",
     "source": "UNESCO, Patrimoine culturel immatériel, élément 00249",
     "url": "https://ich.unesco.org/fr/RL/le-maloya-musique-chants-et-danse-de-l-le-de-la-re-munion-00249",
     "fiabilite": "verifie"
    },
    {
     "cle": "moins_20",
     "label": "Part des moins de 20 ans",
     "valeur": 27.9,
     "valeur_affichee": "27,9 %",
     "unite": "%",
     "annee": "1er janvier 2025",
     "reference_france": null,
     "lecture": "Calculé : 252 271 habitants de 0 à 19 ans sur 904 180 (somme des classes 0-4  5-9  10-14  15-19 ans).",
     "source": "Eurostat, population par groupe d'âge et région NUTS 2 (demo_r_pjangroup)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_pjangroup/default/table",
     "fiabilite": "probable"
    },
    {
     "cle": "plus_60",
     "label": "Part des 60 ans et plus",
     "valeur": 22.5,
     "valeur_affichee": "22,5 %",
     "unite": "%",
     "annee": "1er janvier 2025",
     "reference_france": null,
     "lecture": "Calculé : 203 696 habitants de 60 ans et plus (60-64  65-69  70-74  75 et plus) sur 904 180.",
     "source": "Eurostat, population par groupe d'âge et région NUTS 2 (demo_r_pjangroup)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_pjangroup/default/table",
     "fiabilite": "probable"
    },
    {
     "cle": "lecture_jdc",
     "label": "Jeunes en difficulté de lecture (JDC)",
     "valeur": 32,
     "valeur_affichee": "32 %",
     "unite": "%",
     "annee": "2025",
     "reference_france": null,
     "lecture": "Moyenne nationale : 13,7 %.",
     "source": "Ministère de l'Éducation nationale, DEPP, Note d'information 26.43, JDC 2025",
     "url": "https://www.education.gouv.fr/sites/default/files/document/educationnationaledepp-ni-2026-43-jdcpdf-521326.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "idh",
     "label": "Indice de développement humain",
     "valeur": 0.85,
     "valeur_affichee": "0,85",
     "unite": "indice",
     "annee": "2022",
     "reference_france": null,
     "lecture": "IDH calculé pour les territoires ultramarins dans le cadre de la méthodologie PNUD ; France : 0,91.",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026) (IDH, rang mondial équivalent 49e)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "medecins",
     "label": "Médecins généralistes",
     "valeur": 174,
     "valeur_affichee": "174",
     "unite": "pour 100 000 hab.",
     "annee": "2025",
     "reference_france": null,
     "lecture": "Densité de médecins généralistes libéraux et salariés ; Hexagone : 147 (2023).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "emploi_15_64",
     "label": "Taux d'emploi des 15-64 ans",
     "valeur": 52,
     "valeur_affichee": "52 %",
     "unite": "%",
     "annee": "2024",
     "reference_france": null,
     "lecture": "Taux d'emploi tel que publié dans le tableau de bord IEDOM-IEOM (enquêtes Emploi Insee, ISEE, ISPF).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "fecondite",
     "label": "Indice de fécondité",
     "valeur": 2.12,
     "valeur_affichee": "2,12",
     "unite": "enfants par femme",
     "annee": "2024 (provisoire)",
     "reference_france": null,
     "lecture": "France entière : environ 1,6.",
     "source": "Eurostat, taux de fécondité par région NUTS 2 (demo_r_frate2)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_frate2/default/table",
     "fiabilite": "verifie"
    },
    {
     "cle": "mortalite_inf",
     "label": "Mortalité infantile",
     "valeur": 5.8,
     "valeur_affichee": "5,8 ‰",
     "unite": "‰",
     "annee": "2024 (provisoire)",
     "reference_france": null,
     "lecture": "Décès avant 1 an pour 1 000 naissances vivantes.",
     "source": "Eurostat, mortalité infantile par région NUTS 2 (demo_r_minfind)",
     "url": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_minfind/default/table",
     "fiabilite": "verifie"
    },
    {
     "cle": "niveau_vie",
     "label": "Niveau de vie médian annuel",
     "valeur": 17070,
     "valeur_affichee": "17 070 €",
     "unite": "€ par an",
     "annee": "2021",
     "reference_france": null,
     "lecture": "Filosofi 2021. Hexagone : environ 23 000 € (2021).",
     "source": "Insee, Les revenus et le patrimoine des ménages, édition 2024 (fiche 21, niveau de vie et pauvreté par région)",
     "url": "https://www.insee.fr/fr/statistiques/fichier/7941411/RPM2024-F21.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "esperance_vie_f",
     "label": "Espérance de vie des femmes à la naissance",
     "valeur": 84.1,
     "valeur_affichee": "84,1 ans",
     "unite": "années",
     "annee": "2024",
     "reference_france": null,
     "lecture": "",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "esperance_vie_h",
     "label": "Espérance de vie des hommes à la naissance",
     "valeur": 78.5,
     "valeur_affichee": "78,5 ans",
     "unite": "années",
     "annee": "2024",
     "reference_france": null,
     "lecture": "",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    }
   ],
   "enjeux_cles": [
    "Pauvreté et chômage structurels, notamment chez les jeunes.",
    "Illettrisme et faible qualification, dans un contexte de bilinguisme français-créole.",
    "Jeunesse nombreuse : insertion, éducation, offre de loisirs et d'expression.",
    "Cohésion sociale dans des quartiers prioritaires et territoires ruraux isolés (cirques, hauts).",
    "Transmission des patrimoines (maloya, séga, langue créole) et mémoire de l'esclavage et de l'engagisme.",
    "Santé et prévention (addictions, maladies chroniques) : levier culture-santé.",
    "Transition écologique et vulnérabilité aux aléas climatiques (cyclones)."
   ],
   "odd_prioritaires": [
    1,
    3,
    4,
    8,
    10,
    11
   ]
  },
  "fiche_as": {
   "synthese": "La Réunion dispose d'un réseau de scènes labellisées dense pour un territoire ultramarin (Théâtre Luc Donat, Séchoir, Kabardock, CDNOI, FRAC), d'une filière musicale structurée (PRMA, contrat de filière CNM) et d'un patrimoine vivant reconnu (maloya UNESCO 2009). La médiation avec les habitants et les écoles est affichée par les scènes, et un appel à projets Culture et Santé ARS/DAC existe en 2025. Ce que ce premier tour n'a pas pu documenter : les projets où la création sert explicitement le développement (illettrisme, santé, environnement) portés par des ONG ou des collectifs de quartier ; c'est l'angle mort à explorer par entretiens. Plusieurs directions ont changé en 2025-2026 (Kabardock, Séchoir, FRAC, CDNOI).",
   "ecosysteme_institutionnel": "L'État intervient via la DAC (sous l'autorité du préfet), l'ARS (culture-santé), le rectorat (EAC) et la politique de la ville (contrat de ville 2024-2030). La Région finance la création par cadres d'intervention et appels à projets (musique, arts visuels, spectacle vivant, cultures régionales) ; le Département gère les théâtres TÉAT ; les intercommunalités (ex. TCO, festival Bekali) et les communes soutiennent festivals et lieux. Le CNM cofinance la filière musicale.",
   "acteurs": [
    {
     "nom": "Direction des affaires culturelles (DAC) de La Réunion",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Service déconcentré du ministère de la Culture placé sous l'autorité du préfet, basé à Saint-Denis. Elle pilote la politique culturelle de l'État à La Réunion (et la coopération régionale océan Indien). Conseillères/conseillers EAC publiés : Nicolas Stojcic et Fanny Stofft.",
     "pratiques_as": "Cinq ambitions affichées : réduire les inégalités et politique culturelle inclusive ; EAC priorité (ruralité) ; soutien à la création ; patrimoine ; filières et international. Un conseiller éducation artistique et territoires prioritaires accompagne les projets EAC ; une conseillère musique-danse suit aussi les « publics empêchés ». Appel à projets Culture et Santé 2025 conduit avec l'ARS.",
     "point_focal": {
      "nom": "Marie-Jo Lo-Thong",
      "fonction": "Directrice des affaires culturelles",
      "email": "marie-jo.lo-thong@culture.gouv.fr",
      "telephone": "02 62 21 91 71",
      "source_contact": "https://www.culture.gouv.fr/regions/dac-de-la-reunion/contacter-la-dac-la-reunion (consulté le 2026-11-26)"
     },
     "site": "https://www.culture.gouv.fr/regions/dac-de-la-reunion",
     "fiabilite": "verifie",
     "sources": [
      "https://www.culture.gouv.fr/regions/dac-de-la-reunion/contacter-la-dac-la-reunion",
      "https://www.culture.gouv.fr/regions/dac-de-la-reunion/la-direction-des-affaires-culturelles-de-la-reunion",
      "https://actualitte.com/article/101898/politique-publique/josee-marie-lo-thong-nommee-directrice-des-affaires-culturelles-de-la-reunion",
      "https://actualitte.com/article/124990/politique-publique/josee-marie-lo-thong-reconduite-a-la-dac-de-la-reunion"
     ],
     "contact_generique": {
      "adresse": "23 rue Labourdonnais, CS 71045, 97404 Saint-Denis cedex",
      "note": "Pas d'e-mail générique publié ; adresses par service."
     },
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "ruralité",
      "scolaires"
     ],
     "ce_quil_fait": "Service de l'État : politique culturelle inclusive, EAC prioritaire (ruralité), soutien à la création et au patrimoine.",
     "pertinence_etude": "Entretien 1 : cadre public et financements de l'A&S.",
     "source_url": "https://www.culture.gouv.fr/regions/dac-de-la-reunion/contacter-la-dac-la-reunion",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Théâtre Luc Donat",
     "type": "Scène nationale",
     "categorie": "culture",
     "description": "Scène conventionnée d'intérêt national « Art en territoire » (appellation attribuée en 2021 pour 2021-2024, mentionnée sur le site du théâtre) au Tampon, dans le Sud. Direction : Éric Juret.",
     "pratiques_as": "Médiation « avec les artistes, avec les élèves, avec les habitants » ; temps forts de proximité (Bat' Karé Kulturel & Sportif, Sentié Fah'âme, Nuit des virtuoses).",
     "point_focal": {
      "nom": "Eric Juret",
      "fonction": "Direction (intitulé non précisé sur le site)",
      "email": "contact@tld.re",
      "telephone": "02 62 27 24 36",
      "source_contact": "https://www.theatrelucdonat.re/ (consulté le 2026-11-26)"
     },
     "site": "https://www.theatrelucdonat.re/",
     "fiabilite": "verifie",
     "sources": [
      "https://www.theatrelucdonat.re/",
      "https://www.culture.gouv.fr/presse/communiques-de-presse/Attribution-de-l-appellation-Scene-conventionnee-d-interet-national-SCIN-au-Theatre-Luc-Donat-de-la-Reunion",
      "https://www.theatrelucdonat.re/actus/reportage/2026/09/25/,offre-d-emploi-direct-eur-rice-technique,100.html",
      "https://www.theatrelucdonat.re/contact"
     ],
     "contact_generique": {
      "email": "contact@tld.re",
      "telephone": "02 62 27 24 36",
      "adresse": "20 rue Victor le Vigoureux, 97430 Le Tampon",
      "formulaire": "https://www.theatrelucdonat.re/contact"
     },
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "théâtre",
      "danse"
     ],
     "publics": [
      "habitants",
      "scolaires"
     ],
     "ce_quil_fait": "Scène conventionnée d'intérêt national « Art en territoire » au Tampon : médiation avec artistes, élèves et habitants, temps forts de proximité.",
     "pertinence_etude": "Organisateur recommandé : ancrage en territoire et médiation.",
     "source_url": "https://www.theatrelucdonat.re/",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Association Le Séchoir (Saint-Leu)",
     "type": "Association",
     "categorie": "culture",
     "description": "Association loi 1901 et lieu pluridisciplinaire actif depuis 1998 à Saint-Leu ; cirque et arts de la rue très présents ; festival Leu Tempo ; budget annuel d'environ 1,6 M€ et 12 permanents (annonce de recrutement 2025). Lieux : Le K (Saint-Leu), Théâtre des Sables (L'Étang-Salé).",
     "pratiques_as": "Rubriques d'action culturelle : temps scolaire, hors temps scolaire, projets et actions territoriales, actions du festival Leu Tempo. Recrutement d'une nouvelle direction (prise de poste prévue au 1er septembre 2025) : nom du directeur actuel à confirmer.",
     "point_focal": {
      "nom": null,
      "fonction": "Direction (nom à confirmer ; recrutement 2025)",
      "email": "lesechoir@lesechoir.com",
      "telephone": "0262 34 31 38",
      "source_contact": "https://www.lesechoir.com/coordonnees/ (consulté le 2026-11-26) ; direction non publiée"
     },
     "site": "https://www.lesechoir.com",
     "fiabilite": "probable",
     "sources": [
      "https://www.sceneensemble.com/wp-content/uploads/2025/02/la-reunion-lesechoir-com-annonce-direction-2025.pdf",
      "https://www.lesechoir.com",
      "https://www.profilculture.com/annonce/directeur-rice-462592.html",
      "https://www.lesechoir.com/coordonnees/"
     ],
     "contact_generique": {
      "email": null,
      "telephone": "0262 34 31 38",
      "adresse": "Le K, 209 rue du Général Lambert, 97436 Saint-Leu",
      "note": "Seule adresse e-mail publiée : billetterie@lesechoir.com (billetterie, non retenue comme contact institutionnel)."
     },
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "cirque et arts de la rue",
      "musique"
     ],
     "publics": [
      "scolaires",
      "habitants"
     ],
     "ce_quil_fait": "Association et lieu pluridisciplinaire de Saint-Leu depuis 1998 : cirque, arts de la rue, festival Leu Tempo, actions scolaires et territoriales.",
     "pertinence_etude": "Organisateur potentiel ; direction à confirmer.",
     "source_url": "https://www.sceneensemble.com/wp-content/uploads/2025/02/la-reunion-lesechoir-com-annonce-direction-2025.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Kabardock (SMAC du Port, association AGEMA Kabardock)",
     "type": "Association",
     "categorie": "culture",
     "description": "Scène de musiques actuelles (SMAC) du Port, gérée par l'association AGEMA Kabardock. Nathalie Soler la dirigeait depuis 2020 ; une codirection (Nathalie Quipandédié, Pheap Poeung) a été agréée par la ministre de la Culture (communiqué du 10 novembre 2025), prise de fonction en janvier 2026.",
     "pratiques_as": "Projet affiché : accompagnement des artistes réunionnais, valorisation des expressions créoles, liens renforcés avec acteurs éducatifs et associatifs y compris hors les murs, parité et jeunesse, transition écologique.",
     "point_focal": {
      "nom": "Nathalie Quipandédié et Pheap Poeung",
      "fonction": "Co-direction à compter de janvier 2026, succédant à Nathalie Soler (ministère de la Culture, 10 nov. 2025)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.culture.gouv.fr/presse/communiques-de-presse/nomination-de-nathalie-quipandedie-et-pheap-poeung-a-la-direction-du-karbadock-scene-de-musiques-actuelles-smac-de-le-port-la-reunion (consulté le 2026-11-26)"
     },
     "site": "https://kabardock.com",
     "fiabilite": "verifie",
     "sources": [
      "https://www.culture.gouv.fr/presse/communiques-de-presse/nomination-de-nathalie-quipandedie-et-pheap-poeung-a-la-direction-du-karbadock-scene-de-musiques-actuelles-smac-de-le-port-la-reunion"
     ],
     "contact_generique": {
      "telephone": "0262 54 05 40",
      "adresse": "60 rue Mahé de Labourdonnais, 97420 Le Port",
      "page_pratique": "https://kabardock.com/infos-pratiques/"
     },
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "musique"
     ],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "SMAC du Port gérée par l'association AGEMA : accompagnement d'artistes réunionnais et valorisation des expressions créoles.",
     "pertinence_etude": "Entretien 2 : codirection récente (2026) ; organisateur potentiel.",
     "source_url": "https://www.culture.gouv.fr/presse/communiques-de-presse/nomination-de-nathalie-quipandedie-et-pheap-poeung-a-la-direction-du-karbadock-scene-de-musiques-actuelles-smac-de-le-port-la-reunion",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "PRMA - Pôle régional des musiques actuelles (RunMuzik)",
     "type": "Association",
     "categorie": "culture",
     "description": "Association créée en septembre 1997 à l'initiative de l'État et de la Région ; axes : patrimoine, formation, information, export ; gère le label Takamba (musiques traditionnelles de l'océan Indien) et réalise des études sur la filière depuis 2006-2007. Siège à Saint-Denis.",
     "pratiques_as": "Structuration de la filière musicale et valorisation du patrimoine maloya/séga ; relais du contrat de filière musiques actuelles (CNM, État, Région). Pas de démarche A&S documentée en propre : acteur de réseau.",
     "point_focal": {
      "nom": null,
      "fonction": "Direction (nom non trouvé)",
      "email": "contact@runmuzik.fr",
      "telephone": "+262 (0)2 6290 9460",
      "source_contact": "https://www.womex.com/virtual/pole_regional_des_de"
     },
     "site": "http://www.runmuzik.fr",
     "fiabilite": "probable",
     "sources": [
      "https://www.womex.com/virtual/pole_regional_des_de",
      "https://cnm.fr/wp-content/uploads/2024/06/CP-CDF-La-Reunion-10-juin-2024.pdf"
     ],
     "type_norm": "réseau / fédération",
     "disciplines": [
      "musique"
     ],
     "ce_quil_fait": "Association créée en 1997 par l'État et la Région : structuration de la filière musicale et valorisation du maloya et du séga.",
     "pertinence_etude": "Relais de filière musicale.",
     "source_url": "https://www.womex.com/virtual/pole_regional_des_de",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "TÉAT Réunion (Théâtres départementaux : Champ Fleuri et Plein Air)",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Structure du Département gérant le Téat Champ Fleuri (Saint-Denis) et le Téat Plein Air (Saint-Paul). Thierry Boyer y est présenté comme directeur général dans un article du 27 mars 2025.",
     "pratiques_as": "Programmation scolaire (publiée par le rectorat), actions « hors les murs » en développement, mécénat (Inovista, 2025).",
     "point_focal": {
      "nom": "Thierry Boyer",
      "fonction": "Directeur général de TÉAT Réunion (selon article du 27/03/2025)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.leaderreunion.fr/en/les-theatres-departementaux-accueillent-un-nouveau-mecene/"
     },
     "site": "https://www.departement974.fr",
     "fiabilite": "probable",
     "sources": [
      "https://www.leaderreunion.fr/en/les-theatres-departementaux-accueillent-un-nouveau-mecene/",
      "https://www.ac-reunion.fr/sites/ac_reunion/files/2025-01/teat-programmation-scolaire-1er-semestre-25-40934.pdf"
     ],
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "théâtre",
      "danse"
     ],
     "publics": [
      "scolaires"
     ],
     "ce_quil_fait": "Théâtres départementaux (Champ Fleuri, Plein Air) : programmation tout public et scolaire, actions hors les murs en développement.",
     "pertinence_etude": "Équipement public départemental possible pour l'accueil.",
     "source_url": "https://www.leaderreunion.fr/en/les-theatres-departementaux-accueillent-un-nouveau-mecene/",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "CDNOI - Centre dramatique national de l'océan Indien (Théâtre Vladimir Canter / Grand Marché)",
     "type": "Scène nationale",
     "categorie": "culture",
     "description": "Centre dramatique national implanté à Saint-Denis (Théâtre Vladimir Canter). Le ministère de la Culture a publié la nomination de Lolita Tergemina à sa direction (date exacte à confirmer).",
     "pratiques_as": "Programmation scolaire publiée auprès du rectorat ; ouverture océan Indien. Pratiques A&S à documenter.",
     "point_focal": {
      "nom": "Lolita Tergemina",
      "fonction": "Directrice (nomination publiée par le ministère de la Culture ; date à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.culture.gouv.fr/presse/communiques-de-presse/nomination-de-lolita-tergemina-a-la-direction-du-centre-dramatique-national-de-l-ocean-indien"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.culture.gouv.fr/presse/communiques-de-presse/nomination-de-lolita-tergemina-a-la-direction-du-centre-dramatique-national-de-l-ocean-indien",
      "https://www.artcena.fr/fil-vie-pro/lolita-tergemina-prend-la-direction-du-centre-dramatique-national-de-locean-indien"
     ],
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "théâtre"
     ],
     "publics": [
      "scolaires"
     ],
     "ce_quil_fait": "Centre dramatique national de l'océan Indien (Saint-Denis) : programmation scolaire et ouverture océan Indien.",
     "pertinence_etude": "Ouverture régionale ; pratiques A&S à documenter.",
     "source_url": "https://www.culture.gouv.fr/presse/communiques-de-presse/nomination-de-lolita-tergemina-a-la-direction-du-centre-dramatique-national-de-l-ocean-indien",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "FRAC Réunion",
     "type": "Service de l'État",
     "categorie": "culture",
     "description": "Fonds régional d'art contemporain de La Réunion. Un appel à candidatures pour sa direction a été publié en novembre 2024 et le ministère a ensuite publié la nomination de Jean-Christophe Royoux (date et statut à confirmer).",
     "pratiques_as": "Collection et médiation en art contemporain ; potentiel de projets avec publics éloignés (à documenter).",
     "point_focal": {
      "nom": "Jean-Christophe Royoux",
      "fonction": "Directeur (nomination publiée par le ministère ; à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.culture.gouv.fr/presse/communiques-de-presse/nomination-de-jean-christophe-royoux-a-la-direction-du-fonds-regional-d-art-contemporain-frac-de-la-reunion"
     },
     "site": "https://lesfrac.com/en/frac/frac-reunion/",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://lesfrac.com/wp-content/uploads/2024/11/APPEL-A-CANDIDATURE-DIRECTION-FRAC-REUNION.pdf",
      "https://www.culture.gouv.fr/presse/communiques-de-presse/nomination-de-jean-christophe-royoux-a-la-direction-du-fonds-regional-d-art-contemporain-frac-de-la-reunion"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "arts visuels"
     ],
     "publics": [
      "publics éloignés"
     ],
     "ce_quil_fait": "Fonds régional d'art contemporain : collection et médiation ; direction en renouvellement.",
     "pertinence_etude": "À confirmer ; potentiel avec publics éloignés.",
     "source_url": "https://lesfrac.com/wp-content/uploads/2024/11/APPEL-A-CANDIDATURE-DIRECTION-FRAC-REUNION.pdf",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "La Cité des Arts de La Réunion",
     "type": "Tiers-lieu",
     "categorie": "culture",
     "description": "Équipement culturel de Saint-Denis (salles de spectacle, école d'art, cinéma/arts), dont les offres d'emploi sont publiées par la SPL Territo Arts. Statut et direction à confirmer.",
     "pratiques_as": "Rendez-vous scolaires et poste de chargé·e de l'action culturelle publiés sur citedesarts.re ; à documenter.",
     "point_focal": {
      "nom": null,
      "fonction": "Direction (non trouvée)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.citedesarts.re/Nous-contacter (consulté le 2026-11-26) ; direction non publiée"
     },
     "site": "https://www.citedesarts.re",
     "fiabilite": "probable",
     "sources": [
      "https://www.citedesarts.re/IMG/pdf/annexe_1___note_contextuelle_cite_des_arts-2.pdf",
      "https://www.citedesarts.re/IMG/pdf/rendez-vous_scolaires.pdf",
      "https://www.citedesarts.re/Nous-contacter"
     ],
     "contact_generique": {
      "telephone": "0262 92 09 90",
      "adresse": "23 rue Léopold Rambaud, Saint-Denis",
      "formulaire": "https://www.citedesarts.re/Nous-contacter"
     },
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "arts visuels",
      "cinéma/audiovisuel",
      "théâtre"
     ],
     "publics": [
      "scolaires"
     ],
     "ce_quil_fait": "Équipement culturel de Saint-Denis (salles, école d'art, cinéma) avec rendez-vous scolaires et action culturelle.",
     "pertinence_etude": "Organisateur potentiel ; direction à confirmer.",
     "source_url": "https://www.citedesarts.re/IMG/pdf/annexe_1___note_contextuelle_cite_des_arts-2.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Sakifo Musik Festival",
     "type": "Festival",
     "categorie": "culture",
     "description": "Festival de musiques actuelles à Saint-Pierre, organisé par l'association Sakifo ; édition 2026 documentée (dossier de presse mai 2026). Jérôme Galabert figure dans l'annuaire Music In Africa.",
     "pratiques_as": "Programmation, accompagnement de la filière (Sakifo Records) ; démarches A&S à documenter.",
     "point_focal": {
      "nom": "Jérôme Galabert",
      "fonction": "Fonction à confirmer (fondateur/directeur selon annuaire Music In Africa)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.musicinafrica.net/node/35427"
     },
     "site": "https://www.sakifo.com",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.sakifo.com/wp-content/uploads/2026/05/DP-Sakifo-26.pdf",
      "https://www.musicinafrica.net/node/35427"
     ],
     "type_norm": "festival",
     "disciplines": [
      "musique"
     ],
     "ce_quil_fait": "Festival de musiques actuelles à Saint-Pierre, accompagnement de la filière (Sakifo Records).",
     "pertinence_etude": "Démarches A&S à documenter.",
     "source_url": "https://www.sakifo.com/wp-content/uploads/2026/05/DP-Sakifo-26.pdf",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Région Réunion - culture (service Transitions et rayonnement culturel et sportif)",
     "type": "Collectivité",
     "categorie": "financeur",
     "description": "Collectivité qui finance la création par des cadres d'intervention (musique, arts visuels, spectacle vivant, cultures régionales, enseignement artistique) et des appels à projets 2025-26.",
     "pratiques_as": "Cadre d'intervention « cultures régionales » ; appels à projets arts visuels et spectacles vivants 2025-26 ; appel « cohésion des territoires » 2023-2024 ; commission permanente (CPERMA).",
     "point_focal": {
      "nom": null,
      "fonction": "Service culture (nom non trouvé)",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.regionreunion.com",
     "fiabilite": "verifie",
     "sources": [
      "https://regionreunion.com/IMG/pdf/cadre_d_intervention_-_cultures_regionales.pdf",
      "https://regionreunion.com/IMG/pdf/aap2025spectaclesvivants-guetali25-26vf.pdf",
      "https://regionreunion.com/IMG/pdf/aap2025artsvisuels-guetali25-26.pdf"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "ce_quil_fait": "Région : cadres d'intervention pour la création et les cultures régionales, appels arts visuels et spectacles.",
     "pertinence_etude": "Financeur régional majeur.",
     "source_url": "https://regionreunion.com/IMG/pdf/cadre_d_intervention_-_cultures_regionales.pdf",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Département de La Réunion - culture",
     "type": "Collectivité",
     "categorie": "financeur",
     "description": "Collectivité qui gère les théâtres départementaux (TÉAT), des sites culturels et programme des temps forts (ex. communiqué « Fé lèv soley », décembre 2025).",
     "pratiques_as": "Programmation tout public et scolaire via TÉAT ; politique sociale et d'insertion du Département (leviers potentiels).",
     "point_focal": {
      "nom": null,
      "fonction": "Direction de la culture (nom non trouvé)",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.departement974.fr",
     "fiabilite": "probable",
     "sources": [
      "https://www.departement974.fr/sites/default/files/2025-12/COMMUNIQUE%20DE%20PRESSE_FE%CC%81%20LE%CC%80V%20SOLEY.pdf"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "scolaires",
      "publics en insertion"
     ],
     "ce_quil_fait": "Département : théâtres départementaux, sites culturels, politique sociale et d'insertion.",
     "pertinence_etude": "Levier social et culturel conjoint.",
     "source_url": "https://www.departement974.fr/sites/default/files/2025-12/COMMUNIQUE%20DE%20PRESSE_FE%CC%81%20LE%CC%80V%20SOLEY.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "ARS La Réunion - Culture et Santé",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "L'ARS et la DAC lancent un appel à projets « Culture et Santé à La Réunion » (édition 2025) ; un communiqué du 4 décembre 2025 porte sur un label Culture-Santé.",
     "pratiques_as": "Financement de projets artistiques en établissements de santé et médico-sociaux.",
     "point_focal": {
      "nom": null,
      "fonction": "Référent culture-santé (nom non trouvé)",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://lareunion.ars.sante.fr",
     "fiabilite": "probable",
     "sources": [
      "https://demarche.numerique.gouv.fr/commencer/culture-et-sante-a-la-reunion-appel-a-projets-2025",
      "https://www.lareunion.ars.sante.fr/system/files/2025-12/CP_ARS_Culture%20sant%C3%A9_Label_04122025.pdf"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "patients"
     ],
     "ce_quil_fait": "ARS : appel à projets Culture et Santé 2025 avec la DAC, label Culture & Santé pour établissements de santé.",
     "pertinence_etude": "Financeur art-santé.",
     "source_url": "https://demarche.numerique.gouv.fr/commencer/culture-et-sante-a-la-reunion-appel-a-projets-2025",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Université de La Réunion - LCF (UR 7390) et ICARE",
     "type": "Université/Laboratoire",
     "categorie": "recherche",
     "description": "Le Laboratoire LCF (Langues, Cultures et Francophonies, UR 7390) et le laboratoire ICARE (évalué par le HCERES en 2026) sont deux pôles SHS de l'université.",
     "pratiques_as": "Travaux sur les langues créoles, la poésie orale et les ateliers d'écriture (ex. Philippe Glâtre) ; colloque « Vivre ensemble » (mai 2024).",
     "point_focal": {
      "nom": null,
      "fonction": "Direction du laboratoire (nom à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://lcf.univ-reunion.fr",
     "fiabilite": "probable",
     "sources": [
      "https://lcf.univ-reunion.fr/fileadmin/Fichiers/LCF/PORTFOLIO-LCF-UR7390.pdf",
      "https://www.hceres.fr/sites/default/files/media/publications/rapports_evaluations/pdf/E2026-EV-9740478B-DER-ER-DER-PUR260025080-SHS4-ICARE-RF.pdf"
     ],
     "type_norm": "université / recherche",
     "disciplines": [
      "littérature/oralité"
     ],
     "ce_quil_fait": "Laboratoires LCF et ICARE : langues créoles, poésie orale, ateliers d'écriture.",
     "pertinence_etude": "Entretien 3 : chercheur à confirmer.",
     "source_url": "https://lcf.univ-reunion.fr/fileadmin/Fichiers/LCF/PORTFOLIO-LCF-UR7390.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "AFD - Direction régionale océan Indien (Saint-Denis)",
     "type": "Fondation",
     "categorie": "financeur",
     "description": "Direction régionale du groupe AFD couvrant La Réunion et l'océan Indien ; publie un bilan annuel (2024). Cofinanceur potentiel et relais du Fonds Metis.",
     "pratiques_as": "Financement d'équipements, éducation, lien social (fiches sectorielles).",
     "point_focal": {
      "nom": null,
      "fonction": "Direction régionale (nom non vérifié)",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.afd.fr/fr/direction-regionale/ocean-indien",
     "fiabilite": "probable",
     "sources": [
      "https://www.afd.fr/fr/direction-regionale/ocean-indien",
      "https://afd.fr/sites/default/files/2025-07/afd-bilan_ocean-indien-2024.pdf"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "ce_quil_fait": "Direction régionale de l'AFD couvrant La Réunion et l'océan Indien.",
     "pertinence_etude": "Relais du commanditaire.",
     "source_url": "https://www.afd.fr/fr/direction-regionale/ocean-indien",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Lire Écrire Agir Réunion (LEAR)",
     "type": "Association",
     "categorie": "developpement",
     "description": "Association d'alphabétisation / lutte contre l'illettrisme répertoriée sur la plateforme publique de bénévolat jeveuxaider.gouv.fr (existence en 2025-2026 à confirmer).",
     "pratiques_as": "Lutte contre l'illettrisme ; passerelles possibles avec ateliers d'écriture et d'oralité.",
     "point_focal": {
      "nom": null,
      "fonction": "Contact à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": null
     },
     "site": "https://www.jeveuxaider.gouv.fr/organisations/5587-association-lire-ecrire-agir-reunion-lear",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.jeveuxaider.gouv.fr/organisations/5587-association-lire-ecrire-agir-reunion-lear"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "littérature/oralité"
     ],
     "publics": [
      "adultes en illettrisme"
     ],
     "ce_quil_fait": "Association d'alphabétisation et de lutte contre l'illettrisme.",
     "pertinence_etude": "Passerelle avec ateliers d'écriture et oralité ; existence à reconfirmer.",
     "source_url": "https://www.jeveuxaider.gouv.fr/organisations/5587-association-lire-ecrire-agir-reunion-lear",
     "fiabilite_enrichissement": "a_confirmer"
    }
   ],
   "pratiques": [
    "Médiation « avec les habitants » et temps forts de proximité (Théâtre Luc Donat : Sentié Fah'âme, Bat' Karé).",
    "Actions territoriales et hors temps scolaire (Le Séchoir).",
    "Culture et Santé : appel à projets ARS/DAC 2025 ; projet de photographie avec des patients d'un centre de santé (thèse DUMAS).",
    "Ateliers de poésie orale et slam en lien avec le plurilinguisme (travaux Glâtre ; dossier slam lycée Bel-Air 2017).",
    "Programmations scolaires des scènes via le rectorat.",
    "Tiers-lieu Micro-Folie à La Possession (numérique culturel).",
    "Festivals jeune public intercommunaux (Bekali, TCO).",
    "Valorisation des expressions créoles (projet Kabardock)."
   ],
   "difficultes": [
    "Accès restreint à des données publiques consolidées sur les pratiques A&S (peu de rapports dédiés repérés).",
    "Dépendance aux financements publics et aux appels à projets annuels.",
    "Renouvellement simultané de plusieurs directions de structures (2025-2026).",
    "Illettrisme et barrières de langue pour la médiation écrite.",
    "Isolement des Hauts et des cirques, mobilité limitée.",
    "Éloignement de l'Hexagone et coût des tournées et de l'import de matériel.",
    "Faible structuration de la rémunération des artistes en médiation (à documenter)."
   ],
   "conditions_developpement": [
    "Faire du créole une langue de médiation à part entière.",
    "Mettre en réseau DAC, ARS, rectorat et collectivités autour d'un guichet A&S.",
    "Pérenniser les financements pluriannuels (contrats de filière, SCIN).",
    "S'appuyer sur les scènes labellisées comme organisateurs d'ateliers décentralisés.",
    "Former artistes et acteurs sociaux à la co-conception.",
    "Valoriser le maloya et les patrimoines vivants comme support d'actions mémorielles.",
    "Évaluer l'impact des projets avec des universités locales."
   ],
   "politiques_financements": [
    {
     "nom": "Culture et Santé à La Réunion (ARS/DAC)",
     "description": "Appel à projets 2025 ; label Culture-Santé (communiqué du 4 décembre 2025).",
     "url": "https://demarche.numerique.gouv.fr/commencer/culture-et-sante-a-la-reunion-appel-a-projets-2025"
    },
    {
     "nom": "Cadres d'intervention culture de la Région Réunion",
     "description": "Cultures régionales, musique, arts visuels, enseignement artistique ; AAP spectacles vivants et arts visuels 2025-26.",
     "url": "https://regionreunion.com/IMG/pdf/cadre_d_intervention_-_cultures_regionales.pdf"
    },
    {
     "nom": "Contrat de filière musiques actuelles (CNM, État, Région)",
     "description": "Deuxième contrat signé en 2024.",
     "url": "https://cnm.fr/wp-content/uploads/2024/06/CP-CDF-La-Reunion-10-juin-2024.pdf"
    },
    {
     "nom": "Contrat de ville 2024-2030 (La Réunion)",
     "description": "Cadre de la politique de la ville ; crédits culture éventuels à vérifier.",
     "url": "https://www.prefectures-regions.gouv.fr/irecontenu/telechargement/122764/910755/file/Contrat de ville_2024-2030.pdf"
    },
    {
     "nom": "Appel à projets « cohésion des territoires » (Région)",
     "description": "Cahier des charges 2023 et 2024.",
     "url": "https://regionreunion.com/IMG/pdf/cahier_des_charges_appel_a_projets_2024_cohesion_des_territoires-1.pdf"
    }
   ],
   "precedents_metis": [],
   "bibliographie": [
    {
     "ref": "Insee, « L'essentiel sur… La Réunion », consulté 2026.",
     "url": "https://www.insee.fr/fr/statistiques/4482473",
     "type": "web"
    },
    {
     "ref": "UNESCO, « Le maloya, musique, chants et danse de l'île de La Réunion », liste représentative du PCI, 2009 (élément 00249).",
     "url": "https://ich.unesco.org/fr/RL/le-maloya-musique-chants-et-danse-de-l-le-de-la-re-munion-00249",
     "type": "web"
    },
    {
     "ref": "Philippe Glâtre, « Ateliers de poésie orale et branchements langagiers à La Réunion », Glottopol (HAL hal-04060136).",
     "url": "https://halshs.archives-ouvertes.fr/hal-04060136v2/file/Ateliers%20de%20po%C3%A9sie%20orale%20et%20branchements%20langagiers%20%C3%A0%20La%20R%C3%A9union%20-%20Philippe%20Gl%C3%A2tre%20-%20glottopol-3326-2.pdf",
     "type": "article"
    },
    {
     "ref": "« Experience of an art photography project by patients of a multi-professional primary health care center in La Réunion », mémoire/thèse d'exercice (DUMAS).",
     "url": "https://dumas.ccsd.cnrs.fr/dumas-03546589",
     "type": "these"
    },
    {
     "ref": "CNM, communiqué : deuxième contrat de filière musiques actuelles La Réunion (État, DAC, CNM, Région), 10 juin 2024.",
     "url": "https://cnm.fr/wp-content/uploads/2024/06/CP-CDF-La-Reunion-10-juin-2024.pdf",
     "type": "rapport"
    },
    {
     "ref": "HCERES, rapport d'évaluation de l'unité ICARE (vague 2026), Université de La Réunion.",
     "url": "https://www.hceres.fr/sites/default/files/media/publications/rapports_evaluations/pdf/E2026-EV-9740478B-DER-ER-DER-PUR260025080-SHS4-ICARE-RF.pdf",
     "type": "rapport"
    },
    {
     "ref": "Université de La Réunion, portfolio du laboratoire LCF (UR 7390).",
     "url": "https://lcf.univ-reunion.fr/fileadmin/Fichiers/LCF/PORTFOLIO-LCF-UR7390.pdf",
     "type": "rapport"
    },
    {
     "ref": "DEPP, « Journée défense et citoyenneté 2025 : 14 % des jeunes rencontrent des difficultés de lecture ».",
     "url": "https://www.education.gouv.fr/depp/journee-defense-et-citoyennete-2025-14-des-jeunes-rencontrent-des-difficultes-de-lecture-506086",
     "type": "rapport"
    },
    {
     "ref": "Insee Analyses Réunion n°83, comparaison spatiale des prix 2022.",
     "url": "https://www.insee.fr/fr/statistiques/7647041",
     "type": "rapport"
    },
    {
     "ref": "Centre Inffo, « Outre-mer : un quart des jeunes ne sont ni en études, ni en emploi, ni en formation ».",
     "url": "https://www.centre-inffo.fr/site-regions-formation/actualites-regions/outre-mer-un-quart-des-jeunes-ne-sont-ni-en-etudes-ni-en-emploi-ni-en-formation",
     "type": "article"
    },
    {
     "ref": "AFD, Bilan Océan Indien 2024.",
     "url": "https://afd.fr/sites/default/files/2025-07/afd-bilan_ocean-indien-2024.pdf",
     "type": "rapport"
    },
    {
     "ref": "Mémoire en ligne, « Identité et spectacle vivant à La Réunion ».",
     "url": "https://www.memoireonline.com/03/08/959/m_identite-spectacle-vivant-la-reunion73.html",
     "type": "these"
    }
   ],
   "itw_strategiques": [
    {
     "nom": "Nicolas Stojcic",
     "profil": "expert local",
     "fonction": "Conseiller éducation artistique et territoires prioritaires, DAC La Réunion",
     "pourquoi": "Connaît l'ensemble des projets EAC et des quartiers prioritaires financés par l'État.",
     "contact": "nicolas.stojcic@culture.gouv.fr (publié sur la page de contact DAC)",
     "source": "https://www.culture.gouv.fr/regions/dac-de-la-reunion/contacter-la-dac-la-reunion"
    },
    {
     "nom": "Nathalie Quipandédié",
     "profil": "acteur de long cours",
     "fonction": "Codirectrice du Kabardock depuis janvier 2026 (programmatrice depuis 2005)",
     "pourquoi": "Vingt ans de programmation musicale et de liens avec acteurs éducatifs et associatifs.",
     "contact": null,
     "source": "https://www.culture.gouv.fr/presse/communiques-de-presse/nomination-de-nathalie-quipandedie-et-pheap-poeung-a-la-direction-du-karbadock-scene-de-musiques-actuelles-smac-de-le-port-la-reunion"
    },
    {
     "nom": "Philippe Glâtre (affiliation à confirmer) ou direction du laboratoire LCF",
     "profil": "universitaire",
     "fonction": "Chercheur en sociolinguistique (à confirmer) ; Université de La Réunion",
     "pourquoi": "Auteur d'un article sur les ateliers de poésie orale : lien entre plurilinguisme et création.",
     "contact": null,
     "source": "https://halshs.archives-ouvertes.fr/hal-04060136v2/file/Ateliers%20de%20po%C3%A9sie%20orale%20et%20branchements%20langagiers%20%C3%A0%20La%20R%C3%A9union%20-%20Philippe%20Gl%C3%A2tre%20-%20glottopol-3326-2.pdf"
    }
   ]
  },
  "entites_a_convier": [
   {
    "nom": "DAC La Réunion",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Pilote EAC, culture-santé et territoires prioritaires.",
    "contact": "Standard 02 62 21 91 71",
    "url": "https://www.culture.gouv.fr/regions/dac-de-la-reunion/contacter-la-dac-la-reunion",
    "type_norm": "institution publique",
    "disciplines": [
     "arts visuels"
    ],
    "publics": [
     "publics éloignés"
    ],
    "ce_quil_fait": "Fonds régional d'art contemporain : collection et médiation ; direction en renouvellement.",
    "pertinence_etude": "À confirmer ; potentiel avec publics éloignés.",
    "source_url": "https://lesfrac.com/wp-content/uploads/2024/11/APPEL-A-CANDIDATURE-DIRECTION-FRAC-REUNION.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Nicolas Stojcic (DAC, conseiller éducation artistique et territoires prioritaires)",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Entrée EAC / quartiers prioritaires.",
    "contact": "nicolas.stojcic@culture.gouv.fr (publié)",
    "url": "https://www.culture.gouv.fr/regions/dac-de-la-reunion/contacter-la-dac-la-reunion"
   },
   {
    "nom": "Fanny Stofft (DAC, conseillère éducation artistique et territoires prioritaires)",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Idem.",
    "contact": "fanny.stofft@culture.gouv.fr (publié)",
    "url": "https://www.culture.gouv.fr/regions/dac-de-la-reunion/contacter-la-dac-la-reunion"
   },
   {
    "nom": "Guilène Tacoun (DAC, conseillère musique, danse, publics empêchés)",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Publics empêchés, relations internationales.",
    "contact": "guilene.tacoun@culture.gouv.fr (publié)",
    "url": "https://www.culture.gouv.fr/regions/dac-de-la-reunion/contacter-la-dac-la-reunion"
   },
   {
    "nom": "Katia Leloutre (DAC, conseillère livre, lecture, langues de France)",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Langues de France, lecture, illettrisme.",
    "contact": "katia.leloutre@culture.gouv.fr (publié)",
    "url": "https://www.culture.gouv.fr/regions/dac-de-la-reunion/contacter-la-dac-la-reunion"
   },
   {
    "nom": "Théâtre Luc Donat",
    "type": "Scène nationale",
    "role_atelier": "organisateur_potentiel",
    "justification": "SCIN, médiation avec les habitants, Sud de l'île.",
    "contact": "Eric Juret (direction) ; contact@tld.re ; 02 62 27 24 36 (site officiel, 2026-11-26)",
    "url": "https://www.theatrelucdonat.re/contact",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "théâtre",
     "danse"
    ],
    "publics": [
     "habitants",
     "scolaires"
    ],
    "ce_quil_fait": "Scène conventionnée d'intérêt national « Art en territoire » au Tampon : médiation avec artistes, élèves et habitants, temps forts de proximité.",
    "pertinence_etude": "Organisateur recommandé : ancrage en territoire et médiation.",
    "source_url": "https://www.theatrelucdonat.re/",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Le Séchoir",
    "type": "Association",
    "role_atelier": "organisateur_potentiel",
    "justification": "Ouest, projets territoriaux, théâtre en rénovation (livraison prévue S2 2026).",
    "contact": "0262 34 31 38 ; Le K, 209 rue du Général Lambert, Saint-Leu (site officiel, 2026-11-26) ; l'adresse lesechoir@lesechoir.com de la première passe n'est pas confirmée",
    "url": "https://www.lesechoir.com/coordonnees/",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "cirque et arts de la rue",
     "musique"
    ],
    "publics": [
     "scolaires",
     "habitants"
    ],
    "ce_quil_fait": "Association et lieu pluridisciplinaire de Saint-Leu depuis 1998 : cirque, arts de la rue, festival Leu Tempo, actions scolaires et territoriales.",
    "pertinence_etude": "Organisateur potentiel ; direction à confirmer.",
    "source_url": "https://www.sceneensemble.com/wp-content/uploads/2025/02/la-reunion-lesechoir-com-annonce-direction-2025.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "La Cité des Arts",
    "type": "Tiers-lieu",
    "role_atelier": "organisateur_potentiel",
    "justification": "Capacité d'accueil à Saint-Denis (à confirmer).",
    "contact": "0262 92 09 90 ; formulaire https://www.citedesarts.re/Nous-contacter (site officiel, 2026-11-26)",
    "url": "https://www.citedesarts.re",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "arts visuels",
     "cinéma/audiovisuel",
     "théâtre"
    ],
    "publics": [
     "scolaires"
    ],
    "ce_quil_fait": "Équipement culturel de Saint-Denis (salles, école d'art, cinéma) avec rendez-vous scolaires et action culturelle.",
    "pertinence_etude": "Organisateur potentiel ; direction à confirmer.",
    "source_url": "https://www.citedesarts.re/IMG/pdf/annexe_1___note_contextuelle_cite_des_arts-2.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Kabardock",
    "type": "Association",
    "role_atelier": "organisateur_potentiel",
    "justification": "SMAC du Port, nouvelle codirection 2026, expressions créoles.",
    "contact": "Co-direction N. Quipandédié / P. Poeung (depuis janv. 2026) ; 0262 54 05 40 (site officiel)",
    "url": "https://www.culture.gouv.fr/presse/communiques-de-presse/nomination-de-nathalie-quipandedie-et-pheap-poeung-a-la-direction-du-karbadock-scene-de-musiques-actuelles-smac-de-le-port-la-reunion",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "musique"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "SMAC du Port gérée par l'association AGEMA : accompagnement d'artistes réunionnais et valorisation des expressions créoles.",
    "pertinence_etude": "Entretien 2 : codirection récente (2026) ; organisateur potentiel.",
    "source_url": "https://www.culture.gouv.fr/presse/communiques-de-presse/nomination-de-nathalie-quipandedie-et-pheap-poeung-a-la-direction-du-karbadock-scene-de-musiques-actuelles-smac-de-le-port-la-reunion",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "PRMA / RunMuzik",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Filière musicale, maloya.",
    "contact": "contact@runmuzik.fr",
    "url": "http://www.runmuzik.fr",
    "type_norm": "institution publique",
    "disciplines": [
     "arts visuels"
    ],
    "publics": [
     "publics éloignés"
    ],
    "ce_quil_fait": "Fonds régional d'art contemporain : collection et médiation ; direction en renouvellement.",
    "pertinence_etude": "À confirmer ; potentiel avec publics éloignés.",
    "source_url": "https://lesfrac.com/wp-content/uploads/2024/11/APPEL-A-CANDIDATURE-DIRECTION-FRAC-REUNION.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "TÉAT Réunion (Champ Fleuri, Plein Air)",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Théâtres du Département.",
    "contact": null,
    "url": "https://www.departement974.fr",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "théâtre",
     "danse"
    ],
    "publics": [
     "scolaires"
    ],
    "ce_quil_fait": "Théâtres départementaux (Champ Fleuri, Plein Air) : programmation tout public et scolaire, actions hors les murs en développement.",
    "pertinence_etude": "Équipement public départemental possible pour l'accueil.",
    "source_url": "https://www.leaderreunion.fr/en/les-theatres-departementaux-accueillent-un-nouveau-mecene/",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "CDNOI",
    "type": "Scène nationale",
    "role_atelier": "invite",
    "justification": "CDN de l'océan Indien.",
    "contact": null,
    "url": "https://www.culture.gouv.fr/presse/communiques-de-presse/nomination-de-lolita-tergemina-a-la-direction-du-centre-dramatique-national-de-l-ocean-indien",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "théâtre"
    ],
    "publics": [
     "scolaires"
    ],
    "ce_quil_fait": "Centre dramatique national de l'océan Indien (Saint-Denis) : programmation scolaire et ouverture océan Indien.",
    "pertinence_etude": "Ouverture régionale ; pratiques A&S à documenter.",
    "source_url": "https://www.culture.gouv.fr/presse/communiques-de-presse/nomination-de-lolita-tergemina-a-la-direction-du-centre-dramatique-national-de-l-ocean-indien",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "FRAC Réunion",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Art contemporain, médiation.",
    "contact": null,
    "url": "https://lesfrac.com/en/frac/frac-reunion/",
    "type_norm": "institution publique",
    "disciplines": [
     "arts visuels"
    ],
    "publics": [
     "publics éloignés"
    ],
    "ce_quil_fait": "Fonds régional d'art contemporain : collection et médiation ; direction en renouvellement.",
    "pertinence_etude": "À confirmer ; potentiel avec publics éloignés.",
    "source_url": "https://lesfrac.com/wp-content/uploads/2024/11/APPEL-A-CANDIDATURE-DIRECTION-FRAC-REUNION.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Théâtre Les Bambous (Saint-Benoît)",
    "type": "Scène nationale",
    "role_atelier": "invite",
    "justification": "Est de l'île, programmation scolaire publiée.",
    "contact": null,
    "url": "https://en.reunion.fr/offers/theatre-les-bambous-saint-benoit-en-578555"
   },
   {
    "nom": "Sakifo Musik Festival",
    "type": "Festival",
    "role_atelier": "invite",
    "justification": "Festival majeur du Sud.",
    "contact": null,
    "url": "https://www.sakifo.com",
    "type_norm": "festival",
    "disciplines": [
     "musique"
    ],
    "ce_quil_fait": "Festival de musiques actuelles à Saint-Pierre, accompagnement de la filière (Sakifo Records).",
    "pertinence_etude": "Démarches A&S à documenter.",
    "source_url": "https://www.sakifo.com/wp-content/uploads/2026/05/DP-Sakifo-26.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Région Réunion - service culture",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Financeur principal.",
    "contact": null,
    "url": "https://www.regionreunion.com",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "patients"
    ],
    "ce_quil_fait": "ARS : appel à projets Culture et Santé 2025 avec la DAC, label Culture & Santé pour établissements de santé.",
    "pertinence_etude": "Financeur art-santé.",
    "source_url": "https://demarche.numerique.gouv.fr/commencer/culture-et-sante-a-la-reunion-appel-a-projets-2025",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Département de La Réunion",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Théâtres départementaux, action sociale.",
    "contact": null,
    "url": "https://www.departement974.fr",
    "type_norm": "collectivité",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "scolaires",
     "publics en insertion"
    ],
    "ce_quil_fait": "Département : théâtres départementaux, sites culturels, politique sociale et d'insertion.",
    "pertinence_etude": "Levier social et culturel conjoint.",
    "source_url": "https://www.departement974.fr/sites/default/files/2025-12/COMMUNIQUE%20DE%20PRESSE_FE%CC%81%20LE%CC%80V%20SOLEY.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "ARS La Réunion",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Culture et Santé.",
    "contact": null,
    "url": "https://lareunion.ars.sante.fr",
    "type_norm": "institution publique",
    "disciplines": [
     "arts visuels"
    ],
    "publics": [
     "publics éloignés"
    ],
    "ce_quil_fait": "Fonds régional d'art contemporain : collection et médiation ; direction en renouvellement.",
    "pertinence_etude": "À confirmer ; potentiel avec publics éloignés.",
    "source_url": "https://lesfrac.com/wp-content/uploads/2024/11/APPEL-A-CANDIDATURE-DIRECTION-FRAC-REUNION.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Université de La Réunion (LCF, ICARE)",
    "type": "Université/Laboratoire",
    "role_atelier": "invite",
    "justification": "Recherche langues/cultures.",
    "contact": null,
    "url": "https://lcf.univ-reunion.fr",
    "type_norm": "université / recherche",
    "disciplines": [
     "littérature/oralité"
    ],
    "ce_quil_fait": "Laboratoires LCF et ICARE : langues créoles, poésie orale, ateliers d'écriture.",
    "pertinence_etude": "Entretien 3 : chercheur à confirmer.",
    "source_url": "https://lcf.univ-reunion.fr/fileadmin/Fichiers/LCF/PORTFOLIO-LCF-UR7390.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "AFD - direction régionale océan Indien",
    "type": "Fondation",
    "role_atelier": "invite",
    "justification": "Financeur / relais Metis.",
    "contact": null,
    "url": "https://www.afd.fr/fr/direction-regionale/ocean-indien",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "ce_quil_fait": "Direction régionale de l'AFD couvrant La Réunion et l'océan Indien.",
    "pertinence_etude": "Relais du commanditaire.",
    "source_url": "https://www.afd.fr/fr/direction-regionale/ocean-indien",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Rectorat de La Réunion (DAAC / programmation scolaire)",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Publie les programmations scolaires des scènes ; EAC.",
    "contact": null,
    "url": "https://www.ac-reunion.fr",
    "type_norm": "collectivité",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "scolaires",
     "publics en insertion"
    ],
    "ce_quil_fait": "Département : théâtres départementaux, sites culturels, politique sociale et d'insertion.",
    "pertinence_etude": "Levier social et culturel conjoint.",
    "source_url": "https://www.departement974.fr/sites/default/files/2025-12/COMMUNIQUE%20DE%20PRESSE_FE%CC%81%20LE%CC%80V%20SOLEY.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Lire Écrire Agir Réunion",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Illettrisme.",
    "contact": null,
    "url": "https://www.jeveuxaider.gouv.fr/organisations/5587-association-lire-ecrire-agir-reunion-lear",
    "type_norm": "association / collectif",
    "disciplines": [
     "littérature/oralité"
    ],
    "publics": [
     "adultes en illettrisme"
    ],
    "ce_quil_fait": "Association d'alphabétisation et de lutte contre l'illettrisme.",
    "pertinence_etude": "Passerelle avec ateliers d'écriture et oralité ; existence à reconfirmer.",
    "source_url": "https://www.jeveuxaider.gouv.fr/organisations/5587-association-lire-ecrire-agir-reunion-lear",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "TCO - Territoire de la Côte Ouest (festival Bekali)",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Festival jeune public intercommunal (flyer 2025).",
    "contact": null,
    "url": "https://www.tco.re/wp-content/uploads/2025/10/bekali-flyer-2025.pdf"
   },
   {
    "nom": "Héva Micro-Folie / tiers-lieu médiathèque (La Possession)",
    "type": "Tiers-lieu",
    "role_atelier": "invite",
    "justification": "Première Micro-Folie réunionnaise (DAC).",
    "contact": null,
    "url": "https://www.culture.gouv.fr/Regions/Dac-de-La-Reunion/Creation-Industries-Culturelles-Transmission-des-savoirs/Micro-Folies/Inauguration-de-la-premiere-Micro-Folie-reunionnaise-Tiers-Lieu-mediatheque-Heva-Micro-Folie-de-la-Possession"
   }
  ],
  "organisateur_recommande": {
   "nom": "Théâtre Luc Donat (Le Tampon)",
   "justification": "Scène conventionnée d'intérêt national « Art en territoire », contact public, médiation avec habitants et élèves déjà structurée, direction stable (Éric Juret) et ancrage dans le Sud. Réserve : excentré par rapport à Saint-Denis.",
   "alternative": "La Cité des Arts (Saint-Denis) ou Le Séchoir (Saint-Leu) ; confirmer capacités et gouvernance."
  },
  "sources_generales": [
   "https://www.insee.fr/fr/statistiques/4482473",
   "https://www.culture.gouv.fr/regions/dac-de-la-reunion/contacter-la-dac-la-reunion",
   "https://ich.unesco.org/fr/RL/le-maloya-musique-chants-et-danse-de-l-le-de-la-re-munion-00249"
  ],
  "date_verification": "2026-11-26"
 },
 {
  "id": "nouvelle-caledonie",
  "nom": "Nouvelle-Calédonie",
  "statut": "Collectivité sui generis de la République (titre XIII de la Constitution, accord de Nouméa de 1998) ; trois provinces (Sud, Nord, Îles Loyauté) ; avenir institutionnel en discussion (accords de Bougival 2025 et Élysée-Oudinot 2026, non encore inscrits dans la Constitution à la date des sources consultées)",
  "bassin": "Pacifique Sud — Mélanésie",
  "chef_lieu": "Nouméa",
  "coords": {
   "lat": -22.27,
   "lon": 166.45
  },
  "fuseau": "UTC+11",
  "accroche": "Un archipel où la coutume kanak, vingt-huit langues et un pays encore en négociation sur son statut font de chaque geste artistique un geste politique et social, et où la reconstruction après mai 2024 passe aussi par le lien.",
  "fiche_developpement": {
   "synthese": "La Nouvelle-Calédonie compte 264 596 habitants au recensement 2025, soit environ 6 800 de moins qu'en 2019 : première baisse mesurée depuis 1946. Les émeutes de mai 2024 ont provoqué une crise économique et sociale sans précédent : le gouvernement local en a évalué le coût à environ 2,2 milliards d'euros (plus de 260 milliards de F CFP) ; l'emploi privé a reculé de 18,4 % sur deux ans (ISEE, T3 2023 à T3 2025) et l'emploi salarié est retombé sous son niveau de 2008. Avant la crise, le territoire cumulait un PIB par habitant de 4,0 millions de F CFP (79 % du niveau français, 2023), une pauvreté monétaire de 24,8 % (2020, seuil calédonien), des inégalités élevées (Gini 0,39), un chômage BIT de 10,9 % (2023) et un écart de prix de 31 % avec l'Hexagone (2022). Le secteur du nickel, pilier économique, est en difficulté durable (production de 53 300 t en 2024 contre 82 800 t en 2014). Sur le plan politique, les provinciales du 28 juin 2026 ont donné 24 sièges aux loyalistes, 26 au camp indépendantiste (divisé en trois groupes) et 4 à l'Éveil océanien, sans majorité absolue (28) au Congrès ; un 19e gouvernement a été élu fin juillet 2026.",
   "indicateurs": [
    {
     "cle": "population",
     "label": "Population",
     "valeur": 264596,
     "valeur_affichee": "264 596",
     "unite": "habitants",
     "annee": "2025",
     "reference_france": "68,4 M (France entière)",
     "lecture": "Environ 6 800 habitants de moins qu'en 2019 (soit environ -2,5 %) ; premier recul mesuré depuis 1946. Chiffre relevé dans un titre de presse (Outremers 360) ; résultats authentifiés par le décret n° 2025-966 du 18 septembre 2025 (INSEE).",
     "source": "ISEE / INSEE, recensement 2025 (populations de référence) ; relayé par Outremers 360",
     "url": "https://outremers360.com/bassin-pacifique-appli/demographie-la-nouvelle-caledonie-compte-264-596-habitants-en-2025-cest-6-800-en-moins-en-six-ans",
     "fiabilite": "probable"
    },
    {
     "cle": "evolution_demographique",
     "label": "Évolution démographique",
     "valeur": -0.4,
     "valeur_affichee": "-0,4 % par an",
     "unite": "% par an",
     "annee": "2019-2025",
     "reference_france": "Population française en légère hausse",
     "lecture": "Taux annuel moyen calculé (-6 811 habitants, -2,5 % en six ans, environ -0,42 % par an) ; première baisse depuis 1946, départs nets accrus après mai 2024.",
     "source": "Insee-ISEE, recensements 2019 (271 407 hab.) et 2025 (264 596 hab.)",
     "url": "https://www.insee.fr/fr/statistiques/4924021",
     "fiabilite": "probable"
    },
    {
     "cle": "jeunes_moins_20",
     "label": "Part des moins de 20 ans",
     "valeur": 28.6,
     "valeur_affichee": "28,6",
     "unite": "%",
     "annee": "2023",
     "reference_france": "22,1 % (Hexagone, 2024)",
     "lecture": "Population jeune (32,0 % en 2014), mais en vieillissement : part des 65 ans et plus passée de 8,6 % à 11,2 %.",
     "source": "IEOM, Chiffres clés 2024 Nouvelle-Calédonie",
     "url": "https://www.ieom.fr/IMG/pdf/chiffres-cles_2024-nc.pdf",
     "fiabilite": "verifie",
     "reference_valeur": 22.1
    },
    {
     "cle": "pib_par_habitant",
     "label": "PIB par habitant",
     "valeur": 4015,
     "valeur_affichee": "4,015 M F CFP (environ 33 600 €)",
     "unite": "milliers de F CFP courants",
     "annee": "2023",
     "reference_france": "5 083 milliers de F CFP pour la France, soit un ratio calédonien d'environ 79 %",
     "lecture": "Niveau élevé pour la région mais très inégalement réparti ; croissance moyenne du PIB de seulement +0,5 % par an sur la décennie 2014-2023 (+3,3 % la décennie précédente). Conversion en euros calculée au taux fixe 1 € = 119,33 F CFP.",
     "source": "IEOM, Chiffres clés 2024 Nouvelle-Calédonie (données ISEE/CEROM)",
     "url": "https://www.ieom.fr/IMG/pdf/chiffres-cles_2024-nc.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "taux_pauvrete",
     "label": "Taux de pauvreté monétaire",
     "valeur": 24.8,
     "valeur_affichee": "24,8",
     "unite": "%",
     "annee": "2020",
     "reference_france": "14,4 % (Hexagone, 2022) ; attention, seuil non strictement comparable (seuil à 60 % du revenu médian calédonien)",
     "lecture": "Un quart de la population sous le seuil de pauvreté, contre 28,5 % en 2008 ; forts écarts entre Nord, Îles et agglomération de Nouméa. La crise de 2024 a très probablement aggravé la situation (données postérieures à confirmer).",
     "source": "IEOM, Chiffres clés 2024 (source ISEE, enquête budget consommation 2019-2020)",
     "url": "https://www.ieom.fr/IMG/pdf/chiffres-cles_2024-nc.pdf",
     "fiabilite": "verifie",
     "reference_valeur": 14.4
    },
    {
     "cle": "inegalites_gini",
     "label": "Indice de Gini des revenus",
     "valeur": null,
     "valeur_affichee": "0,39",
     "unite": "indice",
     "annee": "2019",
     "reference_france": "0,29 (Hexagone, 2022)",
     "lecture": "Inégalités nettement plus fortes qu'en France ; 0,41 en 2008. Indicateur retiré du comparateur (couverture 2/9 territoires).",
     "source": "IEOM, Chiffres clés 2024 Nouvelle-Calédonie",
     "url": "https://www.ieom.fr/IMG/pdf/chiffres-cles_2024-nc.pdf",
     "fiabilite": "verifie",
     "hors_comparateur": true
    },
    {
     "cle": "chomage",
     "label": "Taux de chômage (BIT)",
     "valeur": 10.9,
     "valeur_affichee": "10,9",
     "unite": "%",
     "annee": "2023",
     "reference_france": "7,3 % (France, 2024)",
     "lecture": "Donnée antérieure à la crise : le chômage a probablement fortement augmenté depuis 2024 ; la nouvelle enquête Forces de travail de l'ISEE est en cours.",
     "source": "IEOM, Chiffres clés 2024 (source ISEE, enquête Forces de travail)",
     "url": "https://www.ieom.fr/IMG/pdf/chiffres-cles_2024-nc.pdf",
     "fiabilite": "verifie",
     "reference_valeur": 7.3
    },
    {
     "cle": "emploi_prive",
     "label": "Évolution de l'emploi privé",
     "valeur": -18.4,
     "valeur_affichee": "-18,4",
     "unite": "% sur deux ans",
     "annee": "T3 2023 à T3 2025",
     "reference_france": "Sans objet",
     "lecture": "Après -2,1 % entre le T3 2024 et le T3 2025. Plus de 9 000 salariés ont perdu leur emploi depuis la crise selon l'ISEE (titre de presse) ; le niveau de l'emploi salarié en 2025 est retombé sous celui de 2008.",
     "source": "IEOM, L'économie de la Nouvelle-Calédonie en 2025 (source ISEE) ; Les Nouvelles Calédoniennes",
     "url": "https://www.ieom.fr/L-economie-de-la-Nouvelle-Caledonie-en-2025?lang=en",
     "fiabilite": "verifie"
    },
    {
     "cle": "cout_crise",
     "label": "Coût des émeutes de mai 2024 (évaluation gouvernement local)",
     "valeur": 2.2,
     "valeur_affichee": "environ 2,2 Md€ (plus de 260 Md F CFP)",
     "unite": "milliards d'euros",
     "annee": "2024",
     "reference_france": "Sans objet",
     "lecture": "Évaluation du gouvernement de la Nouvelle-Calédonie : destructions, pertes d'activité et dépenses publiques. Chiffre relevé dans des titres de presse (Boursorama/AFP, Les Nouvelles Calédoniennes, Outremers 360), non recoupé sur le document source.",
     "source": "Gouvernement de la Nouvelle-Calédonie via AFP/Boursorama",
     "url": "https://www.boursorama.com/actualite-economique/actualites-amp/nouvelle-caledonie-le-cout-de-la-crise-evalue-a-2-2-milliards-d-euros-selon-le-gouvernement-local-89eeca30cde1e5bcd417429cd08aff88",
     "fiabilite": "probable"
    },
    {
     "cle": "climat_affaires",
     "label": "Indicateur du climat des affaires (ICA)",
     "valeur": 91,
     "valeur_affichee": "91",
     "unite": "indice (100 = moyenne long terme)",
     "annee": "fin 2025",
     "reference_france": "Sans objet",
     "lecture": "Stabilisé après le creux du 2e trimestre 2024 mais nettement sous les niveaux 2021-2023. Production de crédits en baisse de 50,5 % vs 2023 ; consommation de ciment à un plus bas : le BTP reste en crise.",
     "source": "IEOM, L'économie de la Nouvelle-Calédonie en 2025",
     "url": "https://www.ieom.fr/L-economie-de-la-Nouvelle-Caledonie-en-2025?lang=en",
     "fiabilite": "verifie"
    },
    {
     "cle": "ecart_prix",
     "label": "Écart de prix avec l'Hexagone",
     "valeur": 31,
     "valeur_affichee": "31",
     "unite": "%",
     "annee": "2022",
     "reference_france": "Base Hexagone = 0",
     "lecture": "33 % en 2015 : la vie chère reste un facteur central de fragilité des ménages, en particulier dans le logement social.",
     "source": "IEOM, Chiffres clés 2024 (source ISEE, enquête comparaison spatiale des prix 2022)",
     "url": "https://www.ieom.fr/IMG/pdf/chiffres-cles_2024-nc.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "idh",
     "label": "Indice de développement humain (IDH)",
     "valeur": 0.79,
     "valeur_affichee": "0,79",
     "unite": "indice",
     "annee": "2010",
     "reference_france": "0,91 (France, 2022)",
     "lecture": "Donnée ancienne (dernière estimation disponible dans le tableau IEOM) ; ne reflète ni la crise ni les écarts entre provinces.",
     "source": "IEOM, Chiffres clés 2024 Nouvelle-Calédonie (PNUD/AFD)",
     "url": "https://www.ieom.fr/IMG/pdf/chiffres-cles_2024-nc.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "medecins",
     "label": "Densité de médecins généralistes",
     "valeur": 122,
     "valeur_affichee": "122",
     "unite": "pour 100 000 habitants",
     "annee": "2019",
     "reference_france": "147 (Hexagone, 2023)",
     "lecture": "Offre de soins inférieure à l'Hexagone et très concentrée sur le Grand Nouméa.",
     "source": "IEOM, Chiffres clés 2024 Nouvelle-Calédonie",
     "url": "https://www.ieom.fr/IMG/pdf/chiffres-cles_2024-nc.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "empreinte_carbone",
     "label": "Émissions de CO2 par habitant",
     "valeur": 19.0,
     "valeur_affichee": "19,0",
     "unite": "t CO2 éq. par habitant",
     "annee": "2022",
     "reference_france": "4,1 t (Hexagone)",
     "lecture": "Empreinte très élevée liée au nickel et à l'électricité fossile ; électricité renouvelable à 25,1 %.",
     "source": "IEOM, Chiffres clés 2024 Nouvelle-Calédonie",
     "url": "https://www.ieom.fr/IMG/pdf/chiffres-cles_2024-nc.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "nickel",
     "label": "Production métallurgique de nickel",
     "valeur": 53.3,
     "valeur_affichee": "53,3",
     "unite": "milliers de tonnes de nickel contenu",
     "annee": "2024",
     "reference_france": "Sans objet",
     "lecture": "Contre 82,8 milliers de tonnes en 2014 : fermetures et arrêts d'usines, forte dépendance de l'emploi et des recettes publiques.",
     "source": "IEOM, Chiffres clés 2024 Nouvelle-Calédonie",
     "url": "https://www.ieom.fr/IMG/pdf/chiffres-cles_2024-nc.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "langues_kanak",
     "label": "Langues kanak",
     "valeur": 28,
     "valeur_affichee": "28",
     "unite": "langues kanak",
     "annee": "2026",
     "reference_france": "Sans objet",
     "lecture": "Les langues kanak sont reconnues comme langues d'enseignement et de culture ; l'Académie des langues kanak (ALK) en assure la promotion. Chiffre issu de connaissances générales, à reconfirmer sur alk.nc.",
     "source": "Académie des langues kanak (à confirmer sur le site)",
     "url": "https://www.alk.nc",
     "fiabilite": "a_confirmer"
    },
    {
     "cle": "plus_60",
     "label": "Part des 60 ans et plus",
     "valeur": 14.5,
     "valeur_affichee": "14,5 %",
     "unite": "%",
     "annee": "2019 (recensement)",
     "reference_france": null,
     "lecture": "12,5 % en 2014 : le vieillissement s'accélère.",
     "source": "Insee-ISEE, « La croissance démographique fléchit nettement en Nouvelle-Calédonie entre 2014 et 2019 » ; ISEE, synthèse RP 2019",
     "url": "https://www.insee.fr/fr/statistiques/4924021",
     "fiabilite": "verifie"
    },
    {
     "cle": "sans_diplome",
     "label": "Sans diplôme ou brevet des collèges seulement (25-64 ans)",
     "valeur": 32,
     "valeur_affichee": "32 %",
     "unite": "%",
     "annee": "2019 (recensement)",
     "reference_france": null,
     "lecture": "Périmètre 25-64 ans (et non 15 ans et plus non scolarisés) : non strictement comparable ; 58 % en 1989.",
     "source": "ISEE, Synthèse du recensement de la population 2019",
     "url": "https://www.isee.nc/phocadownload/non_theme/publications/toutes_publications/Synthese/Recensement_population/syntheserp2019-pcpx-resultats.pdf",
     "fiabilite": "probable"
    },
    {
     "cle": "emploi_15_64",
     "label": "Taux d'emploi des 15-64 ans",
     "valeur": 61,
     "valeur_affichee": "61 %",
     "unite": "%",
     "annee": "2023",
     "reference_france": null,
     "lecture": "Taux d'emploi tel que publié dans le tableau de bord IEDOM-IEOM (enquêtes Emploi Insee, ISEE, ISPF).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "fecondite",
     "label": "Indice de fécondité",
     "valeur": 2.02,
     "valeur_affichee": "2,02",
     "unite": "enfants par femme",
     "annee": "2022",
     "reference_france": null,
     "lecture": "1,9 en 2019 (recensement).",
     "source": "ISEE, Bilan démographique 2022 (Synthèse n° 69, tableau 9)",
     "url": "https://isee.nc/sites/default/files/2025-11/bilan-demographique-2022_1.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "esperance_vie_f",
     "label": "Espérance de vie des femmes à la naissance",
     "valeur": 80.3,
     "valeur_affichee": "80,3 ans",
     "unite": "années",
     "annee": "2022",
     "reference_france": null,
     "lecture": "ISEE : 77,1 ans pour l'ensemble (moyenne 2018-2022), 76,9 ans en 2022.",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "esperance_vie_h",
     "label": "Espérance de vie des hommes à la naissance",
     "valeur": 74.2,
     "valeur_affichee": "74,2 ans",
     "unite": "années",
     "annee": "2022",
     "reference_france": null,
     "lecture": "ISEE : 77,1 ans pour l'ensemble (moyenne 2018-2022), 76,9 ans en 2022.",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    }
   ],
   "enjeux_cles": [
    "Reconstruction économique et sociale après mai 2024 : emploi privé -18,4 % en deux ans, crise du BTP, du crédit et de la confiance.",
    "Cohésion sociale et vivre-ensemble entre communautés (Kanak, Caldoches, populations d'origine wallisienne et futunienne, asiatique, etc.), dans un contexte de tension politique persistante.",
    "Jeunesse : une population jeune (28,6 % de moins de 20 ans) confrontée au décrochage, à l'insertion difficile et à la défiance envers les institutions ; la Chambre territoriale des comptes a jugé inefficace la formation professionnelle des jeunes éloignés de l'emploi (2026).",
    "Inégalités entre provinces et au sein de l'agglomération de Nouméa (logement social, quartiers prioritaires comme Magenta), pauvreté de 24,8 % (2020).",
    "Avenir institutionnel non stabilisé : accord de Bougival (juillet 2025), accord Élysée-Oudinot (janvier 2026), rejet du projet de loi constitutionnelle à l'Assemblée (2 avril 2026), provinciales du 28 juin 2026 sans majorité claire.",
    "Transmission des langues, savoirs et pratiques kanak et océaniens (coutume, 28 langues), dans l'école comme dans la vie sociale.",
    "Dépendance au nickel, empreinte carbone élevée et vulnérabilité climatique d'un territoire insulaire ; exode d'une partie de la population qualifiée."
   ],
   "odd_prioritaires": [
    1,
    4,
    8,
    10,
    11,
    16
   ]
  },
  "fiche_as": {
   "synthese": "La Nouvelle-Calédonie dispose d'un écosystème culturel dense et singulier, structuré autour de la culture kanak (Centre culturel Tjibaou, ADCK, Académie des langues kanak, Sénat coutumier) et d'institutions publiques à trois niveaux (gouvernement, provinces, communes). La démarche Arts & Sociétés y existe de fait (médiation culturelle en quartiers, éducation artistique et culturelle, valorisation des langues, culture et logement social) mais rarement sous cette étiquette et sans financements dédiés. Le précédent Metis de 2022 (« L'Homme, ce jardinier », fresques et ateliers dans quatre résidences de la SIC, avec la muraliste Virginie Purple) a montré à la fois l'appétit des habitants (plus de 300 participants sur trois éditions) et la fragilité du maillage : absence de médiateurs dans certaines communes, surcoût du double en temps et en budget à Koné. Les émeutes de mai 2024 et la crise budgétaire qui a suivi ont fragilisé les structures (le Théâtre de l'Île a annoncé qu'il disparaîtrait sans subvention fin septembre 2025, puis programme 19 spectacles en 2026 ; l'Origin Cinéma parle d'« année en mode survie »). La culture est aussi un terrain politiquement sensible : la coutume, le « destin commun » et le statut du pays traversent tout projet artistique. Le contexte favorise des projets de faire-lien, de mémoire et de jeunesse, à condition de les construire avec les autorités coutumières et les opérateurs de proximité.",
   "ecosysteme_institutionnel": "Le droit de la culture est largement décentralisé : la Nouvelle-Calédonie (gouvernement et Congrès) est compétente en matière de politique culturelle territoriale, de langues et d'enseignement (transfert de 2012), tandis que les trois provinces (Sud, Nord, Îles Loyauté) conduisent leurs propres politiques et financements (la province Sud annonce 145 millions de F CFP pour sa politique culturelle en 2026). Il n'y a pas de DRAC : l'État intervient par le haut-commissariat, des conventions et les crédits nationaux, et l'AFD (agence de Nouméa) finance le développement local, notamment le logement social via la SIC. Les opérateurs de référence sont l'ADCK-Centre culturel Tjibaou, le Musée de la Nouvelle-Calédonie (projet de nouveau musée « MuZ »), l'Académie des langues kanak, les centres culturels communaux (Nouméa, Mont-Dore, Dumbéa, Koné, etc.), le Sénat coutumier pour la parole coutumière et l'Université de la Nouvelle-Calédonie pour la recherche. Un comité de pilotage de valorisation et de soutien des grandes manifestations culturelles a été installé par le gouvernement en mars 2025. Vérification limitée : plusieurs de ces éléments ont été identifiés via des titres de presse et des sites officiels non relus intégralement (voir notes).",
   "acteurs": [
    {
     "nom": "Agence de développement de la culture kanak (ADCK) — Centre culturel Tjibaou",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Établissement public chargé de promouvoir la culture kanak, créé après les accords de Matignon-Oudinot ; gère le Centre culturel Tjibaou à Nouméa (inauguré en 1998, architecte Renzo Piano). Le site est en activité en 2026 (événements annoncés), avec des travaux de rénovation et de réaménagement sur le long terme évoqués par la presse.",
     "pratiques_as": "Programmation arts vivants, expositions, résidences, actions de médiation et de transmission, accueil de projets hors les murs. À explorer : partenariats santé, jeunesse et quartiers ; le Centre est aussi cité par la presse comme lieu d'accueil du futur MuZ.",
     "point_focal": {
      "nom": "Marie-Laure Vama",
      "fonction": "Directrice (page contact officielle) ; Nicolas Meite, secrétaire général ; Edouard Wamaï, président du conseil d'administration",
      "email": null,
      "telephone": null,
      "source_contact": "https://centretjibaou.nc/contact (consulté le 2026-11-26)"
     },
     "site": "https://centretjibaou.nc",
     "fiabilite": "verifie",
     "sources": [
      "https://centretjibaou.nc/english",
      "https://www.lnc.nc/article/pays/culture/20-ans-de-travaux-a-venir-pour-le-cct",
      "https://unidivers.fr/event/projection-immersive-du-film-au-dela-de-la-colere-centre-culturel-tjibaou-noumea-2026-09-23t2300000200/",
      "https://centretjibaou.nc/contact"
     ],
     "contact_generique": {
      "email": "adck@adck.nc",
      "telephone": "41 45 55 (la page affiche l'indicatif +678 ; l'indicatif de la Nouvelle-Calédonie est +687)",
      "adresse": "Rue des Accords de Matignon, B.P. 378, 98845 Nouméa Cedex"
     },
     "type_norm": "institution publique",
     "disciplines": [
      "patrimoine",
      "arts visuels",
      "danse",
      "musique"
     ],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "Établissement public de promotion de la culture kanak, gère le Centre culturel Tjibaou : arts vivants, expositions, résidences, médiation.",
     "pertinence_etude": "Organisateur recommandé et entretien 2.",
     "source_url": "https://centretjibaou.nc/english",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "La SIC (Société immobilière de Nouvelle-Calédonie)",
     "type": "Entreprise",
     "categorie": "hybride",
     "description": "Principal bailleur de logements sociaux du territoire (société d'économie mixte) ; partenaire direct du précédent Metis 2022. Son axe stratégique « lien social durable » en fait l'un des opérateurs de développement les plus ouverts à l'approche Arts & Sociétés.",
     "pratiques_as": "Co-organisation en 2022-2023 de quatre « rendez-vous sport et culture » dans ses résidences (Magenta, Dumbéa, Koné, Mont-Dore) : fresques, ateliers de médiation sur le thème « L'Homme, ce jardinier », mobilisation d'habitants, de médiateurs et d'universitaires. Création d'une association de résidents à Koné à la suite de l'événement.",
     "point_focal": {
      "nom": "Maeva Lecren, Christine Nuss et Emmanuelle Peudetour (référentes SIC citées dans le Retex Metis 2022, fonctions et présence actuelle à confirmer)",
      "fonction": "Référentes du projet côté SIC en 2023 (fonction exacte à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.sic.nc/nous-contacter/ (consulté le 2026-11-26) ; direction non nommée sur la page d'accueil"
     },
     "site": "https://www.sic.nc",
     "fiabilite": "probable",
     "sources": [
      "https://metis.afd.fr/wp-content/uploads/2024/09/NOUVELLECALEDONIE_2022.pdf",
      "https://www.afd.fr/fr/actualites/strategie-lien-social-vivre-ensemble-nouvelle-caledonie",
      "https://www.lnc.nc/article/logement-la-sic-cherche-a-tourner-la-page-de-deux-annees-de-crise-et-de-renoncements",
      "https://www.sic.nc/nous-contacter/",
      "https://www.sic.nc/lien-social-durable/"
     ],
     "contact_generique": {
      "email": "sic@sic.nc",
      "telephone": "28 23 16",
      "adresse": "15 rue Guynemer, Quartier Latin, BP 412, 98845 Nouméa Cedex",
      "formulaire": "https://www.sic.nc/nous-contacter/"
     },
     "type_norm": "entreprise culturelle",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "habitants de logements sociaux",
      "jeunesse"
     ],
     "ce_quil_fait": "Bailleur social, partenaire du projet Metis 2022 : « rendez-vous sport et culture » (fresques, ateliers) dans ses résidences.",
     "pertinence_etude": "Entretien 1 : précédent Metis ; organisateur potentiel.",
     "source_url": "https://metis.afd.fr/wp-content/uploads/2024/09/NOUVELLECALEDONIE_2022.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Virginie Purple (muraliste)",
     "type": "Artiste",
     "categorie": "culture",
     "description": "Muraliste calédonienne, artiste du projet Metis 2022 « L'Homme, ce jardinier » aux tours de Magenta à Nouméa.",
     "pratiques_as": "Fresque participative avec les habitants : petite fresque au pastel pour amorcer la participation, ateliers où les mères et les femmes se sont fortement impliquées, repérage d'un enfant peintre. Témoigne d'un fort rapport des femmes au jardin et à la terre.",
     "point_focal": {
      "nom": "Virginie Purple",
      "fonction": "Muraliste",
      "email": null,
      "telephone": null,
      "source_contact": "https://metis.afd.fr/en/project/man-the-gardener/"
     },
     "site": "https://metis.afd.fr/en/project/man-the-gardener/",
     "fiabilite": "verifie",
     "sources": [
      "https://metis.afd.fr/wp-content/uploads/2024/09/NOUVELLECALEDONIE_2022.pdf",
      "https://metis.afd.fr/en/project/man-the-gardener/"
     ],
     "type_norm": "artiste indépendant",
     "disciplines": [
      "arts visuels"
     ],
     "publics": [
      "habitants",
      "femmes"
     ],
     "ce_quil_fait": "Muraliste ayant mené la fresque participative « L'Homme, ce jardinier » aux tours de Magenta (Metis 2022).",
     "pertinence_etude": "Témoin d'une démarche participative en quartier.",
     "source_url": "https://metis.afd.fr/wp-content/uploads/2024/09/NOUVELLECALEDONIE_2022.pdf",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "AFD - Agence de Nouméa",
     "type": "Financeur",
     "categorie": "financeur",
     "description": "Agence locale du groupe AFD, rattachée à la direction régionale Océan Pacifique. Pilote le projet Metis 2022 via son enveloppe « appui associatif » et les « rendez-vous sport et culture » ; finance notamment la rénovation de la plus grande résidence de logement social de Nouméa.",
     "pratiques_as": "Relais du Fonds Metis sur le territoire ; connaissance fine de la SIC et du tissu associatif. Pas d'enveloppe de subvention propre (Retex 2022).",
     "point_focal": {
      "nom": "Virginie Bleitrach (directrice de l'agence en 2023 selon le Retex Metis ; fonction actuelle à confirmer)",
      "fonction": "Directrice de l'agence de Nouméa (2023)",
      "email": null,
      "telephone": null,
      "source_contact": "https://metis.afd.fr/wp-content/uploads/2024/09/NOUVELLECALEDONIE_2022.pdf"
     },
     "site": "https://www.afd.fr",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.afd.fr/fr/projets/renovation-de-la-plus-grande-residence-de-logement-social-de-noumea",
      "https://www.afd.fr/sites/default/files/2026-05/afd-presentation-ocean-pacifique-2026-web-fr.pdf"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "ce_quil_fait": "Agence locale de l'AFD, relais du Fonds Metis à Nouméa.",
     "pertinence_etude": "Relais du commanditaire.",
     "source_url": "https://www.afd.fr/fr/projets/renovation-de-la-plus-grande-residence-de-logement-social-de-noumea",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Académie des langues kanak (ALK)",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Institution de la Nouvelle-Calédonie chargée de fixer l'usage et de promouvoir les langues kanak ; organise notamment l'« Espace oralité » (5e édition) et des publications (dictionnaires, outils pédagogiques).",
     "pratiques_as": "Valorisation des langues kanak, outils pédagogiques (par exemple en langue oroe avec la province Sud), dictionnaires numériques en partenariat avec Princeton ; événements publics oraux.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Présidence / direction (à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.alk.nc"
     },
     "site": "https://www.alk.nc",
     "fiabilite": "probable",
     "sources": [
      "https://www.alk.nc/sites/default/files/evenements/5eme-edition-de-lespace-oralite-programme.pdf",
      "https://outremers360.com/bassin-pacifique-appli/nouvelle-caledonie-lacademie-des-langues-kanak-avec-lappui-de-la-province-sud-met-en-place-des-outils-pedagogiques-pour-preserver-la-langue-oroe"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "littérature/oralité"
     ],
     "ce_quil_fait": "Institution chargée des langues kanak : outils pédagogiques, dictionnaires numériques, « Espace oralité ».",
     "pertinence_etude": "Légitimité sur les langues et l'oralité.",
     "source_url": "https://www.alk.nc/sites/default/files/evenements/5eme-edition-de-lespace-oralite-programme.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Sénat coutumier de la Nouvelle-Calédonie",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Institution représentant les huit aires coutumières ; consultée sur les sujets touchant l'identité kanak. Son président a changé à plusieurs reprises (Yvon Kona, Ludovic Boula, puis Richard Poarairiwa selon les titres de presse : ordre et date à confirmer).",
     "pratiques_as": "Interlocuteur indispensable pour toute action associant coutume, patrimoine et transmission : légitimité pour les protocoles d'entrée en tribu et de geste coutumier.",
     "point_focal": {
      "nom": "Richard Poarairiwa (président selon un titre de presse, à confirmer)",
      "fonction": "Président du Sénat coutumier (à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.lnc.nc/article/richard-poarairiwa-nouveau-president-du-senat-coutumier"
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.lnc.nc/article/richard-poarairiwa-nouveau-president-du-senat-coutumier",
      "https://www.lnc.nc/article/l-appel-du-senat-coutumier-aux-institutions-pour-travailler-ensemble"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "patrimoine"
     ],
     "ce_quil_fait": "Institution coutumière des huit aires ; consultée sur les sujets d'identité kanak.",
     "pertinence_etude": "Incontournable pour les protocoles coutumiers.",
     "source_url": "https://www.lnc.nc/article/richard-poarairiwa-nouveau-president-du-senat-coutumier",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Université de la Nouvelle-Calédonie (UNC) - laboratoire TROCA, équipe ERALO et Observatoire des égalités",
     "type": "Université/Laboratoire",
     "categorie": "recherche",
     "description": "Université du territoire, avec des équipes travaillant sur les cultures, langues, arts et sociétés du Pacifique (TROCA, ERALO) et un Observatoire des égalités dont une livraison est datée de juin 2026. Les Presses de l'UNC (PUNC) publient des ouvrages de sciences humaines.",
     "pratiques_as": "Recherche sur les langues kanak et la société calédonienne ; mobilisation d'universitaires dans les ateliers de médiation des quartiers SIC en 2022-2023 (présentations scientifiques).",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Direction du laboratoire TROCA (à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.unc.nc/?p=16200"
     },
     "site": "https://www.unc.nc",
     "fiabilite": "probable",
     "sources": [
      "https://www.unc.nc/?p=16200",
      "https://eralo.unc.nc/wp-content/uploads/sites/7/2024/11/Article-RestitutionUNC_Optimal-categorisation-fr.pdf",
      "https://www.unc.nc/wp-content/uploads/2026/06/Observatoire-des-égalités04-24-06-2026-HD.pdf",
      "https://www.unc.nc"
     ],
     "contact_generique": {
      "telephone": "+687 290 290",
      "adresse": "Campus de Nouville, BP R4, 98851 Nouméa Cedex"
     },
     "type_norm": "université / recherche",
     "disciplines": [
      "littérature/oralité",
      "arts visuels"
     ],
     "ce_quil_fait": "Équipes TROCA et ERALO sur cultures, langues et arts du Pacifique ; ont appuyé des ateliers de médiation SIC.",
     "pertinence_etude": "Entretien 3 et organisateur potentiel (salles, neutralité).",
     "source_url": "https://www.unc.nc/?p=16200",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Province Sud - politique culturelle et patrimoine (dont Château Hagen)",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "La province Sud finance la culture (145 millions de F CFP annoncés pour 2026) et gère des sites patrimoniaux comme le Château Hagen à Nouméa, rouvert au public avec une nouvelle exposition et des ateliers pendant les vacances.",
     "pratiques_as": "Ateliers artistiques pour jeunes publics au Château Hagen, appels à projets culture, mois du patrimoine, soutien à l'ALK (langue oroe).",
     "point_focal": {
      "nom": "Sonia Backès (présidente de la province Sud d'après un titre de presse sur les provinciales de 2026 ; à confirmer)",
      "fonction": "Présidente de la province Sud (à confirmer) ; direction culture : nom à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.province-sud.nc"
     },
     "site": "https://www.province-sud.nc",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.lnc.nc/article/culture/la-province-sud-consacre-145-millions-de-francs-a-sa-politique-culturelle-en-2026",
      "https://www.lnc.nc/article/grand-noumea/noumea/vallee-des-colons/culture/le-chateau-hagen-rouvre-et-devoile-sa-nouvelle-exposition",
      "https://www.lavoixdefrance.fr/actualites/nouvelle-caledonie-backes-remporte-la-province-sud-le-congres-reste-bloque-a-24-sieges-contre-26-9206/"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "patrimoine"
     ],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "Province Sud : financement culturel, Château Hagen, appels à projets, soutien à l'ALK.",
     "pertinence_etude": "Financeur et site possible.",
     "source_url": "https://www.lnc.nc/article/culture/la-province-sud-consacre-145-millions-de-francs-a-sa-politique-culturelle-en-2026",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Province Nord - direction en charge de la culture",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "La province Nord conduit sa propre politique culturelle et patrimoniale (documentation « Pays 109 »). Territoire de brousse, à forte population kanak, où la médiation culturelle est moins développée (cas de Koné dans le Retex 2022).",
     "pratiques_as": "Soutien aux expositions et à la transmission (par exemple « La Grande Case » à Poindimié) ; à documenter.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Direction de la culture (intitulé exact à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.province-nord.nc"
     },
     "site": "https://www.province-nord.nc",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.province-nord.nc/sites/default/files/actions/thematiques/pays-109.pdf",
      "https://www.lnc.nc/article/nord/poindimie/culture/education/l-exposition-la-grande-case-pour-dix-jours-a-poindimie"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "patrimoine"
     ],
     "ce_quil_fait": "Province Nord : politique culturelle et patrimoniale de brousse.",
     "pertinence_etude": "À documenter.",
     "source_url": "https://www.province-nord.nc/sites/default/files/actions/thematiques/pays-109.pdf",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Province des Îles Loyauté - culture et patrimoine",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Province de Lifou, Maré, Ouvéa et Tiga, avec un fort ancrage coutumier ; lance une charte pour l'éducation artistique et culturelle à Lifou, soutient la Foire des îles Loyauté et le mois du patrimoine.",
     "pratiques_as": "Éducation artistique et culturelle à l'école (Lifou), festivals de chant, transmission des savoirs locaux.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Direction de la culture et du patrimoine (intitulé à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.lnc.nc/article/iles/lifou/une-charte-pour-l-education-artistique-et-culturelle"
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.lnc.nc/article/iles/lifou/une-charte-pour-l-education-artistique-et-culturelle",
      "https://www.lnc.nc/article/iles/lifou/le-mois-du-patrimoine-est-lance"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "patrimoine",
      "musique"
     ],
     "publics": [
      "scolaires"
     ],
     "ce_quil_fait": "Province des Îles : EAC à Lifou, festivals de chant, transmission des savoirs.",
     "pertinence_etude": "Perspective insulaire et coutumière.",
     "source_url": "https://www.lnc.nc/article/iles/lifou/une-charte-pour-l-education-artistique-et-culturelle",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Gouvernement de la Nouvelle-Calédonie (19e gouvernement) - secteur culture",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Le 19e gouvernement a été élu le 31 juillet 2026 par le Congrès (président Milakulo Tukumuli, vice-président Christopher Gygès, selon les titres de presse) ; les secteurs ont été attribués le 5 août 2026. Le membre chargé de la culture n'a pas pu être identifié faute d'accès au communiqué.",
     "pratiques_as": "Pilote la politique culturelle territoriale, l'ADCK, l'ALK et le comité de pilotage des grandes manifestations culturelles (2025) ; à documenter.",
     "point_focal": {
      "nom": "nom à confirmer (membre chargé de la culture)",
      "fonction": "Membre du gouvernement en charge de la culture (à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://gouv.nc/sites/default/files/atoms/files/2026.08.05_cp_attribution_des_secteurs_19e_gouvernement.pdf"
     },
     "site": "https://gouv.nc",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://gouv.nc/actualites/31-07-2026/election-des-membres-du-president-et-du-vice-president-du-19e-gouvernement",
      "https://gouv.nc/sites/default/files/atoms/files/2026.08.05_cp_attribution_des_secteurs_19e_gouvernement.pdf",
      "https://gouv.nc/sites/default/files/atoms/files/2025.03.04_cp_un_comite_de_pilotage_de_valorisation_et_de_soutien_des_grandes_manifestations_culturelles.pdf"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "ce_quil_fait": "Gouvernement : politique culturelle, tutelle de l'ADCK et de l'ALK.",
     "pertinence_etude": "Gouvernement renouvelé en 2026 : à reconfirmer.",
     "source_url": "https://gouv.nc/actualites/31-07-2026/election-des-membres-du-president-et-du-vice-president-du-19e-gouvernement",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Musée de la Nouvelle-Calédonie (projet MuZ)",
     "type": "Collectivité",
     "categorie": "culture",
     "description": "Musée territorial de Nouméa, en reconstruction/extension (projet de futur « MuZ »), dont la réouverture est incertaine selon la presse. Dépend du gouvernement de la Nouvelle-Calédonie.",
     "pratiques_as": "Médiation et collections (patrimoine kanak et océanien) ; opération de préfiguration au Centre culturel Tjibaou. À confirmer : état des lieux des actions hors les murs.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Direction du musée (à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://museenouvellecaledonie.gouv.nc"
     },
     "site": "https://museenouvellecaledonie.gouv.nc",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.lnc.nc/article/nouvelle-caledonie/culture/pourquoi-le-musee-de-la-nouvelle-caledonie-pourrait-rester-ferme",
      "https://www.lnc.nc/article/grand-noumea/noumea/culture/cinq-choses-a-savoir-sur-le-futur-muz",
      "https://www.lnc.nc/article/nouvelle-caledonie/culture/pour-decouvrir-l-esprit-du-futur-muz-rendez-vous-au-centre-culturel-tjibaou"
     ],
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "patrimoine"
     ],
     "ce_quil_fait": "Musée territorial de Nouméa en reconstruction (futur MuZ).",
     "pertinence_etude": "Réouverture incertaine ; à confirmer.",
     "source_url": "https://www.lnc.nc/article/nouvelle-caledonie/culture/pourquoi-le-musee-de-la-nouvelle-caledonie-pourrait-rester-ferme",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Théâtre de l'Île (Nouméa)",
     "type": "Association",
     "categorie": "culture",
     "description": "Théâtre de création et de diffusion de Nouméa. A déclaré en 2025 qu'il disparaîtrait sans subvention à la fin de septembre 2025, puis annonce 19 spectacles et des actions culturelles pour 2026 : il est donc en activité mais fragile.",
     "pratiques_as": "Actions culturelles (publics scolaires, jeunes) ; à documenter.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Direction (à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.lnc.nc/article/grand-noumea/noumea/culture/19-spectacles-et-des-actions-culturelles-pour-une-annee-2026-riche-au-theatre-de-l-ile"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.lnc.nc/article/grand-noumea/noumea/culture/19-spectacles-et-des-actions-culturelles-pour-une-annee-2026-riche-au-theatre-de-l-ile",
      "https://www.lnc.nc/article/nouvelle-caledonie/culture/sans-subventions-a-la-fin-du-mois-de-septembre-2025-le-theatre-de-l-ile-disparaitra"
     ],
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "théâtre"
     ],
     "publics": [
      "scolaires",
      "jeunesse"
     ],
     "ce_quil_fait": "Théâtre de création de Nouméa ; actions pour publics scolaires.",
     "pertinence_etude": "Situation financière fragile ; à documenter.",
     "source_url": "https://www.lnc.nc/article/grand-noumea/noumea/culture/19-spectacles-et-des-actions-culturelles-pour-une-annee-2026-riche-au-theatre-de-l-ile",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Ville de Nouméa - Rex, Théâtre de Poche, Centre d'art",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "La commune de Nouméa gère le cinéma municipal Rex (journée portes ouvertes en février 2025, accueil de festivals dont « La Première Séance »), le Théâtre de Poche (appel aux artistes pour la saison 2026) et un centre d'art (appel aux artistes 2026).",
     "pratiques_as": "Accueil de projets de création et de festivals ; programmation jeune public ; à documenter pour l'A&S.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Direction de la culture de la ville (à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.noumea.nc"
     },
     "site": "https://www.noumea.nc",
     "fiabilite": "probable",
     "sources": [
      "https://noumea.nc/sites/default/files/presses-2025/02/014-ip-journee-portes-ouvertes-rex-noumea-2202.pdf",
      "https://www.noumea.nc/sites/default/files/presses-2025/07/110-ip-appel-aux-artistes-centre-art-2026.pdf",
      "https://www.lnc.nc/article/grand-noumea/noumea/culture/la-ville-lance-un-appel-aux-artistes-pour-la-saison-culturelle-2026-du-theatre-du-poche"
     ],
     "type_norm": "collectivité",
     "disciplines": [
      "cinéma/audiovisuel",
      "théâtre",
      "arts visuels"
     ],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "Ville de Nouméa : Rex, Théâtre de Poche, Centre d'art ; accueil de festivals et jeune public.",
     "pertinence_etude": "Lieux d'accueil possibles.",
     "source_url": "https://noumea.nc/sites/default/files/presses-2025/02/014-ip-journee-portes-ouvertes-rex-noumea-2202.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Centre culturel du Mont-Dore (Boulari) et Cargo des Arts",
     "type": "Collectivité",
     "categorie": "culture",
     "description": "Équipement culturel communal du Mont-Dore (saisons de spectacles, aménagement d'une fosse, appel aux artistes) et lieu de création Cargo des Arts. Le Mont-Dore est l'une des quatre communes du projet SIC 2022-2023. L'existence d'une structure nommée « Mouv' » mentionnée dans le brief n'a pas pu être confirmée.",
     "pratiques_as": "Saisons pluridisciplinaires, accueil d'artistes, relations avec les habitants des quartiers ; à documenter.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Direction du centre culturel (à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.lnc.nc/article/grand-noumea/mont-dore/dans-les-coulisses-du-centre-culturel-de-boulari"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.lnc.nc/article/grand-noumea/mont-dore/dans-les-coulisses-du-centre-culturel-de-boulari",
      "https://www.newcaledonia.travel/offers/cargo-des-arts-mont-dore-en-4794391/"
     ],
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "habitants"
     ],
     "ce_quil_fait": "Équipement communal du Mont-Dore et lieu Cargo des Arts : saisons, accueil d'artistes.",
     "pertinence_etude": "Organisateur potentiel en périphérie.",
     "source_url": "https://www.lnc.nc/article/grand-noumea/mont-dore/dans-les-coulisses-du-centre-culturel-de-boulari",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Festival de cinéma jeunesse « La Première Séance »",
     "type": "Festival",
     "categorie": "culture",
     "description": "Festival de cinéma jeune public à Nouméa, qui a fêté sa 18e édition avec de nouveaux lieux et un invité international.",
     "pratiques_as": "Éducation à l'image, séances scolaires ; à documenter.",
     "point_focal": {
      "nom": "nom à confirmer",
      "fonction": "Organisation du festival (à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.lnc.nc/article/nouveaux-lieux-invite-international-pour-ses-18-ans-le-festival-la-premiere-seance-innove"
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.lnc.nc/article/nouveaux-lieux-invite-international-pour-ses-18-ans-le-festival-la-premiere-seance-innove",
      "https://www.lnc.nc/article/nouvelle-caledonie/culture/cinema/cinq-choses-a-savoir-sur-le-festival-de-cinema-jeunesse-la-premiere-seance"
     ],
     "type_norm": "festival",
     "disciplines": [
      "cinéma/audiovisuel"
     ],
     "publics": [
      "jeunesse",
      "scolaires"
     ],
     "ce_quil_fait": "Festival de cinéma jeune public de Nouméa (18e édition).",
     "pertinence_etude": "Éducation à l'image ; à documenter.",
     "source_url": "https://www.lnc.nc/article/nouveaux-lieux-invite-international-pour-ses-18-ans-le-festival-la-premiere-seance-innove",
     "fiabilite_enrichissement": "a_confirmer"
    }
   ],
   "pratiques": [
    "Fresque participative en logement social (Metis 2022, Magenta, Nouméa) : peinture murale co-construite avec les habitants autour du thème « L'Homme, ce jardinier », préparée par une petite fresque-appât au pastel et quatre ateliers de médiation.",
    "« Rendez-vous sport et culture » de l'AFD et de la SIC dans les résidences (Nouméa, Dumbéa, Koné, Mont-Dore) : événements festifs alliant sport, cuisine, stands associatifs et médiation culturelle, avec un « musée qui vient dans les quartiers ».",
    "Ateliers de médiation culturelle avec scientifiques universitaires, cuisine et travaux manuels dans les cités (Retex Metis 2022).",
    "Création d'une association de résidents à Koné à la suite d'un événement sport et culture ; sollicitation d'un nouveau concert par un ensemble musical participant.",
    "Éducation artistique et culturelle dans les écoles des Îles (charte pour l'EAC à Lifou, école qui « donne la vedette à l'art ») et ateliers jeune public au Château Hagen.",
    "Valorisation et transmission des langues kanak (ALK, Espace oralité, outils pédagogiques en langue oroe, dictionnaires en ligne).",
    "Festivals et événements fédérateurs (Festival Caledonia, Foire des îles Loyauté, festival de cinéma jeunesse « La Première Séance ») ; une réflexion sur « six mois pour donner un cap à la culture » est évoquée par la presse.",
    "Projets artistiques avec la jeunesse après la crise (par exemple l'article « Quand Barrage ouvre le dialogue avec la jeunesse ») : à documenter plus précisément.",
    "Pistes proposées dans le Retex 2022 : art performatif (troupe de break dance de Nouméa, stage de danse), projets de ramassage de déchets sur les plages avec audit, comme au Vanuatu et aux Fidji."
   ],
   "difficultes": [
    "Financements publics contraints par la crise budgétaire ; incertitude de survie de certaines structures (Théâtre de l'Île en 2025, Origin Cinéma « en mode survie »).",
    "Absence de médiateurs culturels dans certaines communes (Koné) : la SIC a dû tout porter, avec un budget et un temps doublés par rapport au prévu.",
    "Insularité, éloignement des communes de brousse et des îles, coûts de transport (frais de déplacement vers le Nord).",
    "Défiance et timidité des habitants des quartiers envers les propositions culturelles venues de l'extérieur ; risque d'appropriation de l'événement par des publics extérieurs au quartier (pratique de communication tardive à grande échelle en 2022).",
    "Contexte politique et sécuritaire : tension institutionnelle, absence de majorité au Congrès, effets de la crise sur la confiance et sur les équipements (écoles incendiées, par exemple l'école Louise de Greslan à Dumbéa).",
    "Faible structuration de l'approche Arts & Sociétés : peu de données consolidées, peu d'enveloppes dédiées, l'agence AFD de Nouméa n'a pas d'enveloppe de subvention propre (Retex 2022).",
    "Coût des captations audiovisuelles, ayant limité la documentation à une seule des quatre éditions.",
    "Écart de prix de 31 % avec l'Hexagone et inflation des coûts de production, y compris pour les artistes."
   ],
   "conditions_developpement": [
    "Associer dès le départ le porteur local (SIC, commune) à une grande réunion de cadrage, plutôt que de passer par l'agence AFD comme tampon (conseil du Retex 2022).",
    "Travailler avec les autorités coutumières (Sénat coutumier, aires coutumières) et avec l'ADCK pour la légitimité des projets.",
    "Maintenir des événements courts et locaux, en plusieurs sites, pour toucher des publics différents tout en prévoyant des médiateurs.",
    "S'appuyer sur les nouveaux axes sociaux des bailleurs (« lien social durable ») et sur l'ESS locale.",
    "Mobiliser la jeunesse via les arts urbains, la danse et le cinéma, en lien avec les dispositifs d'insertion et de lutte contre le décrochage.",
    "Soutenir les langues kanak et les formes orales (ALK), sources de projets A&S enracinés.",
    "Mettre en réseau les acteurs entre provinces (Sud, Nord, Îles) pour réduire les disparités d'accès à la médiation.",
    "Inclure un volet de documentation (vidéo, photo) dès le budget initial pour capitaliser."
   ],
   "politiques_financements": [
    {
     "nom": "Politique culturelle de la province Sud (145 M F CFP en 2026)",
     "description": "Enveloppe annoncée pour la politique culturelle 2026 ; appels à projets culture.",
     "url": "https://www.lnc.nc/article/culture/la-province-sud-consacre-145-millions-de-francs-a-sa-politique-culturelle-en-2026"
    },
    {
     "nom": "Comité de pilotage de valorisation et de soutien des grandes manifestations culturelles (gouvernement de la NC, 2025)",
     "description": "Instance créée en mars 2025 pour soutenir les grandes manifestations culturelles.",
     "url": "https://gouv.nc/sites/default/files/atoms/files/2025.03.04_cp_un_comite_de_pilotage_de_valorisation_et_de_soutien_des_grandes_manifestations_culturelles.pdf"
    },
    {
     "nom": "AFD - appui associatif et « rendez-vous sport et culture »",
     "description": "Enveloppe de l'agence de Nouméa ayant permis de rattacher le projet Metis 2022.",
     "url": "https://metis.afd.fr/wp-content/uploads/2024/09/NOUVELLECALEDONIE_2022.pdf"
    },
    {
     "nom": "Appels à projets en cours (culture, économie circulaire, innovation)",
     "description": "Appels à projets cités par la presse locale ; détail à relever.",
     "url": "https://www.lnc.nc/article/nouvelle-caledonie/economie/culture-economie-circulaire-ou-innovation-des-appels-a-projets-en-cours"
    },
    {
     "nom": "Charte pour l'éducation artistique et culturelle (province des Îles)",
     "description": "Cadre de l'EAC à Lifou.",
     "url": "https://www.lnc.nc/article/iles/lifou/une-charte-pour-l-education-artistique-et-culturelle"
    }
   ],
   "precedents_metis": [
    "Nouvelle-Calédonie 2022 : « L'Homme, ce jardinier » (Man the Gardener) - fresques et ateliers de médiation dans quatre résidences de la SIC (Magenta à Nouméa, Dumbéa, Koné, Mont-Dore), avec la muraliste Virginie Purple. Plus de 300 participants sur les trois premières éditions (Nouméa, Dumbéa, Koné), quatrième édition au Mont-Dore prévue fin 2023. Enseignements : associer la SIC dès le cadrage, prévoir des médiateurs, anticiper un budget double dans le Nord, budgéter la captation vidéo.",
    "Note de cohérence : le Retex 2022 évoque quatre fresques réalisées alors que trois éditions seulement avaient eu lieu ; le nombre exact de fresques à reconfirmer avec la SIC et l'AFD."
   ],
   "bibliographie": [
    {
     "ref": "Fonds Metis / AFD, Retex Metis 2022, volet Nouvelle-Calédonie « L'art au service du vivre-ensemble dans les logements sociaux de Nouvelle-Calédonie », 2023.",
     "url": "https://metis.afd.fr/wp-content/uploads/2024/09/NOUVELLECALEDONIE_2022.pdf",
     "type": "rapport"
    },
    {
     "ref": "Fonds Metis, fiche projet « Man the gardener » (New Caledonia, 2022, Street Art & Mural).",
     "url": "https://metis.afd.fr/en/project/man-the-gardener/",
     "type": "web"
    },
    {
     "ref": "IEOM, « Nouvelle-Calédonie : rapport annuel économique 2025 », 2026.",
     "url": "https://www.ieom.fr/IMG/pdf/rapport_annuel_nc_2025_-_bd2.pdf",
     "type": "rapport"
    },
    {
     "ref": "IEOM, « Chiffres clés 2024 - Nouvelle-Calédonie ».",
     "url": "https://www.ieom.fr/IMG/pdf/chiffres-cles_2024-nc.pdf",
     "type": "rapport"
    },
    {
     "ref": "IEOM, « L'économie de la Nouvelle-Calédonie en 2025 » (synthèse annuelle), avril 2026.",
     "url": "https://www.ieom.fr/L-economie-de-la-Nouvelle-Caledonie-en-2025?lang=en",
     "type": "rapport"
    },
    {
     "ref": "INSEE, « Populations de référence de Nouvelle-Calédonie de 2009 à 2025 », décembre 2025.",
     "url": "https://www.insee.fr/fr/statistiques/2122859",
     "type": "rapport"
    },
    {
     "ref": "Assemblée nationale, rapport sur le projet de loi constitutionnelle relatif à la Nouvelle-Calédonie (n° 2579), 2026.",
     "url": "https://www.assemblee-nationale.fr/dyn/17/rapports/cion_lois/l17b2579_rapport-fond.pdf",
     "type": "rapport"
    },
    {
     "ref": "Sénat, rapport n° 409 (2025-2026) sur le projet de loi constitutionnelle relatif à la Nouvelle-Calédonie.",
     "url": "https://www.senat.fr/rap/l25-409/l25-409_mono.html",
     "type": "rapport"
    },
    {
     "ref": "HCERES, rapport d'évaluation de l'Université de la Nouvelle-Calédonie et de ses unités de recherche, vague 2023.",
     "url": "https://hceres.fr/sites/default/files/media/publications/rapports_evaluations/pdf/C2023-EV-9830445S-DER-PUR230023372-RF.pdf",
     "type": "rapport"
    },
    {
     "ref": "Université de la Nouvelle-Calédonie, Observatoire des égalités, n° 4, 24 juin 2026.",
     "url": "https://www.unc.nc/wp-content/uploads/2026/06/Observatoire-des-égalités04-24-06-2026-HD.pdf",
     "type": "rapport"
    },
    {
     "ref": "Chambre territoriale des comptes de la Nouvelle-Calédonie / Cour des comptes, rapport sur la formation professionnelle (ROD2), 2026.",
     "url": "https://www.ccomptes.fr/sites/default/files/2026-09/ROD2_FormationProfessionnelle.pdf",
     "type": "rapport"
    },
    {
     "ref": "Jean-Marie Tjibaou, « La présence kanak », Odile Jacob, 1996.",
     "url": null,
     "type": "ouvrage"
    }
   ],
   "itw_strategiques": [
    {
     "nom": "Référente(s) du projet Metis à la SIC (Maeva Lecren, Christine Nuss ou Emmanuelle Peudetour, fonctions à confirmer)",
     "profil": "expert local",
     "fonction": "Équipe « lien social » de la Société immobilière de Nouvelle-Calédonie (à confirmer)",
     "pourquoi": "Retour d'expérience direct sur le projet Metis 2022 et sur l'ingénierie de terrain avec les habitants ; état de la SIC après la crise et de son axe « lien social durable ».",
     "contact": null,
     "source": "https://metis.afd.fr/wp-content/uploads/2024/09/NOUVELLECALEDONIE_2022.pdf"
    },
    {
     "nom": "Marie-Laure Vama",
     "profil": "acteur de long cours",
     "fonction": "Directrice de l'ADCK-Centre culturel Tjibaou (page contact officielle, 2026-11-26)",
     "pourquoi": "Vision de trente ans d'action culturelle kanak, de la relation avec la coutume et de la place du Centre dans la reconstruction ; point d'entrée vers les aires coutumières.",
     "contact": "adck@adck.nc ; 41 45 55 (contact générique publié)",
     "source": "https://centretjibaou.nc/contact"
    },
    {
     "nom": "nom à confirmer (direction du laboratoire TROCA, UNC)",
     "profil": "universitaire",
     "fonction": "Direction d'une unité de recherche arts / langues / cultures de l'UNC (le laboratoire TROCA n'apparaît pas dans la liste des équipes de la page unc.nc/recherche/equipes-de-recherche, qui cite ISEA, LARJE, ISLE, UMR Entropie, UMR ESPACE-DEV ; l'ISLE est à examiner)",
     "pourquoi": "Regard critique sur les arts, la coutume et le vivre-ensemble, mobilisation de l'UNC dans les actions de médiation, et accès à l'Observatoire des égalités.",
     "contact": null,
     "source": "https://www.unc.nc/?p=16200"
    }
   ]
  },
  "entites_a_convier": [
   {
    "nom": "ADCK - Centre culturel Tjibaou",
    "type": "Collectivité",
    "role_atelier": "organisateur_potentiel",
    "justification": "Lieu emblématique, légitimité coutumière et culturelle, capacité d'accueil et réseau kanak.",
    "contact": "Marie-Laure Vama, directrice ; adck@adck.nc ; 41 45 55 (site officiel, 2026-11-26)",
    "url": "https://centretjibaou.nc/contact",
    "type_norm": "institution publique",
    "disciplines": [
     "patrimoine",
     "arts visuels",
     "danse",
     "musique"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Établissement public de promotion de la culture kanak, gère le Centre culturel Tjibaou : arts vivants, expositions, résidences, médiation.",
    "pertinence_etude": "Organisateur recommandé et entretien 2.",
    "source_url": "https://centretjibaou.nc/english",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Société immobilière de Nouvelle-Calédonie (SIC)",
    "type": "Entreprise",
    "role_atelier": "organisateur_potentiel",
    "justification": "Porteur du précédent Metis 2022, logistique éprouvée et accès aux habitants des quartiers.",
    "contact": "sic@sic.nc ; 28 23 16 (siège, site officiel, 2026-11-26)",
    "url": "https://www.sic.nc/nous-contacter/",
    "type_norm": "entreprise culturelle",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "habitants de logements sociaux",
     "jeunesse"
    ],
    "ce_quil_fait": "Bailleur social, partenaire du projet Metis 2022 : « rendez-vous sport et culture » (fresques, ateliers) dans ses résidences.",
    "pertinence_etude": "Entretien 1 : précédent Metis ; organisateur potentiel.",
    "source_url": "https://metis.afd.fr/wp-content/uploads/2024/09/NOUVELLECALEDONIE_2022.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Université de la Nouvelle-Calédonie (UNC)",
    "type": "Université/Laboratoire",
    "role_atelier": "organisateur_potentiel",
    "justification": "Lieu neutre sur le campus de Nouville, recherche en arts et cultures, capacité d'accueil.",
    "contact": "Standard +687 290 290 ; campus de Nouville (site officiel, 2026-11-26)",
    "url": "https://www.unc.nc",
    "type_norm": "université / recherche",
    "disciplines": [
     "littérature/oralité",
     "arts visuels"
    ],
    "ce_quil_fait": "Équipes TROCA et ERALO sur cultures, langues et arts du Pacifique ; ont appuyé des ateliers de médiation SIC.",
    "pertinence_etude": "Entretien 3 et organisateur potentiel (salles, neutralité).",
    "source_url": "https://www.unc.nc/?p=16200",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Centre culturel du Mont-Dore (Boulari)",
    "type": "Collectivité",
    "role_atelier": "organisateur_potentiel",
    "justification": "Équipement culturel communal hors du centre de Nouméa, lié au projet SIC 2022-2023.",
    "contact": null,
    "url": "https://www.lnc.nc/article/grand-noumea/mont-dore/dans-les-coulisses-du-centre-culturel-de-boulari",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "habitants"
    ],
    "ce_quil_fait": "Équipement communal du Mont-Dore et lieu Cargo des Arts : saisons, accueil d'artistes.",
    "pertinence_etude": "Organisateur potentiel en périphérie.",
    "source_url": "https://www.lnc.nc/article/grand-noumea/mont-dore/dans-les-coulisses-du-centre-culturel-de-boulari",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "AFD - Agence de Nouméa",
    "type": "Financeur",
    "role_atelier": "invite",
    "justification": "Relais local du Fonds Metis et connaissance du tissu associatif et du logement social.",
    "contact": null,
    "url": "https://www.afd.fr",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "ce_quil_fait": "Agence locale de l'AFD, relais du Fonds Metis à Nouméa.",
    "pertinence_etude": "Relais du commanditaire.",
    "source_url": "https://www.afd.fr/fr/projets/renovation-de-la-plus-grande-residence-de-logement-social-de-noumea",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Gouvernement de la Nouvelle-Calédonie - direction en charge de la culture",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Politique culturelle territoriale, ADCK, ALK, musée.",
    "contact": null,
    "url": "https://gouv.nc",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "ce_quil_fait": "Gouvernement : politique culturelle, tutelle de l'ADCK et de l'ALK.",
    "pertinence_etude": "Gouvernement renouvelé en 2026 : à reconfirmer.",
    "source_url": "https://gouv.nc/actualites/31-07-2026/election-des-membres-du-president-et-du-vice-president-du-19e-gouvernement",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Province Sud - direction de la culture et du patrimoine",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Principal financeur de la culture, Château Hagen, appels à projets.",
    "contact": null,
    "url": "https://www.province-sud.nc",
    "type_norm": "collectivité",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Province Nord : politique culturelle et patrimoniale de brousse.",
    "pertinence_etude": "À documenter.",
    "source_url": "https://www.province-nord.nc/sites/default/files/actions/thematiques/pays-109.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Province Nord - direction en charge de la culture",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Représente le Nord, moins doté en médiation culturelle.",
    "contact": null,
    "url": "https://www.province-nord.nc",
    "type_norm": "collectivité",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Province Nord : politique culturelle et patrimoniale de brousse.",
    "pertinence_etude": "À documenter.",
    "source_url": "https://www.province-nord.nc/sites/default/files/actions/thematiques/pays-109.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Province des Îles Loyauté - direction en charge de la culture",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Représente Lifou, Maré, Ouvéa ; charte EAC.",
    "contact": null,
    "url": null,
    "type_norm": "collectivité",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Province Nord : politique culturelle et patrimoniale de brousse.",
    "pertinence_etude": "À documenter.",
    "source_url": "https://www.province-nord.nc/sites/default/files/actions/thematiques/pays-109.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Académie des langues kanak (ALK)",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Langues kanak, outils pédagogiques, événements oraux.",
    "contact": null,
    "url": "https://www.alk.nc",
    "type_norm": "institution publique",
    "disciplines": [
     "littérature/oralité"
    ],
    "ce_quil_fait": "Institution chargée des langues kanak : outils pédagogiques, dictionnaires numériques, « Espace oralité ».",
    "pertinence_etude": "Légitimité sur les langues et l'oralité.",
    "source_url": "https://www.alk.nc/sites/default/files/evenements/5eme-edition-de-lespace-oralite-programme.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Sénat coutumier",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Légitimité coutumière pour toute démarche A&S.",
    "contact": null,
    "url": null,
    "type_norm": "institution publique",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Institution coutumière des huit aires ; consultée sur les sujets d'identité kanak.",
    "pertinence_etude": "Incontournable pour les protocoles coutumiers.",
    "source_url": "https://www.lnc.nc/article/richard-poarairiwa-nouveau-president-du-senat-coutumier",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Musée de la Nouvelle-Calédonie / projet MuZ",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Médiation du patrimoine ; nouveau musée en préparation.",
    "contact": null,
    "url": "https://museenouvellecaledonie.gouv.nc",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Musée territorial de Nouméa en reconstruction (futur MuZ).",
    "pertinence_etude": "Réouverture incertaine ; à confirmer.",
    "source_url": "https://www.lnc.nc/article/nouvelle-caledonie/culture/pourquoi-le-musee-de-la-nouvelle-caledonie-pourrait-rester-ferme",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Château Hagen (province Sud)",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Ateliers artistiques jeune public et site patrimonial rouvert.",
    "contact": null,
    "url": "https://www.newcaledonia.travel/offers/chateau-hagen-noumea-en-3915816/",
    "type_norm": "collectivité",
    "disciplines": [
     "patrimoine"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Province Sud : financement culturel, Château Hagen, appels à projets, soutien à l'ALK.",
    "pertinence_etude": "Financeur et site possible.",
    "source_url": "https://www.lnc.nc/article/culture/la-province-sud-consacre-145-millions-de-francs-a-sa-politique-culturelle-en-2026",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Théâtre de l'Île",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Scène de création de Nouméa, actions culturelles ; structure fragile à soutenir.",
    "contact": null,
    "url": null,
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "théâtre"
    ],
    "publics": [
     "scolaires",
     "jeunesse"
    ],
    "ce_quil_fait": "Théâtre de création de Nouméa ; actions pour publics scolaires.",
    "pertinence_etude": "Situation financière fragile ; à documenter.",
    "source_url": "https://www.lnc.nc/article/grand-noumea/noumea/culture/19-spectacles-et-des-actions-culturelles-pour-une-annee-2026-riche-au-theatre-de-l-ile",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Ville de Nouméa - Rex, Théâtre de Poche, Centre d'art",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Équipements municipaux et programmation.",
    "contact": null,
    "url": "https://www.noumea.nc",
    "type_norm": "collectivité",
    "disciplines": [
     "cinéma/audiovisuel",
     "théâtre",
     "arts visuels"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Ville de Nouméa : Rex, Théâtre de Poche, Centre d'art ; accueil de festivals et jeune public.",
    "pertinence_etude": "Lieux d'accueil possibles.",
    "source_url": "https://noumea.nc/sites/default/files/presses-2025/02/014-ip-journee-portes-ouvertes-rex-noumea-2202.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Ville de Dumbéa (culture, médiation, résidences SIC)",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Une des communes du projet SIC ; médiation assurée par la ville pendant un mois en 2022-2023.",
    "contact": null,
    "url": "https://www.ville-dumbea.nc",
    "type_norm": "collectivité",
    "disciplines": [
     "patrimoine",
     "musique"
    ],
    "publics": [
     "scolaires"
    ],
    "ce_quil_fait": "Province des Îles : EAC à Lifou, festivals de chant, transmission des savoirs.",
    "pertinence_etude": "Perspective insulaire et coutumière.",
    "source_url": "https://www.lnc.nc/article/iles/lifou/une-charte-pour-l-education-artistique-et-culturelle",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Commune de Koné (service culture)",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Commune du Nord sans médiateur en 2022, association de résidents née du projet.",
    "contact": null,
    "url": null
   },
   {
    "nom": "Virginie Purple (muraliste)",
    "type": "Artiste",
    "role_atelier": "invite",
    "justification": "Artiste du précédent Metis ; témoignage direct.",
    "contact": null,
    "url": "https://metis.afd.fr/en/project/man-the-gardener/",
    "type_norm": "artiste indépendant",
    "disciplines": [
     "arts visuels"
    ],
    "publics": [
     "habitants",
     "femmes"
    ],
    "ce_quil_fait": "Muraliste ayant mené la fresque participative « L'Homme, ce jardinier » aux tours de Magenta (Metis 2022).",
    "pertinence_etude": "Témoin d'une démarche participative en quartier.",
    "source_url": "https://metis.afd.fr/wp-content/uploads/2024/09/NOUVELLECALEDONIE_2022.pdf",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Association des résidents de Koné",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Association née du projet SIC ; voix d'habitants.",
    "contact": null,
    "url": null
   },
   {
    "nom": "Festival « La Première Séance » (cinéma jeunesse)",
    "type": "Festival",
    "role_atelier": "invite",
    "justification": "Festival jeune public à Nouméa.",
    "contact": null,
    "url": "https://www.lnc.nc/article/nouvelle-caledonie/culture/cinema/cinq-choses-a-savoir-sur-le-festival-de-cinema-jeunesse-la-premiere-seance",
    "type_norm": "festival",
    "disciplines": [
     "cinéma/audiovisuel"
    ],
    "publics": [
     "jeunesse",
     "scolaires"
    ],
    "ce_quil_fait": "Festival de cinéma jeune public de Nouméa (18e édition).",
    "pertinence_etude": "Éducation à l'image ; à documenter.",
    "source_url": "https://www.lnc.nc/article/nouveaux-lieux-invite-international-pour-ses-18-ans-le-festival-la-premiere-seance-innove",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Cargo des Arts (Mont-Dore)",
    "type": "Tiers-lieu",
    "role_atelier": "invite",
    "justification": "Lieu de création du Mont-Dore.",
    "contact": null,
    "url": "https://www.newcaledonia.travel/offers/cargo-des-arts-mont-dore-en-4794391/",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "habitants"
    ],
    "ce_quil_fait": "Équipement communal du Mont-Dore et lieu Cargo des Arts : saisons, accueil d'artistes.",
    "pertinence_etude": "Organisateur potentiel en périphérie.",
    "source_url": "https://www.lnc.nc/article/grand-noumea/mont-dore/dans-les-coulisses-du-centre-culturel-de-boulari",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Origin Cinéma (Nouméa)",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Structure cinéma qui a traversé « une année en mode survie » et veut relancer la culture.",
    "contact": null,
    "url": "https://www.lnc.nc/article/nouvelle-caledonie/culture/apres-une-annee-en-mode-survie-l-origin-cinema-veut-remettre-la-culture-en-mouvement",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "théâtre"
    ],
    "publics": [
     "scolaires",
     "jeunesse"
    ],
    "ce_quil_fait": "Théâtre de création de Nouméa ; actions pour publics scolaires.",
    "pertinence_etude": "Situation financière fragile ; à documenter.",
    "source_url": "https://www.lnc.nc/article/grand-noumea/noumea/culture/19-spectacles-et-des-actions-culturelles-pour-une-annee-2026-riche-au-theatre-de-l-ile",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Médiateurs sociaux et associations de quartier (Magenta, Rivière-Salée, etc.)",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Intermédiaires de confiance auprès des habitants ; structures précises à identifier avec la SIC et la ville.",
    "contact": null,
    "url": null
   }
  ],
  "organisateur_recommande": {
   "nom": "ADCK - Centre culturel Tjibaou (Nouméa)",
   "justification": "Lieu emblématique et neutre à l'échelle du pays, doté d'une légitimité culturelle et coutumière reconnue par les trois provinces, avec capacité d'accueil et de logistique ; il permet d'inviter à la fois le Nord, les Îles et l'agglomération. À valider : disponibilité de la salle compte tenu des travaux annoncés, et position de la direction actuelle (nom à confirmer).",
   "alternative": "Société immobilière de Nouvelle-Calédonie (SIC), partenaire du précédent Metis, en lien avec l'agence AFD de Nouméa ; ou Centre culturel du Mont-Dore."
  },
  "sources_generales": [
   "https://www.ieom.fr/IMG/pdf/chiffres-cles_2024-nc.pdf",
   "https://www.ieom.fr/L-economie-de-la-Nouvelle-Caledonie-en-2025?lang=en",
   "https://www.insee.fr/fr/statistiques/2122859",
   "https://www.senat.fr/travaux-parlementaires/textes-legislatifs/la-loi-en-clair/projet-de-loi-constitutionnelle-relatif-a-la-nouvelle-caledonie.html",
   "https://www.banquedesterritoires.fr/nouvelle-caledonie-le-nouveau-report-des-elections-provinciales-publie-au-journal-officiel",
   "https://lcp.fr/actualites/nouvelle-caledonie-l-assemblee-nationale-rejette-le-projet-de-loi-constitutionnelle",
   "https://www.parlons-politique.fr/international/en-nouvelle-caledonie-le-vote-renforce-les-loyalistes-mais-laisse-le-territoire-sans-majorite-pour-gouverner_22380/",
   "https://metis.afd.fr/wp-content/uploads/2024/09/NOUVELLECALEDONIE_2022.pdf"
  ],
  "date_verification": "2026-11-26"
 },
 {
  "id": "polynesie",
  "nom": "Polynésie française",
  "statut": "Collectivité d'outre-mer à statut d'autonomie (« Pays d'outre-mer », art. 74 de la Constitution, loi organique de 2004)",
  "bassin": "Pacifique – Polynésie",
  "chef_lieu": "Papeete",
  "coords": {
   "lat": -17.5516,
   "lon": -149.5585
  },
  "fuseau": "UTC-10 (Tahiti) ; Marquises UTC-9:30, Gambier UTC-9",
  "accroche": "Un « fenua » de cinq archipels grands comme l'Europe où la danse, le chant et la langue tahitienne, bien vivants, servent déjà de langage commun entre l'école, la science et le développement.",
  "fiche_developpement": {
   "synthese": "La Polynésie française compte 279 500 habitants (fin 2025) sur cinq archipels, dont environ trois quarts aux Îles du Vent. La croissance démographique est presque nulle (+1,0 % entre 2017 et 2022), avec un solde migratoire négatif, une fécondité de 1,6 et un vieillissement rapide (moins de 20 ans : 28 % contre 33 % en 2014). Le PIB par habitant (19 391 €, 2023) ne représente qu'environ 46 % de celui de l'ensemble Hexagone-DROM, et les prix dépassent de 31 % ceux de la métropole. Le chômage recule (6,7 % en 2025) mais touche très fortement les jeunes (19,1 % des 15-29 ans en 2023). La dernière mesure de pauvreté, ancienne, atteignait 26 % en 2015 ; l'IDH est de 0,803 (2022), très élevé mais loin des 0,916 de la France.",
   "indicateurs": [
    {
     "cle": "population",
     "label": "Population",
     "valeur": 279500,
     "valeur_affichee": "279 500",
     "unite": "habitants",
     "annee": "31/12/2025",
     "reference_france": "≈ 68 M (France entière)",
     "lecture": "Stable en 2025 ; recensement 2022 : 278 786 hab. (+1,0 % en cinq ans, soit ≈ 570 personnes par an) ; solde migratoire déficitaire d'environ 1 350 par an (estimation).",
     "source": "ISPF, Bilan démographique 2025 (juil. 2026) ; ISPF, Résultats du RP 2022",
     "url": "https://www.tntvnews.pf/tntv/wp-content/uploads/2026/07/1536_Bilan_demographique_2025_f586c2eb12.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "repartition_archipels",
     "label": "Concentration de la population aux Îles du Vent",
     "valeur": 209980,
     "valeur_affichee": "209 980 (≈ 75 %)",
     "unite": "habitants",
     "annee": "2022",
     "reference_france": "—",
     "lecture": "Îles du Vent 209 980 ; Îles Sous-le-Vent 36 000 ; Tuamotu-Gambier 16 730 (-0,9 % vs 2017) ; Marquises 9 480 (+1,4 %) ; Australes 6 590 (-5,4 %). Les archipels éloignés se vident.",
     "source": "ISPF, Résultats du recensement 2022",
     "url": "https://www.ispf.pf/content/uploads/1396_Resultats_RP_2022_a874a14e47.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "moins_20",
     "label": "Part des moins de 20 ans",
     "valeur": 28,
     "valeur_affichee": "28 %",
     "unite": "% de la population",
     "annee": "01/01/2025",
     "reference_france": "22,1 % (Hexagone, 2025)",
     "lecture": "Contre 33 % en 2014 : vieillissement rapide (60 ans et + : 15 % contre 10 %). Fécondité à 1,6 enfant par femme en 2025, plus bas historique (2,2 en 2005).",
     "source": "IEOM, Polynésie française – chiffres clés 2024 ; ISPF, Bilan démographique 2025",
     "url": "https://www.ieom.fr/IMG/pdf/polynesie_francaise_chiffres_cles_2024.pdf",
     "fiabilite": "verifie",
     "reference_valeur": 22.1
    },
    {
     "cle": "pib_hab",
     "label": "PIB par habitant",
     "valeur": 19391,
     "valeur_affichee": "19 391",
     "unite": "€ courants",
     "annee": "PIB 2023 (pop. 01/01/2025)",
     "reference_france": "42 594 € (Hexagone + DROM) ; ratio ≈ 46 %",
     "lecture": "PIB total 5,41 Md€ en 2023 (4,27 Md€ en 2014). Le ratio de 46 % est calculé par nos soins à partir des deux valeurs publiées.",
     "source": "IEOM, chiffres clés 2024",
     "url": "https://www.ieom.fr/IMG/pdf/polynesie_francaise_chiffres_cles_2024.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "chomage",
     "label": "Taux de chômage (BIT)",
     "valeur": 6.7,
     "valeur_affichee": "6,7 %",
     "unite": "% des actifs",
     "annee": "2025",
     "reference_france": "7,3 % (Hexagone + DROM hors Mayotte, 2024)",
     "lecture": "7,5 % en 2024 ; 8,5 % en 2023. Le halo du chômage reste large (17 % ; 11 200 personnes en 2025 selon l'IEOM) ; en 2023, chômage et halo représentaient 14,0 % de la population en âge de travailler (ISPF). Taux d'emploi des 15-64 ans : 57,5 % en 2025 (57,7 % en 2024).",
     "source": "IEOM, synthèse annuelle PF 2025 (avril 2026) d'après ISPF",
     "url": "https://www.ieom.fr/IMG/pdf/synthese_annuelle_pf_2025.pdf",
     "fiabilite": "verifie",
     "reference_valeur": 7.3
    },
    {
     "cle": "chomage_jeunes",
     "label": "Chômage des 15-29 ans",
     "valeur": 19.1,
     "valeur_affichee": "19,1 %",
     "unite": "% des actifs de la classe d'âge",
     "annee": "2023",
     "reference_france": "—",
     "lecture": "La tranche 15-24 ans n'est pas publiée dans la source consultée. La Chambre territoriale des comptes relève +200 jeunes chômeurs et un halo de 12 % de la classe d'âge en 2023.",
     "source": "ISPF, Résultats de l'enquête emploi 2023 ; CTC, politique en faveur de la jeunesse (2024)",
     "url": "https://www.ispf.pf/content//uploads/1408_Resultats_enquete_emploi_2023_c1d58c8bd6.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "neet",
     "label": "Jeunes NEET (ni emploi, ni études, ni formation)",
     "valeur": null,
     "valeur_affichee": "non trouvé",
     "unite": "%",
     "annee": "—",
     "reference_france": "—",
     "lecture": "Indicateur non publié dans les sources consultées (ISPF enquête emploi 2023 ; CTC 2024). À demander à l'ISPF. La CTC note un taux d'emploi d'environ 47 % en 2023 pour les jeunes sortis du système éducatif sans diplôme.",
     "source": "ISPF ; CTC 2024",
     "url": "https://www.ccomptes.fr/sites/default/files/2024-10/PFR2024014_0.pdf",
     "fiabilite": "a_confirmer"
    },
    {
     "cle": "diplomes",
     "label": "Part des 15 ans et plus titulaires du baccalauréat",
     "valeur": 37,
     "valeur_affichee": "37 %",
     "unite": "% des 15 ans et plus",
     "annee": "2022",
     "reference_france": "—",
     "lecture": "31 % en 2017. Le chômage des non-diplômés (9,9 % en 2023) reste proche de celui des bacheliers (9,1 %) ; il tombe à 3,7 % dans le supérieur. La part des 25-34 ans sans diplôme n'a pas été trouvée.",
     "source": "ISPF, Résultats du RP 2022 ; ISPF, enquête emploi 2023",
     "url": "https://www.ispf.pf/content/uploads/1396_Resultats_RP_2022_a874a14e47.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "lecture_jdc",
     "label": "Difficultés de lecture (JDC)",
     "valeur": null,
     "valeur_affichee": "non trouvé",
     "unite": "%",
     "annee": "—",
     "reference_france": "14 % des jeunes en France (JDC 2025)",
     "lecture": "Chiffre spécifique à la Polynésie non retrouvé ; la CTC 2024 n'en cite pas. À demander à la DEPP / au vice-rectorat.",
     "source": "DEPP, JDC 2025",
     "url": "https://www.ccomptes.fr/sites/default/files/2024-10/PFR2024014_0.pdf",
     "fiabilite": "a_confirmer",
     "reference_valeur": 14.0
    },
    {
     "cle": "pauvrete",
     "label": "Taux de pauvreté relative monétaire (seuil 60 % du revenu médian)",
     "valeur": 26,
     "valeur_affichee": "26 %",
     "unite": "% de la population",
     "annee": "2015",
     "reference_france": "14,4 % (Hexagone, 2022) ; 15,4 % (2023)",
     "lecture": "Donnée ancienne (enquête Budget des familles 2015) : 27,6 % en 2009. Une nouvelle enquête Budget des familles est prévue en 2025 pour actualiser le seuil. Le taux est de 15,4 % en métropole en 2023 (Insee).",
     "source": "CTC Polynésie, rapport sur la pauvreté (2025) citant l'ISPF ; Insee",
     "url": "https://www.ccomptes.fr/sites/default/files/2025-10/PFR2025011.pdf",
     "fiabilite": "verifie",
     "reference_valeur": 14.4
    },
    {
     "cle": "inegalites",
     "label": "Indice de Gini des revenus",
     "valeur": null,
     "valeur_affichee": "0,40",
     "unite": "indice",
     "annee": "2015",
     "reference_france": "0,29 (Hexagone)",
     "lecture": "Rapport interdéciles de 9 aux Îles du Vent contre 3,6 dans l'Hexagone (ISPF, diagnostic territorial 2022). Indicateur retiré du comparateur (couverture 2/9 territoires).",
     "source": "CTC Polynésie, 2025, p. 17, citant l'ISPF",
     "url": "https://www.ccomptes.fr/sites/default/files/2025-10/PFR2025011.pdf",
     "fiabilite": "verifie",
     "hors_comparateur": true
    },
    {
     "cle": "logement",
     "label": "Ménages avec au moins un manque d'équipement du logement",
     "valeur": 15,
     "valeur_affichee": "15 %",
     "unite": "% des ménages (hors Tuamotu-Gambier)",
     "annee": "2022",
     "reference_france": "—",
     "lecture": "≈ 11 500 foyers, 38 500 personnes ; 1 100 ménages cumulent cinq manques ou plus. 19 % en 2012. Selon l'ISPF, 1 à 2 % des ménages vivent des difficultés très lourdes.",
     "source": "ISPF, via Tahiti Infos (14/07/2024)",
     "url": "https://www.tahiti-infos.com/Ce-que-le-dernier-recensement-nous-dit-de-la-pauvrete_a224964.html",
     "fiabilite": "probable"
    },
    {
     "cle": "idh",
     "label": "Indice de développement humain",
     "valeur": 0.803,
     "valeur_affichee": "0,803",
     "unite": "indice",
     "annee": "2022 (publié juin 2026)",
     "reference_france": "0,916 (France hexagonale, 27e rang)",
     "lecture": "72e rang mondial ; 0,780 en 2012. Scolarisation moyenne 9,9 ans (France : 11,7). RNB/hab. 22 250 $PPA, soit 40 % du niveau hexagonal.",
     "source": "IEOM / ISPF / AFD (partenariat CEROM), relayé par Outremers 360",
     "url": "https://outremers360.com/bassin-pacifique-appli/indice-de-developpement-humain-la-polynesie-gagne-du-terrain-mais-reste-loin-de-lhexagone",
     "fiabilite": "probable"
    },
    {
     "cle": "prix",
     "label": "Écart de prix avec la métropole",
     "valeur": 31,
     "valeur_affichee": "+31 %",
     "unite": "%",
     "annee": "2023",
     "reference_france": "—",
     "lecture": "39 % en 2015. Inflation moyenne 1,3 % en 2025 (1,2 % en 2024 ; 3,3 % en 2023).",
     "source": "IEOM, chiffres clés 2024 ; synthèse annuelle 2025",
     "url": "https://www.ieom.fr/IMG/pdf/polynesie_francaise_chiffres_cles_2024.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "tourisme",
     "label": "Fréquentation touristique (indicateur spécifique : dépendance au tourisme)",
     "valeur": 281277,
     "valeur_affichee": "281 277",
     "unite": "visiteurs",
     "annee": "2025",
     "reference_france": "—",
     "lecture": "Troisième record consécutif (+7 %). En 2024, les exportations ne couvraient que 5 % des importations. Les perles, ressource culturelle et économique, ont vu leurs recettes d'exportation divisées par deux en 2024 (7 Md XPF contre 17 Md).",
     "source": "IEOM, synthèse annuelle PF 2025 ; IEOM, L'économie de la PF 2024",
     "url": "https://www.ieom.fr/IMG/pdf/synthese_annuelle_pf_2025.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "plus_60",
     "label": "Part des 60 ans et plus",
     "valeur": 14.9,
     "valeur_affichee": "14,9 %",
     "unite": "%",
     "annee": "2022 (recensement)",
     "reference_france": null,
     "lecture": "Somme des 60-74 ans (11,4 %) et des 75 ans et plus (3,5 %) ; 8,7 % en 2007.",
     "source": "ISPF, Fiche géographique Polynésie française 2024 (Points Référence n° 1414, RP 2022)",
     "url": "https://www.ispf.pf/fiches-geo/2024/pdf/Fiche%20g%C3%A9ographique%20-%20Polyn%C3%A9sie%20fran%C3%A7aise.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "evolution_demo",
     "label": "Évolution démographique",
     "valeur": 0.2,
     "valeur_affichee": "+0,2 % par an environ",
     "unite": "% par an",
     "annee": "2017-2022",
     "reference_france": null,
     "lecture": "+1,0 % sur cinq ans (environ +570 habitants par an), soit environ +0,2 % par an ; population stable entre 2024 et 2025 (279 500).",
     "source": "ISPF, Résultats du recensement 2022 (278 786 hab.)",
     "url": "https://www.ispf.pf/content/uploads/1396_Resultats_RP_2022_a874a14e47.pdf",
     "fiabilite": "probable"
    },
    {
     "cle": "sans_diplome",
     "label": "Sans diplôme ou au plus CEP / brevet (15 ans et plus non scolarisés)",
     "valeur": 46.2,
     "valeur_affichee": "46,2 %",
     "unite": "%",
     "annee": "2022 (recensement)",
     "reference_france": null,
     "lecture": "Somme calculée : aucun diplôme 30,2 % + certificat d'études ou brevet 16,0 %, pour être comparable aux DROM.",
     "source": "ISPF, Fiche géographique Polynésie française 2024 (RP 2022)",
     "url": "https://www.ispf.pf/fiches-geo/2024/pdf/Fiche%20g%C3%A9ographique%20-%20Polyn%C3%A9sie%20fran%C3%A7aise.pdf",
     "fiabilite": "probable"
    },
    {
     "cle": "emploi_15_64",
     "label": "Taux d'emploi des 15-64 ans",
     "valeur": 58,
     "valeur_affichee": "58 %",
     "unite": "%",
     "annee": "2024",
     "reference_france": null,
     "lecture": "Taux d'emploi tel que publié dans le tableau de bord IEDOM-IEOM (enquêtes Emploi Insee, ISEE, ISPF).",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "fecondite",
     "label": "Indice de fécondité",
     "valeur": 1.6,
     "valeur_affichee": "1,6",
     "unite": "enfants par femme",
     "annee": "2025",
     "reference_france": null,
     "lecture": "1,8 en 2023 : niveau le plus bas jamais observé.",
     "source": "ISPF, Bilan démographique 2025 (n° 1536)",
     "url": "https://www.tntvnews.pf/tntv/wp-content/uploads/2026/07/1536_Bilan_demographique_2025_f586c2eb12.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "mortalite_inf",
     "label": "Mortalité infantile",
     "valeur": 4.4,
     "valeur_affichee": "4,4 ‰",
     "unite": "‰",
     "annee": "moyenne 2021-2025",
     "reference_france": null,
     "lecture": "Moyenne sur cinq ans ; 4,8 ‰ sur 2019-2023.",
     "source": "ISPF, Bilan démographique 2025 (n° 1536, p. 3)",
     "url": "https://www.tntvnews.pf/tntv/wp-content/uploads/2026/07/1536_Bilan_demographique_2025_f586c2eb12.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "esperance_vie_f",
     "label": "Espérance de vie des femmes à la naissance",
     "valeur": 79.1,
     "valeur_affichee": "79,1 ans",
     "unite": "années",
     "annee": "2024",
     "reference_france": null,
     "lecture": "ISPF Bilan démographique 2025 : H 74,7 / F 79,6 ; ensemble non publié.",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    },
    {
     "cle": "esperance_vie_h",
     "label": "Espérance de vie des hommes à la naissance",
     "valeur": 74.5,
     "valeur_affichee": "74,5 ans",
     "unite": "années",
     "annee": "2024",
     "reference_france": null,
     "lecture": "ISPF Bilan démographique 2025 : H 74,7 / F 79,6 ; ensemble non publié.",
     "source": "IEDOM-IEOM, Tableau de bord des outre-mer 2025 (avril 2026)",
     "url": "https://www.iedom.fr/IMG/pdf/tdb_om_2025_iedom__ieom_avril2026.pdf",
     "fiabilite": "verifie"
    }
   ],
   "enjeux_cles": [
    "Réduire les inégalités sociales et géographiques (Gini 0,40 ; rapport interdéciles de 9 aux Îles du Vent) et actualiser la mesure de la pauvreté, datée de 2015.",
    "Insérer les jeunes : 19,1 % de chômage des 15-29 ans en 2023, décrochage scolaire cité par la Chambre territoriale des comptes, jeunes sans diplôme à environ 47 % d'emploi.",
    "Enrayer le vidage des archipels éloignés (Australes -5,4 %, Tuamotu-Gambier -0,9 % entre 2017 et 2022) et l'isolement des îles.",
    "Protéger récifs et ressources marines face au blanchiment du corail, support du précédent Metis.",
    "Diversifier une économie dépendante du tourisme (281 277 visiteurs en 2025) et des importations (exportations couvrant 5 % des importations en 2024).",
    "Santé et modes de vie : obésité à 40 % contre 17 % en France selon l'étude IDH ; espérance de vie de 74,7 ans pour les hommes.",
    "Transmettre les langues polynésiennes et les savoirs traditionnels (tahitien, marquisien, etc.) à une jeunesse de plus en plus scolarisée en français."
   ],
   "odd_prioritaires": [
    1,
    3,
    4,
    8,
    10,
    13,
    14,
    17
   ]
  },
  "fiche_as": {
   "synthese": "L'écosystème A&S polynésien repose sur une culture vivante très présente dans les écoles et les quartiers : danse, chant, orchestre, tatouage, sculpture et tapa. L'Éducation artistique et culturelle est portée par le Conservatoire (1 933 élèves en 2024-2025) et par des dispositifs comme le Heiva Taure'a, qui a réuni jusqu'à 12 886 spectateurs. Les politiques de langues (Cellule créée en 2022, Académie tahitienne) et de patrimoine (bien UNESCO des Marquises, comité de gestion installé en janvier 2026) créent un cadre favorable. Le précédent Metis de Punaauia (clip-hymne pour le corail, 12 ateliers, environ 3 000 personnes touchées selon l'AFD) montre un modèle reproductible : artistes, mécène privé, scientifiques, collège, bailleur. Les angles morts sont l'absence de structuration A&S (peu d'acteurs hybrides identifiés), le paiement et la facturation des artistes, la faible visibilité de l'AFD et la difficulté de travailler avec les archipels éloignés. Le Retex invite à écouter le territoire plutôt qu'imposer une forme d'art (le projet initial de peinture a été remplacé par chant et danse).",
   "ecosysteme_institutionnel": "La culture relève du gouvernement de la Polynésie française : le ministère de l'Éducation, de l'Enseignement supérieur et de la Culture (MEE) exerce la tutelle de la Direction de la culture et du patrimoine (39 agents) et de trois établissements publics, Te Fare Tauhiti Nui, le Conservatoire (Te Fare 'Upa Rau) et le Musée de Tahiti et des îles (64 258 visiteurs en 2024). L'Académie tahitienne, le Centre des métiers d'art (subvention d'exploitation de 157 millions de F CFP) et la Cellule des langues polynésiennes complètent le dispositif. L'État intervient via le Haut-commissariat et le vice-rectorat, et l'AFD finance par son agence de Papeete (204 milliards de F CFP engagés depuis 2015, surtout infrastructures et climat). Le mécénat privé existe (Vini, Socredo, Brasserie de Tahiti pour le Heiva Taure'a ; TSP pour les Ambassadeurs de l'environnement). Les dispositifs hexagonaux de type pass Culture, politique de la ville ou culture-santé n'ont pas été documentés ici (budget de recherche épuisé) : à vérifier.",
   "acteurs": [
    {
     "nom": "Ministère de l'Éducation, de l'Enseignement supérieur et de la Culture (MEE) – Gouvernement de la Polynésie française",
     "type": "Collectivité",
     "categorie": "institution",
     "description": "Ministère du Pays exerçant la tutelle de la Direction de la culture et du patrimoine et des établissements publics culturels (Maison de la culture, Conservatoire, Musée). Le portefeuille de la Culture est passé de Eliane Tevahitua à Ronny Teriipaia lors du remaniement de juin 2024 ; Ronny Teriipaia est qualifié d'« ancien ministre » en janvier 2026.",
     "pratiques_as": "Cadre de l'éducation artistique et culturelle (CAPF : 1 933 élèves en 2024-2025), de la politique des langues polynésiennes (appel à projets « Fa'aiho i te rauraa ma'ohi ») et soutien au Heiva Taure'a.",
     "point_focal": {
      "nom": null,
      "fonction": "Ministre en charge de la Culture : nom du titulaire actuel à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.service-public.pf/wp-content/uploads/2026/02/1.7-BILAN-MINISTERIEL-DU-MINISTERE-DE-L_EDUCATION_-DE-L_ENSEIGNEMENT-SUPERIEUR-ET-DE-LA-CULTURE-_MEE_.pdf"
     },
     "site": "https://www.service-public.pf/",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.service-public.pf/wp-content/uploads/2026/02/1.7-BILAN-MINISTERIEL-DU-MINISTERE-DE-L_EDUCATION_-DE-L_ENSEIGNEMENT-SUPERIEUR-ET-DE-LA-CULTURE-_MEE_.pdf",
      "https://www.service-public.pf/dcp/?p=11237"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "scolaires"
     ],
     "ce_quil_fait": "Ministère du Pays : tutelle de la DCP et des établissements culturels ; langues polynésiennes et EAC.",
     "pertinence_etude": "Cadre politique.",
     "source_url": "https://www.service-public.pf/wp-content/uploads/2026/02/1.7-BILAN-MINISTERIEL-DU-MINISTERE-DE-L_EDUCATION_-DE-L_ENSEIGNEMENT-SUPERIEUR-ET-DE-LA-CULTURE-_MEE_.pdf",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Direction de la culture et du patrimoine (DCP)",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Service du Pays (Punaauia, avec une annexe à Taputapuatea, Raiatea) chargé du patrimoine matériel et immatériel, de la promotion des langues polynésiennes, de la propriété littéraire et artistique et des dossiers UNESCO. 39 agents au 31/12/2025. (Type indiqué « Service de l'État » par convention du schéma : il s'agit d'un service de la collectivité.)",
     "pratiques_as": "Pilote le bien mixte des Marquises (inscrit en 2024), les programmes de revitalisation des langues et des appels à projets culturels ; publie le magazine Hiro'a.",
     "point_focal": {
      "nom": "Joany Cadousteau",
      "fonction": "Directeur·rice (nom non retrouvé sur la page « La direction » de service-public.pf/dcp consultée le 2026-11-26 ; civilité divergente signalée)",
      "email": "direction.dcp@administration.gov.pf (contact DCP publié)",
      "telephone": "40 50 71 77 / 40 42 01 28",
      "source_contact": "https://www.service-public.pf/wp-content/uploads/2026/09/03.4.17_DCP.pdf"
     },
     "site": "https://www.service-public.pf/dcp/",
     "fiabilite": "verifie",
     "sources": [
      "https://www.service-public.pf/wp-content/uploads/2026/09/03.4.17_DCP.pdf",
      "https://www.culture.gouv.fr/fr/actualites/les-iles-marquises-inscrites-au-patrimoine-mondial-de-l-unesco",
      "https://www.service-public.pf/dcp/?p=449"
     ],
     "contact_generique": {
      "adresse": "PK 15, Pointe des Pêcheurs, Punaauia (BP 380586, 98703 Punaauia)"
     },
     "type_norm": "institution publique",
     "disciplines": [
      "patrimoine",
      "littérature/oralité"
     ],
     "ce_quil_fait": "Service du Pays : patrimoine, langues, bien Marquises UNESCO, appels à projets.",
     "pertinence_etude": "Entretien 1.",
     "source_url": "https://www.service-public.pf/wp-content/uploads/2026/09/03.4.17_DCP.pdf",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Cellule du patrimoine culturel et direction adjointe de la DCP (dossier Marquises)",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Équipe de la DCP qui porte le volet culturel du bien « Îles Marquises » (inscription UNESCO, 46e session, juillet 2024) et siège au comité de gestion installé le 30 janvier 2026 à Nuku Hiva.",
     "pratiques_as": "Animation d'un réseau de six associations de patrimoine mondial (une par île), de huit ambassadeurs et d'un appel à projets « patrimoine » annoncé pour 2026.",
     "point_focal": {
      "nom": "Jarvis Teauroa",
      "fonction": "Directeur adjoint de la DCP (article de mars 2026)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.service-public.pf/dcp/?p=11237"
     },
     "site": "https://www.service-public.pf/dcp/",
     "fiabilite": "verifie",
     "sources": [
      "https://www.service-public.pf/dcp/?p=11237",
      "https://www.culture.gouv.fr/fr/actualites/les-iles-marquises-inscrites-au-patrimoine-mondial-de-l-unesco"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "patrimoine"
     ],
     "publics": [
      "associations de patrimoine"
     ],
     "ce_quil_fait": "Équipe portant le volet culturel du bien Marquises : réseau de six associations et ambassadeurs.",
     "pertinence_etude": "Relais Marquises.",
     "source_url": "https://www.service-public.pf/dcp/?p=11237",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Te Fare Tauhiti Nui – Maison de la culture de Tahiti",
     "type": "Service de l'État",
     "categorie": "culture",
     "description": "Établissement public (EPA) du Pays situé boulevard Pomare à To'atā, Papeete. Il anime et diffuse la culture, soutient la création et organise des manifestations populaires ; il accueille notamment le Heiva i Tahiti et le FIFO. (Type : établissement public local.)",
     "pratiques_as": "Co-organise le Heiva Taure'a (concours scolaire), accueille le FIFO et ses programmes scolaires ; son département des activités permanentes est dirigé par Hiriata Brotherson (dossier de presse Heiva Taure'a 2026).",
     "point_focal": {
      "nom": "Vaitua Tokoragi",
      "fonction": "Directeur",
      "email": "communication@maisondelaculture.pf",
      "telephone": "40 54 45 44",
      "source_contact": "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.12_EPA_TFTN_Maison_culture.pdf (consulté le 2026-11-26)"
     },
     "site": "https://www.maisondelaculture.pf/",
     "fiabilite": "verifie",
     "sources": [
      "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.12_EPA_TFTN_Maison_culture.pdf",
      "https://www.tntvnews.pf/tntv/wp-content/uploads/2026/01/Dossier-de-presse-HEIVA-TAUREA-2026-vf2_compressed.pdf"
     ],
     "contact_generique": {
      "adresse": "646 boulevard Pomare, To'atā, Papeete (BP 1709, 98713 Papeete)"
     },
     "type_norm": "lieu culturel / scène",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "publics": [
      "scolaires"
     ],
     "ce_quil_fait": "EPA du Pays à Papeete : anime la culture, soutient la création, co-organise le Heiva Taure'a et accueille le FIFO.",
     "pertinence_etude": "Organisateur recommandé.",
     "source_url": "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.12_EPA_TFTN_Maison_culture.pdf",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Conservatoire artistique de la Polynésie française (CAPF, « Te Fare Upa Rau »)",
     "type": "Service de l'État",
     "categorie": "culture",
     "description": "Établissement public d'enseignement artistique (musique, chant, danse, arts plastiques et dramatiques), à Papeete (Tipaerui), avec une annexe à Punaauia ; 49 agents fin 2025. (Type : établissement public local.)",
     "pratiques_as": "Plus de 30 disciplines, 1 933 élèves en 2024-2025, dispositif culturel dans trois écoles maternelles (128 élèves), galas des arts traditionnels (25 événements, près de 17 000 spectateurs), co-organisation du Heiva Taure'a.",
     "point_focal": {
      "nom": "Fabien Mara-Dinard",
      "fonction": "Directeur (graphie « Mara-Dinard » de la fiche officielle ; l'arrêté de 2005 le désigne « Fabien Dinard »)",
      "email": "conservatoire@conservatoire.pf (adresse générique publiée)",
      "telephone": "40 50 14 14",
      "source_contact": "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.1_EPA_CAPF_Conservatoire_artistique.pdf (consulté le 2026-11-26)"
     },
     "site": "https://conservatoire.pf/fr/accueilfrancais/accueil/",
     "fiabilite": "verifie",
     "sources": [
      "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.1_EPA_CAPF_Conservatoire_artistique.pdf",
      "https://www.service-public.pf/wp-content/uploads/2026/02/1.7-BILAN-MINISTERIEL-DU-MINISTERE-DE-L_EDUCATION_-DE-L_ENSEIGNEMENT-SUPERIEUR-ET-DE-LA-CULTURE-_MEE_.pdf",
      "https://www.tntvnews.pf/tntv/wp-content/uploads/2026/01/Dossier-de-presse-HEIVA-TAUREA-2026-vf2_compressed.pdf"
     ],
     "contact_generique": {
      "adresse": "Chemin vicinal de Tipaerui, Papeete (BP 463, 98713 Papeete)"
     },
     "type_norm": "institution publique",
     "disciplines": [
      "musique",
      "danse",
      "arts visuels",
      "théâtre"
     ],
     "publics": [
      "enfants",
      "scolaires"
     ],
     "ce_quil_fait": "Conservatoire public de Papeete : plus de 30 disciplines, 1 933 élèves en 2024-2025, dispositif dans trois écoles maternelles.",
     "pertinence_etude": "Entretien 2 et organisateur potentiel.",
     "source_url": "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.1_EPA_CAPF_Conservatoire_artistique.pdf",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Te Fare Iamanaha – Musée de Tahiti et des îles (MTI)",
     "type": "Service de l'État",
     "categorie": "culture",
     "description": "Établissement public situé à Pointe des Pêcheurs (Punaauia). Il conserve et présente le patrimoine culturel océanien, surtout polynésien. 64 258 visiteurs en 2024 (+17,9 %). (Type : établissement public local.)",
     "pratiques_as": "Collections, expositions, dons de costumes du Heiva ; salle de conférence rénovée en 2025 et formulaire de location des espaces, ce qui en fait un lieu possible d'atelier. Aucune donnée sur les actions éducatives dans la source lue.",
     "point_focal": {
      "nom": "Hinanui Cauchois",
      "fonction": "Directrice",
      "email": "secretdirect@museetahiti.pf",
      "telephone": "40 54 84 35",
      "source_contact": "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.11_EPA_MTI_Musee_Tahiti_iles.pdf (consulté le 2026-11-26)"
     },
     "site": "https://www.museetahiti.pf",
     "fiabilite": "verifie",
     "sources": [
      "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.11_EPA_MTI_Musee_Tahiti_iles.pdf",
      "https://www.service-public.pf/wp-content/uploads/2026/02/1.7-BILAN-MINISTERIEL-DU-MINISTERE-DE-L_EDUCATION_-DE-L_ENSEIGNEMENT-SUPERIEUR-ET-DE-LA-CULTURE-_MEE_.pdf"
     ],
     "contact_generique": {
      "adresse": "PK 15, Pointe des pêcheurs, Nu'uroa, Punaauia (BP 380354, 98703 Punaauia)"
     },
     "type_norm": "institution publique",
     "disciplines": [
      "patrimoine"
     ],
     "ce_quil_fait": "Musée de Punaauia : collections océaniennes, expositions, location d'espaces.",
     "pertinence_etude": "Organisateur potentiel.",
     "source_url": "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.11_EPA_MTI_Musee_Tahiti_iles.pdf",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Heiva Taure'a (association) – concours scolaire de danse et d'orchestre",
     "type": "Festival",
     "categorie": "hybride",
     "description": "Projet d'éducation culturelle lancé en 2018 : des collégiens présentent danse et orchestre traditionnels. 9e édition les 12-14 mars 2026 à To'atā, avec huit collèges (dont Mataura à Tubuai et Taiohae à Nuku Hiva). Public : 12 886 spectateurs en 2024, 9 359 en 2025.",
     "pratiques_as": "Pont direct entre l'école, les arts traditionnels et la langue (reo mā'ohi) ; soutenu par les ministères de la Culture et de l'Éducation ; partenaires privés : Vini, Socredo, Brasserie de Tahiti ; Air Tahiti offre des tarifs réduits aux écoles des îles.",
     "point_focal": {
      "nom": "Ariiteaveura Chee Ayee",
      "fonction": "Présidente ou président du jury 2026 (ce n'est pas la direction de l'association ; contact de l'association non trouvé)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.tntvnews.pf/tntv/wp-content/uploads/2026/01/Dossier-de-presse-HEIVA-TAUREA-2026-vf2_compressed.pdf"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://www.tntvnews.pf/tntv/wp-content/uploads/2026/01/Dossier-de-presse-HEIVA-TAUREA-2026-vf2_compressed.pdf"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "danse",
      "musique"
     ],
     "publics": [
      "collégiens"
     ],
     "ce_quil_fait": "Concours scolaire de danse et musique traditionnelles (lancé en 2018) ; 9e édition en 2026.",
     "pertinence_etude": "Lien école et langue.",
     "source_url": "https://www.tntvnews.pf/tntv/wp-content/uploads/2026/01/Dossier-de-presse-HEIVA-TAUREA-2026-vf2_compressed.pdf",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Heiva i Tahiti",
     "type": "Festival",
     "categorie": "culture",
     "description": "Grand festival annuel de danse et de chant traditionnels, à To'atā (Papeete) ; règlement 2026 publié sur heiva.org. Le rapport officiel de la Maison de la culture mentionne la boutique, la billetterie et le jury du Heiva i Tahiti.",
     "pratiques_as": "Transmission intergénérationnelle des danses et chants, inscription de groupes de quartiers ; levier d'identité mais peu relié aux enjeux de développement à ce stade.",
     "point_focal": {
      "nom": null,
      "fonction": "Organisation à préciser (association ou Maison de la culture) : à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.12_EPA_TFTN_Maison_culture.pdf"
     },
     "site": "https://www.heiva.org/",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.12_EPA_TFTN_Maison_culture.pdf",
      "https://tahititourisme.pf/en-pf/events-tickets/all-the-events/heiva-i-tahiti-2026-papeete-en-en-pf-6039188"
     ],
     "type_norm": "festival",
     "disciplines": [
      "danse",
      "musique"
     ],
     "publics": [
      "quartiers"
     ],
     "ce_quil_fait": "Festival annuel de danse et de chant traditionnels à To'atā.",
     "pertinence_etude": "Identité ; lien avec développement à documenter.",
     "source_url": "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.12_EPA_TFTN_Maison_culture.pdf",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "FIFO – Festival international du film océanien",
     "type": "Festival",
     "categorie": "hybride",
     "description": "Festival créé en 2004 et organisé par l'association FIFO, soutenu par la Maison de la culture, France Télévisions et des partenaires régionaux et européens ; édition 2026 programmée (sélection de films publiée). Le site indique ne pas lister de président ou délégué.",
     "pratiques_as": "Programme scolaire avec ressources pour enseignants, tournées dans les écoles et projections dans les archipels et communes rurales ; mini-festival pour les moins de 26 ans ; Oceania Lab (ateliers, bootcamp).",
     "point_focal": {
      "nom": null,
      "fonction": "Contact via le formulaire du site ; nom de la direction à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.fifotahiti.com/en/contact-us"
     },
     "site": "https://www.fifotahiti.com/",
     "fiabilite": "verifie",
     "sources": [
      "https://fifotahiti.com/en/presentation",
      "https://www.fifotahiti.com/en/2026-films-selection"
     ],
     "type_norm": "festival",
     "disciplines": [
      "cinéma/audiovisuel"
     ],
     "publics": [
      "scolaires",
      "communes rurales"
     ],
     "ce_quil_fait": "Festival du film océanien : programme scolaire et projections dans les archipels.",
     "pertinence_etude": "Éducation à l'image.",
     "source_url": "https://fifotahiti.com/en/presentation",
     "fiabilite_enrichissement": "verifie"
    },
    {
     "nom": "Académie tahitienne – Fare Vana'a",
     "type": "Institution",
     "categorie": "institution",
     "description": "Institution créée en 1972 (première session en 1974), jusqu'à 20 membres élus par leurs pairs ; fixe le vocabulaire, la grammaire et l'orthographe du tahitien (grammaire 1986, dictionnaire 1999). Académies sœurs marquisienne (2000) et paumotu-karuru (2008). Jubilé des 50 ans en 2022.",
     "pratiques_as": "Revitalisation de la langue : dictionnaires, manuels scolaires, lexique de néologismes, dictionnaire en ligne. Le Retex Metis souligne que le tahitien « se perd » et que le projet de Punaauia a été écrit dans la langue.",
     "point_focal": {
      "nom": null,
      "fonction": "Présidence : nom à confirmer (la page d'accueil n'a pas pu être lue ; Wikipedia cite Flora Devatine comme directrice, source non récente)",
      "email": null,
      "telephone": null,
      "source_contact": "https://en.wikipedia.org/wiki/Tahitian_Academy"
     },
     "site": "https://www.farevanaa.pf/",
     "fiabilite": "a_confirmer",
     "sources": [
      "https://en.wikipedia.org/wiki/Tahitian_Academy",
      "https://www.service-public.pf/dcp/wp-content/uploads/sites/25/2022/11/2022-jubile-Academie-note-de-presentation-vf.pdf"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "littérature/oralité"
     ],
     "ce_quil_fait": "Académie de la langue tahitienne : dictionnaires, manuels, néologismes.",
     "pertinence_etude": "Légitimité linguistique.",
     "source_url": "https://en.wikipedia.org/wiki/Tahitian_Academy",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Festival des arts des Marquises – Matavaa o te Fenua Enata",
     "type": "Festival",
     "categorie": "culture",
     "description": "Créé en 1986, d'abord quadriennal et désormais biennal selon Tahiti Tourisme ; trois jours, en alternance sur les six îles habitées ; jusqu'à 1 600 participants sur les grandes îles. Dates de la dernière et de la prochaine édition non confirmées.",
     "pratiques_as": "Danse, pahu, tatouage marquisien, sculpture, tapa, transmission de savoir-faire ; passage du témoin symbolique (totoko pioo) à l'île suivante.",
     "point_focal": {
      "nom": null,
      "fonction": "Organisation locale à confirmer (Codim, associations culturelles des îles)",
      "email": null,
      "telephone": null,
      "source_contact": "https://tahititourisme.pf/en-pf/islands-and-archipelagos/marquesas-islands/feel-the-mana-at-the-marquesas-islands-arts-festival/"
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://tahititourisme.pf/en-pf/islands-and-archipelagos/marquesas-islands/feel-the-mana-at-the-marquesas-islands-arts-festival/",
      "https://www.culture.gouv.fr/fr/actualites/les-iles-marquises-inscrites-au-patrimoine-mondial-de-l-unesco"
     ],
     "type_norm": "festival",
     "disciplines": [
      "danse",
      "artisanat d'art"
     ],
     "ce_quil_fait": "Festival biennal des arts des Marquises (depuis 1986), en alternance entre les îles.",
     "pertinence_etude": "Rayonnement patrimonial.",
     "source_url": "https://tahititourisme.pf/en-pf/islands-and-archipelagos/marquesas-islands/feel-the-mana-at-the-marquesas-islands-arts-festival/",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "Tama no te tairoto (association)",
     "type": "ONG",
     "categorie": "developpement",
     "description": "Association polynésienne de science participative sur les récifs coralliens, dirigée par Vetea Liao ; porteuse du projet « Connected by the Reef » ; opérateur de développement du projet Metis 2024-2025.",
     "pratiques_as": "A apporté images sous-marines et expertise scientifique au clip du collège de Punaauia ; relie culture et science ; l'AFD envisage d'instruire un projet d'environ 250 k€ avec elle (embryonnaire en 2025).",
     "point_focal": {
      "nom": "Vetea Liao",
      "fonction": "Directeur de l'association (cité dans le Retex Metis 2025)",
      "email": null,
      "telephone": null,
      "source_contact": "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "arts numériques"
     ],
     "ce_quil_fait": "Association de science participative sur les récifs ; image sous-marine pour le clip de Punaauia.",
     "pertinence_etude": "Lien art-science.",
     "source_url": "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Collectif « Les Ambassadeurs de l'environnement » et entreprise TSP",
     "type": "Collectif d'artistes",
     "categorie": "hybride",
     "description": "Collectif de musique et de danse monté et soutenu par l'entreprise privée TSP, qui l'utilise pour sensibiliser à la pollution ; l'artiste Tanetuiatera Teaniniuraitemoana, chanteur, en est un membre cité dans le Retex. Le nom développé de TSP n'est pas indiqué dans les sources lues.",
     "pratiques_as": "Création d'un hymne en tahitien pour la protection des coraux avec des collégiens de Punaauia (ateliers les vendredis de novembre à avril, clip projeté trois fois à l'UNOC) ; un deuxième collège a demandé un projet similaire.",
     "point_focal": {
      "nom": "Tanetuiatera Teaniniuraitemoana",
      "fonction": "Artiste, chanteur (Retex Metis)",
      "email": null,
      "telephone": null,
      "source_contact": "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)"
     ],
     "type_norm": "association / collectif",
     "disciplines": [
      "musique",
      "danse"
     ],
     "publics": [
      "collégiens"
     ],
     "ce_quil_fait": "Collectif soutenu par l'entreprise TSP : hymne tahitien pour les coraux avec des collégiens.",
     "pertinence_etude": "Précédent Metis 2024-2025.",
     "source_url": "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Collège de Punaauia (classe patrimoine)",
     "type": "Association",
     "categorie": "hybride",
     "description": "Collège public de Punaauia accueillant une « classe patrimoine » où sont enseignés danse, chant, incantations et savoirs traditionnels ; élèves de quartiers prioritaires. (Type : établissement scolaire.)",
     "pratiques_as": "Terrain du projet Metis 2024-2025 ; invité à pitcher le projet lors d'événements sur l'innovation ; l'AFD souhaiterait financer des instruments de musique pour la classe.",
     "point_focal": {
      "nom": null,
      "fonction": "Direction : nom non trouvé ; enseignante porteuse du projet non nommée dans le Retex",
      "email": null,
      "telephone": null,
      "source_contact": "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "musique",
      "danse",
      "patrimoine"
     ],
     "publics": [
      "collégiens"
     ],
     "ce_quil_fait": "Collège public avec classe patrimoine ; terrain du projet Metis 2024-2025.",
     "pertinence_etude": "Retour d'expérience.",
     "source_url": "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "AFD – Agence de Papeete",
     "type": "Fondation",
     "categorie": "financeur",
     "description": "Agence de l'AFD rattachée à la direction régionale Océan Pacifique ; 204 milliards de F CFP engagés depuis 2015 et 40 communes financées. Secteurs : jeunesse et sport, santé, tourisme, énergie, ESS, climat. (Type : agence de bailleur.)",
     "pratiques_as": "Pilote local du projet Metis 2024-2025 (« projet d'agence » : l'équipe a appris la chorégraphie). Plaide pour valoriser d'autres expressions (tatouage, cuisine, tapa) et dit qu'il ne faut « rien imposer ».",
     "point_focal": {
      "nom": "Mounia Ait Ofkir",
      "fonction": "Directrice de l'agence (Retex 2025 ; fonction actuelle à confirmer)",
      "email": null,
      "telephone": null,
      "source_contact": "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)"
     },
     "site": "https://www.afd.fr/fr/page-region-pays/polynesie-francaise",
     "fiabilite": "probable",
     "sources": [
      "https://www.afd.fr/fr/page-region-pays/polynesie-francaise",
      "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "ce_quil_fait": "Agence de l'AFD à Papeete ; pilote local du projet Metis 2024-2025.",
     "pertinence_etude": "Entretien 1.",
     "source_url": "https://www.afd.fr/fr/page-region-pays/polynesie-francaise",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "AFD Papeete – Chargée de mission (porteuse du projet Metis)",
     "type": "Fondation",
     "categorie": "financeur",
     "description": "Chargée de mission de l'agence de Papeete, qui a monté le projet : liens avec le collège, le collectif, la Direction des ressources marines et l'association.",
     "pratiques_as": "Suivi des ateliers (12 ateliers de novembre à avril), recherche d'un opérateur, communication ; cite des difficultés avec un photographe et des artistes non payés.",
     "point_focal": {
      "nom": "Vanessa Sienne",
      "fonction": "Chargée de mission, AFD Papeete (Retex 2025)",
      "email": null,
      "telephone": null,
      "source_contact": "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "pluridisciplinaire"
     ],
     "ce_quil_fait": "Chargée de mission AFD : suivi des ateliers, recherche d'opérateur.",
     "pertinence_etude": "Retour d'expérience Metis.",
     "source_url": "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Direction des ressources marines (DRM)",
     "type": "Service de l'État",
     "categorie": "institution",
     "description": "Service du Pays partenaire de l'AFD, mobilisé sur le projet Metis ; le Retex cite aussi les gestionnaires des aires marines éducatives parmi les partenaires.",
     "pratiques_as": "Partenaire environnement du projet de Punaauia ; pistes de coopération avec l'association Tama no te tairoto.",
     "point_focal": {
      "nom": null,
      "fonction": "Direction : nom non trouvé",
      "email": null,
      "telephone": null,
      "source_contact": "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)"
     ],
     "type_norm": "institution publique",
     "disciplines": [
      "arts numériques"
     ],
     "ce_quil_fait": "Service du Pays partenaire environnement du projet de Punaauia.",
     "pertinence_etude": "Cadre environnement.",
     "source_url": "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Université de la Polynésie française – laboratoire EASTCO",
     "type": "Université/Laboratoire",
     "categorie": "recherche",
     "description": "Équipe d'accueil « Sociétés traditionnelles et contemporaines en Océanie », rattachée à l'UPF, évaluée par le Hcéres (campagne 2022-2023, publication 09/05/2023) ; disciplines : cultures et productions culturelles (SHS5).",
     "pratiques_as": "Recherche sur les sociétés océaniennes ; à explorer pour l'ethnographie des pratiques artistiques et des langues.",
     "point_focal": {
      "nom": null,
      "fonction": "Direction du laboratoire : nom non indiqué sur la page Hcéres, à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": "https://hceres.fr/fr/rechercher-une-publication/eastco-societes-traditionnelles-et-contemporaines-en-oceanie-1"
     },
     "site": null,
     "fiabilite": "probable",
     "sources": [
      "https://hceres.fr/fr/rechercher-une-publication/eastco-societes-traditionnelles-et-contemporaines-en-oceanie-1"
     ],
     "type_norm": "université / recherche",
     "disciplines": [
      "patrimoine",
      "littérature/oralité"
     ],
     "ce_quil_fait": "Équipe d'accueil EASTCO sur les sociétés océaniennes.",
     "pertinence_etude": "Entretien 3.",
     "source_url": "https://hceres.fr/fr/rechercher-une-publication/eastco-societes-traditionnelles-et-contemporaines-en-oceanie-1",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "Tahiti Tattoo Fest (Arue)",
     "type": "Festival",
     "categorie": "culture",
     "description": "Rendez-vous international de tatouage à Arue, référencé par Tahiti Tourisme pour 2025 (édition 2024 : 28 novembre au 1er décembre selon un agenda spécialisé). Organisateur non identifié.",
     "pratiques_as": "Piste de patrimoine vivant (tatouage polynésien, matatiki marquisien) à relier aux savoirs traditionnels ; lien A&S encore à documenter.",
     "point_focal": {
      "nom": null,
      "fonction": "Organisateur à confirmer",
      "email": null,
      "telephone": null,
      "source_contact": "https://tahititourisme.pf/en-pf/events-tickets/all-the-events/tahiti-tatoo-fest-2025-arue-en-en-pf-5396733"
     },
     "site": null,
     "fiabilite": "a_confirmer",
     "sources": [
      "https://tahititourisme.pf/en-pf/events-tickets/all-the-events/tahiti-tatoo-fest-2025-arue-en-en-pf-5396733",
      "https://inkppl.com/en/tattooevents/2024/november-2024/tahiti-tattoo-fest-2024"
     ],
     "type_norm": "festival",
     "disciplines": [
      "artisanat d'art"
     ],
     "ce_quil_fait": "Rendez-vous international de tatouage à Arue.",
     "pertinence_etude": "Patrimoine vivant ; lien A&S à documenter.",
     "source_url": "https://tahititourisme.pf/en-pf/events-tickets/all-the-events/tahiti-tatoo-fest-2025-arue-en-en-pf-5396733",
     "fiabilite_enrichissement": "a_confirmer"
    },
    {
     "nom": "ISPF – Institut de la statistique de la Polynésie française",
     "type": "Service de l'État",
     "categorie": "recherche",
     "description": "Établissement public producteur des statistiques officielles (recensement 2022, enquêtes emploi, bilan démographique).",
     "pratiques_as": "Données sur population, emploi, pauvreté, conditions de logement ; nouvelle enquête Budget des familles annoncée pour 2025.",
     "point_focal": {
      "nom": "Julien Vucher-Visin",
      "fonction": "Chef du département études (Tahiti Infos, juillet 2024)",
      "email": null,
      "telephone": null,
      "source_contact": "https://www.tahiti-infos.com/Ce-que-le-dernier-recensement-nous-dit-de-la-pauvrete_a224964.html"
     },
     "site": "https://www.ispf.pf/",
     "fiabilite": "probable",
     "sources": [
      "https://www.tahiti-infos.com/Ce-que-le-dernier-recensement-nous-dit-de-la-pauvrete_a224964.html",
      "https://www.ispf.pf/content/uploads/1396_Resultats_RP_2022_a874a14e47.pdf"
     ],
     "type_norm": "institution publique",
     "disciplines": [],
     "ce_quil_fait": "Producteur des statistiques officielles.",
     "pertinence_etude": "Données de cadrage.",
     "source_url": "https://www.tahiti-infos.com/Ce-que-le-dernier-recensement-nous-dit-de-la-pauvrete_a224964.html",
     "fiabilite_enrichissement": "probable"
    },
    {
     "nom": "ONO'U — festival international d'art urbain de Tahiti (Tahiti Nouvelle Génération)",
     "type": "Festival / Association",
     "categorie": "festival",
     "description": "Festival d'art urbain fondé par Sarah Roopinia ; documentaire « Patitifa » diffusé par Polynésie la 1ère.",
     "pratiques_as": "Développement du street art en Polynésie avec témoignages de jeunes (communiqué francetvpro).",
     "type_norm": "festival",
     "disciplines": [
      "arts visuels"
     ],
     "publics": [
      "jeunesse"
     ],
     "ce_quil_fait": "Festival d'art urbain qui structure la scène street art et associe de jeunes Polynésiens.",
     "pertinence_etude": "Complète la lecture patrimoniale par l'art urbain contemporain, proche du public jeune.",
     "site": "https://www.francetvpro.fr/contenu-de-presse/73276001",
     "source_url": "https://www.francetvpro.fr/contenu-de-presse/73276001",
     "fiabilite": "probable",
     "point_focal": null,
     "sources": [
      "https://www.francetvpro.fr/contenu-de-presse/73276001"
     ],
     "fiabilite_enrichissement": "probable",
     "ajout_passe3": true
    }
   ],
   "pratiques": [
    "Clip-hymne pour la protection des coraux avec des collégiens de Punaauia (Metis 2024-2025) : douze ateliers de danse et musique du vendredi, studio d'enregistrement, projection à l'UNOC, repris comme hymne de l'IFRECOR.",
    "Heiva Taure'a : concours scolaire de danse et d'orchestre depuis 2018 ; 9e édition en mars 2026 avec huit collèges, dont Mataura (Tubuai) et Taiohae (Nuku Hiva).",
    "« Classe patrimoine » du collège de Punaauia où danse, chant et incantations traditionnels sont enseignés comme savoirs.",
    "Éducation artistique du Conservatoire : plus de 30 disciplines, dispositif culturel dans trois écoles maternelles (128 élèves), galas des arts traditionnels (25 événements, près de 17 000 spectateurs).",
    "Revitalisation des langues : appel à projets « Fa'aiho i te rauraa ma'ohi » de la Cellule des langues polynésiennes ; production lexicographique de l'Académie tahitienne.",
    "Gouvernance patrimoniale des Marquises : six associations de patrimoine (une par île), huit ambassadeurs et appel à projets « patrimoine » annoncé pour 2026.",
    "FIFO : projections et ateliers scolaires, tournées dans les archipels, mini-festival pour les moins de 26 ans, Oceania Lab.",
    "Festival Matavaa o te Fenua Enata : danse, tatouage marquisien, sculpture et tapa en alternance sur les îles, jusqu'à 1 600 participants.",
    "Pistes citées par l'AFD pour de futurs projets Metis : tatouage, cuisine locale, tapa (avec un possible lien à l'Ouganda)."
   ],
   "difficultes": [
    "Paiement des artistes : le Retex rapporte des artistes non payés malgré des relances, faute de devis et de factures, et un photographe qui n'a livré qu'un quart de sa commande.",
    "Isolement et coûts des archipels éloignés : trois seulement des huit collèges du Heiva Taure'a 2026 venaient des îles ; Air Tahiti consent des tarifs réduits.",
    "Faible visibilité de l'AFD et de Metis sur le territoire ; les équipes locales ont regretté d'être absentes du manifeste.",
    "Durée et rythme des projets : six mois jugés longs par l'artiste, planning difficile avec l'école.",
    "Risque d'imposer une vision de l'art : le bureau régional de Nouméa pensait à une peinture, jugée peu représentative de la culture polynésienne.",
    "Fragmentation entre art, éducation et environnement : l'association environnementale a rejoint le projet tardivement.",
    "Données sociales anciennes ou manquantes (pauvreté 2015, NEET, JDC non trouvés), ce qui limite l'évaluation d'impact.",
    "Décalage horaire (11 à 12 heures avec Paris) pour la co-animation à distance."
   ],
   "conditions_developpement": [
    "Partir des formes vivantes locales (danse, chant, tahitien) et écouter le territoire avant de choisir la forme artistique.",
    "Associer dès le départ un opérateur de développement local, un mécène ou partenaire privé et le monde scolaire.",
    "Prévoir des règles de rémunération simples (devis, factures, avances) pour les artistes.",
    "S'appuyer sur les établissements publics culturels (Maison de la culture, Conservatoire, Musée) comme lieux et relais.",
    "Inclure les archipels éloignés, par exemple via le réseau des associations de patrimoine des Marquises et les tournées du FIFO.",
    "Valoriser les résultats auprès des médias locaux (Polynésie la 1ère a relayé le projet) et auprès des autorités.",
    "Associer l'Académie tahitienne et la Cellule des langues pour que les créations restent en langue polynésienne."
   ],
   "politiques_financements": [
    {
     "nom": "Appel à projets « Fa'aiho i te rauraa ma'ohi » (Cellule des langues polynésiennes)",
     "description": "Lancé après la création de la Cellule en 2022, il soutient les projets de revitalisation des langues et cultures polynésiennes.",
     "url": "https://www.service-public.pf/wp-content/uploads/2026/02/1.7-BILAN-MINISTERIEL-DU-MINISTERE-DE-L_EDUCATION_-DE-L_ENSEIGNEMENT-SUPERIEUR-ET-DE-LA-CULTURE-_MEE_.pdf"
    },
    {
     "nom": "Appel à projets « patrimoine » des Marquises (2026)",
     "description": "Annoncé par la DCP lors du comité de gestion du 30 janvier 2026, avec formations et réseau d'ambassadeurs.",
     "url": "https://www.service-public.pf/dcp/?p=11237"
    },
    {
     "nom": "Heiva Taure'a – soutien des ministères et mécènes",
     "description": "Projet soutenu par les ministères de la Culture et de l'Éducation et par des mécènes (Vini, Socredo, Brasserie de Tahiti, Air Tahiti).",
     "url": "https://www.tntvnews.pf/tntv/wp-content/uploads/2026/01/Dossier-de-presse-HEIVA-TAUREA-2026-vf2_compressed.pdf"
    },
    {
     "nom": "AFD – agence de Papeete et programme Metis",
     "description": "204 milliards de F CFP engagés depuis 2015 ; Metis a financé en 2024-2025 un projet pilote de petite taille mais à fort effet ; l'agence envisage un projet d'environ 250 k€ avec Tama no te tairoto.",
     "url": "https://www.afd.fr/fr/page-region-pays/polynesie-francaise"
    },
    {
     "nom": "IFRECOR – concours pour les récifs coralliens",
     "description": "Initiative française pour les récifs coralliens, partenaire de l'AFD ; a lancé un concours avec aide financière en Polynésie ; l'hymne du collège y est utilisé.",
     "url": null
    }
   ],
   "precedents_metis": [
    "Polynésie 2024-2025 « Les ambassadeurs du Fenua durable » : Collectif Les Ambassadeurs de l'environnement (soutenu par TSP), association Tama no te tairoto (Vetea Liao), collège de Punaauia, Direction des ressources marines, AFD Papeete. Une chanson en tahitien (paroles traduites en français et anglais) et un clip, projetés trois fois à l'UNOC ; environ 3 000 personnes touchées selon la chargée de mission AFD ; diffusion sur Polynésie la 1ère ; un second collège a demandé un projet similaire.",
    "Enseignements du Retex : mauvaise communication sur le manifeste (le projet n'y figurait pas) ; demande de venir voir les projets sur place ; idée de lien entre tapa polynésien et ougandais ; recommandation de ne pas imposer de forme artistique."
   ],
   "bibliographie": [
    {
     "ref": "Metis / AFD, « Retex Diapason Océan 2024-2025, Volet 1 – Polynésie : Les ambassadeurs du Fenua durable », document interne, pp. 72-79.",
     "url": null,
     "type": "rapport"
    },
    {
     "ref": "Chambre territoriale des comptes de la Polynésie française, rapport sur la politique de lutte contre la pauvreté et l'exclusion, réf. PFR2025011, 2025.",
     "url": "https://www.ccomptes.fr/sites/default/files/2025-10/PFR2025011.pdf",
     "type": "rapport"
    },
    {
     "ref": "Chambre territoriale des comptes, « Collectivité de la Polynésie française : politique publique en faveur de la jeunesse (15-25 ans) », réf. PFR2024014, 2024.",
     "url": "https://www.ccomptes.fr/sites/default/files/2024-10/PFR2024014_0.pdf",
     "type": "rapport"
    },
    {
     "ref": "CESEC de la Polynésie française, « Mandature 2023-2027 : Une société polynésienne fracturée », rapport n° 156-2024.",
     "url": "https://www.cesec.pf/sites/default/files/2024-08/Rapport%20156-2024_0.pdf",
     "type": "rapport"
    },
    {
     "ref": "ISPF, « Résultats du recensement de la population 2022 », Points Études et Bilans n° 1396.",
     "url": "https://www.ispf.pf/content/uploads/1396_Resultats_RP_2022_a874a14e47.pdf",
     "type": "rapport"
    },
    {
     "ref": "ISPF, « Bilan démographique 2025 », n° 1536, juillet 2026.",
     "url": "https://www.tntvnews.pf/tntv/wp-content/uploads/2026/07/1536_Bilan_demographique_2025_f586c2eb12.pdf",
     "type": "rapport"
    },
    {
     "ref": "ISPF, « Résultats de l'enquête emploi 2023 », n° 1408 ; « Bilan emploi 2024 », n° 1493.",
     "url": "https://www.ispf.pf/content//uploads/1408_Resultats_enquete_emploi_2023_c1d58c8bd6.pdf",
     "type": "rapport"
    },
    {
     "ref": "IEOM, « Polynésie française – chiffres clés 2024 » ; « Synthèse annuelle PF 2025 » (avril 2026).",
     "url": "https://www.ieom.fr/IMG/pdf/synthese_annuelle_pf_2025.pdf",
     "type": "rapport"
    },
    {
     "ref": "IEOM / ISPF / AFD (CEROM), étude sur l'indice de développement humain de la Polynésie française, juin 2026, relayée par Outremers 360.",
     "url": "https://outremers360.com/bassin-pacifique-appli/indice-de-developpement-humain-la-polynesie-gagne-du-terrain-mais-reste-loin-de-lhexagone",
     "type": "web"
    },
    {
     "ref": "Herrera J., Merceron S., « Les approches de la pauvreté en Polynésie française : résultats et apports de l'enquête sur les conditions de vie 2009 », AFD, Document de travail n° 103, 2010.",
     "url": "https://afd.fr/sites/default/files/imported-files/103-document-travail.pdf",
     "type": "rapport"
    },
    {
     "ref": "UNICEF France, « Grandir dans les Outre-mer : état des lieux des droits de l'enfant », 2023.",
     "url": "https://www.unicef.fr/wp-content/uploads/2023/11/2023-11-15-RAPPORT-WEB-Planches.pdf",
     "type": "rapport"
    },
    {
     "ref": "ARASS Polynésie française, « Observation de la santé et ses déterminants en Polynésie française », 2024.",
     "url": "https://www.service-public.pf/arass/wp-content/uploads/sites/46/2025/01/Observation-de-la-sante-et-ses-determinants-Pf-2024-ARASS.pdf",
     "type": "rapport"
    },
    {
     "ref": "Direction de la culture et du patrimoine, « Bâtir l'Heritage avec le comité de gestion des Marquises », Hiro'a n° 219, mars 2026.",
     "url": "https://www.service-public.pf/dcp/?p=11237",
     "type": "web"
    },
    {
     "ref": "Ministère de la Culture, « Les îles Marquises inscrites au patrimoine mondial de l'UNESCO », 29 juillet 2024.",
     "url": "https://www.culture.gouv.fr/fr/actualites/les-iles-marquises-inscrites-au-patrimoine-mondial-de-l-unesco",
     "type": "web"
    },
    {
     "ref": "Viatge J.-P., « Ce que le dernier recensement nous dit de la pauvreté », Tahiti Infos, 14 juillet 2024.",
     "url": "https://www.tahiti-infos.com/Ce-que-le-dernier-recensement-nous-dit-de-la-pauvrete_a224964.html",
     "type": "web"
    }
   ],
   "itw_strategiques": [
    {
     "nom": "Joany Cadousteau",
     "profil": "expert local",
     "fonction": "Directeur·rice de la Culture et du Patrimoine, Pays de Polynésie française",
     "pourquoi": "Vue d'ensemble des politiques de patrimoine, langues et soutien aux associations, et lecture des angles morts de la politique culturelle.",
     "contact": "Standard DCP : 40 50 71 77 / 40 42 01 28 ; direction.dcp@administration.gov.pf (publiés) ; nom du directeur non retrouvé sur la page DCP consultée",
     "source": "https://www.service-public.pf/wp-content/uploads/2026/09/03.4.17_DCP.pdf"
    },
    {
     "nom": "Fabien Mara-Dinard",
     "profil": "acteur de long cours",
     "fonction": "Directeur, Conservatoire artistique de la Polynésie française (graphie confirmée par la fiche service-public.pf)",
     "pourquoi": "Expérience de l'éducation artistique et des arts traditionnels (1 933 élèves, Heiva Taure'a) et des liens avec les îles.",
     "contact": "conservatoire@conservatoire.pf ; 40 50 14 14 (publiés)",
     "source": "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.1_EPA_CAPF_Conservatoire_artistique.pdf"
    },
    {
     "nom": "À confirmer – enseignant-chercheur de l'UPF (laboratoire EASTCO)",
     "profil": "universitaire",
     "fonction": "Direction ou membre d'EASTCO (« Sociétés traditionnelles et contemporaines en Océanie »), Université de la Polynésie française ; rapport HCERES 2022-2023 sans nom de direction",
     "pourquoi": "Éclairage scientifique sur langues, patrimoines et pratiques artistiques ; le nom n'a pas pu être vérifié, donc aucune personne n'est avancée.",
     "contact": null,
     "source": "https://hceres.fr/fr/rechercher-une-publication/eastco-societes-traditionnelles-et-contemporaines-en-oceanie-1"
    }
   ]
  },
  "entites_a_convier": [
   {
    "nom": "Te Fare Tauhiti Nui – Maison de la culture",
    "type": "Établissement public",
    "role_atelier": "organisateur_potentiel",
    "justification": "Lieu central à Papeete, qui accueille Heiva et FIFO et co-organise le Heiva Taure'a ; légitimité culturelle et réseau scolaire.",
    "contact": "Vaitua Tokoragi, directeur ; communication@maisondelaculture.pf ; 40 54 45 44 (service-public.pf, 2026-11-26)",
    "url": "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.12_EPA_TFTN_Maison_culture.pdf",
    "type_norm": "lieu culturel / scène",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "scolaires"
    ],
    "ce_quil_fait": "EPA du Pays à Papeete : anime la culture, soutient la création, co-organise le Heiva Taure'a et accueille le FIFO.",
    "pertinence_etude": "Organisateur recommandé.",
    "source_url": "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.12_EPA_TFTN_Maison_culture.pdf",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Musée de Tahiti et des îles – Te Fare Iamanaha",
    "type": "Établissement public",
    "role_atelier": "organisateur_potentiel",
    "justification": "Salle de conférence rénovée en 2025, location d'espaces, situé à Punaauia près du collège du projet Metis ; lieu plutôt neutre.",
    "contact": "Hinanui Cauchois, directrice ; secretdirect@museetahiti.pf ; 40 54 84 35 (service-public.pf, 2026-11-26)",
    "url": "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.11_EPA_MTI_Musee_Tahiti_iles.pdf",
    "type_norm": "institution publique",
    "disciplines": [
     "patrimoine"
    ],
    "ce_quil_fait": "Musée de Punaauia : collections océaniennes, expositions, location d'espaces.",
    "pertinence_etude": "Organisateur potentiel.",
    "source_url": "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.11_EPA_MTI_Musee_Tahiti_iles.pdf",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Conservatoire artistique de la Polynésie française",
    "type": "Établissement public",
    "role_atelier": "organisateur_potentiel",
    "justification": "Réseau d'enseignants artistes et d'élèves, partenaire du Heiva Taure'a, lien avec les écoles ; capacité logistique à vérifier.",
    "contact": "conservatoire@conservatoire.pf ; 40 50 14 14",
    "url": "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.1_EPA_CAPF_Conservatoire_artistique.pdf",
    "type_norm": "institution publique",
    "disciplines": [
     "musique",
     "danse",
     "arts visuels",
     "théâtre"
    ],
    "publics": [
     "enfants",
     "scolaires"
    ],
    "ce_quil_fait": "Conservatoire public de Papeete : plus de 30 disciplines, 1 933 élèves en 2024-2025, dispositif dans trois écoles maternelles.",
    "pertinence_etude": "Entretien 2 et organisateur potentiel.",
    "source_url": "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.1_EPA_CAPF_Conservatoire_artistique.pdf",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Direction de la culture et du patrimoine",
    "type": "Service du Pays",
    "role_atelier": "invite",
    "justification": "Pilote des politiques patrimoine, langues et UNESCO.",
    "contact": "40 50 71 77",
    "url": "https://www.service-public.pf/wp-content/uploads/2026/09/03.4.17_DCP.pdf",
    "type_norm": "institution publique",
    "disciplines": [
     "patrimoine",
     "littérature/oralité"
    ],
    "ce_quil_fait": "Service du Pays : patrimoine, langues, bien Marquises UNESCO, appels à projets.",
    "pertinence_etude": "Entretien 1.",
    "source_url": "https://www.service-public.pf/wp-content/uploads/2026/09/03.4.17_DCP.pdf",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Cabinet du ministre en charge de la Culture (MEE)",
    "type": "Gouvernement",
    "role_atelier": "invite",
    "justification": "Tutelle des établissements ; nom du titulaire à confirmer avant toute invitation.",
    "contact": null,
    "url": "https://www.service-public.pf/wp-content/uploads/2026/02/1.7-BILAN-MINISTERIEL-DU-MINISTERE-DE-L_EDUCATION_-DE-L_ENSEIGNEMENT-SUPERIEUR-ET-DE-LA-CULTURE-_MEE_.pdf"
   },
   {
    "nom": "Cellule des langues polynésiennes (DCP)",
    "type": "Service du Pays",
    "role_atelier": "invite",
    "justification": "Créée en 2022, porte l'appel à projets « Fa'aiho i te rauraa ma'ohi » ; lien langues-arts.",
    "contact": null,
    "url": "https://www.service-public.pf/wp-content/uploads/2026/02/1.7-BILAN-MINISTERIEL-DU-MINISTERE-DE-L_EDUCATION_-DE-L_ENSEIGNEMENT-SUPERIEUR-ET-DE-LA-CULTURE-_MEE_.pdf"
   },
   {
    "nom": "Direction générale de l'éducation et des enseignements (DGEE) / vice-rectorat",
    "type": "Éducation",
    "role_atelier": "invite",
    "justification": "Éducation artistique et culturelle, 10 mesures sur les langues polynésiennes ; le Retex mentionne la visite du recteur à Punaauia. Dénomination exacte à confirmer.",
    "contact": null,
    "url": "https://www.service-public.pf/wp-content/uploads/2026/02/1.7-BILAN-MINISTERIEL-DU-MINISTERE-DE-L_EDUCATION_-DE-L_ENSEIGNEMENT-SUPERIEUR-ET-DE-LA-CULTURE-_MEE_.pdf",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "publics": [
     "scolaires"
    ],
    "ce_quil_fait": "Ministère du Pays : tutelle de la DCP et des établissements culturels ; langues polynésiennes et EAC.",
    "pertinence_etude": "Cadre politique.",
    "source_url": "https://www.service-public.pf/wp-content/uploads/2026/02/1.7-BILAN-MINISTERIEL-DU-MINISTERE-DE-L_EDUCATION_-DE-L_ENSEIGNEMENT-SUPERIEUR-ET-DE-LA-CULTURE-_MEE_.pdf",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Haut-commissariat de la République en Polynésie française",
    "type": "Service de l'État",
    "role_atelier": "invite",
    "justification": "Présent à l'avant-première du clip Metis 2025 ; relais « Équipe France ».",
    "contact": null,
    "url": "Retex Metis 2025",
    "type_norm": "institution publique",
    "disciplines": [],
    "ce_quil_fait": "Producteur des statistiques officielles.",
    "pertinence_etude": "Données de cadrage.",
    "source_url": "https://www.tahiti-infos.com/Ce-que-le-dernier-recensement-nous-dit-de-la-pauvrete_a224964.html",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "AFD – Agence de Papeete",
    "type": "Bailleur",
    "role_atelier": "invite",
    "justification": "Précédent Metis et financements ; compétence sur les enjeux de développement.",
    "contact": null,
    "url": "https://www.afd.fr/fr/page-region-pays/polynesie-francaise",
    "type_norm": "institution publique",
    "disciplines": [
     "pluridisciplinaire"
    ],
    "ce_quil_fait": "Agence de l'AFD à Papeete ; pilote local du projet Metis 2024-2025.",
    "pertinence_etude": "Entretien 1.",
    "source_url": "https://www.afd.fr/fr/page-region-pays/polynesie-francaise",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Association Tama no te tairoto (Vetea Liao)",
    "type": "ONG",
    "role_atelier": "invite",
    "justification": "Opérateur de développement du précédent Metis ; science participative et corail.",
    "contact": null,
    "url": "Retex Metis 2025",
    "type_norm": "association / collectif",
    "disciplines": [
     "arts numériques"
    ],
    "ce_quil_fait": "Association de science participative sur les récifs ; image sous-marine pour le clip de Punaauia.",
    "pertinence_etude": "Lien art-science.",
    "source_url": "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Collectif Les Ambassadeurs de l'environnement / TSP",
    "type": "Collectif d'artistes et entreprise",
    "role_atelier": "invite",
    "justification": "Artistes et mécène ayant produit le clip ; modèle de partenariat privé-art.",
    "contact": null,
    "url": "Retex Metis 2025",
    "type_norm": "association / collectif",
    "disciplines": [
     "musique",
     "danse"
    ],
    "publics": [
     "collégiens"
    ],
    "ce_quil_fait": "Collectif soutenu par l'entreprise TSP : hymne tahitien pour les coraux avec des collégiens.",
    "pertinence_etude": "Précédent Metis 2024-2025.",
    "source_url": "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Collège de Punaauia – classe patrimoine",
    "type": "Établissement scolaire",
    "role_atelier": "invite",
    "justification": "Témoin du côté public/élèves ; enseignants de reo et de danse.",
    "contact": null,
    "url": "Retex Metis 2025",
    "type_norm": "institution publique",
    "disciplines": [
     "musique",
     "danse",
     "patrimoine"
    ],
    "publics": [
     "collégiens"
    ],
    "ce_quil_fait": "Collège public avec classe patrimoine ; terrain du projet Metis 2024-2025.",
    "pertinence_etude": "Retour d'expérience.",
    "source_url": "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Direction des ressources marines",
    "type": "Service du Pays",
    "role_atelier": "invite",
    "justification": "Partenaire environnement et aires marines éducatives.",
    "contact": null,
    "url": "Retex Metis 2025",
    "type_norm": "institution publique",
    "disciplines": [
     "arts numériques"
    ],
    "ce_quil_fait": "Service du Pays partenaire environnement du projet de Punaauia.",
    "pertinence_etude": "Cadre environnement.",
    "source_url": "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Association Heiva Taure'a",
    "type": "Association",
    "role_atelier": "invite",
    "justification": "Concours scolaire d'arts traditionnels (8 collèges en 2026, dont des îles).",
    "contact": null,
    "url": "https://www.tntvnews.pf/tntv/wp-content/uploads/2026/01/Dossier-de-presse-HEIVA-TAUREA-2026-vf2_compressed.pdf",
    "type_norm": "association / collectif",
    "disciplines": [
     "danse",
     "musique"
    ],
    "publics": [
     "collégiens"
    ],
    "ce_quil_fait": "Concours scolaire de danse et musique traditionnelles (lancé en 2018) ; 9e édition en 2026.",
    "pertinence_etude": "Lien école et langue.",
    "source_url": "https://www.tntvnews.pf/tntv/wp-content/uploads/2026/01/Dossier-de-presse-HEIVA-TAUREA-2026-vf2_compressed.pdf",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "FIFO – Festival international du film océanien",
    "type": "Festival",
    "role_atelier": "invite",
    "justification": "Programmes scolaires, tournées dans les archipels, Oceania Lab.",
    "contact": "Formulaire : fifotahiti.com/en/contact-us",
    "url": "https://fifotahiti.com/en/presentation",
    "type_norm": "festival",
    "disciplines": [
     "cinéma/audiovisuel"
    ],
    "publics": [
     "scolaires",
     "communes rurales"
    ],
    "ce_quil_fait": "Festival du film océanien : programme scolaire et projections dans les archipels.",
    "pertinence_etude": "Éducation à l'image.",
    "source_url": "https://fifotahiti.com/en/presentation",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Académie tahitienne – Fare Vana'a",
    "type": "Institution",
    "role_atelier": "invite",
    "justification": "Langue tahitienne ; légitimité sur la terminologie.",
    "contact": null,
    "url": "https://www.farevanaa.pf/",
    "type_norm": "institution publique",
    "disciplines": [
     "littérature/oralité"
    ],
    "ce_quil_fait": "Académie de la langue tahitienne : dictionnaires, manuels, néologismes.",
    "pertinence_etude": "Légitimité linguistique.",
    "source_url": "https://en.wikipedia.org/wiki/Tahitian_Academy",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Associations du patrimoine mondial des Marquises et comité de gestion",
    "type": "Associations",
    "role_atelier": "invite",
    "justification": "Six associations (une par île) ; porte la voix de l'archipel éloigné ; contact via la DCP.",
    "contact": "Via DCP : 40 50 71 77",
    "url": "https://www.service-public.pf/dcp/?p=11237",
    "type_norm": "institution publique",
    "disciplines": [
     "patrimoine"
    ],
    "publics": [
     "associations de patrimoine"
    ],
    "ce_quil_fait": "Équipe portant le volet culturel du bien Marquises : réseau de six associations et ambassadeurs.",
    "pertinence_etude": "Relais Marquises.",
    "source_url": "https://www.service-public.pf/dcp/?p=11237",
    "fiabilite_enrichissement": "verifie"
   },
   {
    "nom": "Codim – Communauté de communes des Marquises",
    "type": "Collectivité",
    "role_atelier": "invite",
    "justification": "Représente les six maires du bien UNESCO et l'archipel.",
    "contact": null,
    "url": "https://www.service-public.pf/dcp/?p=11237"
   },
   {
    "nom": "Organisateurs du festival Matavaa o te Fenua Enata",
    "type": "Festival",
    "role_atelier": "invite",
    "justification": "Transmission danse, tatouage, sculpture ; organisateur à identifier.",
    "contact": null,
    "url": "https://tahititourisme.pf/en-pf/islands-and-archipelagos/marquesas-islands/feel-the-mana-at-the-marquesas-islands-arts-festival/",
    "type_norm": "festival",
    "disciplines": [
     "danse",
     "artisanat d'art"
    ],
    "ce_quil_fait": "Festival biennal des arts des Marquises (depuis 1986), en alternance entre les îles.",
    "pertinence_etude": "Rayonnement patrimonial.",
    "source_url": "https://tahititourisme.pf/en-pf/islands-and-archipelagos/marquesas-islands/feel-the-mana-at-the-marquesas-islands-arts-festival/",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "Université de la Polynésie française – EASTCO",
    "type": "Université",
    "role_atelier": "invite",
    "justification": "Regard scientifique sur sociétés et cultures océaniennes.",
    "contact": null,
    "url": "https://hceres.fr/fr/rechercher-une-publication/eastco-societes-traditionnelles-et-contemporaines-en-oceanie-1",
    "type_norm": "université / recherche",
    "disciplines": [
     "patrimoine",
     "littérature/oralité"
    ],
    "ce_quil_fait": "Équipe d'accueil EASTCO sur les sociétés océaniennes.",
    "pertinence_etude": "Entretien 3.",
    "source_url": "https://hceres.fr/fr/rechercher-une-publication/eastco-societes-traditionnelles-et-contemporaines-en-oceanie-1",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Tahiti Tattoo Fest – organisateurs",
    "type": "Festival",
    "role_atelier": "invite",
    "justification": "Tatouage : piste citée par l'AFD ; organisateurs à identifier.",
    "contact": null,
    "url": "https://tahititourisme.pf/en-pf/events-tickets/all-the-events/tahiti-tatoo-fest-2025-arue-en-en-pf-5396733",
    "type_norm": "festival",
    "disciplines": [
     "artisanat d'art"
    ],
    "ce_quil_fait": "Rendez-vous international de tatouage à Arue.",
    "pertinence_etude": "Patrimoine vivant ; lien A&S à documenter.",
    "source_url": "https://tahititourisme.pf/en-pf/events-tickets/all-the-events/tahiti-tatoo-fest-2025-arue-en-en-pf-5396733",
    "fiabilite_enrichissement": "a_confirmer"
   },
   {
    "nom": "ISPF – département études",
    "type": "Établissement public",
    "role_atelier": "invite",
    "justification": "Données sociales ; participation facultative (cadrage chiffré).",
    "contact": null,
    "url": "https://www.tahiti-infos.com/Ce-que-le-dernier-recensement-nous-dit-de-la-pauvrete_a224964.html"
   },
   {
    "nom": "CESEC – Conseil économique, social, environnemental et culturel",
    "type": "Institution",
    "role_atelier": "invite",
    "justification": "Rapport 2024 « Une société polynésienne fracturée » et auto-saisine sur pauvreté et inégalités.",
    "contact": null,
    "url": "https://www.cesec.pf/sites/default/files/2024-08/Rapport%20156-2024_0.pdf",
    "type_norm": "association / collectif",
    "disciplines": [
     "musique",
     "danse"
    ],
    "publics": [
     "collégiens"
    ],
    "ce_quil_fait": "Collectif soutenu par l'entreprise TSP : hymne tahitien pour les coraux avec des collégiens.",
    "pertinence_etude": "Précédent Metis 2024-2025.",
    "source_url": "Retex Metis – Diapason Océan 2024-2025, Volet 1, pp. 72-79 (document interne Metis)",
    "fiabilite_enrichissement": "probable"
   },
   {
    "nom": "Socredo (partenaire du Heiva Taure'a et de l'AFD)",
    "type": "Banque",
    "role_atelier": "invite",
    "justification": "Mécène du Heiva Taure'a, partenaire de l'AFD ; piste de financeur privé.",
    "contact": null,
    "url": "https://www.tntvnews.pf/tntv/wp-content/uploads/2026/01/Dossier-de-presse-HEIVA-TAUREA-2026-vf2_compressed.pdf"
   },
   {
    "nom": "ONO'U — festival international d'art urbain de Tahiti (Tahiti Nouvelle Génération)",
    "type": "Festival / Association",
    "role_atelier": "invite",
    "justification": "Complète la lecture patrimoniale par l'art urbain contemporain, proche du public jeune.",
    "contact": null,
    "url": "https://www.francetvpro.fr/contenu-de-presse/73276001",
    "type_norm": "festival",
    "disciplines": [
     "arts visuels"
    ],
    "publics": [
     "jeunesse"
    ],
    "ce_quil_fait": "Festival d'art urbain qui structure la scène street art et associe de jeunes Polynésiens.",
    "pertinence_etude": "Complète la lecture patrimoniale par l'art urbain contemporain, proche du public jeune.",
    "source_url": "https://www.francetvpro.fr/contenu-de-presse/73276001",
    "fiabilite_enrichissement": "probable"
   }
  ],
  "organisateur_recommande": {
   "nom": "Te Fare Tauhiti Nui – Maison de la culture de Tahiti",
   "justification": "Établissement public central à Papeete, qui accueille déjà Heiva, FIFO et le Heiva Taure'a et dispose d'un réseau scolaire, artistique et institutionnel. Sa légitimité de lieu de référence permet de convier à la fois institutions, artistes et associations. Sa capacité logistique doit être confirmée : l'aire de spectacle de To'atā était remise aux normes à 90 % fin 2025, et un atelier d'une demi-journée en visio-hybride (UTC-10) suppose une salle équipée.",
   "alternative": "Musée de Tahiti et des îles – Te Fare Iamanaha (Punaauia)"
  },
  "sources_generales": [
   "https://www.ispf.pf/content/uploads/1396_Resultats_RP_2022_a874a14e47.pdf",
   "https://www.tntvnews.pf/tntv/wp-content/uploads/2026/07/1536_Bilan_demographique_2025_f586c2eb12.pdf",
   "https://www.ieom.fr/IMG/pdf/polynesie_francaise_chiffres_cles_2024.pdf",
   "https://www.ieom.fr/IMG/pdf/synthese_annuelle_pf_2025.pdf",
   "https://www.ccomptes.fr/sites/default/files/2025-10/PFR2025011.pdf",
   "https://www.ccomptes.fr/sites/default/files/2024-10/PFR2024014_0.pdf",
   "https://www.service-public.pf/wp-content/uploads/2026/09/03.4.17_DCP.pdf",
   "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.12_EPA_TFTN_Maison_culture.pdf",
   "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.1_EPA_CAPF_Conservatoire_artistique.pdf",
   "https://www.service-public.pf/wp-content/uploads/2026/09/03.6.1.11_EPA_MTI_Musee_Tahiti_iles.pdf",
   "https://www.service-public.pf/wp-content/uploads/2026/02/1.7-BILAN-MINISTERIEL-DU-MINISTERE-DE-L_EDUCATION_-DE-L_ENSEIGNEMENT-SUPERIEUR-ET-DE-LA-CULTURE-_MEE_.pdf",
   "https://www.tntvnews.pf/tntv/wp-content/uploads/2026/01/Dossier-de-presse-HEIVA-TAUREA-2026-vf2_compressed.pdf",
   "https://www.service-public.pf/dcp/?p=11237",
   "https://www.afd.fr/fr/page-region-pays/polynesie-francaise",
   "https://fifotahiti.com/en/presentation"
  ],
  "date_verification": "2026-11-26",
  "carte": {
   "zoom": 14000
  }
 }
];
window.PARIS = {nom: "Siège de l'AFD, Paris", lat: 48.8418, lon: 2.3826};
