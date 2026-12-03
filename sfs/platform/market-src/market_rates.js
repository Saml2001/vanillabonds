// VanillaBonds rates (22 Oct 2026): the ECB's figures shown unmodified with their source and date; expectations are third-party figures quoted with their
// source and survey date; 3-month Euribor is never shown as a value (EMMI licence), only named and linked. Pasted into app.html by build_app.py next to
// market_data.js. Replace the figures after each ECB decision; the app's wording does not change.
window.RATES = {
  asOf: '2026-10-22',
  ecb: { deposit: 2.50, mro: 2.65, mlf: 2.90, since: '2026-09-16', decided: '2026-09-10', change: '+25 bp, deposit facility 2.25% to 2.50%',
         name: 'ECB key interest rates', url: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html' },
  estr: { value: 2.440, date: '2026-10-21', name: '€STR, euro short-term rate (ECB)', url: 'https://www.ecb.europa.eu/stats/financial_markets_and_interest_rates/euro_short-term_rate/html/index.en.html' },
  // 23 Oct 2026: the family-office page sets this bond beside the German government bond of the same maturity (Bundesbank daily series BBSIS.D.I.ZST.ZI.EUR.S1311.B.A604.R05XX.R.A.A._Z._Z.A, read via the Bundesbank API)
  bund: { years: 5, value: 3.20, date: '2026-10-22', name: 'Bundesbank yield curve for listed Federal securities (Svensson method), 5 years residual maturity', url: 'https://api.statistiken.bundesbank.de/rest/data/BBSIS/D.I.ZST.ZI.EUR.S1311.B.A604.R05XX.R.A.A._Z._Z.A' },
  euribor: { name: '3-month Euribor®, published by EMMI', url: 'https://www.emmi-benchmarks.eu/benchmarks/euribor/', tm: 'Euribor® is a registered trademark of the European Money Markets Institute (EMMI).' },
  // the Governing Council's monetary policy meetings, decision on the second day at 14:15 CET, press conference follows (official calendar, checked 22 Oct 2026)
  decisions: ['2026-10-29', '2026-12-17', '2027-02-04', '2027-03-18', '2027-04-29', '2027-06-10', '2027-07-22', '2027-09-09', '2027-10-28', '2027-12-16'],
  decisionNotes: { '2026-12-17': 'with new staff projections' }, decisionTime: '14:15 CET', decisionsUrl: 'https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html',
  sma: { label: 'Analysts’ median (ECB Survey of Monetary Analysts, surveyed 24–26 Aug 2026, published 11 Sep 2026)', short: 'Analysts’ median (ECB SMA, Aug 2026)',
         url: 'https://www.ecb.europa.eu/stats/ecb_surveys/sma/shared/pdf/ecb.smar260911_september.en.pdf',
         deposit: [['Oct 2026', 2.50], ['Dec 2026', 2.50], ['Feb–Jul 2027', 2.50], ['Q4 2027', 2.25], ['2028', 2.25], ['long run', 2.00]],
         oct29: [['no change', 81.3], ['+25 bp', 18.2]], threeM: [['Dec 2026', 2.57], ['Q4 2027', 2.43], ['Q4 2028', 2.32]] },
  staff: { label: 'Market-implied, ECB staff assumption (cut-off 19 Aug 2026, published 10 Sep 2026)', short: 'Market-implied, ECB staff assumption (cut-off 19 Aug 2026)',
           url: 'https://www.ecb.europa.eu/press/projections/html/ecb.projections202609_ecbstaff~8e340fc69d.en.html', shortRate: [['2026', 2.4], ['2027', 3.0], ['2028', 3.0]] },
  reuters: { label: 'Reuters poll, 5–8 Oct 2026', text: '70 of 73 economists for a hold at 2.50% on 29 Oct; 64 of 73 for +25 bp in December.',
             url: 'https://www.globalbankingandfinance.com/ecb-hike-rates-december-inflation-almost-doubles-2-target/' },
  footer: 'Rates: ECB, shown unmodified. Expectations are third-party figures quoted with their source and survey date. VanillaBonds makes no forecast.'
};
