// ATH exprimés dans la devise du cours local chez Boléro (haut/Bas 1 an)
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



// Devises locales à afficher dans les info-bulles

const ETF_DEVISES = {
monde_ACWE: { devise: "EUR", decimales: 2 },

monde_VWCE: { devise: "EUR", decimales: 2 },

or_WGLD: { devise: "EUR", decimales: 2 },

argent_WSLV: { devise: "EUR", decimales: 4 },

seniors_G2X: { devise: "EUR", decimales: 2 },

juniors_G2XJ: { devise: "EUR", decimales: 2 },

petrole_OLJD: { devise: "EUR", decimales: 2 }
};






// Référentiel des ETF

const ETF_CONFIG = [
  { isin: "IE00B44Z5B48", ticker: "ACWE", name: "ACWE" },

  { isin: "IE00BK5BQT80", ticker: "VWCE", name: "VWCE" },

  { isin: "JE00BN2CJ301", ticker: "WGLD", name: "Or" },

  { isin: "JE00BQRFDY49", ticker: "WSLV", name: "Argent" },

  { isin: "IE00BQQP9F84", ticker: "G2X", name: "Seniors" },

  { isin: "IE00BQQP9G91", ticker: "G2XJ", name: "Juniors" },

  { isin: "IE00BVFZGD11", ticker: "OLJD", name: "Pétrole" }
];


// Pages descriptives des ETF

const ETF_PAGES = {
  ACWE: "etf-monde-spyy.html",
  VWCE: "etf-monde.html",
  WGLD: "etf-or.html",
  WSLV: "etf-argent.html",
  G2X: "etf-seniors.html",
  G2XJ: "etf-juniors.html",
  OLJD: "etf-petrole.html"
};


// Gestion de l'attente des ETF
let etfRetryTimer = null;
let etfRetryStart = null;

const ETF_RETRY_INTERVAL = 2000;
const ETF_RETRY_MAX = 30000;


// --------------------------------------------
// Navigation vers une fiche etf
// --------------------------------------------

function goToActionPage(element, page) {
  if (!page) return;

  window.location.href = "ETF/" + page;
}
