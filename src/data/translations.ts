import { EducationLevel, Language, LocalizedText, SkillId, WorkType } from '../types';

export const LANGUAGE_LABELS: Record<Language, { native: string; english: string; speechCode: string }> = {
  en: { native: 'English', english: 'English', speechCode: 'en-IN' },
  te: { native: 'తెలుగు', english: 'Telugu', speechCode: 'te-IN' },
  hi: { native: 'हिन्दी', english: 'Hindi', speechCode: 'hi-IN' },
};

export const SKILL_LABELS: Record<SkillId, LocalizedText> = {
  'spoken-english': {
    en: 'Spoken English',
    te: 'స్పోకెన్ ఇంగ్లీష్',
    hi: 'स्पोकन इंग्लिश',
  },
  'digital-literacy': {
    en: 'Digital Literacy & UPI',
    te: 'డిజిటల్ అక్షరాస్యత & UPI',
    hi: 'डिजिटल साक्षरता और UPI',
  },
  'basic-computer': {
    en: 'Basic Computer Skills',
    te: 'ప్రాథమిక కంప్యూటర్ నైపుణ్యాలు',
    hi: 'बुनियादी कंप्यूटर कौशल',
  },
  communication: {
    en: 'Professional Communication',
    te: 'వృత్తిపరమైన కమ్యూనికేషన్',
    hi: 'व्यावसायिक संवाद कौशल',
  },
  'digital-marketing': {
    en: 'Digital Marketing',
    te: 'డిజిటల్ మార్కెటింగ్',
    hi: 'डिजिटल मार्केटिंग',
  },
  'customer-support': {
    en: 'Customer Support',
    te: 'కస్టమర్ సపోర్ట్',
    hi: 'कस्टमर सपोर्ट',
  },
  'data-entry': {
    en: 'Data Entry & Accuracy',
    te: 'డేటా ఎంట్రీ & ఖచ్చితత్వం',
    hi: 'डेटा एंट्री और सटीकता',
  },
  'online-tutoring': {
    en: 'Online Teaching & Tutoring',
    te: 'ఆన్‌లైన్ బోధన',
    hi: 'ऑनलाइन शिक्षण',
  },
  'whatsapp-business': {
    en: 'WhatsApp Catalog & Selling',
    te: 'వాట్సాప్ బిజినెస్ విక్రయాలు',
    hi: 'व्हाट्सएप बिजनेस बिक्री',
  },
  'spreadsheet-basics': {
    en: 'Spreadsheets & Records',
    te: 'స్ప్రెడ్‌షీట్ & రికార్డులు',
    hi: 'स्प्रेडशीट और रिकॉर्ड',
  },
};

export const EDUCATION_LABELS: Record<EducationLevel, LocalizedText> = {
  '10th-pass': {
    en: '10th Pass (SSC)',
    te: '10వ తరగతి ఉత్తీర్ణత',
    hi: '10वीं पास',
  },
  '12th-pass': {
    en: '12th Pass / Intermediate',
    te: '12వ తరగతి / ఇంటర్మీడియట్',
    hi: '12वीं पास / इंटरमीडिएट',
  },
  diploma: {
    en: 'Diploma / ITI / Certificate',
    te: 'డిప్లొమా / సర్టిఫికేట్',
    hi: 'डिप्लोमा / सर्टिफिकेट',
  },
  graduate: {
    en: 'Graduate (B.A / B.Com / B.Sc / B.Tech)',
    te: 'డిగ్రీ (గ్రాడ్యుయేట్)',
    hi: 'स्नातक (ग्रेजुएट)',
  },
  postgraduate: {
    en: 'Postgraduate (M.A / M.Com / MBA)',
    te: 'పోస్ట్ గ్రాడ్యుయేట్',
    hi: 'स्नातकोत्तर (पोस्ट ग्रेजुएट)',
  },
};

export const WORK_TYPE_LABELS: Record<WorkType, LocalizedText> = {
  'work-from-home': {
    en: 'Work from Home',
    te: 'ఇంటి నుండి పని',
    hi: 'घर से काम (WFH)',
  },
  'part-time': {
    en: 'Part-Time',
    te: 'పార్ట్-టైమ్',
    hi: 'पार्ट-टाइम',
  },
  flexible: {
    en: 'Flexible Hours',
    te: 'సౌకర్యవంతమైన సమయం',
    hi: 'लचीला समय',
  },
  'full-time': {
    en: 'Full-Time',
    te: 'ఫుల్-టైమ్',
    hi: 'फुल-टाइम',
  },
};

export const UI_TEXT = {
  nav: {
    home: { en: 'Home', te: 'హోమ్', hi: 'होम' },
    voice: { en: 'Voice Assistant', te: 'వాయిస్ సహాయకి', hi: 'वॉइस सहायक' },
    learn: { en: 'Learn Skills', te: 'నైపుణ్యాలు నేర్చుకోండి', hi: 'कौशल सीखें' },
    jobs: { en: 'Find Jobs', te: 'ఉద్యోగాలు వెతకండి', hi: 'नौकरी खोजें' },
    profile: { en: 'My Profile', te: 'నా ప్రొఫైల్', hi: 'मेरी प्रोफ़ाइल' },
  },
  topbar: {
    primaryAction: {
      en: 'Speak Now',
      te: 'మాట్లాడండి',
      hi: 'बोलकर पूछें',
    },
    languageLabel: {
      en: 'Language',
      te: 'భాష',
      hi: 'भाषा',
    },
  },
  home: {
    kicker: {
      en: 'Skill Development & Career Portal for Women & Mothers',
      te: 'మహిళలు మరియు తల్లుల కోసం నైపుణ్య & ఉద్యోగ వేదిక',
      hi: 'महिलाओं और माताओं के लिए कौशल और रोजगार मंच',
    },
    heroTitle: {
      en: 'Learn at your pace. Work on your terms. Build lasting independence.',
      te: 'మీ వేగంతో నేర్చుకోండి. మీ సౌలభ్యంతో పని చేయండి. ఆర్థిక స్వావలంబన సాధించండి.',
      hi: 'अपनी गति से सीखें। अपनी शर्तों पर काम करें। आत्मनिर्भर बनें।',
    },
    heroSubtitle: {
      en: 'Speak in Telugu, Hindi, or English to explore beginner-friendly digital lessons and match with trusted work-from-home, part-time, and flexible roles.',
      te: 'తెలుగు, హిందీ లేదా ఇంగ్లీషులో మాట్లాడి సులభమైన పాఠాలు నేర్చుకోండి మరియు మీ నైపుణ్యాలకు సరిపోయే ఇంటి నుండి చేసే ఉద్యోగాలను కనుగొనండి.',
      hi: 'तेलुगु, हिंदी या अंग्रेज़ी में बोलकर आसान डिजिटल पाठ सीखें और घर से काम, पार्ट-टाइम व लचीली नौकरियों से जुड़ें।',
    },
    ctaVoice: {
      en: 'Start with Voice Assistant',
      te: 'వాయిస్ సహాయకితో ప్రారంభించండి',
      hi: 'वॉइस सहायक से शुरू करें',
    },
    ctaLearn: {
      en: 'Explore Skill Courses',
      te: 'కోర్సులు చూడండి',
      hi: 'कौशल कोर्स देखें',
    },
    journeyHeading: {
      en: 'Your Path to Financial Independence',
      te: 'ఆర్థిక స్వావలంబన వైపు మీ ప్రయాణం',
      hi: 'आर्थिक आत्मनिर्भरता की ओर आपकी यात्रा',
    },
    journeySteps: [
      {
        step: '01',
        title: { en: 'Learn', te: 'నేర్చుకోండి', hi: 'सीखें' },
        desc: {
          en: 'Short voice-friendly lessons in your language.',
          te: 'మీ భాషలో చిన్న మరియు సులభమైన పాఠాలు.',
          hi: 'अपनी भाषा में छोटे और आसान पाठ।',
        },
        target: 'learn' as const,
      },
      {
        step: '02',
        title: { en: 'Develop Skills', te: 'నైపుణ్యాలు పెంచుకోండి', hi: 'कौशल बढ़ाएं' },
        desc: {
          en: 'Practice Spoken English, computer basics & marketing.',
          te: 'స్పోకెన్ ఇంగ్లీష్, కంప్యూటర్ & మార్కెటింగ్ సాధన.',
          hi: 'स्पोकन इंग्लिश, कंप्यूटर और मार्केटिंग का अभ्यास।',
        },
        target: 'learn' as const,
      },
      {
        step: '03',
        title: { en: 'Find Employment', te: 'ఉద్యోగం పొందండి', hi: 'रोजगार पाएं' },
        desc: {
          en: 'Match with WFH, part-time & flexible openings.',
          te: 'ఇంటి నుండి పని, పార్ట్-టైమ్ ఉద్యోగాలతో మ్యాచింగ్.',
          hi: 'घर से काम और पार्ट-टाइम अवसरों से मिलान।',
        },
        target: 'jobs' as const,
      },
      {
        step: '04',
        title: { en: 'Financial Independence', te: 'ఆర్థిక స్వావలంబన', hi: 'आर्थिक आत्मनिर्भरता' },
        desc: {
          en: 'Earn steady monthly income while managing family time.',
          te: 'కుటుంబంతో పాటు స్థిరమైన నెలవారీ ఆదాయం పొందండి.',
          hi: 'परिवार के साथ-साथ नियमित मासिक आय कमाएं।',
        },
        target: 'profile' as const,
      },
    ],
    stats: {
      lessonsCompleted: { en: 'Lessons Completed', te: 'పూర్తయిన పాఠాలు', hi: 'पूर्ण पाठ' },
      unlockedSkills: { en: 'Verified Skills', te: 'మీ నైపుణ్యాలు', hi: 'आपके कौशल' },
      topMatches: { en: 'Strong Job Matches', te: 'సరిపోయే ఉద్యోగాలు', hi: 'उपयुक्त नौकरियाँ' },
      appliedJobs: { en: 'Applications Sent', te: 'దరఖాస్తులు', hi: 'भेजे गए आवेदन' },
    },
    recommendedSection: {
      en: 'Recommended Next Steps for You',
      te: 'మీ కోసం తదుపరి సిఫార్సులు',
      hi: 'आपके लिए अगले कदम',
    },
    storiesHeading: {
      en: 'Women Building Independence with MomWork',
      te: 'MomWork తో స్వావలంబన సాధించిన మహిళలు',
      hi: 'MomWork के साथ आत्मनिर्भर बनती महिलाएँ',
    },
  },
  voice: {
    title: {
      en: 'Voice & Language Assistant',
      te: 'వాయిస్ మరియు భాషా సహాయకి',
      hi: 'वॉइस और भाषा सहायक',
    },
    subtitle: {
      en: 'Tap the microphone and speak naturally in Telugu, Hindi, or English. Ask for jobs, learning lessons, or help updating your profile.',
      te: 'మైక్రోఫోన్ నొక్కి తెలుగు, హిందీ లేదా ఇంగ్లీషులో మాట్లాడండి. ఉద్యోగాలు, పాఠాలు లేదా ప్రొఫైల్ సహాయం అడగండి.',
      hi: 'माइक्रोफ़ोन दबाएं और तेलुगु, हिंदी या अंग्रेज़ी में बोलें। नौकरियाँ, पाठ या प्रोफ़ाइल के बारे में पूछें।',
    },
    startListening: {
      en: 'Tap to Speak',
      te: 'మాట్లాడటానికి నొక్కండి',
      hi: 'बोलने के लिए दबाएं',
    },
    stopListening: {
      en: 'Stop Listening',
      te: 'ఆపండి',
      hi: 'सुनना बंद करें',
    },
    listeningActive: {
      en: 'Listening now — please speak clearly...',
      te: 'వింటున్నాను — దయచేసి స్పష్టంగా మాట్లాడండి...',
      hi: 'सुन रहे हैं — कृपया स्पष्ट बोलें...',
    },
    recognizedLabel: {
      en: 'Recognized Speech',
      te: 'గుర్తించిన మాటలు',
      hi: 'पहचाना गया वाक्य',
    },
    typeFallbackPlaceholder: {
      en: 'Or type your question here in English, Telugu, or Hindi...',
      te: 'లేదా మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి...',
      hi: 'या अपना प्रश्न यहाँ टाइप करें...',
    },
    sendButton: { en: 'Ask', te: 'అడగండి', hi: 'पूछें' },
    retryButton: { en: 'Retry Microphone', te: 'మళ్ళీ ప్రయత్నించండి', hi: 'माइक फिर से आज़माएं' },
    stopAndSend: {
      en: 'Tap to finish speaking',
      te: 'మాట్లాడటం పూర్తయ్యాక నొక్కండి',
      hi: 'बोलना पूरा होने पर दबाएं',
    },
    readAloud: { en: 'Listen to Reply', te: 'సమాధానం వినండి', hi: 'उत्तर सुनें' },
    stopSpeaking: { en: 'Stop Audio', te: 'ఆడియో ఆపండి', hi: 'ऑडियो रोकें' },
    teluguVoiceFallback: {
      en: 'A native Telugu (te-IN) voice is not available in this browser. Playing via fallback pronunciation.',
      te: 'ఈ బ్రౌజర్‌లో నేరుగా తెలుగు (te-IN) వాయిస్ లేదు — ప్రత్యామ్నాయ వాయిస్ ద్వారా స్పష్టంగా చదువుతున్నాము.',
      hi: 'इस ब्राउज़र में मूल तेलुगु (te-IN) वॉइस उपलब्ध नहीं है। वैकल्पिक उच्चारण से सुनाया जा रहा है।',
    },
    ttsUnavailable: {
      en: 'Audio playback is unavailable in this browser. Please read the response text above.',
      te: 'ఈ బ్రౌజర్‌లో వాయిస్ ఆడియో అందుబాటులో లేదు. దయచేసి పైన ఉన్న సమాధానాన్ని చదవండి.',
      hi: 'इस ब्राउज़र में ऑडियो प्लेबैक उपलब्ध नहीं है। कृपया ऊपर लिखा उत्तर पढ़ें।',
    },
    sampleHeading: {
      en: 'Try Saying or Tapping a Question',
      te: 'ఈ ప్రశ్నలను ప్రయత్నించండి',
      hi: 'ये सवाल बोलकर या दबाकर आज़माएं',
    },
    errors: {
      unsupported: {
        en: 'Speech recognition is not supported in this browser. Please use Chrome or Edge, or type your request below.',
        te: 'ఈ బ్రౌజర్‌లో వాయిస్ గుర్తింపు అందుబాటులో లేదు. దయచేసి క్రోమ్ వాడండి లేదా క్రింద టైప్ చేయండి.',
        hi: 'इस ब्राउज़र में वॉइस पहचान उपलब्ध नहीं है। कृपया क्रोम उपयोग करें या नीचे टाइप करें।',
      },
      notAllowed: {
        en: 'Microphone access was denied. Please allow microphone permission in your browser address bar and try again, or type below.',
        te: 'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. దయచేసి బ్రౌజర్ సెట్టింగ్స్‌లో మైక్రోఫోన్ అనుమతి ఇవ్వండి లేదా క్రింద టైప్ చేయండి.',
        hi: 'माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया ब्राउज़र सेटिंग में माइक्रोफ़ोन अनुमति दें या नीचे टाइप करें।',
      },
      noSpeech: {
        en: 'No speech was detected. Please check your microphone is unmuted and speak a little closer, or type below.',
        te: 'మాటలు వినిపించలేదు. మైక్రోఫోన్ ఆన్‌లో ఉందో చూసి మళ్ళీ ప్రయత్నించండి లేదా క్రింద టైప్ చేయండి.',
        hi: 'कोई आवाज़ सुनाई नहीं दी। कृपया माइक्रोफ़ोन जांचें और फिर बोलें या नीचे टाइप करें।',
      },
      audioCapture: {
        en: 'No microphone hardware was found on this device. You can type your request or tap a sample question below.',
        te: 'ఈ పరికరంలో మైక్రోఫోన్ కనుగొనబడలేదు. మీరు క్రింద టైప్ చేయవచ్చు.',
        hi: 'इस डिवाइस पर माइक्रोफ़ोन नहीं मिला। आप नीचे टाइप कर सकते हैं।',
      },
      generic: {
        en: 'Voice recognition encountered a connection issue. Please try again or type your message below.',
        te: 'వాయిస్ గుర్తింపులో సమస్య వచ్చింది. దయచేసి మళ్ళీ ప్రయత్నించండి లేదా టైప్ చేయండి.',
        hi: 'वॉइस पहचान में समस्या आई। कृपया फिर कोशिश करें या नीचे लिखें।',
      },
    },
  },
  learn: {
    title: {
      en: 'Skill Learning Dashboard',
      te: 'నైపుణ్య అభ్యాస కేంద్రం',
      hi: 'कौशल सीखने का डैशबोर्ड',
    },
    subtitle: {
      en: 'Beginner-friendly lessons designed for mothers and women returning to work. Completing a course automatically adds the skill to your profile.',
      te: 'తల్లులు మరియు మహిళల కోసం సులభమైన పాఠాలు. కోర్సు పూర్తయిన తర్వాత ఆ నైపుణ్యం మీ ప్రొఫైల్‌లో చేరుతుంది.',
      hi: 'माताओं और काम पर लौटने वाली महिलाओं के लिए आसान पाठ। कोर्स पूरा करने पर कौशल अपने आप आपकी प्रोफ़ाइल में जुड़ जाएगा।',
    },
    overallProgress: {
      en: 'Overall Learning Progress',
      te: 'మొత్తం అభ్యాస పురోగతి',
      hi: 'कुल सीखने की प्रगति',
    },
    markComplete: {
      en: 'Mark Lesson Complete',
      te: 'పాఠం పూర్తయిందిగా గుర్తించండి',
      hi: 'पाठ पूरा हुआ चिह्नित करें',
    },
    completedBadge: {
      en: 'Completed',
      te: 'పూర్తయింది',
      hi: 'पूर्ण',
    },
    practiceLabel: {
      en: '5-Minute Practical Activity',
      te: '5 నిమిషాల సాధన',
      hi: '5 मिनट का अभ्यास',
    },
    quizLabel: {
      en: 'Quick Check',
      te: 'చిన్న ప్రశ్న',
      hi: 'त्वरित जांच',
    },
    listenLesson: {
      en: 'Listen in Selected Language',
      te: 'మీ భాషలో వినండి',
      hi: 'अपनी भाषा में सुनें',
    },
  },
  jobs: {
    title: {
      en: 'Employment & Job Matching',
      te: 'ఉద్యోగాలు మరియు స్కిల్ మ్యాచింగ్',
      hi: 'रोजगार और कौशल मिलान',
    },
    subtitle: {
      en: 'Opportunities filtered for work-from-home, part-time, and flexible schedules. Jobs are ranked by how well they match your profile skills.',
      te: 'ఇంటి నుండి పని, పార్ట్-టైమ్ మరియు సౌకర్యవంతమైన ఉద్యోగాలు. మీ నైపుణ్యాలకు తగినట్లుగా మ్యాచ్ స్కోర్ చూపబడుతుంది.',
      hi: 'घर से काम, पार्ट-टाइम और लचीले समय वाली नौकरियाँ। आपकी प्रोफ़ाइल के अनुसार मिलान दिखाया गया है।',
    },
    searchPlaceholder: {
      en: 'Search by role, company, or skill...',
      te: 'ఉద్యోగం, కంపెనీ లేదా నైపుణ్యం ద్వారా వెతకండి...',
      hi: 'पद, कंपनी या कौशल से खोजें...',
    },
    allFilter: { en: 'All Roles', te: 'అన్ని ఉద్యోగాలు', hi: 'सभी नौकरियाँ' },
    matchLabel: { en: 'match', te: 'మ్యాచ్', hi: 'मिलान' },
    matchedSkillsLabel: { en: 'Skills you have', te: 'మీ వద్ద ఉన్న నైపుణ్యాలు', hi: 'आपके पास मौजूद कौशल' },
    missingSkillsLabel: { en: 'Skills to learn', te: 'నేర్చుకోవాల్సిన నైపుణ్యాలు', hi: 'सीखने योग्य कौशल' },
    recommendedCourseBridge: {
      en: 'Recommended Learning to Qualify',
      te: 'అర్హత కోసం సిఫార్సు చేసిన కోర్సు',
      hi: 'योग्यता के लिए अनुशंसित कोर्स',
    },
    startCourseBtn: { en: 'Learn Missing Skill', te: 'కోర్సు ప్రారంభించండి', hi: 'कोर्स शुरू करें' },
    applyBtn: { en: 'Apply Now', te: 'దరఖాస్తు చేయండి', hi: 'आवेदन करें' },
    appliedBtn: { en: 'Applied', te: 'దరఖాస్తు చేయబడింది', hi: 'आवेदित' },
    saveBtn: { en: 'Save', te: 'సేవ్', hi: 'सहेजें' },
    savedBtn: { en: 'Saved', te: 'సేవ్ చేయబడింది', hi: 'सहेजा गया' },
    emptyState: {
      en: 'No jobs match your current search or filter. Try selecting "All Roles" or updating your skills.',
      te: 'మీ శోధనకు సరిపోయే ఉద్యోగాలు లేవు. "అన్ని ఉద్యోగాలు" ఎంచుకుని చూడండి.',
      hi: 'आपकी खोज से मेल खाने वाली कोई नौकरी नहीं मिली। कृपया फ़िल्टर बदलें।',
    },
  },
  profile: {
    title: {
      en: 'My Profile & Work Preferences',
      te: 'నా ప్రొఫైల్ & ఉద్యోగ ప్రాధాన్యతలు',
      hi: 'मेरी प्रोफ़ाइल और कार्य प्राथमिकताएँ',
    },
    subtitle: {
      en: 'Keep your education, skills, and daily availability updated so MomWork can recommend the right lessons and jobs.',
      te: 'మీ చదువు, నైపుణ్యాలు మరియు సమయ ప్రాధాన్యతలను అప్‌డేట్ చేయండి — తద్వారా మీకు సరైన ఉద్యోగాలు సూచించబడతాయి.',
      hi: 'अपनी शिक्षा, कौशल और समय की उपलब्धता अपडेट रखें ताकि सही कोर्स और नौकरियाँ सुझाई जा सकें।',
    },
    fullName: { en: 'Full Name', te: 'పూర్తి పేరు', hi: 'पूरा नाम' },
    cityTown: { en: 'City / Town', te: 'నగరం / పట్టణం', hi: 'शहर / कस्बा' },
    education: { en: 'Educational Qualification', te: 'విద్యార్హత', hi: 'शैक्षिक योग्यता' },
    preferredLanguage: { en: 'Preferred Language', te: 'ఇష్టమైన భాష', hi: 'पसंदीदा भाषा' },
    workingHours: { en: 'Available Working Hours', te: 'రోజువారీ పని సమయం', hi: 'उपलब्ध कार्य घंटे' },
    hours2_3: { en: '2–3 hours / day', te: 'రోజుకు 2–3 గంటలు', hi: '2–3 घंटे प्रतिदिन' },
    hours4_5: { en: '4–5 hours / day', te: 'రోజుకు 4–5 గంటలు', hi: '4–5 घंटे प्रतिदिन' },
    hours6_8: { en: '6–8 hours / day', te: 'రోజుకు 6–8 గంటలు', hi: '6–8 घंटे प्रतिदिन' },
    employmentPrefs: {
      en: 'Employment Preferences',
      te: 'ఉద్యోగ ప్రాధాన్యతలు',
      hi: 'रोजगार प्राथमिकताएँ',
    },
    currentSkills: {
      en: 'Your Current Skills (select all that apply)',
      te: 'మీ ప్రస్తుత నైపుణ్యాలు (అన్నింటినీ ఎంచుకోండి)',
      hi: 'आपके वर्तमान कौशल (सभी लागू चुनें)',
    },
    additionalSkills: {
      en: 'Additional Skills (e.g., Tailoring, Tally, Phonics, Baking)',
      te: 'అదనపు నైపుణ్యాలు (ఉదా: టైలరింగ్, ట్యాలీ, బేకింగ్)',
      hi: 'अतिरिक्त कौशल (जैसे सिलाई, टैली, बेकिंग)',
    },
    addSkillPlaceholder: {
      en: 'Type a skill and click Add',
      te: 'నైపుణ్యం టైప్ చేసి జోడించండి',
      hi: 'कौशल लिखें और जोड़ें दबाएं',
    },
    addButton: { en: 'Add', te: 'జోడించు', hi: 'जोड़ें' },
    experienceLabel: {
      en: 'Experience & Background (or speak to fill)',
      te: 'అనుభవం & నేపథ్యం (లేదా మాట్లాడి నమోదు చేయండి)',
      hi: 'अनुभव और पृष्ठभूमि (या बोलकर भरें)',
    },
    speakInLang: { en: 'Speak in', te: 'మాట్లాడండి:', hi: 'बोलें:' },
    listeningShort: { en: 'Listening... Tap to stop', te: 'వింటున్నాను... ఆపడానికి నొక్కండి', hi: 'सुन रहे हैं... रोकने के लिए दबाएं' },
    saveProfile: {
      en: 'Save Profile',
      te: 'ప్రొఫైల్ సేవ్ చేయండి',
      hi: 'प्रोफ़ाइल सहेजें',
    },
    savedConfirmation: {
      en: 'Profile saved! Your job matches have been updated.',
      te: 'ప్రొఫైల్ సేవ్ చేయబడింది! మీ ఉద్యోగ మ్యాచ్‌లు అప్‌డేట్ అయ్యాయి.',
      hi: 'प्रोफ़ाइल सहेजी गई! आपकी नौकरी मिलान सूची अपडेट हो गई है।',
    },
  },
};
