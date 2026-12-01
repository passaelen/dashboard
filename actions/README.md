💹 Module Actions

🚀 Aperçu

👉 Module indépendant de suivi et de valorisation d'un portefeuille d'actions.

📍 Un espace dédié à la surveillance des cours, des positions détenues et des performances individuelles.

🧭 Une vision synthétique des actions suivies, intégrée à l'environnement graphique du dashboard patrimonial.

📊 Description

Le module Actions permet de suivre six sociétés :

Société| Ticker| Devise
TotalEnergies| TTE| EUR
BAE Systems| BAE| GBp
Roche Holding| RO| CHF
ASML Holding| ASML| EUR
Mastercard| MA| USD
GR Silver Mining| GRSL| CAD

👉 Les six lignes restent affichées, même lorsqu'aucune position n'est détenue.

Le module distingue :

- Les actions effectivement détenues.
- Les actions surveillées.
- Les cours momentanément indisponibles.

⚙️ Fonctionnalités

📋 1. Tableau de suivi

Pour chaque société :

- Nom de la société.
- Nombre de parts détenues.
- Cours actuel.
- Gain ou perte en euros.
- Performance en pourcentage.
- Distance par rapport au plus haut historique (ATH).

👉 Les positions sont valorisées en euros afin de permettre une lecture homogène du portefeuille.

💰 2. Valorisation des positions

Le module récupère les données financières depuis Google Sheets.

Les informations utilisées comprennent :

- Nombre de parts.
- Cours dans la devise locale.
- Cours converti en euros.
- Gain ou perte.
- Valorisation de la position.
- Performance.

👉 Les actions non détenues restent visibles afin de conserver une vue complète de l'univers surveillé.

🌍 3. Gestion multidevise

Chaque action est comparée à son ATH dans sa devise de cotation.

Action| Devise utilisée pour le calcul ATH
TotalEnergies| EUR
BAE Systems| GBp
Roche| CHF
ASML| EUR
Mastercard| USD
GR Silver Mining| CAD

👉 Aucune conversion monétaire n'est nécessaire pour calculer la distance à l'ATH.

La conversion en euros est utilisée pour la valorisation patrimoniale.

📉 4. Distance par rapport à l'ATH

Indicateur permettant de mesurer l'écart entre le cours actuel et le plus haut historique de référence.

Formule :

"((Cours actuel / ATH) - 1) × 100"

Lecture :

- 0 % : cours au niveau de l'ATH.
- Valeur négative : cours sous son ATH.
- Valeur positive : cours au-dessus de l'ATH de référence.

👉 Le calcul est actualisé à chaque récupération d'un nouveau cours.

Les ATH sont enregistrés dans la configuration du module et peuvent être ajustés manuellement.

🔄 5. Gestion du chargement des cours

Certaines données Google Sheets peuvent nécessiter un délai de calcul, notamment lorsque les formules GOOGLEFINANCE sont encore en cours d'exécution.

Le module intègre un mécanisme de nouvelle tentative :

- Vérification des six actions.
- Détection des cours manquants.
- Affichage d'un sablier ⏳ dans la colonne SPOT.
- Nouvelle tentative toutes les deux secondes.
- Fenêtre de récupération pouvant atteindre 30 secondes.

👉 L'objectif est d'éviter d'afficher prématurément des données incomplètes.

🎨 6. Interface et ergonomie

Le module reprend l'identité visuelle du dashboard principal.

Caractéristiques :

- Interface responsive.
- Tableau compact et lisible.
- Alignement des données numériques.
- Présentation homogène avec les tableaux ETF.
- Mise en évidence des performances.
- Affichage des informations de mise à jour.

👉 Les styles généraux sont hérités de "style.css" et "couleurs.css".

🏗️ Architecture technique

📁 Organisation des fichiers

Portefeuille/
│
├── index.html
│
└── actions/
    ├── actions.html
    ├── actions.css
    ├── actions.js
    └── README.md

🔌 Sources de données

Source| Utilisation
Google Sheets| Données des positions et cours
GOOGLEFINANCE| Récupération des cours boursiers
JavaScript| Calculs, valorisation et affichage
CSS principal| Identité visuelle du dashboard
CSS Actions| Ajustements propres au module

🧠 Logique de fonctionnement

- Google Sheets centralise les données financières.
- "actions.js" récupère et interprète les données CSV.
- Les cours locaux servent au calcul de la distance ATH.
- Les cours convertis en euros servent à la valorisation.
- Les calculs sont effectués côté JavaScript.
- "actions.css" adapte la présentation au tableau Actions.

🛟  Résilience et gestion des données

Le module prévoit plusieurs mécanismes de protection contre les données momentanément indisponibles :

- Détection des valeurs absentes.
- Détection des formules Google Sheets encore en chargement.
- Affichage d'un indicateur visuel.
- Relance automatique de la récupération des données.
- Conservation des six sociétés dans le tableau.

👉 La priorité est donnée à la fiabilité de l'affichage plutôt qu'à la présentation de valeurs incomplètes.

🎯 Philosophie

Le module Actions constitue une poche de surveillance et de suivi complémentaire au portefeuille patrimonial.

Il permet de conserver une vision structurée des sociétés sélectionnées, de suivre leur évolution et d'observer leur positionnement par rapport à leurs plus hauts historiques.

Ses quatre principes :

📍 Observer.

📊 Mesurer.

⚖️ Comparer.

🧭 Décider.

👉 Un outil de suivi et d'aide à la lecture des marchés, sans automatisation des décisions d'investissement.

📝 Notes techniques

- Les données financières proviennent de Google Sheets.
- Les cours sont suivis dans leur devise de cotation.
- La valorisation des positions est exprimée en euros.
- La distance ATH est calculée dans la devise native.
- Les valeurs ATH sont des références configurées manuellement.
- Les six sociétés restent affichées, même sans position.
- Les cours indisponibles déclenchent un mécanisme de nouvelle tentative.

Projet : Module Actions – Dashboard patrimonial

Architecture : HTML / CSS / JavaScript / Google Sheets / GOOGLEFINANCE

Finalité : Suivi des positions, valorisation et surveillance des cours boursiers.

---

© 2026 – Propriété intellectuelle

Ce module, son code source, son architecture et ses méthodes de calcul font partie du projet personnel de dashboard patrimonial de son auteur.

Tous droits réservés.

La consultation publique du dépôt ne constitue pas une autorisation de copier, reproduire, modifier, redistribuer ou commercialiser tout ou partie de ce module sans autorisation écrite préalable de son auteur.
