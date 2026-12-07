const achats = [
{date: "27/11/2026", type: "ETF_MONDE (SPYY)", montant: 287.64, parts: 1, label: "1 ETF Monde-SPYY"}, 
{date: "20/11/2026", type: "ETF_ARGENT", montant: 195.17, parts: 5, label: "5 ETF ARGENT"}, 
{date: "20/11/2026", type: "ETF_OR", montant: 329.13, parts: 1, label: "1 ETF OR"}, 
{date: "16/11/2026", type: "ETF_ARGENT", montant: 216.25, parts: 5, label: "5 ETF ARGENT"}, 
{date: "30/10/2026", type: "ETF_MONDE (VWRA)", montant: 348.43, parts: 2, label: "2 ETF Monde"}, 
{date: "30/10/2026", type: "ETF_ARGENT", montant: 228.79, parts: 5, label: "5 ETF ARGENT"}, 
{date: "23/10/2026", type: "ETF_ARGENT", montant: 195.15, parts: 4, label: "4 ETF ARGENT"}, 
{date: "14/10/2026", type: "ETF_ARGENT", montant: 155.61, parts: 3, label: "3 ETF ARGENT"},
{date: "01/10/2026", type: "ETF_MONDE (VWRA)", montant: 348.47, parts: 2, label: "2 ETF Monde"},
{date: "28/09/2026", type: "ETF_ARGENT", montant: 109.95, parts: 2, label: "2 ETF ARGENT"},
 {date: "27/08/2026", type: "ETF_MONDE (VWRA)", montant: 343.41, parts: 2, label: "2 ETF Monde"},
 {date: "27/07/2026", type: "ETF_MONDE (VWRA)", montant: 336.64, parts: 2, label: "2 ETF Monde"},
 {date: "20/07/2026", type: "ETF_SENIOR", montant: 383.47, parts: 6, label: "6 ETF SENIORS"},
 {date: "16/07/2026", type: "ETF_SENIOR", montant: 215.46, parts: 3, label: "3 ETF SENIORS"},
 {date: "16/07/2026", type: "ETF_SENIOR", montant: 219.66, parts: 3, label: "3 ETF SENIORS"},
 {date: "16/07/2026", type: "ETF_ARGENT", montant: 199.59, parts: 4, label: "4 ETF ARGENT"},
 {date: "01/07/2026", type: "ETF_PETROLE", montant: 141.55, parts: 3, label: "3 ETF PETROLE"},
 {date: "29/06/2026", type: "ETF_MONDE (VWRA)", montant: 168.28, parts: 1, label: "1 ETF Monde"},
 {date: "25/06/2026", type: "ETF_PETROLE", montant: 242.62, parts: 5, label: "5 ETF PETROLE"},
 {date: "25/06/2026", type: "ETF_ARGENT", montant: 203.42, parts: 4, label: "4 ETF ARGENT"},
 {date: "24/06/2026", type: "ETF_OR", montant: 354.22, parts: 1, label: "1 ETF OR"},
 {date: "24/06/2026", type: "ETF_ARGENT", montant: 165.67, parts: 3, label: "3 ETF ARGENT"},
 {date: "10/06/2026", type: "ETF_SENIOR", montant: 453.38, parts: 6, label: "6 ETF SENIORS"},
 {date: "9/06/2026", type: "ETF_SENIOR", montant: 313.37, parts: 4, label: "4 ETF SENIORS"},
 {date: "28/05/2026", type: "ETF_MONDE (VWRA)", montant: 333.72, parts: 2, label: "2 ETF Monde"},
 {date: "27/04/2026", type: "ETF_MONDE (VWRA)", montant: 471.58, parts: 3, label: "3 ETF Monde"},
 {date: "27/03/2026", type: "ETF_MONDE (VWRA)", montant: 145.36, parts: 1, label: "1 ETF Monde"},
 {date: "02/03/2026", type: "ETF_MONDE (VWRA)", montant: 154.14, parts: 1, label: "1 ETF Monde"},
 {date: "02/03/2026", type: "ETF_MONDE (VWRA)", montant: 154.20, parts: 1, label: "1 ETF Monde"},
 {date: "25/02/2026", type: "ETF_MONDE (VWRA)", montant: 155.11, parts: 1, label: "1 ETF Monde"}, 
 {date: "16/02/2026", type: "ETF_MONDE (VWRA)", montant: 152.25, parts: 1, label: "1 ETF Monde"}, 
 {date: "20/03/2026", type: "ETF_SENIOR", montant: 1048.57, parts: 13, label: "13 ETF SENIORS"} 
 ]
 


const metaux = [
{date: "27/11/2026", type: "ARGENT", loc: "Suisse", tot: 83.39, poids: 62.20, label: "P. Oz. GAV"}, 
{date: "25/11/2026", type: "ARGENT", loc: "Suisse", tot: 85.53, poids: 62.20, label: "P. Oz. PAM"}, 
{date: "20/11/2026", type: "ARGENT", loc: "Suisse", tot: 90.25, poids: 62.20, label: "P. Oz. GAV"}, 
{date: "18/11/2026", type: "ARGENT", loc: "Suisse", tot: 48.75, poids: 31.10, label: "P. Oz. GAV"},
{date: "16/11/2026", type: "ARGENT", loc: "Suisse", tot: 50.76, poids: 31.10, label: "P. Oz. KAN"},
{date: "30/10/2026", type: "ARGENT", loc: "Suisse", tot: 52.77, poids: 31.10, label: "P. Oz. PHI"},
{date: "29/10/2026", type: "ARGENT", loc: "Suisse", tot: 54.78, poids: 31.10, label: "P. Oz. PHI"},
{date: "22/10/2026", type: "ARGENT", loc: "Suisse", tot: 56.74, poids: 31.10, label: "P. Oz. BTC"},
{date: "13/07/2026", type: "ARGENT", loc: "Suisse", tot: 57.82, poids: 31.10, label: "P. Oz. GAV"},
{date: "08/07/2026", type: "ARGENT", loc: "Suisse", tot: 288.52, poids: 155.50, label: "P. Oz. GAV"},
{date: "01/07/2026", type: "ARGENT", loc: "Suisse", tot: 284.16, poids: 155.50, label: "P. Oz. BTC"},
 
  {date: "30/01/2026", type: "OR", loc: "Bel.", tot: 912.00, poids: 6.22, label: "⅒ M.Leaf"},
  {date: "26/01/2026", type: "OR", loc: "Bel.", tot: 0.0, poids: 15.55, label: "Arb. ⅟₄ M.Leaf"},
  {date: "19/01/2026", type: "OR", loc: "Bel.", tot: 2250.60, poids: 15.55, label: "⅒ Philh."},
  {date: "05/03/2025", type: "OR", loc: "Bel.", tot: 598.46, poids: 6.22, label: "⅒ Koala"},
  {date: "13/12/2024", type: "OR", loc: "Bel.", tot: 778.28, poids: 18.66, label: "Arb. ⅒ M.Leaf"},
  {date: "23/10/2024", type: "OR", loc: "Bel.", tot: 560.88, poids: 21.77, label: "Arb. ⅒ M.Leaf"},
  {date: "08/10/2024", type: "OR", loc: "Bel.", tot: 267.52, poids: 3.11, label: "⅒ M.Leaf"},
  {date: "18/09/2024", type: "OR", loc: "Bel.", tot: 258.70, poids: 3.11, label: "⅒ M.Leaf"},
  {date: "21/08/2024", type: "OR", loc: "Bel.", tot: 253.91, poids: 3.11, label: "⅒ M.Leaf"},
  {date: "26/07/2024", type: "OR", loc: "Bel.", tot: 245.95, poids: 3.11, label: "⅒ M.Leaf"},
  {date: "25/07/2024", type: "OR", loc: "Bel.", tot: 268.19, poids: 3.11, label: "⅒ M.Leaf"},
  {date: "29/09/2023", type: "OR", loc: "Bel.", tot: 202.93, poids: 3.11, label: "⅒ M.Leaf"},
  {date: "26/09/2023", type: "OR", loc: "Bel.", tot: 207.98, poids: 3.11, label: "⅒ M.Leaf"},
  {date: "12/09/2023", type: "OR", loc: "Bel.", tot: 206.65, poids: 3.11, label: "⅒ M.Leaf"},
  {date: "29/08/2023", type: "OR", loc: "Bel.", tot: 205.24, poids: 3.11, label: "⅒ M.Leaf"},
  {date: "18/07/2023", type: "OR", loc: "Bel.", tot: 202.30, poids: 3.11, label: "⅒ M.Leaf"},
  {date: "20/06/2023", type: "OR", loc: "Bel.", tot: 204.85, poids: 3.11, label: "⅒ M.Leaf"},
  {date: "31/05/2023", type: "OR", loc: "Bel.", tot: 211.38, poids: 3.11, label: "⅒ M.Leaf"},
  {date: "05/05/2023", type: "OR", loc: "Bel.", tot: 213.58, poids: 3.11, label: "⅒ M.Leaf"},
  {date: "21/04/2023", type: "OR", loc: "Bel.", tot: 208.59, poids: 3.11, label: "⅒ M.Leaf"},
  {date: "01/04/2023", type: "OR", loc: "Bel.", tot: 209.06, poids: 3.11, label: "⅒ M.Leaf"},

     {date: "29/03/2020", type: "OR", loc: "Suisse", tot: 19722.90, poids: 93.31, label: "P. oz. Kang."},
     {date: "29/03/2020", type: "OR", loc: "Suisse", tot: 0.0, poids: 62.21, label: "L. Oz. Pamp"},
     {date: "29/03/2020", type: "OR", loc: "Suisse", tot: 0.0, poids: 50.00, label: "L. Pamp"},
     {date: "29/03/2020", type: "OR", loc: "Suisse", tot: 0.0, poids: 50.00, label: "L. 10g. Pamp"},
     {date: "29/03/2020", type: "OR", loc: "Suisse", tot: 0.0, poids: 40.00, label: "L. 5g. Pamp"},
     {date: "29/03/2020", type: "OR", loc: "Suisse", tot: 0.0, poids: 11.61, label: "P. Nap. 40 Fr."},
     {date: "29/03/2020", type: "OR", loc: "Suisse", tot: 0.0, poids: 10.00, label: "L. 2.5g. Pamp"},
     {date: "29/03/2020", type: "OR", loc: "Suisse", tot: 0.0, poids: 4.00, label: "L. 1g. Pamp"},
     {date: "29/03/2020", type: "OR", loc: "Suisse", tot: 0.0, poids: 2.00, label: "L. 1g. Umicore"},
     {date: "29/03/2020", type: "OR", loc: "Suisse", tot: 0.0, poids: 15.55, label: "P. ⅒ Philh."},
     {date: "29/03/2020", type: "ARGENT", loc: "Suisse", tot: 3379.88, poids: 6000.0, label: "L. 1Kg."}
 ];


const actions = [
{date: "24/11/2026", type: "ACTION_GRSL", montant: 42.49, parts: 345, label: "Action GRSL"},
{date: "20/11/2026", type: "ACTION_GRSL", montant: 60.26, parts: 500, label: "Action GRSL"}
 ];


