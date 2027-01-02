import { GREATER_NOIDA_WEST_SOCIETIES } from '../../societiesData';

/**
 * Local SEO Content & Structured Data Permutation Engine
 * Generates unique, non-duplicative, natural language content (800-1200 words)
 * and rich JSON-LD schemas for any Service + Location combination.
 */

export interface GeneratedContent {
  title: string;
  description: string;
  keyword: string;
  heading: string;
  intro: string;
  longDescription: string;
  whyChooseUs: { title: string; desc: string }[];
  processSteps: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  landmarksText: string;
  nearbySectorsText: string;
  societiesText: string;
  pincode: string;
}

// Deterministic hashing helper to keep content stable and avoid hydration mismatches
export const getDeterministicSeed = (serviceSlug: string, locationSlug: string): number => {
  const combined = `${serviceSlug.trim().toLowerCase()}-${locationSlug.trim().toLowerCase()}`;
  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    hash = combined.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
};

const selectOption = <T>(arr: T[], seed: number, indexOffset: number = 0): T => {
  return arr[(seed + indexOffset) % arr.length];
};

// Rich Local Area Database mapping slugs to local landmarks, societies, sectors, and details
interface LocationMeta {
  name: string;
  landmarks: string[];
  societies: string[];
  sectors: string[];
  pincode: string;
}

const normalizeLocalLocationSlug = (slug: string): string => {
  const clean = slug.trim().toLowerCase().replace(/\s+/g, '-');
  if (clean.startsWith('char-murti')) return 'char-murti';
  if (clean.startsWith('ek-murti')) return 'ek-murti';
  if (clean === 'crossing-republik' || clean === 'crossings-republik') return 'crossings-republik';
  return clean;
};

const getSocietiesForZoneOrHub = (matcher: (s: (typeof GREATER_NOIDA_WEST_SOCIETIES)[number]) => boolean, highlights: string[]) => {
  const fromCatalog = GREATER_NOIDA_WEST_SOCIETIES.filter(matcher).map((s) => s.name);
  return Array.from(new Set([...highlights, ...fromCatalog])).slice(0, 12);
};

const LOCATION_DB: Record<string, LocationMeta> = {
  'gaur-city-1': {
    name: 'Gaur City 1',
    landmarks: ['Gaur City Mall', 'Gaur City Plaza', 'Galaxy Diamond Plaza', 'Char Murti Chowk'],
    societies: getSocietiesForZoneOrHub(
      (s) => s.hubSlug === 'gaur-city-1' || s.zone === 'Gaur City 1',
      ['Gaur City 1st Avenue', 'Amrapali Centurian Park Terrace Homes', 'Gaur City Center', 'Boulevard Walk', 'Gaur City 4th Avenue']
    ),
    sectors: ['Sector 4 Greater Noida West', 'Sector 2', 'Shahberi', 'Char Murti Chowk'],
    pincode: '201301'
  },
  'gaur-city-2': {
    name: 'Gaur City 2',
    landmarks: ['Gaur City Galleria', 'City Park Gaur City 2', 'Char Murti Circle', 'Gaur High Street'],
    societies: getSocietiesForZoneOrHub(
      (s) => s.hubSlug === 'gaur-city-2' || s.zone === 'Gaur City 2',
      ['Gaur City 10th Avenue', 'Sam Palm Olympia (Phase 1, 2 & 3)', 'VVIP Homes', 'Divyansh Flora', 'Casa Woodstock', 'Geotech Pristine Avenue']
    ),
    sectors: ['Sector 16C Greater Noida West', 'Chipiyana Buzurg', 'Shahberi', 'NH-24 Border'],
    pincode: '201301'
  },
  'char-murti': {
    name: 'Char Murti (Gaur Chowk)',
    landmarks: ['Char Murti Chowk', 'Gaur Chowk', 'Kisan Chowk', 'Gaur City Arcade'],
    societies: getSocietiesForZoneOrHub(
      (s) => s.hubSlug === 'char-murti' || s.zone === 'Char Murti',
      ['Gaur Saundaryam', 'Mahagun Mywoods', 'Fusion Homes', 'Apex Golf Avenue', 'Amrapali Golf Homes']
    ),
    sectors: ['Sector 4 Greater Noida West', 'Sector 16C', 'Sector 2', 'Shahberi', 'Haibatpur', 'Chipiyana Buzurg'],
    pincode: '201301'
  },
  'ek-murti': {
    name: 'Ek Murti Chowk',
    landmarks: ['Ek Murti Chowk', 'Supertech Eco Village 1, 2 & 3', 'Cherry County Road', 'Tilpata / Knowledge Park 5 Belt'],
    societies: getSocietiesForZoneOrHub(
      (s) => s.hubSlug === 'ek-murti' || s.zone === 'Ek Murti',
      ['Supertech Eco Village 1', 'Panchsheel Greens 1', 'Cherry County', 'Stellar One (Phase 1, 2 & 3)', 'Arihant One', 'ATS HomeKraft Happy Trails', 'Eldeco La Vida Bella', 'Imperia H2O Residency']
    ),
    sectors: ['Sector 1', 'Sector 2', 'Sector 3', 'Sector 10', 'Sector 12', 'Bisrakh', 'Jalpura', 'Aimnabad', 'Patwari', 'Vaidpura', 'Saini', 'Ecotech 3', 'Milak Lachchhi', 'Achheja', 'Bhanauta', 'Knowledge Park 5'],
    pincode: '201306'
  },
  'noida-extension': {
    name: 'Noida Extension',
    landmarks: ['Ek Murti Roundabout', 'Gaur City Mall', 'Char Murti Chowk', 'Kisan Chowk'],
    societies: getSocietiesForZoneOrHub(
      () => true,
      ['Sam Palm Olympia (Phase 1, 2 & 3)', 'Ajnara Homes', 'Amrapali Dream Valley', 'Stellar One (Phase 1, 2 & 3)', 'Ace City', 'Fusion Homes', 'Mahagun Mywoods', 'Supertech Eco Village 1']
    ),
    sectors: ['Sector 1', 'Sector 2', 'Sector 3', 'Sector 4', 'Sector 10', 'Sector 12', 'Sector 16B', 'Sector 16C', 'Bisrakh', 'Shahberi', 'Haibatpur', 'Chipiyana Buzurg', 'Patwari', 'Ithaira'],
    pincode: '201306'
  },
  'greater-noida-west': {
    name: 'Greater Noida West',
    landmarks: ['Char Murti Chowk', 'Gaur City Mall', 'Ek Murti Chowk', 'Tilpata / Knowledge Park 5 Road'],
    societies: getSocietiesForZoneOrHub(
      () => true,
      ['La Residentia', 'Ajnara Le Garden', 'Amrapali Dream Valley', 'ATS Destinaire', 'ATS HomeKraft Happy Trails', 'Fusion The Brook & Rivulet', 'Imperia H2O Residency', 'VVIP Homes']
    ),
    sectors: ['Sector 1', 'Sector 2', 'Sector 3', 'Sector 4', 'Sector 10', 'Sector 12', 'Sector 16B', 'Sector 16C', 'Techzone 4', 'Bisrakh', 'Jalpura', 'Aimnabad', 'Patwari', 'Vaidpura', 'Saini', 'Haibatpur', 'Ithaira', 'Chipiyana Buzurg', 'Shahberi', 'Ecotech 3', 'Milak Lachchhi', 'Achheja', 'Bhanauta'],
    pincode: '201306'
  },
  'indirapuram': {
    name: 'Indirapuram',
    landmarks: ['Shipra Mall', 'Swarna Jayanti Park', 'Aditya Mall', 'Kala Patthar Marg', 'Jaipuria Sunrise Plaza'],
    societies: ['Shipra Sun City', 'Orange County', 'Niho Scottsdale', 'Amrapali Royal', 'GC Grand', 'Ats Advantage', 'Supertech Icon'],
    sectors: ['Ahinsa Khand 1', 'Ahinsa Khand 2', 'Niti Khand 1', 'Niti Khand 2', 'Shakti Khand', 'Gyan Khand', 'Vaibhav Khand', 'Abhay Khand'],
    pincode: '201014'
  },
  'vaishali': {
    name: 'Vaishali',
    landmarks: ['Mahagun Metro Mall', 'Vaishali Metro Station', 'Max Super Speciality Hospital', 'Shopprix Mall Vaishali'],
    societies: ['Supertech Avant Garde', 'Cloud 9 Towers', 'Vaishali Apartments', 'Rishabh Cloud 9'],
    sectors: ['Vaishali Sector 1', 'Vaishali Sector 2', 'Vaishali Sector 3', 'Vaishali Sector 4', 'Vaishali Sector 5', 'Vaishali Sector 6'],
    pincode: '201010'
  },
  'vasundhara': {
    name: 'Vasundhara',
    landmarks: ['Vasundhara Plaza', 'Maharaja Agrasen Park', 'Olive County Gate', 'Vasundhara Budh Chowk'],
    societies: ['Olive County', 'SG Homes', 'Sare Homes', 'Vasundhara Enclave'],
    sectors: ['Vasundhara Sector 1', 'Vasundhara Sector 3', 'Vasundhara Sector 5', 'Vasundhara Sector 9', 'Vasundhara Sector 10', 'Vasundhara Sector 15'],
    pincode: '201012'
  },
  'raj-nagar-extension': {
    name: 'Raj Nagar Extension',
    landmarks: ['VVIP Style Mall', 'City Forest Ghaziabad', 'KDP Roundabout', 'NH-58 Bypass Corridor'],
    societies: ['KDP Grand Savannah', 'VVIP Addresses', 'Ajnara Integrity', 'Charms Castle', 'Saviour Park', 'SG Grand', 'River Heights'],
    sectors: ['Raj Nagar', 'Kavi Nagar', 'Sanjay Nagar', 'Chiranjeev Vihar', 'Avantika'],
    pincode: '201017'
  },
  'crossings-republik': {
    name: 'Crossings Republik',
    landmarks: ['ABES Engineering College Road', 'Crossings Republik Glass Gate', 'Crossings Republik Golf Course', 'GH-7 Crossing Gate'],
    societies: ['Panchsheel Wellington', 'Saviour Greenisle', 'Supertech Livingstone', 'Arihant Amber', 'Ajnara Gen-X', 'Parameters Apartments'],
    sectors: ['NH-24 Corridor', 'Lal Kuan', 'Dundahera', 'Vijay Nagar', 'Pratap Vihar'],
    pincode: '201016'
  },
  'noida-sector-62': {
    name: 'Noida Sector 62',
    landmarks: ['Fortis Hospital Noida', 'Sector 62 Metro Station', 'Symbiosis Institute', 'Stellar IT Park'],
    societies: ['Overseas Apartments', 'Indian Oil Apartments', 'Shakti Apartments', 'Meghdootam Apartments'],
    sectors: ['Sector 62', 'Sector 63', 'Sector 59', 'Sector 61', 'Sector 22', 'Khora Colony'],
    pincode: '201301'
  },
  'sector-16b': {
    name: 'Sector 16B',
    landmarks: ['Ek Murti Chowk', 'Ajnara Homes Gate', 'Ajnara Le Garden', 'Panchsheel Greens 2 Road', 'Haibatpur Corridor'],
    societies: getSocietiesForZoneOrHub(
      (s) => s.hubSlug === 'sector-16b' || s.zone === 'Sector 16B' || s.sector.includes('Sector 16B'),
      ['Ajnara Homes', 'Ajnara Le Garden', 'RG Luxury Homes (Phase 1 & 2)', 'Shri Radha Sky Gardens', 'Emenox La Solara', 'SKA Divya Towers', 'Supertech Eco Village 2']
    ),
    sectors: ['Sector 16B', 'Haibatpur', 'Chipiyana Buzurg', 'Sector 16C', 'Techzone 4', 'Ek Murti Corridor'],
    pincode: '201306'
  },
  'techzone-4': {
    name: 'Techzone 4',
    landmarks: ['NX-One Techzone 4', 'Cherry County Crossing', 'Amrapali Dream Valley', 'Patwari Chowk'],
    societies: getSocietiesForZoneOrHub(
      (s) => s.hubSlug === 'techzone-4' || s.zone === 'Techzone 4' || s.sector.includes('Techzone 4'),
      ['Amrapali Dream Valley', 'Amrapali Verona Heights', 'Amrapali Leisure Valley / Eternia Residences', 'Saviour Greenarch', 'NX-One', 'Cherry County', 'CRC Joyous']
    ),
    sectors: ['Techzone 4', 'Ithaira', 'Patwari', 'Bisrakh', 'Ecotech 3', 'Sector 16B'],
    pincode: '201306'
  },
  'sector-4': {
    name: 'Sector 4',
    landmarks: ['Gaur Saundaryam Gate', 'Char Murti Link Road', 'La Residentia Arcade', 'Boulevard Walk'],
    societies: getSocietiesForZoneOrHub(
      (s) => s.sector.includes('Sector 4'),
      ['Gaur Saundaryam', 'Amrapali Centurian Park Terrace Homes', 'Gaur City Center', 'Boulevard Walk', 'La Residentia']
    ),
    sectors: ['Sector 4', 'Sector 2', 'Shahberi', 'Techzone 4', 'Gaur Chowk'],
    pincode: '201306'
  }
};

interface ServiceCopyProfile {
  displayName: string;
  introFocus: string;
  commonIssuesHeading: string;
  commonIssues: { title: string; detail: string }[];
  safetyChecks: string;
  maintenanceTip: string;
  serviceFaq: (locationName: string) => { q: string; a: string };
}

const getServiceProfile = (serviceSlug: string, fallbackDisplayName?: string): ServiceCopyProfile => {
  const s = serviceSlug.toLowerCase();

  if (s.includes('inverter')) {
    return {
      displayName: fallbackDisplayName || 'Inverter & Battery Service',
      introFocus: 'home inverter diagnostics, battery distilled-water refilling, terminal corrosion cleaning, backup-time testing, and UPS changeover wiring',
      commonIssuesHeading: 'Common Inverter & Battery Problems We Solve',
      commonIssues: [
        { title: 'Inverter Not Charging Battery', detail: 'We test AC input fuses, charging MOSFET/relays, main changeover switches, and loose battery lugs with digital multimeters.' },
        { title: 'Low Battery Backup Time', detail: 'Low distilled water levels, sulfated battery plates, and imbalanced cell specific gravity reduce backup duration quickly.' },
        { title: 'Continuous Overload or Beep Alarm', detail: 'Hidden high-wattage loads or faulty inverter sensing circuits are isolated so power transitions stay smooth.' },
        { title: 'Green/White Corrosion on Battery Terminals', detail: 'Sulfation blocks charging current; we clean terminals, tighten brass clamps, and apply protective petroleum coat.' }
      ],
      safetyChecks: 'We isolate mains power, use insulated tools around tubular battery terminals, and verify inverter earthing and backup load cleanly.',
      maintenanceTip: 'Check battery distilled water float levels every 3–4 months and top up strictly with pure distilled water—never tap or RO water.',
      serviceFaq: (loc) => ({
        q: `Do you refill distilled water and repair home inverters at doorstep in ${loc}?`,
        a: `Yes. Our technicians diagnose inverter charging faults, clean corroded terminals, top up distilled water, and test battery health right at your home in ${loc}.`
      })
    };
  }

  if (s.includes('ac-repair')) {
    return {
      displayName: 'AC Repair',
      introFocus: 'cooling loss diagnostics, compressor capacitor testing, fan motor repair, and copper pipe leak detection',
      commonIssuesHeading: 'Common AC Faults We Diagnose',
      commonIssues: [
        { title: 'AC Running Without Cooling', detail: 'Often caused by a weak compressor capacitor, low refrigerant pressure, or choked outdoor condenser fins.' },
        { title: 'Ice Formation on Copper Pipes', detail: 'Usually signals restricted airflow from dirty filters or slow gas leakage inside flare joints or evaporator coils.' },
        { title: 'Water Dripping Indoors', detail: 'Typically happens when the condensate drain tray or outlet pipe is clogged with dust sludge.' },
        { title: 'Error Codes & Tripping', detail: 'Inverter PCB faults, sensor drift, or burnt contactors are tested safely with digital multimeters before any part swap.' }
      ],
      safetyChecks: 'We test supply voltage, earthing continuity, and running ampere load so your compressor stays protected from high-summer surges.',
      maintenanceTip: 'Clean indoor mesh filters every 2–3 weeks during peak summer and schedule a thorough wet jet wash before the cooling season starts.',
      serviceFaq: (loc) => ({
        q: `Do you check for gas leaks before refilling AC gas in ${loc}?`,
        a: `Yes. Our technicians test pressure, inspect flare joints and coils for leaks, and repair any leakage before recharging R32, R410A, or R22 refrigerant.`
      })
    };
  }

  if (s.includes('ac-installation')) {
    return {
      displayName: 'AC Installation',
      introFocus: 'split and window AC wall mounting, outdoor bracket leveling, copper piping insulation, and vacuum leak testing',
      commonIssuesHeading: 'Key Steps in Safe AC Installation',
      commonIssues: [
        { title: 'Spirit-Level Indoor Mounting', detail: 'Correct slope ensures smooth condensate drainage so water never spills back onto bedroom walls.' },
        { title: 'Heavy-Duty Outdoor Bracket Fitment', detail: 'High-rise apartment balconies need rust-resistant anchors to absorb compressor vibration safely.' },
        { title: 'Flare Joint Tightening & Leak Check', detail: 'Proper flaring and torque prevent slow gas seepage from copper pipe joints.' },
        { title: 'Electrical Point & Drain Routing', detail: 'We verify 16A stabilizer/socket health and route drain pipes neatly to keep balconies dry.' }
      ],
      safetyChecks: 'Before drilling into apartment walls, we inspect nearby conduit paths and test earthing on the AC power point.',
      maintenanceTip: 'Keep at least 12–18 inches of clear ventilation behind the outdoor condenser so hot exhaust air escapes easily.',
      serviceFaq: (loc) => ({
        q: `Do you handle both split AC uninstallation and re-installation in ${loc}?`,
        a: `Yes. We safely pump down refrigerant, dismount both units, and install them securely at your new flat with full leak and cooling checks.`
      })
    };
  }

  if (s.includes('ac-')) {
    return {
      displayName: 'AC Service',
      introFocus: 'high-pressure jet wash cleaning of evaporator coils, blower wheel, drain line, and outdoor condenser fins',
      commonIssuesHeading: 'Why Regular AC Jet Servicing Matters',
      commonIssues: [
        { title: 'Weak Air Throw & Dust Smell', detail: 'Deep foam and jet cleaning clear mold and packed dust from the indoor blower drum without spilling water on walls.' },
        { title: 'Slow Cooling in High Heat', detail: 'Washing outdoor condenser fins removes dust blankets so the compressor rejects heat faster and draws less power.' },
        { title: 'Drain Tray Blockage', detail: 'Flushing the drain pipe prevents mid-summer indoor water leakage and damp wall patches.' },
        { title: 'Early Fault Detection', detail: 'During servicing, technicians check capacitor health, ampere draw, and pipe insulation to prevent sudden breakdowns.' }
      ],
      safetyChecks: 'We use waterproof catchment jackets, cover PCB electronics during washing, and verify running current after reassembly.',
      maintenanceTip: 'Run your AC at 24°C instead of 18°C to reduce compressor overheating and keep electricity bills under control.',
      serviceFaq: (loc) => ({
        q: `Will AC jet wash service spill dirty water inside my flat in ${loc}?`,
        a: `No. Technicians fit a waterproof service jacket with a drain hose so all dirty water goes directly into a bucket, keeping walls and furniture clean.`
      })
    };
  }

  const baseProfile: ServiceCopyProfile = ((): ServiceCopyProfile => {
  if (s.includes('ro-')) {
    return {
      displayName: 'RO Purifier Service',
      introFocus: 'sediment & carbon filter replacement, membrane flushing, UV chamber check, leakage fixes, and digital TDS calibration',
      commonIssuesHeading: 'Common RO Water Purifier Problems We Fix',
      commonIssues: [
        { title: 'Slow Tank Filling or Weak Flow', detail: 'Usually caused by choked pre-filter/sediment cartridges, high-TDS membrane scaling, or low booster pump pressure.' },
        { title: 'Bitter, Salty or Metallic Taste', detail: 'High output TDS or exhausted activated carbon cartridges are checked and calibrated back to balanced drinking levels.' },
        { title: 'Water Leaking Under the Sink', detail: 'Worn O-rings, loose push-fit elbows, or faulty solenoid valves are inspected and replaced cleanly.' },
        { title: 'Purifier Not Turning ON', detail: '24V SMPS power adapter faults, float switches, and loose power sockets are diagnosed using continuity meters.' }
      ],
      safetyChecks: 'We test raw input water TDS alongside purified output TDS and sanitize filter housings before restoring drinking water flow.',
      maintenanceTip: 'In high-TDS belts, inspect external pre-filters every 3–6 months so internal carbon filters and the RO membrane last longer.',
      serviceFaq: (loc) => ({
        q: `Do you check both input and output TDS during RO service in ${loc}?`,
        a: `Yes. Technicians measure raw and purified water using a digital TDS meter and tune the TDS controller for safe, pleasant-tasting drinking water.`
      })
    };
  }

  if (s.includes('electrician')) {
    return {
      displayName: 'Electrician Service',
      introFocus: 'short-circuit troubleshooting, MCB/RCCB tripping fixes, modular switchboard repair, ceiling/wall wiring, and earthing checks',
      commonIssuesHeading: 'Key Electrical Issues & Safety Checks',
      commonIssues: [
        { title: 'Frequent MCB or RCCB Tripping', detail: 'Overloaded circuits, hidden earth leakage, or faulty appliance wiring are traced systematically without guesswork.' },
        { title: 'Sparking or Burnt Smell in Switchboards', detail: 'Loose terminal screws and underrated sockets overheat quickly under AC or geyser load; we replace damaged modules safely.' },
        { title: 'Power Loss in One Room or Phase', detail: 'We inspect DB busbars, neutral links, and circuit isolation to restore balanced power supply.' },
        { title: '16A Heavy Appliance Points', detail: 'Dedicated heavy-duty sockets and copper wiring checks protect ACs, geysers, and kitchen microwaves from melted plugs.' }
      ],
      safetyChecks: 'Main supply is isolated before work begins; insulated tools, proper wire crimping, and earthing continuity tests protect your family.',
      maintenanceTip: 'Avoid plugging high-wattage heaters or geysers into multi-plug adapters or 6A sockets to prevent melting and sparking.',
      serviceFaq: (loc) => ({
        q: `Can an electrician inspect MCB tripping and earthing in ${loc}?`,
        a: `Yes. Our electricians perform load balancing, check neutral/earth continuity, and recommend correct MCB or RCCB upgrades where needed.`
      })
    };
  }

  if (s.includes('washing-machine')) {
    return {
      displayName: 'Washing Machine Repair',
      introFocus: 'front-load and top-load drum diagnostics, spin/drain motor repair, error code troubleshooting, and inlet valve descaling',
      commonIssuesHeading: 'Common Washing Machine Problems We Solve',
      commonIssues: [
        { title: 'Machine Not Draining or Showing OE/E4 Error', detail: 'Blocked coin traps, kinked drain hoses, or burnt drain pump motors are cleared and tested on-site.' },
        { title: 'Spin Cycle Failure (Wet Clothes)', detail: 'Door interlock switches, drive belts, spin capacitors, and motor brushes are inspected to restore full drying RPM.' },
        { title: 'Loud Thumping or Excessive Vibration', detail: 'Worn suspension rods/shock absorbers and uneven floor leveling are corrected to protect the drum.' },
        { title: 'Water Entering Slowly', detail: 'Hard-water mineral deposits often clog inlet valve mesh filters, causing wash cycles to pause.' }
      ],
      safetyChecks: 'We inspect socket earthing, hose clamps, and power cord insulation since washing machines operate around water continuously.',
      maintenanceTip: 'Clean the bottom drain filter trap once a month and avoid overloading the drum to extend suspension and motor life.',
      serviceFaq: (loc) => ({
        q: `Do you repair both front-load and top-load washing machines in ${loc}?`,
        a: `Yes. We handle semi-automatic, top-load, and front-load machines from major brands right at your flat with transparent estimates before repair.`
      })
    };
  }

  if (s.includes('refrigerator')) {
    return {
      displayName: 'Refrigerator Repair',
      introFocus: 'single-door, double-door, and inverter fridge cooling fixes, relay/OLP replacement, defrost faults, and gas charging',
      commonIssuesHeading: 'Common Refrigerator Cooling Issues We Fix',
      commonIssues: [
        { title: 'Freezer Cold but Bottom Shelf Warm', detail: 'In frost-free double-door fridges, failed defrost heaters, sensors, timers, or iced air vents block cool air circulation.' },
        { title: 'Repeated Clicking Sound from Back', detail: 'Often points to a faulty PTC starter relay or overload protector (OLP) preventing the compressor from starting.' },
        { title: 'Zero Cooling Despite Power ON', detail: 'Refrigerant leaks, choked capillaries, or compressor issues are tested carefully before recommending repairs.' },
        { title: 'Excessive Frost or Door Sweating', detail: 'Loose magnetic door gaskets let humid room air inside, raising electricity consumption.' }
      ],
      safetyChecks: 'Compressor winding resistance, relay current, and rear coil ventilation are verified before closing the service ticket.',
      maintenanceTip: 'Leave a few inches of gap behind the refrigerator and avoid keeping hot food uncovered inside so the cooling coil stays efficient.',
      serviceFaq: (loc) => ({
        q: `Do you repair defrost and relay faults at home in ${loc}?`,
        a: `Yes. Most PTC relay, OLP, thermostat, defrost heater, and fan motor replacements are completed on-site in a single doorstep visit.`
      })
    };
  }

  if (s.includes('chimney')) {
    return {
      displayName: 'Kitchen Chimney Service',
      introFocus: 'deep degreasing of baffle/mesh filters, blower wheel cleaning, suction motor inspection, and duct hose check',
      commonIssuesHeading: 'Common Kitchen Chimney Issues We Resolve',
      commonIssues: [
        { title: 'Low Suction & Smoke Filling Kitchen', detail: 'Thick cooking oil coats baffle filters and blower blades, blocking airflow until deep degreasing clears them.' },
        { title: 'Black Oil Dripping onto Stove', detail: 'Overflowing oil collector trays and saturated internal baffles are thoroughly cleaned and reseated.' },
        { title: 'Loud Motor Hum or Vibration', detail: 'Grease-hardened blower bearings, misaligned impellers, or loose wall brackets cause noisy operation.' },
        { title: 'Touch Panel or LED Lamp Fault', detail: 'Heat and steam can affect switches, capacitors, and internal lamp drivers—all tested during inspection.' }
      ],
      safetyChecks: 'Power is disconnected before disassembly, cleaning covers nearby stove surfaces, and duct joints are checked for smoke leak-back.',
      maintenanceTip: 'Empty the oil tray monthly and book a deep chimney degreasing every 4–6 months for regular Indian cooking.',
      serviceFaq: (loc) => ({
        q: `How often should kitchen chimneys be deep cleaned in ${loc}?`,
        a: `For daily Indian cooking, deep degreasing of filters and internal blower chambers is recommended every 4 to 6 months to maintain strong suction and kitchen safety.`
      })
    };
  }

  if (s.includes('geyser')) {
    return {
      displayName: 'Geyser Repair & Service',
      introFocus: 'heating element testing, hard-water tank descaling, thermostat/auto-cutoff fixes, PRV leak repair, and electrical shock safety checks',
      commonIssuesHeading: 'Common Geyser Faults & Critical Safety Checks',
      commonIssues: [
        { title: 'Water Not Heating (Indicator ON or OFF)', detail: 'An indicator ON with cold water usually points to a scaled or burnt heating element; indicator OFF points to a tripped thermostat cutout or 16A socket fault.' },
        { title: 'Geyser Tripping MCB or Mild Electric Shock', detail: 'Cracked heating-element insulation can let live current reach water. Switch off the geyser MCB immediately for continuity and insulation testing.' },
        { title: 'Slow Heating & Popping Sounds', detail: 'Hard-water calcium deposits coat the copper element, trapping steam bubbles and wasting electricity until tank descaling clears the crust.' },
        { title: 'Water Dripping from Bottom or PRV', detail: 'Worn gasket seals, rusted braided pipes, or high-rise water pressure activating the pressure release valve (PRV) are inspected safely.' }
      ],
      safetyChecks: 'Every geyser visit includes continuity testing, body-leakage checks for shock prevention, thermostat auto-cutoff testing, and 16A socket heat inspection.',
      maintenanceTip: 'Always turn off the geyser before bathing, check for socket heat/discoloration, and schedule annual descaling in hard-water areas.',
      serviceFaq: (loc) => ({
        q: `Is it safe to use a geyser in ${loc} if it trips the MCB or gives a slight tingle?`,
        a: `No. Turn off the geyser MCB immediately and avoid touching the water or tap until a technician tests the heating element insulation and earthing.`
      })
    };
  }

  if (s.includes('fan')) {
    return {
      displayName: 'Ceiling & BLDC Fan Repair',
      introFocus: 'ceiling fan capacitor replacement, ball bearing noise fixes, wobble alignment, regulator faults, and BLDC PCB diagnostics',
      commonIssuesHeading: 'Common Fan Problems We Fix Safely',
      commonIssues: [
        { title: 'Fan Spinning Very Slowly', detail: 'Even at full regulator speed, a dried 2.25/2.5 MFD capacitor reduces torque and RPM until replaced.' },
        { title: 'Humming, Grinding or Clicking Noise', detail: 'Worn ball bearings or loose blade screws produce constant friction noise and heat up the motor winding.' },
        { title: 'Dangerous Wobbling or Vibration', detail: 'Bent blades, loose downrod clamps, or worn rubber bushes are realigned and secured.' },
        { title: 'BLDC Remote Not Responding', detail: 'Smart BLDC fans are checked for IR/RF receiver issues, wall regulator interference, and drive PCB faults.' }
      ],
      safetyChecks: 'We verify safety split pins, ceiling hook strength, insulated wire connectors, and full-speed stability before handover.',
      maintenanceTip: 'BLDC fans should be connected directly to a full ON switch—bypassing old step dimmers prevents drive board damage.',
      serviceFaq: (loc) => ({
        q: `Do you repair both regular ceiling fans and BLDC smart fans in ${loc}?`,
        a: `Yes. Our electricians handle standard ceiling, exhaust, wall, and BLDC fans including capacitors, bearings, mounting, and remote sensor issues.`
      })
    };
  }

  if (s.includes('light')) {
    return {
      displayName: 'Light & Chandelier Fitting',
      introFocus: 'LED panel and COB light installation, driver replacement, profile strip wiring, wall sconces, and heavy chandelier mounting',
      commonIssuesHeading: 'Common Lighting & Fixture Work We Handle',
      commonIssues: [
        { title: 'Flickering LED Panel or False Ceiling Lights', detail: 'Usually caused by failing LED drivers, loose neutral junctions, or voltage fluctuations.' },
        { title: 'Heavy Chandelier Mounting', detail: 'Large glass or metal chandeliers are anchored into solid concrete roof slabs above false ceilings for safe load bearing.' },
        { title: 'Dead Tube Lights or Wall Sconces', detail: 'Switches, batten holders, and concealed wiring are traced with multimeters before fitting replacements.' },
        { title: 'Profile & Strip LED Setup', detail: 'Correct SMPS driver wattage sizing prevents dim corners, overheating, and early strip burnout.' }
      ],
      safetyChecks: 'We switch off room MCBs before wiring, insulate every joint properly, and match driver wattage to fixture ratings.',
      maintenanceTip: 'Always use matched LED drivers inside ventilated ceiling cavities so drivers do not overheat inside gypsum boards.',
      serviceFaq: (loc) => ({
        q: `Can you safely install heavy chandeliers on false ceilings in ${loc}?`,
        a: `Yes. Technicians anchor heavy chandeliers directly into the RCC concrete slab above the false ceiling using rated fasteners.`
      })
    };
  }

  if (s.includes('home-installations')) {
    return {
      displayName: 'Home Installations',
      introFocus: 'TV wall mounting, balcony pigeon safety net installation, curtain rods, bathroom accessories, mirrors, and shelf drilling',
      commonIssuesHeading: 'Popular Doorstep Mounting & Safety Installations',
      commonIssues: [
        { title: 'Balcony Pigeon Safety Netting', detail: 'High-rise flats benefit from UV-stabilized HDPE nets secured cleanly with stainless-steel hooks and tension wires.' },
        { title: 'LED TV Wall Bracket Mounting', detail: 'Heavy-duty brackets are anchored level with cable access checked for power and HDMI clearance.' },
        { title: 'Curtain Rods, Mirrors & Shelving', detail: 'Spirit-level marking and properly sized wall plugs keep fixtures firm across brick and concrete walls.' },
        { title: 'Small Plumbing & Carpentry Adjustments', detail: 'Loose hinges, cabinet alignments, and minor utility fittings are handled neatly during one visit.' }
      ],
      safetyChecks: 'Before drilling into apartment walls, we check likely concealed wiring and water-line zones and use proper safety gear on balconies.',
      maintenanceTip: 'Inspect balcony net hooks after heavy monsoon winds and avoid hanging heavy wet laundry directly on bird netting.',
      serviceFaq: (loc) => ({
        q: `Do you install balcony pigeon nets and TV brackets in high-rise flats in ${loc}?`,
        a: `Yes. We take proper measurements, use rust-resistant anchors, and install both bird nets and wall mounts cleanly across apartments.`
      })
    };
  }

  if (s.includes('microwave')) {
    return {
      displayName: 'Microwave Oven Repair',
      introFocus: 'solo, grill, and convection microwave repair covering no-heating faults, cavity sparking, touch panels, and door switches',
      commonIssuesHeading: 'Common Microwave Oven Faults We Diagnose',
      commonIssues: [
        { title: 'Runs Normally but Food Stays Cold', detail: 'Light and turntable spin normally, yet a faulty magnetron tube, high-voltage diode, or capacitor stops heating.' },
        { title: 'Sparking Inside Cooking Cavity', detail: 'Grease-soaked or burnt mica waveguide covers cause electrical arcing and need immediate replacement.' },
        { title: 'Unresponsive Touch Keypad', detail: 'Steam and moisture damage membrane buttons; keypads and control PCBs are checked cleanly.' },
        { title: 'Trips Breaker on Pressing Start', detail: 'Misaligned or shorted door interlock micro-switches and internal transformers are tested safely.' }
      ],
      safetyChecks: 'Microwaves hold dangerous 2000V+ residual charge—our technicians discharge high-voltage capacitors safely before inspection and perform a heating test afterward.',
      maintenanceTip: 'Wipe grease splashes off the inner mica sheet regularly and never run the microwave empty or with metallic cookware.',
      serviceFaq: (loc) => ({
        q: `Why should microwave no-heating faults not be repaired DIY in ${loc}?`,
        a: `Internal high-voltage capacitors can retain hazardous charge even when unplugged. Certified technicians discharge the circuit safely before testing magnetrons or diodes.`
      })
    };
  }

  return {
    displayName: 'Appliance & Electrical Service',
    introFocus: 'safe diagnostics, genuine replacement parts, and upfront doorstep repair checks',
    commonIssuesHeading: 'Key Diagnostic & Safety Steps',
    commonIssues: [
      { title: 'Thorough Fault Diagnosis', detail: 'Components and power supply are tested with digital meters before suggesting repairs.' },
      { title: 'Clear Upfront Quotation', detail: 'Labor and spare part estimates are shared clearly before work begins.' },
      { title: 'Quality Spares & Testing', detail: 'Repaired units are tested under normal load to confirm reliable performance.' }
    ],
    safetyChecks: 'Power supply isolation, earthing checks, and clean insulated terminations are standard on every doorstep visit.',
    maintenanceTip: 'Schedule periodic checkups before peak summer or winter load spikes to prevent sudden breakdowns.',
    serviceFaq: (loc) => ({
      q: `How do I book a doorstep technician visit in ${loc}?`,
      a: `Select your service online or call/WhatsApp us with your society and issue details for same-day slot confirmation.`
    })
  };
  })();

  if (fallbackDisplayName && fallbackDisplayName.trim() !== '') {
    return {
      ...baseProfile,
      displayName: fallbackDisplayName.trim(),
    };
  }
  return baseProfile;
};

const getFallbackMeta = (slug: string): LocationMeta => {
  const normalized = slug
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
  return {
    name: normalized,
    landmarks: [`${normalized} Central Market`, `${normalized} Main Road`],
    societies: [`Residential apartments in ${normalized}`],
    sectors: [`${normalized} Sectors`],
    pincode: '201301'
  };
};

export const generateLocalContent = (
  serviceSlug: string,
  locationSlug: string,
  businessConfig: { name: string; contacts: string[]; email: string },
  customServiceName?: string
): GeneratedContent => {
  const normalizedLocSlug = normalizeLocalLocationSlug(locationSlug);
  const seed = getDeterministicSeed(serviceSlug, normalizedLocSlug);
  const locMeta = LOCATION_DB[normalizedLocSlug] || getFallbackMeta(normalizedLocSlug);
  const profile = getServiceProfile(serviceSlug, customServiceName);
  const serviceName = profile.displayName;

  // Title templates
  const titleTemplates = [
    `${serviceName} in ${locMeta.name} | Fast Doorstep Visit | KS Electrical`,
    `Trusted ${serviceName} in ${locMeta.name} | 30-Day Warranty`,
    `${serviceName} ${locMeta.name} | Diagnostics & Repair | KS Electrical`,
    `Doorstep ${serviceName} in ${locMeta.name} | Same-Day Service`
  ];
  const title = selectOption(titleTemplates, seed, 0);

  // Meta Description templates (concise, natural, no fake prices or No.1 claims)
  const descTemplates = [
    `Need ${serviceName.toLowerCase()} in ${locMeta.name}? Fast doorstep visit, upfront quote, genuine spares & 30-day warranty. Serving ${locMeta.landmarks[0]} nearby.`,
    `Book verified ${serviceName.toLowerCase()} in ${locMeta.name} near ${locMeta.societies[0]}. Clear pricing, safety checks & 30-day service warranty.`,
    `Same-day ${serviceName.toLowerCase()} in ${locMeta.name} (${locMeta.pincode}). Trained technicians, transparent estimates & 30-day warranty support.`
  ];
  const description = selectOption(descTemplates, seed, 1);

  const keyword = `${serviceName} in ${locMeta.name}, ${serviceName.toLowerCase()} near me, ${serviceName.toLowerCase()} ${locMeta.pincode}, ${serviceName.toLowerCase()} ${locMeta.societies[0]}, Gaur City ${serviceName.toLowerCase()}, Noida Extension ${serviceName.toLowerCase()}`;
  const heading = `Professional ${serviceName} in ${locMeta.name}`;

  // Service + Location specific intro templates
  const introTemplates = [
    `Looking for reliable ${serviceName.toLowerCase()} in ${locMeta.name}? Our local technicians focus on ${profile.introFocus}, reaching homes near ${locMeta.landmarks[0]} with upfront quotes and 30-day service warranty.`,
    `We provide doorstep ${serviceName.toLowerCase()} across ${locMeta.name}, including flats in ${locMeta.societies[0]} and adjoining blocks (${locMeta.pincode}). Every visit covers ${profile.introFocus} with clear pre-repair estimates.`,
    `Get prompt, safety-first ${serviceName.toLowerCase()} in ${locMeta.name} near ${locMeta.landmarks[1] || locMeta.landmarks[0]}. Our team handles ${profile.introFocus} using proper testing tools and genuine spare components.`
  ];
  const intro = selectOption(introTemplates, seed, 2);

  // Dynamic area landmark descriptions
  const landmarkTemplates = [
    `Our local service network covers ${locMeta.name}, regularly visiting addresses near ${locMeta.landmarks[0]}, ${locMeta.landmarks[1]}, and ${locMeta.landmarks[2] || 'surrounding roads'}. Whether you live in ${locMeta.societies[0]}, ${locMeta.societies[1] || 'nearby towers'}, or residential blocks around ${locMeta.sectors[0]}, our team offers convenient same-day doorstep slots.`,
    `We serve families near ${locMeta.landmarks[0]} and adjacent blocks across ${locMeta.name}. Technicians frequently assist residents in ${locMeta.societies[0]}, ${locMeta.societies[1] || 'nearby societies'}, and ${locMeta.societies[2] || locMeta.sectors[0]} with clear inspection reports and on-spot troubleshooting.`,
    `Covering ${locMeta.name} (PIN: ${locMeta.pincode}), our dispatch covers residential communities near ${locMeta.landmarks[0]} and ${locMeta.landmarks[1]}, including ${locMeta.sectors[0]}, ${locMeta.sectors[1] || 'nearby lanes'}, and complexes like ${locMeta.societies[0]} and ${locMeta.societies[1] || 'adjoining apartments'}.`
  ];
  const landmarksText = selectOption(landmarkTemplates, seed, 3);

  // Why Choose Us points
  const whyChooseUsPoints = [
    [
      { title: "Trained Local Technicians", desc: "Experienced, background-verified technicians equipped for safe residential diagnostics and repairs." },
      { title: "Transparent Upfront Quotes", desc: "Work starts only after we explain the issue clearly and you approve the estimate." },
      { title: "30-Day Service Warranty", desc: "Completed repairs and workmanship are backed by our 30-day warranty support." }
    ],
    [
      { title: "Same-Day Doorstep Visit", desc: `Local dispatch coverage serving ${locMeta.name} and surrounding Greater Noida West corridors promptly.` },
      { title: "Genuine Branded Spares", desc: "Replacement capacitors, elements, valves, and filters sourced from trusted brands." },
      { title: "Safety-First Protocols", desc: profile.safetyChecks }
    ],
    [
      { title: "Accurate Fault Diagnostics", desc: "Digital multimeters and specialized testing tools pinpoint root causes instead of guesswork." },
      { title: "Neat Workmanship", desc: "Clean repair execution respecting apartment walls, balconies, and kitchen surfaces." },
      { title: "Digital Invoice & Support", desc: "Warranty records stay linked to your registered phone number for quick follow-up." }
    ]
  ];
  const whyChooseUs = selectOption(whyChooseUsPoints, seed, 4);

  // Dynamic process steps
  const processStepsPoints = [
    [
      { title: "Doorstep Inspection", desc: `Our technician inspects the unit at your ${locMeta.name} address and verifies the fault safely.` },
      { title: "Clear Estimate Approval", desc: "We explain what failed and confirm labor/parts pricing before starting any repair." },
      { title: "Repair & Safety Check", desc: "Faulty parts are repaired or replaced and key electrical/leakage safety checks are run." },
      { title: "Post-Service Test & Warranty", desc: "Final operation test with you, clean wrap-up, and 30-day service warranty confirmation." }
    ],
    [
      { title: "Fault Verification", desc: "Structured testing of load, connections, airflow, water flow, or sensors based on your issue." },
      { title: "Upfront Quote", desc: "No hidden surprises—approve the itemized estimate before replacement begins." },
      { title: "Precision Execution", desc: "Proper insulated tools and compatible spare components ensure lasting repairs." },
      { title: "Final Handover", desc: "Live performance testing plus practical upkeep tips tailored for your flat." }
    ]
  ];
  const processSteps = selectOption(processStepsPoints, seed, 5);

  // Combine service-specific FAQ with localized FAQs
  const faqs = [
    profile.serviceFaq(locMeta.name),
    {
      q: `Which societies and sectors near ${locMeta.name} do you cover?`,
      a: `We cover ${locMeta.societies.slice(0, 3).join(', ')} and nearby sectors including ${locMeta.sectors.slice(0, 3).join(', ')} (${locMeta.pincode}).`
    },
    {
      q: `Is there a warranty on ${serviceName.toLowerCase()} in ${locMeta.name}?`,
      a: `Yes, all completed repair work comes with our standard 30-day service warranty. We also confirm exact final rates upfront before beginning work.`
    },
    {
      q: `What payment options do you accept after service?`,
      a: `You can pay conveniently after completion via UPI (Google Pay, PhonePe, Paytm) or Cash.`
    }
  ];

  const issuesListHtml = profile.commonIssues
    .map(issue => `<li><strong>${issue.title}:</strong> ${issue.detail}</li>`)
    .join('\n      ');

  // Truly service-specific + location-specific longDescription (no shared AC/fridge/RO paste!)
  const longDescription = `
    <h3>Reliable ${serviceName} in ${locMeta.name} (PIN: ${locMeta.pincode})</h3>
    <p>
      If you need dependable <strong>${serviceName.toLowerCase()} in ${locMeta.name}</strong>, ${businessConfig.name} provides certified doorstep assistance covering ${profile.introFocus}. Our technicians visit homes near <strong>${locMeta.landmarks[0]}</strong>, <strong>${locMeta.landmarks[1]}</strong>, and residential towers such as <strong>${locMeta.societies[0]}</strong> and <strong>${locMeta.societies[1] || locMeta.sectors[0]}</strong> with structured diagnostic tools and clear upfront estimates.
    </p>

    <h3>${profile.commonIssuesHeading}</h3>
    <ul>
      ${issuesListHtml}
    </ul>

    <h3>Safety Protocol &amp; Care Advice for ${locMeta.name} Homes</h3>
    <p>${profile.safetyChecks}</p>
    <p><strong>Practical Maintenance Tip:</strong> ${profile.maintenanceTip}</p>

    <h3>Areas &amp; Societies Served Around ${locMeta.name}</h3>
    <p>
      Regular doorstep visits cover <strong>${locMeta.societies.join(', ')}</strong>, along with surrounding blocks in <strong>${locMeta.sectors.join(', ')}</strong>. Before work starts, our technician shares a clear explanation of the fault and estimated cost—and completed repairs include our <strong>30-day service warranty</strong>.
    </p>
  `;

  return {
    title,
    description,
    keyword,
    heading,
    intro,
    longDescription,
    whyChooseUs,
    processSteps,
    faqs,
    landmarksText,
    nearbySectorsText: `We cover neighboring sectors of ${locMeta.name} including ${locMeta.sectors.join(', ')}.`,
    societiesText: `Serving residents across ${locMeta.societies.join(', ')}.`,
    pincode: locMeta.pincode
  };
};

// Generates rich JSON-LD Schemas dynamically for search engines
export const generateLocalSchemas = (
  serviceSlug: string,
  locationSlug: string,
  businessConfig: { name: string; contacts: string[]; email: string; website: string; logoUrl: string },
  content: GeneratedContent
) => {
  const normalizedLocSlug = normalizeLocalLocationSlug(locationSlug);
  const cleanService = serviceSlug.trim().toLowerCase();
  const normalizedServiceSlug =
    cleanService === 'ac-repair' || cleanService === 'ac-installation'
      ? 'ac-service'
      : cleanService === 'electrician'
      ? 'electrician-service'
      : cleanService;
  const locMeta = LOCATION_DB[normalizedLocSlug] || getFallbackMeta(normalizedLocSlug);
  const siteDomain = businessConfig.website.startsWith('http') ? businessConfig.website : `https://${businessConfig.website}`;
  const canonicalUrl = `${siteDomain}/services/${normalizedServiceSlug}/${normalizedLocSlug}`;

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": businessConfig.name,
    "image": `${siteDomain}${businessConfig.logoUrl}`,
    "telephone": `+91-${businessConfig.contacts[0]}`,
    "contactPoint": businessConfig.contacts.map((num) => ({
      "@type": "ContactPoint",
      "telephone": `+91-${num}`,
      "contactType": "customer service",
      "areaServed": "IN",
      "availableLanguage": ["en", "hi"]
    })),
    "email": businessConfig.email,
    "url": siteDomain,
    "priceRange": "₹99 - ₹4999",
    "logo": `${siteDomain}${businessConfig.logoUrl}`,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": locMeta.landmarks[0] || "Gaur City 1",
      "addressLocality": locMeta.name,
      "addressRegion": "Uttar Pradesh",
      "postalCode": locMeta.pincode,
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 28.5997,
      "longitude": 77.4526
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "08:00",
      "closes": "22:00"
    },
    "areaServed": Array.from(
      new Set([locMeta.name, 'Greater Noida West', 'Noida Extension', ...locMeta.sectors.slice(0, 6)])
    ).map((areaName) => ({
      "@type": "AdministrativeArea",
      "name": areaName
    })),
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": 4.8,
      "reviewCount": 1250
    },
    "review": [
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Jitesh Hassani"
        },
        "datePublished": "2026-05-30",
        "reviewBody": "Very professional technician. Arrived on time, completed the work efficiently.",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": 5
        }
      },
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Sanitha"
        },
        "datePublished": "2026-05-28",
        "reviewBody": "The service is excellent and so genuine in feedback. Guided us honestly regarding spare parts.",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": 5
        }
      }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": content.heading,
    "provider": localBusinessSchema,
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": locMeta.name
    },
    "description": content.description,
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "INR",
      "lowPrice": 99,
      "highPrice": 4999,
      "offerCount": 12
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": content.faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a
      }
    }))
  };

  const breadcrumbsList = [
    { name: 'Home', item: siteDomain },
    { name: 'Services', item: `${siteDomain}/services` },
    { name: content.heading, item: canonicalUrl }
  ];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbsList.map((b, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": b.name,
      "item": b.item
    }))
  };

  return {
    localBusinessSchema,
    serviceSchema,
    faqSchema,
    breadcrumbSchema
  };
};
