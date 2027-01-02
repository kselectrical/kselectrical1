import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { ACService } from './services/ACService';
import { ROService } from './services/ROService';
import { ElectricianService } from './services/ElectricianService';
import { WashingMachineRepair } from './services/WashingMachineRepair';
import { RefrigeratorRepair } from './services/RefrigeratorRepair';
import { ChimneyService } from './services/ChimneyService';
import { GeyserService } from './services/GeyserService';
import { FanService } from './services/FanService';
import { LightService } from './services/LightService';
import { HomeInstallations } from './services/HomeInstallations';
import { MicrowaveService } from './services/MicrowaveService';
import type { TechnicalService, CartItem } from '../types';
import type { BusinessConfig } from '../data';
import { getServiceBySlug } from '../serviceCatalog';

interface LocalLandingPageProps {
  services: TechnicalService[];
  cart: Record<string, CartItem>;
  onAddToCart: (service: TechnicalService, brand?: string) => void;
  onRemoveFromCart: (serviceId: string, brand?: string) => void;
  businessConfig: BusinessConfig;
}

const SERVICE_PREFIXES = [
  'ac-service',
  'ac-repair',
  'ac-installation',
  'ro-service',
  'electrician-service',
  'electrician',
  'washing-machine-repair',
  'refrigerator-repair',
  'chimney-service',
  'geyser-service',
  'fan-service',
  'light-service',
  'home-installations',
  'microwave-service',
];

const normalizeLocationName = (slug: string): string => {
  if (slug === 'gaur-city-1') return 'Gaur City 1';
  if (slug === 'gaur-city-2') return 'Gaur City 2';
  if (slug === 'char-murti') return 'Char Murti (Gaur Chowk)';
  if (slug === 'ek-murti') return 'Ek Murti Chowk';
  if (slug === 'noida-extension') return 'Noida Extension';
  if (slug === 'greater-noida-west') return 'Greater Noida West';
  if (slug === 'crossing-republik' || slug === 'crossings-republik') return 'Crossings Republik';
  if (slug === 'sector-16b') return 'Sector 16B';
  if (slug === 'techzone-4') return 'Techzone 4';
  if (slug === 'sector-4') return 'Sector 4';
  if (slug === 'ghaziabad') return 'Ghaziabad';

  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
};

const VALID_HUBS = [
  'gaur-city-1',
  'gaur-city-2',
  'char-murti',
  'ek-murti',
  'noida-extension',
  'greater-noida-west',
  'crossings-republik',
  'sector-16b',
  'techzone-4',
  'sector-4',
  'ghaziabad',
  'indirapuram',
  'vaishali',
  'vasundhara',
  'raj-nagar-extension',
  'noida-sector-62',
];

export const LocalLandingPage: React.FC<LocalLandingPageProps> = (props) => {
  const { serviceSlug, locationSlug } = useParams<{ serviceSlug: string; locationSlug: string }>();

  if (!serviceSlug || !locationSlug) {
    return <Navigate to="/404" replace />;
  }

  const cleanService = serviceSlug.toLowerCase();
  const cleanLocation = locationSlug.toLowerCase();
  const canonicalService =
    cleanService === 'ac-repair' || cleanService === 'ac-installation'
      ? 'ac-service'
      : cleanService === 'electrician'
      ? 'electrician-service'
      : cleanService;

  if (cleanLocation === 'crossing-republik') {
    return <Navigate to={`/services/${canonicalService}/crossings-republik`} replace />;
  }

  if (
    (cleanService === 'ac-repair' || cleanService === 'ac-installation' || cleanService === 'electrician') &&
    VALID_HUBS.includes(cleanLocation)
  ) {
    return <Navigate to={`/services/${canonicalService}/${cleanLocation}`} replace />;
  }

  // If this location was pruned as a thin/zero-traffic variant, consolidate to parent canonical service
  if (!VALID_HUBS.includes(cleanLocation)) {
    const parentTarget = `/services/${canonicalService}`;
    return <Navigate to={parentTarget} replace />;
  }

  const catalogEntry = getServiceBySlug(cleanService);

  if (!SERVICE_PREFIXES.includes(cleanService) && !catalogEntry) {
    return <Navigate to="/404" replace />;
  }

  const cityName = normalizeLocationName(cleanLocation);

  // Render correct primary category service component dynamically with city scope
  if (cleanService === 'ac-service') return <ACService {...props} cityName={cityName} />;
  if (cleanService === 'ac-repair') return <ACService {...props} cityName={cityName} customServiceType="ac-repair" />;
  if (cleanService === 'ac-installation') return <ACService {...props} cityName={cityName} customServiceType="ac-installation" />;
  if (cleanService === 'ro-service') return <ROService {...props} cityName={cityName} />;
  if (cleanService === 'electrician-service' || cleanService === 'electrician') {
    return <ElectricianService {...props} cityName={cityName} />;
  }
  if (cleanService === 'washing-machine-repair') return <WashingMachineRepair {...props} cityName={cityName} />;
  if (cleanService === 'refrigerator-repair') return <RefrigeratorRepair {...props} cityName={cityName} />;
  if (cleanService === 'chimney-service') return <ChimneyService {...props} cityName={cityName} />;
  if (cleanService === 'geyser-service') return <GeyserService {...props} cityName={cityName} />;
  if (cleanService === 'fan-service') return <FanService {...props} cityName={cityName} />;
  if (cleanService === 'light-service') return <LightService {...props} cityName={cityName} />;
  if (cleanService === 'home-installations') return <HomeInstallations {...props} cityName={cityName} />;
  if (cleanService === 'microwave-service') return <MicrowaveService {...props} cityName={cityName} />;

  // If cleanService is a specific catalog entry slug (e.g. inverter-battery-service, fan-repair),
  // preserve its exact serviceSlug & serviceName so local SEO title, H1 & canonical match it accurately.
  if (catalogEntry) {
    const cat = catalogEntry.category.toLowerCase();
    const slug = catalogEntry.slug.toLowerCase();
    const specificProps = {
      ...props,
      cityName,
      customServiceSlug: catalogEntry.slug,
      customServiceName: catalogEntry.title,
    };

    if (cat.includes('ac')) return <ACService {...specificProps} />;
    if (cat.includes('fan')) return <FanService {...specificProps} />;
    if (cat.includes('light')) return <LightService {...specificProps} />;
    if (cat.includes('electrician')) return <ElectricianService {...specificProps} />;
    if (cat.includes('home installations')) return <HomeInstallations {...specificProps} />;
    if (cat.includes('appliance repair') || cat.includes('appliance')) {
      if (slug.includes('ro')) return <ROService {...specificProps} />;
      if (slug.includes('washing')) return <WashingMachineRepair {...specificProps} />;
      if (slug.includes('geyser')) return <GeyserService {...specificProps} />;
      if (slug.includes('refrigerator') || slug.includes('fridge')) return <RefrigeratorRepair {...specificProps} />;
      if (slug.includes('microwave')) return <MicrowaveService {...specificProps} />;
      if (slug.includes('chimney')) return <ChimneyService {...specificProps} />;
      return <WashingMachineRepair {...specificProps} />;
    }
    return <ACService {...specificProps} />;
  }

  return <Navigate to="/404" replace />;
};

export default LocalLandingPage;
