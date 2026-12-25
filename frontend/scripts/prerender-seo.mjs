import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = 'https://www.kselectrical.in';
const PHONE_DISPLAY = '+91 7500012911';
const PHONE_TEL = '+917500012911';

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

  // 5 Key Local Area Hub Pages
  {
    route: '/we-serve/gaur-city-1',
    title: 'Gaur City 1 Doorstep AC Service, Electrician & Appliance Repair | KS Electrical',
    description:
      'Fast doorstep electrician, AC repair, RO service, and appliance repair in Gaur City 1 (1st to 7th Avenues, Gaur Saundaryam, Gaur City Mall). Verified local technicians with 30-day warranty.',
    h1: 'Doorstep AC & Electrician Services in Gaur City 1',
    intro:
      'Serving 1st to 7th Avenues, Gaur Saundaryam, Gaur City Mall, and Galaxy Diamond Plaza with transparent upfront rates and same-day local dispatch.',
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
      'Fast doorstep electrician, AC repair, RO service, and appliance repair in Gaur City 2 (10th, 11th, 12th, 14th, 16th Avenues, Gaur City Center). Verified local technicians with 30-day warranty.',
    h1: 'Doorstep AC & Electrician Services in Gaur City 2',
    intro:
      'Local technicians serving 10th to 16th Avenues, Gaur City Center, Galleria Market, and nearby societies for AC, electrical, RO, and appliance work.',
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
      'Fast doorstep electrician, AC repair, RO service, and appliance repair across Noida Extension high-rise societies & plazas. Transparent rates and 30-day warranty.',
    h1: 'Doorstep AC & Electrician Services in Noida Extension',
    intro:
      'Serving Char Murti, Ek Murti, Kisan Chowk, Gaur City, Eco Village, and all major Noida Extension societies with upfront billing and verified technicians.',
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
      'Complete doorstep AC service, electrician, RO filter, washing machine, fridge, geyser & chimney repair across Greater Noida West. Verified technicians & 30-day warranty.',
    h1: 'Doorstep AC & Electrician Services in Greater Noida West',
    intro:
      'Full coverage across Gaur City 1 & 2, Char Murti, Ek Murti, Techzone 4, Sector 16B, Bisrakh, and surrounding Greater Noida West societies.',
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
      'KS Electrical & AC Services in Pari Chowk & Surajpur, Greater Noida. Contact active technician Imran Khan (14 yrs exp) at +91 9762952956 for AC service, repair, installation, R32/R22/R410A gas charging & RO purifier service.',
    h1: 'AC Service, Gas Charging & RO Repair in Pari Chowk & Surajpur',
    intro:
      'Doorstep AC service, repair, installation, R32/R22/R410A gas charging, and RO water purifier service in Pari Chowk and Surajpur, Greater Noida. Direct contact: Imran Khan (+91 9762952956).',
    highlights: [
      'Dedicated Active Technician: Imran Khan (14 Years Experience, 10th Pass)',
      'AC सर्विस / रिपेयर / इंस्टॉलेशन (AC Service / Repair / Installation)',
      'AC गैस चार्जिंग (R32 / R22 / R410A)',
      'RO वॉटर प्यूरीफायर सर्विस / रिपेयर (RO Water Purifier Service / Repair)',
      'Service Locations: Pari Chowk & Surajpur, Greater Noida',
    ],
    phoneDisplay: '+91 9762952956',
    phoneTel: '+919762952956',
    standaloneFooter: true,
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
  const displayPhone = page.phoneDisplay || PHONE_DISPLAY;
  const telPhone = page.phoneTel || PHONE_TEL;
  const extraLinks = page.standaloneFooter
    ? ''
    : `
          &nbsp;|&nbsp;
          <a href="/book" style="color:#1d4ed8;text-decoration:none;">Book Online</a>
          &nbsp;|&nbsp;
          <a href="/services" style="color:#1d4ed8;text-decoration:none;">All Services</a>`;

  return `<div id="root">
      <div style="font-family:Poppins,Inter,system-ui,-apple-system,sans-serif;background:#f8fafc;color:#0f172a;padding:5.5rem 1.25rem 3rem;max-width:56rem;margin:0 auto;">
        <p style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#ea580c;margin:0 0 0.5rem;">KS Electrical &amp; AC Services</p>
        <h1 style="font-size:1.75rem;line-height:1.25;font-weight:800;margin:0 0 0.75rem;color:#0f172a;">${escapeHtml(page.h1)}</h1>
        <p style="font-size:0.95rem;line-height:1.6;color:#475569;margin:0 0 1.25rem;">${escapeHtml(page.intro)}</p>
        <ul style="margin:0 0 1.25rem;padding-left:1.25rem;color:#1e293b;font-size:0.9rem;line-height:1.7;">
${itemsHtml}
        </ul>
        <p style="margin:0;font-size:0.9rem;font-weight:700;color:#0f172a;">
          Call Helpline: <a href="tel:${escapeAttr(telPhone)}" style="color:#ea580c;text-decoration:none;">${escapeHtml(displayPhone)}</a>${extraLinks}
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
  let count = 0;

  for (const page of ROUTES) {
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

    // Ensure standalone dedicated-area pages do not expose the main site helpline in static JSON-LD
    if (page.phoneTel && page.phoneDisplay) {
      const formattedHyphen = page.phoneDisplay.replace(/\s+/g, '-');
      html = html
        .replaceAll('+91-7500012911', formattedHyphen)
        .replaceAll('+91 7500012911', page.phoneDisplay)
        .replaceAll('+917500012911', page.phoneTel);
    }

    const outDir = path.join(distDir, page.route.replace(/^\/+/, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
    count++;
  }

  console.log(`Static SEO HTML prerendered for ${count} routes in ${distDir}!`);
}

prerenderSeoRoutes();
