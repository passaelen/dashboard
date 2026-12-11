
// ============================================
// ACTIONS - PORTEFEUILLE
// Source : Google Sheets / onglet Actions
// ============================================

const ACTIONS_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQQqy9DRNPqKY59Ka56rNkWGwYfd7XqKiGh6YJxudczufOx7ZOW6SzlTObz4DLG4t6AK9qmBfn6Tl78/pub?gid=854397203&single=true&output=csv";


// ============================================
// RÉFÉRENCES ATH
// Devise locale du cours sur Boléro
// ============================================

const ACTIONS_ATH = {
  TTE: 85.94,
  BAE: 2360.00,
  RO: 427.60,
  ASML: 1741.00,
  MA: 682.16,
  GRSL: 0.75,
  NVDA: 243.37
};


// ============================================
// RÉFÉRENCES ATL
// Devise locale du cours sur Boléro
// ============================================

const ACTIONS_ATL = {
  TTE: 53.29,
  BAE: 1638.00,
  RO: 301.20,
  ASML: 866.40,
  MA: 464.52,
  GRSL: 0.162,
  NVDA: 123.88
};


// ============================================
// DEVISES LOCALES
// Utilisées dans les info-bulles
// ============================================

const ACTIONS_DEVISES = {
  BAE: { devise: "GBp", decimales: 2 },
  RO: { devise: "CHF", decimales: 2 },
  MA: { devise: "USD", decimales: 2 },
  GRSL: { devise: "CAD", decimales: 4 },
  NVDA: { devise: "USD", decimales: 2 }
};


// ============================================
// RÉFÉRENTIEL DES 7 ACTIONS
// ============================================

const ACTIONS_CONFIG = [
  { isin: "US67066G1040", ticker: "NVDA", name: "Nvidia Corp." },
  { isin: "NL0010273215", ticker: "ASML", name: "ASML" },
  { isin: "FR0000120271", ticker: "TTE", name: "Tot. Energ." },
  { isin: "GB0002634946", ticker: "BAE", name: "BAE Sys." },
  { isin: "CH0012032113", ticker: "RO", name: "Roche" },
  { isin: "US57636Q1040", ticker: "MA", name: "Mastercard" },
  { isin: "CA36258E1025", ticker: "GRSL", name: "GR.Sil.Min." }
];


// ============================================
// PAGES DESCRIPTIVES
// ============================================

const ACTIONS_PAGES = {
  TTE: "totalenergies.html",
  BAE: "bae.html",
  RO: "roche.html",
  ASML: "asml.html",
  MA: "mastercard.html",
  GRSL: "grsl.html",
  NVDA: "nvidia.html"
};


// ============================================
// PAGES GRAPHIQUES
// ============================================

const ACTIONS_GRAPHIQUES = {
  TTE: "cours-totalenergies.html",
  BAE: "cours-bae.html",
  RO: "cours-roche.html",
  ASML: "asml-cours.html",
  MA: "cours-mastercard.html",
  GRSL: "cours-grsl.html",
  NVDA: "cours-nvidia.html"
};


// ============================================
// GESTION DES TENTATIVES DE CHARGEMENT
// ============================================

let actionsRetryTimer = null;
let actionsRetryStart = null;

const ACTIONS_RETRY_INTERVAL = 2000;
const ACTIONS_RETRY_MAX = 30000;


// ============================================
// NAVIGATION VERS UNE FICHE ACTION
// ============================================

function goToActionPage(element, page) {
  if (!page) return;

  window.location.href = "actions/" + page;
}


// ============================================
// LECTURE CSV
// Séparateur virgule
// Gestion des champs entre guillemets
// ============================================

function parseCSVActions(text) {
  const rows = [];
  let row = [];
  let field = "";
  let insideQuotes = false;

  // Suppression du BOM éventuel
  text = text.replace(/^\uFEFF/, "");

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];

    if (char === '"' && insideQuotes && next === '"') {
      field += '"';
      i++;

    } else if (char === '"') {
      insideQuotes = !insideQuotes;

    } else if (char === "," && !insideQuotes) {
      row.push(field.trim());
      field = "";

    } else if (
      (char === "\n" || char === "\r") &&
      !insideQuotes
    ) {
      if (char === "\r" && next === "\n") i++;

      row.push(field.trim());

      if (row.some(cell => cell !== "")) {
        rows.push(row);
      }

      row = [];
      field = "";

    } else {
      field += char;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field.trim());

    if (row.some(cell => cell !== "")) {
      rows.push(row);
    }
  }

  return rows;
}


// ============================================
// CONVERSION DES NOMBRES
// Format belge
// ============================================

function nombreAction(value) {
  if (value == null || value === "") return null;

  const cleaned = String(value)
    .replace(/\u202f/g, "")
    .replace(/\u00a0/g, "")
    .replace(/\s/g, "")
    .replace(/[^\d,.-]/g, "")
    .replace(",", ".");

  if (cleaned === "") return null;

  const number = Number(cleaned);

  return Number.isFinite(number) ? number : null;
}


// ============================================
// FORMATAGE DES NOMBRES
// ============================================

function formatNombre(value, decimals = 2) {
  if (value == null) return "—";

  return new Intl.NumberFormat("fr-BE", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
}


function formatEuro(value) {
  if (value == null) return "—";

  return formatNombre(value, 2) + " €";
}


function formatPourcentage(value) {
  if (value == null) return "—";

  return formatNombre(value, 2) + " %";
}


// ============================================
// INFO-BULLE
// Cours dans la devise locale
// ============================================

function obtenirInfoSpot(ticker, spotLocal) {
  const config = ACTIONS_DEVISES[ticker];

  if (!config || spotLocal == null) return "";

  return formatNombre(spotLocal, config.decimales)
    + " " + config.devise;
}


// ============================================
// CALCUL DE LA DISTANCE À L'ATH
// ============================================

function calculDistanceATH(spot, ath) {
  if (spot == null || ath == null || ath <= 0) return null;

  return ((spot / ath) - 1) * 100;
}


// ============================================
// CHARGEMENT DU TABLEAU DES ACTIONS
// ============================================

async function chargerActions() {

  // Sécurité : cette fonction ne concerne
  // que la page qui contient le tableau des actions.

  const tbody = document.getElementById("actions-body");

  if (!tbody) {
    return;
  }

  const totalElement = document.getElementById("actions-total");
  const updateElement = document.getElementById("actions-update");

  if (actionsRetryTimer) {
    clearTimeout(actionsRetryTimer);
    actionsRetryTimer = null;
  }

  if (actionsRetryStart === null) {
    actionsRetryStart = Date.now();
  }

  let attenteActions = false;

  try {

    // Récupération du CSV
    const separator = ACTIONS_CSV_URL.includes("?") ? "&" : "?";

    const response = await fetch(
      ACTIONS_CSV_URL + separator + "t=" + Date.now(),
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("Erreur HTTP " + response.status);
    }

    const csvText = await response.text();
    const rows = parseCSVActions(csvText);


    // ========================================
    // RECHERCHE DES LIGNES PAR ISIN
    // ========================================

    const lignes = new Map();

    rows.forEach(row => {
      const isin = row[1];

      if (isin) {
        lignes.set(isin.trim(), row);
      }
    });


    // ========================================
    // CONSTRUCTION DU TABLEAU
    // ========================================

    let totalPortefeuille = 0;
    let html = "";

    ACTIONS_CONFIG.forEach(action => {

      const row = lignes.get(action.isin);

      // Lecture des données disponibles
      const parts = row ? nombreAction(row[2]) : null;
      const spotLocal = row ? nombreAction(row[3]) : null;
      const spotEuro = row ? nombreAction(row[4]) : null;
      const benefice = row ? nombreAction(row[5]) : null;
      const valeur = row ? nombreAction(row[7]) : null;
      const performance = row ? nombreAction(row[8]) : null;


      // ======================================
      // LIEN VERS LA FICHE DESCRIPTIVE
      // ======================================

      const page = ACTIONS_PAGES[action.ticker];

      const celluleTicker = `
        <td
          class="action-link action-hint"
          onclick="goToActionPage(this, '${page}')"
          tabindex="0"
          role="link"
          onkeydown="if(event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            goToActionPage(this, '${page}');
          }"
          title="Voir la fiche ${action.ticker}"
        >
          ${action.name}
        </td>
      `;


      // ======================================
      // VÉRIFICATION DES DONNÉES
      // ======================================

      if (!row || spotLocal == null || spotEuro == null) {

        attenteActions = true;

        totalPortefeuille += valeur ?? 0;

        console.warn("Cours en attente :", action.ticker, row);

        html += `
          <tr>
            ${celluleTicker}
            <td>${formatNombre(parts, 0)}</td>
            <td>⏳</td>
            <td>—</td>
            <td>—</td>
            <td>—</td>
          </tr>
        `;

        return;
      }


      // ======================================
      // VALORISATION DU PORTEFEUILLE
      // ======================================

      totalPortefeuille += valeur ?? 0;


      // ======================================
      // CALCUL DE LA DISTANCE ATH
      // Cours local / ATH dans la devise locale
      // ======================================

      const ath = ACTIONS_ATH[action.ticker];

      const distanceATH = calculDistanceATH(
        spotLocal,
        ath
      );


      // ======================================
      // COULEURS DES PERFORMANCES
      // ======================================

      const classeBenefice =
        benefice > 0 ? "positive" :
        benefice < 0 ? "negative" : "";

      const classePerformance =
        performance > 0 ? "positive" :
        performance < 0 ? "negative" : "";

      const classeATH =
        distanceATH > 0 ? "positive" :
        distanceATH < 0 ? "negative" : "";


      // ======================================
      // LIEN VERS LE GRAPHIQUE
      // ======================================

      const pageGraphique = ACTIONS_GRAPHIQUES[action.ticker];

      const celluleATH = `
        <td
          class="action-link action-hint ${classeATH}"
          onclick="goToActionPage(this, '${pageGraphique}')"
          tabindex="0"
          role="link"
          onkeydown="if(event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            goToActionPage(this, '${pageGraphique}');
          }"
          title="Voir le graphique ${action.ticker}"
        >${formatPourcentage(distanceATH)}</td>
      `;


      // ======================================
      // AFFICHAGE DU COURS EN EUROS
      // GRSL : trois décimales
      // Autres actions : deux décimales
      // ======================================

      const affichageSpot = action.ticker === "GRSL"
        ? formatNombre(spotEuro, 3) + " €"
        : formatEuro(spotEuro);


      // ======================================
      // INFO-BULLE : COURS LOCAL
      // ======================================

      const infoSpot = obtenirInfoSpot(
        action.ticker,
        spotLocal
      );

      const attributInfoSpot = infoSpot
        ? `class="spot-tooltip"
           tabindex="0"
           data-tooltip="${infoSpot}"
           aria-label="Cours dans la devise locale : ${infoSpot}"`
        : "";


      // ======================================
      // CONSTRUCTION DE LA LIGNE
      // ======================================

      html += `
        <tr>
          ${celluleTicker}
          <td>${formatNombre(parts, 0)}</td>
          <td ${attributInfoSpot}>${affichageSpot}</td>
          <td class="${classeBenefice}">${formatEuro(benefice)}</td>
          <td class="${classePerformance}">${formatPourcentage(performance)}</td>
          ${celluleATH}
        </tr>
      `;

    });


    // ========================================
    // AFFICHAGE DU TABLEAU
    // ========================================

    tbody.innerHTML = html;

    if (totalElement) {
      totalElement.textContent = formatEuro(totalPortefeuille);
    }


    // ========================================
    // DATE DE MISE À JOUR
    // ========================================

    const dateRow = rows.find(row =>
      row[0] && row[0].includes("Dernière mise à jour")
    );

    if (updateElement) {
      updateElement.textContent = dateRow
        ? dateRow[0].replace(/^.*Dernière mise à jour\s*:\s*/, "")
        : "Date non disponible";
    }


    // ========================================
    // GESTION DES DONNÉES EN ATTENTE
    // ========================================

    if (attenteActions) {

      if (Date.now() - actionsRetryStart < ACTIONS_RETRY_MAX) {

        actionsRetryTimer = setTimeout(
          chargerActions,
          ACTIONS_RETRY_INTERVAL
        );

      } else {

        console.warn(
          "Certaines actions sont toujours indisponibles après 30 secondes."
        );

        actionsRetryStart = null;
      }

    } else {

      // Les sept actions sont disponibles
      actionsRetryStart = null;
    }

  } catch (error) {

    console.error("Chargement des actions impossible :", error);

    if (Date.now() - actionsRetryStart < ACTIONS_RETRY_MAX) {

      actionsRetryTimer = setTimeout(
        chargerActions,
        ACTIONS_RETRY_INTERVAL
      );

    } else {

      if (updateElement) {
        updateElement.textContent =
          "Erreur de chargement des données";
      }

      actionsRetryStart = null;
    }
  }
}


// ============================================
// INITIALISATION SÉCURISÉE
// ============================================

function initialiserActions() {

  // Le tableau n'existe pas sur les fiches graphiques.
  // Dans ce cas, actions.js fournit uniquement
  // ses constantes et ses fonctions communes.

  if (!document.getElementById("actions-body")) {
    return;
  }

  chargerActions();
}


// ============================================
// LANCEMENT
// Compatible avec les différents moments
// de chargement du document
// ============================================

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initialiserActions
  );

} else {

  initialiserActions();

}
