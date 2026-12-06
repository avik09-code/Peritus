export interface GlossaryTerm {
  id: string;
  term: string;
  aliases?: string[];
  category: 'GST & Indirect Tax' | 'Corporate & ROC' | 'Finance & CFO' | 'Operations';
  definition: string;
  relatedPath: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'gstr-1',
    term: 'GSTR-1',
    category: 'GST & Indirect Tax',
    definition: 'Monthly or quarterly outward supply return detailing all taxable sales invoices issued.',
    relatedPath: '/services/tax-services',
  },
  {
    id: 'gstr-3b',
    term: 'GSTR-3B',
    category: 'GST & Indirect Tax',
    definition: 'Summary self-assessed monthly GST return used to declare liabilities and pay net tax.',
    relatedPath: '/services/tax-services',
  },
  {
    id: 'gstr-2b',
    term: 'GSTR-2B',
    category: 'GST & Indirect Tax',
    definition: 'Auto-drafted static Input Tax Credit statement generated from supplier filings each period.',
    relatedPath: '/services/tax-services',
  },
  {
    id: 'gstr-9',
    term: 'GSTR-9/9C',
    aliases: ['GSTR-9'],
    category: 'GST & Indirect Tax',
    definition: 'Annual GST return and reconciliation statement comparing filed returns with audited books.',
    relatedPath: '/services/tax-services',
  },
  {
    id: 'tds',
    term: 'TDS',
    category: 'GST & Indirect Tax',
    definition: 'Tax Deducted at Source withheld on qualifying vendor, rent, salary, and professional payments.',
    relatedPath: '/services/tax-services',
  },
  {
    id: 'tcs',
    term: 'TCS',
    category: 'GST & Indirect Tax',
    definition: 'Tax Collected at Source collected by sellers on specified goods and overseas remittances.',
    relatedPath: '/services/tax-services',
  },
  {
    id: 'e-invoicing',
    term: 'e-invoicing',
    aliases: ['e-invoice'],
    category: 'GST & Indirect Tax',
    definition: 'Electronic authentication of B2B invoices via the GST Invoice Registration Portal (IRP).',
    relatedPath: '/services/tax-services',
  },
  {
    id: 'roc',
    term: 'ROC',
    category: 'Corporate & ROC',
    definition: 'Registrar of Companies—the statutory registry governing company and LLP filings in India.',
    relatedPath: '/services/corporate-services',
  },
  {
    id: 'mca',
    term: 'MCA',
    category: 'Corporate & ROC',
    definition: 'Ministry of Corporate Affairs, regulating the Companies Act and corporate governance filings.',
    relatedPath: '/services/corporate-services',
  },
  {
    id: 'din',
    term: 'DIN',
    category: 'Corporate & ROC',
    definition: 'Director Identification Number—a unique lifetime ID allotted to directors of Indian companies.',
    relatedPath: '/services/corporate-services',
  },
  {
    id: 'dsc',
    term: 'DSC',
    category: 'Corporate & ROC',
    definition: 'Digital Signature Certificate used for cryptographically signing statutory MCA and tax filings.',
    relatedPath: '/services/corporate-services',
  },
  {
    id: 'aoc-4',
    term: 'AOC-4',
    category: 'Corporate & ROC',
    definition: 'Annual MCA form for filing a company’s audited financial statements and board report.',
    relatedPath: '/services/corporate-services',
  },
  {
    id: 'mgt-7',
    term: 'MGT-7',
    aliases: ['MGT-7A'],
    category: 'Corporate & ROC',
    definition: 'Annual return filed with the ROC detailing shareholding, directorships, and governance metrics.',
    relatedPath: '/services/corporate-services',
  },
  {
    id: 'mis',
    term: 'MIS',
    category: 'Finance & CFO',
    definition: 'Management Information System—structured monthly P&L, margin, ratio, and variance packs.',
    relatedPath: '/services/accounting-cfo',
  },
  {
    id: '13-week-cash-flow',
    term: '13-week cash flow',
    aliases: ['13-week cash-flow', '13-week rolling cash', 'rolling 13-week cash'],
    category: 'Finance & CFO',
    definition: 'Short-term weekly liquidity forecast tracking expected inflows, outflows, and cash runway.',
    relatedPath: '/services/accounting-cfo',
  },
  {
    id: 'virtual-cfo',
    term: 'Virtual CFO',
    aliases: ['fractional CFO'],
    category: 'Finance & CFO',
    definition: 'Senior part-time financial leadership providing forecasting, controls, and board advisory.',
    relatedPath: '/services/accounting-cfo',
  },
  {
    id: 'sop',
    term: 'SOP',
    aliases: ['SOPs'],
    category: 'Operations',
    definition: 'Standard Operating Procedure—documented step-by-step controls ensuring repeatable accuracy.',
    relatedPath: '/services/consultancy',
  },
];
