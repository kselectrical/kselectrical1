import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = 'https://www.kselectrical.in';
const PHONE_DISPLAY = '+91 7500012911';
const PHONE_TEL = '+917500012911';
const PHONE_ALT_DISPLAY = '+91 7895321472';
const PHONE_ALT_TEL = '+917895321472';

const ROUTES = [
  // 9 Core Service Category Pages (exact rates matched to frontend/src/data.ts)
  {
    route: '/services/ac-service',
    title: 'AC Service & Repair in Gaur City & Greater Noida West | Rate Card | KS Electrical',
    description:
      'Transparent AC service & repair in Gaur City 1 & 2, Noida Extension & Greater Noida West. Check-up ₹299 (adjusted on repair), Split Jet Wash ₹499, R32/R22 Gas Refill ₹2,799, Install ₹1,299, Uninstall ₹699.',
    h1: 'AC Service & Repair in Gaur City & Greater Noida West',
    intro:
      'Doorstep Split AC jet cleaning, repair check-up, R32/R22 gas refilling, installation, and uninstallation with upfront rates and prior approval before replacing any part.',
    highlights: [
      'AC Repair & Check-up — ₹299 (inspection adjusted in final repair bill)',
      'AC Jet Wash & Service (Split) — ₹499',
      'AC Gas Refill (R32 / R22) — ₹2,799',
      'AC Installation (Split) — ₹1,299',
      'AC Uninstallation (Split) — ₹699',
    ],
  },
  {
    route: '/services/ro-service',
    title: 'RO Water Purifier Service & Filter Change in Greater Noida West | KS Electrical',
    description:
      'Doorstep RO service, membrane filter replacement & TDS adjustment in Gaur City, Noida Extension & Greater Noida West. Check-up ₹299, Filter Service ₹399, Install ₹499, Uninstall ₹399.',
    h1: 'Doorstep RO Water Purifier Service & Filter Replacement in Greater Noida West',
    intro:
      'Trusted RO, UV, and UF purifier servicing, TDS calibration, booster pump diagnostics, and filter replacements across Gaur City 1 & 2, Char Murti, Ek Murti & Noida Extension.',
    highlights: [
      'RO Purifier Repair / Filter Check-up — ₹299',
      'RO Purifier Filter Service (labour) — ₹399',
      'RO Purifier Installation — ₹499',
      'RO Purifier Uninstallation — ₹399',
    ],
  },
  {
    route: '/services/geyser-service',
    title: 'Geyser Service, Repair & Descaling in Gaur City & Noida | KS Electrical',
    description:
      'Geyser not heating, leaking or tripping MCB? Fast doorstep repair & descaling in Gaur City, Greater Noida West & Noida. Repair/Check-up ₹249, Descaling ₹599, Install ₹499, Uninstall ₹349.',
    h1: 'Fast Geyser Repair & Tank Descaling in Greater Noida West',
    intro:
      'Safe doorstep geyser diagnostics, hard-water tank descaling, heating element & thermostat checks, and installation across Gaur City & Noida Extension with 30-day warranty.',
    highlights: [
      'Geyser Repair & Check-up — ₹249',
      'Geyser Descaling & Service — ₹599',
      'Geyser Installation — ₹499',
      'Geyser Uninstallation — ₹349',
    ],
  },
  {
    route: '/services/washing-machine-repair',
    title: 'Washing Machine Repair (Front & Top Load) in Greater Noida West | KS Electrical',
    description:
      'Doorstep washing machine repair in Gaur City, Noida Extension & Greater Noida West. Check-up & Repair ₹249, Install ₹399, Uninstall ₹199, Jet/Tub Clean ₹999.',
    h1: 'Doorstep Washing Machine Repair (Front & Top Load) in Greater Noida West',
    intro:
      'Expert repair for drainage issues, spin failure, drum noise, PCB errors, and tub descaling for front-load, top-load, and semi-automatic washing machines.',
    highlights: [
      'Washing Machine Check-up & Repair — ₹249',
      'Washing Machine Installation — ₹399',
      'Washing Machine Uninstallation — ₹199',
      'Washing Machine Jet / Tub Clean — ₹999',
    ],
  },
  {
    route: '/services/refrigerator-repair',
    title: 'Refrigerator Gas Refill & Repair in Greater Noida West | KS Electrical',
    description:
      'Doorstep refrigerator repair & gas charging in Gaur City, Noida Extension & Greater Noida West. Check-up/Labour ₹249, Single-Door Gas ₹999, Double-Door Gas ₹1,499.',
    h1: 'Doorstep Refrigerator Repair & Gas Refill in Greater Noida West',
    intro:
      'Same-day diagnostics for single-door, double-door, frost-free, and inverter refrigerators — cooling fixes, relay/thermostat checks, and eco-friendly gas charging.',
    highlights: [
      'Refrigerator Check-up & Labour — ₹249',
      'Single-Door Gas Charging (R134a/R600a) — ₹999',
      'Double-Door Gas Charging — ₹1,499',
      'Refrigerator Deep Cleaning Service — ₹299',
    ],
  },
  {
    route: '/services/chimney-service',
    title: 'Kitchen Chimney Service & Deep Cleaning in Greater Noida West | KS Electrical',
    description:
      'Doorstep kitchen chimney repair, installation & deep cleaning in Gaur City, Noida Extension & Greater Noida West. Repair ₹199, Install ₹649, Uninstall ₹449, Deep Cleaning ₹1,199.',
    h1: 'Kitchen Chimney Deep Cleaning & Motor Repair in Greater Noida West',
    intro:
      'Restore suction power and eliminate grease with baffle filter degreasing, blower cleaning, motor diagnostics, and neat chimney installation.',
    highlights: [
      'Kitchen Chimney Repair & Diagnostics — ₹199',
      'Kitchen Chimney Installation — ₹649',
      'Kitchen Chimney Uninstallation — ₹449',
      'Kitchen Chimney Normal Cleaning — ₹599',
      'Kitchen Chimney Deep Cleaning — ₹1,199',
    ],
  },
  {
    route: '/services/electrician-service',
    title: 'MCB & Distribution Box Upgrade in Greater Noida West | KS Electrical',
    description:
      'Certified doorstep electrician in Gaur City, Noida Extension & Greater Noida West. Switch/Socket ₹79, Switchboard ₹149, External Switchbox ₹199, MCB ₹169, Main Board ₹299, House Wiring from ₹149/5m.',
    h1: 'Safe Electrician, Switchboard, MCB & Wiring Service in Greater Noida West',
    intro:
      'Background-verified residential electricians for switch/socket repairs, MCB & RCCB upgrades, short-circuit troubleshooting, inverter checks, and house wiring.',
    highlights: [
      'Switch / Socket Repair & Replacement — ₹79',
      'Switchboard Repair & Replacement — ₹149',
      'External Switchbox Installation — ₹199',
      'MCB Replacement & Installation — ₹169',
      'Main Board Installation & Repair — ₹299',
      'House Wiring Labour — Starts at ₹149 / 5m',
    ],
  },
  {
    route: '/services/fan-service',
    title: 'Ceiling & BLDC Fan Repair in Greater Noida West | KS Electrical',
    description:
      'Fast doorstep ceiling, wall, exhaust & BLDC fan service in Gaur City, Noida Extension & Greater Noida West. Basic Install/Uninstall ₹99, Repair ₹149, BLDC Install ₹199, Decorative Install ₹399.',
    h1: 'Fast Doorstep Ceiling, BLDC & Exhaust Fan Repair in Greater Noida West',
    intro:
      'Reliable fan installation, capacitor checks, bearing noise fixes, wobble alignment, and smart BLDC remote receiver pairing across Greater Noida West.',
    highlights: [
      'Basic / Wall / Exhaust Fan Installation — ₹99',
      'Basic Fan Uninstallation — ₹99',
      'Basic Fan Repair — ₹149',
      'BLDC Fan Installation — ₹199',
      'Decorative Fan Installation — ₹399',
    ],
  },
  {
    route: '/services/light-service',
    title: 'Light Fitting & Panel Lights Installation in Greater Noida West | KS Electrical',
    description:
      'LED panel light, tube light, bulb holder & chandelier installation in Gaur City, Noida Extension & Greater Noida West. Bulb Holder ₹79, Tube Light ₹99, Ceiling/Panel Light ₹129, Chandelier ₹749.',
    h1: 'Professional LED Panel Light & Decorative Fitting in Greater Noida West',
    intro:
      'Clean, level installation and repair of bulb holders, LED battens, false-ceiling panel lights, fancy wall sconces, and heavy chandeliers.',
    highlights: [
      'Bulb Holder Installation / Repair — ₹79',
      'Tube Light / Batten Installation — ₹99',
      'Ceiling / Panel Light Installation — ₹129',
      'Fancy / Wall Light Installation — ₹149',
      'Chandelier / Hanging Light Installation — ₹749',
    ],
  },
  {
    route: '/services/home-installations',
    title: 'Home Appliance, TV Mounting & Pigeon Net Installation in Greater Noida West | KS Electrical',
    description:
      'Doorstep balcony pigeon net installation, LED TV wall mounting, curtain rod fitting, plumbing utilities & carpentry adjustments across Gaur City & Noida Extension with 30-day warranty.',
    h1: 'Doorstep TV Wall Mounting & Pigeon Net Installation in Greater Noida West',
    intro:
      'Verified home installation experts for UV-stabilized balcony pigeon nets, heavy TV wall mounts, minor plumbing fixes & carpentry repairs across Greater Noida West.',
    highlights: [
      'Balcony Pigeon Safety Net Installation (UV-Stabilized)',
      'Doorstep Plumbing Utilities & Carpentry Repairs',
      'Gypsum False Ceiling Work & Partition Fixes',
    ],
  },
  {
    route: '/services/microwave-service',
    title: 'Microwave Oven Repair & Cleaning in Greater Noida West & Gaur City | KS Electrical',
    description:
      'Same-day solo, grill & convection microwave repair and steam cleaning in Gaur City, Noida Extension & Greater Noida West. Microwave Repair ₹199, Steam Cleaning ₹199 with 30-day warranty.',
    h1: 'Doorstep Solo, Grill & Convection Microwave Repair in Greater Noida West',
    intro:
      'Certified microwave oven repair for no-heating faults, sparking, touchpad issues, magnetron checks & deep sanitization across Gaur City & Noida Extension.',
    highlights: [
      'Microwave Oven Check-up & Repair — ₹199',
      'Microwave Deep Clean & Steam Sanitization — ₹199',
      'Magnetron, HV Diode & Touch Panel Diagnostics',
    ],
  },
  {
    route: '/emergency-electrician',
    title: '24x7 Emergency Electrician in Gaur City, Greater Noida West & Noida | KS Electrical',
    description:
      'Power cut, sparking switchboard or MCB constantly tripping? Book 24x7 emergency electrician in Gaur City, Noida Extension & Greater Noida West for fast arrival with 30-day warranty.',
    h1: '24x7 Emergency Electrician in Gaur City & Greater Noida West',
    intro:
      'Rapid doorstep dispatch for sudden blackouts, short-circuit smoke, burning wire smell, burnt 16A sockets & tripping main distribution breakers.',
    highlights: [
      '15–30 Min Priority Dispatch in Gaur City & Noida Extension',
      'Short Circuit, Blackout & Sparking Switchboard Repair',
      'MCB / RCCB Overload & Night Emergency Visit',
    ],
  },
  {
    route: '/services/microwave-cleaning',
    title: 'Microwave Deep Cleaning & Steam Sanitization in Gaur City & Noida | KS Electrical',
    description:
      '100% food-safe microwave steam degreasing & odour removal at your doorstep in Gaur City, Noida Extension & Greater Noida West. Starts ₹199 with verified technicians & warranty.',
    h1: 'Microwave Deep Cleaning & Steam Sanitization in Gaur City & Noida',
    intro:
      'Remove stubborn burnt oil splashes, grease buildup, and foul cooking odour inside solo, grill, and convection microwaves with safe steam sanitization.',
    highlights: [
      'Microwave Steam Degreasing & Interior Wipe — ₹199',
      'Glass Turntable & Cavity Grease Removal',
      '100% Food-Safe Non-Toxic Sanitization',
    ],
  },
  {
    route: '/services/microwave-repair',
    title: 'Microwave Oven Repair (Solo, Grill & Convection) in Gaur City & Noida | KS Electrical',
    description:
      'Microwave running but not heating, sparking or keypad unresponsive? Book doorstep microwave repair in Gaur City & Greater Noida West at ₹199 check-up with 30-day warranty.',
    h1: 'Microwave Oven Repair in Gaur City & Greater Noida West',
    intro:
      'Safe doorstep diagnosis for magnetrons, high-voltage capacitors, waveguide mica sheets, turntable motors, and membrane control panels across all brands.',
    highlights: [
      'Microwave Oven Check-up & Repair — ₹199 (adjusted on repair)',
      'Fixes No-Heating, Sparking & Touchpad Errors',
      '30-Day Service Warranty & Genuine Spares',
    ],
  },
  {
    route: '/services/washing-machine-deep-clean',
    title: 'Washing Machine Tub & Drum Deep Cleaning in Gaur City & Noida | KS Electrical',
    description:
      'Remove foul smell, lint sludge & hard-water scale with high-pressure washing machine drum descaling in Gaur City & Noida Extension. Jet Tub Clean ₹999 with 30-day warranty.',
    h1: 'Washing Machine Drum & Tub Deep Cleaning in Greater Noida West',
    intro:
      'Deep pressure jet wash and drum descaling for front-load and top-load washing machines to clear detergent scum, mold odour, and choked drain traps.',
    highlights: [
      'Washing Machine Jet / Tub Deep Clean — ₹999',
      'Hard-Water Scale & Detergent Sludge Removal',
      'Drain Trap & Inlet Filter Mesh Flush',
    ],
  },
  {
    route: '/services/fan-repair',
    title: 'Ceiling, Exhaust & BLDC Fan Repair in Gaur City & Noida | KS Electrical',
    description:
      'Fan spinning slow, noisy or wobbling? Fast doorstep fan repair in Gaur City, Noida Extension & Greater Noida West at ₹149 check-up. Capacitor, bearing & BLDC fixes with 30-day warranty.',
    h1: 'Doorstep Ceiling, Exhaust & BLDC Fan Repair in Gaur City & Noida',
    intro:
      'Same-day fan repair for weak capacitors, noisy ball bearings, regulator faults, wobble balancing, and BLDC remote receiver issues.',
    highlights: [
      'Basic Fan Repair Labour — ₹149',
      'Fan Installation / Uninstallation — ₹99',
      'BLDC Smart Fan Service & Capacitor Replacement',
    ],
  },
  {
    route: '/services/chandelier-installation',
    title: 'Chandelier & Heavy Hanging Light Installation in Gaur City & Noida | KS Electrical',
    description:
      'Safe doorstep chandelier & hanging light installation in Gaur City, Noida Extension & Greater Noida West at ₹749. Heavy concrete-slab anchor mounting & wiring check with 30-day warranty.',
    h1: 'Safe Chandelier & Hanging Light Installation in Gaur City & Noida',
    intro:
      'Precision assembly and concrete-ceiling anchor mounting for crystal chandeliers, duplex stairwell fixtures, and heavy pendant lights.',
    highlights: [
      'Chandelier / Hanging Light Installation — ₹749',
      'Expansion Anchor Fastening Directly into Concrete Slab',
      'Full Wiring Safety & Balanced Level Check',
    ],
  },
  {
    route: '/services/inverter-battery-service',
    title: 'Inverter & Battery Service, Repair & Acid Check in Gaur City & Noida | KS Electrical',
    description:
      'Inverter not charging battery, low backup or terminal corrosion? Book doorstep inverter & battery service in Gaur City, Noida Extension & Greater Noida West with 30-day warranty.',
    h1: 'Doorstep Inverter & Battery Service in Gaur City & Noida',
    intro:
      'Complete home inverter diagnostics, battery distilled-water refilling, terminal sulfation cleaning, backup load testing, and UPS changeover check.',
    highlights: [
      'Inverter & Battery Check-up & Service — Same-Day Visit',
      'Distilled Water Top-up & Terminal Corrosion Cleaning',
      'Changeover Switch & Overload Diagnostics',
    ],
  },
  {
    route: '/services/elec-main-board',
    title: 'Main Board Installation & Repair in Gaur City & Greater Noida West | KS Electrical',
    description:
      'Inspection & repair labour for main distribution board (DB), loose busbar or MCB box faults in Gaur City, Noida Extension & Greater Noida West at ₹299 with 30-day warranty.',
    h1: 'Main Distribution Board (DB) Installation & Repair in Greater Noida West',
    intro:
      'Certified electricians for main distribution box phase load inspection, busbar tightening, burnt breaker replacement & safe earthing checks across Greater Noida West.',
    highlights: [
      'Main Board Installation & Repair — ₹299 (labour/inspection)',
      'Phase Balance, Busbar & MCB/RCCB Inspection',
      '30 Days Labour Warranty & Prior Spare Approval',
    ],
  },
  {
    route: '/services/kitchen-chimney-normal-cleaning',
    title: 'Kitchen Chimney Normal Cleaning in Gaur City & Greater Noida West | KS Electrical',
    description:
      'Doorstep kitchen chimney baffle & mesh filter wash, outer body degreasing & suction check in Gaur City, Noida Extension & Greater Noida West at ₹599 with 30-day warranty.',
    h1: 'Kitchen Chimney Normal Filter Cleaning in Greater Noida West',
    intro:
      'Fast baffle and mesh filter degreasing, outer hood wipe-down, oil cup cleaning, and suction inspection for Faber, Elica, Hindware, Glen & Kaff chimneys.',
    highlights: [
      'Kitchen Chimney Normal Cleaning — ₹599',
      'Baffle & Mesh Filter Degreasing + Body Wipe',
      '30 Days Warranty & Suction Check',
    ],
  },

  // 5 Key Local Area Hub Pages
  {
    route: '/we-serve/gaur-city-1',
    title: 'Gaur City 1 Doorstep AC Service, Electrician & Appliance Repair | KS Electrical',
    description:
      'Fast doorstep electrician, AC repair, RO service, and appliance repair in Gaur City 1 (1st to 7th Avenues, Amrapali Centurian Park Terrace Homes, Gaur City Center, Boulevard Walk). Verified technicians with 30-day warranty.',
    h1: 'Doorstep AC & Electrician Services in Gaur City 1',
    intro:
      'Serving 1st to 7th Avenues, Amrapali Centurian Park Terrace Homes, Gaur City Center, Boulevard Walk, Gaur Saundaryam, Sector 4, Sector 2, and Shahberi with upfront rates and 15–20 min dispatch.',
    highlights: [
      'AC Repair Check-up ₹299 • Split Jet Wash ₹499',
      'Electrician Switch/Socket ₹79 • MCB ₹169',
      'RO Check-up ₹299 • Geyser Repair ₹249',
    ],
  },
  {
    route: '/we-serve/gaur-city-2',
    title: 'Gaur City 2 Doorstep AC Service, Electrician & Appliance Repair | KS Electrical',
    description:
      'Fast doorstep electrician, AC repair, RO service, and appliance repair in Gaur City 2 & Sector 16C (10th–16th Avenues, Sam Palm Olympia, VVIP Homes, Divyansh Flora, Casa Woodstock). Verified technicians with 30-day warranty.',
    h1: 'Doorstep AC & Electrician Services in Gaur City 2',
    intro:
      'Local technicians serving 10th to 16th Avenues, Sam Palm Olympia, VVIP Homes, Divyansh Flora, Casa Woodstock, Geotech Pristine Avenue, Wall Rock Aishwaryam, Krishna Apra Royal Court, and nearby Chipiyana Buzurg.',
    highlights: [
      'AC Repair Check-up ₹299 • Split Jet Wash ₹499',
      'AC Gas Refill (R32/R22) ₹2,799 • Install ₹1,299',
      'Washing Machine & Refrigerator Check-up ₹249',
    ],
  },
  {
    route: '/we-serve/noida-extension',
    title: 'Noida Extension Doorstep AC Service, Electrician & Appliance Repair | KS Electrical',
    description:
      'Fast doorstep electrician, AC repair, RO service, and appliance repair across Noida Extension Sector 1, 2, 3, 4, 10, 12, 16B & 16C high-rise societies. Transparent rates and 30-day warranty.',
    h1: 'Doorstep AC & Electrician Services in Noida Extension',
    intro:
      'Serving Char Murti, Ek Murti, Gaur City 1 & 2, Sector 1–16C, Techzone 4, Knowledge Park 5, Bisrakh, Shahberi, Haibatpur, and Chipiyana Buzurg with upfront billing.',
    highlights: [
      'AC Jet Wash ₹499 • Check-up ₹299',
      'RO Service ₹299 • Chimney Check-up ₹199',
      'Fan Install ₹99 • Light Holder ₹79',
    ],
  },
  {
    route: '/we-serve/crossings-republik',
    title: 'Crossings Republik Doorstep AC Service, Electrician & Appliance Repair | KS Electrical',
    description:
      'Doorstep AC service, electrician, RO purifier, geyser, and appliance repair in Crossings Republik (NH-24, Ghaziabad). Transparent rate card and 30-day warranty.',
    h1: 'Doorstep AC & Electrician Services in Crossings Republik',
    intro:
      'Reliable doorstep home repair coverage across Crossings Republik townships, NH-24, and nearby Ghaziabad societies with upfront rates.',
    highlights: [
      'AC Check-up ₹299 • Split Jet Wash ₹499',
      'Electrician & MCB Repairs from ₹79',
      'RO, Geyser, Fridge & Washing Machine Repair',
    ],
  },
  {
    route: '/we-serve/greater-noida-west',
    title: 'Greater Noida West Doorstep AC Service, Electrician & Appliance Repair | KS Electrical',
    description:
      'Complete doorstep AC service, electrician, RO filter, washing machine, fridge, geyser & chimney repair across 95+ societies in Greater Noida West. Verified technicians & 30-day warranty.',
    h1: 'Doorstep AC & Electrician Services in Greater Noida West',
    intro:
      'Full coverage across Gaur City 1 & 2, Char Murti, Ek Murti, Sector 1, 2, 3, 4, 10, 12, 16B, 16C, Techzone 4, Knowledge Park 5, Bisrakh, Jalpura, Aimnabad, Patwari, Vaidpura, Saini, Haibatpur, Ithaira, Chipiyana Buzurg, Shahberi, Ecotech 3, Milak Lachchhi, Achheja & Bhanauta.',
    highlights: [
      'AC Check-up ₹299 • Jet Wash ₹499 • Gas ₹2,799',
      'Switch/Socket ₹79 • MCB ₹169 • Wiring from ₹149/5m',
      'RO ₹299 • Geyser ₹249 • WM ₹249 • Fridge ₹249',
    ],
  },

  // 6 Core Informational & Conversion Pages
  {
    route: '/videos',
    title: 'Service Videos & Repair Demos | KS Electrical & AC Services',
    description:
      'Watch the latest AC service, repair demos, electrical safety tips, and doorstep maintenance videos from KS Electrical & AC Services in Gaur City & Greater Noida West.',
    h1: 'Latest Service Videos & Demos',
    intro:
      'Watch real on-site AC jet cleaning, electrical troubleshooting, and home appliance repair demos from our team across Gaur City & Greater Noida West.',
    highlights: [
      'Official YouTube channel auto-synced video feed',
      'AC jet wash, gas check & electrical safety demos',
      'Book any demonstrated service directly online',
    ],
  },
  {
    route: '/careers',
    title: 'Join as Technician | Careers & Jobs | KS Electrical & AC Services',
    description:
      'Join KS Electrical & AC Services as an AC technician, electrician, or appliance specialist in Gaur City & Greater Noida West. Quick direct application — no login required.',
    h1: 'Join as Technician (टेक्नीशियन जुड़ें)',
    intro:
      'Work with our local field team across Gaur City 1 & 2, Ek Murti, Char Murti, Crossings Republik, and Greater Noida West. Apply directly in 1 minute without login.',
    highlights: [
      'Hiring AC Technicians, Electricians & Appliance Specialists',
      'Direct form — no Google login or OTP required',
      'Call or WhatsApp our team directly to apply',
    ],
  },
  {
    route: '/sell-old-ac',
    title: 'Sell Old AC Online in Gaur City & Greater Noida West | Instant Cash | KS Electrical',
    description:
      'Sell old, scrap, or dead Window & Split ACs in Gaur City, Noida Extension & Greater Noida West. Free uninstallation, doorstep inspection & instant cash/UPI payment.',
    h1: 'Sell Your Old or Scrap AC in Gaur City & Greater Noida West',
    intro:
      'Get fair value for working or dead Window and Split ACs with free wall uninstallation, doorstep inspection, and instant cash or UPI payment.',
    highlights: [
      'Window AC (Scrap / Working) — ₹4,500 to ₹8,000 estimate',
      'Split AC (Scrap / Working) — ₹4,500 to ₹9,000 estimate',
      'Free AC uninstallation & instant cash/UPI payout',
    ],
  },
  {
    route: '/about',
    title: 'About Us | KS Electrical & AC Services Noida Extension & Gaur City',
    description:
      'Learn about KS Electrical & AC Services — verified local technicians providing transparent AC, electrical, RO & appliance repair across Gaur City & Greater Noida West.',
    h1: 'About KS Electrical & AC Services',
    intro:
      'Powering your home safely across Gaur City 1 & 2, Noida Extension, and Greater Noida West with background-verified technicians, transparent rate cards, and 30-day warranty.',
    highlights: [
      '10,000+ happy customers serviced across NCR',
      'Transparent online rate card & prior approval policy',
      '4.8★ average customer rating with 30-day warranty',
    ],
  },
  {
    route: '/contact',
    title: 'Contact Us | KS Electrical And AC Services Noida Extension & Gaur City',
    description:
      'Connect with KS Electrical & AC Services. Call +91-7500012911 or log doorstep service dispatch queries in Gaur City & Noida Extension.',
    h1: 'Contact KS Electrical & AC Services',
    intro:
      'Reach our local dispatch team for AC repair, electrician visits, RO maintenance, appliance service, or technician inquiries in Gaur City & Greater Noida West.',
    highlights: [
      'Helpline: +91 7500012911 / +91 7895321472',
      'Email: kselectrical004@gmail.com',
      'Service Hours: 8:00 AM – 10:00 PM (All Days)',
    ],
  },
  {
    route: '/faq',
    title: 'FAQ Service Helpdesk | KS Electrical & AC Services',
    description:
      'Browse our complete doorstep home services FAQ. Solutions for AC installation, gas charging, RO filters, electrical short circuits, and washing machine repairs.',
    h1: 'Frequently Asked Questions',
    intro:
      'Clear answers about inspection fees, spare part approvals, warranties, AC gas refills, RO filters, and doorstep service coverage.',
    highlights: [
      'Inspection fee adjusted in final bill if repair availed',
      'Upfront estimate & approval before part replacement',
      '30-day service warranty on eligible repairs',
    ],
  },
  {
    route: '/ac-bill-calculator',
    title: 'AC Electricity Bill & Savings Calculator | KS Electrical & AC Services',
    description:
      'Calculate your monthly Split or Window AC electricity bill in Greater Noida West & NCR. See how much dusty coils add (+18%) and check payback on a ₹499 AC jet wash.',
    h1: 'AC Electricity Bill & Savings Calculator',
    intro:
      'Estimate daily kWh units and monthly AC bills for 1.0, 1.5, and 2.0 Ton inverter and non-inverter ACs across Gaur City, Noida Extension & Greater Noida West.',
    highlights: [
      'Compare 5-Star Inverter, 3-Star Inverter & Non-Inverter ACs',
      'See extra electricity wasted by dusty coils (+18%)',
      'Split AC Jet Wash ₹499 — pays back fast via lower bills',
    ],
  },
  {
    route: '/pari-chowk-surajpur',
    title: 'AC Service, Gas Charging & RO Repair in Pari Chowk & Surajpur | KS Electrical & AC Services',
    description:
      'KS Electrical & AC Services in Pari Chowk & Surajpur, Greater Noida. Dedicated active technician Imran Khan (14 yrs exp) at +91 9762952956 for AC service, repair, installation, R32/R22/R410A gas charging & RO repair. Main Helpline: +91 7500012911.',
    h1: 'AC Service, Gas Charging & RO Repair in Pari Chowk & Surajpur',
    intro:
      'Doorstep AC service, repair, installation, R32/R22/R410A gas charging, and RO water purifier service in Pari Chowk and Surajpur, Greater Noida by KS Electrical & AC Services. Dedicated Technician: Imran Khan (+91 9762952956).',
    highlights: [
      'Dedicated Active Technician: Imran Khan (+91 9762952956, 14 Years Experience)',
      'AC सर्विस / रिपेयर / इंस्टॉलेशन (AC Service / Repair / Installation)',
      'AC गैस चार्जिंग (R32 / R22 / R410A)',
      'RO वॉटर प्यूरीफायर सर्विस / रिपेयर (RO Water Purifier Service / Repair)',
      'Service Locations: Pari Chowk & Surajpur, Greater Noida',
    ],
  },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeAttr(str) {
  return escapeHtml(str);
}

function replaceOrInsertTag(html, regex, replacement) {
  if (regex.test(html)) {
    return html.replace(regex, replacement);
  }
  return html.replace('</head>', `  ${replacement}\n  </head>`);
}

function buildRootFallbackHtml(page) {
  const itemsHtml = page.highlights
    .map((item) => `        <li>${escapeHtml(item)}</li>`)
    .join('\n');

  return `<div id="root">
      <div style="font-family:Poppins,Inter,system-ui,-apple-system,sans-serif;background:#f8fafc;color:#0f172a;padding:5.5rem 1.25rem 3rem;max-width:56rem;margin:0 auto;">
        <p style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#ea580c;margin:0 0 0.5rem;">KS Electrical &amp; AC Services</p>
        <h1 style="font-size:1.75rem;line-height:1.25;font-weight:800;margin:0 0 0.75rem;color:#0f172a;">${escapeHtml(page.h1)}</h1>
        <p style="font-size:0.95rem;line-height:1.6;color:#475569;margin:0 0 1.25rem;">${escapeHtml(page.intro)}</p>
        <ul style="margin:0 0 1.25rem;padding-left:1.25rem;color:#1e293b;font-size:0.9rem;line-height:1.7;">
${itemsHtml}
        </ul>
        <p style="margin:0;font-size:0.9rem;font-weight:700;color:#0f172a;">
          Call Helpline: <a href="tel:${PHONE_TEL}" style="color:#ea580c;text-decoration:none;">${PHONE_DISPLAY}</a>${page.route === '/pari-chowk-surajpur' ? '' : ` / <a href="tel:${PHONE_ALT_TEL}" style="color:#ea580c;text-decoration:none;">${PHONE_ALT_DISPLAY}</a>`}
          &nbsp;|&nbsp;
          <a href="/book" style="color:#1d4ed8;text-decoration:none;">Book Online</a>
          &nbsp;|&nbsp;
          <a href="/services" style="color:#1d4ed8;text-decoration:none;">All Services</a>
        </p>
      </div>
    </div>`;
}

function prerenderSeoRoutes() {
  const distDir = path.join(__dirname, '../dist');
  const templatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing build template: ${templatePath}`);
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf8');
  const routeMap = new Map();
  for (const page of ROUTES) {
    routeMap.set(page.route, page);
  }

  // Add core directory & conversion pages if not already in ROUTES
  const extraStaticPages = [
    {
      route: '/services',
      title: 'All Electrical, AC & Home Services in Gaur City & Greater Noida West | KS Electrical',
      description:
        'Book certified electricians, AC repair, RO service, fan repair, chimney cleaning & appliance repair at your doorstep in Gaur City & Greater Noida West with transparent rates.',
      h1: 'All Electrical, AC & Home Appliance Services',
      intro:
        'Browse 55+ transparent doorstep services across AC, electrical wiring, RO purifier, geyser, washing machine, refrigerator, chimney & microwave repair.',
      highlights: [
        'Verified Local Technicians with Upfront Rate Card',
        '30-Day Service Warranty on Eligible Repairs',
        'Same-Day Dispatch in Gaur City & Greater Noida West',
      ],
    },
    {
      route: '/ac-on-rent',
      title: 'AC on Rent in Gaur City, Noida Extension & Greater Noida West | KS Electrical',
      description:
        'Rent Split & Window AC (1 Ton, 1.5 Ton, 2 Ton) in Gaur City, Noida Extension & Greater Noida West with fast installation, free maintenance & transparent seasonal plans.',
      h1: 'Split & Window AC on Rent in Gaur City & Noida Extension',
      intro:
        'Seasonal & monthly AC rental plans for flats across Gaur City 1 & 2, Char Murti, Ek Murti, Crossings Republik & Greater Noida West.',
      highlights: [
        'Window & Split ACs (1T / 1.5T / 2T)',
        'Standard Installation & Breakdown Maintenance Support',
        'Fast Delivery Across Greater Noida West',
      ],
    },
    {
      route: '/book',
      title: 'Book Doorstep AC & Electrician Service Online | KS Electrical',
      description:
        'Book same-day electrician, AC repair, RO service, geyser, chimney or appliance repair online in Gaur City & Greater Noida West. No advance payment needed.',
      h1: 'Book Doorstep Home Service Online',
      intro:
        'Select your service category, society location and preferred time slot for quick doorstep technician confirmation.',
      highlights: [
        'Pay After Service via UPI or Cash',
        'Clear Quote & Prior Approval Before Spare Parts',
        '30-Day Service Warranty on Eligible Repairs',
      ],
    },
    {
      route: '/reviews',
      title: 'Customer Reviews & Feedback | KS Electrical & AC Services Gaur City',
      description:
        'Read verified homeowner reviews from Gaur City 1 & 2, Eco Village, Panchsheel Greens, Crossings Republik & Greater Noida West for AC, electrical & RO services.',
      h1: 'Verified Customer Reviews & Feedback',
      intro:
        'Honest feedback from 1,200+ homeowners across Gaur City, Char Murti, Ek Murti, Crossings Republik & Noida Extension.',
      highlights: [
        '4.8★ Rated Doorstep Home Service Team',
        'Real Feedback Across 30+ Residential Societies',
        '30-Day Post-Service Warranty Support',
      ],
    },
    {
      route: '/blog',
      title: 'Home Appliance & Electrical Care Blog | KS Electrical & AC Services',
      description:
        'Practical tips for AC cooling, MCB tripping prevention, RO maintenance, pigeon netting & appliance care by KS Electrical technicians in Greater Noida West.',
      h1: 'Home Appliance & Electrical Troubleshooting Guides',
      intro:
        'Learn how to prevent high AC electricity bills, short circuits, and seasonal appliance breakdowns.',
      highlights: [
        'AC Gas Leakage & Low Cooling Troubleshooting',
        'MCB Tripping & Short Circuit Safety Guides',
        'RO Filter Change & Balcony Pigeon Netting Tips',
      ],
    },
    {
      route: '/shop',
      title: 'Electrical Parts, AC & RO Spares Shop | KS Electrical Store',
      description:
        'Order genuine electrical switches, LED lights, MCBs, AC accessories & RO spares with doorstep delivery across Gaur City & Greater Noida West.',
      h1: 'KS Electrical Genuine Spares & Electrical Store',
      intro:
        'Genuine branded electrical components, modular accessories, and appliance spares delivered across Greater Noida West.',
      highlights: [
        '100% Genuine Branded Electrical Components',
        'Fast Local Delivery in Gaur City & Noida Extension',
        'Installation Support Available on Request',
      ],
    },
    {
      route: '/we-serve',
      title: 'Areas & Societies We Serve | Gaur City, Char Murti, Ek Murti & Greater Noida West | KS Electrical',
      description:
        'Explore all residential societies and sectors served by KS Electrical across Gaur City 1 & 2, Char Murti, Ek Murti, Crossings Republik, Noida Extension & Greater Noida West.',
      h1: 'Areas & Societies We Serve',
      intro:
        'Check doorstep availability and explore service rates across Gaur City, Noida Extension, Greater Noida West & Crossings Republik.',
      highlights: [
        'Gaur City 1 & 2, Char Murti & Ek Murti Hubs',
        'Crossings Republik, Indirapuram, Vaishali & Vasundhara',
        '15–30 Min Local Technician Dispatch',
      ],
    },
    {
      route: '/local-landing',
      title: 'Local Service Areas Directory | KS Electrical & AC Services',
      description:
        'Browse all doorstep service & location pages across Gaur City 1 & 2, Char Murti, Ek Murti, Crossings Republik, Noida Extension & Greater Noida West.',
      h1: 'Our Local Service Areas Directory',
      intro:
        'Direct links to customized rates and technician coverage for every service across Greater Noida West & Ghaziabad.',
      highlights: [
        '11 Core Services Across 12 Local Hubs',
        'Transparent Upfront Pricing & 30-Day Warranty',
        'Instant Online & Call Booking',
      ],
    },
    {
      route: '/we-serve/char-murti',
      title: 'Char Murti (Gaur Chowk) Doorstep AC Service, Electrician & Appliance Repair | KS Electrical',
      description:
        'Doorstep AC service, electrician, chimney cleaning, RO & appliance repair near Char Murti Chowk, Mahagun Mywoods, Fusion Homes, Shahberi & Haibatpur with 30-day warranty.',
      h1: 'Doorstep AC & Electrician Services in Char Murti (Gaur Chowk)',
      intro:
        'Fast 15-minute local visits around Char Murti Chowk, Gaur Saundaryam, Mahagun Mywoods, Fusion Homes, Apex Golf Avenue, Kisan Chowk, Shahberi, Haibatpur, and Chipiyana Buzurg.',
      highlights: [
        'AC Check-up ₹299 • Split Jet Wash ₹499',
        'Electrician Switch/Socket ₹79 • MCB ₹169',
        'Chimney, RO, Geyser & Washing Machine Repair',
      ],
    },
    {
      route: '/we-serve/ek-murti',
      title: 'Ek Murti Chowk Doorstep AC Service, Electrician & Appliance Repair | KS Electrical',
      description:
        'Fast doorstep AC service, electrician, RO purifier & appliance repair in Ek Murti Chowk, Sector 1, Sector 10, Sector 12, Bisrakh & Knowledge Park 5 / Tilpata Corridor with 30-day warranty.',
      h1: 'Doorstep AC & Electrician Services in Ek Murti Chowk',
      intro:
        'Serving Eco Village 1–3, Sector 1 (Stellar One, Arihant One, ATS Destinaire), Sector 10 (Happy Trails, Coco County), Sector 12 (Fusion The Brook, Eldeco La Vida Bella), Imperia H2O / Knowledge Park 5, Bisrakh, Jalpura, Aimnabad, Patwari, Vaidpura, Saini, Ecotech 3, Milak Lachchhi, Achheja & Bhanauta.',
      highlights: [
        'AC Jet Wash ₹499 • Check-up ₹299',
        'RO Purifier ₹299 • Geyser Repair ₹249',
        '30-Day Service Warranty & Verified Technicians',
      ],
    },
    {
      route: '/we-serve/sector-16b',
      title: 'Sector 16B Doorstep AC Service, Electrician & Appliance Repair | KS Electrical',
      description:
        'Doorstep AC repair, electrician, RO service & washing machine repair in Sector 16B (Ajnara Homes, Ajnara Le Garden, RG Luxury Homes, Shri Radha Sky Gardens, Emenox La Solara) & Haibatpur with 30-day warranty.',
      h1: 'Doorstep AC & Electrician Services in Sector 16B',
      intro:
        'Reliable local dispatch across Ajnara Homes, Ajnara Le Garden, RG Luxury Homes, Shri Radha Sky & Aqua Gardens, SKA Divya Towers, Emenox La Solara, Radhey Casa Greens 1, Anthem French Apartments, Eco Village 2–3, Haibatpur, and Chipiyana Buzurg.',
      highlights: [
        '15–20 Min Dispatch in Sector 16B Societies',
        'Upfront Rate Card Before Repair',
        '30-Day Warranty on Eligible Repairs',
      ],
    },
    {
      route: '/we-serve/techzone-4',
      title: 'Techzone 4 Doorstep AC Service, Electrician & Appliance Repair | KS Electrical',
      description:
        'Same-day doorstep electrician, AC repair, RO service & appliance repair in Techzone 4 (Amrapali Dream Valley, Verona Heights, Eternia, Saviour Greenarch, NX-One, CRC Joyous) with 30-day warranty.',
      h1: 'Doorstep AC & Electrician Services in Techzone 4',
      intro:
        'Fast doorstep maintenance across Amrapali Dream Valley, Verona Heights, Leisure Valley / Eternia Residences, Saviour Greenarch, Mayfair Residency, Apex Splendour, KVD Wind Park, CRC Joyous, NX-One, Cherry County, Ithaira, Patwari, Bisrakh & Ecotech 3.',
      highlights: [
        'AC Check-up ₹299 • Split Jet Wash ₹499',
        'Electrician, Chimney, RO & Geyser Repair',
        'Verified Local Team & Digital Invoice',
      ],
    },
    {
      route: '/blog/how-often-should-we-do-ac-service',
      title: 'AC Service कितने महीने में करानी चाहिए? | AC Maintenance Guide | KS Electrical',
      description: 'AC service kitne mahine mein karani chahiye, coil safai kab karein aur electricity bill kaise bachayein — KS Electrical expert guide.',
      h1: 'AC Service कितने महीने में करानी चाहिए? जानिए सही समय',
      intro: 'Split aur Window AC ke liye summer aur monsoon servicing schedule, coil safai aur efficiency tips.',
      highlights: ['Pre-Summer Jet Wash Guide', 'Save Up to 20% Electricity Bill', '30-Day Service Warranty'],
    },
    {
      route: '/blog/why-ac-cooling-drops',
      title: 'AC Cooling कम क्यों हो जाती है? जानिए कारण | AC Low Cooling Problem | KS Electrical',
      description: 'Split ya Window AC thanda hawa nahi de raha? Janiye 5 mukhya kaaran aur Gaur City / Noida Extension mein turant samadhan.',
      h1: 'AC Cooling कम क्यों हो जाती है? जानिए 5 मुख्य कारण और उपाय',
      intro: 'Dirty filter, condenser choke, capacitor fault ya gas leak ki pehchan aur safe AC repair steps.',
      highlights: ['5 Common AC Cooling Faults', 'Same-Day Check-up ₹299', '30-Day Service Warranty'],
    },
    {
      route: '/blog/ro-water-purifier-maintenance-guide',
      title: 'RO Water Purifier Maintenance Guide | Filter Service Interval | KS Electrical',
      description: 'RO sediment, carbon filter aur membrane kab badalna chahiye aur sahi drinking water TDS kya hona chahiye — complete RO guide.',
      h1: 'RO Water Purifier Maintenance Guide: कब बदलें फिल्टर्स?',
      intro: 'High-TDS Greater Noida West water ke liye RO pre-filter, membrane care aur TDS tuning tips.',
      highlights: ['Filter Change Schedule', 'Safe TDS Calibration', 'RO Check-up ₹299 • Filter Service ₹399'],
    },
    {
      route: '/blog/summer-ac-maintenance-tips',
      title: 'Summer AC Maintenance Tips for Indian Summers | AC Care | KS Electrical',
      description: 'Garmiyon mein AC breakdown se bachne, 24°C setting aur voltage protection ke smart tarike — KS Electrical guide.',
      h1: 'Summer AC Maintenance Tips: गर्मियों में एसी को सुरक्षित रखें',
      intro: 'Peak Indian summer ke liye AC pre-check, stabilizer check aur outdoor airflow tips.',
      highlights: ['Peak Summer AC Protection', 'Split AC Jet Wash ₹499', '30-Day Service Warranty'],
    },
    {
      route: '/blog/ac-gas-leakage-reasons-solutions-noida-extension',
      title: 'AC Gas Leakage Repair in Noida Extension & Gaur City | KS Electrical',
      description: 'AC mein gas kyun leak hoti hai? Copper pipe nitrogen leak testing, brazing aur R32/R410A gas charging guide.',
      h1: 'AC Gas Leakage? जानिए मुख्य कारण और Noida Extension में इसका सही समाधान',
      intro: 'Open drain aur U-bend corrosion se gas leakage aur pure R32/R22 refilling process.',
      highlights: ['Nitrogen Leak Testing', 'R32 / R22 Pure Refrigerant Refill', '30-Day Service Warranty'],
    },
    {
      route: '/blog/best-balcony-pigeon-netting-guide-gaur-city',
      title: 'Best Balcony Pigeon Netting in Gaur City 1 & 2 | Bird Proofing | KS Electrical',
      description: 'High-rise flats mein UV-stabilized HDPE pigeon safety net installation aur balcony bird proofing ki poori guide.',
      h1: 'Gaur City में कबूतरों से हैं परेशान? Balcony Pigeon Netting कराने की पूरी गाइड',
      intro: 'Gaur City, Char Murti aur Ek Murti ke high-rise apartments ke liye durable balcony pigeon net guide.',
      highlights: ['UV-Stabilized HDPE Net', 'Stainless Steel Hook Anchoring', 'Safe Balcony Bird Proofing'],
    },
    {
      route: '/blog/short-circuit-mcb-tripping-prevention-tips',
      title: 'How to Prevent MCB Tripping & Short Circuits | Local Electrician | KS Electrical',
      description: 'Ghar mein baar-baar MCB kyun trip hoti hai aur short circuit se kaise bachein — certified electrician safety guide.',
      h1: 'घर में बार-बार MCB Tripping और Short Circuit होने के कारण और बचाव',
      intro: 'AC aur geyser ke 16A socket load, RCCB safety aur earthing check ke zaroori niyam.',
      highlights: ['16A Appliance Socket Check', 'MCB & RCCB Safety Guide', '24x7 Emergency Electrician Support'],
    },
    {
      route: '/privacy-policy',
      title: 'Privacy Policy | KS Electrical & AC Services',
      description:
        'Privacy Policy for KS Electrical & AC Services describing how customer contact, booking, and digital billing details are protected in compliance with Indian law.',
      h1: 'Privacy Policy',
      intro:
        'How KS Electrical & AC Services collects, uses, and protects your booking details, phone numbers, and digital service records.',
      highlights: [
        'Customer contact details used strictly for doorstep service coordination',
        'Public reviews exclude private mobile numbers and emails',
        'Digital helpline support at +91 7500012911 / +91 7895321472',
      ],
    },
    {
      route: '/terms-and-cond',
      title: 'Terms & Conditions & 30-Day Service Warranty | KS Electrical & AC Services',
      description:
        'Service terms, 30-day replaced-spares & workmanship warranty policy, inspection fee adjustment, and cancellation rules for KS Electrical & AC Services.',
      h1: 'Terms of Service & Warranty Conditions',
      intro:
        'Official doorstep servicing terms, prior estimate approval policy, inspection adjustment, and 30-day warranty terms.',
      highlights: [
        '30-Day Service & Replaced Spares Warranty on Eligible Repairs',
        'Upfront Quotation & Customer Approval Before Part Replacement',
        'Helpline Support: +91 7500012911 / +91 7895321472',
      ],
    },
    {
      route: '/anti-discrimination',
      title: 'Anti-Discrimination & Customer Respect Policy | KS Electrical & AC Services',
      description:
        'Zero-tolerance anti-discrimination and equal treatment policy for homeowners, customers, and field technicians at KS Electrical & AC Services.',
      h1: 'Non-Discrimination & Mutual Respect Policy',
      intro:
        'We serve all residential societies and customers equally with dignity, transparency, and respect across Greater Noida West & Ghaziabad.',
      highlights: [
        'Equal transparent rate cards across all homes and societies',
        'Zero tolerance for discrimination against customers or technicians',
        'Compliance Helpline: +91 7500012911 / +91 7895321472',
      ],
    },
  ];
  for (const page of extraStaticPages) {
    if (!routeMap.has(page.route)) {
      routeMap.set(page.route, page);
    }
  }

  // Parse active catalog entries from src/serviceCatalog.ts (skipping 301-redirected AC aliases)
  const REDIRECTED_SERVICE_SLUGS = new Set(['ac-repair', 'ac-installation']);
  const catalogPath = path.join(__dirname, '../src/serviceCatalog.ts');
  if (fs.existsSync(catalogPath)) {
    const catalogSrc = fs.readFileSync(catalogPath, 'utf8');
    const entryRegex = /title:\s*'([^']+)'[\s\S]*?slug:\s*'([^']+)'[\s\S]*?category:\s*'([^']+)'/g;
    let match;
    while ((match = entryRegex.exec(catalogSrc)) !== null) {
      const [, srvTitle, srvSlug, srvCat] = match;
      if (REDIRECTED_SERVICE_SLUGS.has(srvSlug)) continue;
      const route = `/services/${srvSlug}`;
      if (!routeMap.has(route)) {
        routeMap.set(route, {
          route,
          title: `${srvTitle} in Gaur City & Greater Noida West | KS Electrical`,
          description: `Book doorstep ${srvTitle.toLowerCase()} in Gaur City, Noida Extension & Greater Noida West. Transparent upfront quote, verified ${srvCat.toLowerCase()} technicians & 30-day warranty.`,
          h1: `${srvTitle} in Gaur City & Greater Noida West`,
          intro: `Certified doorstep ${srvTitle.toLowerCase()} across Gaur City 1 & 2, Char Murti, Ek Murti, Crossings Republik & Noida Extension with upfront rates and 30-day service warranty.`,
          highlights: [
            `${srvTitle} — Verified Doorstep Service`,
            'Transparent Upfront Estimate Before Work',
            '30-Day Service Warranty & Digital Invoice',
          ],
        });
      }
    }
  }

  // Add all 11 core categories x 12 locations + high-intent specific sub-service local routes
  const localServices = [
    { slug: 'ac-service', name: 'AC Service & Repair' },
    { slug: 'ro-service', name: 'RO Purifier Service & Repair' },
    { slug: 'electrician-service', name: 'Electrician Service' },
    { slug: 'washing-machine-repair', name: 'Washing Machine Repair' },
    { slug: 'refrigerator-repair', name: 'Refrigerator Gas Refill & Repair' },
    { slug: 'chimney-service', name: 'Kitchen Chimney Service & Deep Cleaning' },
    { slug: 'geyser-service', name: 'Geyser Service & Repair' },
    { slug: 'fan-service', name: 'Ceiling & BLDC Fan Service' },
    { slug: 'light-service', name: 'Light & Chandelier Installation' },
    { slug: 'home-installations', name: 'Home Installations & Pigeon Net' },
    { slug: 'microwave-service', name: 'Microwave Oven Repair & Cleaning' },
  ];
  const specificLocalAdditions = [
    { slug: 'inverter-battery-service', name: 'Inverter & Battery Service' },
    { slug: 'fan-repair', name: 'Ceiling Fan Repair & Capacitor Replacement' },
    { slug: 'chandelier-installation', name: 'Chandelier Installation' },
    { slug: 'microwave-cleaning', name: 'Microwave Deep Cleaning' },
    { slug: 'microwave-repair', name: 'Microwave Oven Repair' },
    { slug: 'washing-machine-deep-clean', name: 'Washing Machine Tub Deep Clean' },
  ];
  const localLocations = [
    { slug: 'gaur-city-1', name: 'Gaur City 1' },
    { slug: 'gaur-city-2', name: 'Gaur City 2' },
    { slug: 'char-murti', name: 'Char Murti (Gaur Chowk)' },
    { slug: 'ek-murti', name: 'Ek Murti Chowk' },
    { slug: 'noida-extension', name: 'Noida Extension' },
    { slug: 'greater-noida-west', name: 'Greater Noida West' },
    { slug: 'crossings-republik', name: 'Crossings Republik' },
    { slug: 'indirapuram', name: 'Indirapuram' },
    { slug: 'vaishali', name: 'Vaishali' },
    { slug: 'vasundhara', name: 'Vasundhara' },
    { slug: 'raj-nagar-extension', name: 'Raj Nagar Extension' },
    { slug: 'noida-sector-62', name: 'Noida Sector 62' },
  ];

  for (const srv of [...localServices, ...specificLocalAdditions]) {
    for (const loc of localLocations) {
      const route = `/services/${srv.slug}/${loc.slug}`;
      if (!routeMap.has(route)) {
        routeMap.set(route, {
          route,
          title: `${srv.name} in ${loc.name} | Fast Doorstep Visit | KS Electrical`,
          description: `Book doorstep ${srv.name.toLowerCase()} in ${loc.name}. Verified technicians, transparent upfront estimates, genuine spares & 30-day service warranty.`,
          h1: `${srv.name} in ${loc.name}`,
          intro: `Same-day doorstep ${srv.name.toLowerCase()} across ${loc.name} and surrounding residential societies with upfront billing and 30-day service warranty.`,
          highlights: [
            `Dedicated Doorstep ${srv.name} in ${loc.name}`,
            'Clear Upfront Quotation Before Any Repair',
            '30-Day Service Warranty & Genuine Spares',
          ],
        });
      }
    }
  }

  let count = 0;

  for (const page of routeMap.values()) {
    const canonicalUrl = `${BASE_URL}${page.route}`;
    let html = templateHtml;

    html = replaceOrInsertTag(
      html,
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtml(page.title)}</title>`
    );
    html = replaceOrInsertTag(
      html,
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escapeAttr(page.description)}" />`
    );
    html = replaceOrInsertTag(
      html,
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`
    );
    html = replaceOrInsertTag(
      html,
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeAttr(page.title)}" />`
    );
    html = replaceOrInsertTag(
      html,
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escapeAttr(page.description)}" />`
    );
    html = replaceOrInsertTag(
      html,
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`
    );
    html = replaceOrInsertTag(
      html,
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeAttr(page.title)}" />`
    );
    html = replaceOrInsertTag(
      html,
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeAttr(page.description)}" />`
    );
    html = replaceOrInsertTag(
      html,
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:url" content="${escapeAttr(canonicalUrl)}" />`
    );

    html = html.replace(
      /<div\s+id="root">\s*<\/div>/i,
      buildRootFallbackHtml(page)
    );

    const outDir = path.join(distDir, page.route.replace(/^\/+/, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
    count++;
  }

  console.log(`Static SEO HTML prerendered for ${count} routes in ${distDir}!`);
}

prerenderSeoRoutes();
