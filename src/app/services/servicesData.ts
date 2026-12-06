import { MEDIA } from '../../assets/media';

export interface ServiceCategoryData {
  id: string;
  index: string;
  type: 'global' | 'india';
  typeLabel: string;
  title: string;
  shortTitle: string;
  headline: string;
  description: string;
  image: string;
  items: string[];
  deliverables: string[];
  timeline: string;
  sectorFocus: string[];
  iconName: string;
}

export const SERVICES_DATA: ServiceCategoryData[] = [
  {
    id: 'accounting-cfo',
    index: '01',
    type: 'global',
    typeLabel: 'Global Practice',
    title: 'Accounting Services (Virtual CFO)',
    shortTitle: 'Virtual CFO & Accounts',
    headline: 'Executive Financial Leadership & Operational Bookkeeping',
    description: 'Comprehensive fractional CFO leadership, end-to-end transaction processing, management reporting, and treasury forecasting tailored for scaling enterprises across borders.',
    image: MEDIA.headerServices,
    timeline: 'Daily Closures & Monthly 3rd-Day MIS',
    sectorFocus: ['Diamond & Jewellery', 'Wealth Management', 'Cross-Border Tech', 'Aviation'],
    items: [
      'Book-keeping and Accounting Services adhering to international standards',
      'Setting up / reviewing chart of accounts with multi-currency mappings',
      'Accounts Payable and Accounts Receivable management & aging tracking',
      'Bank and currency reconciliations across international accounts',
      'Ratio Analysis and business specific MIS designing & preparation',
      'Preparation and finalization of financial statements with statutory auditors',
      'Rolling 13-week fund and cash flow forecasting models',
      'Payroll processing and personnel deduction governance',
      'Managing employee databases, reimbursement audits & ledger updates'
    ],
    deliverables: [
      'General Ledger & Clean Multi-Currency Chart of Accounts',
      'Weekly AP/AR Aging Schedules & Discrepancy Tracking',
      'Monthly Executive MIS Pack & Variance Analysis',
      'Direct Statutory Auditor Liaison & Trial Balance Finalization',
      'Rolling Cash Flow Projections & Working Capital Models'
    ],
    iconName: 'accounting'
  },
  {
    id: 'consultancy',
    index: '02',
    type: 'global',
    typeLabel: 'Global Practice',
    title: 'Business Consultancy & SOPs',
    shortTitle: 'Business Consultancy',
    headline: 'Process Optimization & Workflow Architecture',
    description: 'Diagnostic evaluations of corporate back-office processes, technology transitions, automated workflow architecture, and airtight standard operating procedures to eliminate overhead.',
    image: MEDIA.servicesGlobalOps,
    timeline: '4 to 8 Week Diagnostic & Rollout',
    sectorFocus: ['Multi-Unit Retail', 'Aviation Operations', 'Logistics', 'Professional Services'],
    items: [
      'Comprehensive review of processes and recommendations on workflow automation',
      'Diagnostic review and system optimization for existing or migrating ERP systems',
      'Codifying structured, audit-ready Standard Operating Procedures (SOPs)',
      'Designing ongoing executive monitoring frameworks like MIS / Performance metrics',
      'Overhead rationalization, vendor contract audits, and cost optimization reviews',
      'Internal control matrices to prevent leaks, reconciliation gaps, and discrepancies'
    ],
    deliverables: [
      'End-to-End Codified Standard Operating Procedures (SOP Manuals)',
      'ERP Architecture & Workflow Automation Blueprint',
      'Continuous Operational Monitoring KPI Scorecards',
      'Cost Rationalization Diagnostic & Action Roadmap'
    ],
    iconName: 'consultancy'
  },
  {
    id: 'tax-services',
    index: '03',
    type: 'india',
    typeLabel: 'India Specific Practice',
    title: 'Tax Services & Statutory Filings',
    shortTitle: 'Indian Tax Advisory',
    headline: 'Indian Direct & Indirect Tax Advisory',
    description: 'Statutory Indian tax planning, GST filings, corporate return submissions, withholding assessments, and tax compliance representation led by qualified Chartered Accountants.',
    image: MEDIA.hdFinanceLedgers,
    timeline: 'Statutory Timelines & Monthly Filings',
    sectorFocus: ['Domestic Enterprises', 'Indian Subsidiaries', 'Diamond & Jewellery', 'Manufacturing'],
    items: [
      'GST Return Filing (GSTR-1, GSTR-3B, GSTR-9/9C) and ongoing advisory',
      'Corporate & Personal Income Tax Return Filing & Advance Tax Calculations',
      'TDS / TCS Compliance, quarterly return filings & Form 16/16A certificate generation',
      'Statutory Assessment Support, notice drafting & representation before tax authorities',
      'Corporate Tax Structuring, cross-border withholding tax & transfer pricing compliance',
      'Input Tax Credit (ITC) reconciliation and vendor default follow-up'
    ],
    deliverables: [
      'Monthly/Quarterly GST Returns with 100% On-Time Filing Record',
      'Corporate Income Tax Returns & Advance Tax Schedules',
      'Quarterly TDS Reconciliation & Certificate Issuance',
      'Tax Audit Clearance Representation & Assessment Documentation'
    ],
    iconName: 'tax'
  },
  {
    id: 'corporate-services',
    index: '04',
    type: 'india',
    typeLabel: 'India Specific Practice',
    title: 'Entity Formation & Corporate Services',
    shortTitle: 'Entity Formation & ROC',
    headline: 'MCA Compliance & Secretarial Governance',
    description: 'Full-lifecycle incorporation and secretarial maintenance across Private Limited entities, LLPs, Section 8 companies, and joint ventures under the Indian Companies Act.',
    image: MEDIA.hdFinanceSkyline,
    timeline: 'Fast-Track 7-Day Incorporation & Annual Retainers',
    sectorFocus: ['Startups & Scaleups', 'Foreign Subsidiaries', 'Holding Companies', 'Joint Ventures'],
    items: [
      'Formation of Private and Public Ltd companies, LLPs, Section 8 entities',
      'ROC Filings and Statutory MCA Documentation (Annual AOC-4, MGT-7)',
      'Drafting Board Resolutions, minutes & Annual General Meeting notices',
      'Maintenance of Statutory Registers & share transfer/allotment formalities',
      'Director identification (DIN), Digital Signature Certificates (DSC) & name reservation',
      'Corporate dissolution, striking off, and secretarial audit compliance'
    ],
    deliverables: [
      'Certificate of Incorporation, PAN, TAN & DIN Issuance',
      'Annual ROC Returns (AOC-4, MGT-7) & Statutory Filings',
      'Statutory Registers and Share Certificate Certification',
      'Fast-Track Name Reservation & Trademark Interfacing'
    ],
    iconName: 'entity'
  }
];
