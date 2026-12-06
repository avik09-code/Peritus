export interface ServiceCountryConfig {
  id: string;
  name: string;
  isoNumeric: string;
  isoAlpha: string;
  latitude: number;
  longitude: number;
  isHub?: boolean;
  shortSummary: string;
  note: string;
}

/**
 * Editable configuration of the 5 core markets served by Peritus Business Solutions.
 */
export const WHERE_WE_WORK_COUNTRIES: ServiceCountryConfig[] = [
  {
    id: 'india',
    name: 'India',
    isoNumeric: '356',
    isoAlpha: 'IN',
    latitude: 20.5937,
    longitude: 78.9629,
    isHub: true,
    shortSummary: 'Global Delivery Hub',
    note: 'Head office & pan-India CA/MBA delivery hub overseeing global retainers and domestic GST, TDS & ROC compliance.',
  },
  {
    id: 'us',
    name: 'United States',
    isoNumeric: '840',
    isoAlpha: 'US',
    latitude: 39.8283,
    longitude: -98.5795,
    shortSummary: 'Cashflow & GAAP',
    note: 'Rolling 13-week cash forecasts, US GAAP bookkeeping support, and intercompany cost allocation.',
  },
  {
    id: 'belgium',
    name: 'Belgium',
    isoNumeric: '056',
    isoAlpha: 'BE',
    latitude: 50.5039,
    longitude: 4.4699,
    shortSummary: 'Diamond Ledger Close',
    note: 'European diamond & cross-border ledger reconciliations, multi-currency MIS, and structured monthly closes.',
  },
  {
    id: 'uae',
    name: 'United Arab Emirates',
    isoNumeric: '784',
    isoAlpha: 'AE',
    latitude: 24.4539,
    longitude: 54.3773,
    shortSummary: 'Multi-Entity MIS',
    note: 'Multi-entity bookkeeping, diamond & trading reconciliations, and cross-border executive MIS.',
  },
  {
    id: 'south-africa',
    name: 'South Africa',
    isoNumeric: '710',
    isoAlpha: 'ZA',
    latitude: -30.5595,
    longitude: 22.9375,
    shortSummary: 'ERP & Reconciliations',
    note: 'Cross-border accounting workflows, inventory & ledger reconciliations, and structured monthly reporting.',
  },
];
