export const SERVICE_AREA_OPTIONS = [
  'गौर सिटी 1 (Gaur City 1)',
  'गौर सिटी 2 (Gaur City 2)',
  'एक मूर्ति (Ek Murti)',
  'चार मूर्ति (Char Murti)',
  'क्रॉसिंग रिपब्लिक (Crossing Republik)',
  'ग्रेटर नोएडा वेस्ट (Greater Noida West)',
  'नोएडा एक्सटेंशन (Noida Extension)',
  'इंदिरापुरम (Indirapuram)',
  'सिद्धार्थ विहार (Siddharth Vihar)',
  'नोएडा सेक्टर 62 (Noida Sector 62)',
  'ग़ाज़ियाबाद (Ghaziabad)',
] as const;

export const EXTENDED_SERVICE_AREAS = [
  'सूरजपुर (Surajpur)',
  'परी चौक (Pari Chowk)',
  'अल्फा 1 (Alpha 1)',
  'अल्फा 2 (Alpha 2)',
  'बीटा 1 (Beta 1)',
  'बीटा 2 (Beta 2)',
  'गामा 1 (Gamma 1)',
  'गामा 2 (Gamma 2)',
  'डेल्टा 1 (Delta 1)',
  'डेल्टा 2 (Delta 2)',
  'डेल्टा 3 (Delta 3)',
  'थीटा (Theta)',
  'ज़ेटा (Zeta)',
  'ईटा (Eta)',
  'ओमिक्रॉन (Omicron)',
  'ची / फी (Chi / Phi)',
  'नॉलेज पार्क (Knowledge Park)',
  'कासना (Kasna)',
  'इको विलेज 1 (Eco Village 1)',
  'इको विलेज 2 (Eco Village 2)',
  'इको विलेज 3 (Eco Village 3)',
  'पंचशील ग्रीन्स (Panchsheel Greens)',
  'टेकज़ोन 4 (Techzone 4)',
  'सेक्टर 1 (Sector 1, Greater Noida West)',
  'सेक्टर 2 (Sector 2, Greater Noida West)',
  'सेक्टर 3 (Sector 3, Greater Noida West)',
  'सेक्टर 4 (Sector 4, Greater Noida West)',
  'सेक्टर 10 (Sector 10, Greater Noida West)',
  'सेक्टर 12 (Sector 12, Greater Noida West)',
  'सेक्टर 16B (Sector 16B, Ajnara / RG Luxury)',
  'सेक्टर 16C (Sector 16C, Gaur City 2)',
  'नॉलेज पार्क 5 / तिलपता (Knowledge Park 5 / Tilpata)',
  'बिसरख (Bisrakh)',
  'जलपुरा (Jalpura)',
  'ऐमनाबाद (Aimnabad)',
  'पटवारी (Patwari)',
  'वैदपुरा (Vaidpura)',
  'सैनी (Saini)',
  'हैबतपुर (Haibatpur)',
  'इथैरा (Ithaira)',
  'चिपियाना बुज़ुर्ग (Chipiyana Buzurg)',
  'शाहबेरी (Shahberi)',
  'इकोटेक 3 (Ecotech 3)',
  'मिलक लच्छी (Milak Lachchhi)',
  'अच्छेजा (Achheja)',
  'भनौता (Bhanauta)',
  'नोएडा सेक्टर 18 (Noida Sector 18)',
  'नोएडा सेक्टर 63 (Noida Sector 63)',
  'नोएडा सेक्टर 75 (Noida Sector 75)',
  'नोएडा सेक्टर 76 (Noida Sector 76)',
  'नोएडा सेक्टर 78 (Noida Sector 78)',
  'नोएडा सेक्टर 120 (Noida Sector 120)',
  'नोएडा सेक्टर 121 (Noida Sector 121)',
  'नोएडा सेक्टर 137 (Noida Sector 137)',
  'नोएडा सेक्टर 150 (Noida Sector 150)',
] as const;

export const ALL_SEARCHABLE_AREAS: readonly string[] = [
  ...SERVICE_AREA_OPTIONS,
  ...EXTENDED_SERVICE_AREAS,
];

export const OTHER_QUALIFICATION_OPTION = 'अन्य टेक्निकल कोर्स (Other Technical Course)';

export const QUALIFICATION_OPTIONS = [
  '10वीं पास (10th)',
  '12वीं पास (12th)',
  'ITI (Electrical / AC / HVAC / Electronic)',
  'डिप्लोमा / पॉलिटेक्निक (Diploma)',
  'B.Tech / B.E.',
  OTHER_QUALIFICATION_OPTION,
] as const;

export const TECHNICIAN_SERVICES_CHECKLIST = [
  { id: 'ac-service-repair', label: 'AC सर्विस / रिपेयर / इंस्टॉलेशन' },
  { id: 'ac-gas-charging', label: 'AC गैस चार्जिंग (R32 / R22 / R410A)' },
  { id: 'electrician', label: 'इलेक्ट्रिशियन (वायरिंग / MCB / स्विचबोर्ड / इन्वर्टर)' },
  { id: 'ro-service', label: 'RO वॉटर प्यूरीफायर सर्विस / रिपेयर' },
  { id: 'geyser', label: 'गीज़र रिपेयर / सर्विस / इंस्टॉलेशन' },
  { id: 'washing-machine', label: 'वॉशिंग मशीन रिपेयर / सर्विस' },
  { id: 'refrigerator', label: 'फ्रिज (रेफ्रिजरेटर) रिपेयर / गैस चार्जिंग' },
  { id: 'chimney', label: 'किचन चिमनी रिपेयर / डीप क्लीनिंग' },
  { id: 'microwave', label: 'माइक्रोवेव ओवन रिपेयर' },
  { id: 'fan-light', label: 'पंखा (Basic / BLDC) / लाइट / झूमर' },
  { id: 'pigeon-net', label: 'कबूतर जाली (Balcony Pigeon Net)' },
  { id: 'plumbing', label: 'प्लंबिंग (Plumbing Utilities)' },
  { id: 'carpentry', label: 'कारपेंट्री (Carpentry Repairs)' },
  { id: 'false-ceiling', label: 'फॉल्स सीलिंग / जिप्सम (Gypsum Ceiling)' },
] as const;

/** Split stored area string / array into clean deduplicated individual area tags */
export function getTechnicianAreas(areaString?: string, areasArray?: string[]): string[] {
  const sourceItems: string[] = [];

  if (Array.isArray(areasArray) && areasArray.length > 0) {
    for (const entry of areasArray) {
      if (typeof entry === 'string') {
        sourceItems.push(...entry.split(','));
      }
    }
  } else if (areaString) {
    sourceItems.push(...areaString.split(','));
  }

  const seen = new Set<string>();
  const result: string[] = [];

  for (const raw of sourceItems) {
    const cleaned = raw.trim();
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(cleaned);
    }
  }

  return result;
}

/** Split stored comma-separated area text or array into preset ticks and separate custom tags */
export function parseStoredAreas(
  areaString?: string,
  areasArray?: string[]
): { selected: string[]; customAreas: string[]; custom: string } {
  const presetMap = new Map<string, string>(
    SERVICE_AREA_OPTIONS.map((item) => [item.toLowerCase(), item])
  );
  const rawList = getTechnicianAreas(areaString, areasArray);

  const selected: string[] = [];
  const customAreas: string[] = [];

  for (const item of rawList) {
    const canonicalPreset = presetMap.get(item.toLowerCase());
    if (canonicalPreset) {
      if (!selected.includes(canonicalPreset)) selected.push(canonicalPreset);
    } else {
      customAreas.push(item);
    }
  }

  return { selected, customAreas, custom: customAreas.join(', ') };
}

/** Split a stored qualification string back into select value + optional custom detail */
export function parseStoredQualification(
  qual?: string,
  qualOther?: string
): { qualification: string; qualificationOther: string } {
  if (!qual) return { qualification: '', qualificationOther: '' };
  if (qual.startsWith(OTHER_QUALIFICATION_OPTION)) {
    const suffix = qual.replace(OTHER_QUALIFICATION_OPTION, '').replace(/^[\s—-]+/, '').trim();
    return {
      qualification: OTHER_QUALIFICATION_OPTION,
      qualificationOther: qualOther || suffix,
    };
  }
  const match = (QUALIFICATION_OPTIONS as readonly string[]).includes(qual);
  if (match) {
    return { qualification: qual, qualificationOther: '' };
  }
  return {
    qualification: OTHER_QUALIFICATION_OPTION,
    qualificationOther: qualOther || qual,
  };
}
