import React, { useState } from 'react';
import { useParams, Link, useNavigate, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
  MapPin, CheckCircle2, ShieldCheck, Zap, PhoneCall, 
  ArrowRight, Star, Clock, Sparkles, Building, HelpCircle
} from 'lucide-react';
import { servicesData, businessConfig } from '../data';
import type { TechnicalService, CartItem } from '../types';
import { GREATER_NOIDA_WEST_SOCIETIES } from '../societiesData';
import { getServiceSlugById } from '../serviceCatalog';

const VALID_LOCAL_HUBS = [
  'gaur-city-1',
  'gaur-city-2',
  'char-murti',
  'ek-murti',
  'noida-extension',
  'greater-noida-west',
  'crossings-republik',
  'sector-16b',
  'techzone-4',
  'ghaziabad',
];

const AREA_CORE_SERVICE_LINKS = [
  { label: 'AC Service & Repair', slug: 'ac-service', icon: '❄️' },
  { label: 'Kitchen Chimney Service', slug: 'chimney-service', icon: '🍳' },
  { label: 'Electrician Service', slug: 'electrician-service', icon: '⚡' },
  { label: 'RO Water Purifier', slug: 'ro-service', icon: '💧' },
  { label: 'Geyser Service', slug: 'geyser-service', icon: '🔥' },
  { label: 'Washing Machine Repair', slug: 'washing-machine-repair', icon: '🧺' },
  { label: 'Refrigerator Repair', slug: 'refrigerator-repair', icon: '🧊' },
  { label: 'Microwave Repair', slug: 'microwave-service', icon: '🍲' },
  { label: 'Fan Service & Repair', slug: 'fan-service', icon: '🌀' },
  { label: 'Light & Chandelier', slug: 'light-service', icon: '💡' },
  { label: 'Home Installations', slug: 'home-installations', icon: '🏠' },
];

const mapServiceToAreaCategorySlug = (svc: TechnicalService): string => {
  const cat = svc.category.toLowerCase();
  const sub = svc.subcategory.toLowerCase();
  const id = svc.id.toLowerCase();
  if (cat.includes('ac')) return 'ac-service';
  if (cat.includes('electrician')) return 'electrician-service';
  if (cat.includes('fan')) return 'fan-service';
  if (cat.includes('light')) return 'light-service';
  if (cat.includes('home installations')) return 'home-installations';
  if (id.includes('chimney') || sub.includes('chimney')) return 'chimney-service';
  if (id.includes('microwave') || sub.includes('microwave')) return 'microwave-service';
  if (id.includes('geyser') || sub.includes('geyser')) return 'geyser-service';
  if (id.includes('ro') || sub.includes('purifier')) return 'ro-service';
  if (id.includes('washing') || sub.includes('washing')) return 'washing-machine-repair';
  if (id.includes('fridge') || sub.includes('refrigerator')) return 'refrigerator-repair';
  return 'electrician-service';
};

export interface AreaInfo {
  name: string;
  slug: string;
  tagline: string;
  landmarks: string[];
  postalCode: string;
  popularServices: string[];
  nearbyBelts?: string[];
  localContext?: string;
  faqs?: { q: string; a: string }[];
}

const AREA_LIST: AreaInfo[] = [
  {
    name: 'Gaur City 1',
    slug: 'gaur-city-1',
    tagline: '1st to 7th Avenues, Amrapali Centurian Park Terrace Homes, Gaur City Center, Boulevard Walk & Gaur Saundaryam',
    landmarks: ['1st–7th Avenues', 'Amrapali Centurian Park Terrace Homes', 'Gaur City Center', 'Boulevard Walk', 'Gaur Saundaryam', 'Gaur City Mall', 'Galaxy Diamond Plaza', 'City Plaza'],
    postalCode: '201301',
    popularServices: ['AC Service & Jet Wash', 'Electrician', 'RO Filter Replacement', 'Washing Machine Repair'],
    nearbyBelts: ['Sector 4 Greater Noida West', 'Sector 2', 'Shahberi', 'Char Murti Chowk'],
    localContext: 'Stationed near the Gaur City 1 main entry plaza, our field team reaches 1st to 7th Avenues, Amrapali Centurian Park Terrace Homes, Boulevard Walk, and Gaur City Center within 15–20 minutes—extending coverage to Sector 2, Sector 4, and nearby Shahberi blocks.',
    faqs: [
      {
        q: 'How fast does a technician reach Gaur City 1 (1st–7th Avenues) & Boulevard Walk from Char Murti?',
        a: 'Our dispatch team operates right along the Char Murti–Gaur City 1 stretch, so typical arrival time across 1st to 7th Avenues, Amrapali Centurian Park Terrace Homes, Boulevard Walk, and Gaur City Center shops is 15–20 minutes once gate entry is approved.'
      },
      {
        q: 'Do you use waterproof jackets for Split AC servicing in Gaur City 1 high-rise balconies?',
        a: 'Yes. High-rise towers enforce strict dry-balcony guidelines. Technicians use enclosed waterproof catch jackets with drain buckets so dirty jet-wash water never spills onto lower-floor balconies, alongside checking hard-water drain slime.'
      },
      {
        q: 'What helpline numbers can residents call for urgent Gaur City 1 electrical or geyser faults?',
        a: 'For sudden MCB tripping, geyser element scaling from hard water, or AC cooling breakdowns, call our official helplines +91 7500012911 or +91 7895321472 for same-day slot confirmation.'
      }
    ]
  },
  {
    name: 'Gaur City 2',
    slug: 'gaur-city-2',
    tagline: '10th–16th Avenues, Sam Palm Olympia, VVIP Homes, Divyansh Flora, Casa Woodstock & Geotech Pristine Avenue',
    landmarks: ['10th–16th Avenues', 'Sam Palm Olympia (Phase 1–3)', 'VVIP Homes', 'Divyansh Flora', 'Casa Woodstock', 'Geotech Pristine Avenue', 'Wall Rock Aishwaryam', 'Krishna Apra Royal Court', 'Galleria Market'],
    postalCode: '201301',
    popularServices: ['AC Repair & Diagnostics', 'AC Gas Refill', 'Electrician Doorstep Fix', 'Refrigerator Repair'],
    nearbyBelts: ['Sector 16C', 'Chipiyana Buzurg', 'Shahberi', 'NH-24 Border'],
    localContext: 'Serving every Gaur City 2 avenue alongside Sector 16C societies including Sam Palm Olympia (Phase 1, 2 & 3), VVIP Homes, Divyansh Flora, Casa Woodstock, Geotech Pristine Avenue, Wall Rock Aishwaryam, Krishna Apra Royal Court, and neighbouring Chipiyana Buzurg and Shahberi lanes.',
    faqs: [
      {
        q: 'Why do Split ACs and kitchen chimneys choke faster in Gaur City 2 & Sector 16C?',
        a: 'Traffic and nearby road dust around Sector 16C, Chipiyana Buzurg, and Shahberi coat outdoor condenser fins and chimney baffle filters rapidly. A pre-summer pressure jet wash (₹499) and periodic chimney degreasing keep cooling sharp and cut extra compressor load.'
      },
      {
        q: 'Do you check copper pipe joints before refilling AC gas in VVIP Homes & Sam Palm Olympia?',
        a: 'Yes. High-rise balcony bends in Sam Palm Olympia, VVIP Homes, Divyansh Flora, and Casa Woodstock often suffer flare-nut seepage. Technicians pressure-test lines first before filling R32, R410A, or R22 refrigerant.'
      },
      {
        q: 'How can Sector 16C residents book same-day electrician or appliance visits?',
        a: 'Book online or call +91 7500012911 / +91 7895321472 directly with your tower and flat number; we coordinate with MyGate or NoBrokerHood gate approval for 15–20 minute arrival.'
      }
    ]
  },
  {
    name: 'Char Murti (Gaur Chowk)',
    slug: 'char-murti',
    tagline: 'Char Murti Chowk, Gaur Saundaryam, Mahagun Mywoods, Fusion Homes, Apex Golf Avenue & Kisan Chowk Corridor',
    landmarks: ['Char Murti Chowk', 'Gaur Chowk', 'Kisan Chowk', 'Gaur Saundaryam', 'Mahagun Mywoods', 'Fusion Homes', 'Gaur City Arcade', 'Apex Golf Avenue', 'Amrapali Golf Homes'],
    postalCode: '201301',
    popularServices: ['AC Jet Wash Service', 'Emergency Electrician', 'RO Water Purifier', 'Kitchen Chimney Service'],
    nearbyBelts: ['Sector 4', 'Sector 16C', 'Sector 2', 'Shahberi', 'Haibatpur', 'Chipiyana Buzurg'],
    localContext: 'Char Murti (Gaur Chowk / Kisan Chowk) is our central rapid-dispatch junction linking Sector 4, Sector 16C, Sector 2, Shahberi, Haibatpur, and Chipiyana Buzurg—delivering 15-minute arrival across Mahagun Mywoods, Gaur Saundaryam, Fusion Homes, and surrounding enclaves.',
    faqs: [
      {
        q: 'How quickly does an emergency electrician arrive from Char Murti Chowk?',
        a: 'Because our electricians stand by near Char Murti Chowk and Kisan Chowk, urgent calls for sparking sockets, melted 16A AC plugs, or main MCB tripping typically see arrival in 15–20 minutes.'
      },
      {
        q: 'Do you handle dual-meter grid/DG changeover and inverter faults in Char Murti towers?',
        a: 'Yes. High-rise towers around Mahagun Mywoods, Fusion Homes, and Gaur Saundaryam run dual grid-and-DG supply lines. Our electricians test load tripping, distribution board neutral links, and inverter wiring safely.'
      },
      {
        q: 'Can you service outdoor ACs mounted inside recessed shaft ledges around Char Murti?',
        a: 'Yes. Before starting, our technician checks outdoor unit duct access and balcony railing clearance safely, bringing extension nozzles and insulation tape to clean hard-to-reach condensers properly.'
      }
    ]
  },
  {
    name: 'Ek Murti Chowk',
    slug: 'ek-murti',
    tagline: 'Ek Murti, Sector 1, Sector 10, Sector 12, Eco Village 1–3, Bisrakh & Knowledge Park 5 / Tilpata Corridor',
    landmarks: ['Ek Murti Chowk', 'Supertech Eco Village 1–3', 'Ace City', 'Stellar One', 'Arihant One', 'ATS Destinaire', 'Happy Trails', 'Eldeco La Vida Bella', 'Imperia H2O Residency'],
    postalCode: '201306',
    popularServices: ['AC Gas Refill', 'AC Jet Wash Service', 'Emergency Electrician', 'RO Membrane Change', 'Geyser Service'],
    nearbyBelts: ['Bisrakh', 'Jalpura', 'Aimnabad', 'Patwari', 'Vaidpura', 'Saini', 'Sector 1', 'Sector 2', 'Sector 3', 'Sector 10', 'Sector 12', 'Ecotech 3', 'Milak Lachchhi', 'Achheja', 'Bhanauta', 'Knowledge Park 5'],
    localContext: 'Operating directly from the Ek Murti Chowk roundabout, our local vans reach Sector 1, Sector 10, Sector 12, and the Tilpata / Knowledge Park 5 corridor along with Bisrakh, Jalpura, Aimnabad, Patwari, Vaidpura, Saini, Ecotech 3, Milak Lachchhi, Achheja, and Bhanauta in 20–25 minutes.',
    faqs: [
      {
        q: 'Why do geysers and RO purifiers need frequent servicing in Sector 1, Sector 10, Sector 12 & Bisrakh?',
        a: 'Mixed borewell and high-TDS supply across Sector 1, Sector 10, Sector 12, Bisrakh, and Tilpata accelerates calcium scale on geyser heating rods and clogs RO sediment/membrane cartridges. Annual geyser descaling (₹599) and TDS-calibrated RO servicing extend part life significantly.'
      },
      {
        q: 'How does active construction dust around Sector 10, Sector 12 & Achheja impact AC & chimney performance?',
        a: 'Fine construction dust settles inside AC outdoor fins and suction chimney blowers across new towers like Happy Trails, Arihant Abode, Eldeco La Vida Bella, and Fusion The Brook. Pre-season jet washing keeps airflow free and stops compressor overheating.'
      },
      {
        q: 'What is the typical arrival time from Ek Murti Chowk to Tilpata, Vaidpura & Saini belts?',
        a: 'From Ek Murti Chowk, our team reaches Sector 1 and Eco Village within 20 minutes and reaches Sector 10, Sector 12, Imperia H2O / Knowledge Park 5, Jalpura, Aimnabad, Vaidpura, and Saini within 25 minutes. Call +91 7500012911 or +91 7895321472 anytime.'
      }
    ]
  },
  {
    name: 'Noida Extension',
    slug: 'noida-extension',
    tagline: 'Greater Noida West High-Rise Societies across Sector 1, 2, 3, 4, 10, 12, 16B & 16C',
    landmarks: ['Char Murti Chowk', 'Ek Murti Chowk', 'Kisan Chowk', 'Gaur City 1 & 2', 'Sector 1 & 16B', 'Techzone 4'],
    postalCode: '201301',
    popularServices: ['AC Service', 'RO Filter Replacement', 'Electrician', 'Appliance Repair'],
    nearbyBelts: ['Bisrakh', 'Shahberi', 'Chipiyana Buzurg', 'Haibatpur', 'Patwari', 'Ithaira', 'Sector 2', 'Sector 3', 'Sector 10', 'Sector 12'],
    localContext: 'Full Noida Extension coverage connecting Gaur City 1 & 2, Char Murti, Ek Murti, Sector 1, Sector 2, Sector 3, Sector 4, Sector 10, Sector 12, Sector 16B, Sector 16C, Techzone 4, and surrounding residential belts from Shahberi and Haibatpur to Bisrakh and Patwari.',
    faqs: [
      {
        q: 'Do you cover newly handed-over flats across Sector 1, Sector 10 & Sector 12 in Noida Extension?',
        a: 'Yes. We assist homeowners moving into newly handed-over towers with fresh Split AC installation, heavy chandelier concrete-slab anchoring, RO plumbing setup, ceiling/BLDC fan mounting, and 16A power socket checks.'
      },
      {
        q: 'How do you handle hard-water appliance maintenance in Noida Extension?',
        a: 'High mineral hardness affects geysers, RO purifiers, and front-load washing machine inlet valves. We offer tank descaling, digital TDS tuning, and pressure drum/inlet cleaning with 30-day warranty.'
      },
      {
        q: 'Which helpline numbers work across Noida Extension societies?',
        a: 'Both official KS Electrical numbers—+91 7500012911 and +91 7895321472—connect directly to our Greater Noida West dispatch desk.'
      }
    ]
  },
  {
    name: 'Crossings Republik',
    slug: 'crossings-republik',
    tagline: 'NH-24 Crossings Township, Panchsheel Wellington, Mahagun Mascot & Supertech Livingstone',
    landmarks: ['Mahagun Mascot', 'Panchsheel Wellington', 'Crossings Galleria', 'Saviour Greenisle', 'GH-7 Crossings'],
    postalCode: '201016',
    popularServices: ['Electrician', 'AC Service', 'Chimney Service', 'Geyser Service', 'Fan Repair'],
    nearbyBelts: ['Chipiyana Buzurg', 'Dundahera', 'NH-24 Corridor', 'Lal Kuan'],
    localContext: 'Quick NH-24 dispatch covering Crossings Republik residential towers and adjacent Chipiyana Buzurg / Shahberi borders with transparent online rate cards and verified technicians.',
    faqs: [
      {
        q: 'Can you reach Crossings Republik flats near NH-24 and Chipiyana Buzurg same day?',
        a: 'Yes. Our field team crosses directly via Chipiyana / NH-24 link roads, covering Mahagun Mascot, Panchsheel Wellington, Saviour Greenisle, and GH-7 apartments on the same day.'
      },
      {
        q: 'Do Crossings Republik rates match the Gaur City & Noida Extension rate card?',
        a: 'Yes, inspection charges (AC/RO ₹299, Geyser/WM/Fridge ₹249, Chimney ₹199) and standard labour rates remain 100% uniform with no extra hidden travel surcharge.'
      },
      {
        q: 'How can residents book AC gas charging or kitchen chimney cleaning in Crossings Republik?',
        a: 'Book directly online at kselectrical.in/book or call +91 7500012911 / +91 7895321472 to schedule your preferred time slot.'
      }
    ]
  },
  {
    name: 'Sector 4',
    slug: 'sector-4',
    tagline: 'Noida Extension Sector 4 Township, Gaur Saundaryam, Amrapali Golf Homes & Gaur City 1 Belt',
    landmarks: ['Gaur Saundaryam', 'Amrapali Golf Homes', 'La Residentia', 'Town Park Sector 4', 'Boulevard Walk'],
    postalCode: '201306',
    popularServices: ['AC Repair', 'Electrician', 'Chimney Service', 'RO Purifier Service'],
    nearbyBelts: ['Char Murti Chowk', 'Sector 2', 'Shahberi', 'Techzone 4'],
    localContext: 'Immediate dispatch across Sector 4 high-rise communities, commercial plazas, and adjacent Sector 2 / Char Murti residences with transparent estimates.',
    faqs: [
      {
        q: 'How fast is technician arrival in Sector 4 Greater Noida West?',
        a: 'From nearby Char Murti Chowk, technicians arrive within 15–20 minutes across Sector 4 complexes and adjoining plazas.'
      },
      {
        q: 'Do you repair kitchen chimneys and RO purifiers at home in Sector 4?',
        a: 'Yes, all chimney degreasing, suction motor checks, and RO filter/TDS tune-ups are carried out cleanly inside your kitchen without taking appliances away unless major workshop repair is approved.'
      }
    ]
  },
  {
    name: 'Sector 16B',
    slug: 'sector-16b',
    tagline: 'Ajnara Homes, Ajnara Le Garden, RG Luxury Homes, Shri Radha Sky Gardens, Emenox La Solara & Eco Village 2–3',
    landmarks: ['Ajnara Homes', 'Ajnara Le Garden', 'RG Luxury Homes (Phase 1 & 2)', 'Shri Radha Sky Gardens', 'Shri Radha Aqua Gardens', 'SKA Divya Towers', 'Emenox La Solara', 'Radhey Casa Greens 1', 'Anthem French Apartments'],
    postalCode: '201306',
    popularServices: ['Electrician', 'RO Service', 'AC Installation', 'Washing Machine Repair'],
    nearbyBelts: ['Haibatpur', 'Chipiyana Buzurg', 'Sector 16', 'Ek Murti Road'],
    localContext: 'Hyper-local Sector 16B coverage spanning Ajnara Homes, Ajnara Le Garden, RG Luxury Homes, Shri Radha Sky & Aqua Gardens, SKA Divya Towers, Emenox La Solara, Radhey Casa Greens 1, Anthem French Apartments, Supertech Eco Village 2–3, and Panchsheel Greens 1–2—extending seamlessly into neighbouring Haibatpur and Chipiyana Buzurg.',
    faqs: [
      {
        q: 'How do technicians manage high-rise outdoor AC installations and balcony bird nets in Sector 16B towers?',
        a: 'High-floor apartments in Ajnara Homes, RG Luxury Homes, SKA Divya Towers, and Emenox La Solara face strong winds and narrow ODU ledges. Our installers use rust-proof fastener anchors, proper drain slope routing, and heavy-duty safety belts.'
      },
      {
        q: 'Why do washing machine inlet valves and geysers fail often around Sector 16B & Haibatpur?',
        a: 'Sediment and hard-water scaling choke washing machine inlet screens and geyser elements. We flush inlet valves, perform deep drum tub cleaning (₹999), and descale geyser tanks cleanly.'
      },
      {
        q: 'What is the arrival time and helpline for Sector 16B bookings?',
        a: 'Dispatch between Ek Murti and Char Murti reaches Sector 16B gates in 15–20 minutes. Call +91 7500012911 or +91 7895321472 or book online for quick confirmation.'
      }
    ]
  },
  {
    name: 'Pari Chowk',
    slug: 'pari-chowk',
    tagline: 'Greater Noida Central Commercial, Metro Station & Sector Hub',
    landmarks: ['Ansal Plaza', 'Jaypee Greens', 'Omega 1', 'Alpha 1 Metro Station', 'Delta 1'],
    postalCode: '201310',
    popularServices: ['Electrician', 'AC on Rent', 'Commercial Wiring', 'AC Servicing']
  },
  {
    name: 'Bisrakh',
    slug: 'bisrakh',
    tagline: 'Bisrakh Jalpura Township, Eco Village 1, Sector 1 & Adjoining Residential Enclaves',
    landmarks: ['Bisrakh Temple Road', 'Eco Village 1', 'Nirala Estate Phase 1', 'Trident Embassy', 'Aimnabad'],
    postalCode: '201306',
    popularServices: ['Electrician', 'Refrigerator Repair', 'Fan Service', 'AC Wet Wash'],
    nearbyBelts: ['Jalpura', 'Aimnabad', 'Patwari', 'Vaidpura', 'Saini', 'Ecotech 3']
  },
  {
    name: 'Techzone 4',
    slug: 'techzone-4',
    tagline: 'Amrapali Dream Valley, Verona Heights, Eternia, Saviour Greenarch, Cherry County, CRC Joyous & NX-One',
    landmarks: ['Amrapali Dream Valley', 'Amrapali Verona Heights', 'Amrapali Leisure Valley / Eternia Residences', 'Saviour Greenarch', 'Mayfair Residency', 'Apex Splendour', 'KVD Wind Park', 'CRC Joyous', 'NX-One', 'Cherry County'],
    postalCode: '201306',
    popularServices: ['AC Service', 'Electrician', 'Washing Machine Repair', 'RO Service'],
    nearbyBelts: ['Ithaira', 'Patwari', 'Bisrakh', 'Ecotech 3', 'Sector 16B'],
    localContext: 'Serving the entire Techzone 4 stretch—including Amrapali Dream Valley, Verona Heights, Eternia Residences, Saviour Greenarch, Mayfair Residency, Apex Splendour, KVD Wind Park, CRC Joyous, NX-One studio units, Cherry County, and Eco Village 1—alongside nearby Ithaira, Patwari, Bisrakh, and Ecotech 3.',
    faqs: [
      {
        q: 'Can you service compact studio & commercial ACs in NX-One and Techzone 4 towers?',
        a: 'Yes. We handle both studio/commercial split units in NX-One and residential apartments/villas across Amrapali Dream Valley, Saviour Greenarch, Verona Heights, and CRC Joyous with full jet-wash protection.'
      },
      {
        q: 'How do voltage spikes near Ithaira, Patwari & Ecotech 3 affect fridges, fans & inverter PCBs?',
        a: 'Sudden voltage fluctuations around feeder transitions can blow refrigerator PTC relays, BLDC fan drive boards, and AC capacitors. Our electricians carry tested capacitors, relays, and surge protection advice on every doorstep visit.'
      },
      {
        q: 'How fast can a technician reach Techzone 4 from Ek Murti or Char Murti Chowk?',
        a: 'Both our Char Murti and Ek Murti dispatch teams sit right at the boundary of Techzone 4, giving NX-One, Amrapali Dream Valley, and nearby towers 15–20 minute arrival times. Call +91 7500012911 or +91 7895321472.'
      }
    ]
  },
  {
    name: 'Ecotech',
    slug: 'ecotech',
    tagline: 'Ecotech Industrial & Commercial Zones Greater Noida',
    landmarks: ['Ecotech 2', 'Ecotech 3', 'Ecotech 12', 'Toy City', 'Udyog Kendra'],
    postalCode: '201306',
    popularServices: ['Commercial Electrician', '3-Phase Wiring', 'AC Servicing', 'Industrial Maintenance']
  },
  {
    name: 'Greater Noida West',
    slug: 'greater-noida-west',
    tagline: 'Complete Greater Noida West Network — Gaur City, Sector 1, 2, 3, 4, 10, 12, 16B, 16C, Techzone 4 & Tilpata Belt',
    landmarks: ['Gaur City 1 & 2', 'Char Murti', 'Ek Murti', 'Sector 1, 10 & 12', 'Sector 16B & Techzone 4', 'Knowledge Park 5'],
    postalCode: '201306',
    popularServices: ['AC Service & Repair', 'RO Service', 'Electrician', 'All Appliance Services'],
    nearbyBelts: ['Bisrakh', 'Jalpura', 'Aimnabad', 'Patwari', 'Vaidpura', 'Saini', 'Haibatpur', 'Ithaira', 'Chipiyana Buzurg', 'Shahberi', 'Sector 2', 'Sector 3', 'Ecotech 3', 'Milak Lachchhi', 'Achheja', 'Bhanauta'],
    localContext: 'Unifying every residential zone across Greater Noida West—from Gaur City 1 & 2, Char Murti, and Ek Murti to Sector 1, Sector 2, Sector 3, Sector 10, Sector 12, Sector 16B, Sector 16C, Techzone 4, Knowledge Park 5, Ecotech 3, Bisrakh, Jalpura, Aimnabad, Patwari, Vaidpura, Saini, Haibatpur, Ithaira, Chipiyana Buzurg, Shahberi, Milak Lachchhi, Achheja, and Bhanauta.',
    faqs: [
      {
        q: 'Which residential sectors and villages around Greater Noida West do you serve?',
        a: `We cover ${GREATER_NOIDA_WEST_SOCIETIES.length} major societies across Gaur City 1 & 2, Char Murti, Ek Murti, Sector 1, 2, 3, 4, 10, 12, 16B, 16C, Techzone 4, and Knowledge Park 5, plus neighbouring belts including Bisrakh, Jalpura, Aimnabad, Patwari, Vaidpura, Saini, Haibatpur, Ithaira, Chipiyana Buzurg, Shahberi, Ecotech 3, Milak Lachchhi, Achheja, and Bhanauta.`
      },
      {
        q: 'Why is an annual pre-summer AC jet wash & RO filter check essential in Greater Noida West?',
        a: 'High borewell TDS deposits scale geysers and RO filters, while ongoing sector construction dust settles deep inside AC evaporator coils and chimney blowers. Preventive service improves efficiency and prevents expensive compressor or PCB damage.'
      },
      {
        q: 'What are the official KS Electrical helpline numbers for Greater Noida West?',
        a: 'You can reach our verified local team 7 days a week on +91 7500012911 or +91 7895321472 with upfront rate cards and 30-day service warranty.'
      }
    ]
  },
  {
    name: 'Ghaziabad',
    slug: 'ghaziabad',
    tagline: 'Indirapuram, Vaishali, Vasundhara, Crossing Republik & Vijay Nagar NCR',
    landmarks: ['Indirapuram Habitat Centre', 'Vaishali Metro', 'Vasundhara Sector 10', 'Shipra Mall'],
    postalCode: '201014',
    popularServices: ['Electrician', 'AC Service', 'Appliances Repair', 'Geyser Service']
  }
];

interface AreaHubPageProps {
  onAddToCart?: (service: TechnicalService, brand?: string) => void;
  cart?: Record<string, CartItem>;
}

export const AreaHubPage: React.FC<AreaHubPageProps> = ({ onAddToCart }) => {
  const { areaSlug } = useParams<{ areaSlug?: string }>();
  const navigate = useNavigate();
  const [zoneSelection, setZoneSelection] = useState<{ scope: string; zone: string }>({ scope: '', zone: 'ALL' });

  // Redirect legacy singular alias /we-serve/crossing-republik -> /we-serve/crossings-republik
  const rawSlug = areaSlug?.toLowerCase();
  if (rawSlug === 'crossing-republik') {
    return <Navigate to="/we-serve/crossings-republik" replace />;
  }
  const currentArea = rawSlug
    ? AREA_LIST.find(a => a.slug === rawSlug)
    : null;

  const primaryPhone = businessConfig.contacts[0] || '7500012911';
  const secondaryPhone = businessConfig.contacts[1] || '7895321472';

  // Render Individual Area Landing Page
  if (areaSlug && currentArea) {
    const canonicalSlug = currentArea.slug;
    const isCrossingsHub = canonicalSlug === 'crossings-republik';
    const supportsLocalLanding = VALID_LOCAL_HUBS.includes(canonicalSlug);
    const activeZone = zoneSelection.scope === canonicalSlug ? zoneSelection.zone : 'ALL';
    // Filter relevant residential societies for this area
    const matchingSocieties = GREATER_NOIDA_WEST_SOCIETIES.filter(s => {
      if (currentArea.slug === 'greater-noida-west' || currentArea.slug === 'noida-extension') return true;
      if (currentArea.slug === 'gaur-city-1') return s.hubSlug === 'gaur-city-1' || s.zone === 'Gaur City 1';
      if (currentArea.slug === 'gaur-city-2') return s.hubSlug === 'gaur-city-2' || s.zone === 'Gaur City 2';
      if (currentArea.slug === 'char-murti') return s.hubSlug === 'char-murti' || s.zone === 'Char Murti' || s.zone === 'Gaur City 1';
      if (currentArea.slug === 'ek-murti') {
        return (
          s.hubSlug === 'ek-murti' ||
          s.zone === 'Ek Murti' ||
          s.zone === 'Sector 16B' ||
          s.zone === 'Techzone 4' ||
          s.zone === 'Sector 1' ||
          s.zone === 'Sector 10' ||
          s.zone === 'Sector 12' ||
          s.zone === 'Knowledge Park 5'
        );
      }
      if (currentArea.slug === 'sector-16b') return s.hubSlug === 'sector-16b' || s.zone === 'Sector 16B' || s.sector.includes('Sector 16B');
      if (currentArea.slug === 'techzone-4') return s.hubSlug === 'techzone-4' || s.zone === 'Techzone 4' || s.sector.includes('Techzone 4');
      if (currentArea.slug === 'sector-4') return s.sector.includes('Sector 4');
      return s.hubSlug === currentArea.slug;
    });
    const availableHubZones = Array.from(new Set(matchingSocieties.map(s => s.zone)));
    const displayedSocieties = activeZone === 'ALL'
      ? matchingSocieties
      : matchingSocieties.filter(s => s.zone === activeZone);
    const schemaAreaServed = Array.from(new Set([currentArea.name, ...(currentArea.nearbyBelts || [])]));

    return (
      <div className="min-h-screen bg-slate-50 font-sans pb-16">
        <Helmet>
          <title>{`${currentArea.name} Doorstep AC Service, Electrician & Appliance Repair | KS Electrical`}</title>
          <meta
            name="description"
            content={`Fast 15-30 min doorstep electrician, AC repair, RO service, and appliance repair in ${currentArea.name} (${currentArea.tagline}). Verified local technicians with 30-day warranty.`}
          />
          {matchingSocieties.length === 0 && !isCrossingsHub && (
            <meta name="robots" content="noindex, follow" />
          )}
          <meta 
            name="keywords" 
            content={`AC service ${currentArea.name}, electrician ${currentArea.name}, AC repair Gaur City 1, AC service Gaur City 2, electrician Char Murti, AC mechanic Ek Murti, ${currentArea.landmarks.slice(0, 5).join(', ')}`} 
          />
          <link rel="canonical" href={`https://www.kselectrical.in/we-serve/${canonicalSlug}`} />
        </Helmet>
        
        {/* Dynamic SEO JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": `KS Electrical & AC Services - ${currentArea.name}`,
              "description": `Certified doorstep electrician, AC repair, RO service, and appliance repair in ${currentArea.name}. Under 30-minute dispatch guaranteed.`,
              "telephone": `+91-${businessConfig.contacts[0]}`,
              "contactPoint": businessConfig.contacts.map((num) => ({
                "@type": "ContactPoint",
                "telephone": `+91-${num}`,
                "contactType": "customer service",
                "areaServed": "IN",
                "availableLanguage": ["en", "hi"]
              })),
              "url": `https://www.kselectrical.in/we-serve/${canonicalSlug}`,
              "areaServed": schemaAreaServed.map((areaName) => ({
                "@type": "AdministrativeArea",
                "name": areaName
              })),
              "postalCode": currentArea.postalCode,
              "address": {
                "@type": "PostalAddress",
                "streetAddress": currentArea.landmarks.slice(0, 3).join(', '),
                "addressLocality": currentArea.name,
                "addressRegion": "Uttar Pradesh",
                "postalCode": currentArea.postalCode,
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 28.5997,
                "longitude": 77.4526
              },
              "priceRange": "₹49 - ₹4999"
            })
          }}
        />

        {/* FAQ Schema for Area Hub */}
        {currentArea.faqs && currentArea.faqs.length > 0 && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": currentArea.faqs.map((f) => ({
                  "@type": "Question",
                  "name": f.q,
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": f.a
                  }
                }))
              })
            }}
          />
        )}

        {/* HERO SECTION FOR AREA */}
        <section className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-12 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <div className="max-w-5xl mx-auto text-center space-y-5 relative z-10">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs uppercase tracking-wider">
              <CheckCircle2 size={14} className="text-emerald-400" />
              Verified Local Hub in {currentArea.name}
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Doorstep AC &amp; Electrician Services in <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue-light via-blue-300 to-emerald-400">
                {currentArea.name}
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              {currentArea.tagline}. Certified technicians equipped with digital billing, genuine factory spare parts, and 30-day warranty cover.
            </p>

            {/* Quick Badges */}
            <div className="flex flex-wrap justify-center items-center gap-3 pt-2">
              <span className="px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <Clock size={13} className="text-amber-400" /> 15-30 Min Dispatch
              </span>
              <span className="px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <ShieldCheck size={13} className="text-emerald-400" /> 30-Day Money-Back Warranty
              </span>
              <span className="px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <Star size={13} className="text-yellow-400 fill-yellow-400" /> 4.8★ Local Rating (1,200+ Reviews)
              </span>
            </div>

            {/* Quick Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center max-w-xl mx-auto">
              <Link
                to="/book"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-extrabold text-sm uppercase tracking-wider transition-all shadow-lg hover:scale-105"
              >
                <Zap size={16} />
                <span>Book Service Now</span>
              </Link>
              <a
                href={`tel:+91${primaryPhone}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-sm transition-all"
              >
                <PhoneCall size={16} />
                <span>Call {primaryPhone}</span>
              </a>
              <a
                href={`tel:+91${secondaryPhone}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-slate-100 rounded-xl font-bold text-sm transition-all"
              >
                <PhoneCall size={16} />
                <span>Call {secondaryPhone}</span>
              </a>
            </div>

          </div>
        </section>

        {/* LANDMARKS & COVERED SOCIETIES BADGE BAR */}
        <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto -mt-6 relative z-20">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-lg space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center shrink-0 mt-0.5">
                  <Building size={20} />
                </div>
                <div>
                  <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">
                    Top Societies &amp; Landmarks Covered in {currentArea.name}
                  </span>
                  <div className="flex flex-wrap gap-2 mt-1.5">
                    {currentArea.landmarks.map((landmark, idx) => (
                      <span key={idx} className="px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded-md text-xs font-bold">
                        📍 {landmark}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                to="/we-serve"
                className="text-xs font-bold text-brand-blue hover:underline shrink-0"
              >
                View All Locations →
              </Link>
            </div>

            {(currentArea.localContext || (currentArea.nearbyBelts && currentArea.nearbyBelts.length > 0)) && (
              <div className="pt-3 border-t border-slate-100 space-y-2.5 text-left">
                {currentArea.localContext && (
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                    {currentArea.localContext}
                  </p>
                )}
                {currentArea.nearbyBelts && currentArea.nearbyBelts.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 mr-1">
                      Nearby Belts &amp; Sectors:
                    </span>
                    {currentArea.nearbyBelts.map((belt) => (
                      <span
                        key={belt}
                        className="px-2.5 py-0.5 bg-blue-50/70 text-blue-800 border border-blue-100 rounded-md text-[11px] font-bold"
                      >
                        {belt}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* DEDICATED RESIDENTIAL SOCIETIES DIRECTORY FOR THIS AREA */}
        {matchingSocieties.length > 0 ? (
          <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 text-left">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-brand-orange text-xs font-black uppercase tracking-wider">
                  <Sparkles size={14} />
                  <span>Society Doorstep Coverage ({matchingSocieties.length} Societies)</span>
                </div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                  High-Rise Societies We Serve in {currentArea.name} (15–25 Min Visit)
                </h2>
                <p className="text-slate-500 text-xs sm:text-sm font-semibold">
                  Dedicated technician vans stationed near your society gate for instant arrival. Helpline: +91 {primaryPhone} / +91 {secondaryPhone}.
                </p>
              </div>

              {availableHubZones.length > 1 && (
                <div className="flex flex-wrap gap-1.5">
                  {['ALL', ...availableHubZones].map((zone) => (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => setZoneSelection({ scope: canonicalSlug, zone })}
                      className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        activeZone === zone
                          ? 'bg-brand-blue text-white shadow-xs'
                          : 'bg-white border border-slate-200 text-slate-600 hover:border-brand-blue hover:text-brand-blue'
                      }`}
                    >
                      {zone}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayedSocieties.map((soc, idx) => (
                <div
                  key={idx}
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate('/book')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate('/book');
                    }
                  }}
                  className="bg-white border border-slate-200 rounded-2xl p-4.5 shadow-xs hover:shadow-md hover:border-brand-blue transition-all space-y-3 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-sm leading-snug">
                        {soc.name}
                      </h3>
                      <p className="text-[11px] font-bold text-slate-400">
                        {soc.sector} • {soc.zone}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-[10px] font-black shrink-0">
                      ⚡ {soc.avgArrivalTimeMinutes}m
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1 border-t border-slate-100">
                    {soc.popularServices.map((srv, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold">
                        {srv}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-400 text-[11px]">Pin: {soc.pincode}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/book');
                      }}
                      className="px-3 py-1.5 bg-brand-blue hover:bg-brand-blue-dark text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
                    >
                      Book in Society
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs text-left">
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                Service Coverage Around {currentArea.name} (PIN: {currentArea.postalCode})
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Our technician team handles doorstep visits across verified sectors and landmarks near {currentArea.landmarks.join(', ')}. We are actively expanding the society-level directory for {currentArea.name}. Call or book online with your exact flat and sector details to confirm slot availability.
              </p>
              <div className="flex flex-wrap gap-2">
                {currentArea.popularServices.map((srv, idx) => (
                  <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold">
                    {srv}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* DIRECT DOORSTEP SERVICE LINKS FOR THIS AREA */}
        <section className="pt-4 pb-2 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
            <h2 className="text-sm sm:text-base font-black text-slate-900 uppercase tracking-wider">
              Explore Specific Services in {currentArea.name}
            </h2>
            <div className="flex flex-wrap gap-2">
              {AREA_CORE_SERVICE_LINKS.map((srv) => (
                <Link
                  key={srv.slug}
                  to={supportsLocalLanding ? `/services/${srv.slug}/${canonicalSlug}` : `/services/${srv.slug}`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-brand-blue rounded-xl text-xs font-bold text-slate-800 hover:text-brand-blue transition-colors"
                >
                  <span>{srv.icon}</span>
                  <span>{srv.label} in {currentArea.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES CATALOG GRID */}
        <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Available Doorstep Services in {currentArea.name}
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Select a service below to book certified technician visit in {currentArea.name}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {servicesData.map((svc) => {
              const areaCatSlug = mapServiceToAreaCategorySlug(svc);
              const serviceLinkPath = supportsLocalLanding
                ? `/services/${areaCatSlug}/${canonicalSlug}`
                : `/services/${getServiceSlugById(svc.id) || areaCatSlug}`;
              return (
              <div
                key={svc.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-brand-blue transition-all duration-200 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{svc.imageUrl ? '⚡' : '🔧'}</span>
                    <span className="px-2 py-0.5 bg-blue-50 text-brand-blue text-[10px] font-bold uppercase rounded">
                      {svc.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">
                    <Link to={serviceLinkPath} className="hover:text-brand-blue hover:underline transition-colors">
                      {svc.name}
                    </Link>
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {svc.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block">Inspection Rate</span>
                    <span className="text-base font-black text-slate-900">₹{svc.price}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      to={serviceLinkPath}
                      className="px-2.5 py-2 bg-slate-50 hover:bg-blue-50 border border-slate-200 text-slate-700 hover:text-brand-blue rounded-xl text-xs font-bold transition-colors"
                    >
                      Rates
                    </Link>
                    {onAddToCart && (
                      <button
                        type="button"
                        onClick={() => onAddToCart(svc)}
                        className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                      >
                        + Cart
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => navigate('/book')}
                      className="px-3.5 py-2 bg-brand-blue hover:bg-brand-blue-dark text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </section>

        {/* HYPER-LOCAL FAQ SECTION */}
        {currentArea.faqs && currentArea.faqs.length > 0 && (
          <section className="pt-2 pb-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-4 text-left">
            <div className="space-y-1">
              <span className="text-[11px] font-black uppercase tracking-wider text-brand-orange">
                Local Troubleshooting &amp; Dispatch Guide
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Common Questions in {currentArea.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {currentArea.faqs.map((item) => (
                <div
                  key={item.q}
                  className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-2"
                >
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base flex items-start gap-2.5">
                    <HelpCircle size={18} className="text-brand-blue shrink-0 mt-0.5" />
                    <span>{item.q}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-7">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-slate-900 text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                  Direct Greater Noida West Support Desk
                </span>
                <p className="text-sm font-bold text-slate-200">
                  Need urgent AC, electrician, geyser, or RO help in {currentArea.name}?
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={`tel:+91${primaryPhone}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-extrabold transition-colors"
                >
                  <PhoneCall size={14} />
                  <span>+91 {primaryPhone}</span>
                </a>
                <a
                  href={`tel:+91${secondaryPhone}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white rounded-xl text-xs font-extrabold transition-colors"
                >
                  <PhoneCall size={14} />
                  <span>+91 {secondaryPhone}</span>
                </a>
              </div>
            </div>
          </section>
        )}

      </div>
    );
  }

  const directoryZones = [
    'ALL',
    ...Array.from(new Set(GREATER_NOIDA_WEST_SOCIETIES.map(s => s.zone))),
  ];
  const activeDirectoryZone = zoneSelection.scope === 'DIRECTORY' ? zoneSelection.zone : 'ALL';
  const filteredDirectorySocieties = activeDirectoryZone === 'ALL'
    ? GREATER_NOIDA_WEST_SOCIETIES
    : GREATER_NOIDA_WEST_SOCIETIES.filter(s => s.zone === activeDirectoryZone);

  // Render MAIN AREA DIRECTORY HUB (`/we-serve`)
  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-16">
      <Helmet>
        <title>Areas We Serve | Gaur City 1, Gaur City 2, Char Murti, Ek Murti &amp; Greater Noida West</title>
        <meta
          name="description"
          content="Explore all areas and residential societies served by KS Electrical across Gaur City 1, Gaur City 2, Char Murti Chowk, Ek Murti, Eco Village, Panchsheel Greens, and Greater Noida West. 15-30 min arrival guaranteed."
        />
        <meta 
          name="keywords" 
          content="Gaur City 1 AC service, Gaur City 2 electrician, Char Murti AC repair, Ek Murti electrician, Eco Village AC service, Panchsheel Greens, Cherry County, Noida Extension, Greater Noida West societies"
        />
        <link rel="canonical" href="https://www.kselectrical.in/we-serve" />
      </Helmet>
      
      {/* Top Header */}
      <section className="bg-slate-900 text-white py-12 md:py-16 px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 font-extrabold text-xs uppercase tracking-wider">
          <Sparkles size={14} className="text-blue-400" />
          Coverage Area Network
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
          Areas &amp; Societies We Serve
        </h1>

        <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Select your area or residential society below for instant 15-30 minute doorstep technician dispatch in Gaur City 1, Gaur City 2, Char Murti, Ek Murti &amp; Greater Noida West.
        </p>
      </section>

      {/* Interactive Location Checklist Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10 space-y-8">
        
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xl space-y-6">
          
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <MapPin size={22} className="text-brand-blue" />
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Primary Regional Hubs (Gaur City, Char Murti, Ek Murti)
              </h2>
            </div>
            <span className="hidden sm:inline-block text-xs font-bold text-slate-400">
              {AREA_LIST.length} Hubs Available
            </span>
          </div>

          {/* Area Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {AREA_LIST.map((area) => {
              const isHighPriority = ['gaur-city-1', 'gaur-city-2', 'char-murti', 'ek-murti'].includes(area.slug);
              return (
                <Link
                  key={area.slug}
                  to={`/we-serve/${area.slug}`}
                  className={`group p-5 rounded-2xl transition-all duration-200 flex flex-col justify-between space-y-3 cursor-pointer shadow-sm hover:shadow-md border ${
                    isHighPriority
                      ? 'bg-blue-50/50 border-blue-200 hover:border-brand-blue'
                      : 'bg-slate-50 hover:bg-blue-50/40 border-slate-200 hover:border-brand-blue'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-emerald-600 font-extrabold text-sm">
                      <CheckCircle2 size={18} className="shrink-0" />
                      <span className="group-hover:text-brand-blue transition-colors">{area.name}</span>
                    </div>
                    <ArrowRight size={16} className="text-slate-400 group-hover:text-brand-blue group-hover:translate-x-1 transition-all" />
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {area.tagline}
                  </p>

                  <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-bold text-slate-400">
                    <span>Pin: {area.postalCode}</span>
                    <span className="text-brand-blue font-extrabold">View Hub →</span>
                  </div>
                </Link>
              );
            })}
          </div>

        </div>

        {/* COMPLETE RESIDENTIAL SOCIETIES DIRECTORY */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <span className="text-[10px] text-brand-orange bg-orange-50 border border-orange-200 px-3 py-1 rounded-full font-black uppercase tracking-wider inline-block mb-1">
                {GREATER_NOIDA_WEST_SOCIETIES.length} High-Rise Societies
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Residential Societies Network across Gaur City, Sector 1–16B, Techzone 4 &amp; Ek Murti
              </h2>
              <p className="text-xs text-slate-500 font-semibold mt-1">
                Helpline: +91 {primaryPhone} / +91 {secondaryPhone} • Coverage extends across Bisrakh, Jalpura, Aimnabad, Patwari, Vaidpura, Saini, Haibatpur, Ithaira, Chipiyana Buzurg, Shahberi, Ecotech 3 &amp; Tilpata.
              </p>
            </div>
            <Link to="/book" className="hidden sm:inline-flex items-center gap-1.5 text-xs font-black text-brand-blue hover:underline shrink-0">
              <span>Book Doorstep Visit</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2">
            {directoryZones.map((zone) => (
              <button
                key={zone}
                type="button"
                onClick={() => setZoneSelection({ scope: 'DIRECTORY', zone })}
                className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  activeDirectoryZone === zone
                    ? 'bg-brand-blue text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-brand-blue'
                }`}
              >
                {zone}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDirectorySocieties.map((soc, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex flex-col justify-between space-y-3 hover:border-brand-blue hover:bg-white transition-all shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-blue-600 bg-blue-100/60 px-2 py-0.5 rounded">
                      {soc.zone}
                    </span>
                    <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      ⚡ {soc.avgArrivalTimeMinutes}m Dispatch
                    </span>
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-sm mt-2 leading-snug">
                    {soc.name}
                  </h3>
                  <p className="text-[11px] font-bold text-slate-500 mt-0.5">
                    {soc.sector}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-bold">Pin: {soc.pincode}</span>
                  <Link
                    to={`/we-serve/${soc.hubSlug}`}
                    className="text-xs font-black text-brand-blue hover:underline"
                  >
                    View Hub →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>

    </div>
  );
};

export default AreaHubPage;
