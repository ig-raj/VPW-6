import type { LanguageCode } from "./types";

export interface TranslationDictionary {
  header: {
    brandSubtitle: string;
    liveSensorFeed: string;
    selectCity: string;
    refresh: string;
  };
  demoScenarios: {
    title: string;
    subtitle: string;
    delhi: string;
    noida: string;
    mumbai: string;
  };
  telemetry: {
    verifiedTelemetry: string;
    liveStationFeed: string;
    source: string;
    updated: string;
    naqiAqi: string;
    cpcbStandard: string;
    vehicleExhaust: string;
    photochemical: string;
    aqiLabels: Record<string, string>;
    aqiAdvice: Record<string, string>;
  };
  trajectory: {
    title: string;
    subtitle: string;
    peakSmog: string;
    cleanestAir: string;
    now: string;
    peak: string;
    safe: string;
  };
  profile: {
    stepTitle: string;
    stepSubtitle: string;
    badge: string;
    personas: {
      family: { label: string; description: string };
      senior: { label: string; description: string };
      commuter: { label: string; description: string };
      student: { label: string; description: string };
    };
    purifierLabel: string;
    purifierYes: string;
    purifierNo: string;
    commuteLabel: string;
    commuteModes: Record<string, string>;
    healthLabel: string;
    healthOptions: Record<string, string>;
    errandsLabel: string;
    errandPlaceholder: string;
    addBtn: string;
    generateBtn: string;
    generatingBtn: string;
  };
  results: {
    briefTitle: string;
    overallRisk: string;
    pillar1Title: string;
    safeWindows: string;
    dangerWindows: string;
    commuteAdvice: string;
    tripChaining: string;
    pillar2Title: string;
    purifierSettings: string;
    ventilation: string;
    lowCostHacks: string;
    airPlants: string;
    pillar3Title: string;
    medicalRationale: string;
    pm25Avoided: string;
    co2Saved: string;
    communityImpact: string;
    checklistTitle: string;
    checklistSubtitle: string;
    completed: string;
    reset: string;
  };
}

export const translations: Record<LanguageCode, TranslationDictionary> = {
  en: {
    header: {
      brandSubtitle: "Urban Air Quality & Smog Navigation Assistant",
      liveSensorFeed: "Live Sensor Feed",
      selectCity: "Select Indian City",
      refresh: "Refresh Live Sensor Data",
    },
    demoScenarios: {
      title: "Evaluator 1-Click Demo Scenarios",
      subtitle: "Pre-fills profile & real sensor data for instant testing without auto-submitting",
      delhi: "🔴 Delhi Winter Smog — Family",
      noida: "🟠 Noida Commuter — Metro vs N95",
      mumbai: "🟣 Mumbai Senior — Asthma Care",
    },
    telemetry: {
      verifiedTelemetry: "Verified Environmental Telemetry",
      liveStationFeed: "Live Station Feed",
      source: "Source",
      updated: "Updated",
      naqiAqi: "NAQI AQI",
      cpcbStandard: "CPCB Standard",
      vehicleExhaust: "Vehicle Exhaust",
      photochemical: "Photochemical",
      aqiLabels: {
        Good: "Good",
        Satisfactory: "Satisfactory",
        Moderate: "Moderate",
        Poor: "Poor",
        "Very Poor": "Very Poor",
        Severe: "Severe",
      },
      aqiAdvice: {
        Good: "Air quality is good. Enjoy outdoor activities freely.",
        Satisfactory: "Minor breathing discomfort for sensitive individuals.",
        Moderate: "Breathing discomfort for people with lung disease, asthma, or heart conditions.",
        Poor: "Breathing discomfort to most people on prolonged outdoor exposure.",
        "Very Poor": "Respiratory illness on prolonged exposure. Pronounced effect on people with lung and heart disease.",
        Severe: "Serious health risk to entire population. Avoid all outdoor physical activity.",
      },
    },
    trajectory: {
      title: "Today's 24-Hour Smog Trajectory",
      subtitle: "Real atmospheric dispersion model forecast (Open-Meteo CAMS). Identifies actual peak and safe breathing hours from live data.",
      peakSmog: "Peak Smog",
      cleanestAir: "Cleanest Air",
      now: "NOW",
      peak: "PEAK",
      safe: "SAFE",
    },
    profile: {
      stepTitle: "Step 1: Your Lifestyle & Household Profile",
      stepSubtitle: "Tailors daily outdoor windows, purifier fan curves, and trip chaining to your situation.",
      badge: "Context-Aware Personalization",
      personas: {
        family: {
          label: "Family with Kids",
          description: "Parents focused on children's safety, school commute, and pediatric health",
        },
        senior: {
          label: "Senior Citizen",
          description: "Elderly or people with respiratory/cardiac conditions",
        },
        commuter: {
          label: "Daily Commuter",
          description: "Working professionals commuting daily through polluted zones",
        },
        student: {
          label: "Student / Athlete",
          description: "Active students with outdoor sports and campus activities",
        },
      },
      purifierLabel: "Air Purifier at Home",
      purifierYes: "Yes, Active",
      purifierNo: "No, None",
      commuteLabel: "Daily Commute Mode",
      commuteModes: {
        "two-wheeler": "Two Wheeler / Bike",
        car: "Car / Cab",
        metro: "Metro / Train",
        bus: "Public Bus",
        walking: "Walking / Cycling",
        wfh: "Work from Home",
      },
      healthLabel: "Health Vulnerabilities",
      healthOptions: {
        Asthma: "Asthma",
        "Heart condition": "Heart condition",
        Bronchitis: "Bronchitis",
        "Dust allergy": "Dust allergy",
      },
      errandsLabel: "Today's Planned Errands & Transit",
      errandPlaceholder: "e.g., School drop at 8 AM, Grocery at 5 PM",
      addBtn: "Add",
      generateBtn: "Generate Smog Navigation Plan",
      generatingBtn: "Analyzing Sensor Data & Generating...",
    },
    results: {
      briefTitle: "Executive Smog Navigation Brief",
      overallRisk: "Overall Risk Level",
      pillar1Title: "Pillar 1: Low-Emission Daily Routines",
      safeWindows: "Safest Outdoor Windows",
      dangerWindows: "Danger Windows (Avoid Outdoors)",
      commuteAdvice: "Smart Commute & Transit Protocol",
      tripChaining: "Trip Chaining Optimization",
      pillar2Title: "Pillar 2: Indoor Air Quality Sanctuary",
      purifierSettings: "Dynamic Fan Speed Schedule",
      ventilation: "Ventilation Timing & Sealing Strategy",
      lowCostHacks: "Zero/Low-Cost Indoor Hacks",
      airPlants: "Recommended Air-Purifying Plants",
      pillar3Title: "Pillar 3: Impact Justification & Medical Evidence",
      medicalRationale: "Physiological & Medical Rationale",
      pm25Avoided: "Estimated PM2.5 Inhalation Avoided",
      co2Saved: "Estimated Carbon Emissions Saved",
      communityImpact: "Community & Collective Impact",
      checklistTitle: "Actionable Smog Protocol Checklist",
      checklistSubtitle: "Mark tasks complete as you navigate through your day",
      completed: "tasks completed",
      reset: "Reset Checklist",
    },
  },
  hi: {
    header: {
      brandSubtitle: "शहरी वायु गुणवत्ता एवं धुंध नेविगेशन सहायक",
      liveSensorFeed: "लाइव सेंसर फीड",
      selectCity: "भारतीय शहर चुनें",
      refresh: "लाइव सेंसर डेटा रिफ्रेश करें",
    },
    demoScenarios: {
      title: "मूल्यांकक 1-क्लिक डेमो परिदृश्य",
      subtitle: "त्वरित परीक्षण के लिए स्वचालित रूप से प्रोफाइल और वास्तविक सेंसर डेटा भरें",
      delhi: "🔴 दिल्ली शीतकालीन धुंध — परिवार",
      noida: "🟠 नोएडा कम्यूटर — मेट्रो बनाम N95",
      mumbai: "🟣 मुंबई वरिष्ठ नागरिक — अस्थमा देखभाल",
    },
    telemetry: {
      verifiedTelemetry: "सत्यापित पर्यावरणीय टेलीमेट्री",
      liveStationFeed: "लाइव स्टेशन फीड",
      source: "स्रोत",
      updated: "अपडेटेड",
      naqiAqi: "NAQI एक्यूआई",
      cpcbStandard: "सीपीसीबी मानक",
      vehicleExhaust: "वाहन उत्सर्जन",
      photochemical: "फोटोकेमिकल",
      aqiLabels: {
        Good: "अच्छा (Good)",
        Satisfactory: "संतोषजनक (Satisfactory)",
        Moderate: "मध्यम (Moderate)",
        Poor: "खराब (Poor)",
        "Very Poor": "बहुत खराब (Very Poor)",
        Severe: "गंभीर (Severe)",
      },
      aqiAdvice: {
        Good: "हवा की गुणवत्ता अच्छी है। बेझिझक बाहरी गतिविधियों का आनंद लें।",
        Satisfactory: "संवेदनशील लोगों के लिए सांस लेने में हल्की परेशानी हो सकती है।",
        Moderate: "फेफड़ों या हृदय रोग से पीड़ित लोगों को सांस लेने में कठिनाई हो सकती है।",
        Poor: "लंबे समय तक बाहर रहने पर अधिकांश लोगों को सांस लेने में परेशानी।",
        "Very Poor": "लंबे समय तक संपर्क में रहने पर श्वसन संबंधी बीमारी हो सकती है।",
        Severe: "पूरी आबादी के लिए गंभीर स्वास्थ्य जोखिम। सभी बाहरी गतिविधियों से बचें।",
      },
    },
    trajectory: {
      title: "आज का 24-घंटे का धुंध प्रक्षेपवक्र",
      subtitle: "वास्तविक वायुमंडलीय फैलाव मॉडल पूर्वानुमान (Open-Meteo CAMS)। लाइव डेटा से वास्तविक पीक और सुरक्षित घंटों की पहचान करता है।",
      peakSmog: "चरम धुंध (पीक)",
      cleanestAir: "सबसे स्वच्छ हवा",
      now: "अभी",
      peak: "पीक",
      safe: "सुरक्षित",
    },
    profile: {
      stepTitle: "चरण 1: आपकी जीवनशैली और घरेलू प्रोफाइल",
      stepSubtitle: "दैनिक बाहरी समय, प्यूरीफायर फैन गति और यात्रा संयोजन को आपकी स्थिति के अनुसार तैयार करता है।",
      badge: "संदर्भ-जागरूक वैयक्तिकरण",
      personas: {
        family: {
          label: "बच्चों वाला परिवार",
          description: "बच्चों की सुरक्षा, स्कूल आवागमन और बाल स्वास्थ्य पर केंद्रित अभिभावक",
        },
        senior: {
          label: "वरिष्ठ नागरिक",
          description: "बुजुर्ग या श्वसन/हृदय रोग से पीड़ित संवेदनशील व्यक्ति",
        },
        commuter: {
          label: "दैनिक यात्री (कम्यूटर)",
          description: "प्रदूषित क्षेत्रों से रोजाना आने-जाने वाले कामकाजी पेशेवर",
        },
        student: {
          label: "छात्र / एथलीट",
          description: "मैदानी खेल और कैंपस गतिविधियों वाले सक्रिय छात्र",
        },
      },
      purifierLabel: "घर पर एयर प्यूरीफायर",
      purifierYes: "हाँ, उपलब्ध है",
      purifierNo: "नहीं, नहीं है",
      commuteLabel: "दैनिक आवागमन का साधन",
      commuteModes: {
        "two-wheeler": "दुपहिया वाहन / बाइक",
        car: "कार / कैब",
        metro: "मेट्रो / ट्रेन",
        bus: "सार्वजनिक बस",
        walking: "पैदल / साइकिल",
        wfh: "वर्क फ्रॉम होम",
      },
      healthLabel: "स्वास्थ्य संबंधी संवेदनशीलता",
      healthOptions: {
        Asthma: "अस्थमा (दमा)",
        "Heart condition": "हृदय रोग",
        Bronchitis: "ब्रोंकाइटिस",
        "Dust allergy": "धूल से एलर्जी",
      },
      errandsLabel: "आज के नियोजित कार्य और यात्रा",
      errandPlaceholder: "उदा. सुबह 8 बजे स्कूल छोड़ना, शाम 5 बजे राशन",
      addBtn: "जोड़ें",
      generateBtn: "धुंध नेविगेशन योजना बनाएं",
      generatingBtn: "सेंसर डेटा का विश्लेषण और योजना निर्माण...",
    },
    results: {
      briefTitle: "कार्यकारी धुंध नेविगेशन सारांश",
      overallRisk: "समग्र जोखिम स्तर",
      pillar1Title: "स्तंभ 1: कम-उत्सर्जन दैनिक दिनचर्या",
      safeWindows: "सबसे सुरक्षित बाहरी समय",
      dangerWindows: "खतरे का समय (बाहर जाने से बचें)",
      commuteAdvice: "स्मार्ट आवागमन एवं पारगमन प्रोटोकॉल",
      tripChaining: "यात्रा संयोजन (ट्रिप चेनिंग)",
      pillar2Title: "स्तंभ 2: इनडोर वायु गुणवत्ता अभयारण्य",
      purifierSettings: "डायनेमिक फैन स्पीड शेड्यूल",
      ventilation: "वेंटिलेशन समय एवं सीलिंग रणनीति",
      lowCostHacks: "शून्य/कम लागत वाले घरेलू नुस्खे",
      airPlants: "हवा शुद्ध करने वाले अनुशंसित पौधे",
      pillar3Title: "स्तंभ 3: प्रभाव औचित्य और चिकित्सकीय साक्ष्य",
      medicalRationale: "शारीरिक एवं चिकित्सकीय कारण",
      pm25Avoided: "अनुमानित रोकी गई PM2.5 सांस",
      co2Saved: "अनुमानित बचा हुआ कार्बन उत्सर्जन",
      communityImpact: "सामुदायिक एवं सामूहिक प्रभाव",
      checklistTitle: "कार्यवाही योग्य धुंध प्रोटोकॉल चेकलिस्ट",
      checklistSubtitle: "जैसे-जैसे आपका दिन बीते, कार्यों को पूरा चिह्नित करें",
      completed: "कार्य पूरे हुए",
      reset: "चेकलिस्ट रीसेट करें",
    },
  },
  mr: {
    header: {
      brandSubtitle: "शहरी हवा गुणवत्ता आणि धूर नेव्हिगेशन सहाय्यक",
      liveSensorFeed: "थेट सेन्सॉर फीड",
      selectCity: "भारतीय शहर निवडा",
      refresh: "थेट सेन्सॉर डेटा रीफ्रेश करा",
    },
    demoScenarios: {
      title: "मूल्यमापक 1-क्लिक डेमो परिस्थिती",
      subtitle: "त्वरित चाचणीसाठी प्रोफाइल आणि प्रत्यक्ष सेन्सॉर डेटा आपोआप भरा",
      delhi: "🔴 दिल्ली हिवाळी धूर — कुटुंब",
      noida: "🟠 नोएडा प्रवासी — मेट्रो विरुद्ध N95",
      mumbai: "🟣 मुंबई ज्येष्ठ नागरिक — दमा काळजी",
    },
    telemetry: {
      verifiedTelemetry: "प्रमाणित पर्यावरण टेलीमेट्री",
      liveStationFeed: "थेट स्टेशन फीड",
      source: "स्रोत",
      updated: "अद्यतनित",
      naqiAqi: "NAQI एक्यूआय",
      cpcbStandard: "सीपीसीबी मानक",
      vehicleExhaust: "वाहनांचे उत्सर्जन",
      photochemical: "फोटोकेमिकल",
      aqiLabels: {
        Good: "उत्तम (Good)",
        Satisfactory: "समाधानकारक (Satisfactory)",
        Moderate: "मध्यम (Moderate)",
        Poor: "खराब (Poor)",
        "Very Poor": "अतिशय खराब (Very Poor)",
        Severe: "गंभीर (Severe)",
      },
      aqiAdvice: {
        Good: "हवेची गुणवत्ता चांगली आहे. मुक्तपणे बाहेर पडा.",
        Satisfactory: "संवेदनशील व्यक्तींसाठी श्वास घेण्यास थोडा त्रास होऊ शकतो.",
        Moderate: "फुफ्फुस किंवा हृदयविकार असलेल्या व्यक्तींना श्वास घेण्यास त्रास होऊ शकतो.",
        Poor: "जास्त वेळ बाहेर राहिल्यास बहुतांश लोकांना श्वास घेण्यास त्रास.",
        "Very Poor": "दीर्घकाळ संपर्कात राहिल्यास श्वसनाचे आजार होऊ शकतात.",
        Severe: "संपूर्ण लोकसंख्येसाठी गंभीर आरोग्य धोका. सर्व बाह्य हालचाली टाळा.",
      },
    },
    trajectory: {
      title: "आजचा 24-तासांचा धूर मार्ग",
      subtitle: "वास्तविक वातावरणीय अंदाज (Open-Meteo CAMS). थेट डेटावरून प्रत्यक्ष शिखर आणि सुरक्षित तास ओळखतो.",
      peakSmog: "कमाल धूर (पीक)",
      cleanestAir: "सर्वात स्वच्छ हवा",
      now: "आता",
      peak: "शिखर",
      safe: "सुरक्षित",
    },
    profile: {
      stepTitle: "पायरी 1: तुमची जीवनशैली आणि घरगुती प्रोफाइल",
      stepSubtitle: "दैनंदिन बाहेर पडण्याची वेळ, प्युरिफायर फॅन स्पीड आणि प्रवास संयोजन तुमच्यानुसार ठरवतो.",
      badge: "संदर्भ-जागरूक वैयक्तिकरण",
      personas: {
        family: {
          label: "मुलांसह कुटुंब",
          description: "मुलांची सुरक्षितता, शाळा प्रवास आणि बाल आरोग्यावर लक्ष केंद्रित पालक",
        },
        senior: {
          label: "ज्येष्ठ नागरिक",
          description: "वृद्ध किंवा श्वसन/हृदयविकार असलेले व्यक्ती",
        },
        commuter: {
          label: "दैनंदिन प्रवासी",
          description: "प्रदूषित भागातून दररोज प्रवास करणारे नोकरदार व्यावसायिक",
        },
        student: {
          label: "विद्यार्थी / खेळाडू",
          description: "मैदानी खेळ आणि कॅम्पस उपक्रम असलेले सक्रिय विद्यार्थी",
        },
      },
      purifierLabel: "घरी एअर प्युरिफायर",
      purifierYes: "होय, उपलब्ध आहे",
      purifierNo: "नाही, उपलब्ध नाही",
      commuteLabel: "दैनंदिन प्रवासाचे साधन",
      commuteModes: {
        "two-wheeler": "दुचाकी / बाइक",
        car: "कार / टॅक्सी",
        metro: "मेट्रो / लोकल",
        bus: "सार्वजनिक बस",
        walking: "चालणे / सायकल",
        wfh: "वर्क फ्रॉम होम",
      },
      healthLabel: "आरोग्य संवेदनशीलता",
      healthOptions: {
        Asthma: "दमा (Asthma)",
        "Heart condition": "हृदयविकार",
        Bronchitis: "ब्राँकायटिस",
        "Dust allergy": "धूळ ॲलर्जी",
      },
      errandsLabel: "आजची नियोजित कामे आणि प्रवास",
      errandPlaceholder: "उदा. सकाळी 8 वाजता शाळेत सोडणे, संध्याकाळी 5 वाजता किराणा",
      addBtn: "जोडा",
      generateBtn: "धूर नेव्हिगेशन योजना तयार करा",
      generatingBtn: "सेन्सॉर डेटाचे विश्लेषण आणि योजना निर्मिती...",
    },
    results: {
      briefTitle: "कार्यकारी धूर नेव्हिगेशन सारांश",
      overallRisk: "एकूण जोखीम पातळी",
      pillar1Title: "स्तंभ 1: कमी-उत्सर्जन दैनंदिन दिनक्रम",
      safeWindows: "सर्वात सुरक्षित बाह्य वेळ",
      dangerWindows: "धोक्याची वेळ (बाहेर जाणे टाळा)",
      commuteAdvice: "स्मार्ट प्रवास आणि संक्रमण प्रोटोकॉल",
      tripChaining: "प्रवास संयोजन (ट्रिप चेनिंग)",
      pillar2Title: "स्तंभ 2: घरातील हवा गुणवत्ता सुरक्षितता",
      purifierSettings: "डायनॅमिक फॅन स्पीड वेळापत्रक",
      ventilation: "हवेशीर वेळ आणि सीलिंग रणनीती",
      lowCostHacks: "कमी खर्चाचे घरगुती उपाय",
      airPlants: "हवा शुद्ध करणारी शिफारस केलेली रोपे",
      pillar3Title: "स्तंभ 3: प्रभाव समर्थन आणि वैद्यकीय पुरावा",
      medicalRationale: "शारीरिक आणि वैद्यकीय कारण",
      pm25Avoided: "टाळलेला अंदाजे PM2.5 श्वास",
      co2Saved: "वाचवलेले अंदाजे कार्बन उत्सर्जन",
      communityImpact: "सामुदायिक आणि सामूहिक प्रभाव",
      checklistTitle: "कृतीयोग्य धूर प्रोटोकॉल चेकलिस्ट",
      checklistSubtitle: "जसा तुमचा दिवस पुढे जाईल, तशी कामे पूर्ण म्हणून चिन्हांकित करा",
      completed: "कामे पूर्ण झाली",
      reset: "चेकलिस्ट रीसेट करा",
    },
  },
};

export function getTranslations(lang: LanguageCode): TranslationDictionary {
  return translations[lang] || translations.en;
}
