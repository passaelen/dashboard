
// ============================================
// ACTIONS - PORTEFEUILLE
// Source : Google Sheets / onglet Actions
// ============================================

const ACTIONS_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQQqy9DRNPqKY59Ka56rNkWGwYfd7XqKiGh6YJxudczufOx7ZOW6SzlTObz4DLG4t6AK9qmBfn6Tl78/pub?gid=854397203&single=true&output=csv";

// ATH exprimés dans la devise du cours local sur Boléro 1 an
const ACTIONS_ATH = {
  TTE: 85.94,
  BAE: 2360.00,
  RO: 424.00,
  ASML: 1741.00,
  MA: 681.99,
  GRSL: 0.75,
  NVDA : 243.37
};

// ATL exprimés dans la devise du cours local sur Boléro 1 an
const ACTIONS_ATL = {
  TTE: 53.29,
  BAE: 1622.00,
  RO: 301.20,
  ASML: 866.40,
  MA: 464.52,
  GRSL: 0.162,
  NVDA : 124.50
};



// Devises locales à afficher dans les info-bulles
const ACTIONS_DEVISES = {
  BAE: { devise: "GBp", decimales: 2 },
  RO: { devise: "CHF", decimales: 2 },
  MA: { devise: "USD", decimales: 2 },
  GRSL: { devise: "CAD", decimales: 4 },
  NVDA: { devise: "USD", decimales: 2 }
};

// Référentiel des 7 actions
const ACTIONS_CONFIG = [
  { isin: "US67066G1040", ticker: "NVDA", name: "Nvidia Corp." },
  { isin: "NL0010273215", ticker: "ASML", name: "ASML" },
  { isin: "FR0000120271", ticker: "TTE", name: "Tot. Energ." },
  { isin: "GB0002634946", ticker: "BAE", name: "BAE Sys." },
  { isin: "CH0012032113", ticker: "RO", name: "Roche" },
  { isin: "US57636Q1040", ticker: "MA", name: "Mastercard" },
  { isin: "CA36258E1025", ticker: "GRSL", name: "GR.Sil.Min." }
  
  
];

// Pages descriptives des actions
const ACTIONS_PAGES = {
  TTE: "totalenergies.html",
  BAE: "bae.html",
  RO: "roche.html",
  ASML: "asml.html",
  MA: "mastercard.html",
  GRSL: "grsl.html",
  NVDA: "nvidia.html"
};

// Pages graphiques des actions
const ACTIONS_GRAPHIQUES = {
  TTE: "cours-totalenergies.html",
  BAE: "cours-bae.html",
  RO: "cours-roche.html",
  ASML: "asml-cours.html",
  MA: "cours-mastercard.html",
  GRSL: "cours-grsl.html",
  NVDA: "cours-nvidia.html"
};

// Gestion de l'attente des 7 actions
let actionsRetryTimer = null;
let actionsRetryStart = null;

const ACTIONS_RETRY_INTERVAL = 2000;
const ACTIONS_RETRY_MAX = 30000;


// --------------------------------------------
// Navigation vers une fiche action
// --------------------------------------------

function goToActionPage(element, page) {
  if (!page) return;

  window.location.href = "actions/" + page;
}


// --------------------------------------------
// Lecture CSV : séparateur virgule
// Gestion des champs entre guillemets
// --------------------------------------------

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


// --------------------------------------------
// Conversion des nombres au format belge
// --------------------------------------------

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


// --------------------------------------------
// Info-bulle : cours dans la devise locale
// --------------------------------------------

function obtenirInfoSpot(ticker, spotLocal) {
  const config = ACTIONS_DEVISES[ticker];

  if (!config || spotLocal == null) return "";

  return formatNombre(spotLocal, config.decimales)
    + " " + config.devise;
}


// --------------------------------------------
// Calcul de la distance à l'ATH
// --------------------------------------------

function calculDistanceATH(spot, ath) {
  if (spot == null || ath == null || ath <= 0) return null;

  return ((spot / ath) - 1) * 100;
}


// --------------------------------------------
// Affichage et actualisation du tableau
// --------------------------------------------

async function chargerActions() {
  const tbody = document.getElementById("actions-body");
  const totalElement = document.getElementById("actions-total");
  const updateElement = document.getElementById("actions-update");

  if (!tbody) {
    console.error("Élément actions-body introuvable.");
    return;
  }

  if (actionsRetryTimer) {
    clearTimeout(actionsRetryTimer);
    actionsRetryTimer = null;
  }

  if (actionsRetryStart === null) {
    actionsRetryStart = Date.now();
  }

  let attenteActions = false;

  try {
    const response = await fetch(
      ACTIONS_CSV_URL + "&t=" + Date.now(),
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("Erreur HTTP " + response.status);
    }

    const csvText = await response.text();
    const rows = parseCSVActions(csvText);

    // Recherche des lignes par ISIN
    const lignes = new Map();

    rows.forEach(row => {
      const isin = row[1];

      if (isin) {
        lignes.set(isin.trim(), row);
      }
    });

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

      // Lien vers la fiche descriptive
      const page = ACTIONS_PAGES[action.ticker];

      const celluleTicker = `
        <td
          class="action-link"
          onclick="goToActionPage(this, '${page}')"
          tabindex="0"
          role="link"
          onkeydown="if(event.key === 'Enter' || event.key === ' ') { event.preventDefault(); goToActionPage(this, '${page}'); }"
          title="Voir la fiche ${action.ticker}"
        >
          ${action.name}
        </td>
      `;

      // Vérification individuelle de chaque action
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

      // Valorisation du portefeuille
      totalPortefeuille += valeur ?? 0;

      // Calcul de la distance ATH avec le cours local
      const ath = ACTIONS_ATH[action.ticker];
      const distanceATH = calculDistanceATH(spotLocal, ath);

      const classeBenefice =
        benefice > 0 ? "positive" :
        benefice < 0 ? "negative" : "";

      const classePerformance =
        performance > 0 ? "positive" :
        performance < 0 ? "negative" : "";

      const classeATH =
        distanceATH > 0 ? "positive" :
        distanceATH < 0 ? "negative" : "";

      // Lien vers le graphique TradingView
      const pageGraphique = ACTIONS_GRAPHIQUES[action.ticker];

      const celluleATH = `
        <td
          class="action-link ${classeATH}"
          onclick="goToActionPage(this, '${pageGraphique}')"
          tabindex="0"
          role="link"
          onkeydown="if(event.key === 'Enter' || event.key === ' ') { event.preventDefault(); goToActionPage(this, '${pageGraphique}'); }"
          title="Voir le graphique ${action.ticker}"
        >${formatPourcentage(distanceATH)}</td>
      `;

      // GRSL : trois décimales en euros
      const affichageSpot = action.ticker === "GRSL"
        ? formatNombre(spotEuro, 3) + " €"
        : formatEuro(spotEuro);

      // Info-bulle pour les devises étrangères
      const infoSpot = obtenirInfoSpot(action.ticker, spotLocal);

      const attributInfoSpot = infoSpot
        ? `class="spot-tooltip"
           tabindex="0"
           data-tooltip="${infoSpot}"
           aria-label="Cours dans la devise locale : ${infoSpot}"`
        : "";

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

    // Affichage du tableau
    tbody.innerHTML = html;

    if (totalElement) {
      totalElement.textContent = formatEuro(totalPortefeuille);
    }

    // Recherche de la date de mise à jour
    const dateRow = rows.find(row =>
      row[0] && row[0].includes("Dernière mise à jour")
    );

    if (updateElement) {
      updateElement.textContent = dateRow
        ? dateRow[0].replace(/^.*Dernière mise à jour\s*:\s*/, "")
        : "Date non disponible";
    }

    // Nouvelle tentative si une ou plusieurs actions attendent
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
        updateElement.textContent = "Erreur de chargement des données";
      }

      actionsRetryStart = null;
    }
  }
}


// --------------------------------------------
// Lancement
// --------------------------------------------

document.addEventListener("DOMContentLoaded", chargerActions);
