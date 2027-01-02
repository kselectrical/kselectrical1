import React from 'react';
import { BaseServicePage } from './BaseServicePage';
import type { TechnicalService, CartItem } from '../../types';
import type { BusinessConfig } from '../../data';

interface GeyserServiceProps {
  cityName?: string;
  customServiceSlug?: string;
  customServiceName?: string;
  services: TechnicalService[];
  cart: Record<string, CartItem>;
  onAddToCart: (service: TechnicalService, brand?: string) => void;
  onRemoveFromCart: (serviceId: string, brand?: string) => void;
  businessConfig: BusinessConfig;
}

export const GeyserService: React.FC<GeyserServiceProps> = (props) => {
  const benefits = [
    "Winter Rapid Response: 30-minute guaranteed doorstep arrival across Gaur City 1, Gaur City 2, Noida Extension, and Greater Noida West.",
    "Safety Standards: Multi-point thermostat and auto-cutout calibration to prevent dry heating and electrical leakage shocks.",
    "Hard Water Scale Removal: Specialized food-grade chemical descaling for high-TDS water common in Gaur City high-rise societies.",
    "Leak-Proof CPVC Fittings: High-temperature CPVC thread sealing and pressure release valve checks to prevent water dripping.",
    "Transparent Upfront Pricing: Fixed diagnostic fee adjusted on repair, upfront quote before work begins, and 30-day post-service warranty."
  ];

  const processSteps = [
    "Doorstep Diagnostic: Testing 16A power socket, thermostat sensor continuity, and auto-cutoff tripping threshold.",
    "Tank Draining & Flushing: Safely draining the tank to flush out calcium flakes, rust, and heavy mineral sediment.",
    "Heating Element Descaling: Scraping hard-water scale from the copper heating element and testing the magnesium anode rod.",
    "Electrical Leakage Test: Verifying insulation resistance with a digital multimeter to ensure complete shock-free operation."
  ];

  const faqs = [
    {
      q: "Why is my geyser water not heating at all during winter?",
      a: "This is commonly caused by a scaled or burnt copper heating element, a tripped thermostat safety cutout, or a burnt 16A power socket. Our technician tests all components on-site and replaces failed parts with 100% genuine spares."
    },
    {
      q: "Does hard water in Gaur City & Greater Noida West damage geysers?",
      a: "Yes. Borewell and high-TDS water across Greater Noida West causes heavy limescale crusting on the heating rod within 6-12 months. This increases your electricity bill by up to 40% and burns out the element. Our annual chemical descaling service restores 100% heating efficiency."
    },
    {
      q: "Why is water leaking from the bottom of my geyser?",
      a: "Water leakage is typically caused by rusted braided connector pipes, high high-rise water pressure triggering the pressure release valve (PRV), or worn-out gasket seals. We replace pipes and seals on spot."
    },
    {
      q: "Can your electrician check room heaters, blowers, and 16A winter power points?",
      a: "Yes! Running 2000W geysers, blowers, or oil heaters on standard sockets can melt wiring. Our certified electrician tests circuit loads, installs heavy-duty 16A/25A MCBs, and ensures your home wiring is safe."
    },
    {
      q: "How quickly can a technician arrive in Gaur City?",
      a: "Because our team is locally based in Gaur City and Noida Extension, we reach your society within 30 to 45 minutes of booking."
    }
  ];

  /** Point 1: Geyser-specific clickable symptoms */
  const symptoms = [
    {
      title: "Geyser Not Heating Water",
      cause: "If the indicator light is ON but water stays cold, the heating element has likely burnt out due to hard-water scale buildup. If the indicator stays OFF, check the thermostat safety cutout (it may have tripped) or the power supply at the MCB panel."
    },
    {
      title: "Water Leaking from Geyser Bottom",
      cause: "Bottom leakage usually means the pressure relief valve (PRV) is releasing excess pressure — often due to high incoming water pressure above 6 bar. It can also indicate a rusted or cracked internal tank lining that needs immediate replacement."
    },
    {
      title: "Geyser Taking Too Long to Heat",
      cause: "Slow heating is caused by thick calcium/limescale deposits on the heating element — acting as insulation and blocking heat transfer. A descaling service typically restores heating speed by 40–60%."
    },
    {
      title: "Geyser Making Popping / Sizzling Sounds",
      cause: "Popping sounds during heating are caused by steam bubbles escaping from under hard mineral deposits crusted on the heating element. This indicates an urgent need for descaling before the element burns out completely."
    },
    {
      title: "Mild Electric Shock or Tingling from Water",
      cause: "This is an electrical emergency. It means the heating element's insulation has failed, allowing live current to enter the water. Turn off the geyser MCB immediately and call us — do not use the tap until it is fixed."
    }
  ];

  /** Point 4: Related services — user can jump to installation or uninstallation in 1 click */
  const relatedServices = [
    { label: 'Geyser Installation', path: '/services/geyser-installation', icon: '🔧', price: '₹499' },
    { label: 'Geyser Uninstallation', path: '/services/geyser-uninstallation', icon: '🔩', price: '₹349' },
    { label: 'Electrician Service', path: '/services/electrician-service', icon: '⚡', price: '₹79' },
    { label: 'RO Water Purifier Service', path: '/services/ro-service', icon: '💧', price: '₹299' }
  ];

  return (
    <BaseServicePage
      {...props}
      serviceSlug={props.customServiceSlug || "geyser-service"}
      serviceName={props.customServiceName || "Geyser & Water Heater Service"}
      overviewText="Fast 30-min doorstep geyser repair, heating element replacement, chemical tank descaling, thermostat tripping fixes, and water heater installation across Gaur City 1, Gaur City 2, Noida Extension, and Greater Noida West."
      benefits={benefits}
      processSteps={processSteps}
      faqs={faqs}
      symptoms={symptoms}
      relatedServices={relatedServices}
      catalogCategory="Appliance Repair"
      catalogSubcategory="Geyser"
    />
  );
};
export default GeyserService;

