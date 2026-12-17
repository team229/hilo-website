/**
 * Central internal linking data for hiloheatingandair.com
 * Single source of truth for service/area URLs, anchor text, and related-links mapping.
 * Used by RelatedServices, ServiceAreasLinks, Breadcrumbs, Footer, and blog components.
 */

export interface LinkItem {
  name: string;
  href: string;
  description?: string;
}

// ── Service Category Children ──
export const serviceCategories: LinkItem[] = [
  { name: 'Air Conditioning Services', href: '/services/air-conditioning-services', description: 'Expert AC repair, installation & maintenance' },
  { name: 'Heating Services', href: '/services/heating-services', description: 'Furnace repair, installation & maintenance' },
  { name: 'HVAC Services', href: '/services/hvac-services', description: 'Complete HVAC installation, replacement & repair' },
  { name: 'Indoor Air Quality Solutions', href: '/services/indoor-air-quality-solutions', description: 'Air purification, filtration & duct services' },
  { name: 'Ductless Mini-Split Services', href: '/services/ductless-mini-split-services', description: 'Ductless heating, cooling, installation & repair' },
  { name: 'Thermostat Services', href: '/services/thermostat-services', description: 'Installation, replacement, repair & smart setup' },
  { name: 'Commercial HVAC Services', href: '/services/commercial-hvac-services', description: 'HVAC for offices, retail, restaurants & warehouses' },
];

// ── All leaf service pages (23) ──
export const allServices: LinkItem[] = [
  { name: 'AC Maintenance', href: '/services/air-conditioning-services/ac-maintenance', description: 'Seasonal tune-ups & AC maintenance' },
  { name: 'AC Installation', href: '/services/air-conditioning-services/air-conditioning-installation', description: 'Professional AC installation with proper sizing' },
  { name: 'Emergency AC Repair', href: '/services/air-conditioning-services/emergency-ac-repair', description: '24/7 emergency AC repair & same-day service' },
  { name: 'Mini Split Installation', href: '/services/air-conditioning-services/mini-split-installation', description: 'Ductless mini-split systems & multi-zone' },
  { name: 'Heating Repair', href: '/services/heating-services/heating-repair', description: 'Emergency furnace & heating repair' },
  { name: 'Heating Maintenance', href: '/services/heating-services/heating-maintenance', description: 'Seasonal furnace tune-ups & inspections' },
  { name: 'Heating Installation', href: '/services/heating-services/heating-installation', description: 'Furnace & heating system installation' },
  { name: 'HVAC Installation', href: '/services/hvac-services/hvac-installation', description: 'New HVAC system installation' },
  { name: 'HVAC Replacement', href: '/services/hvac-services/hvac-replacement', description: 'Full HVAC system replacement & inspection' },
  { name: 'Emergency HVAC Repair', href: '/services/hvac-services/emergency-hvac-repair', description: '24/7 emergency HVAC repair' },
  { name: 'HVAC Air Balancing', href: '/services/indoor-air-quality-solutions/hvac-air-balancing', description: 'Fix uneven temperatures & airflow' },
  { name: 'HVAC Duct Repair', href: '/services/indoor-air-quality-solutions/hvac-duct-repair', description: 'Professional duct repair & replacement' },
  { name: 'HVAC Duct Sealing', href: '/services/indoor-air-quality-solutions/hvac-duct-sealing', description: 'Seal leaky ducts & improve efficiency' },
  { name: 'HVAC Humidifier Installation', href: '/services/indoor-air-quality-solutions/air-humidifiers', description: 'Whole-home humidifier installation' },
  { name: 'Duct Installation', href: '/services/indoor-air-quality-solutions/duct-installation', description: 'New ductwork for additions & replacements' },
  { name: 'Dryer Vent Cleaning', href: '/services/indoor-air-quality-solutions/dryer-vent-cleaning', description: 'Dryer vent cleaning & fire prevention' },
  { name: 'Commercial HVAC', href: '/services/commercial-hvac-services', description: 'Commercial HVAC installation & maintenance' },
  { name: 'Indoor Air Quality', href: '/services/indoor-air-quality-solutions', description: 'Air purifiers, filtration & duct cleaning' },
  { name: 'AC Repair', href: '/services/air-conditioning-services/ac-repair', description: 'General air-conditioning diagnostics & repair' },
  { name: 'HVAC Repair', href: '/services/hvac-services/hvac-repair', description: 'Complete heating & cooling system repair' },
  { name: 'Duct Cleaning', href: '/services/indoor-air-quality-solutions/duct-cleaning', description: 'Professional HVAC duct cleaning' },
  { name: 'Ductless Mini-Split Services', href: '/services/ductless-mini-split-services', description: 'Ductless installation, repair & maintenance' },
  { name: 'Thermostat Services', href: '/services/thermostat-services', description: 'Thermostat installation, repair & smart setup' },
];

// ── Grouped by category for RelatedServices cards ──
export const servicesByCategory: Record<string, LinkItem[]> = {
  'air-conditioning': [
    { name: 'AC Repair', href: '/services/air-conditioning-services/ac-repair', description: 'General AC diagnostics and repair' },
    { name: 'Ductless Mini-Split Services', href: '/services/ductless-mini-split-services', description: 'Ductless heating, cooling, installation, and repair' },
    { name: 'AC Maintenance', href: '/services/air-conditioning-services/ac-maintenance', description: 'Keep your AC efficient with seasonal tune-ups' },
    { name: 'AC Installation', href: '/services/air-conditioning-services/air-conditioning-installation', description: 'Professional sizing & expert installation' },
    { name: 'Emergency AC Repair', href: '/services/air-conditioning-services/emergency-ac-repair', description: '24/7 emergency & same-day AC repair' },
    { name: 'Mini Split Installation', href: '/services/air-conditioning-services/mini-split-installation', description: 'Ductless cooling for additions & garages' },
  ],
  'heating': [
    { name: 'Heating Repair', href: '/services/heating-services/heating-repair', description: 'Fast furnace & heater repair, same-day service' },
    { name: 'Heating Maintenance', href: '/services/heating-services/heating-maintenance', description: 'Fall tune-ups to prevent winter breakdowns' },
    { name: 'Heating Installation', href: '/services/heating-services/heating-installation', description: 'Furnace sizing & installation done right' },
  ],
  'hvac': [
    { name: 'HVAC Repair', href: '/services/hvac-services/hvac-repair', description: 'Complete heating and cooling system repair' },
    { name: 'HVAC Installation', href: '/services/hvac-services/hvac-installation', description: 'New system installation with proper sizing' },
    { name: 'HVAC Replacement', href: '/services/hvac-services/hvac-replacement', description: 'Honest replacement after thorough inspection' },
    { name: 'Emergency HVAC Repair', href: '/services/hvac-services/emergency-hvac-repair', description: '24/7 emergency heating & cooling repair' },
  ],
  'iaq': [
    { name: 'Duct Cleaning', href: '/services/indoor-air-quality-solutions/duct-cleaning', description: 'Remove dust and debris from HVAC ductwork' },
    { name: 'Duct Installation', href: '/services/indoor-air-quality-solutions/duct-installation', description: 'New ductwork for better airflow' },
    { name: 'Duct Repair', href: '/services/indoor-air-quality-solutions/hvac-duct-repair', description: 'Patch leaks & fix crushed ducts' },
    { name: 'Duct Sealing', href: '/services/indoor-air-quality-solutions/hvac-duct-sealing', description: 'Seal gaps with mastic to save energy' },
    { name: 'Humidifier Installation', href: '/services/indoor-air-quality-solutions/air-humidifiers', description: 'Whole-home humidity control' },
    { name: 'Air Balancing', href: '/services/indoor-air-quality-solutions/hvac-air-balancing', description: 'Even temperatures in every room' },
    { name: 'Dryer Vent Cleaning', href: '/services/indoor-air-quality-solutions/dryer-vent-cleaning', description: 'Prevent fires & improve dryer efficiency' },
  ],
  'ductless': [
    { name: 'Ductless Mini-Split Services', href: '/services/ductless-mini-split-services', description: 'Ductless heating and cooling service hub' },
    { name: 'Mini Split Installation', href: '/services/air-conditioning-services/mini-split-installation', description: 'Right-sized single- or multi-zone installation' },
    { name: 'Thermostat Services', href: '/services/thermostat-services', description: 'Ductless controls, repair, and programming' },
  ],
  'thermostat': [
    { name: 'Thermostat Services', href: '/services/thermostat-services', description: 'Installation, replacement, repair, and smart setup' },
    { name: 'HVAC Repair', href: '/services/hvac-services/hvac-repair', description: 'Diagnose equipment when the thermostat is not the cause' },
    { name: 'AC Repair', href: '/services/air-conditioning-services/ac-repair', description: 'Complete cooling-system diagnostics' },
  ],
  'commercial': [
    { name: 'Commercial HVAC Services', href: '/services/commercial-hvac-services', description: 'Rooftop units, multi-zone & maintenance plans' },
  ],
};

// ── Service Areas (25) ──
export const serviceAreas: LinkItem[] = [
  { name: 'Anaheim', href: '/service-areas/anaheim', description: 'AC repair & HVAC services in Anaheim' },
  { name: 'Brea', href: '/service-areas/brea', description: 'AC & heating services in Brea' },
  { name: 'Buena Park', href: '/service-areas/buena-park', description: 'HVAC repair & installation in Buena Park' },
  { name: 'Costa Mesa', href: '/service-areas/costa-mesa', description: 'HVAC repair & installation in Costa Mesa' },
  { name: 'Cypress', href: '/service-areas/cypress', description: 'Heating & cooling services in Cypress' },
  { name: 'Fountain Valley', href: '/service-areas/fountain-valley', description: 'AC repair & HVAC services in Fountain Valley' },
  { name: 'Fullerton', href: '/service-areas/fullerton', description: 'AC repair & heating services in Fullerton' },
  { name: 'Garden Grove', href: '/service-areas/garden-grove', description: 'AC & heating services in Garden Grove' },
  { name: 'Huntington Beach', href: '/service-areas/huntington-beach', description: 'Coastal HVAC services in Huntington Beach' },
  { name: 'Irvine', href: '/service-areas/irvine', description: 'Heating & cooling services in Irvine' },
  { name: 'La Habra', href: '/service-areas/la-habra', description: 'HVAC services in La Habra' },
  { name: 'Laguna Hills', href: '/service-areas/laguna-hills', description: 'HVAC solutions in Laguna Hills' },
  { name: 'Lake Forest', href: '/service-areas/lake-forest', description: 'Heating & cooling services in Lake Forest' },
  { name: 'Los Angeles', href: '/service-areas/los-angeles', description: 'AC & furnace services in Los Angeles' },
  { name: 'Mission Viejo', href: '/service-areas/mission-viejo', description: 'AC & heating services in Mission Viejo' },
  { name: 'Newport Beach', href: '/service-areas/newport-beach', description: 'Coastal HVAC services in Newport Beach' },
  { name: 'Orange', href: '/service-areas/orange', description: 'Heating & AC services in Orange' },
  { name: 'Orange County', href: '/service-areas/orange-county', description: 'Complete HVAC solutions across Orange County' },
  { name: 'Placentia', href: '/service-areas/placentia', description: 'HVAC repair & maintenance in Placentia' },
  { name: 'Rancho Santa Margarita', href: '/service-areas/rancho-santa-margarita', description: 'HVAC services in Rancho Santa Margarita' },
  { name: 'Santa Ana', href: '/service-areas/santa-ana', description: 'HVAC repair & maintenance in Santa Ana' },
  { name: 'Stanton', href: '/service-areas/stanton', description: 'Local HVAC in Stanton — our HQ city' },
  { name: 'Tustin', href: '/service-areas/tustin', description: 'Heating & cooling services in Tustin' },
  { name: 'Westminster', href: '/service-areas/westminster', description: 'AC & heating services in Westminster' },
  { name: 'Yorba Linda', href: '/service-areas/yorba-linda', description: 'HVAC services in Yorba Linda' },
];

// ── Hub pages (for contextual linking) ──
export const hubPages: LinkItem[] = [
  { name: 'All Services', href: '/services', description: 'Explore all HVAC services' },
  { name: 'Service Areas', href: '/service-areas', description: 'See all cities we serve' },
  { name: 'Blogs', href: '/blogs', description: 'HVAC tips & guides' },
  { name: 'About Us', href: '/about-us', description: 'Our story & team' },
  { name: 'Contact Us', href: '/contact-us', description: 'Free estimate & scheduling' },
];

// ── Recommended internal links per service page (curated for topical relevance) ──
export const relatedMap: Record<string, LinkItem[]> = {
  'ac-maintenance': [
    { name: 'Emergency AC Repair', href: '/services/air-conditioning-services/emergency-ac-repair' },
    { name: 'AC Installation', href: '/services/air-conditioning-services/air-conditioning-installation' },
    { name: 'HVAC Duct Sealing', href: '/services/indoor-air-quality-solutions/hvac-duct-sealing' },
    { name: 'Heating Maintenance', href: '/services/heating-services/heating-maintenance' },
  ],
  'ac-installation': [
    { name: 'AC Maintenance', href: '/services/air-conditioning-services/ac-maintenance' },
    { name: 'Mini Split Installation', href: '/services/air-conditioning-services/mini-split-installation' },
    { name: 'HVAC Installation', href: '/services/hvac-services/hvac-installation' },
    { name: 'Duct Installation', href: '/services/indoor-air-quality-solutions/duct-installation' },
  ],
  'emergency-ac-repair': [
    { name: 'AC Maintenance', href: '/services/air-conditioning-services/ac-maintenance' },
    { name: 'AC Installation', href: '/services/air-conditioning-services/air-conditioning-installation' },
    { name: 'Emergency HVAC Repair', href: '/services/hvac-services/emergency-hvac-repair' },
    { name: 'Heating Repair', href: '/services/heating-services/heating-repair' },
  ],
  'mini-split-installation': [
    { name: 'AC Installation', href: '/services/air-conditioning-services/air-conditioning-installation' },
    { name: 'HVAC Installation', href: '/services/hvac-services/hvac-installation' },
    { name: 'AC Maintenance', href: '/services/air-conditioning-services/ac-maintenance' },
    { name: 'Commercial HVAC', href: '/services/commercial-hvac-services' },
  ],
  'heating-repair': [
    { name: 'Heating Maintenance', href: '/services/heating-services/heating-maintenance' },
    { name: 'Heating Installation', href: '/services/heating-services/heating-installation' },
    { name: 'Emergency HVAC Repair', href: '/services/hvac-services/emergency-hvac-repair' },
    { name: 'AC Maintenance', href: '/services/air-conditioning-services/ac-maintenance' },
  ],
  'heating-maintenance': [
    { name: 'Heating Repair', href: '/services/heating-services/heating-repair' },
    { name: 'Heating Installation', href: '/services/heating-services/heating-installation' },
    { name: 'AC Maintenance', href: '/services/air-conditioning-services/ac-maintenance' },
    { name: 'HVAC Duct Sealing', href: '/services/indoor-air-quality-solutions/hvac-duct-sealing' },
  ],
  'heating-installation': [
    { name: 'Heating Repair', href: '/services/heating-services/heating-repair' },
    { name: 'HVAC Installation', href: '/services/hvac-services/hvac-installation' },
    { name: 'Heating Maintenance', href: '/services/heating-services/heating-maintenance' },
    { name: 'HVAC Replacement', href: '/services/hvac-services/hvac-replacement' },
  ],
  'hvac-installation': [
    { name: 'HVAC Replacement', href: '/services/hvac-services/hvac-replacement' },
    { name: 'AC Installation', href: '/services/air-conditioning-services/air-conditioning-installation' },
    { name: 'Heating Installation', href: '/services/heating-services/heating-installation' },
    { name: 'Duct Installation', href: '/services/indoor-air-quality-solutions/duct-installation' },
  ],
  'hvac-replacement': [
    { name: 'HVAC Installation', href: '/services/hvac-services/hvac-installation' },
    { name: 'Heating Installation', href: '/services/heating-services/heating-installation' },
    { name: 'AC Installation', href: '/services/air-conditioning-services/air-conditioning-installation' },
    { name: 'HVAC Duct Repair', href: '/services/indoor-air-quality-solutions/hvac-duct-repair' },
  ],
  'emergency-hvac-repair': [
    { name: 'Emergency AC Repair', href: '/services/air-conditioning-services/emergency-ac-repair' },
    { name: 'Heating Repair', href: '/services/heating-services/heating-repair' },
    { name: 'HVAC Installation', href: '/services/hvac-services/hvac-installation' },
    { name: 'HVAC Replacement', href: '/services/hvac-services/hvac-replacement' },
  ],
  'hvac-air-balancing': [
    { name: 'HVAC Duct Sealing', href: '/services/indoor-air-quality-solutions/hvac-duct-sealing' },
    { name: 'HVAC Duct Repair', href: '/services/indoor-air-quality-solutions/hvac-duct-repair' },
    { name: 'Duct Installation', href: '/services/indoor-air-quality-solutions/duct-installation' },
    { name: 'AC Maintenance', href: '/services/air-conditioning-services/ac-maintenance' },
  ],
  'hvac-duct-repair': [
    { name: 'HVAC Duct Sealing', href: '/services/indoor-air-quality-solutions/hvac-duct-sealing' },
    { name: 'Duct Installation', href: '/services/indoor-air-quality-solutions/duct-installation' },
    { name: 'HVAC Air Balancing', href: '/services/indoor-air-quality-solutions/hvac-air-balancing' },
    { name: 'Indoor Air Quality', href: '/services/indoor-air-quality-solutions' },
  ],
  'hvac-duct-sealing': [
    { name: 'HVAC Duct Repair', href: '/services/indoor-air-quality-solutions/hvac-duct-repair' },
    { name: 'Duct Installation', href: '/services/indoor-air-quality-solutions/duct-installation' },
    { name: 'HVAC Air Balancing', href: '/services/indoor-air-quality-solutions/hvac-air-balancing' },
    { name: 'AC Maintenance', href: '/services/air-conditioning-services/ac-maintenance' },
  ],
  'air-humidifiers': [
    { name: 'Indoor Air Quality', href: '/services/indoor-air-quality-solutions' },
    { name: 'HVAC Duct Sealing', href: '/services/indoor-air-quality-solutions/hvac-duct-sealing' },
    { name: 'Duct Installation', href: '/services/indoor-air-quality-solutions/duct-installation' },
    { name: 'Heating Maintenance', href: '/services/heating-services/heating-maintenance' },
  ],
  'duct-installation': [
    { name: 'HVAC Duct Repair', href: '/services/indoor-air-quality-solutions/hvac-duct-repair' },
    { name: 'HVAC Duct Sealing', href: '/services/indoor-air-quality-solutions/hvac-duct-sealing' },
    { name: 'HVAC Air Balancing', href: '/services/indoor-air-quality-solutions/hvac-air-balancing' },
    { name: 'HVAC Installation', href: '/services/hvac-services/hvac-installation' },
  ],
  'dryer-vent-cleaning': [
    { name: 'Indoor Air Quality', href: '/services/indoor-air-quality-solutions' },
    { name: 'HVAC Duct Repair', href: '/services/indoor-air-quality-solutions/hvac-duct-repair' },
    { name: 'Duct Installation', href: '/services/indoor-air-quality-solutions/duct-installation' },
    { name: 'AC Maintenance', href: '/services/air-conditioning-services/ac-maintenance' },
  ],
  'commercial-hvac': [
    { name: 'HVAC Installation', href: '/services/hvac-services/hvac-installation' },
    { name: 'HVAC Replacement', href: '/services/hvac-services/hvac-replacement' },
    { name: 'Duct Installation', href: '/services/indoor-air-quality-solutions/duct-installation' },
    { name: 'Emergency HVAC Repair', href: '/services/hvac-services/emergency-hvac-repair' },
  ],
};

// Helper: get related links by key or fallback to generic 4
export function getRelated(key: string): LinkItem[] {
  return relatedMap[key] ?? allServices.slice(0, 4);
}

// ── Compatibility aliases (used by ServicePageLayout / Footer) ──
export const hubServices = serviceCategories;
export const serviceLinks = {
  hub: { name: 'All Services', href: '/services' },
  airConditioning: { name: 'Air Conditioning', href: '/services/air-conditioning-services' },
  acRepair: { name: 'AC Repair', href: '/services/air-conditioning-services/ac-repair' },
  acInstallation: { name: 'AC Installation', href: '/services/air-conditioning-services/air-conditioning-installation' },
  acMaintenance: { name: 'AC Maintenance', href: '/services/air-conditioning-services/ac-maintenance' },
  emergencyAc: { name: 'Emergency AC Repair', href: '/services/air-conditioning-services/emergency-ac-repair' },
  miniSplit: { name: 'Mini Split Installation', href: '/services/air-conditioning-services/mini-split-installation' },
  ductless: { name: 'Ductless Mini-Split Services', href: '/services/ductless-mini-split-services' },
  heating: { name: 'Heating Services', href: '/services/heating-services' },
  heatingRepair: { name: 'Heating Repair', href: '/services/heating-services/heating-repair' },
  heatingMaintenance: { name: 'Heating Maintenance', href: '/services/heating-services/heating-maintenance' },
  heatingInstallation: { name: 'Heating Installation', href: '/services/heating-services/heating-installation' },
  hvac: { name: 'HVAC Services', href: '/services/hvac-services' },
  hvacRepair: { name: 'HVAC Repair', href: '/services/hvac-services/hvac-repair' },
  hvacInstallation: { name: 'HVAC Installation', href: '/services/hvac-services/hvac-installation' },
  hvacReplacement: { name: 'HVAC Replacement', href: '/services/hvac-services/hvac-replacement' },
  emergencyHvac: { name: 'Emergency HVAC Repair', href: '/services/hvac-services/emergency-hvac-repair' },
  thermostat: { name: 'Thermostat Services', href: '/services/thermostat-services' },
  iaq: { name: 'Indoor Air Quality', href: '/services/indoor-air-quality-solutions' },
  ductCleaning: { name: 'Duct Cleaning', href: '/services/indoor-air-quality-solutions/duct-cleaning' },
  airHumidifiers: { name: 'HVAC Humidifier', href: '/services/indoor-air-quality-solutions/air-humidifiers' },
  ductInstall: { name: 'Duct Installation', href: '/services/indoor-air-quality-solutions/duct-installation' },
  ductRepair: { name: 'Duct Repair', href: '/services/indoor-air-quality-solutions/hvac-duct-repair' },
  ductSealing: { name: 'Duct Sealing', href: '/services/indoor-air-quality-solutions/hvac-duct-sealing' },
  airBalancing: { name: 'Air Balancing', href: '/services/indoor-air-quality-solutions/hvac-air-balancing' },
  dryerVent: { name: 'Dryer Vent Cleaning', href: '/services/indoor-air-quality-solutions/dryer-vent-cleaning' },
  commercial: { name: 'Commercial HVAC', href: '/services/commercial-hvac-services' },
} as const;
export const areaLinks = serviceAreas;

// Blog -> service mapping (for [...slug].astro)
export const blogServiceMap: Record<string, LinkItem[]> = {
  'anaheim-ac-repair-guide': [allServices[1], allServices[2], allServices[0]],
  'ac-repair-newport-beach-coastal': [allServices[0], allServices[12], allServices[11]],
  'ac-repair-orange-county-geography': [allServices[1], allServices[7], allServices[11]],
  'ac-repair-los-angeles-city-strain': [allServices[1], allServices[2], allServices[7]],
  'furnace-repair-rancho-santa-margarita': [allServices[4], allServices[5], allServices[0]],
  'furnace-repair-los-angeles-mild-climate': [allServices[4], allServices[6], allServices[7]],
  'furnace-installation-laguna-hills': [allServices[6], allServices[4], allServices[7]],
  'heating-repair-los-angeles-equipment-types': [allServices[4], allServices[5], allServices[16]],
  'ac-installation-los-angeles-planning': [allServices[1], allServices[7], allServices[3]],
  'ac-installation-los-angeles-guide': [allServices[1], allServices[7], allServices[0]],
  'heating-repairs-los-angeles-guide': [allServices[4], allServices[5], allServices[9]],
  'emergency-heating-repair': [allServices[9], allServices[4], allServices[7]],
  'heater-died-2am': [allServices[9], allServices[4], allServices[5]],
  'why-ac-dies-in-july': [allServices[2], allServices[0], allServices[8]],
  'ac-will-quit': [allServices[0], allServices[8], allServices[7]],
  'ac-just-died-what-to-do': [allServices[2], allServices[1], allServices[0]],
  'ac-blowing-warm-air': [allServices[1], allServices[0], allServices[11]],
  'beat-the-heat-ac-guide': [allServices[1], allServices[3], allServices[0]],
  'commercial-hvac-mistakes': [allServices[16], allServices[7], allServices[8]],
  'commercial-hvac-services-guide': [allServices[16], allServices[9], allServices[7]],
  'skipping-hvac-maintenance-costs-more': [allServices[0], allServices[5], allServices[7]],
  'seasonal-hvac-maintenance': [allServices[0], allServices[5], allServices[7]],
  'hvac-replacement': [allServices[8], allServices[7], allServices[1]],
  'set-it-and-forget-it-hvac': [allServices[0], allServices[5], allServices[17]],
  'home-comfort-habit': [allServices[17], allServices[12], allServices[13]],
  'split-system-installation': [allServices[3], allServices[1], allServices[7]],
  'ac-repair-anaheim-same-day-emergency': [allServices[2], allServices[0], allServices[1]],
  'hvac-maintenance-service-what-a-real-tune-up-includes': [allServices[0], allServices[5], allServices[9]],
  'new-hvac-system-installation-what-to-verify': [allServices[7], allServices[8], allServices[1]],
  'ac-repair-anaheim-warning-signs-common-failures': [allServices[2], allServices[0], allServices[1]],
  'hvac-system-inspection': [allServices[0], allServices[5], allServices[17]],
  'hvac-duct-repair-stanton-ca': [allServices[11], allServices[12], allServices[10]],
  'hvac-system-inspection-stanton-ca': [allServices[0], allServices[10], allServices[11]],
  'is-duct-cleaning-worth-it-orange-county': [allServices[20], allServices[12], allServices[10]],
  'why-house-feels-stuffy-with-ac-on-orange-county': [allServices[10], allServices[12], allServices[17]],
  'heater-blowing-cold-air-orange-county': [allServices[4], allServices[5], allServices[9]],
  'heat-pump-vs-furnace-orange-county': [allServices[6], allServices[8], allServices[5]],
  'ac-smells-musty-burning-orange-county': [allServices[18], allServices[0], allServices[20]],
  'hvac-replacement-cost-orange-county': [allServices[8], allServices[7], allServices[6]],
  'thermostat-blank-not-responding-orange-county': [allServices[22], allServices[18], allServices[19]],
  'how-long-does-ac-last-orange-county': [allServices[18], allServices[0], allServices[8]],
  'ac-leaking-water-orange-county': [allServices[18], allServices[0], allServices[2]],
  'what-size-ac-do-i-need-orange-county': [allServices[1], allServices[7], allServices[8]],
  'furnace-making-noise-orange-county': [allServices[4], allServices[5], allServices[9]],
  'winter-energy-bill-high-orange-county': [allServices[5], allServices[4], allServices[12]],
  'whole-home-air-purifier-worth-it-orange-county': [allServices[17], allServices[20], allServices[12]],
  'smart-thermostat-worth-it-orange-county': [allServices[22], allServices[0], allServices[5]],
};

// Blog -> 1-2 relevant city pages (rendered as contextual links on each post)
export const blogCityMap: Record<string, string[]> = {
  'ac-blowing-warm-air': ['anaheim', 'orange-county'],
  'ac-installation-los-angeles-guide': ['los-angeles', 'orange-county'],
  'ac-installation-los-angeles-planning': ['los-angeles', 'orange-county'],
  'ac-just-died-what-to-do': ['anaheim', 'orange-county'],
  'ac-leaking-water-orange-county': ['irvine', 'santa-ana'],
  'ac-repair-anaheim-same-day-emergency': ['anaheim', 'orange'],
  'ac-repair-anaheim-warning-signs-common-failures': ['anaheim', 'orange-county'],
  'ac-repair-los-angeles-city-strain': ['los-angeles', 'orange-county'],
  'ac-repair-newport-beach-coastal': ['newport-beach', 'costa-mesa'],
  'ac-repair-orange-county-geography': ['orange-county', 'irvine'],
  'ac-smells-musty-burning-orange-county': ['anaheim', 'irvine'],
  'ac-will-quit': ['orange-county', 'anaheim'],
  'anaheim-ac-repair-guide': ['anaheim', 'fullerton'],
  'beat-the-heat-ac-guide': ['orange-county', 'santa-ana'],
  'commercial-hvac-mistakes': ['orange-county', 'los-angeles'],
  'commercial-hvac-services-guide': ['orange-county', 'los-angeles'],
  'emergency-heating-repair': ['orange-county', 'anaheim'],
  'furnace-installation-laguna-hills': ['laguna-hills', 'mission-viejo'],
  'furnace-making-noise-orange-county': ['anaheim', 'fullerton'],
  'furnace-repair-los-angeles-mild-climate': ['los-angeles', 'orange-county'],
  'furnace-repair-rancho-santa-margarita': ['rancho-santa-margarita', 'mission-viejo'],
  'heat-pump-vs-furnace-orange-county': ['irvine', 'orange-county'],
  'heater-blowing-cold-air-orange-county': ['anaheim', 'irvine'],
  'heater-died-2am': ['orange-county', 'anaheim'],
  'heating-repair-los-angeles-equipment-types': ['los-angeles', 'orange-county'],
  'heating-repairs-los-angeles-guide': ['los-angeles', 'orange-county'],
  'home-comfort-habit': ['orange-county', 'irvine'],
  'how-long-does-ac-last-orange-county': ['anaheim', 'irvine'],
  'hvac-duct-repair-stanton-ca': ['stanton', 'orange-county'],
  'hvac-maintenance-service-what-a-real-tune-up-includes': ['anaheim', 'irvine'],
  'hvac-replacement': ['orange-county', 'anaheim'],
  'hvac-replacement-cost-orange-county': ['irvine', 'anaheim'],
  'hvac-system-inspection': ['orange-county', 'los-angeles'],
  'hvac-system-inspection-stanton-ca': ['stanton', 'orange-county'],
  'is-duct-cleaning-worth-it-orange-county': ['irvine', 'mission-viejo'],
  'new-hvac-system-installation-what-to-verify': ['laguna-hills', 'los-angeles'],
  'seasonal-hvac-maintenance': ['orange-county', 'fullerton'],
  'set-it-and-forget-it-hvac': ['orange-county', 'irvine'],
  'skipping-hvac-maintenance-costs-more': ['anaheim', 'orange-county'],
  'smart-thermostat-worth-it-orange-county': ['irvine', 'anaheim'],
  'split-system-installation': ['orange-county', 'irvine'],
  'thermostat-blank-not-responding-orange-county': ['irvine', 'anaheim'],
  'what-size-ac-do-i-need-orange-county': ['irvine', 'huntington-beach'],
  'whole-home-air-purifier-worth-it-orange-county': ['irvine', 'newport-beach'],
  'why-ac-dies-in-july': ['anaheim', 'orange-county'],
  'why-house-feels-stuffy-with-ac-on-orange-county': ['irvine', 'orange-county'],
  'winter-energy-bill-high-orange-county': ['irvine', 'yorba-linda'],
};

// Service page -> 2-3 related blog posts (all 47 posts covered by at least one service page)
export const serviceBlogMap: Record<string, string[]> = {
  '/services': ['anaheim-ac-repair-guide', 'beat-the-heat-ac-guide', 'skipping-hvac-maintenance-costs-more'],
  '/service': ['ac-repair-newport-beach-coastal', 'furnace-repair-los-angeles-mild-climate', 'furnace-repair-rancho-santa-margarita'],
  '/service/hvac-services': ['heating-repair-los-angeles-equipment-types', 'hvac-replacement', 'hvac-maintenance-service-what-a-real-tune-up-includes'],
  '/services/air-conditioning-services': ['ac-installation-los-angeles-guide', 'ac-smells-musty-burning-orange-county', 'ac-repair-orange-county-geography'],
  '/services/air-conditioning-services/ac-maintenance': ['hvac-maintenance-service-what-a-real-tune-up-includes', 'seasonal-hvac-maintenance', 'ac-will-quit'],
  '/services/air-conditioning-services/ac-repair': ['ac-blowing-warm-air', 'ac-leaking-water-orange-county', 'ac-repair-anaheim-warning-signs-common-failures'],
  '/services/air-conditioning-services/air-conditioning-installation': ['ac-installation-los-angeles-planning', 'ac-installation-los-angeles-guide', 'what-size-ac-do-i-need-orange-county'],
  '/services/air-conditioning-services/emergency-ac-repair': ['ac-repair-anaheim-same-day-emergency', 'ac-just-died-what-to-do', 'why-ac-dies-in-july'],
  '/services/air-conditioning-services/mini-split-installation': ['split-system-installation', 'heat-pump-vs-furnace-orange-county', 'ac-installation-los-angeles-planning'],
  '/services/commercial-hvac-services': ['commercial-hvac-services-guide', 'commercial-hvac-mistakes', 'hvac-replacement-cost-orange-county'],
  '/services/ductless-mini-split-services': ['split-system-installation', 'heat-pump-vs-furnace-orange-county', 'home-comfort-habit'],
  '/services/heating-services': ['heating-repairs-los-angeles-guide', 'seasonal-hvac-maintenance', 'furnace-making-noise-orange-county'],
  '/services/heating-services/heating-installation': ['furnace-installation-laguna-hills', 'heat-pump-vs-furnace-orange-county', 'new-hvac-system-installation-what-to-verify'],
  '/services/heating-services/heating-maintenance': ['seasonal-hvac-maintenance', 'furnace-making-noise-orange-county', 'winter-energy-bill-high-orange-county'],
  '/services/heating-services/heating-repair': ['heater-blowing-cold-air-orange-county', 'heater-died-2am', 'emergency-heating-repair'],
  '/services/hvac-services': ['hvac-system-inspection', 'hvac-maintenance-service-what-a-real-tune-up-includes', 'set-it-and-forget-it-hvac'],
  '/services/hvac-services/emergency-hvac-repair': ['emergency-heating-repair', 'heater-died-2am', 'ac-just-died-what-to-do'],
  '/services/hvac-services/hvac-installation': ['new-hvac-system-installation-what-to-verify', 'ac-installation-los-angeles-planning', 'hvac-replacement'],
  '/services/hvac-services/hvac-repair': ['hvac-replacement-cost-orange-county', 'ac-repair-los-angeles-city-strain', 'hvac-system-inspection'],
  '/services/hvac-services/hvac-replacement': ['hvac-replacement-cost-orange-county', 'hvac-replacement', 'how-long-does-ac-last-orange-county'],
  '/services/indoor-air-quality-solutions': ['is-duct-cleaning-worth-it-orange-county', 'why-house-feels-stuffy-with-ac-on-orange-county', 'whole-home-air-purifier-worth-it-orange-county'],
  '/services/indoor-air-quality-solutions/air-humidifiers': ['why-house-feels-stuffy-with-ac-on-orange-county', 'winter-energy-bill-high-orange-county', 'is-duct-cleaning-worth-it-orange-county'],
  '/services/indoor-air-quality-solutions/dryer-vent-cleaning': ['whole-home-air-purifier-worth-it-orange-county', 'is-duct-cleaning-worth-it-orange-county', 'why-house-feels-stuffy-with-ac-on-orange-county'],
  '/services/indoor-air-quality-solutions/duct-cleaning': ['is-duct-cleaning-worth-it-orange-county', 'why-house-feels-stuffy-with-ac-on-orange-county', 'hvac-system-inspection'],
  '/services/indoor-air-quality-solutions/duct-installation': ['hvac-duct-repair-stanton-ca', 'ac-installation-los-angeles-planning', 'hvac-replacement'],
  '/services/indoor-air-quality-solutions/hvac-air-balancing': ['why-house-feels-stuffy-with-ac-on-orange-county', 'hvac-system-inspection', 'hvac-system-inspection-stanton-ca'],
  '/services/indoor-air-quality-solutions/hvac-duct-repair': ['hvac-duct-repair-stanton-ca', 'hvac-system-inspection-stanton-ca', 'why-house-feels-stuffy-with-ac-on-orange-county'],
  '/services/indoor-air-quality-solutions/hvac-duct-sealing': ['hvac-duct-repair-stanton-ca', 'hvac-system-inspection-stanton-ca', 'whole-home-air-purifier-worth-it-orange-county'],
  '/services/thermostat-services': ['thermostat-blank-not-responding-orange-county', 'smart-thermostat-worth-it-orange-county', 'home-comfort-habit'],
};

export function getBlogCitySlugs(slug: string): string[] {
  return blogCityMap[slug] ?? [];
}

export function getRelatedBlogSlugs(servicePath: string): string[] {
  const path = servicePath.replace(/\/+$/, '') || '/';
  return serviceBlogMap[path] ?? serviceBlogMap['/services'] ?? [];
}
