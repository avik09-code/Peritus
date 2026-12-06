import peritusLogo from './images/peritus-logo.png';
import nidhiMenon from './images/nidhi-menon.jpg';
import boardroomRealLogo from './images/peritus_boardroom_real_1794763491884.webp';
import hdFinanceLedgers from './images/hd_finance_ledgers_1794763488151.webp';
import hdFinanceTreasury from './images/hd_finance_treasury_1794763488715.webp';
import hdFinanceSkyline from './images/hd_finance_skyline_1794763489499.webp';
import cfoAnalytics from './images/mindmap_cfo_analytics_1793862055776.webp';
import heroWorkstation800 from './images/hero_workstation_800.webp';
import heroWorkstation1600 from './images/hero_workstation_1600.webp';
import foundation2014 from './images/mindmap_foundation_2014_1793862041373.webp';
import wfhNetwork from './images/mindmap_wfh_network_1793862072776.webp';
import globalSectors from './images/mindmap_global_sectors_1793862086335.webp';
import securityVault from './images/mindmap_security_vault_1793862101344.webp';
import stewardshipExec from './images/mindmap_stewardship_exec_1793862116752.webp';
import headerAbout from './images/header_about_strategy_1793861398775.webp';
import headerServices from './images/header_services_analytics_1793861415340.webp';
import headerCareers from './images/header_careers_talent_1793861431322.webp';
import servicesGlobalOps from './images/services_global_operations_1793636022097.webp';
import lifeWorkstation from './images/life_remote_workstation_1793636022817.webp';

export const MEDIA = {
  peritusLogo,
  nidhiMenon,
  boardroomRealLogo,
  hdFinanceLedgers,
  hdFinanceTreasury,
  hdFinanceSkyline,
  cfoAnalytics,
  heroWorkstation800,
  heroWorkstation1600,
  heroWorkstationSrcSet: `${heroWorkstation800} 800w, ${heroWorkstation1600} 1600w`,
  heroWorkstation4k: heroWorkstation1600,
  foundation2014,
  wfhNetwork,
  globalSectors,
  securityVault,
  stewardshipExec,
  headerAbout,
  headerServices,
  headerCareers,
  servicesGlobalOps,
  lifeWorkstation,
};

let mediaPreloaded = false;

export function preloadAllMedia(): void {
  if (typeof window === 'undefined' || mediaPreloaded) return;
  mediaPreloaded = true;

  const isNarrowViewport = typeof window !== 'undefined' && window.innerWidth <= 820;
  const aboveTheFoldAssets = [
    peritusLogo,
    isNarrowViewport ? heroWorkstation800 : heroWorkstation1600,
  ];

  aboveTheFoldAssets.forEach((src) => {
    const img = new Image();
    img.decoding = 'sync';
    if ('fetchPriority' in img) {
      (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = 'high';
    }
    img.src = src;
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {});
    }
  });
}
