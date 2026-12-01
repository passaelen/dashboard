// ============================================
// ACTIONS - PORTFEUILLE
// Source : Google Sheets / onglet Actions
// ============================================

const ACTIONS_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQQqy9DRNPqKY59Ka56rNkWGwYfd7XqKiGh6YJxudczufOx7ZOW6SzlTObz4DLG4t6AK9qmBfn6Tl78/pub?gid=854397203&single=true&output=csv";

// ATH exprimés dans la devise du cours local
const ACTIONS_ATH = {
  TTE: 85.94,   // EUR
  BAE: 2360,    // GBp
  RO: 417.80,   // CHF
  ASML: 1741,   // EUR
  MA: 681.99,   // USD
  GRSL: 0.75    // CAD
};

// Référentiel des six actions
const ACTIONS_CONFIG = [
  { isin: "FR0000120271", ticker: "TTE", name: "Tot.Ener." },
  { isin: "GB0002634946", ticker: "BAE", name: "BAE Sys." },
  { isin: "CH0012032113", ticker: "RO", name: "Roche" },
  { isin: "NL0010273215", ticker: "ASML", name: "ASML" },
  { isin: "US57636Q1040", ticker: "MA", name: "Mastercard" },
  { isin: "CA36258E1025", ticker: "GRSL", name: "GR.Sil.Min." }
];

// --------------------------------------------
// Lecture CSV : gestion des champs entre guillemets
// --------------------------------------------

function parseCSVActions(text) {
  const rows = [];
  let row = [];
  let field = "";
  let insideQuotes = false;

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
    } else if ((char === "\n" || char === "\r") && !insideQuotes) {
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
    if (row.some(cell => cell !== "")) rows.push(row);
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
// Calcul de la distance à l'ATH
// --------------------------------------------

function calculDistanceATH(spot, ath) {
  if (spot == null || ath == null || ath <= 0) return null;
  return ((spot / ath) - 1) * 100;
}


// --------------------------------------------
// Lecture CSV avec nouvelles tentatives
// --------------------------------------------

async function chargerCSVAvecRetry(maxTentatives = 3) {
  for (let tentative = 1; tentative <= maxTentatives; tentative++) {
    const url = ACTIONS_CSV_URL + "&t=" + Date.now();

    const response = await fetch(url, {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Erreur HTTP " + response.status);
    }

    const csvText = await response.text();
    const rows = parseCSVActions(csvText);

    const ligneMA = rows.find(row => row[1] === "US57636Q1040");

    // On vérifie que les deux cours de Mastercard sont disponibles
    if (
      ligneMA &&
      nombreAction(ligneMA[3]) != null &&
      nombreAction(ligneMA[4]) != null
    ) {
      return rows;
    }

    console.warn("Mastercard indisponible, tentative", tentative);

    if (tentative < maxTentatives) {
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
  }

  throw new Error("Mastercard indisponible après 3 tentatives.");
}






// --------------------------------------------
// Affichage du tableau
// --------------------------------------------

async function chargerActions() {
  const tbody = document.getElementById("actions-body");
  const totalElement = document.getElementById("actions-total");
  const updateElement = document.getElementById("actions-update");

  if (!tbody) {
    console.error("Élément actions-body introuvable.");
    return;
  }

  try {
    const rows = await chargerCSVAvecRetry();

    

    // Recherche des lignes par ISIN
    const lignes = new Map();

    rows.forEach(row => {
      const isin = row[1];
      if (isin) lignes.set(isin, row);
    });

    let totalPortefeuille = 0;
    let html = "";

    ACTIONS_CONFIG.forEach(action => {
      const row = lignes.get(action.isin);

      if (!row) {
        console.warn("ISIN introuvable :", action.isin);
        return;
      }

      // Colonnes du CSV Actions
      const parts = nombreAction(row[2]) ?? 0;
      const spotLocal = nombreAction(row[3]);
      const spotEuro = nombreAction(row[4]);
      const benefice = nombreAction(row[5]);
      const valeur = nombreAction(row[7]);
      const performance = nombreAction(row[8]);

      totalPortefeuille += valeur ?? 0;

      // Le cours local est utilisé pour le calcul de la distance ATH.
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

      html += `
        <tr>
          <td>${action.name}</td>
          <td>${formatNombre(parts, 0)}</td>
          <td>
              ${action.ticker === "GRSL"
              ? formatNombre(spotEuro, 3) + " €"
              : formatEuro(spotEuro)}
          </td>
          <td class="${classeBenefice}">${formatEuro(benefice)}</td>
          <td class="${classePerformance}">${formatPourcentage(performance)}</td>
          <td class="${classeATH}">${formatPourcentage(distanceATH)}</td>
        </tr>
      `;
    });

    tbody.innerHTML = html;

    if (totalElement) {
      totalElement.textContent = formatEuro(totalPortefeuille);
    }

    // Recherche de la date de mise à jour dans le CSV
    const dateRow = rows.find(row =>
      row[0] && row[0].includes("Dernière mise à jour")
    );

    if (updateElement) {
      updateElement.textContent = dateRow
        ? dateRow[0].replace(/^.*Dernière mise à jour\s*:\s*/, "")
        : "Date non disponible";
    }

  } catch (error) {
    console.error("Chargement des actions impossible :", error);

    if (updateElement) {
      updateElement.textContent = "Erreur de chargement des données";
    }
  }
}

// --------------------------------------------
// Lancement
// --------------------------------------------

document.addEventListener("DOMContentLoaded", chargerActions);
