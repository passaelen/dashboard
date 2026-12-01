
/* ===== REFERENCES ATH ===== */

const ACTIONS_ATH = {
    TTE: 85.94,    // EUR
    BAE: 2360,     // GBp
    RO: 417.80,    // CHF
    ASML: 1741,    // EUR
    MA: 681.99,    // USD
    GRSL: 0.75     // CAD
};

function calculDistanceATH(spot, ath) {
    if (spot == null || ath == null || ath <= 0) return null;
    return ((spot / ath) - 1) * 100;
}


/* ===== SOURCE GOOGLE SHEETS ===== */

const ACTIONS_CSV_URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vQQqy9DRNPqKY59Ka56rNkWGwYfd7XqKiGh6YJxudczufOx7ZOW6SzlTObz4DLG4t6AK9qmBfn6Tl78/pub?gid=1311770820&single=true&output=csv";


/* ===== ACTIONS SUIVIES ===== */

const ACTIONS_CONFIG = [
    { isin: "FR0000120271", ticker: "TTE", name: "TotalEnergies" },
    { isin: "GB0002634946", ticker: "BAE", name: "BAE Systems" },
    { isin: "CH0012032113", ticker: "RO", name: "Roche" },
    { isin: "NL0010273215", ticker: "ASML", name: "ASML" },
    { isin: "US57636Q1040", ticker: "MA", name: "Mastercard" },
    { isin: "CA36258E1025", ticker: "GRSL", name: "GR Silver" }
];


/* ===== OUTILS ===== */

function parseNombre(value) {
    if (value == null || value === "") return null;

    let s = String(value)
        .replace(/\s/g, "")
        .replace(/[€$£]/g, "")
        .replace(/CHF|GBp|USD|CAD|EUR/gi, "");

    if (s.includes(",")) {
        s = s.replace(/\./g, "").replace(",", ".");
    }

    const n = Number(s);
    return Number.isFinite(n) ? n : null;
}


function parseCSV(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let quoted = false;

    for (let i = 0; i < text.length; i++) {
        const c = text[i];

        if (c === '"') {
            if (quoted && text[i + 1] === '"') {
                cell += '"';
                i++;
            } else {
                quoted = !quoted;
            }
        } else if (c === "," && !quoted) {
            row.push(cell);
            cell = "";
        } else if ((c === "\n" || c === "\r") && !quoted) {
            if (c === "\r" && text[i + 1] === "\n") i++;
            row.push(cell);
            rows.push(row);
            row = [];
            cell = "";
        } else {
            cell += c;
        }
    }

    if (cell || row.length) {
        row.push(cell);
        rows.push(row);
    }

    return rows;
}


function formatEuro(value) {
    if (value == null) return "—";

    return value.toLocaleString("fr-BE", {
        style: "currency",
        currency: "EUR"
    });
}


function formatPourcentage(value) {
    if (value == null) return "—";

    return value.toLocaleString("fr-BE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + " %";
}


function classePerformance(value) {
    if (value == null || value === 0) return "";
    return value > 0 ? "positive" : "negative";
}


/* ===== AFFICHAGE ===== */

function afficherActions(rows) {
    const tbody = document.getElementById("actions-body");
    const totalElement = document.getElementById("actions-total");

    if (!tbody || !totalElement) return;

    const donnees = rows.slice(1);
    let total = 0;

    tbody.innerHTML = "";

    ACTIONS_CONFIG.forEach(action => {
        const ligne = donnees.find(r =>
            (r[1] || "").trim() === action.isin
        );

        if (!ligne) {
            tbody.innerHTML += `
                <tr>
                    <td>${action.name}</td>
                    <td>0</td>
                    <td>—</td>
                    <td>—</td>
                    <td>—</td>
                    <td>—</td>
                </tr>`;
            return;
        }

        const parts = parseNombre(ligne[2]) ?? 0;
        const spotLocal = parseNombre(ligne[3]);
        const spotEuro = parseNombre(ligne[4]);
        const gain = parseNombre(ligne[5]);
        const performance = parseNombre(ligne[8]);

        const valeurPortefeuille = parseNombre(ligne[7]) ?? 0;
        total += valeurPortefeuille;

        const ath = ACTIONS_ATH[action.ticker];

        // Le cours local doit être exprimé dans la devise de l'ATH.
        const distanceATH = spotLocal != null && ath != null
            ? calculDistanceATH(spotLocal, ath)
            : null;

        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${action.name}</td>
            <td>${parts}</td>
            <td>${formatEuro(spotEuro)}</td>
            <td class="${classePerformance(gain)}">${formatEuro(gain)}</td>
            <td class="${classePerformance(performance)}">${formatPourcentage(performance)}</td>
            <td class="${classePerformance(distanceATH)}">${formatPourcentage(distanceATH)}</td>
        `;

        tbody.appendChild(tr);
    });

    totalElement.textContent = formatEuro(total);

    const update = document.getElementById("actions-update");
    if (update) {
        update.textContent =
            "Dernière lecture : " + new Date().toLocaleTimeString("fr-BE");
    }
}


/* ===== CHARGEMENT ===== */

async function chargerActions() {
    const update = document.getElementById("actions-update");

    try {
        if (update) update.textContent = "Actualisation des données…";

        const response = await fetch(ACTIONS_CSV_URL, {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Erreur HTTP " + response.status);
        }

        const csv = await response.text();
        const rows = parseCSV(csv);

        if (rows.length < 2) {
            throw new Error("Données CSV insuffisantes");
        }

        afficherActions(rows);

    } catch (error) {
        console.error("Erreur Actions :", error);

        if (update) {
            update.textContent = "Données indisponibles – " + error.message;
        }
    }
}


/* ===== INITIALISATION ===== */

document.addEventListener("DOMContentLoaded", () => {
    chargerActions();

    // Actualisation toutes les 5 minutes
    setInterval(chargerActions, 5 * 60 * 1000);
});
