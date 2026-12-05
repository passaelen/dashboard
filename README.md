💼 Dashboard Or, Argent, ETF & Actions

🚀 Aperçu

👉 Dashboard personnel de pilotage patrimonial (Or / Argent / ETF / Actions).

📍 Vision patrimoniale actualisée, suivi des performances et lecture des cycles de marché.

🧭 Un outil centralisé pour suivre son patrimoine, comprendre les mouvements du marché et piloter ses stratégies d'investissement.

---

📊 1. Description générale

Dashboard personnel de suivi patrimonial permettant de visualiser :

🟡 Métaux physiques

- Portefeuille Or (Suisse & Belgique)
- Portefeuille Argent (Suisse)
- Affichage du drapeau correspondant à la provenance du stock (Suisse 🇨🇭 / Belgique 🇧🇪).
- Affichage de la distance par rapport à l'ATH de référence.
- Info-bulle contextuelle au toucher ou au clic sur la cellule D.ATH.
- Affichage discret de la valeur de l'ATH en euros, avec disparition automatique après quelques secondes.

Les références ATH sont centralisées dans "data.js", via "METAUX_ATH".


📈 ETF

- ETF Monde
- ETF Minières Seniors & Juniors
- ETF Or
- ETF Argent
- ETF Pétrole

📊 Actions

- Nvidia
- ASML
- TotalEnergies
- BAE Systems
- Roche
- Mastercard
- GR Silver Mining

🧭 Analyse patrimoniale et marchés

- Allocation globale et répartition des actifs
- Lecture climatique du marché (Ratio Or / Argent)
- Indicateurs de marché (Score & Momentum)
- BPGDM et signaux combinés
- Suivi des distances aux ATH et ATL
- Graphiques historiques des ETF et des Actions

👉 Architecture hybride :

- ⚡ API live → métaux précieux
- 🧾 Google Sheets → ETF, historique, indicateurs et données des actions
- 🔗 API TwelveData via proxy serveur → secours pour les prix ETF
- 🧠 Calculs internes → valorisation, performances, ratios et signaux
- 💾 localStorage → cache et résilience
- 🧭 URL state → transmission du ratio entre pages

---

📊 2. Tableau de bord patrimonial

Total global

- Valorisation totale du portefeuille
- Métaux + ETF
- Variation en euros par rapport à la dernière clôture
- Variation en pourcentage
- Indicateur visuel positif / négatif

Indicateurs KPI

- 🟡 Valorisation totale Or
- ⚪ Valorisation totale Argent
- ⚖️ Ratio Or / Argent
- Variation des cours des métaux par rapport à leur dernière clôture historique disponible

Répartition patrimoniale

Deux donuts dynamiques :

Métaux

- Or Suisse
- Or Belgique
- Argent Suisse

ETF

- Monde
- Seniors
- Juniors
- Or
- Argent
- Pétrole

👉 Affichage des pourcentages et des montants.

👉 Donuts interactifs : toucher le centre permet d'afficher le détail des valorisations.

👉 Allocation globale calculée dynamiquement.

---

⚡ 3. Données en temps réel

Métaux précieux

Sources :

- Gold API → XAU / XAG
- ExchangeRate API → conversion USD vers EUR

Calculs :

- Prix de l'or en €/g
- Prix de l'argent en €/g
- Valorisation des stocks physiques
- Ratio Or / Argent calculé en temps réel

Particularité :

La valorisation de l'argent physique intègre un coefficient de revente de 0,965 afin de tenir compte de la décote retenue dans le modèle patrimonial.

ETF

Source principale :

Google Sheets → dernières clôtures enregistrées.

Source secondaire :

- Proxy serveur Vercel "/api/etf-prices"
- TwelveData → récupération des prix ETF en secours.

ETF suivis :

Catégorie| Actif
🌍 Monde| ETF Monde
⛏️ Seniors| Minières aurifères
🚀 Juniors| Minières juniors
🟡 Or| ETF Or
⚪ Argent| ETF Argent
🛢️ Pétrole| ETF Pétrole

👉 Les ETF sont valorisés en euros.

👉 Les prix de clôture issus de Google Sheets restent prioritaires lorsque les données sont disponibles.

---

📈 4. Graphique d'évolution patrimoniale

Graphique dynamique basé sur l'historique Google Sheets.

Timeframes

- 10 jours
- 30 jours
- 90 jours
- 180 jours

Fonctionnalités

- 📈 Évolution de la valorisation globale
- Moyenne mobile MM7
- Couleur dynamique selon la tendance
- Animation graphique
- Tooltip détaillé
- Variation en euros
- Variation en pourcentage
- Identification des journées d'achat
- Marqueurs visuels animés pour les achats
- Détail des achats dans les tooltips
- Agrandissement plein écran par interaction tactile

👉 Le graphique permet de suivre l'évolution du patrimoine et de replacer les achats dans leur contexte historique.

---

🧠 5. Intelligence intégrée

Le dashboard combine plusieurs indicateurs pour proposer une lecture structurée du marché.

⚖️ Ratio Or / Argent

Le ratio est calculé à partir des prix des métaux convertis en euros.

Il constitue l'indicateur structurel de la stratégie Or / Argent.

Zones climatiques :

- ❄️ Hibernation
- 🧊 Zone Nord
- 🌤️ Transition
- ☀️ Zone chaude
- 🔥 Très chaud
- 🚨 Extrême

Lecture stratégique :

- Ratio élevé → accumulation progressive d'argent.
- Zone de transition → préparation à l'arbitrage.
- Ratio faible → rotation progressive de l'argent vers l'or.

👉 Le ratio permet de suivre le cycle relatif entre les deux métaux.

📊 BPGDM

Indicateur de momentum des sociétés minières aurifères.

Sources :

- Google Sheets → valeur live et historique.
- Historique de secours en cas d'indisponibilité de la valeur live.

Lecture stratégique :

- Zones basses → opportunités potentielles sur les minières.
- Zones intermédiaires → conservation et observation.
- Zones hautes → prudence et allègement éventuel.

Seuils utilisés dans les signaux :

- ≤ 5 : achat massif potentiel.
- ≤ 3 : achat ultra-agressif potentiel.
- ≥ 60 : allègement éventuel des Juniors.
- ≥ 70 : signal de vente potentiel des Seniors.

🌡️ Score marché

Indicateur synthétique permettant de situer le contexte général du marché.

Cinq niveaux :

Score| Lecture
< 0,10| 🚨 Stress extrême
< 0,25| 🔻 Marché faible
< 0,50| ⚖️ Marché équilibré
< 0,75| 🔺 Marché solide
≥ 0,75| 🔥 Marché en excès

📉 Momentum

Mesure la pression directionnelle du marché.

- Pression haussière forte
- Pression haussière
- Neutre
- Pression baissière
- Pression baissière forte

Le score et le momentum sont issus de Google Sheets.

🧠 Signal combiné

Le dashboard combine :

- Ratio Or / Argent → climat macro et arbitrage des métaux.
- BPGDM → timing potentiel sur les ETF miniers.

Signaux affichés :

- 🟢 Achat Seniors / Juniors
- 🟡 Achat Seniors
- 🔴 Vente Seniors vers ETF Monde
- 🟠 Allègement Juniors
- 🔥 Rotation Argent vers Or
- ⚖️ Transition métaux
- 🔵 HOLD global
- 📊 Marché neutre

👉 Le système applique une hiérarchie de règles pour déterminer le signal affiché.

Les signaux constituent une aide à la lecture du marché et non des ordres d'investissement automatiques.

---

🧭 6. Module Boussole

Page indépendante dédiée à la lecture visuelle du ratio Or / Argent.

Fonctionnalités

- Affichage du ratio sous forme d'aiguille.
- Mapping dynamique ratio → angle.
- Zones climatiques.
- Calibration manuelle.
- Transmission du ratio depuis le dashboard.

Transmission URL

"boussole.html?ratio=61.54"

Avantages :

- Aucun recalcul du ratio dans la transmission.
- Aucune dépendance externe pour transmettre la valeur.
- Navigation rapide.
- Possibilité de partage du lien.

---

📊 7. Suivi des performances

Métaux physiques

Pour chaque position :

- Quantité détenue.
- Prix spot en €/g.
- Valorisation.
- Gain ou perte en euros.
- Performance en pourcentage.

ETF

Pour chaque position :

- Nombre de parts.
- Prix de référence.
- Valorisation.
- Gain ou perte en euros.
- Performance en pourcentage.

Performance globale

- Valorisation totale.
- Variation par rapport à la dernière clôture historique.
- Écart en euros.
- Écart en pourcentage.

👉 Les performances individuelles sont calculées à partir des capitaux d'achat enregistrés dans "data.js".

---

📈 8. Module ETF – Fiches et graphiques individuels

Chaque ETF dispose d'une fiche graphique dédiée permettant de consulter son évolution individuelle.

ETF suivis

- Monde (VWCE)
- Monde (ACWE / SPYY)
- Seniors
- Juniors
- Or
- Argent
- Pétrole

Graphiques historiques TradingView

Chaque ETF dispose de sa propre page graphique.

Fonctionnalités :

- Graphique TradingView intégré directement dans la page.
- Consultation de l'évolution historique du cours.
- Navigation et zoom interactifs.
- Affichage du cours actuel.
- Références ATH et ATL.
- Calcul des distances par rapport aux références disponibles.
- Consultation des plus hauts et plus bas annuels directement sur le graphique.
- Bouton de retour vers le dashboard.

Sources et fonctionnement des données

Les fiches ETF distinguent trois sources :

- Google Sheets → cours actuel, recherché à partir de l'ISIN.
- "ETF/etf.js" → paramètres des ETF, références ATH et ATL.
- TradingView → graphique historique et données de marché disponibles.

Les cotations affichées sur le graphique peuvent présenter un léger décalage selon le marché de cotation et les conditions de diffusion des données.

Navigation depuis le dashboard

Les cellules du tableau ETF permettent d'accéder aux fiches correspondantes.

Les liens sont générés dynamiquement à partir du référentiel des ETF défini dans "ETF/etf.js".

Gestion centralisée des ETF

Le fichier "ETF/etf.js" centralise notamment :

- L'URL du CSV Google Sheets.
- Les références ATH et ATL.
- Les devises et précisions d'affichage.
- Les ISIN et tickers.
- Les noms et les liens vers les fiches descriptives.
- La lecture et l'analyse du CSV.
- Les calculs de distance à l'ATH.
- L'affichage et l'actualisation du tableau.

Sécurisation du chargement :

- Vérification de la présence du tableau "etf-body" avant de lancer son actualisation.
- Initialisation compatible avec un DOM déjà chargé.
- Construction dynamique de l'URL CSV avec ajout du paramètre anti-cache.
- Requêtes "fetch" avec "cache: "no-store"".
- Gestion des erreurs HTTP et réseau.
- Relances automatiques toutes les deux secondes pendant une durée maximale de 30 secondes.
- Conservation des données et des calculs existants.

👉 Le même fichier peut être chargé sur différentes pages sans déclencher inutilement le chargement du tableau lorsque celui-ci est absent.

---

📊 9. Module Actions

Module indépendant consacré au suivi d'un panier de six sociétés.

Sociétés suivies

Société| Ticker| ISIN| Devise locale
TotalEnergies| TTE| FR0000120271| EUR
BAE Systems| BAE| GB0002634946| GBp
Roche| RO| CH0012032113| CHF
ASML| ASML| NL0010273215| EUR
Mastercard| MA| US57636Q1040| USD
GR Silver Mining| GRSL| CA36258E1025| CAD

Tableau Actions

Pour chaque société :

- Nom de la société.
- Nombre de parts détenues.
- Cours actuel en euros.
- Gain ou perte en euros.
- Performance en pourcentage.
- Distance par rapport à l'ATH.

Fonctionnalités :

- Actualisation des données depuis Google Sheets.
- Conversion des cours en euros.
- Affichage des cours locaux dans les info-bulles pour les devises étrangères.
- Calcul dynamique de la distance à l'ATH dans la devise locale.
- Coloration des performances positives et négatives.
- Totalisation de la valorisation du portefeuille Actions.
- Gestion des données temporairement indisponibles avec relances automatiques.

Gestion centralisée des Actions

Le fichier "actions/actions.js" centralise notamment :

- L'URL du CSV Google Sheets.
- Les références ATH et ATL.
- Les devises des sociétés suivies.
- Les ISIN et tickers.
- Les noms et les liens vers les fiches descriptives.
- La lecture et l'analyse du CSV.
- Les calculs de distance à l'ATH.
- L'affichage et l'actualisation du tableau.

Sécurisation du chargement :

- Vérification de la présence de "actions-body" avant de lancer le tableau.
- Initialisation compatible avec un DOM déjà chargé.
- Construction dynamique de l'URL CSV avec ajout du paramètre anti-cache.
- Requêtes "fetch" avec "cache: "no-store"".
- Gestion des erreurs HTTP et réseau.
- Relances automatiques toutes les deux secondes pendant une durée maximale de 30 secondes.
- Conservation des fonctions et des données existantes.

👉 Le script peut être inclus sur différentes pages sans provoquer d'erreur lorsque le tableau Actions n'est pas présent.

📄 Fiches individuelles

Chaque société dispose de sa propre page descriptive :

- "totalenergies.html"
- "bae.html"
- "roche.html"
- "asml.html"
- "mastercard.html"
- "grsl.html"

Ces fiches présentent notamment :

- L'identification de la société.
- Son secteur d'activité.
- Son modèle économique.
- Les éléments fondamentaux et chiffres clés.
- La justification de sa présence dans le panier.

📊 Graphiques historiques TradingView

Chaque société dispose également d'une page graphique dédiée :

- "cours-totalenergies.html"
- "cours-bae.html"
- "cours-roche.html"
- "asml-cours.html"
- "cours-mastercard.html"
- "cours-grsl.html"

Fonctionnalités :

- Graphique TradingView intégré directement dans la page.
- Historique sur une période d'un an.
- Bougies journalières.
- Navigation et zoom interactifs.
- Affichage du cours actuel en euros.
- Distance à l'ATH calculée dans la devise locale.
- Affichage de l'ATH de référence.
- Consultation des plus hauts et plus bas annuels directement sur le graphique.
- Bouton de retour vers le module Actions.

Architecture commune des fiches graphiques Actions

Les fiches graphiques utilisent désormais une architecture JavaScript harmonisée.

Le fichier central "actions.js" est chargé directement dans chaque fiche.

Les paramètres communs sont accessibles depuis les variables globales :

- "ACTIONS_CSV_URL"
- "ACTIONS_ATH"
- "ACTIONS_ATL"

Chaque fiche définit son propre ISIN et sa clé de configuration.

Fonctionnement :

- Chargement des références ATH et ATL depuis le fichier central.
- Vérification des références avant le chargement du cours.
- Recherche du cours dans Google Sheets à partir de l'ISIN.
- Lecture du cours local et du cours converti en euros.
- Calcul des distances à l'ATH et à l'ATL dans la devise locale.
- Affichage du cours en euros.
- Affichage des références sur les éléments prévus dans la fiche.
- Gestion des erreurs et des données temporairement indisponibles.
- Relances automatiques toutes les deux secondes pendant une durée maximale de 30 secondes.
- Chargement indépendant des informations communes.

👉 Cette architecture évite la duplication des paramètres et facilite la maintenance des fiches graphiques.

ℹ️ À propos des données

Les fiches individuelles ETF et Actions utilisent une présentation commune pour expliquer les sources de données :

- Le cours actuel est récupéré depuis Google Sheets, dans l'onglet correspondant.
- Les références ATH et ATL sont définies dans les fichiers JavaScript du portefeuille, selon l'instrument.
- Les distances affichées par rapport aux références configurées sont calculées automatiquement.
- Le graphique historique est fourni par TradingView.

Les cotations affichées sur les graphiques peuvent présenter un léger décalage par rapport au cours actuel, selon le marché de cotation et les conditions de diffusion des données de marché.

🧭 Philosophie du module Actions

Le panier Actions constitue une poche opportuniste.

L'objectif est de profiter des fortes corrections que les récessions peuvent offrir, puis de réinjecter progressivement les bénéfices réalisés dans l'ETF Monde.

Les actions représentent une étape opportuniste.

L'ETF Monde représente la destination à long terme.

---

🎛️ 10. Interactions et ergonomie

- 🔄 Actualisation manuelle.
- 🎯 Mode Focus.
- 📱 Interface responsive.
- Donuts interactifs.
- Animations des répartitions.
- Graphique tactile.
- Agrandissement plein écran.
- Navigation multi-pages.
- Tooltips détaillés.
- Mise en évidence des performances positives et négatives.
- Marqueurs des achats sur le graphique.
- Navigation entre les fiches ETF et leurs graphiques TradingView.
- Navigation entre les fiches Actions et leurs graphiques TradingView.
- Info-bulles au survol des cellules de navigation.
- Boutons de retour entre les différents modules.
- Info-bulles discrètes sur les cellules D.ATH du tableau des métaux précieux.
- Affichage contextuel des références ATH de l'or et de l'argent.
- Positionnement dynamique de l'info-bulle à proximité de la cellule sélectionnée.
- Disparition automatique de l'info-bulle après 2,5 secondes.
- Interaction tactile compatible avec les appareils mobiles.
- Protection de la navigation du tableau lors de l'interaction avec une cellule D.ATH.


---

🏗️ 11. Architecture technique

Sources de données

Source| Utilisation
"data.js"| Quantités, capitaux investis et portefeuille
"achats.js"| Historique des achats et marqueurs
Google Sheets| Historique, ETF, BPGDM, score, momentum et données Actions
Gold API| Prix XAU / XAG
ExchangeRate API| Conversion USD → EUR
TwelveData| Prix ETF via proxy serveur
TradingView| Graphiques historiques ETF et Actions
localStorage| Cache des données

Fichiers principaux

Dashboard principal

- "index.html" → dashboard principal et logique de calcul.
- "data.js" → données patrimoniales.
- "achats.js" → historique des achats.
- "couleurs.css" → centralisation des couleurs.
- "style.css" → interface et présentation.
- "boussole.html" → module Boussole.

Module ETF

- "ETF/etf.js" → référentiel, paramètres, références ATH / ATL, lecture CSV et actualisation du tableau.
- "ETF/etf-monde-spyy.html"
- "ETF/etf-monde.html"
- "ETF/etf-or.html"
- "ETF/etf-argent.html"
- "ETF/etf-seniors.html"
- "ETF/etf-juniors.html"
- "ETF/etf-petrole.html"

Module Actions

- "actions/actions.html" → tableau de suivi des six actions.
- "actions/actions.js" → référentiel, lecture des données, calculs et actualisation.
- "actions/actions.css" → présentation du module Actions.
- "actions/README.md" → documentation du module.

Fiches individuelles Actions

- "actions/totalenergies.html"
- "actions/bae.html"
- "actions/roche.html"
- "actions/asml.html"
- "actions/mastercard.html"
- "actions/grsl.html"

Graphiques TradingView Actions

- "actions/cours-totalenergies.html"
- "actions/cours-bae.html"
- "actions/cours-roche.html"
- "actions/asml-cours.html"
- "actions/cours-mastercard.html"
- "actions/cours-grsl.html"

Infrastructure

- "api/etf-prices.js" → proxy ETF.
- "sw.js" → service worker.
- "manifest.json" → configuration PWA.
- "birthday.js" → script complémentaire.

Bibliothèques

- Chart.js → graphiques.
- JavaScript natif → calculs et interactions.
- CSS → interface, animations et donuts.
- TradingView → graphiques financiers intégrés.

---

🔐 12. Sécurité API

Les prix ETF de secours passent par un endpoint serveur :

"/api/etf-prices"

La clé TwelveData est stockée dans une variable d'environnement :

"TWELVEDATA_API_KEY"

Configuration Vercel :

1. Ajouter la variable d'environnement.
2. Déployer le projet.
3. Vérifier le fonctionnement du proxy.

⚠️ Ne jamais placer la clé API dans "index.html" ou "data.js".

---

🛟 13. Résilience et gestion du cache

Le dashboard utilise plusieurs mécanismes de cache.

Historique Google Sheets

- Cache localStorage.
- Durée de validité : 5 minutes.
- Fallback sur les données en cache si nécessaire.

Prix ETF

- Cache localStorage.
- Durée de validité : 30 minutes.
- Priorité Google Sheets.
- Secours via le proxy TwelveData.
- Valeurs de secours pour certains prix si les données API sont invalides.

Chargement du dashboard

- Récupération parallèle des données historiques et des cours des métaux.
- Gestion des erreurs.
- Indicateur visuel de chargement.
- Actualisation manuelle.
- Protection contre les appels simultanés à "init()".

Modules ETF et Actions

Les scripts de gestion des tableaux ont été sécurisés et harmonisés.

Principes communs :

- Vérification de l'existence des éléments HTML avant toute manipulation.
- Initialisation adaptée à l'état de chargement du DOM.
- Chargement uniquement lorsque le tableau concerné est présent.
- Construction correcte des URL CSV avec paramètre anti-cache.
- Désactivation du cache navigateur pour les requêtes CSV.
- Gestion des erreurs de chargement.
- Relances automatiques en cas de données indisponibles.

Module ETF :

- Relances toutes les deux secondes.
- Durée maximale de 30 secondes.
- Gestion individuelle des ETF dont les données sont momentanément absentes.

Module Actions :

- Relances toutes les deux secondes.
- Durée maximale de 30 secondes.
- Gestion des cours momentanément indisponibles.

Fiches graphiques Actions :

- Références communes centralisées dans "actions.js".
- Chargement indépendant des données de chaque société.
- Réutilisation des paramètres ATH / ATL.
- Gestion des nouvelles tentatives sans recharger inutilement le fichier central.

👉 Objectif : maintenir une continuité d'affichage et limiter les dépendances aux services externes.

---

📱 14. Progressive Web App (PWA)

Le dashboard intègre les éléments suivants :

- "manifest.json"
- "sw.js"
- Icône dédiée.
- Couleur de thème dynamique.
- Enregistrement du service worker.

👉 Architecture prévue pour une utilisation proche d'une application mobile.

---

⚙️ 15. Optimisations techniques

- Cache DOM avec "setText()".
- State centralisé.
- Séparation des fonctions de calcul et de rendu.
- Cache localStorage.
- Chargement parallèle des données.
- Gestion des erreurs API.
- Animations avec "requestAnimationFrame".
- Réduction des mises à jour DOM inutiles.
- Centralisation des couleurs CSS.
- Proxy serveur pour la clé API TwelveData.
- Chargement différé et actualisation des données.
- Navigation indépendante entre les modules.
- Génération dynamique des tableaux ETF et Actions.
- Navigation directe vers les fiches et graphiques depuis les tableaux.
- Paramètres centralisés dans les fichiers JavaScript dédiés.
- Initialisation sécurisée des scripts selon les éléments présents dans chaque page.
- Gestion des relances automatiques en cas d'indisponibilité des données.
- Harmonisation des fiches graphiques Actions.

---

🎨 16. Gestion des couleurs

Centralisation dans "couleurs.css".

Variables dédiées

- Or Suisse.
- Or Belgique.
- Argent.
- ETF Monde.
- ETF Seniors.
- ETF Juniors.
- ETF Or.
- ETF Argent.
- ETF Pétrole.
- Performances positives et négatives.
- Zones du marché.
- Graphique et tooltip.
- BPGDM.

👉 Cohérence visuelle entre les donuts, les légendes, les indicateurs et les graphiques.

---

🚀 17. Évolutions possibles

- 📩 Alertes automatiques.
- 📸 Snapshots partageables.
- 🔄 Sources de données complémentaires.
- 📊 Historique enrichi.
- 📱 Optimisation mobile supplémentaire.
- 📈 Analyse avancée des performances.
- 📊 Suivi comparatif des différentes stratégies.

---

🎯 Philosophie

Ce dashboard est une boussole patrimoniale personnelle.

Il ne s'agit pas simplement de consulter des cours, mais de comprendre la structure du patrimoine et les cycles de marché.

Ses quatre principes

📍 Lire.

🧭 Comprendre.

⚖️ Ajuster.

🧠 Anticiper.

Principe fondamental

- Ratio = Structure
- BPGDM = Timing
- Score = Contexte de marché
- Momentum = Direction et pression

👉 Objectif : ne pas subir le marché, mais s'y positionner avec cohérence.

---

📝 Notes personnelles

- Total global = métaux (API live) + ETF (Google Sheets en priorité).
- Métaux = valorisation en temps réel.
- Argent physique = coefficient de revente de 0,965.
- ETF = valorisation selon les dernières clôtures disponibles.
- Proxy TwelveData = solution de secours.
- BPGDM = valeur live avec historique de secours.
- Score et momentum = données Google Sheets.
- Donuts métaux = valorisation live.
- Donuts ETF = valorisation selon les prix de référence disponibles.
- Graphique = historique Google Sheets.
- Performance = valorisation actuelle comparée au capital d'achat enregistré.
- Ratio = calcul dynamique en euros.
- Boussole = transmission du ratio par URL.
- Actions = cours, performances et distances ATH alimentés par Google Sheets.
- ETF = cours actuels et références ATH / ATL alimentés par les sources du portefeuille.
- Graphiques ETF et Actions = historiques TradingView intégrés.
- Navigation graphique = accès direct depuis les tableaux ETF et Actions.
- Info-bulles = indication du cours local et des informations utiles.
- "ETF/etf.js" = gestion centralisée et sécurisée du tableau ETF.
- "actions/actions.js" = gestion centralisée et sécurisée du tableau Actions.
- Fiches graphiques Actions = architecture harmonisée avec références centralisées.
- Métaux physiques = info-bulle ATH au toucher ou au clic sur la colonne D.ATH.
- Références ATH des métaux = centralisées dans "data.js" ("METAUX_ATH").
- Info-bulle ATH = affichage contextuel discret, sans fenêtre d'alerte bloquante.
- Navigation des tableaux = interaction D.ATH indépendante de la navigation vers les fiches.


Projet : Dashboard personnel Or / Argent / ETF / Actions

Architecture : JavaScript / HTML / CSS / Google Sheets / Vercel / Chart.js / TradingView

Finalité : Pilotage patrimonial et lecture stratégique des cycles de marché.

---

© Propriété intellectuelle

Ce projet, incluant son code source, son architecture, ses fonctionnalités, ses indicateurs et ses méthodes d'analyse, est une création personnelle de son auteur.

© 2026 – Tous droits réservés.

La consultation publique de ce dépôt ne constitue pas une autorisation de copier, reproduire, modifier, redistribuer ou commercialiser tout ou partie de ce projet.

Toute utilisation, exploitation commerciale ou redistribution nécessite l'autorisation écrite préalable de son auteur.

La méthode personnelle d'interprétation du ratio Or / Argent, notamment la « Boussole climatique Or / Argent », fait également partie de ce travail.