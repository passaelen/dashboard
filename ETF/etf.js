
// ============================================
// ETF - PORTEFEUILLE
// Source : Google Sheets / onglet ETF
// ============================================

const ETF_COURS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQQqy9DRNPqKY59Ka56rNkWGwYfd7XqKiGh6YJxudczufOx7ZOW6SzlTObz4DLG4t6AK9qmBfn6Tl78/pub?output=csv";


// ============================================
// ATH exprimés dans la devise du cours local
// ============================================

const ETF_ATH = {
  monde_ACWE: 296.22,
  monde_VWCE: 173.96,
  or_WGLD: 460.78,
  argent_WSLV: 101.31,
  seniors_G2X: 116.30,
  juniors_G2XJ: 127.24,
  petrole_OLJD: 84.05
};

const ETF_ATL = {
  monde_ACWE: 238.69,
  monde_VWCE: 140.52,
  or_WGLD: 311.10,
  argent_WSLV: 34.80,
  seniors_G2X: 69.09,
  juniors_G2XJ: 67.18,
  petrole_OLJD: 30.59
};


// --------------------------------------------
// Devises locales
// --------------------------------------------

const ETF_DEVISES = {
  monde_ACWE: { devise: "EUR", decimales: 2 },
  monde_VWCE: { devise: "EUR", decimales: 2 },
  or_WGLD: { devise: "EUR", decimales: 2 },
  argent_WSLV: { devise: "EUR", decimales: 4 },
  seniors_G2X: { devise: "EUR", decimales: 2 },
  juniors_G2XJ: { devise: "EUR", decimales: 2 },
  petrole_OLJD: { devise: "EUR", decimales: 2 }
};


// --------------------------------------------
// Référentiel des ETF
// --------------------------------------------

const ETF_CONFIG = [
  { isin: "IE00B44Z5B48", ticker: "ACWE", name: "ACWE", key: "monde_ACWE" },
  { isin: "IE00BK5BQT80", ticker: "VWCE", name: "VWCE", key: "monde_VWCE" },
  { isin: "JE00BN2CJ301", ticker: "WGLD", name: "Or", key: "or_WGLD" },
  { isin: "JE00BQRFDY49", ticker: "WSLV", name: "Argent", key: "argent_WSLV" },
  { isin: "IE00BQQP9F84", ticker: "G2X", name: "Seniors", key: "seniors_G2X" },
  { isin: "IE00BQQP9G91", ticker: "G2XJ", name: "Juniors", key: "juniors_G2XJ" },
  { isin: "IE00BVFZGD11", ticker: "OLJD", name: "Pétrole", key: "petrole_OLJD" }
];


// --------------------------------------------
// Pages descriptives des ETF
// --------------------------------------------

const ETF_PAGES = {
  ACWE: "etf-monde-spyy.html",
  VWCE: "etf-monde.html",
  WGLD: "etf-or.html",
  WSLV: "etf-argent.html",
  G2X: "etf-seniors.html",
  G2XJ: "etf-juniors.html",
  OLJD: "etf-petrole.html"
};


// --------------------------------------------
// Gestion des nouvelles tentatives
// --------------------------------------------

let etfRetryTimer = null;
let etfRetryStart = null;

const ETF_RETRY_INTERVAL = 2000;
const ETF_RETRY_MAX = 30000;


// --------------------------------------------
// Navigation vers une fiche ETF
// --------------------------------------------

function goToETFPage(element, page) {
  if (!page) return;

  window.location.href = "ETF/" + page;
}


// --------------------------------------------
// Lecture CSV : séparateur virgule
// Gestion des champs entre guillemets
// --------------------------------------------

function parseCSVETF(text) {
  const rows = [];
  let row = [];
  let field = "";
  let insideQuotes = false;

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

function nombreETF(value) {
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

function formatNombreETF(value, decimals = 2) {
  if (value == null) return "—";

  return new Intl.NumberFormat("fr-BE", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
}

function formatEuroETF(value) {
  if (value == null) return "—";

  return formatNombreETF(value, 2) + " €";
}

function formatPourcentageETF(value) {
  if (value == null) return "—";

  return formatNombreETF(value, 2) + " %";
}


// --------------------------------------------
// Info-bulle : cours dans la devise locale
// --------------------------------------------

function obtenirInfoSpotETF(etf, spotLocal) {
  const config = ETF_DEVISES[etf.key];

  if (!config || spotLocal == null) return "";

  return formatNombreETF(spotLocal, config.decimales)
    + " " + config.devise;
}


// --------------------------------------------
// Calcul de la distance à l'ATH
// --------------------------------------------

function calculDistanceATHETF(spot, ath) {
  if (spot == null || ath == null || ath <= 0) return null;

  return ((spot / ath) - 1) * 100;
}


// --------------------------------------------
// Affichage et actualisation du tableau
// --------------------------------------------

async function chargerETF() {
  const tbody = document.getElementById("etf-body");
  const totalElement = document.getElementById("etf-total");
  const updateElement = document.getElementById("etf-update");

  // Sécurité : le tableau n'existe pas sur cette page
  if (!tbody) {
    return;
  }

  if (etfRetryTimer) {
    clearTimeout(etfRetryTimer);
    etfRetryTimer = null;
  }

  if (etfRetryStart === null) {
    etfRetryStart = Date.now();
  }

  let attenteETF = false;

  try {
    // Construction correcte de l'URL CSV
    const separator = ETF_COURS_CSV_URL.includes("?") ? "&" : "?";

    const response = await fetch(
      ETF_COURS_CSV_URL + separator + "t=" + Date.now(),
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("Erreur HTTP " + response.status);
    }

    const csvText = await response.text();
    const rows = parseCSVETF(csvText);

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

    ETF_CONFIG.forEach(etf => {
      const row = lignes.get(etf.isin);

      // Lecture des données disponibles
      const parts = row ? nombreETF(row[2]) : null;
      const spotLocal = row ? nombreETF(row[3]) : null;
      const spotEuro = row ? nombreETF(row[4]) : null;
      const benefice = row ? nombreETF(row[5]) : null;
      const valeur = row ? nombreETF(row[7]) : null;
      const performance = row ? nombreETF(row[8]) : null;

      // Lien vers la fiche descriptive
      const page = ETF_PAGES[etf.ticker];

      const celluleTicker = `
        <td
          class="etf-link"
          onclick="goToETFPage(this, '${page}')"
          tabindex="0"
          role="link"
          onkeydown="if(event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            goToETFPage(this, '${page}');
          }"
          title="Voir la fiche ${etf.ticker}"
        >
          ${etf.name}
        </td>
      `;

      // Vérification individuelle de chaque ETF
      if (!row || spotLocal == null || spotEuro == null) {
        attenteETF = true;

        totalPortefeuille += valeur ?? 0;

        console.warn("Cours ETF en attente :", etf.ticker, row);

        html += `
          <tr>
            ${celluleTicker}
            <td>${formatNombreETF(parts, 0)}</td>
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
      const ath = ETF_ATH[etf.key];
      const distanceATH = calculDistanceATHETF(spotLocal, ath);

      const classeBenefice =
        benefice > 0 ? "positive" :
        benefice < 0 ? "negative" : "";

      const classePerformance =
        performance > 0 ? "positive" :
        performance < 0 ? "negative" : "";

      const classeATH =
        distanceATH > 0 ? "positive" :
        distanceATH < 0 ? "negative" : "";

      // Cellule distance ATH
      const celluleATH = `
        <td class="${classeATH}">
          ${formatPourcentageETF(distanceATH)}
        </td>
      `;

      // Affichage du cours en euros
      const affichageSpot = formatEuroETF(spotEuro);

      // Info-bulle pour le cours local
      const infoSpot = obtenirInfoSpotETF(etf, spotLocal);

      const attributInfoSpot = infoSpot
        ? `class="spot-tooltip"
           tabindex="0"
           data-tooltip="${infoSpot}"
           aria-label="Cours dans la devise locale : ${infoSpot}"`
        : "";

      html += `
        <tr>
          ${celluleTicker}
          <td>${formatNombreETF(parts, 0)}</td>
          <td ${attributInfoSpot}>${affichageSpot}</td>
          <td class="${classeBenefice}">${formatEuroETF(benefice)}</td>
          <td class="${classePerformance}">${formatPourcentageETF(performance)}</td>
          ${celluleATH}
        </tr>
      `;
    });

    // Affichage du tableau
    tbody.innerHTML = html;

    if (totalElement) {
      totalElement.textContent = formatEuroETF(totalPortefeuille);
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

    // Nouvelle tentative si un ou plusieurs ETF attendent
    if (attenteETF) {
      if (Date.now() - etfRetryStart < ETF_RETRY_MAX) {
        etfRetryTimer = setTimeout(
          chargerETF,
          ETF_RETRY_INTERVAL
        );
      } else {
        console.warn(
          "Certains ETF sont toujours indisponibles après 30 secondes."
        );

        etfRetryStart = null;
      }
    } else {
      etfRetryStart = null;
    }

  } catch (error) {
    console.error("Chargement des ETF impossible :", error);

    if (Date.now() - etfRetryStart < ETF_RETRY_MAX) {
      etfRetryTimer = setTimeout(
        chargerETF,
        ETF_RETRY_INTERVAL
      );
    } else {
      if (updateElement) {
        updateElement.textContent = "Erreur de chargement des données";
      }

      etfRetryStart = null;
    }
  }
}


// --------------------------------------------
// Initialisation sécurisée
// --------------------------------------------

function initialiserETF() {
  // On ne lance le tableau que sur une page qui le contient
  if (document.getElementById("etf-body")) {
    chargerETF();
  }
}


// --------------------------------------------
// Lancement compatible avec le chargement DOM
// --------------------------------------------

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialiserETF);
} else {
  initialiserETF();
}
