export interface SocietyInfo {
  name: string;
  hindiName: string;
  zone: 'Gaur City 1' | 'Gaur City 2' | 'Char Murti' | 'Ek Murti' | 'Sector 16B' | 'Techzone 4' | 'Sector 4';
  hubSlug: string;
  sector: string;
  pincode: string;
  avgArrivalTimeMinutes: number;
  popularServices: string[];
}

export const GREATER_NOIDA_WEST_SOCIETIES: SocietyInfo[] = [
  // ── Gaur City 1 Zone ────────────────────────────────────────────────────────
  {
    name: 'Gaur City 1 - 1st Avenue',
    hindiName: 'गौर सिटी 1 - फर्स्ट एवेन्यू',
    zone: 'Gaur City 1',
    hubSlug: 'gaur-city-1',
    sector: 'Sector 4',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Jet Wash Service', 'Electrician', 'RO Filter Replacement']
  },
  {
    name: 'Gaur City 1 - 2nd Avenue',
    hindiName: 'गौर सिटी 1 - सेकंड एवेन्यू',
    zone: 'Gaur City 1',
    hubSlug: 'gaur-city-1',
    sector: 'Sector 4',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Gas Refill', 'Switchboard Repair', 'Washing Machine Repair']
  },
  {
    name: 'Gaur City 1 - 4th Avenue',
    hindiName: 'गौर सिटी 1 - फोर्थ एवेन्यू',
    zone: 'Gaur City 1',
    hubSlug: 'gaur-city-1',
    sector: 'Sector 4',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Repair', 'Ceiling Fan Installation', 'Kitchen Chimney Service']
  },
  {
    name: 'Gaur City 1 - 5th Avenue',
    hindiName: 'गौर सिटी 1 - फिफ्थ एवेन्यू',
    zone: 'Gaur City 1',
    hubSlug: 'gaur-city-1',
    sector: 'Sector 4',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Installation', 'Emergency Electrician', 'Refrigerator Repair']
  },
  {
    name: 'Gaur City 1 - 6th Avenue',
    hindiName: 'गौर सिटी 1 - सिक्स्थ एवेन्यू',
    zone: 'Gaur City 1',
    hubSlug: 'gaur-city-1',
    sector: 'Sector 4',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Service', 'MCB Tripping Fix', 'Geyser Service']
  },
  {
    name: 'Gaur City 1 - 7th Avenue',
    hindiName: 'गौर सिटी 1 - सेवंथ एवेन्यू',
    zone: 'Gaur City 1',
    hubSlug: 'gaur-city-1',
    sector: 'Sector 4',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['Split AC Deep Clean', 'RO Purifier Repair', 'LED Panel Light Fitting']
  },
  {
    name: 'Gaur Saundaryam',
    hindiName: 'गौर सौंदर्यम (चार मूर्ति के पास)',
    zone: 'Gaur City 1',
    hubSlug: 'char-murti',
    sector: 'Techzone 4 / Sector 4',
    pincode: '201306',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Jet Wash', 'Chandelier Installation', 'Inverter Battery Check']
  },

  // ── Gaur City 2 Zone ────────────────────────────────────────────────────────
  {
    name: 'Gaur City 2 - 10th Avenue',
    hindiName: 'गौर सिटी 2 - 10th एवेन्यू',
    zone: 'Gaur City 2',
    hubSlug: 'gaur-city-2',
    sector: 'Sector 16C',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Repair & Diagnostics', 'Electrician', 'RO Membrane Change']
  },
  {
    name: 'Gaur City 2 - 11th Avenue',
    hindiName: 'गौर सिटी 2 - 11th एवेन्यू',
    zone: 'Gaur City 2',
    hubSlug: 'gaur-city-2',
    sector: 'Sector 16C',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Gas Charging', 'Washing Machine Motor Repair', 'Switch Socket Fix']
  },
  {
    name: 'Gaur City 2 - 12th Avenue',
    hindiName: 'गौर सिटी 2 - 12th एवेन्यू',
    zone: 'Gaur City 2',
    hubSlug: 'gaur-city-2',
    sector: 'Sector 16C',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Maintenance', 'BLDC Fan Installation', 'Microwave Repair']
  },
  {
    name: 'Gaur City 2 - 14th Avenue',
    hindiName: 'गौर सिटी 2 - 14th एवेन्यू',
    zone: 'Gaur City 2',
    hubSlug: 'gaur-city-2',
    sector: 'Sector 16C',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Jet Wash', 'House Wiring Tracing', 'Kitchen Chimney Degreasing']
  },
  {
    name: 'Gaur City 2 - 16th Avenue',
    hindiName: 'गौर सिटी 2 - 16th एवेन्यू',
    zone: 'Gaur City 2',
    hubSlug: 'gaur-city-2',
    sector: 'Sector 16C',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC PCB Repair', 'Emergency Electrician', 'Refrigerator Gas Refill']
  },
  {
    name: 'Sanskriti Vihar / Radicon Vedantam',
    hindiName: 'संस्कृति विहार / रेडिकॉन वेदांतम',
    zone: 'Gaur City 2',
    hubSlug: 'gaur-city-2',
    sector: 'Sector 16C',
    pincode: '201301',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Service', 'RO Purifier Installation', 'Fan Repair']
  },

  // ── Char Murti (Gaur Chowk / Kisan Chowk) Zone ──────────────────────────────
  {
    name: 'Mahagun Mywoods',
    hindiName: 'महागुन मायवुड्स (चार मूर्ति के पास)',
    zone: 'Char Murti',
    hubSlug: 'char-murti',
    sector: 'Sector 16C',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Jet Pressure Wash', 'Emergency Electrician', 'Washing Machine Repair']
  },
  {
    name: 'Fusion Homes',
    hindiName: 'फ्यूजन होम्स (चार मूर्ति / किसान चौक)',
    zone: 'Char Murti',
    hubSlug: 'char-murti',
    sector: 'Techzone 4',
    pincode: '201306',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Gas Refill', 'Switchboard Replacement', 'RO Filter Service']
  },
  {
    name: 'Apex Golf Avenue',
    hindiName: 'एपेक्स गोल्फ एवेन्यू',
    zone: 'Char Murti',
    hubSlug: 'char-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Installation', 'Ceiling Panel Lights', 'Geyser Maintenance']
  },
  {
    name: 'Amrapali Golf Homes',
    hindiName: 'आम्रपाली गोल्फ होम्स',
    zone: 'Char Murti',
    hubSlug: 'char-murti',
    sector: 'Sector 4',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Repair', 'Electrician Doorstep Visit', 'Chimney Deep Cleaning']
  },

  // ── Ek Murti Chowk Belt (Eco Village, Panchsheel, Cherry County, Ace City) ──
  {
    name: 'Supertech Eco Village 1',
    hindiName: 'सुपरटेक इको विलेज 1 (एक मूर्ति के पास)',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Techzone 4',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Jet Wash Service', 'RO Water Purifier Filter', 'Electrician']
  },
  {
    name: 'Supertech Eco Village 2',
    hindiName: 'सुपरटेक इको विलेज 2',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Sector 16B',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Cooling Diagnostic', 'Emergency Electrician', 'Washing Machine Fix']
  },
  {
    name: 'Supertech Eco Village 3',
    hindiName: 'सुपरटेक इको विलेज 3',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Sector 16B',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Gas Topup', 'Switch Socket Repair', 'Refrigerator Gas Refill']
  },
  {
    name: 'Panchsheel Greens 1',
    hindiName: 'पंचशील ग्रीन्स 1',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Sector 16B',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Wet Wash', 'Inverter Battery Service', 'RO Membrane Replacement']
  },
  {
    name: 'Panchsheel Greens 2',
    hindiName: 'पंचशील ग्रीन्स 2',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Sector 16B',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['Split AC Uninstallation & Re-installation', 'Electrician', 'Geyser Repair']
  },
  {
    name: 'Cherry County',
    hindiName: 'चेरी काउंटी (एक मूर्ति के पास)',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Techzone 4',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Service', 'MCB Upgrade', 'Chimney High-Pressure Steam Degrease']
  },
  {
    name: 'Ace City',
    hindiName: 'एस सिटी (ग्रेटर नोएडा वेस्ट)',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Repair', 'BLDC Fan Fitting', 'RO Service']
  },
  {
    name: 'Ace Divino / Ace Aspire',
    hindiName: 'एस डिविनो / एस एस्पायर',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Jet Wash', 'Electrician Wiring Fix', 'Washing Machine Repair']
  },
  {
    name: 'Arihant Arden',
    hindiName: 'अरिहंत आर्डेन (सेक्टर 1)',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Gas Refill', 'Ceiling Light Repair', 'RO Water Purifier Service']
  },
  {
    name: 'Arihant Ambar',
    hindiName: 'अरिहंत अंबर (सेक्टर 1)',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Service', 'Electrician Doorstep Visit', 'Refrigerator Repair']
  },
  {
    name: 'Nirala Estate (Phase 1 & 2)',
    hindiName: 'निराला एस्टेट (फेज 1 और 2)',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Techzone 4 / Sector 16B',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Pressure Wash', 'Emergency Electrician', 'Kitchen Chimney Service']
  },
  {
    name: 'Nirala Aspire',
    hindiName: 'निराला एस्पायर (सेक्टर 16)',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Sector 16',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Repair', 'Switchboard Repair', 'Geyser Service']
  },
  {
    name: 'Stellar Jeevan',
    hindiName: 'स्टेलर जीवन (सेक्टर 1)',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Servicing', 'Electrician', 'RO Purifier Installation']
  },
  {
    name: 'Trident Embassy',
    hindiName: 'ट्राइडेंट एम्बेसी (सेक्टर 1)',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Gas Charging', 'Fan Repair', 'Washing Machine Deep Clean']
  },
  {
    name: 'Hawelia Valencia Homes',
    hindiName: 'हवेलिया वालेंसिया होम्स',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Jet Wash', 'Electrician', 'Refrigerator Repair']
  },
  {
    name: 'La Residentia',
    hindiName: 'ला रेजिडेंशिया (सेक्टर 1)',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Maintenance', 'House Wiring Tracing', 'RO Service']
  },
  {
    name: 'Express Astra',
    hindiName: 'एक्सप्रेस एस्ट्रा (सेक्टर 1)',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['Split AC Installation', 'Electrician', 'Geyser Repair']
  },
  {
    name: 'ATS Rhapsody & Nobility',
    hindiName: 'एटीएस रैप्सोडी और नोबिलिटी',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Sector 1 / Sector 4',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Diagnostics', 'Chandelier Installation', 'Chimney Service']
  },
  {
    name: 'Rise Resort Residences',
    hindiName: 'राइज रिसॉर्ट रेजिडेंसेस',
    zone: 'Ek Murti',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['VRV / Split AC Service', '3-Phase Electrician', 'RO Purifier Maintenance']
  }
];
