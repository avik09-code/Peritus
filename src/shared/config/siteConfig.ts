import { WHERE_WE_WORK_COUNTRIES } from './countriesConfig';

export interface HowWeWorkStep {
  number: string;
  title: string;
  cadence: string;
  description: string;
  deliverable: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  hasComplianceNote?: boolean;
}

export interface RouteSeoMeta {
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  companyName: 'Peritus Business Solutions',
  shortName: 'Peritus',
  tagline: 'Virtual CFO · Accounting · Advisory',
  foundingYear: 2014,
  countriesServed: WHERE_WE_WORK_COUNTRIES.length,
  combinedExperienceYears: 40,
  remoteSinceYear: 2019,
  remotePercentage: 100,
  securityLayers: 4,
  serviceDivisions: 4,
  coreWorkflows: 9,
  contactEmail: 'aviksinghvi09@gmail.com',
  phoneDisplay: '+91 95101 11608',
  phoneHref: 'tel:+919510111608',
  whatsappNumber: '919510111608',
  whatsappPrefill: "Hello Peritus, I'd like to discuss my requirements.",
  get whatsappHref(): string {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappPrefill)}`;
  },
  complianceDisclaimer:
    'General information only: regulatory timelines and tax or ROC compliance outcomes depend on entity facts and statutory provisions, and do not constitute formal legal or tax advice.',
} as const;

export const SECTORS_LIST: string[] = [
  'Diamond & Jewellery',
  'Wealth Management',
  'Cross-Border Tech',
  'Aviation',
  'Startups & Scaleups',
  'Holding Companies',
  'Specialty Manufacturing',
  'Multi-Unit Retail & Pet Care',
];

export const HOW_WE_WORK_STEPS: HowWeWorkStep[] = [
  {
    number: '01',
    title: 'Discovery & Scoping',
    cadence: 'Week 1',
    description:
      'Partner-led review of entity structure, chart of accounts, compliance calendar, and reporting bottlenecks under mutual NDA.',
    deliverable: 'Written scope matrix & SLA schedule',
  },
  {
    number: '02',
    title: 'Onboarding & Data Setup',
    cadence: 'Weeks 1–2',
    description:
      'VPN-secured access provisioning, ERP chart cleanup, statutory opening balance validation, and SOP documentation.',
    deliverable: 'Segregated vault & reconciled opening base',
  },
  {
    number: '03',
    title: 'Monthly Close & MIS Cycle',
    cadence: 'Monthly',
    description:
      'Structured ledger close, bank and GSTR-2B reconciliations, AP/AR aging checks, and executive pack finalization.',
    deliverable: 'Monthly MIS, cash forecast & GST snapshot',
  },
  {
    number: '04',
    title: 'Review & Advisory',
    cadence: 'Monthly / Quarterly',
    description:
      'Direct Virtual CFO variance review with leadership, auditor coordination, board pack readiness, and cash runway steering.',
    deliverable: 'Partner review & rolling 13-week plan',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'virtual-cfo-scope',
    question: 'What does Peritus deliver under a Virtual CFO engagement?',
    answer:
      'Our Virtual CFO mandates combine structured monthly book closure, executive MIS packs, rolling 13-week cash-flow forecasts, working capital ratio tracking, board-ready commentary, and direct coordination with statutory auditors—led directly by Practising Chartered Accountants and MBA finance partners without full-time executive payroll overhead.',
  },
  {
    id: 'engagement-model',
    question: 'How is the engagement model structured and priced?',
    answer:
      'Engagements are structured as transparent monthly retainers scoped after an initial diagnostic of transaction volume, entity count, currencies, and reporting deadlines. Clients can bundle daily bookkeeping and Virtual CFO oversight alongside Indian GST/TDS or ROC compliance, or engage us selectively for SOP codification and process audits.',
  },
  {
    id: 'confidentiality-security',
    question: 'How do you protect client financial data and confidentiality?',
    answer:
      'Every relationship is governed by a mutual NDA before data discovery begins. Our remote-first pan-India team operates inside segregated client environments protected by encrypted VPN tunnels, hardware multi-factor authentication, role-based permissions, and continuous access logging with zero co-mingling across client ledgers.',
  },
  {
    id: 'remote-working',
    question: `How does your ${SITE_CONFIG.remoteSinceYear} remote-first model work across time zones?`,
    answer:
      'Peritus transitioned to 100% remote operations in 2019, enabling us to retain senior Chartered Accountants, Cost Accountants, and MBA analysts across India. Dedicated engagement leads mirror client working windows across India, the UAE, Europe, UK, and North America through structured handoff checklists and predictable SLA commitments.',
  },
  {
    id: 'gst-roc-compliance',
    question: 'Do you handle Indian GST, Income Tax, TDS, and ROC filings?',
    answer:
      'Yes. Our India Statutory practice manages monthly GSTR-1/GSTR-3B and GSTR-2B ITC reconciliations, quarterly TDS returns and Form 16/16A certificates, advance tax schedules, corporate income tax coordination, and MCA/ROC annual filings including AOC-4, MGT-7, board minutes, and statutory registers.',
    hasComplianceNote: true,
  },
  {
    id: 'onboarding-timeline',
    question: 'How long does onboarding typically take from scoping to first close?',
    answer:
      'Most mandates move from Discovery & Scoping to live bookkeeping within 7 to 14 days. During Weeks 1–2 we configure encrypted access, validate prior trial balances and GST ledgers, align cutoff dates, and establish a repeatable close calendar ahead of your first full monthly MIS cycle.',
  },
  {
    id: 'erp-compatibility',
    question: 'Which accounting platforms and ERPs does Peritus support?',
    answer:
      'Our teams work natively inside Tally Prime, Zoho Books, QuickBooks Online, Xero, NetSuite, SAP Business One, and custom Excel/BI reporting stacks. If you are migrating ERPs or cleaning historical charts of accounts, we execute the diagnostic and cutover alongside ongoing daily operations.',
  },
];

export const ROUTE_SEO_META: Record<string, RouteSeoMeta> = {
  '/': {
    title: 'Peritus Business Solutions | Virtual CFO & Accounting',
    description:
      'Virtual CFO, multi-currency accounting, process consultancy, and Indian statutory GST & ROC governance across 5 countries since 2014.',
  },
  '/about': {
    title: 'About Peritus | Senior CA & MBA Finance Leadership',
    description:
      'Founded in 2014 with 40+ years combined CA and MBA rigor. Meet Nidhi Menon and CA Pooja Singhvi and explore our remote-first practice.',
  },
  '/services': {
    title: 'Services | Virtual CFO, Consultancy, Tax & ROC Filings',
    description:
      'Explore four core finance divisions: Virtual CFO accounting, business process consultancy & SOPs, Indian GST & tax filings, and MCA corporate governance.',
  },
  '/services/accounting-cfo': {
    title: 'Virtual CFO & Accounting Services | Peritus Business Solutions',
    description:
      'Structured month-end close, multi-currency bookkeeping, executive MIS dashboards, and rolling 13-week cash-flow forecasting for scaling firms.',
  },
  '/services/consultancy': {
    title: 'Business Consultancy & SOP Codification | Peritus',
    description:
      'Diagnostic process reviews, ERP migration support, workflow automation, and audit-ready SOP manuals to strengthen internal financial controls.',
  },
  '/services/tax-services': {
    title: 'Indian Tax Services, GST & TDS Filings | Peritus',
    description:
      'Chartered Accountant led GST return filings, GSTR-2B ITC reconciliations, quarterly TDS compliance, and corporate tax advisory in India.',
  },
  '/services/corporate-services': {
    title: 'Entity Formation, MCA & ROC Compliance | Peritus',
    description:
      'Private Limited and LLP incorporation, AOC-4 and MGT-7 annual ROC filings, board resolutions, and statutory register governance in India.',
  },
  '/life-at-peritus': {
    title: 'Life @ Peritus | Remote Finance Culture & Data Security',
    description:
      '100% remote pan-India finance practice since 2019 built on encrypted VPNs, hardware MFA, segregated client ledgers, and CA mentorship.',
  },
  '/careers': {
    title: 'Careers at Peritus | Remote CA, MBA & Analyst Roles',
    description:
      'Join a pan-India remote financial advisory team working directly with senior Chartered Accountants on domestic and international mandates.',
  },
  '/contact': {
    title: 'Contact Peritus | Schedule a Partner Scoping Call',
    description:
      'Connect with Peritus senior partners under mutual NDA to discuss Virtual CFO retainers, accounting cleanups, or Indian statutory governance.',
  },
  '/security-compliance': {
    title: 'Security & Data Governance | Peritus Business Solutions',
    description:
      'Learn how Peritus protects client financial ledgers through encrypted VPNs, hardware MFA, segregated client tenants, and access logging.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Peritus Business Solutions',
    description:
      'Overview of how Peritus Business Solutions collects, processes, and safeguards enquiry and candidate data.',
  },
  '/terms-of-use': {
    title: 'Terms of Use | Peritus Business Solutions',
    description:
      'General website terms, confidentiality notices, and informational disclaimers governing Peritus Business Solutions web properties.',
  },
  '/404': {
    title: 'Page Not Found | Peritus Business Solutions',
    description:
      'The requested page could not be found. Return to Peritus Home, Practice Divisions, or Partner Contact.',
  },
};
