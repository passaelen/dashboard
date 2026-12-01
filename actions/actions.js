const ACTIONS_ATH = {
    TTE: 85.94,    // EUR
    BAE: 2360,     // GBp
    RO: 417.80,    // CHF
    ASML: 1741,    // EUR
    MA: 681.99,    // USD
    GRSL: 0.75     // CAD
};


function calculDistanceATH(spot, ath) {
    if (!spot || !ath) return null;
    return ((spot / ath) - 1) * 100;
}
