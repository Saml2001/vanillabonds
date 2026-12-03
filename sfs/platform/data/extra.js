// Written by build_data.py from ../seb-mvp/index.html; do not edit by hand.
window.PLATFORM_DEALS = window.PLATFORM_DEALS || {};
// Van Dijk (fictional) in its first stage: the company delivers documents, the checks run, the fact file is not ready yet
window.PLATFORM_DEALS['van-dijk'] = Object.assign({
      id: 'van-dijk',
      status: { label: 'Preliminary', cls: '' },          // commercial / financing stage
      dossierStatus: 'prepared',                          // information package: 'prepared' | 'complete'
      issueEURm: 50,
      anchors: [
        { name: 'Northbridge European Credit Fund', institutionType: 'Institutional credit fund', amountEURm: 12.5, status: 'conditional',
          conditions: 'Subject to final documentation, satisfactory due diligence and agreed pricing.' },
        { name: 'Meridian Private Debt Partners', institutionType: 'Private debt investment manager', amountEURm: 10, status: 'conditional',
          conditions: 'Subject to final investment committee approval and final documentation.' }
      ],
      company: {
        name: 'Van Dijk Industrial Components B.V.',
        country: 'Netherlands',
        industry: 'Industrial manufacturing',
        description: 'Designs and manufactures precision-machined components, hydraulic sub-assemblies and drive-train parts for European OEMs in agricultural machinery, material handling and energy equipment. Three production sites; around 70% of revenue is generated outside the Netherlands.',
        ownership: '100% owned by Van Dijk Holding B.V., a second-generation family holding company.',
        management: [
          { role: 'CEO', name: 'M. van Dijk', since: 2014 },
          { role: 'CFO', name: 'E. Bakker', since: 2019 },
          { role: 'COO', name: 'J. Kowalski', since: 2021 }
        ],
        financingPurpose: 'Refinancing existing debt and production expansion',
        useOfProceeds: 'Refinance existing amortising term loans (c. €32 million) and finance expansion of the Venlo plant and automation of machining lines (c. €18 million).',
        reportingNote: ''
      },
      docs: [
        { id: 'AR25', ref: 'VDI-AR-2025', title: 'Van Dijk Annual Report 2025',        category: 'Annual report' },
        { id: 'FS24', ref: 'VDI-FS-2024', title: 'Van Dijk Financial Statements 2024', category: 'Financial statements' },
        { id: 'FS23', ref: 'VDI-FS-2023', title: 'Van Dijk Financial Statements 2023', category: 'Financial statements (five-year summary)' },
        { id: 'MP',   ref: 'VDI-MP-2026', title: 'Van Dijk Management Presentation',   category: 'Company presentation' },
        { id: 'BP',   ref: 'VDI-BP-2630', title: 'Van Dijk Business Plan 2026–2030',   category: 'Business plan' }
      ],
      finDocs: ['AR25', 'FS24', 'FS23'],
      finRows: [
        { key: 'revenue',   pages: [12, 8, 4],  v: [142.0, 151.5, 163.8, 171.2, 184.6] },
        { key: 'ebitda',    pages: [14, 9, 4],  v: [17.8, 18.6, 20.9, 22.4, 24.9] },
        { key: 'netIncome', pages: [15, 10, 4], v: [6.1, 6.4, 7.5, 8.2, 9.6] },
        { key: 'cash',      pages: [29, 18, 5], v: [11.4, 9.8, 12.6, 14.1, 15.3] },
        { key: 'debt',      pages: [31, 20, 5], v: [68.0, 71.5, 74.0, 76.5, 78.0] },
        { key: 'ocf',       pages: [22, 13, 6], v: [13.2, 12.9, 15.8, 17.1, 19.4] },
        { key: 'capex',     pages: [23, 13, 6], v: [7.4, 9.8, 9.1, 10.6, 11.8] },
        { key: 'interest',  pages: [16, 11, 4], v: [2.9, 3.2, 4.4, 4.9, 5.1] }
      ],
      bond: [
        { key: 'amount',     value: '@issue',      st: 'proposed' },
        { key: 'currency',   value: 'EUR',         st: 'proposed' },
        { key: 'maturity',   value: '5 years',     st: 'proposed' },
        { key: 'couponType', value: 'Fixed',       st: 'proposed' },
        { key: 'coupon',     value: '',            st: 'discussion' },
        { key: 'repayment',  value: 'Bullet',      st: 'proposed' },
        { key: 'ranking',    value: 'Senior unsecured, intended to rank equally with bank debt', st: 'discussion' },
        { key: 'security',   value: '',            st: 'discussion' },
        { key: 'proceeds',   value: '@useOfProceeds', st: 'proposed' },
        { key: 'bank',       value: '€20 million revolving credit facility with a Dutch bank; the bank intends to remain lender', st: 'proposed' },
        { key: 'covenants',  value: '',            st: 'discussion' }
      ],
      facts: [
        { id: 'f1',  fact: 'Revenue 2025',                       link: ['revenue', 4] },
        { id: 'f2',  fact: 'EBITDA 2025',                        link: ['ebitda', 4] },
        { id: 'f3',  fact: 'Net income 2025',                    link: ['netIncome', 4] },
        { id: 'f4',  fact: 'Total financial debt, 31 Dec 2025',  link: ['debt', 4] },
        { id: 'f5',  fact: 'Cash, 31 Dec 2025',                  link: ['cash', 4] },
        { id: 'f6',  fact: 'Interest expense 2025',              link: ['interest', 4] },
        { id: 'f7',  fact: 'Revenue 2024',                       link: ['revenue', 3] },
        { id: 'f8',  fact: 'EBITDA 2024',                        link: ['ebitda', 3] },
        { id: 'f11', fact: 'Production sites',                   value: 'Eindhoven (NL), Venlo (NL), Poznań (PL)', doc: 'MP', page: '7', profile: 'Production sites',
          h: 'Footprint', quote: 'Three production sites: {{v}}. Machining and assembly in the Netherlands; the Poznań plant supplies sub-assemblies to the Dutch sites and to Central European OEM customers.' },
        { id: 'f9',  fact: 'Year of incorporation',              value: '1987', doc: 'MP', page: '3', profile: 'Incorporated',
          h: 'Company overview', quote: 'Incorporated in {{v}} as a precision-machining workshop in Eindhoven; family-owned in the second generation.' },
        { id: 'f10', fact: 'Employees (FTE), end 2025',          value: '640', doc: 'AR25', page: '6', profile: 'Employees (FTE, end 2025)',
          h: 'Our people', quote: 'At 31 December 2025 the group employed {{v}} full-time equivalents, around two thirds in the Netherlands and one third in Poland.' },
        { id: 'f12', fact: 'Existing RCF leverage covenant',     value: 'Net debt / EBITDA ≤ 3.50x', doc: 'FS24', page: '27',
          h: 'Note 18 — Borrowings', quote: 'The revolving credit facility is subject to a leverage covenant, tested quarterly: {{v}}. The covenant was met on all test dates in 2024.' },
        { id: 'f13', fact: 'Revolving credit facility',          value: '€20 million committed, matures 2027', doc: 'FS24', page: '27',
          h: 'Note 18 — Borrowings', quote: 'The group has a revolving credit facility with its Dutch house bank of {{v}}. It is used for working-capital purposes and ranks equally with the amortising term loans.' },
        { id: 'f14', fact: 'Planned capex 2026–2030',            value: '€58 million cumulative', doc: 'BP', page: '18',
          h: 'Investment programme 2026–2030', quote: 'Planned capital expenditure over the plan period totals {{v}}, of which the Venlo expansion and the automation of machining lines account for the largest part.' },
        { id: 'f15', fact: 'Top-10 customer share of revenue',   value: '', doc: 'MP', mandatory: true },
        { id: 'f16', fact: 'Order backlog, 31 Dec 2025',         value: '', doc: 'AR25' },
        { id: 'f17', fact: 'Auditor’s opinion on 2025 accounts', value: '', doc: 'AR25', mandatory: true }
      ],
      requests: [
        { id: 'c1', item: 'Audited financial statements 2023–2025 (signed auditor’s report)', st: 'outstanding', mandatory: true },
        { id: 'c2', item: 'Debt maturity schedule', st: 'outstanding', mandatory: true },
        { id: 'c3', item: 'Existing covenant documentation (RCF and term loans)', st: 'outstanding', mandatory: true },
        { id: 'c4', item: 'Historical budgets versus actuals, 2021–2025', st: 'received' },
        { id: 'c5', item: 'Customer concentration analysis (top-10 customers)', st: 'outstanding', mandatory: true },
        { id: 'c6', item: 'Collateral / security documentation', st: 'outstanding', mandatory: true },
        { id: 'c7', item: 'Cash-flow forecast 2026–2030', st: 'outstanding', mandatory: true }
      ],
      diligence: [
        { title: 'Customer concentration',
          text: 'Share of revenue from the top-10 customers has not yet been provided. A customer concentration analysis has been requested.',
          refs: 'Requested: customer concentration analysis', open: { facts: ['f15'], requests: ['c5'] } },
        { title: 'Security and collateral',
          text: 'No security package has been defined. Proposed ranking: {{termlc:ranking}}. Collateral documentation has been requested.',
          refs: 'Bond terms · Requested: collateral / security documentation', open: { terms: ['security'], requests: ['c6'] } },
        { title: 'Debt maturity profile',
          text: 'A debt maturity schedule has been requested. The existing revolving credit facility is reported as {{factlc:f13}}.',
          refs: 'Source: {{src:f13}}', open: { requests: ['c2'] } },
        { title: 'Existing covenants',
          text: 'The financial statements disclose an RCF leverage covenant ({{factlc:f12}}); the facility documentation has not been provided. Calculated 2025 net debt / EBITDA: {{leverage}}.',
          refs: 'Source: {{src:f12}}', open: { requests: ['c3'] } },
        { title: 'Forward cash flows',
          text: 'A cash-flow forecast for 2026–2030 has been requested. The business plan indicates {{fact:f14}} of planned capital expenditure over the period.',
          refs: 'Source: {{src:f14}}', open: { requests: ['c7'] } },
        { title: 'Audited accounts',
          text: 'Signed audited financial statements for 2023–2025, including the auditor’s opinion on the 2025 accounts, have been requested.',
          refs: 'Requested: audited financial statements 2023–2025', open: { facts: ['f17'], requests: ['c1'] } }
      ]
    }, { phase: 'intake', anchors: [], compSector: 'Industrials', fictional: true,
  windows: { factFileDue: 10, anchorOpens: 11, anchorCloses: 20, bookOpens: 21, bookCloses: 31 } });
window.PLATFORM_DEALS['van-dijk'].docs.forEach(function (d) { d.check = ['AR25', 'FS24', 'FS23'].indexOf(d.id) >= 0 ? 'passed' : 'pending'; });
