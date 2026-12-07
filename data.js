const DATA = {
  portfolio: {
    or_suisse_g: 338.68,
    or_belgique_g: 130.62,
    argent_g: 6684.27,

    or_suisse_cost: 19722.90,
    or_belgique_cost: 8467.05,
    argent_cost: 4533.35
  },

  etf: {
    monde: { parts: 19, buy: 3111.59 },
    monde_spyy: { parts: 1, buy: 287.64 },
    seniors: { parts: 35, buy: 2633.91 },
    juniors: { parts: 0, buy: 0 },
    or: { parts: 2, buy: 683.35},
    argent: { parts: 35, buy: 1669.60},
    petrole: { parts: 0, buy: 0.0}
  },

  actions: {
    GRSL : { parts: 845, buy: 102.75 }
    }

  
};

// ⚠️ IMPORTANT
// Les parts ETF sont gérées ici (source de vérité)
// Le Google Sheet doit être mis à jour pour rester cohérent avec l’historique


//============================================
// ATH intrady exprimés €
// ATL Clôtures en €
// ============================================

const METAUX_ATH = {
  or: 4666.86,
  argent: 101.66
};

const METAUX_ATL = {
  or: 3209.00,
  argent: 37.22
};
