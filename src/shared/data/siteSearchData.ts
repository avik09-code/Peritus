import { SERVICES_DATA } from '../../app/services/servicesData';
import { HOME_FAQS, SITE_CONFIG } from '../config/siteConfig';
import { GLOSSARY_TERMS } from './glossaryData';

export type SearchGroup = 'Page' | 'Service' | 'FAQ' | 'Glossary';

export interface SearchEntry {
  id: string;
  title: string;
  category: SearchGroup;
  description: string;
  path: string;
  keywords: string[];
}

const SERVICE_ENTRIES: SearchEntry[] = SERVICES_DATA.map((service) => ({
  id: `service-${service.id}`,
  title: service.title,
  category: 'Service',
  description: service.headline,
  path: `/services/${service.id}`,
  keywords: [
    service.shortTitle,
    service.description,
    service.type === 'global' ? 'global international' : 'india statutory',
    ...service.items,
    ...service.deliverables,
    ...service.sectorFocus,
  ],
}));

const FAQ_ENTRIES: SearchEntry[] = HOME_FAQS.map((faq) => ({
  id: `faq-${faq.id}`,
  title: faq.question,
  category: 'FAQ',
  description: faq.answer,
  path: '/#faq-section',
  keywords: ['faq', 'question', faq.question, faq.answer],
}));

const GLOSSARY_ENTRIES: SearchEntry[] = GLOSSARY_TERMS.map((term) => ({
  id: `glossary-${term.id}`,
  title: `${term.term} — ${term.category}`,
  category: 'Glossary',
  description: term.definition,
  path:
    term.category === 'GST & Indirect Tax' || term.category === 'Corporate & ROC'
      ? '/services'
      : '/',
  keywords: [term.term, ...(term.aliases ?? []), term.category, term.definition],
}));

const PAGE_ENTRIES: SearchEntry[] = [
  {
    id: 'page-home',
    title: 'Peritus Overview, Growth Chart & Quiz',
    category: 'Page',
    description: `Established ${SITE_CONFIG.foundingYear} · ${SITE_CONFIG.countriesServed} countries served · Service Finder Quiz & Virtual CFO governance.`,
    path: '/',
    keywords: [
      'home',
      'peritus',
      'overview',
      'how we work',
      'senior stewardship',
      'enterprise confidentiality',
      'service finder',
      'quiz',
      'diamond',
      'jewellery',
      'aviation',
      'wealth management',
      'pet care',
    ],
  },
  {
    id: 'page-service-finder',
    title: 'Service Finder Quiz — Practice Match',
    category: 'Page',
    description: 'Four-question diagnostic recommending your primary & secondary Peritus practice.',
    path: '/#service-finder-quiz',
    keywords: ['quiz', 'finder', 'diagnostic', 'recommend', 'scoping'],
  },
  {
    id: 'page-about-story',
    title: 'About Us, Where We Work & Leadership',
    category: 'Page',
    description: `Founded in ${SITE_CONFIG.foundingYear}. Nidhi Menon, CA Pooja Singhvi, Principles of Pride, and global footprint map.`,
    path: '/about',
    keywords: [
      'about',
      'origin',
      'mission',
      'story',
      '2014',
      'map',
      'where we work',
      'nidhi menon',
      'pooja singhvi',
      'leadership',
      'principles of pride',
      'india',
      'uae',
      'united arab emirates',
      'us',
      'united states',
      'belgium',
      'south africa',
    ],
  },
  {
    id: 'page-services-all',
    title: 'Services, Workflows & Engagement Cadence',
    category: 'Page',
    description: '4 divisions, 9 workflows, and From Books to Board Pack reporting progression.',
    path: '/services',
    keywords: [
      'services',
      'divisions',
      'workflows',
      'bookkeeping',
      'bank reconciliations',
      'payroll',
      'board pack',
    ],
  },
  {
    id: 'page-life',
    title: 'Life @ Peritus & Remote Culture',
    category: 'Page',
    description: `100% remote since ${SITE_CONFIG.remoteSinceYear} with encrypted VPNs, hardware MFA, and segregated client tenants.`,
    path: '/life-at-peritus',
    keywords: ['life at peritus', 'remote', 'wfh', 'work from home', '2019', 'cloud erp'],
  },
  {
    id: 'page-security',
    title: 'Security & Data Governance',
    category: 'Page',
    description: 'Four-layer defense model: encrypted VPNs, hardware MFA, tenant vaults, and access audits.',
    path: '/security-compliance',
    keywords: ['security', 'confidentiality', 'vpn', 'mfa', 'nda', 'data protection', 'compliance'],
  },
  {
    id: 'page-careers',
    title: 'Careers — Remote CA & MBA Hiring',
    category: 'Page',
    description: 'Pan-India remote finance opportunities for CAs, MBAs (Finance), and analysts.',
    path: '/careers',
    keywords: ['careers', 'jobs', 'hiring', 'apply', 'chartered accountant', 'mba', 'remote job'],
  },
  {
    id: 'page-contact',
    title: 'Contact Partners & Consultation Form',
    category: 'Page',
    description: `24-hour partner response · Mutual NDA · ${SITE_CONFIG.phoneDisplay} · ${SITE_CONFIG.contactEmail}`,
    path: '/contact',
    keywords: ['contact', 'consultation', 'enquiry', 'phone', 'email', 'nda', 'schedule call'],
  },
  {
    id: 'page-privacy',
    title: 'Privacy Policy & Cookie Notice',
    category: 'Page',
    description: 'How Peritus Business Solutions handles website enquiries and browser preferences.',
    path: '/privacy-policy',
    keywords: ['privacy', 'policy', 'cookies', 'dpdpa', 'legal'],
  },
  {
    id: 'page-terms',
    title: 'Terms of Use',
    category: 'Page',
    description: 'Informational scope, engagement covenant notice, and governing terms.',
    path: '/terms-of-use',
    keywords: ['terms', 'legal', 'disclaimer'],
  },
];

export const SITE_SEARCH_ENTRIES: SearchEntry[] = [
  ...PAGE_ENTRIES,
  ...SERVICE_ENTRIES,
  ...FAQ_ENTRIES,
  ...GLOSSARY_ENTRIES,
];

export function searchSiteEntries(rawQuery: string): SearchEntry[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const tokens = query.split(/\s+/).filter(Boolean);

  return SITE_SEARCH_ENTRIES.map((entry) => {
    const titleLower = entry.title.toLowerCase();
    const descLower = entry.description.toLowerCase();
    const categoryLower = entry.category.toLowerCase();
    const keywordsJoined = entry.keywords.join(' ').toLowerCase();
    const haystack = `${titleLower} ${descLower} ${categoryLower} ${keywordsJoined}`;

    const matchesAll = tokens.every((token) => haystack.includes(token));
    if (!matchesAll) return null;

    let score = 0;
    if (titleLower.includes(query)) score += 12;
    if (titleLower.startsWith(query)) score += 6;
    if (entry.category === 'Page' || entry.category === 'Service') score += 2;
    if (categoryLower.includes(query)) score += 4;
    if (descLower.includes(query)) score += 3;
    for (const token of tokens) {
      if (titleLower.includes(token)) score += 3;
      if (keywordsJoined.includes(token)) score += 1;
    }

    return { entry, score };
  })
    .filter((item): item is { entry: SearchEntry; score: number } => item !== null)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.entry)
    .slice(0, 6);
}
