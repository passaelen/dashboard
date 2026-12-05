💼 Dashboard Or, Argent, ETF & Actions

🚀 Aperçu

Dashboard personnel de pilotage patrimonial consacré aux métaux précieux, aux ETF et aux actions.

Il centralise la valorisation du patrimoine, le suivi des performances, l'analyse des cycles de marché et le pilotage des stratégies d'investissement.

Une vision globale pour :

- Suivre l'évolution du patrimoine.
- Comprendre les mouvements des marchés.
- Identifier les cycles et les opportunités potentielles.
- Piloter les arbitrages entre les différentes classes d'actifs.

---

📊 1. Présentation générale

Le dashboard regroupe quatre grands domaines.

🟡 Métaux physiques

- Or détenu en Suisse.
- Or détenu en Belgique.
- Argent détenu en Suisse.
- Suivi des quantités, valorisations et performances.
- Distances par rapport aux ATH de référence.
- Identification visuelle de la provenance des stocks grâce aux drapeaux 🇨🇭 et 🇧🇪.
- Info-bulle contextuelle sur la colonne D.ATH, au toucher ou au clic, affichant la valeur de l'ATH en euros.

Les références ATH de l'or et de l'argent sont centralisées dans "data.js", via "METAUX_ATH".

📈 ETF

- ETF Monde.
- ETF Minières Seniors.
- ETF Minières Juniors.
- ETF Or.
- ETF Argent.
- ETF Pétrole.

📊 Actions

Le module indépendant Actions suit actuellement six sociétés :

- Nvidia
- TotalEnergies.
- BAE Systems.
- Roche.
- ASML.
- Mastercard.
- GR Silver Mining.


🧭 Analyse patrimoniale et marchés

- Allocation globale et répartition des actifs.
- Ratio Or / Argent et lecture climatique.
- BPGDM et signaux combinés.
- Score et Momentum.
- Distances aux ATH et ATL.
- Graphiques historiques des ETF et des Actions.

🏗️ Architecture générale

Le dashboard repose sur une architecture hybride :

Composant| Utilisation
Gold API| Cours de l'or et de l'argent
ExchangeRate API| Conversion USD vers EUR
Google Sheets| Historique, ETF, indicateurs et Actions
TwelveData via Vercel| Source de secours pour les prix ETF
JavaScript| Calculs, valorisations et signaux
localStorage| Cache et continuité des données
TradingView| Graphiques historiques
URL state| Transmission du ratio entre les pages

---

📊 2. Tableau de bord patrimonial

Total global

Le dashboard affiche :

- La valorisation totale du portefeuille.
- La répartition entre métaux et ETF.
- La variation en euros par rapport à la dernière clôture disponible.
- La variation en pourcentage.
- Un indicateur visuel positif ou négatif.

Le module Actions dispose de son propre tableau de suivi et de sa propre valorisation.

Indicateurs KPI

- 🟡 Valorisation totale de l'or.
- ⚪ Valorisation totale de l'argent.
- ⚖️ Ratio Or / Argent.
- Variation des cours des métaux par rapport à leur dernière clôture historique disponible.

Répartition patrimoniale

Deux graphiques en donuts présentent la répartition des actifs.

Donut Métaux

- Or Suisse.
- Or Belgique.
- Argent Suisse.

Donut ETF

- Monde.
- Seniors.
- Juniors.
- Or.
- Argent.
- Pétrole.

Fonctionnalités :

- Affichage des montants et des pourcentages.
- Répartition calculée dynamiquement.
- Interaction tactile : toucher le centre du donut permet d'afficher le détail des valorisations.

---

⚡ 3. Sources de données et valorisation

Métaux précieux

Sources

- Gold API : cotations XAU et XAG.
- ExchangeRate API : conversion USD vers EUR.

Calculs

- Prix de l'or en €/g.
- Prix de l'argent en €/g.
- Valorisation des stocks physiques.
- Calcul dynamique du ratio Or / Argent.

Particularité de la valorisation

La valorisation de l'argent physique intègre un coefficient de revente de "0,965", afin de tenir compte de la décote retenue dans le modèle patrimonial.

Les cours des métaux sont actualisés à partir des données disponibles via les API.

ETF

Source principale : Google Sheets

Les dernières clôtures enregistrées sont prioritaires pour la valorisation des ETF.

Source secondaire : TwelveData

En cas d'indisponibilité des données principales, le dashboard peut utiliser le proxy serveur Vercel :

"/api/etf-prices"

Ce proxy interroge TwelveData pour récupérer les cours ETF.

Catégorie| Actif
🌍 Monde| ETF Monde
⛏️ Seniors| Minières aurifères
🚀 Juniors| Minières juniors
🟡 Or| ETF Or
⚪ Argent| ETF Argent
🛢️ Pétrole| ETF Pétrole

Les ETF sont valorisés en euros.

---

📈 4. Historique de valorisation du patrimoine

Le graphique principal représente l'évolution de la valorisation globale à partir de l'historique Google Sheets.

Périodes disponibles

- 10 jours.
- 30 jours.
- 90 jours.
- 180 jours.

Fonctionnalités

- Évolution de la valorisation globale.
- Moyenne mobile MM7.
- Couleur dynamique selon la tendance.
- Animation graphique.
- Tooltip détaillé.
- Variation en euros et en pourcentage.
- Identification des journées d'achat.
- Marqueurs visuels animés pour les achats.
- Détail des achats dans les tooltips.
- Agrandissement plein écran par interaction tactile.

Ce graphique permet de replacer les variations patrimoniales et les achats dans leur contexte historique.

---

🧠 5. Intelligence de marché et signaux

Le dashboard combine plusieurs indicateurs complémentaires pour fournir une lecture structurée des marchés.

⚖️ Ratio Or / Argent

Le ratio est calculé à partir des cours de l'or et de l'argent convertis en euros.

Il constitue l'indicateur structurel de la stratégie d'arbitrage entre les deux métaux.

Zones climatiques

- ❄️ Hibernation.
- 🧊 Zone Nord.
- 🌤️ Transition.
- ☀️ Zone chaude.
- 🔥 Très chaud.
- 🚨 Extrême.

Lecture stratégique

- Ratio élevé : accumulation progressive d'argent.
- Zone de transition : préparation à l'arbitrage.
- Ratio faible : rotation progressive de l'argent vers l'or.

Le ratio permet de suivre le cycle relatif entre les deux métaux et d'identifier les zones potentielles d'arbitrage.

📊 BPGDM

Le BPGDM (Gold Miners Bullish Percent Index) mesure le positionnement technique des sociétés minières aurifères.

Sources

- Google Sheets : valeur live et historique.
- Historique de secours en cas d'indisponibilité de la valeur live.

Lecture stratégique

- Zones basses : opportunités potentielles sur les minières.
- Zones intermédiaires : conservation et observation.
- Zones hautes : prudence et allègement éventuel.

Seuils utilisés dans les signaux

Seuil| Interprétation
≤ 5| Achat massif potentiel
≤ 3| Achat ultra-agressif potentiel
≥ 60| Allègement éventuel des Juniors
≥ 70| Signal de vente potentiel des Seniors

🌡️ Score marché

Indicateur synthétique permettant de situer le contexte général du marché.

Score| Lecture
< 0,10| 🚨 Stress extrême
< 0,25| 🔻 Marché faible
< 0,50| ⚖️ Marché équilibré
< 0,75| 🔺 Marché solide
≥ 0,75| 🔥 Marché en excès

📉 Momentum

Le Momentum mesure la pression directionnelle du marché.

Cinq niveaux sont utilisés :

- Pression haussière forte.
- Pression haussière.
- Neutre.
- Pression baissière.
- Pression baissière forte.

Le Score et le Momentum sont alimentés par Google Sheets.

🧠 Signal combiné

Le système associe plusieurs indicateurs :

- Ratio Or / Argent : climat macroéconomique et arbitrage des métaux.
- BPGDM : timing potentiel sur les ETF miniers.

Signaux affichés

- 🟢 Achat Seniors / Juniors.
- 🟡 Achat Seniors.
- 🔴 Vente Seniors vers ETF Monde.
- 🟠 Allègement Juniors.
- 🔥 Rotation Argent vers Or.
- ⚖️ Transition métaux.
- 🔵 HOLD global.
- 📊 Marché neutre.

Le système applique une hiérarchie de règles afin de déterminer le signal affiché.

Ces signaux constituent une aide à la lecture du marché et ne représentent pas des ordres d'investissement automatiques.

---

🧭 6. Module Boussole climatique Or / Argent

Page indépendante consacrée à la représentation visuelle du ratio Or / Argent.

Fonctionnalités

- Affichage du ratio sous forme d'aiguille.
- Conversion dynamique du ratio en angle.
- Représentation des zones climatiques.
- Calibration manuelle.
- Transmission du ratio depuis le dashboard.

Transmission par URL

Exemple :

"boussole.html?ratio=61.54"

Avantages

- Aucun recalcul du ratio lors de la transmission.
- Aucune dépendance externe pour transmettre la valeur.
- Navigation rapide entre les pages.
- Possibilité de partager directement le lien.

---

📊 7. Suivi des performances

Métaux physiques

Pour chaque position :

- Quantité détenue.
- Prix spot en €/g.
- Valorisation.
- Gain ou perte en euros.
- Performance en pourcentage.
- Distance par rapport à l'ATH.

Info-bulle ATH

Une interaction sur la cellule D.ATH affiche une petite bulle contextuelle présentant la valeur de référence de l'ATH de l'or ou de l'argent.

L'affichage est adapté aux appareils mobiles :

- Déclenchement au toucher ou au clic.
- Positionnement à proximité de la cellule.
- Disparition automatique après 2,5 secondes.
- Aucune fenêtre d'alerte bloquante.
- L'interaction ne déclenche pas la navigation vers une autre page.

ETF

Pour chaque position :

- Nombre de parts.
- Prix de référence.
- Valorisation.
- Gain ou perte en euros.
- Performance en pourcentage.
- Distance par rapport à l'ATH lorsque la référence est disponible.

Performance globale

Le suivi permet de consulter :

- La valorisation totale.
- La variation par rapport à la dernière clôture historique.
- L'écart en euros.
- L'écart en pourcentage.

Les performances individuelles sont calculées à partir des capitaux d'achat enregistrés dans "data.js".

---

📈 8. Module ETF : fiches et graphiques individuels

Chaque ETF dispose d'une fiche graphique dédiée permettant de consulter son évolution individuelle.

ETF suivis

- Monde (VWCE).
- Monde (ACWE).
- Seniors.
- Juniors.
- Or.
- Argent.
- Pétrole.

Graphiques historiques TradingView

Chaque ETF possède sa propre page graphique.

Fonctionnalités

- Graphique TradingView intégré.
- Consultation de l'évolution historique du cours.
- Navigation et zoom interactifs.
- Affichage du cours actuel.
- Références ATH et ATL.
- Calcul des distances par rapport aux références disponibles.
- Consultation des plus hauts et plus bas annuels directement sur le graphique.
- Bouton de retour vers le dashboard.

Sources et fonctionnement

Les fiches ETF utilisent trois sources principales :

Source| Utilisation
Google Sheets| Cours actuel recherché à partir de l'ISIN
"ETF/etf.js"| Paramètres, références ATH et ATL
TradingView| Graphique historique et données de marché disponibles

Les cotations affichées sur les graphiques peuvent présenter un léger décalage selon le marché de cotation et les conditions de diffusion des données.

Navigation depuis le dashboard

Les cellules du tableau ETF permettent d'accéder aux fiches correspondantes.

Les liens sont générés dynamiquement à partir du référentiel centralisé dans "ETF/etf.js".

Gestion centralisée : "ETF/etf.js"

Ce fichier regroupe :

- L'URL du CSV Google Sheets.
- Les références ATH et ATL.
- Les devises et précisions d'affichage.
- Les ISIN et tickers.
- Les noms et les liens vers les fiches descriptives.
- La lecture et l'analyse du CSV.
- Les calculs de distance à l'ATH.
- L'affichage et l'actualisation du tableau.

Sécurisation du chargement

- Vérification de la présence de "etf-body" avant toute actualisation.
- Initialisation compatible avec un DOM déjà chargé.
- Construction dynamique de l'URL CSV avec paramètre anti-cache.
- Requêtes "fetch" avec "cache: "no-store"".
- Gestion des erreurs HTTP et réseau.
- Relances automatiques toutes les deux secondes pendant 30 secondes maximum.
- Conservation des données et calculs existants.

Le fichier peut être chargé sur différentes pages sans déclencher inutilement l'actualisation du tableau lorsque celui-ci est absent.

---

📊 9. Module Actions

Module indépendant consacré au suivi d'un panier de sept sociétés.

Sociétés suivies

Société| Ticker| ISIN| Devise locale
Nvidia| NVDA| US67066G1040| USD
TotalEnergies| TTE| FR0000120271| EUR
BAE Systems| BAE| GB0002634946| GBp
Roche| RO| CH0012032113| CHF
ASML| ASML| NL0010273215| EUR
Mastercard| MA| US57636Q1040| USD
GR Silver Mining| GRSL| CA36258E1025| CAD

Tableau Actions

Pour chaque société :

- Nom.
- Nombre de parts détenues.
- Cours actuel en euros.
- Gain ou perte en euros.
- Performance en pourcentage.
- Distance par rapport à l'ATH.

Fonctionnalités

- Actualisation depuis Google Sheets.
- Conversion des cours en euros.
- Affichage des cours locaux dans les info-bulles pour les devises étrangères.
- Calcul dynamique de la distance à l'ATH dans la devise locale.
- Coloration des performances positives et négatives.
- Totalisation de la valorisation du portefeuille Actions.
- Gestion des données temporairement indisponibles avec relances automatiques.

Gestion centralisée : "actions/actions.js"

Le fichier centralise :

- L'URL du CSV Google Sheets.
- Les références ATH et ATL.
- Les devises des sociétés suivies.
- Les ISIN et tickers.
- Les noms et les liens vers les fiches descriptives.
- La lecture et l'analyse du CSV.
- Les calculs de distance à l'ATH.
- L'affichage et l'actualisation du tableau.

Sécurisation du chargement

- Vérification de la présence de "actions-body".
- Initialisation compatible avec un DOM déjà chargé.
- Construction dynamique de l'URL CSV avec paramètre anti-cache.
- Requêtes "fetch" avec "cache: "no-store"".
- Gestion des erreurs HTTP et réseau.
- Relances automatiques toutes les deux secondes pendant 30 secondes maximum.
- Conservation des fonctions et des données existantes.

Le script peut être inclus sur différentes pages sans provoquer d'erreur lorsque le tableau Actions n'est pas présent.

📄 Fiches individuelles

Chaque société dispose d'une page descriptive :

- "nvidia.html"
- "totalenergies.html"
- "bae.html"
- "roche.html"
- "asml.html"
- "mastercard.html"
- "grsl.html"

Ces fiches présentent :

- L'identification de la société.
- Son secteur d'activité.
- Son modèle économique.
- Les éléments fondamentaux et chiffres clés.
- La justification de sa présence dans le panier.

📊 Graphiques historiques TradingView

Chaque société dispose également d'une page graphique dédiée :

- "cours-nvidia.html"
- "cours-totalenergies.html"
- "cours-bae.html"
- "cours-roche.html"
- "asml-cours.html"
- "cours-mastercard.html"
- "cours-grsl.html"

Fonctionnalités

- Graphique TradingView intégré.
- Historique sur une période d'un an.
- Bougies journalières.
- Navigation et zoom interactifs.
- Affichage du cours actuel en euros.
- Distance à l'ATH calculée dans la devise locale.
- Affichage de l'ATH de référence.
- Consultation des plus hauts et plus bas annuels directement sur le graphique.
- Bouton de retour vers le module Actions.

Architecture commune des fiches graphiques

Les fiches graphiques utilisent une architecture JavaScript harmonisée.

Le fichier central "actions.js" est chargé directement dans chaque fiche.

Les paramètres communs sont accessibles via les variables globales :

- "ACTIONS_CSV_URL"
- "ACTIONS_ATH"
- "ACTIONS_ATL"

Chaque fiche définit son propre ISIN et sa clé de configuration.

Fonctionnement

1. Chargement des références ATH et ATL depuis le fichier central.
2. Vérification des références avant le chargement du cours.
3. Recherche du cours dans Google Sheets à partir de l'ISIN.
4. Lecture du cours local et du cours converti en euros.
5. Calcul des distances à l'ATH et à l'ATL dans la devise locale.
6. Affichage du cours en euros et des références sur les éléments prévus.
7. Gestion des erreurs et des données temporairement indisponibles.
8. Relances automatiques toutes les deux secondes pendant 30 secondes maximum.

Le chargement des informations communes reste indépendant des données propres à chaque société.

Cette architecture évite la duplication des paramètres et facilite la maintenance des fiches graphiques.

ℹ️ Informations sur les données des fiches

Les fiches individuelles ETF et Actions partagent les mêmes principes :

- Google Sheets fournit les cours actuels à partir de l'ISIN.
- Les références ATH et ATL sont définies dans les fichiers JavaScript centraux.
- Les distances aux références configurées sont calculées automatiquement.
- TradingView fournit les graphiques historiques.

Les cotations des graphiques peuvent présenter un léger décalage par rapport aux cours utilisés dans les tableaux, selon le marché de cotation et les conditions de diffusion.

🧭 Philosophie du module Actions

Le panier Actions constitue une poche opportuniste.

L'objectif est de profiter des fortes corrections que les récessions peuvent offrir, puis de réinjecter progressivement les bénéfices réalisés dans l'ETF Monde.

Les actions représentent une étape opportuniste.

L'ETF Monde représente la destination à long terme.

---

🎛️ 10. Interactions et ergonomie

Le dashboard est conçu pour une utilisation sur ordinateur, tablette et smartphone.

Navigation et affichage

- Interface responsive.
- Mode Focus.
- Actualisation manuelle.
- Navigation multi-pages.
- Boutons de retour entre les modules.
- Navigation directe vers les fiches et graphiques ETF et Actions.
- Info-bulles au survol des cellules de navigation.

Interactions graphiques

- Donuts interactifs.
- Animations des répartitions.
- Graphiques tactiles.
- Agrandissement plein écran.
- Tooltips détaillés.
- Marqueurs des achats sur le graphique.

Lecture des données

- Mise en évidence des performances positives et négatives.
- Affichage des cours locaux lorsque nécessaire.
- Info-bulles ATH contextuelles sur les métaux précieux.
- Affichage discret de la valeur ATH à proximité de la cellule D.ATH.
- Disparition automatique après 2,5 secondes.
- Interaction tactile sans déclencher la navigation du tableau.

---

🏗️ 11. Architecture technique et organisation des fichiers

Sources de données

Source| Utilisation
"data.js"| Quantités, capitaux investis et portefeuille
"achats.js"| Historique des achats et marqueurs
Google Sheets| Historique, ETF, BPGDM, Score, Momentum et Actions
Gold API| Prix XAU / XAG
ExchangeRate API| Conversion USD vers EUR
TwelveData| Prix ETF via proxy serveur
TradingView| Graphiques historiques ETF et Actions
localStorage| Cache des données

Fichiers principaux

Dashboard principal

- "index.html" : dashboard principal et logique de calcul.
- "data.js" : données patrimoniales et références ATH des métaux.
- "achats.js" : historique des achats.
- "couleurs.css" : centralisation des couleurs.
- "style.css" : interface et présentation.
- "boussole.html" : module Boussole.

Module ETF

- "ETF/etf.js" : référentiel, paramètres, références ATH / ATL, lecture CSV et actualisation du tableau.
- "ETF/etf-monde-spyy.html"
- "ETF/etf-monde.html"
- "ETF/etf-or.html"
- "ETF/etf-argent.html"
- "ETF/etf-seniors.html"
- "ETF/etf-juniors.html"
- "ETF/etf-petrole.html"

Module Actions

- "actions/actions.html" : tableau de suivi des sept sociétés.
- "actions/actions.js" : référentiel, lecture des données, calculs et actualisation.
- "actions/actions.css" : présentation du module.
- "actions/README.md" : documentation du module.

Fiches individuelles Actions

- "actions/nvidia.html"
- "actions/totalenergies.html"
- "actions/bae.html"
- "actions/roche.html"
- "actions/asml.html"
- "actions/mastercard.html"
- "actions/grsl.html"

Graphiques TradingView Actions

- "actions/cours-nvidia.html"
- "actions/cours-totalenergies.html"
- "actions/cours-bae.html"
- "actions/cours-roche.html"
- "actions/asml-cours.html"
- "actions/cours-mastercard.html"
- "actions/cours-grsl.html"

Infrastructure

- "api/etf-prices.js" : proxy de récupération des prix ETF.
- "sw.js" : service worker.
- "manifest.json" : configuration PWA.
- "birthday.js" : script complémentaire.

Bibliothèques et technologies

- Chart.js : graphiques.
- JavaScript natif : calculs et interactions.
- HTML : structure des pages.
- CSS : présentation, animations et donuts.
- TradingView : graphiques financiers intégrés.
- Google Sheets : stockage et alimentation des données.
- Vercel : hébergement et proxy serveur.

---

🔐 12. Sécurité API

Les prix ETF de secours passent par un endpoint serveur :

"/api/etf-prices"

La clé TwelveData est stockée dans une variable d'environnement :

"TWELVEDATA_API_KEY"

Configuration Vercel

1. Ajouter la variable d'environnement.
2. Déployer le projet.
3. Vérifier le fonctionnement du proxy.

⚠️ La clé API ne doit jamais être placée directement dans "index.html", "data.js" ou dans un fichier JavaScript public.

---

🛟 13. Résilience et gestion du cache

Le dashboard utilise plusieurs mécanismes pour limiter les interruptions et conserver une continuité d'affichage.

Historique Google Sheets

- Cache localStorage.
- Durée de validité : 5 minutes.
- Utilisation des données en cache en cas d'indisponibilité de la source.

Prix ETF

- Cache localStorage.
- Durée de validité : 30 minutes.
- Priorité aux données Google Sheets.
- Secours via le proxy TwelveData.
- Valeurs de secours pour certains prix lorsque les données API sont invalides.

Chargement du dashboard

- Récupération parallèle des données historiques et des cours des métaux.
- Gestion des erreurs.
- Indicateur visuel de chargement.
- Actualisation manuelle.
- Protection contre les appels simultanés à "init()".

Modules ETF et Actions

Les scripts de gestion des tableaux partagent des principes de sécurisation :

- Vérification de l'existence des éléments HTML avant toute manipulation.
- Initialisation adaptée à l'état de chargement du DOM.
- Chargement uniquement lorsque le tableau concerné est présent.
- Construction des URL CSV avec paramètre anti-cache.
- Requêtes sans cache navigateur avec "cache: "no-store"".
- Gestion des erreurs HTTP et réseau.
- Relances automatiques lorsque les données sont indisponibles.

Modules ETF et Actions

- Relances toutes les deux secondes.
- Durée maximale de 30 secondes.
- Gestion des cours momentanément indisponibles.

Fiches graphiques Actions

- Références communes centralisées dans "actions.js".
- Chargement indépendant des données de chaque société.
- Réutilisation des paramètres ATH / ATL.
- Gestion des nouvelles tentatives sans recharger inutilement le fichier central.

L'objectif est de maintenir une continuité d'affichage tout en limitant les dépendances aux services externes.

---

📱 14. Progressive Web App (PWA)

Le dashboard intègre les éléments nécessaires à une utilisation proche d'une application mobile :

- "manifest.json".
- "sw.js".
- Icône dédiée.
- Couleur de thème dynamique.
- Enregistrement du service worker.

Cette architecture permet une expérience adaptée aux appareils mobiles.

---

⚙️ 15. Optimisations techniques

Le projet intègre plusieurs optimisations destinées à faciliter son utilisation et sa maintenance :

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
- Navigation directe vers les fiches et graphiques.
- Paramètres centralisés dans les fichiers JavaScript dédiés.
- Initialisation sécurisée des scripts selon les éléments présents dans chaque page.
- Gestion des relances automatiques.
- Harmonisation des fiches graphiques Actions.

---

🎨 16. Gestion des couleurs

Les couleurs sont centralisées dans "couleurs.css".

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
- Graphiques et tooltips.
- BPGDM.

Cette centralisation garantit une cohérence visuelle entre les donuts, les légendes, les indicateurs, les tableaux et les graphiques.

---

🚀 17. Évolutions possibles

Pistes d'amélioration envisagées :

- 📩 Alertes automatiques.
- 📸 Snapshots partageables.
- 🔄 Sources de données complémentaires.
- 📊 Historique enrichi.
- 📱 Optimisation mobile supplémentaire.
- 📈 Analyse avancée des performances.
- 📊 Suivi comparatif des différentes stratégies.

---

🎯 Philosophie du dashboard

Ce dashboard est une boussole patrimoniale personnelle.

Il ne s'agit pas simplement de consulter des cours, mais de comprendre la structure du patrimoine et les cycles de marché.

Les quatre principes

📍 Lire.

🧭 Comprendre.

⚖️ Ajuster.

🧠 Anticiper.

Principe fondamental

Indicateur| Rôle
Ratio Or / Argent| Structure
BPGDM| Timing
Score| Contexte de marché
Momentum| Direction et pression

Objectif : ne pas subir le marché, mais s'y positionner avec cohérence.

---

📝 Notes de fonctionnement

Quelques règles essentielles de lecture du dashboard :

- Total global : métaux valorisés en temps réel + ETF valorisés selon les dernières clôtures disponibles.
- Argent physique : coefficient de revente de 0,965.
- ETF : Google Sheets prioritaire, proxy TwelveData en secours.
- BPGDM : valeur live avec historique de secours.
- Score et Momentum : données Google Sheets.
- Donuts Métaux : valorisation live.
- Donuts ETF : valorisation selon les prix de référence disponibles.
- Graphique patrimonial : historique Google Sheets.
- Performances : comparaison de la valorisation actuelle avec le capital d'achat enregistré.
- Ratio Or / Argent : calcul dynamique en euros.
- Boussole : transmission du ratio par URL.
- Actions : cours, performances et distances ATH alimentés par Google Sheets.
- ETF : cours actuels et références ATH / ATL alimentés par les sources du portefeuille.
- Graphiques ETF et Actions : historiques TradingView.
- "ETF/etf.js" : gestion centralisée du tableau ETF.
- "actions/actions.js" : gestion centralisée du tableau Actions.
- Fiches graphiques Actions : architecture harmonisée avec références centralisées.
- Métaux physiques : info-bulle ATH contextuelle sur la colonne D.ATH.

---

📌 Informations sur le projet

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