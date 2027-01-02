export interface SocietyInfo {
  name: string;
  hindiName: string;
  zone:
    | 'Gaur City 1'
    | 'Gaur City 2'
    | 'Char Murti'
    | 'Ek Murti'
    | 'Sector 16B'
    | 'Techzone 4'
    | 'Sector 4'
    | 'Sector 1'
    | 'Sector 10'
    | 'Sector 12'
    | 'Knowledge Park 5';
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
  },

  // ── Gaur City 2 / Sector 16C Additions ──────────────────────────────────────
  {
    name: 'Sam Palm Olympia (Phase 1, 2 & 3)',
    hindiName: 'सैम पाम ओलंपिया (फेज 1, 2 और 3)',
    zone: 'Gaur City 2',
    hubSlug: 'gaur-city-2',
    sector: 'Sector 16C',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Jet Wash Service', 'Electrician', 'RO Filter Replacement']
  },
  {
    name: 'VVIP Homes',
    hindiName: 'वीवीआईपी होम्स (सेक्टर 16C)',
    zone: 'Gaur City 2',
    hubSlug: 'gaur-city-2',
    sector: 'Sector 16C',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Gas Refill', 'Switchboard Repair', 'Kitchen Chimney Service']
  },
  {
    name: 'Divyansh Flora',
    hindiName: 'दिव्यांश फ्लोरा',
    zone: 'Gaur City 2',
    hubSlug: 'gaur-city-2',
    sector: 'Sector 16C',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Service', 'Washing Machine Repair', 'RO Service']
  },
  {
    name: 'Casa Woodstock',
    hindiName: 'कासा वुडस्टॉक',
    zone: 'Gaur City 2',
    hubSlug: 'gaur-city-2',
    sector: 'Sector 16C',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['Split AC Installation', 'MCB Tripping Fix', 'Geyser Service']
  },
  {
    name: 'Geotech Pristine Avenue',
    hindiName: 'जियोटेक प्रिस्टीन एवेन्यू',
    zone: 'Gaur City 2',
    hubSlug: 'gaur-city-2',
    sector: 'Sector 16C',
    pincode: '201301',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Jet Wash', 'Electrician Doorstep Visit', 'Refrigerator Repair']
  },
  {
    name: 'Wall Rock Aishwaryam',
    hindiName: 'वॉल रॉक ऐश्वर्यम',
    zone: 'Gaur City 2',
    hubSlug: 'gaur-city-2',
    sector: 'Sector 16C',
    pincode: '201301',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Repair & Diagnostics', 'Ceiling Fan Installation', 'RO Membrane Change']
  },
  {
    name: 'Krishna Apra Royal Court',
    hindiName: 'कृष्णा अपरा रॉयल कोर्ट',
    zone: 'Gaur City 2',
    hubSlug: 'gaur-city-2',
    sector: 'Sector 16C',
    pincode: '201301',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Service', 'Emergency Electrician', 'Microwave Repair']
  },

  // ── Gaur City 1 / Sector 4 Additions ────────────────────────────────────────
  {
    name: 'Amrapali Centurian Park Terrace Homes',
    hindiName: 'आम्रपाली सेंचुरियन पार्क टेरेस होम्स',
    zone: 'Gaur City 1',
    hubSlug: 'gaur-city-1',
    sector: 'Sector 4',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Jet Wash Service', '3-Phase Electrician', 'RO Water Purifier Service']
  },
  {
    name: 'Gaur City Center',
    hindiName: 'गौर सिटी सेंटर',
    zone: 'Gaur City 1',
    hubSlug: 'gaur-city-1',
    sector: 'Sector 4',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['Commercial AC Service', 'Switchboard & MCB Upgrade', 'Chandelier & LED Panel Fitting']
  },
  {
    name: 'Boulevard Walk',
    hindiName: 'बुलेवार्ड वॉक (गौर सिटी 1)',
    zone: 'Gaur City 1',
    hubSlug: 'gaur-city-1',
    sector: 'Sector 4',
    pincode: '201301',
    avgArrivalTimeMinutes: 15,
    popularServices: ['Split AC Repair', 'Emergency Electrician', 'Geyser & RO Service']
  },

  // ── Sector 16B High-Rise Belt ───────────────────────────────────────────────
  {
    name: 'Ajnara Homes',
    hindiName: 'अजनारा होम्स (सेक्टर 16B)',
    zone: 'Sector 16B',
    hubSlug: 'sector-16b',
    sector: 'Sector 16B',
    pincode: '201306',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Jet Wash Service', 'Emergency Electrician', 'Kitchen Chimney Cleaning']
  },
  {
    name: 'Ajnara Le Garden',
    hindiName: 'अजनारा ले गार्डन',
    zone: 'Sector 16B',
    hubSlug: 'sector-16b',
    sector: 'Sector 16B',
    pincode: '201306',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Gas Refill', 'RO Filter Replacement', 'Washing Machine Repair']
  },
  {
    name: 'RG Luxury Homes (Phase 1 & 2)',
    hindiName: 'आरजी लग्ज़री होम्स (फेज 1 और 2)',
    zone: 'Sector 16B',
    hubSlug: 'sector-16b',
    sector: 'Sector 16B',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['Split AC Installation', 'BLDC Fan Fitting', 'Geyser Descaling']
  },
  {
    name: 'Shri Radha Sky Gardens',
    hindiName: 'श्री राधा स्काई गार्डन्स',
    zone: 'Sector 16B',
    hubSlug: 'sector-16b',
    sector: 'Sector 16B',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Servicing', 'MCB Upgrade', 'RO Purifier Repair']
  },
  {
    name: 'Shri Radha Aqua Gardens',
    hindiName: 'श्री राधा एक्वा गार्डन्स',
    zone: 'Sector 16B',
    hubSlug: 'sector-16b',
    sector: 'Sector 16B',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Repair & Diagnostics', 'Switch Socket Repair', 'Refrigerator Gas Refill']
  },
  {
    name: 'SKA Divya Towers',
    hindiName: 'एसकेए दिव्या टावर्स',
    zone: 'Sector 16B',
    hubSlug: 'sector-16b',
    sector: 'Sector 16B',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Jet Wash', 'Chandelier & Light Fitting', 'Kitchen Chimney Service']
  },
  {
    name: 'Emenox La Solara',
    hindiName: 'एमेनॉक्स ला सोलारा',
    zone: 'Sector 16B',
    hubSlug: 'sector-16b',
    sector: 'Sector 16B',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['Split AC Service', 'Emergency Electrician', 'Washing Machine Deep Clean']
  },
  {
    name: 'Radhey Casa Greens 1',
    hindiName: 'राधे कासा ग्रीन्स 1',
    zone: 'Sector 16B',
    hubSlug: 'sector-16b',
    sector: 'Sector 16B',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Gas Charging', 'Fan & Regulator Repair', 'RO Service']
  },
  {
    name: 'Anthem French Apartments',
    hindiName: 'एंथम फ्रेंच अपार्टमेंट्स',
    zone: 'Sector 16B',
    hubSlug: 'sector-16b',
    sector: 'Sector 16B',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Maintenance', 'House Wiring Tracing', 'Geyser Service']
  },

  // ── Techzone 4 Residential & IT Corridor ────────────────────────────────────
  {
    name: 'Amrapali Dream Valley',
    hindiName: 'आम्रपाली ड्रीम वैली (टेकज़ोन 4)',
    zone: 'Techzone 4',
    hubSlug: 'techzone-4',
    sector: 'Techzone 4',
    pincode: '201306',
    avgArrivalTimeMinutes: 15,
    popularServices: ['AC Jet Wash Service', 'Electrician Doorstep Visit', 'RO Purifier Service']
  },
  {
    name: 'Amrapali Verona Heights',
    hindiName: 'आम्रपाली वेरोना हाइट्स',
    zone: 'Techzone 4',
    hubSlug: 'techzone-4',
    sector: 'Techzone 4',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['Split AC Installation', 'Switchboard Repair', 'Washing Machine Repair']
  },
  {
    name: 'Amrapali Leisure Valley / Eternia Residences',
    hindiName: 'आम्रपाली लेज़र वैली / एटर्निया रेजिडेंसेस',
    zone: 'Techzone 4',
    hubSlug: 'techzone-4',
    sector: 'Techzone 4',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Gas Refill', 'MCB & Inverter Service', 'Geyser Repair']
  },
  {
    name: 'Saviour Greenarch',
    hindiName: 'सेवियर ग्रीनआर्च',
    zone: 'Techzone 4',
    hubSlug: 'techzone-4',
    sector: 'Techzone 4',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Service', 'Kitchen Chimney Deep Clean', 'Refrigerator Repair']
  },
  {
    name: 'Mayfair Residency',
    hindiName: 'मेफेयर रेजिडेंसी',
    zone: 'Techzone 4',
    hubSlug: 'techzone-4',
    sector: 'Techzone 4',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Diagnostics', 'Emergency Electrician', 'RO Filter Change']
  },
  {
    name: 'Apex Splendour',
    hindiName: 'एपेक्स स्प्लेंडर',
    zone: 'Techzone 4',
    hubSlug: 'techzone-4',
    sector: 'Techzone 4',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['Split AC Jet Wash', 'Ceiling & BLDC Fan Install', 'Microwave Repair']
  },
  {
    name: 'KVD Wind Park',
    hindiName: 'केवीडी विंड पार्क',
    zone: 'Techzone 4',
    hubSlug: 'techzone-4',
    sector: 'Techzone 4',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Repair', 'Switch Socket Fix', 'Geyser Descaling']
  },
  {
    name: 'CRC Joyous',
    hindiName: 'सीआरसी जॉयस (टेकज़ोन 4)',
    zone: 'Techzone 4',
    hubSlug: 'techzone-4',
    sector: 'Techzone 4',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Installation', 'Panel Light Fitting', 'RO Service']
  },
  {
    name: 'NX-One',
    hindiName: 'एनएक्स-वन (टेकज़ोन 4)',
    zone: 'Techzone 4',
    hubSlug: 'techzone-4',
    sector: 'Techzone 4',
    pincode: '201306',
    avgArrivalTimeMinutes: 15,
    popularServices: ['Studio & Commercial AC Service', 'Electrician', 'MCB Tripping Fix']
  },

  // ── Sector 1 Greater Noida West (Ek Murti Hub) ──────────────────────────────
  {
    name: 'Stellar One (Phase 1, 2 & 3)',
    hindiName: 'स्टेलर वन (फेज 1, 2 और 3)',
    zone: 'Sector 1',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Jet Wash Service', 'Electrician', 'RO Filter Service']
  },
  {
    name: 'Arihant One',
    hindiName: 'अरिहंत वन (सेक्टर 1)',
    zone: 'Sector 1',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Installation', 'Ceiling & BLDC Fan Fitting', 'Geyser Service']
  },
  {
    name: 'ATS Destinaire',
    hindiName: 'एटीएस डेस्टिनेयर',
    zone: 'Sector 1',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['Split AC Service', 'Chandelier Installation', 'Kitchen Chimney Deep Clean']
  },
  {
    name: 'AIGIN Royal',
    hindiName: 'आइगिन रॉयल',
    zone: 'Sector 1',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Gas Refill', 'Switchboard Repair', 'Washing Machine Repair']
  },
  {
    name: 'CRC Maesta',
    hindiName: 'सीआरसी मेस्टा',
    zone: 'Sector 1',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['Split AC Installation', 'Smart Fan & Light Fitting', 'RO Installation']
  },
  {
    name: 'Nirala Grand',
    hindiName: 'निराला ग्रैंड',
    zone: 'Sector 1',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['AC Service & Diagnostics', 'Emergency Electrician', 'Kitchen Chimney Install']
  },
  {
    name: 'Earthcon Sanskriti',
    hindiName: 'अर्थकॉन संस्कृति',
    zone: 'Sector 1',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['AC Repair', 'Inverter Battery Check', 'Refrigerator Repair']
  },
  {
    name: 'Capital Athena',
    hindiName: 'कैपिटल एथेना',
    zone: 'Sector 1',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Wet Wash', 'MCB Upgrade', 'Geyser Descaling']
  },
  {
    name: 'Paramount Emotions',
    hindiName: 'पैरामाउंट इमोशन्स (सेक्टर 1)',
    zone: 'Sector 1',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Servicing', 'Electrician Doorstep Visit', 'RO Membrane Change']
  },
  {
    name: 'Gaur Mulberry Mansions',
    hindiName: 'गौर मलबरी मैंशन्स',
    zone: 'Sector 1',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['VRV / Split AC Service', '3-Phase Distribution Board', 'Chandelier Fitting']
  },
  {
    name: 'SOBHA Rivana',
    hindiName: 'शोभा रिवाना (सेक्टर 1)',
    zone: 'Sector 1',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['Split AC Installation', 'Electrician Wiring Check', 'Kitchen Chimney Install']
  },
  {
    name: 'Dev Sai Sportshome',
    hindiName: 'देव साई स्पोर्ट्सहोम',
    zone: 'Sector 1',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 20,
    popularServices: ['AC Jet Wash', 'Switch Socket Fix', 'Washing Machine Repair']
  },
  {
    name: 'Vrinda Heritage Skyward',
    hindiName: 'वृंदा हेरिटेज स्काईवर्ड',
    zone: 'Sector 1',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['AC Repair & Gas Refill', 'RO Water Purifier Service', 'Fan Repair']
  },
  {
    name: 'Diligent The Valley',
    hindiName: 'डिलिजेंट द वैली',
    zone: 'Sector 1',
    hubSlug: 'ek-murti',
    sector: 'Sector 1',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['Split AC Service', 'Emergency Electrician', 'Geyser Installation']
  },

  // ── Sector 10 Greater Noida West (Ek Murti Hub) ─────────────────────────────
  {
    name: 'ATS HomeKraft Happy Trails',
    hindiName: 'एटीएस होमक्राफ्ट हैप्पी ट्रेल्स',
    zone: 'Sector 10',
    hubSlug: 'ek-murti',
    sector: 'Sector 10',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['Split AC Installation', 'Electrician & MCB Fix', 'RO Purifier Service']
  },
  {
    name: 'Arihant Abode',
    hindiName: 'अरिहंत अबोड (सेक्टर 10)',
    zone: 'Sector 10',
    hubSlug: 'ek-murti',
    sector: 'Sector 10',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['AC Jet Wash', 'Ceiling Fan Installation', 'Kitchen Chimney Cleaning']
  },
  {
    name: 'Coco County',
    hindiName: 'कोको काउंटी (सेक्टर 10)',
    zone: 'Sector 10',
    hubSlug: 'ek-murti',
    sector: 'Sector 10',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['AC Servicing', 'LED Panel Light Fitting', 'Washing Machine Repair']
  },
  {
    name: 'Irish Platinum',
    hindiName: 'आयरिश प्लैटिनम',
    zone: 'Sector 10',
    hubSlug: 'ek-murti',
    sector: 'Sector 10',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['Split AC Install & Piping', 'Switchboard Fitting', 'Geyser Installation']
  },
  {
    name: 'Sikka Kaamya Greens',
    hindiName: 'सिक्का काम्या ग्रीन्स',
    zone: 'Sector 10',
    hubSlug: 'ek-murti',
    sector: 'Sector 10',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['AC Gas Refill', 'Emergency Electrician', 'RO Filter Replacement']
  },
  {
    name: 'Elite X',
    hindiName: 'एलीट एक्स (सेक्टर 10)',
    zone: 'Sector 10',
    hubSlug: 'ek-murti',
    sector: 'Sector 10',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['Split AC Installation', '3-Phase Electrician', 'Kitchen Chimney Install']
  },
  {
    name: 'Rudransh Urban Vista',
    hindiName: 'रुद्रांश अर्बन विस्टा',
    zone: 'Sector 10',
    hubSlug: 'ek-murti',
    sector: 'Sector 10',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['AC Repair', 'Inverter Battery Service', 'Geyser Repair']
  },

  // ── Sector 12 Greater Noida West (Ek Murti Hub) ─────────────────────────────
  {
    name: 'Fusion The Brook & Rivulet',
    hindiName: 'फ्यूज़न द ब्रुक एंड रिव्यूलेट',
    zone: 'Sector 12',
    hubSlug: 'ek-murti',
    sector: 'Sector 12',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['Split AC Service', 'BLDC Fan Installation', 'RO Service']
  },
  {
    name: 'Civitech Strings',
    hindiName: 'सिवीटेक स्ट्रिंग्स (सेक्टर 12)',
    zone: 'Sector 12',
    hubSlug: 'ek-murti',
    sector: 'Sector 12',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['AC Installation', 'Emergency Electrician', 'Kitchen Chimney Install']
  },
  {
    name: 'Eldeco La Vida Bella',
    hindiName: 'एल्डेको ला विडा बेला',
    zone: 'Sector 12',
    hubSlug: 'ek-murti',
    sector: 'Sector 12',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['Split AC Service', 'Chandelier & Light Fitting', 'Geyser Install']
  },
  {
    name: 'ACE Hanei',
    hindiName: 'एस हनेई (सेक्टर 12)',
    zone: 'Sector 12',
    hubSlug: 'ek-murti',
    sector: 'Sector 12',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['AC Installation', 'MCB & Wiring Check', 'RO Installation']
  },
  {
    name: 'Godrej Majesty',
    hindiName: 'गोदरेज मैजेस्टी (सेक्टर 12)',
    zone: 'Sector 12',
    hubSlug: 'ek-murti',
    sector: 'Sector 12',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['Split AC Service', 'Decorative Fan & Light Fitting', 'Kitchen Chimney Service']
  },
  {
    name: 'VVIP Addresses',
    hindiName: 'वीवीआईपी एड्रेसेस (सेक्टर 12)',
    zone: 'Sector 12',
    hubSlug: 'ek-murti',
    sector: 'Sector 12',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['AC Jet Wash', '3-Phase Electrician', 'Washing Machine Repair']
  },
  {
    name: 'Sublime Spring Elmas',
    hindiName: 'सबलाइम स्प्रिंग एल्मास',
    zone: 'Sector 12',
    hubSlug: 'ek-murti',
    sector: 'Sector 12',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['AC Repair & Gas Check', 'Switchboard Upgrade', 'RO Membrane Change']
  },
  {
    name: 'Ashtech Presidential Towers',
    hindiName: 'एशटेक प्रेसिडेंशियल टावर्स',
    zone: 'Sector 12',
    hubSlug: 'ek-murti',
    sector: 'Sector 12',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['Split AC Service', 'Electrician Doorstep Visit', 'Geyser Service']
  },

  // ── Knowledge Park 5 / Tilpata Corridor (Ek Murti Hub) ──────────────────────
  {
    name: 'Imperia H2O Residency',
    hindiName: 'इम्पेरिया H2O रेजिडेंसी (तिलपता)',
    zone: 'Knowledge Park 5',
    hubSlug: 'ek-murti',
    sector: 'Knowledge Park 5 / Tilpata',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['AC Jet Wash Service', 'Inverter Battery Service', 'RO Water Purifier Repair']
  },
  {
    name: 'VHR Winston Park',
    hindiName: 'वीएचआर विंस्टन पार्क',
    zone: 'Knowledge Park 5',
    hubSlug: 'ek-murti',
    sector: 'Knowledge Park 5 / Tilpata',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['AC Repair & Gas Charging', 'Emergency Electrician', 'Washing Machine Repair']
  },
  {
    name: 'Casa View Apartments',
    hindiName: 'कासा व्यू अपार्टमेंट्स (तिलपता कॉरिडोर)',
    zone: 'Knowledge Park 5',
    hubSlug: 'ek-murti',
    sector: 'Knowledge Park 5 / Tilpata',
    pincode: '201306',
    avgArrivalTimeMinutes: 25,
    popularServices: ['AC Servicing', 'Switch Socket Repair', 'Geyser Descaling']
  }
];
