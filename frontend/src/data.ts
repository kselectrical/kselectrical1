import type { TechnicalService } from './types';


export interface BusinessConfig {
  name: string;
  tagline: string;
  owner: string;
  contacts: string[];
  email: string;
  website: string;
  reviewLink: string;
  serviceAreas: string[];
  logoUrl: string;
  profileUrl: string;
}

export const businessConfig: BusinessConfig = {
  name: 'KS Electrical And AC Services',
  tagline: 'Powering Your Home, Safely',
  owner: 'Kaushindra Singh',
  contacts: ['7500012911', '7895321472'],
  email: 'kselectrical004@gmail.com',
  website: 'www.kselectrical.in',
  reviewLink: 'https://maps.google.com/?cid=12154388435165985055',
  serviceAreas: ['Gaur City 1', 'Gaur City 2', 'Char Murti', 'Ek Murti', 'Noida Extension', 'Greater Noida West', 'Ghaziabad'],
  logoUrl: '/log.png',
  profileUrl: '/profile.webp'
};

export const servicesData: TechnicalService[] = [
  {
    "id": "ac-repair",
    "name": "AC Repair & Check-up",
    "code": "AC-REP",
    "category": "AC Services",
    "subcategory": "Repair & Gas Refill",
    "description": "Inspection & diagnosis only — adjusted in final bill if repair is availed. Covers cooling check, compressor/capacitor test, PCB scan, and fault report. Spare parts and gas are extra.",
    "iconName": "Wind",
    "duration": "45 mins",
    "rating": "4.8 ★",
    "price": 299,
    "warranty": "30 Days Repair Warranty",
    "imageUrl": "/images/services/ac-repair-greater-noida.webp",
    "specifications": [
      {
        "label": "Fee Policy",
        "value": "Adjusted if repair availed"
      },
      {
        "label": "Exclusions",
        "value": "Parts & gas billed extra"
      },
      {
        "label": "Diagnosis Tool",
        "value": "Digital multimeter"
      }
    ]
  },
  {
    "id": "ac-installation",
    "name": "AC Installation (Split)",
    "code": "AC-INST",
    "category": "AC Services",
    "subcategory": "Installation / Uninstallation",
    "description": "Standard Split AC indoor & outdoor unit mounting labour, drain setup, wiring hookup, and trial run. Copper pipe, wall stand, core cutting, and gas top-up are billed separately if required.",
    "iconName": "Settings",
    "duration": "1.5–2 hours",
    "rating": "4.8 ★",
    "price": 1299,
    "warranty": "30 Days Install Warranty",
    "imageUrl": "/images/services/ac-installation-noida-extension.webp",
    "specifications": [
      {
        "label": "Scope",
        "value": "Standard mounting labour"
      },
      {
        "label": "Materials",
        "value": "Pipe & stand billed extra"
      },
      {
        "label": "Trial Check",
        "value": "Cooling & drain tested"
      }
    ]
  },
  {
    "id": "ac-uninstallation",
    "name": "AC Uninstallation (Split)",
    "code": "AC-UNINST",
    "category": "AC Services",
    "subcategory": "Installation / Uninstallation",
    "description": "Safe removal of Split AC indoor & outdoor units, pump-down gas lock (for working units), pipe capping, and dismounting of wall bracket.",
    "iconName": "Wind",
    "duration": "45–60 mins",
    "rating": "4.8 ★",
    "price": 699,
    "warranty": "15 Days Service Warranty",
    "imageUrl": "/images/services/svc_ac_uninstall.webp",
    "specifications": [
      {
        "label": "Gas Lock",
        "value": "Pump-down (working units)"
      },
      {
        "label": "Bracket Removal",
        "value": "Included"
      },
      {
        "label": "Pipe Capping",
        "value": "Included"
      }
    ]
  },
  {
    "id": "ac-wet-clean",
    "name": "AC Jet Wash & Service (Split)",
    "code": "AC-WET",
    "category": "AC Services",
    "subcategory": "Service",
    "description": "High-pressure indoor coil and blower jet wash with waterproof protective jacket, drain tray flush, filter wash, and outdoor condenser cleaning. Gas and spare parts are not included.",
    "iconName": "Droplets",
    "duration": "45–60 mins",
    "rating": "4.8 ★",
    "price": 499,
    "warranty": "30 Days Service Warranty",
    "imageUrl": "/images/services/ac-service-gaur-city.webp",
    "specifications": [
      {
        "label": "Cleaning Method",
        "value": "Jet pump + AC jacket"
      },
      {
        "label": "Outdoor Unit",
        "value": "Fin wash included"
      },
      {
        "label": "Exclusions",
        "value": "Gas & spares excluded"
      }
    ]
  },
  {
    "id": "ac-gas-refill",
    "name": "AC Gas Refill (R32/R22)",
    "code": "AC-GAS",
    "category": "AC Services",
    "subcategory": "Repair & Gas Refill",
    "description": "Complete R32 or R22 refrigerant gas charging with pressure gauge check and cooling test. Coil brazing/leak repair and spare parts are quoted separately after inspection.",
    "iconName": "Droplets",
    "duration": "1–1.5 hours",
    "rating": "4.8 ★",
    "price": 2799,
    "warranty": "60 Days Gas Warranty",
    "imageUrl": "/images/services/svc_ac_gas_refill.webp",
    "specifications": [
      {
        "label": "Gas Type",
        "value": "R32 / R22"
      },
      {
        "label": "Leak Check",
        "value": "Pressure test included"
      },
      {
        "label": "Exclusions",
        "value": "Brazing/coil repair extra"
      }
    ]
  },
  {
    "id": "fan-basic-install",
    "name": "Basic / Wall / Exhaust Fan Installation",
    "code": "FAN-B-INST",
    "category": "Fan Services",
    "subcategory": "Basic Fan",
    "description": "Standard mounting labour for ceiling, wall, or exhaust fan, wiring hookup, and balance check. Regulator, fasteners, or extra wire are billed separately if needed.",
    "iconName": "Zap",
    "duration": "30 mins",
    "rating": "4.8 ★",
    "price": 99,
    "warranty": "30 Days Labour Warranty",
    "imageUrl": "/images/services/ceiling-fan-repair-greater-noida.webp",
    "specifications": [
      {
        "label": "Fan Type",
        "value": "Ceiling / wall / exhaust"
      },
      {
        "label": "Scope",
        "value": "Mounting labour only"
      },
      {
        "label": "Balance Check",
        "value": "Included"
      }
    ]
  },
  {
    "id": "fan-basic-uninstall",
    "name": "Basic Fan Uninstallation",
    "code": "FAN-B-UNINST",
    "category": "Fan Services",
    "subcategory": "Basic Fan",
    "description": "Safe removal of ceiling, wall, or exhaust fan with wire taping/capping and canopy cover placement.",
    "iconName": "Zap",
    "duration": "20 mins",
    "rating": "4.8 ★",
    "price": 99,
    "warranty": "15 Days Service Warranty",
    "imageUrl": "/images/services/svc_fan_basic_uninstall.webp",
    "specifications": [
      {
        "label": "Wire Capping",
        "value": "Included"
      },
      {
        "label": "Canopy Closure",
        "value": "Included"
      },
      {
        "label": "Scope",
        "value": "Labour only"
      }
    ]
  },
  {
    "id": "fan-basic-repair",
    "name": "Basic Fan Repair",
    "code": "FAN-B-REP",
    "category": "Fan Services",
    "subcategory": "Basic Fan",
    "description": "Inspection & repair labour only for slow speed, noise, or non-starting ceiling/exhaust fan. Capacitor, bearing, or winding parts are billed separately after approval.",
    "iconName": "Zap",
    "duration": "40 mins",
    "rating": "4.8 ★",
    "price": 149,
    "warranty": "30 Days Labour Warranty",
    "imageUrl": "/images/services/svc_fan_basic_repair.webp",
    "specifications": [
      {
        "label": "Scope",
        "value": "Check-up & repair labour"
      },
      {
        "label": "Exclusions",
        "value": "Capacitor/bearing extra"
      },
      {
        "label": "Test Run",
        "value": "Speed & noise checked"
      }
    ]
  },
  {
    "id": "fan-bldc-install",
    "name": "BLDC Fan Installation",
    "code": "FAN-BLDC-INST",
    "category": "Fan Services",
    "subcategory": "BLDC Fan",
    "description": "Standard installation labour for BLDC smart ceiling fan, remote receiver connection, remote pairing, and speed test.",
    "iconName": "Zap",
    "duration": "40 mins",
    "rating": "4.8 ★",
    "price": 199,
    "warranty": "30 Days Labour Warranty",
    "imageUrl": "/images/services/bldc-fan-service-gaur-city.webp",
    "specifications": [
      {
        "label": "Fan Type",
        "value": "BLDC smart fan"
      },
      {
        "label": "Remote Pairing",
        "value": "Included"
      },
      {
        "label": "Scope",
        "value": "Mounting labour only"
      }
    ]
  },
  {
    "id": "fan-bldc-uninstall",
    "name": "BLDC Fan Uninstallation",
    "code": "FAN-BLDC-UNINST",
    "category": "Fan Services",
    "subcategory": "BLDC Fan",
    "description": "Safe removal of BLDC fan with receiver module, careful wire labeling, and canopy closure.",
    "iconName": "Zap",
    "duration": "30 mins",
    "rating": "4.8 ★",
    "price": 149,
    "warranty": "15 Days Warranty",
    "imageUrl": "/images/services/svc_fan_bldc_uninstall.webp",
    "specifications": [
      {
        "label": "Receiver Module",
        "value": "Safely removed"
      },
      {
        "label": "Wire Labeling",
        "value": "Marked for reinstall"
      },
      {
        "label": "Canopy Closure",
        "value": "Included"
      }
    ]
  },
  {
    "id": "fan-bldc-service",
    "name": "BLDC Fan Service Charge",
    "code": "FAN-BLDC-SVC",
    "category": "Fan Services",
    "subcategory": "BLDC Fan",
    "description": "Cleaning BLDC fan blades, checking remote receiver module, inspecting motor bearings, and verifying all speed settings.",
    "iconName": "Zap",
    "duration": "30 mins",
    "rating": "4.8 ★",
    "price": 199,
    "warranty": "30 Days Warranty",
    "imageUrl": "/images/services/svc_fan_bldc_service.webp",
    "specifications": [
      {
        "label": "Blade Cleaning",
        "value": "Deep wipe"
      },
      {
        "label": "Remote Check",
        "value": "All speeds tested"
      },
      {
        "label": "Bearing Lube",
        "value": "Applied if needed"
      }
    ]
  },
  {
    "id": "fan-fancy-install",
    "name": "Decorative Fan Installation",
    "code": "FAN-DEC-INST",
    "category": "Fan Services",
    "subcategory": "Fancy / Decorative Fan",
    "description": "Standard mounting labour for decorative or designer ceiling fans, LED light kit hookup (if provided), and balance check.",
    "iconName": "Zap",
    "duration": "1 hour",
    "rating": "4.8 ★",
    "price": 399,
    "warranty": "30 Days Labour Warranty",
    "imageUrl": "/images/services/fancy-fan-installation-noida-extension.webp",
    "specifications": [
      {
        "label": "Fan Type",
        "value": "Designer / Wooden blade"
      },
      {
        "label": "LED Light Kit",
        "value": "Wired if provided"
      },
      {
        "label": "Balance Check",
        "value": "Vibration-free"
      }
    ]
  },
  {
    "id": "fan-fancy-uninstall",
    "name": "Decorative Fan Uninstallation",
    "code": "FAN-DEC-UNINST",
    "category": "Fan Services",
    "subcategory": "Fancy / Decorative Fan",
    "description": "Careful dismounting of decorative fan with blade protectors, LED module disconnect, and safe packing guidance.",
    "iconName": "Zap",
    "duration": "40 mins",
    "rating": "4.8 ★",
    "price": 249,
    "warranty": "15 Days Warranty",
    "imageUrl": "/images/services/svc_fan_fancy_uninstall.webp",
    "specifications": [
      {
        "label": "Blade Protection",
        "value": "Careful removal"
      },
      {
        "label": "LED Disconnect",
        "value": "Safe wire-off"
      },
      {
        "label": "Packing Guidance",
        "value": "Advised"
      }
    ]
  },
  {
    "id": "fan-fancy-repair",
    "name": "Decorative Fan Repair",
    "code": "FAN-DEC-REP",
    "category": "Fan Services",
    "subcategory": "Fancy / Decorative Fan",
    "description": "Repairing speed issues, LED light flickering, blade wobble correction, capacitor check, and remote pairing for decorative fans.",
    "iconName": "Zap",
    "duration": "45 mins",
    "rating": "4.8 ★",
    "price": 299,
    "warranty": "30 Days Warranty",
    "imageUrl": "/images/services/svc_fan_fancy_repair.webp",
    "specifications": [
      {
        "label": "LED Light Fix",
        "value": "Driver checked"
      },
      {
        "label": "Blade Balance",
        "value": "Weight calibrated"
      },
      {
        "label": "Capacitor",
        "value": "Replaced if needed"
      }
    ]
  },
  {
    "id": "light-bulb-install",
    "name": "Bulb Holder Installation",
    "code": "LGT-BH-INST",
    "category": "Light Services",
    "subcategory": "Bulb Holder",
    "description": "Mounting labour for ceiling rose or batten bulb holder with live/neutral wiring check. Holder part is extra if not provided.",
    "iconName": "Zap",
    "duration": "15 mins",
    "rating": "4.8 ★",
    "price": 79,
    "warranty": "15 Days Labour Warranty",
    "imageUrl": "/images/services/bulb-holder-repair-greater-noida.webp",
    "specifications": [
      {
        "label": "Holder Type",
        "value": "B22 / E27 standard"
      },
      {
        "label": "Scope",
        "value": "Labour only"
      },
      {
        "label": "Safety Check",
        "value": "Included"
      }
    ]
  },
  {
    "id": "light-bulb-repair",
    "name": "Bulb Holder Repair",
    "code": "LGT-BH-REP",
    "category": "Light Services",
    "subcategory": "Bulb Holder",
    "description": "Repair labour for loose holder connections or burnt terminals. Replacement holder/part is billed separately if required.",
    "iconName": "Zap",
    "duration": "15 mins",
    "rating": "4.8 ★",
    "price": 79,
    "warranty": "15 Days Labour Warranty",
    "imageUrl": "/images/services/svc_light_bulb_repair.webp",
    "specifications": [
      {
        "label": "Terminal Check",
        "value": "Burnt/loose fixed"
      },
      {
        "label": "Holder Grade",
        "value": "IS-Mark ceramic"
      },
      {
        "label": "Circuit Test",
        "value": "Included"
      }
    ]
  },
  {
    "id": "light-tube-install",
    "name": "Tube Light / Batten Installation",
    "code": "LGT-TL-INST",
    "category": "Light Services",
    "subcategory": "Tube Light",
    "description": "Mounting LED tube batten on ceiling or wall, wiring connection, switch loop, and illumination check.",
    "iconName": "Zap",
    "duration": "20 mins",
    "rating": "4.8 ★",
    "price": 99,
    "warranty": "30 Days Warranty",
    "imageUrl": "/images/services/tube-light-installation-greater-noida.webp",
    "specifications": [
      {
        "label": "Tube Type",
        "value": "LED T5 / T8 batten"
      },
      {
        "label": "Mounting",
        "value": "Ceiling / wall surface"
      },
      {
        "label": "Switch Loop",
        "value": "Included"
      }
    ]
  },
  {
    "id": "light-tube-repair",
    "name": "Tube Light Repair",
    "code": "LGT-TL-REP",
    "category": "Light Services",
    "subcategory": "Tube Light",
    "description": "Fixing flickering tube lights, replacing LED drivers, starter and choke replacement, and wiring checks.",
    "iconName": "Zap",
    "duration": "20 mins",
    "rating": "4.8 ★",
    "price": 99,
    "warranty": "30 Days Warranty",
    "imageUrl": "/images/services/svc_light_tube_repair.webp",
    "specifications": [
      {
        "label": "Driver Replaced",
        "value": "OEM LED driver"
      },
      {
        "label": "Starter/Choke",
        "value": "Checked & replaced"
      },
      {
        "label": "Flicker Test",
        "value": "Zero flicker confirmed"
      }
    ]
  },
  {
    "id": "light-tube-uninstall",
    "name": "Tube Light Uninstallation",
    "code": "LGT-TL-UNINST",
    "category": "Light Services",
    "subcategory": "Tube Light",
    "description": "Safe removal of tube light or batten fitting, wire capping, and ceiling clip removal without surface damage.",
    "iconName": "Zap",
    "duration": "15 mins",
    "rating": "4.8 ★",
    "price": 79,
    "warranty": "15 Days Warranty",
    "imageUrl": "/images/services/svc_light_tube_uninstall.webp",
    "specifications": [
      {
        "label": "Wire Capping",
        "value": "Included"
      },
      {
        "label": "Clip Removal",
        "value": "No surface damage"
      },
      {
        "label": "Ceiling Finish",
        "value": "Patch-ready"
      }
    ]
  },
  {
    "id": "light-fancy-install",
    "name": "Fancy / Wall Light Installation",
    "code": "LGT-FL-INST",
    "category": "Light Services",
    "subcategory": "Fancy Light",
    "description": "Installing decorative wall sconces, fancy LED panels, and profile lights with wiring, switch connection, and leveling.",
    "iconName": "Zap",
    "duration": "30 mins",
    "rating": "4.8 ★",
    "price": 149,
    "warranty": "30 Days Warranty",
    "imageUrl": "/images/services/fancy-light-repair-noida-extension.webp",
    "specifications": [
      {
        "label": "Light Type",
        "value": "Sconce / panel / cove"
      },
      {
        "label": "Switch Wiring",
        "value": "Included"
      },
      {
        "label": "Leveling",
        "value": "Spirit level checked"
      }
    ]
  },
  {
    "id": "light-fancy-repair",
    "name": "Fancy Light Repair",
    "code": "LGT-FL-REP",
    "category": "Light Services",
    "subcategory": "Fancy Light",
    "description": "Diagnosing and repairing flickering fancy lights, LED strip driver replacement, loose connections, and dimmer faults.",
    "iconName": "Zap",
    "duration": "30 mins",
    "rating": "4.8 ★",
    "price": 149,
    "warranty": "30 Days Warranty",
    "imageUrl": "/images/services/svc_light_fancy_repair.webp",
    "specifications": [
      {
        "label": "LED Driver",
        "value": "Replaced if faulty"
      },
      {
        "label": "Dimmer Check",
        "value": "Tested"
      },
      {
        "label": "Connection Tighten",
        "value": "All terminals"
      }
    ]
  },
  {
    "id": "light-ceiling-install",
    "name": "Ceiling / Panel Light Installation",
    "code": "LGT-CL-INST",
    "category": "Light Services",
    "subcategory": "Ceiling Light",
    "description": "Mounting labour for round or square LED panel lights on false ceiling, POP, or wall surface. Light fixture and wiring materials extra.",
    "iconName": "Zap",
    "duration": "25 mins",
    "rating": "4.8 ★",
    "price": 129,
    "warranty": "30 Days Labour Warranty",
    "imageUrl": "/images/services/ceiling-panel-light-installation-gaur-city.webp",
    "specifications": [
      {
        "label": "Panel Type",
        "value": "Round / Square LED"
      },
      {
        "label": "Ceiling Type",
        "value": "POP / gypsum / direct"
      },
      {
        "label": "Scope",
        "value": "Labour only"
      }
    ]
  },
  {
    "id": "light-chandelier-install",
    "name": "Chandelier / Hanging Light Installation",
    "code": "LGT-CH-INST",
    "category": "Light Services",
    "subcategory": "Ceiling Light",
    "description": "Mounting labour for chandeliers and hanging lights with ceiling anchor check and illumination test. Heavy fastener/scaffolding charged extra if needed.",
    "iconName": "Zap",
    "duration": "1–2 hours",
    "rating": "4.8 ★",
    "price": 749,
    "warranty": "30 Days Labour Warranty",
    "imageUrl": "/images/services/chandelier-installation-noida-extension.webp",
    "specifications": [
      {
        "label": "Mount Anchor",
        "value": "Heavy-duty ceiling bolt"
      },
      {
        "label": "Weight Capacity",
        "value": "Up to 20 kg"
      },
      {
        "label": "Earthing",
        "value": "Included"
      }
    ]
  },
  {
    "id": "light-ceiling-repair",
    "name": "Ceiling Light Repair",
    "code": "LGT-CL-REP",
    "category": "Light Services",
    "subcategory": "Ceiling Light",
    "description": "Fixing non-working ceiling lights, LED driver change, wiring faults, and loose canopy or mount bracket tightening.",
    "iconName": "Zap",
    "duration": "25 mins",
    "rating": "4.8 ★",
    "price": 129,
    "warranty": "30 Days Warranty",
    "imageUrl": "/images/services/svc_light_ceiling_repair.webp",
    "specifications": [
      {
        "label": "LED Driver",
        "value": "OEM replacement"
      },
      {
        "label": "Wiring Fault",
        "value": "Traced & fixed"
      },
      {
        "label": "Mount Check",
        "value": "Tightened"
      }
    ]
  },
  {
    "id": "elec-switch-repair",
    "name": "Switch / Socket Repair & Replacement",
    "code": "ELE-SWT",
    "category": "Electrician Services",
    "subcategory": "Switch & Socket",
    "description": "Labour for repairing or replacing a modular switch, socket, or indicator. New switches, sockets, or plates are billed separately.",
    "iconName": "Zap",
    "duration": "20 mins",
    "rating": "4.8 ★",
    "price": 79,
    "warranty": "30 Days Labour Warranty",
    "imageUrl": "/images/services/switchboard-repair-greater-noida.webp",
    "specifications": [
      {
        "label": "Scope",
        "value": "Labour only"
      },
      {
        "label": "Load Rating",
        "value": "6A / 16A modular"
      },
      {
        "label": "Parts",
        "value": "Billed extra if needed"
      }
    ]
  },
  {
    "id": "elec-switchboard-repair",
    "name": "Switchboard Repair & Replacement",
    "code": "ELE-SBD",
    "category": "Electrician Services",
    "subcategory": "Switch & Socket",
    "description": "Inspection & repair labour for modular switchboard faults and loose internal wiring. Replacement switches, plates, or wires are extra.",
    "iconName": "Zap",
    "duration": "30 mins",
    "rating": "4.8 ★",
    "price": 149,
    "warranty": "30 Days Labour Warranty",
    "imageUrl": "/images/services/svc_elec_switchboard_repair.webp",
    "specifications": [
      {
        "label": "Scope",
        "value": "Repair labour only"
      },
      {
        "label": "Load Balance",
        "value": "Checked"
      },
      {
        "label": "Parts",
        "value": "Billed extra if needed"
      }
    ]
  },
  {
    "id": "elec-newbox-install",
    "name": "External Switchbox Installation",
    "code": "ELE-NSW",
    "category": "Electrician Services",
    "subcategory": "Switch & Socket",
    "description": "Mounting & wiring labour for a surface/external switchbox. Box, conduits, wires, and modular fittings are billed separately.",
    "iconName": "Settings",
    "duration": "45–60 mins",
    "rating": "4.8 ★",
    "price": 199,
    "warranty": "30 Days Labour Warranty",
    "imageUrl": "/images/services/svc_elec_newbox_install.webp",
    "specifications": [
      {
        "label": "Type",
        "value": "External / surface mount"
      },
      {
        "label": "Scope",
        "value": "Labour only"
      },
      {
        "label": "Materials",
        "value": "Box & wire billed extra"
      }
    ]
  },
  {
    "id": "elec-mcb",
    "name": "MCB Replacement & Installation",
    "code": "ELE-MCB",
    "category": "Electrician Services",
    "subcategory": "MCB & Wiring",
    "description": "Labour for replacing or installing a single/double-pole MCB inside an existing DB box. MCB unit cost is billed separately.",
    "iconName": "Settings",
    "duration": "30–45 mins",
    "rating": "4.8 ★",
    "price": 169,
    "warranty": "30 Days Labour Warranty",
    "imageUrl": "/images/services/svc_mcb_upgrade.webp",
    "specifications": [
      {
        "label": "Scope",
        "value": "Installation labour only"
      },
      {
        "label": "Safety Check",
        "value": "Tightness & trip test"
      },
      {
        "label": "Exclusions",
        "value": "MCB unit billed extra"
      }
    ]
  },
  {
    "id": "elec-main-board",
    "name": "Main Board Installation & Repair",
    "code": "ELE-MBD",
    "category": "Electrician Services",
    "subcategory": "MCB & Wiring",
    "description": "Inspection & repair labour for main distribution board (DB), loose busbar, or MCB box fault. Replacement MCBs, RCCBs, and wires are extra.",
    "iconName": "Settings",
    "duration": "1 hour",
    "rating": "4.8 ★",
    "price": 299,
    "warranty": "30 Days Labour Warranty",
    "imageUrl": "/images/services/mcb-distribution-box-upgrade-gaur-city.webp",
    "specifications": [
      {
        "label": "Scope",
        "value": "DB labour / inspection"
      },
      {
        "label": "Check",
        "value": "Phase & load inspection"
      },
      {
        "label": "Exclusions",
        "value": "Breakers & wires extra"
      }
    ]
  },
  {
    "id": "elec-wiring",
    "name": "House Wiring (Starts at ₹149 / 5m)",
    "code": "ELE-WIRE",
    "category": "Electrician Services",
    "subcategory": "MCB & Wiring",
    "description": "Starts at ₹149 per 5 meters (labour only). Final quote depends on wire count, wall conduit/casing, and distance. Wires and conduits are billed separately.",
    "iconName": "Activity",
    "duration": "1–3 hours",
    "rating": "4.8 ★",
    "price": 149,
    "warranty": "30 Days Labour Warranty",
    "imageUrl": "/images/services/svc_house_wiring.webp",
    "specifications": [
      {
        "label": "Pricing Unit",
        "value": "Starts at ₹149 / 5m"
      },
      {
        "label": "Scope",
        "value": "Labour only"
      },
      {
        "label": "Materials",
        "value": "Wires & conduit extra"
      }
    ]
  },
  {
    "id": "elec-doorbell",
    "name": "Doorbell & Intercom Repair",
    "code": "ELE-BEL",
    "category": "Electrician Services",
    "subcategory": "Switch & Socket",
    "description": "Repairing multi-tune doorbells, wiring checks for digital doorbells, and troubleshooting intercom lines.",
    "iconName": "Phone",
    "duration": "30 mins",
    "rating": "4.8 ★",
    "price": 99,
    "warranty": "15 Days Warranty",
    "imageUrl": "/images/services/doorbell-repair-greater-noida.webp",
    "specifications": [
      {
        "label": "Intercom Lines",
        "value": "2-core/4-core tested"
      },
      {
        "label": "Bell Transformer",
        "value": "Checked"
      },
      {
        "label": "Switch Replace",
        "value": "IS-Mark waterproof"
      }
    ]
  },
  {
    "id": "elec-inverter",
    "name": "Inverter & Battery Service",
    "code": "ELE-INV",
    "category": "Electrician Services",
    "subcategory": "MCB & Wiring",
    "description": "Inverter diagnostics, battery acid refilling, terminal corrosion cleaning, backup time check, and circuit repairs.",
    "iconName": "Activity",
    "duration": "45 mins",
    "rating": "4.8 ★",
    "price": 249,
    "warranty": "30 Days Warranty",
    "imageUrl": "/images/services/inverter-battery-service-greater-noida.webp",
    "specifications": [
      {
        "label": "Backup Test",
        "value": "Load checked"
      },
      {
        "label": "Battery Terminal",
        "value": "Anti-corrosion spray"
      },
      {
        "label": "Acid Top-up",
        "value": "Included"
      }
    ]
  },
  {
    "id": "app-ro-repair",
    "name": "RO Purifier Repair / Filter Check-up",
    "code": "APP-RO-REP",
    "category": "Appliance Repair",
    "subcategory": "Water Purifier",
    "description": "Inspection & diagnosis only — adjusted in final bill if repair is availed. Covers TDS check, pump/adapter test, and leak scan. Filters, membrane, and spare parts are extra.",
    "iconName": "Wrench",
    "duration": "45 mins",
    "rating": "4.8 ★",
    "price": 299,
    "warranty": "30 Days Repair Warranty",
    "imageUrl": "/images/services/ro-water-purifier-repair-noida-extension.webp",
    "specifications": [
      {
        "label": "Fee Policy",
        "value": "Adjusted if repair availed"
      },
      {
        "label": "TDS Check",
        "value": "Included"
      },
      {
        "label": "Exclusions",
        "value": "Filters & membrane extra"
      }
    ]
  },
  {
    "id": "app-ro-service",
    "name": "RO Purifier Filter Service",
    "code": "APP-RO-SVC",
    "category": "Appliance Repair",
    "subcategory": "Water Purifier",
    "description": "Internal tank/housing cleaning, TDS check, and filter change labour. Replacement sediment, carbon, or RO membrane cartridges are billed separately.",
    "iconName": "Droplets",
    "duration": "45–60 mins",
    "rating": "4.8 ★",
    "price": 399,
    "warranty": "30 Days Service Warranty",
    "imageUrl": "/images/services/svc_ro_filter_service.webp",
    "specifications": [
      {
        "label": "Scope",
        "value": "Cleaning & service labour"
      },
      {
        "label": "TDS Check",
        "value": "Included"
      },
      {
        "label": "Exclusions",
        "value": "Filter cartridges extra"
      }
    ]
  },
  {
    "id": "app-ro-install",
    "name": "RO Purifier Installation",
    "code": "APP-RO-INST",
    "category": "Appliance Repair",
    "subcategory": "Water Purifier",
    "description": "Standard wall-mounting labour, inlet/drain pipe hookup, and leak/TDS test. Extra diverter valves, pipe, or pre-filter housings are billed separately if needed.",
    "iconName": "Settings",
    "duration": "45–60 mins",
    "rating": "4.8 ★",
    "price": 499,
    "warranty": "30 Days Labour Warranty",
    "imageUrl": "/images/services/best-ro-service-greater-noida.webp",
    "specifications": [
      {
        "label": "Scope",
        "value": "Standard install labour"
      },
      {
        "label": "Exclusions",
        "value": "Extra valve/pipe billed"
      },
      {
        "label": "First Run",
        "value": "TDS & leak checked"
      }
    ]
  },
  {
    "id": "app-ro-uninstall",
    "name": "RO Purifier Uninstallation",
    "code": "APP-RO-UNINST",
    "category": "Appliance Repair",
    "subcategory": "Water Purifier",
    "description": "Safe dismounting of water purifier, internal tank drainage, and sealing/capping of inlet plumbing connection.",
    "iconName": "Wrench",
    "duration": "30 mins",
    "rating": "4.8 ★",
    "price": 399,
    "warranty": "15 Days Service Warranty",
    "imageUrl": "/images/services/svc_app_ro_uninstall.webp",
    "specifications": [
      {
        "label": "Tank Drainage",
        "value": "100% emptied"
      },
      {
        "label": "Diverter Safe Capping",
        "value": "Plumbing line sealed"
      },
      {
        "label": "Safe Dismounting",
        "value": "No wall damage"
      }
    ]
  },
  {
    "id": "app-washing-repair",
    "name": "Washing Machine Check-up & Repair",
    "code": "APP-WASH-REP",
    "category": "Appliance Repair",
    "subcategory": "Washing Machine",
    "description": "Inspection & diagnosis only — adjusted in final bill if repair is availed. Covers spin, drain, motor, and PCB fault check. Spare parts are billed separately.",
    "iconName": "Wrench",
    "duration": "45–60 mins",
    "rating": "4.8 ★",
    "price": 249,
    "warranty": "30 Days Repair Warranty",
    "imageUrl": "/images/services/washing-machine-repair-gaur-city.webp",
    "specifications": [
      {
        "label": "Fee Policy",
        "value": "Adjusted if repair availed"
      },
      {
        "label": "Diagnostics",
        "value": "Motor, drain & PCB check"
      },
      {
        "label": "Exclusions",
        "value": "Spare parts billed extra"
      }
    ]
  },
  {
    "id": "app-washing-install",
    "name": "Washing Machine Installation",
    "code": "APP-WASH-INST",
    "category": "Appliance Repair",
    "subcategory": "Washing Machine",
    "description": "Standard unboxing, transit bolt removal, levelling, inlet/drain hose connection, and trial spin. Extra hose or plumbing fittings are billed separately.",
    "iconName": "Settings",
    "duration": "45 mins",
    "rating": "4.8 ★",
    "price": 399,
    "warranty": "30 Days Labour Warranty",
    "imageUrl": "/images/services/washing-machine-service-greater-noida.webp",
    "specifications": [
      {
        "label": "Transit Bolts",
        "value": "Safely removed"
      },
      {
        "label": "Levelling",
        "value": "Vibration-free calibration"
      },
      {
        "label": "Trial Spin",
        "value": "Water leak test included"
      }
    ]
  },
  {
    "id": "app-washing-uninstall",
    "name": "Washing Machine Uninstallation",
    "code": "APP-WASH-UNINST",
    "category": "Appliance Repair",
    "subcategory": "Washing Machine",
    "description": "Disconnecting water inlet hose and drain pipe, reinstalling transit bolts for safe transport, and packing cables securely.",
    "iconName": "Settings",
    "duration": "30 mins",
    "rating": "4.8 ★",
    "price": 199,
    "warranty": "15 Days Warranty",
    "imageUrl": "/images/services/svc_app_washing_uninstall.webp",
    "specifications": [
      {
        "label": "Transit Bolt Setup",
        "value": "Reinstalled for safety"
      },
      {
        "label": "Hose Drain",
        "value": "Drained and capped"
      },
      {
        "label": "Power Cord Wrap",
        "value": "Secured with ties"
      }
    ]
  },
  {
    "id": "app-washing-service",
    "name": "Washing Machine Jet / Tub Clean",
    "code": "APP-WASH-SVC",
    "category": "Appliance Repair",
    "subcategory": "Washing Machine",
    "description": "Deep jet & drum descaling clean, lint filter wash, detergent tray cleaning, and tub sanitization. Spare parts are not included.",
    "iconName": "Droplets",
    "duration": "1–1.5 hours",
    "rating": "4.8 ★",
    "price": 999,
    "warranty": "30 Days Service Warranty",
    "imageUrl": "/images/services/svc_washing_tub_clean.webp",
    "specifications": [
      {
        "label": "Scale Removal",
        "value": "Deep tub descaling"
      },
      {
        "label": "Jet Wash",
        "value": "Drum & tray cleaned"
      },
      {
        "label": "Exclusions",
        "value": "Parts billed extra"
      }
    ]
  },
  {
    "id": "app-geyser-repair",
    "name": "Geyser Repair & Check-up",
    "code": "APP-GEY-REP",
    "category": "Appliance Repair",
    "subcategory": "Geyser",
    "description": "Inspection & diagnosis only — adjusted in final bill if repair is availed. Covers heating, thermostat, leak, and tripping check. Spare parts are extra.",
    "iconName": "Wrench",
    "duration": "45 mins",
    "rating": "4.8 ★",
    "price": 249,
    "warranty": "30 Days Repair Warranty",
    "imageUrl": "/images/services/geyser-repair-noida-extension.webp",
    "specifications": [
      {
        "label": "Fee Policy",
        "value": "Adjusted if repair availed"
      },
      {
        "label": "Safety Check",
        "value": "Thermostat & cutout"
      },
      {
        "label": "Exclusions",
        "value": "Element/parts extra"
      }
    ]
  },
  {
    "id": "app-geyser-service",
    "name": "Geyser Descaling & Service",
    "code": "APP-GEY-SVC",
    "category": "Appliance Repair",
    "subcategory": "Geyser",
    "description": "Tank draining, heating element descaling, anode rod inspection, and safety valve check. Replacement element/rod/thermostat billed separately if needed.",
    "iconName": "Flame",
    "duration": "1 hour",
    "rating": "4.8 ★",
    "price": 599,
    "warranty": "30 Days Service Warranty",
    "imageUrl": "/images/services/svc_geyser_descaling.webp",
    "specifications": [
      {
        "label": "Tank Descaling",
        "value": "Element & tank flush"
      },
      {
        "label": "Anode Rod Check",
        "value": "Inspection included"
      },
      {
        "label": "Exclusions",
        "value": "Parts billed extra"
      }
    ]
  },
  {
    "id": "app-geyser-install",
    "name": "Geyser Installation",
    "code": "APP-GEY-INST",
    "category": "Appliance Repair",
    "subcategory": "Geyser",
    "description": "Standard wall-mounting labour, inlet/outlet pipe hookup, electrical connection, and leak check. Extra pipes, valves, and fasteners billed separately.",
    "iconName": "Settings",
    "duration": "1 hour",
    "rating": "4.8 ★",
    "price": 499,
    "warranty": "30 Days Labour Warranty",
    "imageUrl": "/images/services/geyser-service-greater-noida.webp",
    "specifications": [
      {
        "label": "Scope",
        "value": "Standard install labour"
      },
      {
        "label": "Safety Check",
        "value": "Earthing & leak test"
      },
      {
        "label": "Exclusions",
        "value": "Pipes & fasteners extra"
      }
    ]
  },
  {
    "id": "app-geyser-uninstall",
    "name": "Geyser Uninstallation",
    "code": "APP-GEY-UNINST",
    "category": "Appliance Repair",
    "subcategory": "Geyser",
    "description": "Safe tank drainage, pipe disconnection, wall dismounting, and outlet capping.",
    "iconName": "Settings",
    "duration": "30 mins",
    "rating": "4.8 ★",
    "price": 349,
    "warranty": "15 Days Service Warranty",
    "imageUrl": "/images/services/svc_app_geyser_uninstall.webp",
    "specifications": [
      {
        "label": "Tank Drainage",
        "value": "Safely emptied"
      },
      {
        "label": "Valve Capping",
        "value": "Plumbing line capped"
      },
      {
        "label": "Wall Mounts",
        "value": "Carefully removed"
      }
    ]
  },
  {
    "id": "app-fridge-repair",
    "name": "Refrigerator Check-up & Labour",
    "code": "APP-REF-REP",
    "category": "Appliance Repair",
    "subcategory": "Refrigerator",
    "description": "Inspection & basic labour only — adjusted in final bill if repair is availed. Covers cooling check, relay/overload scan, and thermostat test. Gas charging and spare parts are extra.",
    "iconName": "Wrench",
    "duration": "45–60 mins",
    "rating": "4.8 ★",
    "price": 249,
    "warranty": "30 Days Repair Warranty",
    "imageUrl": "/images/services/fridge-repair-greater-noida.webp",
    "specifications": [
      {
        "label": "Fee Policy",
        "value": "Adjusted if repair availed"
      },
      {
        "label": "Scope",
        "value": "Check-up & basic labour"
      },
      {
        "label": "Exclusions",
        "value": "Gas & spare parts extra"
      }
    ]
  },
  {
    "id": "app-fridge-gas-single",
    "name": "Single-Door Refrigerator Gas Charging",
    "code": "APP-REF-GAS-S",
    "category": "Appliance Repair",
    "subcategory": "Refrigerator",
    "description": "Vacuuming and R134a/R600a gas charging for single-door refrigerators with cooling test. Major leak brazing or compressor/relay parts are quoted separately.",
    "iconName": "Droplets",
    "duration": "1.5 hours",
    "rating": "4.8 ★",
    "price": 999,
    "warranty": "60 Days Gas Warranty",
    "imageUrl": "/images/services/svc_fridge_gas_charging.webp",
    "specifications": [
      {
        "label": "Gas Type",
        "value": "R134a / R600a"
      },
      {
        "label": "Vacuum Process",
        "value": "Included"
      },
      {
        "label": "Exclusions",
        "value": "Coil/compressor parts extra"
      }
    ]
  },
  {
    "id": "app-fridge-gas-double",
    "name": "Double-Door Refrigerator Gas Charging",
    "code": "APP-REF-GAS-D",
    "category": "Appliance Repair",
    "subcategory": "Refrigerator",
    "description": "Vacuuming and gas charging for double-door/frost-free refrigerators with cooling test. Major leak brazing or spare parts are quoted separately.",
    "iconName": "Droplets",
    "duration": "1.5–2 hours",
    "rating": "4.8 ★",
    "price": 1499,
    "warranty": "60 Days Gas Warranty",
    "imageUrl": "/images/services/refrigerator-gas-charging-greater-noida.webp",
    "specifications": [
      {
        "label": "Gas Code",
        "value": "Premium Eco Gas"
      },
      {
        "label": "Nitrogen Flush",
        "value": "High pressure purge"
      },
      {
        "label": "Cooling Test",
        "value": "Frost & coil check"
      }
    ]
  },
  {
    "id": "app-fridge-service",
    "name": "Refrigerator Deep Cleaning Service",
    "code": "APP-REF-SVC",
    "category": "Appliance Repair",
    "subcategory": "Refrigerator",
    "description": "Removing shelves, deep chemical sanitization, cleaning condenser coils from dust, and door gasket mould cleaning.",
    "iconName": "Droplets",
    "duration": "1.5 hours",
    "rating": "4.8 ★",
    "price": 299,
    "warranty": "30 Days Warranty",
    "imageUrl": "/images/services/refrigerator-service-gaur-city.webp",
    "specifications": [
      {
        "label": "Sanitization",
        "value": "Anti-bacterial wipe"
      },
      {
        "label": "Condenser Clean",
        "value": "Dust vacuumed"
      },
      {
        "label": "Gasket Clean",
        "value": "Mould completely removed"
      }
    ]
  },
  {
    "id": "app-microwave-repair",
    "name": "Microwave Oven Repair",
    "code": "APP-MCR-REP",
    "category": "Appliance Repair",
    "subcategory": "Other Appliances",
    "description": "Diagnosing magnetron failures, turntable motor replacement, spark issues, keyboard/button faults, or power fuse blows.",
    "iconName": "Wrench",
    "duration": "45 mins",
    "rating": "4.8 ★",
    "price": 299,
    "warranty": "30 Days Warranty",
    "imageUrl": "/images/services/microwave-repair-greater-noida.webp",
    "specifications": [
      {
        "label": "Magnetron Check",
        "value": "OEM replacement"
      },
      {
        "label": "Turntable Motor",
        "value": "Genuine replacement"
      },
      {
        "label": "Radiation Scan",
        "value": "Safety check included"
      }
    ]
  },
  {
    "id": "app-microwave-service",
    "name": "Microwave Deep Clean & Sanitization",
    "code": "APP-MCR-SVC",
    "category": "Appliance Repair",
    "subcategory": "Other Appliances",
    "description": "Eco-clean steam degreasing, carbon spot removal, high-temperature sanitization, and outer body polish.",
    "iconName": "Droplets",
    "duration": "30 mins",
    "rating": "4.8 ★",
    "price": 199,
    "warranty": "15 Days Warranty",
    "imageUrl": "/images/services/svc_microwave_cleaning.webp",
    "specifications": [
      {
        "label": "Steam Degreasing",
        "value": "100% natural steam"
      },
      {
        "label": "Carbon Spots",
        "value": "Gently scrubbed off"
      },
      {
        "label": "Outer Polish",
        "value": "Included"
      }
    ]
  },
  {
    "id": "app-chimney-repair",
    "name": "Kitchen Chimney Check-up",
    "code": "APP-CHM-REP",
    "category": "Appliance Repair",
    "subcategory": "Other Appliances",
    "description": "Inspection & diagnosis only — adjusted in final bill if repair is availed. Covers suction, motor, switch, and PCB check. Spare parts are extra.",
    "iconName": "Wrench",
    "duration": "45 mins",
    "rating": "4.8 ★",
    "price": 199,
    "warranty": "30 Days Repair Warranty",
    "imageUrl": "/images/services/kitchen-chimney-repair-gaur-city.webp",
    "specifications": [
      {
        "label": "Fee Policy",
        "value": "Adjusted if repair availed"
      },
      {
        "label": "Scope",
        "value": "Check-up & diagnosis"
      },
      {
        "label": "Exclusions",
        "value": "Motor/PCB parts extra"
      }
    ]
  },
  {
    "id": "app-chimney-install",
    "name": "Kitchen Chimney Installation",
    "code": "APP-CHM-INST",
    "category": "Appliance Repair",
    "subcategory": "Other Appliances",
    "description": "Standard wall-mounting labour, duct fitting, and speed test. Duct pipe, core cutting, and extra accessories are billed separately if needed.",
    "iconName": "Settings",
    "duration": "1–1.5 hours",
    "rating": "4.8 ★",
    "price": 649,
    "warranty": "30 Days Labour Warranty",
    "imageUrl": "/images/services/kitchen-chimney-installation-gaur-city.webp",
    "specifications": [
      {
        "label": "Scope",
        "value": "Standard install labour"
      },
      {
        "label": "Exclusions",
        "value": "Duct pipe & core cut extra"
      },
      {
        "label": "Test Run",
        "value": "Suction & mount checked"
      }
    ]
  },
  {
    "id": "app-chimney-uninstall",
    "name": "Kitchen Chimney Uninstallation",
    "code": "APP-CHM-UNINST",
    "category": "Appliance Repair",
    "subcategory": "Other Appliances",
    "description": "Safe dismounting of chimney hood from wall and removal of connected flexible duct pipe.",
    "iconName": "Settings",
    "duration": "45 mins",
    "rating": "4.8 ★",
    "price": 449,
    "warranty": "15 Days Service Warranty",
    "imageUrl": "/images/services/svc_app_chimney_uninstall.webp",
    "specifications": [
      {
        "label": "Safe Dismount",
        "value": "Zero tile/wall damage"
      },
      {
        "label": "Duct pipe removal",
        "value": "Standard cleaning"
      },
      {
        "label": "Hole sealing",
        "value": "Available on demand"
      }
    ]
  },
  {
    "id": "app-chimney-normal",
    "name": "Kitchen Chimney Normal Cleaning",
    "code": "APP-CHM-NORM",
    "category": "Appliance Repair",
    "subcategory": "Other Appliances",
    "description": "Standard baffle & mesh filter cleaning, outer body degreasing, and basic suction inspection.",
    "iconName": "Flame",
    "duration": "1 hour",
    "rating": "4.8 ★",
    "price": 599,
    "warranty": "30 Days Warranty",
    "imageUrl": "/images/services/chimney-cleaning-service-greater-noida.webp",
    "specifications": [
      {
        "label": "Filter Wash",
        "value": "Baffle & mesh wash"
      },
      {
        "label": "Outer Body",
        "value": "Degreased & wiped"
      },
      {
        "label": "Suction Inspection",
        "value": "Basic speed check"
      }
    ]
  },
  {
    "id": "app-chimney-service",
    "name": "Kitchen Chimney Deep Cleaning",
    "code": "APP-CHM-SVC",
    "category": "Appliance Repair",
    "subcategory": "Other Appliances",
    "description": "Full chimney dismantling, chemical degreasing of baffle filters, blower cleaning, outer body wipe, and suction test. Spare parts are not included.",
    "iconName": "Flame",
    "duration": "1.5 hours",
    "rating": "4.8 ★",
    "price": 1199,
    "warranty": "30 Days Service Warranty",
    "imageUrl": "/images/services/kitchen-chimney-repair-gaur-city.webp",
    "specifications": [
      {
        "label": "Grease Boil Wash",
        "value": "Caustic soda chemical wash"
      },
      {
        "label": "Suction Power",
        "value": "Restored up to +40%"
      },
      {
        "label": "Blower Cleaning",
        "value": "Degreased & balanced"
      }
    ]
  },
  {
    "id": "home-pigeon",
    "name": "Balcony Pigeon Net Installation",
    "code": "HOM-NET",
    "category": "Home Installations",
    "subcategory": "Book a consultation",
    "description": "Robust HDPE nylon safety nets, stainless steel anchor hooks, and pigeon bird-proofing layout grids for any balcony size.",
    "iconName": "Shield",
    "duration": "3 hours",
    "rating": "4.8 ★",
    "price": 1200,
    "warranty": "3 Year Warranty",
    "imageUrl": "/images/services/balcony-pigeon-net-installation-greater-noida.webp",
    "specifications": [
      {
        "label": "Net Mesh",
        "value": "HDPE UV Stabilized Nylon"
      },
      {
        "label": "Hook Anchors",
        "value": "Stainless steel 304"
      },
      {
        "label": "Warranty Scope",
        "value": "3 Years full coverage"
      }
    ]
  },
  {
    "id": "home-plumber",
    "name": "Doorstep Plumbing Utilities",
    "code": "HOM-PLM",
    "category": "Home Installations",
    "subcategory": "Book a consultation",
    "description": "Faucet leak repair, sink pipe blockages, washbasin installations, and toilet flush valve checkups.",
    "iconName": "Wrench",
    "duration": "1 hour",
    "rating": "4.8 ★",
    "price": 199,
    "warranty": "15 Days Warranty",
    "imageUrl": "/images/services/plumbing-services-greater-noida.webp",
    "specifications": [
      {
        "label": "Pipe Sealants",
        "value": "Teflon & anaerobic paste"
      },
      {
        "label": "Fitting Grade",
        "value": "ASTM UPVC / CPVC"
      },
      {
        "label": "Flow Pressure",
        "value": "Up to 8 Bar"
      }
    ]
  },
  {
    "id": "home-carpenter",
    "name": "Carpentry Adjustments & Repairs",
    "code": "HOM-CRP",
    "category": "Home Installations",
    "subcategory": "Book a consultation",
    "description": "Replacing door locks, drawer slider fittings, kitchen cabinet hinge realignments, and minor wood fixes.",
    "iconName": "Hammer",
    "duration": "1.5 hours",
    "rating": "4.8 ★",
    "price": 249,
    "warranty": "15 Days Warranty",
    "imageUrl": "/images/services/carpentry-work-gaur-city.webp",
    "specifications": [
      {
        "label": "SS Hinge Check",
        "value": "Soft-close checked"
      },
      {
        "label": "Cutting Accuracy",
        "value": "Under ±0.5 mm"
      },
      {
        "label": "Polish Touch",
        "value": "Included for repairs"
      }
    ]
  },
  {
    "id": "home-ceiling",
    "name": "Gypsum False Ceiling Service",
    "code": "HOM-CLG",
    "category": "Home Installations",
    "subcategory": "Book a consultation",
    "description": "Designing false ceilings, G.I. metallic support grids, gypsum paneling, cove light fittings, and finishing coat.",
    "iconName": "Layout",
    "duration": "2–3 Days",
    "rating": "4.8 ★",
    "price": 4999,
    "warranty": "5 Year Warranty",
    "imageUrl": "/images/services/gypsum-false-ceiling-noida-extension.webp",
    "specifications": [
      {
        "label": "Gypsum Board",
        "value": "Saint-Gobain Gyproc"
      },
      {
        "label": "Metal Grid Frame",
        "value": "Galvanized iron"
      },
      {
        "label": "Fire Rating",
        "value": "Class 0 certified"
      }
    ]
  }
];
