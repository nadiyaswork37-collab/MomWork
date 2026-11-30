import { Course } from '../types';

export const COURSES: Course[] = [
  {
    id: 'course-spoken-english',
    category: 'spoken-english',
    title: {
      en: 'Spoken English for Daily Work & Interviews',
      te: 'రోజువారీ పని & ఇంటర్వ్యూల కోసం స్పోకెన్ ఇంగ్లీష్',
      hi: 'दैनिक काम और इंटरव्यू के लिए स्पोकन इंग्लिश',
    },
    description: {
      en: 'Build confidence introducing yourself, answering client calls politely, and speaking clearly in everyday workplace situations.',
      te: 'మిమ్మల్ని మీరు పరిచయం చేసుకోవడం, కస్టమర్లతో మర్యాదగా మాట్లాడటం మరియు ఇంటర్వ్యూలలో ధైర్యంగా సమాధానం చెప్పడం నేర్చుకోండి.',
      hi: 'अपना परिचय देने, ग्राहकों से विनम्रता से बात करने और इंटरव्यू में आत्मविश्वास से बोलने का अभ्यास करें।',
    },
    level: { en: 'Beginner Friendly', te: 'ప్రారంభ స్థాయి', hi: 'शुरुआती स्तर' },
    unlocksSkills: ['spoken-english'],
    lessons: [
      {
        id: 'se-1',
        title: {
          en: '1. Introducing Yourself Clearly in 3 Sentences',
          te: '1. మిమ్మల్ని మీరు 3 వాక్యాలలో స్పష్టంగా పరిచయం చేసుకోవడం',
          hi: '1. 3 वाक्यों में अपना स्पष्ट परिचय देना',
        },
        durationMinutes: 8,
        summary: {
          en: 'A simple 3-part formula works for every job call: Name & City, Your Strengths, and What Work You Are Looking For. Example: "Hello, I am Lakshmi from Hyderabad. I am comfortable with Telugu and English, and I have strong computer typing skills. I am looking for a part-time work-from-home support role."',
          te: 'ప్రతి ఉద్యోగ ఫోన్ కాల్‌లో 3 భాగాల సూత్రం ఉపయోగపడుతుంది: పేరు & ఊరు, మీ నైపుణ్యాలు, మరియు మీరు కోరుకునే పని. ఉదాహరణ: "Hello, I am Lakshmi from Hyderabad. I have strong typing skills and I am looking for a part-time work-from-home role."',
          hi: 'हर जॉब कॉल में 3-भाग का फॉर्मूला काम आता है: नाम और शहर, आपकी ताकत, और आप किस तरह का काम चाहती हैं। उदाहरण: "Hello, I am Priya from Pune. I am organized, fluent in Hindi and English, and looking for a flexible remote role."',
        },
        keyTakeaways: [
          {
            en: 'Speak slowly and smile — your tone sounds warmer on phone calls.',
            te: 'నెమ్మదిగా మరియు చిరునవ్వుతో మాట్లాడండి — ఫోన్‌లో మీ స్వరం ఆత్మవిశ్వాసంతో వినిపిస్తుంది.',
            hi: 'धीमे और मुस्कुराकर बोलें — फ़ोन पर आपकी आवाज़ ज़्यादा आत्मविश्वासी लगती है।',
          },
          {
            en: 'Focus on what you can do today (organizing, teaching, typing, helping customers) rather than apologizing for a career break.',
            te: 'కెరీర్ విరామం గురించి సంకోచించకుండా, మీరు ఇప్పుడు చేయగల పనులపై దృష్టి పెట్టండి.',
            hi: 'करियर ब्रेक के लिए झिझकने के बजाय अपनी वर्तमान क्षमताओं पर ध्यान दें।',
          },
        ],
        practicePrompt: {
          en: 'Say aloud twice: "Good morning, my name is [Your Name]. I am available for [4 hours] daily and skilled in [Your Skill]."',
          te: 'గట్టిగా రెండుసార్లు చెప్పండి: "Good morning, my name is [మీ పేరు]. I am available for 4 hours daily."',
          hi: 'दो बार ज़ोर से बोलें: "Good morning, my name is [आपका नाम]. I am available for 4 hours daily."',
        },
        quiz: {
          question: {
            en: 'Which opening sounds most professional on a first call with a recruiter?',
            te: 'రిక్రూటర్‌తో మొదటి ఫోన్ కాల్‌లో ఏ వాక్యం చాలా ప్రొఫెషనల్‌గా ఉంటుంది?',
            hi: 'रिक्रूटर के साथ पहली कॉल पर कौन-सा परिचय सबसे बेहतर है?',
          },
          options: [
            {
              en: '"Sorry I have not worked for 4 years, can you give any job?"',
              te: '"క్షమించండి నేను 4 ఏళ్లుగా పని చేయలేదు, ఏదైనా ఉద్యోగం ఇస్తారా?"',
              hi: '"माफ़ कीजिए मैंने 4 साल से काम नहीं किया, कोई भी काम मिलेगा?"',
            },
            {
              en: '"Hello, I am Anitha. I am proficient in spreadsheets and customer communication, and available 4 hours daily."',
              te: '"హలో, నేను అనిత. నాకు స్ప్రెడ్‌షీట్‌లు మరియు కస్టమర్ కమ్యూనికేషన్ వచ్చు, రోజుకు 4 గంటలు పనిచేయగలను."',
              hi: '"नमस्ते, मैं अनीता हूँ। मुझे स्प्रेडशीट और कस्टमर संवाद आता है और मैं रोज़ 4 घंटे काम कर सकती हूँ।"',
            },
          ],
          correctIndex: 1,
          explanation: {
            en: 'Leading with your skills and clear availability builds immediate trust.',
            te: 'మీ నైపుణ్యాలు మరియు సమయాన్ని స్పష్టంగా చెప్పడం వెంటనే నమ్మకాన్ని కలిగిస్తుంది.',
            hi: 'अपने कौशल और समय की उपलब्धता से शुरुआत करने पर तुरंत भरोसा बनता है।',
          },
        },
      },
      {
        id: 'se-2',
        title: {
          en: '2. Polite Workplace Phrases for Calls & Chats',
          te: '2. కాల్స్ & చాట్‌లలో మర్యాదపూర్వకమైన ఇంగ్లీష్ పదాలు',
          hi: '2. कॉल और चैट के लिए विनम्र अंग्रेज़ी वाक्य',
        },
        durationMinutes: 7,
        summary: {
          en: 'Learn 6 ready-to-use sentences for handling questions calmly: "Could you please repeat that?", "Let me check and get back to you within 10 minutes", and "Thank you for your patience."',
          te: 'ప్రశ్నలకు ప్రశాంతంగా సమాధానం ఇవ్వడానికి 6 సులభమైన వాక్యాలు: "Could you please repeat that?", "Let me check and update you", మరియు "Thank you for your patience."',
          hi: 'शांति से जवाब देने के 6 आसान वाक्य सीखें: "Could you please repeat that?", "Let me check and update you", और "Thank you for your patience."',
        },
        keyTakeaways: [
          {
            en: 'Using "Please let me verify that" buys you calm thinking time without panic.',
            te: '"Please let me verify that" అనడం వల్ల మీకు ఆలోచించడానికి ప్రశాంతమైన సమయం దొరుకుతుంది.',
            hi: '"Please let me verify that" कहने से आपको घबराए बिना सोचने का समय मिलता है।',
          },
          {
            en: 'Always end a call by confirming the next step.',
            te: 'ప్రతి కాల్ చివరిలో తదుపరి విషయాన్ని నిర్ధారించి ముగించండి.',
            hi: 'कॉल के अंत में अगले कदम की पुष्टि जरूर करें।',
          },
        ],
        practicePrompt: {
          en: 'Practice saying: "Thank you for sharing the details. I will send the updated file by 4 PM."',
          te: 'సాధన చేయండి: "Thank you for sharing the details. I will send the update by 4 PM."',
          hi: 'अभ्यास करें: "Thank you for sharing the details. I will send the update by 4 PM."',
        },
        quiz: {
          question: {
            en: 'What should you say if you did not hear a client clearly on a call?',
            te: 'ఫోన్‌లో కస్టమర్ మాట స్పష్టంగా వినిపించకపోతే మీరు ఏమని అడగాలి?',
            hi: 'फ़ोन पर ग्राहक की बात साफ सुनाई न दे तो क्या कहना चाहिए?',
          },
          options: [
            { en: '"What? Speak louder."', te: '"ఏంటి? గట్టిగా మాట్లాడండి."', hi: '"क्या? ज़ोर से बोलिए।"' },
            {
              en: '"I am sorry, could you please repeat that once more?"',
              te: '"క్షమించండి, దయచేసి అది మరొకసారి చెబుతారా?"',
              hi: '"क्षमा करें, क्या आप कृपया इसे एक बार फिर दोहरा सकते हैं?"',
            },
          ],
          correctIndex: 1,
          explanation: {
            en: 'Polite clarity keeps conversations respectful and professional.',
            te: 'మర్యాదగా అడగడం వృత్తిపరమైన గౌరవాన్ని కాపాడుతుంది.',
            hi: 'विनम्रता से पूछना व्यावसायिक सम्मान बनाए रखता है।',
          },
        },
      },
      {
        id: 'se-3',
        title: {
          en: '3. Answering Common Interview Questions',
          te: '3. సాధారణ ఇంటర్వ్యూ ప్రశ్నలకు సమాధానాలు',
          hi: '3. सामान्य इंटरव्यू प्रश्नों के उत्तर',
        },
        durationMinutes: 10,
        summary: {
          en: 'Employers often ask "Why do you want to work from home?" or "How will you manage your time?" Frame home management as proof of strong multitasking, punctuality, and reliability.',
          te: '"మీరు ఇంటి నుండి ఎందుకు పని చేయాలనుకుంటున్నారు?" అనే ప్రశ్నకు మీ సమయపాలన మరియు బాధ్యతను ఉదాహరణగా చూపుతూ సమాధానం ఇవ్వండి.',
          hi: '"आप घर से काम क्यों करना चाहती हैं?" जैसे सवालों का जवाब देते समय अपने समय प्रबंधन और जिम्मेदारी को ताकत के रूप में बताएं।',
        },
        keyTakeaways: [
          {
            en: 'Specify a dedicated quiet corner and fixed work hours (e.g., 10 AM to 2 PM).',
            te: 'మీరు పని చేసే నిర్దిష్ట సమయాన్ని (ఉదా: ఉదయం 10 నుండి మధ్యాహ్నం 2 వరకు) స్పష్టంగా చెప్పండి.',
            hi: 'अपने काम के तय समय (जैसे सुबह 10 से दोपहर 2 बजे) का स्पष्ट उल्लेख करें।',
          },
          {
            en: 'Highlight real household budgeting or teaching children as organizational strengths.',
            te: 'ఇంటి బడ్జెట్ నిర్వహణ లేదా పిల్లలకు చదువు చెప్పడం వంటి అనుభవాలను మీ నైపుణ్యంగా చూపండి.',
            hi: 'घर के बजट या बच्चों को पढ़ाने के अनुभव को अपनी संगठनात्मक ताकत बताएं।',
          },
        ],
        practicePrompt: {
          en: 'Write down your 2-sentence answer to: "What are your working hours and internet setup?"',
          te: '"మీ పని వేళలు మరియు ఇంటర్నెట్ సౌకర్యం ఎలా ఉన్నాయి?" అనే దానికి 2 వాక్యాలు రాయండి.',
          hi: '"आपके काम के घंटे और इंटरनेट की व्यवस्था क्या है?" का 2 वाक्यों में उत्तर लिखें।',
        },
        quiz: {
          question: {
            en: 'What reassures a remote employer the most?',
            te: 'రిమోట్ ఉద్యోగంలో యజమానికి ఎక్కువ నమ్మకాన్ని ఇచ్చే విషయం ఏది?',
            hi: 'रिमोट नौकरी देने वाले को सबसे ज़्यादा भरोसा किस बात से मिलता है?',
          },
          options: [
            {
              en: 'Clear daily availability hours and a quiet workspace.',
              te: 'రోజువారీ పని వేళలు మరియు ప్రశాంతమైన పని స్థలం గురించి స్పష్టత.',
              hi: 'रोज़ाना उपलब्ध समय और शांत कार्यस्थान की स्पष्ट जानकारी।',
            },
            {
              en: 'Saying you are free anytime without a schedule.',
              te: 'సమయపాలన లేకుండా ఎప్పుడైనా చేస్తానని చెప్పడం.',
              hi: 'बिना किसी समय-सारणी के कभी भी काम करने की बात कहना।',
            },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Predictable hours show reliability and professional planning.',
            te: 'నిర్దిష్టమైన సమయం మీ బాధ్యతను మరియు క్రమశిక్షణను చూపుతుంది.',
            hi: 'तय समय आपकी विश्वसनीयता और योजना को दर्शाता है।',
          },
        },
      },
    ],
  },
  {
    id: 'course-digital-literacy',
    category: 'digital-literacy',
    title: {
      en: 'Digital Literacy, Email & Safe Online Payments',
      te: 'డిజిటల్ అక్షరాస్యత, ఇమెయిల్ & సురక్షిత ఆన్‌లైన్ చెల్లింపులు',
      hi: 'डिजिटल साक्षरता, ईमेल और सुरक्षित ऑनलाइन भुगतान',
    },
    description: {
      en: 'Master smartphone productivity, professional email writing, UPI safety, and spotting fake job scams before you apply.',
      te: 'స్మార్ట్‌ఫోన్ వాడకం, ప్రొఫెషనల్ ఇమెయిల్ రాయడం, UPI భద్రత మరియు నకిలీ ఉద్యోగ ప్రకటనలను గుర్తించడం నేర్చుకోండి.',
      hi: 'स्मार्टफ़ोन उपयोग, ईमेल लिखना, UPI सुरक्षा और नकली नौकरी के झांसों से बचना सीखें।',
    },
    level: { en: 'Essential Foundation', te: 'ప్రాథమిక స్థాయి', hi: 'बुनियादी स्तर' },
    unlocksSkills: ['digital-literacy'],
    lessons: [
      {
        id: 'dl-1',
        title: {
          en: '1. Writing & Replying to Work Emails',
          te: '1. ఉద్యోగ ఇమెయిల్స్ రాయడం మరియు పంపడం',
          hi: '1. प्रोफ़ेशनल ईमेल लिखना और भेजना',
        },
        durationMinutes: 8,
        summary: {
          en: 'Every job application uses email. Learn the 4 parts of a clean email: Subject Line, Greeting, Short Message, and File Attachment (PDF Resume).',
          te: 'ప్రతి ఉద్యోగానికి ఇమెయిల్ అవసరం. ఇమెయిల్‌లో 4 భాగాలు ఉంటాయి: Subject, Greeting, చిన్న సందేశం, మరియు Resume PDF జత చేయడం.',
          hi: 'हर नौकरी के लिए ईमेल ज़रूरी है। ईमेल के 4 हिस्से सीखें: Subject Line, अभिवादन, संक्षिप्त संदेश और PDF रिज्यूमे अटैचमेंट।',
        },
        keyTakeaways: [
          {
            en: 'Never write your entire message inside the Subject line — keep the subject under 7 words.',
            te: 'సందేశాన్ని మొత్తం Subject లో రాయకండి — Subject 7 పదాలలోపు ఉండాలి.',
            hi: 'पूरा संदेश Subject में न लिखें — विषय को 7 शब्दों से कम रखें।',
          },
          {
            en: 'Use a clean email address with your name, not nicknames.',
            te: 'మీ పేరుతో కూడిన ఇమెయిల్ ఐడీని మాత్రమే ఉపయోగించండి.',
            hi: 'अपने असली नाम वाला ईमेल आईडी इस्तेमाल करें।',
          },
        ],
        practicePrompt: {
          en: 'Draft a subject line for applying to a Part-Time Support role with your name.',
          te: 'మీ పేరుతో Part-Time Support ఉద్యోగానికి ఒక Subject లైన్ రాయండి.',
          hi: 'पार्ट-टाइम सपोर्ट रोल के लिए अपने नाम के साथ एक Subject लाइन लिखें।',
        },
        quiz: {
          question: {
            en: 'Which is the best email Subject line when applying for a job?',
            te: 'ఉద్యోగానికి దరఖాస్తు చేసేటప్పుడు ఏ Subject లైన్ సరైనది?',
            hi: 'नौकरी के आवेदन के लिए कौन-सी Subject लाइन सबसे सही है?',
          },
          options: [
            {
              en: '"Application for Part-Time Customer Support – Lakshmi Devi"',
              te: '"Application for Part-Time Customer Support – Lakshmi Devi"',
              hi: '"Application for Part-Time Customer Support – Priya Sharma"',
            },
            { en: '"Please give job urgent"', te: '"Please give job urgent"', hi: '"Please give job urgent"' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Including the role title and your full name helps recruiters find your application.',
            te: 'ఉద్యోగం పేరు మరియు మీ పూర్తి పేరు ఉండటం వల్ల రిక్రూటర్‌కు వెంటనే అర్థమవుతుంది.',
            hi: 'पद का नाम और आपका पूरा नाम लिखने से रिक्रूटर को आसानी होती है।',
          },
        },
      },
      {
        id: 'dl-2',
        title: {
          en: '2. Spotting Fake Jobs & Protecting Your UPI / OTP',
          te: '2. నకిలీ ఉద్యోగాలను గుర్తించడం & UPI / OTP భద్రత',
          hi: '2. नकली नौकरियों की पहचान और UPI / OTP सुरक्षा',
        },
        durationMinutes: 9,
        summary: {
          en: 'Genuine employers NEVER ask you to pay a registration fee, deposit money, or share an OTP or UPI PIN to receive salary. Always verify company details before sharing Aadhaar or bank details.',
          te: 'నిజమైన కంపెనీలు ఉద్యోగం కోసం రిజిస్ట్రేషన్ ఫీజు, డబ్బు డిపాజిట్ లేదా OTP/UPI పిన్ ఎప్పుడూ అడగవు. జాగ్రత్తగా ఉండండి.',
          hi: 'असली कंपनियाँ नौकरी देने के लिए कभी रजिस्ट्रेशन फीस, पैसे या OTP/UPI पिन नहीं मांगतीं। हमेशा सतर्क रहें।',
        },
        keyTakeaways: [
          {
            en: 'Entering a UPI PIN is ONLY for sending money, NEVER for receiving your salary.',
            te: 'UPI పిన్ కేవలం డబ్బు పంపడానికి మాత్రమే, జీతం తీసుకోవడానికి కాదు.',
            hi: 'UPI पिन केवल पैसे भेजने के लिए होता है, सैलरी पाने के लिए कभी नहीं।',
          },
          {
            en: 'Walk away immediately if someone promises high pay for "liking videos" after paying a deposit.',
            te: 'డిపాజిట్ కడితే ఎక్కువ జీతం ఇస్తామనే ప్రకటనలను నమ్మకండి.',
            hi: 'अगर कोई पहले पैसे जमा करने को कहे तो तुरंत मना कर दें।',
          },
        ],
        practicePrompt: {
          en: 'Review your WhatsApp messages and delete any unverified "easy registration fee" job forwards.',
          te: 'మీ వాట్సాప్‌లో ఫీజు అడిగే నకిలీ ఉద్యోగ సందేశాలు ఉంటే వెంటనే తొలగించండి.',
          hi: 'अपने व्हाट्सएप पर किसी भी संदिग्ध फीस मांगने वाले जॉब मैसेज को हटाएं।',
        },
        quiz: {
          question: {
            en: 'A caller says they need your UPI PIN to transfer your first week salary. What should you do?',
            te: 'మొదటి వారం జీతం పంపడానికి UPI పిన్ చెప్పమని అడిగితే మీరు ఏం చేయాలి?',
            hi: 'कोई व्यक्ति पहली सैलरी भेजने के लिए आपका UPI पिन मांगे तो क्या करें?',
          },
          options: [
            { en: 'Share it quickly to get paid.', te: 'డబ్బు కోసం వెంటనే చెప్పేయండి.', hi: 'पैसे पाने के लिए पिन बता दें।' },
            {
              en: 'Refuse and hang up — you never enter a PIN to receive money.',
              te: 'నిరాకరించి కాల్ కట్ చేయండి — డబ్బు రావడానికి పిన్ అవసరం లేదు.',
              hi: 'मना करें और कॉल काट दें — पैसे पाने के लिए पिन की जरूरत नहीं होती।',
            },
          ],
          correctIndex: 1,
          explanation: {
            en: 'Sharing a UPI PIN or OTP allows scammers to withdraw money from your account.',
            te: 'UPI పిన్ లేదా OTP చెబితే మీ ఖాతాలోని డబ్బు పోయే ప్రమాదం ఉంది.',
            hi: 'UPI पिन या OTP साझा करने से आपके खाते से पैसे निकल सकते हैं।',
          },
        },
      },
      {
        id: 'dl-3',
        title: {
          en: '3. Video Calls & Cloud File Sharing (Google Drive / Meet)',
          te: '3. వీడియో కాల్స్ & గూగుల్ డ్రైవ్ ఫైల్ షేరింగ్',
          hi: '3. वीडियो कॉल और गूगल ड्राइव फ़ाइल शेयरिंग',
        },
        durationMinutes: 8,
        summary: {
          en: 'Remote teams meet on Google Meet or Zoom and share work via Google Drive links. Learn how to mute/unmute, turn on captions, and share a view-only link.',
          te: 'వర్క్-ఫ్రమ్-హోమ్ ఉద్యోగాలలో Google Meet మరియు Drive చాలా ముఖ్యం. మైక్ ఆన్/ఆఫ్ చేయడం మరియు డాక్యుమెంట్ లింక్ పంపడం నేర్చుకోండి.',
          hi: 'रिमोट काम में Google Meet और Google Drive का इस्तेमाल होता है। माइक म्यूट करना और डॉक्यूमेंट लिंक शेयर करना सीखें।',
        },
        keyTakeaways: [
          {
            en: 'Join interviews 5 minutes early to test your microphone and camera.',
            te: 'ఇంటర్వ్యూకు 5 నిమిషాల ముందే జాయిన్ అయి మైక్ మరియు కెమెరా సరిచూసుకోండి.',
            hi: 'इंटरव्यू में 5 मिनट पहले जुड़ें ताकि माइक और कैमरा जांच सकें।',
          },
          {
            en: 'Keep yourself on Mute when listening so household background sounds stay private.',
            te: 'ఇతరులు మాట్లాడేటప్పుడు మీ మైక్ Mute లో ఉంచండి.',
            hi: 'जब दूसरे बोल रहे हों तो अपना माइक म्यूट रखें।',
          },
        ],
        practicePrompt: {
          en: 'Upload one sample document to Google Drive and practice copying its sharing link.',
          te: 'Google Drive లో ఒక ఫైల్ అప్‌లోడ్ చేసి దాని లింక్ కాపీ చేయడం సాధన చేయండి.',
          hi: 'Google Drive में एक फ़ाइल अपलोड करें और उसका लिंक कॉपी करने का अभ्यास करें।',
        },
        quiz: {
          question: {
            en: 'Why should you keep your microphone muted when you are not speaking in a group meeting?',
            te: 'గ్రూప్ మీటింగ్‌లో మీరు మాట్లాడనప్పుడు మైక్ ఎందుకు Mute చేయాలి?',
            hi: 'ग्रुप मीटिंग में जब आप न बोल रही हों तो माइक म्यूट क्यों रखना चाहिए?',
          },
          options: [
            {
              en: 'To prevent background household noise from interrupting the speaker.',
              te: 'ఇంటి శబ్దాలు మీటింగ్‌కు అంతరాయం కలగకుండా ఉండటానికి.',
              hi: 'ताकि घर का शोर मीटिंग में बाधा न डाले।',
            },
            { en: 'To turn off your internet.', te: 'ఇంటర్నెట్ ఆపడానికి.', hi: 'इंटरनेट बंद करने के लिए।' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Muting between turns shows strong remote work etiquette.',
            te: 'అవసరమైనప్పుడు మాత్రమే అన్‌మ్యూట్ చేయడం మంచి వర్క్ అలవాటు.',
            hi: 'बोलने के बाद म्यूट करना रिमोट मीटिंग का अच्छा शिष्टाचार है।',
          },
        },
      },
    ],
  },
  {
    id: 'course-basic-computer',
    category: 'basic-computer',
    title: {
      en: 'Basic Computer Skills, Typing & Spreadsheets',
      te: 'ప్రాథమిక కంప్యూటర్ నైపుణ్యాలు, టైపింగ్ & స్ప్రెడ్‌షీట్‌లు',
      hi: 'बुनियादी कंप्यूटर कौशल, टाइपिंग और स्प्रेडशीट',
    },
    description: {
      en: 'Learn file organization, fast accurate typing, formatting documents, and organizing customer or expense tables in spreadsheets.',
      te: 'ఫైల్స్ మరియు ఫోల్డర్లను సర్దడం, తప్పులు లేకుండా టైపింగ్ చేయడం మరియు ఎక్సెల్/షీట్స్‌లో డేటా నమోదు చేయడం నేర్చుకోండి.',
      hi: 'फ़ाइलें सहेजना, सटीक टाइपिंग करना और स्प्रेडशीट में डेटा व हिसाब व्यवस्थित करना सीखें।',
    },
    level: { en: 'Hands-On Basics', te: 'ప్రాక్టికల్ బేసిక్స్', hi: 'प्रैक्टिकल बेसिक्स' },
    unlocksSkills: ['basic-computer', 'spreadsheet-basics'],
    lessons: [
      {
        id: 'bc-1',
        title: {
          en: '1. Folders, File Names & Essential Keyboard Shortcuts',
          te: '1. ఫోల్డర్లు, ఫైల్ పేర్లు & ముఖ్యమైన కీబోర్డ్ షార్ట్‌కట్లు',
          hi: '1. फ़ोल्डर, फ़ाइल नाम और जरूरी कीबोर्ड शॉर्टकट',
        },
        durationMinutes: 8,
        summary: {
          en: 'Organizing files saves hours at work. Use clear names like "Client_Invoice_Nov2026.pdf" instead of "doc1.pdf", and master Ctrl+C (Copy), Ctrl+V (Paste), Ctrl+S (Save), and Ctrl+Z (Undo).',
          te: 'ఫైళ్లకు స్పష్టమైన పేర్లు పెట్టడం (ఉదా: Resume_Lakshmi.pdf) మరియు Ctrl+C, Ctrl+V, Ctrl+S వంటి షార్ట్‌కట్లు వాడటం నేర్చుకోండి.',
          hi: 'फ़ाइलों को सही नाम देना (जैसे Resume_Priya.pdf) और Ctrl+C, Ctrl+V, Ctrl+S, Ctrl+Z शॉर्टकट सीखें।',
        },
        keyTakeaways: [
          {
            en: 'Ctrl+Z immediately undoes accidental typing or deletion.',
            te: 'పొరపాటున ఏదైనా డిలీట్ అయితే వెంటనే Ctrl+Z నొక్కి వెనక్కి తేవచ్చు.',
            hi: 'गलती से कुछ मिट जाए तो Ctrl+Z से तुरंत वापस लाया जा सकता है।',
          },
          {
            en: 'Store resumes, certificates, and work files in separate named folders.',
            te: 'రెస్యూమ్, సర్టిఫికెట్లు మరియు పని ఫైళ్లను వేర్వేరు ఫోల్డర్లలో ఉంచండి.',
            hi: 'रिज्यूमे और काम की फ़ाइलों के लिए अलग-अलग फ़ोल्डर बनाएं।',
          },
        ],
        practicePrompt: {
          en: 'Create one folder named "MomWork_Career" and rename your resume file clearly.',
          te: '"MomWork_Career" అనే ఫోల్డర్ సృష్టించి, మీ ఫైళ్లను అందులో సర్దండి.',
          hi: '"MomWork_Career" नाम का फ़ोल्डर बनाएं और अपनी फ़ाइलें उसमें रखें।',
        },
        quiz: {
          question: {
            en: 'Which shortcut undoes your last mistake while typing?',
            te: 'టైప్ చేసేటప్పుడు జరిగిన చివరి పొరపాటును సరిచేయడానికి ఏ షార్ట్‌కట్ వాడతారు?',
            hi: 'टाइप करते समय पिछली गलती को वापस ठीक करने का शॉर्टकट क्या है?',
          },
          options: [
            { en: 'Ctrl + Z', te: 'Ctrl + Z', hi: 'Ctrl + Z' },
            { en: 'Ctrl + P', te: 'Ctrl + P', hi: 'Ctrl + P' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Ctrl + Z is Undo across almost all computer programs.',
            te: 'దాదాపు అన్ని కంప్యూటర్ ప్రోగ్రామ్‌లలో Ctrl + Z అంటే Undo.',
            hi: 'लगभग सभी कंप्यूटर प्रोग्राम में Ctrl + Z का मतलब Undo होता है।',
          },
        },
      },
      {
        id: 'bc-2',
        title: {
          en: '2. Spreadsheet Basics: Rows, Columns & Simple Totals',
          te: '2. స్ప్రెడ్‌షీట్ బేసిక్స్: వరుసలు, నిలువు వరుసలు & SUM ఫార్ములా',
          hi: '2. स्प्रेडशीट की बुनियाद: रो, कॉलम और जोड़ (SUM)',
        },
        durationMinutes: 11,
        summary: {
          en: 'Virtually every virtual assistant, bookkeeping, and data entry role uses Google Sheets or Excel. Learn how cells like A1 and B2 work, and how =SUM(B2:B6) adds monthly totals automatically.',
          te: 'వర్చువల్ అసిస్టెంట్ మరియు డేటా ఎంట్రీ ఉద్యోగాలలో Excel / Google Sheets చాలా అవసరం. =SUM(B2:B6) ద్వారా మొత్తాన్ని ఆటోమేటిక్‌గా లెక్కించడం నేర్చుకోండి.',
          hi: 'डेटा एंट्री और ऑफिस सहायक काम में Excel या Google Sheets का उपयोग होता है। =SUM(B2:B6) से अपने आप कुल जोड़ निकालना सीखें।',
        },
        keyTakeaways: [
          {
            en: 'Keep one type of information per column (Date, Customer Name, Amount).',
            te: 'ప్రతి కాలమ్‌లో ఒకే రకమైన సమాచారం ఉంచండి (తేదీ, పేరు, మొత్తం).',
            hi: 'हर कॉलम में एक ही प्रकार की जानकारी रखें (तारीख, नाम, राशि)।',
          },
          {
            en: 'Never type currency symbols inside number cells if you plan to add them with formulas.',
            te: 'లెక్కలు వేసే సెల్స్‌లో సంఖ్యలను మాత్రమే నమోదు చేయండి.',
            hi: 'जिन संख्याओं को जोड़ना हो, उनके सेल में केवल अंक लिखें।',
          },
        ],
        practicePrompt: {
          en: 'List 5 household expenses in a sheet and add them using =SUM().',
          te: 'ఒక షీట్‌లో 5 ఖర్చులను రాసి =SUM() ఫార్ములాతో కూడండి.',
          hi: 'शीट में 5 खर्च लिखें और =SUM() से उनका कुल निकालें।',
        },
        quiz: {
          question: {
            en: 'Which formula adds the numbers from cell B2 through B5?',
            te: 'B2 నుండి B5 వరకు ఉన్న సంఖ్యలను కూడటానికి ఏ ఫార్ములా వాడతారు?',
            hi: 'सेल B2 से B5 तक की संख्याओं को जोड़ने का सही फॉर्मूला कौन-सा है?',
          },
          options: [
            { en: '=SUM(B2:B5)', te: '=SUM(B2:B5)', hi: '=SUM(B2:B5)' },
            { en: '=ADD[B2-B5]', te: '=ADD[B2-B5]', hi: '=ADD[B2-B5]' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Formulas in Excel and Google Sheets start with = and use : for ranges.',
            te: 'ఎక్సెల్ మరియు గూగుల్ షీట్స్‌లో ఫార్ములా = తో మొదలవుతుంది.',
            hi: 'स्प्रेडशीट फॉर्मूला हमेशा = से शुरू होता है।',
          },
        },
      },
      {
        id: 'bc-3',
        title: {
          en: '3. Typing Speed & Proofreading Habits',
          te: '3. టైపింగ్ వేగం & తప్పులను సరిచూసుకునే అలవాటు',
          hi: '3. टाइपिंग गति और प्रूफरीडिंग की आदत',
        },
        durationMinutes: 7,
        summary: {
          en: 'Accuracy matters more than speed for beginners. Learn the home-row finger posture and a 30-second double-check habit for phone numbers, spellings, and dates.',
          te: 'ప్రారంభకులకు వేగం కంటే తప్పులు లేకుండా టైప్ చేయడం ముఖ్యం. ఫోన్ నంబర్లు మరియు తేదీలను 30 సెకన్ల పాటు మళ్ళీ సరిచూసుకోండి.',
          hi: 'शुरुआत में गति से ज़्यादा सटीकता ज़रूरी है। फ़ोन नंबर, नाम और तारीख की 30 सेकंड दोबारा जांच करने की आदत डालें।',
        },
        keyTakeaways: [
          {
            en: 'Double-check every 10-digit phone number in groups of 5 digits.',
            te: 'ఫోన్ నంబర్లను 5 అంకెల చొప్పున విభజించి సరిచూసుకోండి.',
            hi: '10 अंकों के फ़ोन नंबर को 5-5 अंकों में बांटकर जांचें।',
          },
        ],
        practicePrompt: {
          en: 'Type a 4-line customer record without looking down at the keyboard for each letter.',
          te: 'కీబోర్డ్ వైపు ఎక్కువగా చూడకుండా 4 లైన్ల సమాచారాన్ని టైప్ చేయండి.',
          hi: 'कीबोर्ड को कम देखते हुए 4 लाइन का ग्राहक विवरण टाइप करें।',
        },
        quiz: {
          question: {
            en: 'What makes a data entry worker stand out to employers?',
            te: 'డేటా ఎంట్రీ ఉద్యోగంలో యజమానులు దేనికి ఎక్కువ ప్రాధాన్యత ఇస్తారు?',
            hi: 'डेटा एंट्री काम में नियोक्ता सबसे ज़्यादा क्या देखते हैं?',
          },
          options: [
            { en: 'High accuracy and careful verification', te: 'తప్పులు లేని ఖచ్చితత్వం', hi: 'उच्च सटीकता और ध्यानपूर्वक जांच' },
            { en: 'Guessing unclear spellings', te: 'అర్థం కాని పదాలను ఊహించి రాయడం', hi: 'अनुमान से स्पेलिंग लिख देना' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Zero-error records save teams hours of cleanup.',
            te: 'తప్పులు లేని రికార్డులు కంపెనీ సమయాన్ని ఆదా చేస్తాయి.',
            hi: 'त्रुटि-रहित डेटा टीम का बहुत समय बचाता है।',
          },
        },
      },
    ],
  },
  {
    id: 'course-communication',
    category: 'communication',
    title: {
      en: 'Professional Communication & Customer Care',
      te: 'వృత్తిపరమైన కమ్యూనికేషన్ & కస్టమర్ కేర్',
      hi: 'व्यावसायिक संवाद और कस्टमर केयर',
    },
    description: {
      en: 'Handle customer questions empathetically, write crisp WhatsApp updates, and coordinate smoothly with remote team leads.',
      te: 'కస్టమర్ల ప్రశ్నలను ఓపికగా వినడం, స్పష్టమైన వాట్సాప్ మెసేజ్‌లు పంపడం మరియు టీమ్‌తో సమన్వయం చేసుకోవడం నేర్చుకోండి.',
      hi: 'ग्राहकों की बात सहानुभूति से सुनना, स्पष्ट संदेश लिखना और रिमोट टीम के साथ तालमेल बनाना सीखें।',
    },
    level: { en: 'Workplace Ready', te: 'ఉద్యోగ సిద్ధత', hi: 'कार्य-तैयार स्तर' },
    unlocksSkills: ['communication', 'customer-support'],
    lessons: [
      {
        id: 'cm-1',
        title: {
          en: '1. Active Listening & Empathy on Support Calls',
          te: '1. కస్టమర్ కాల్స్‌లో ఓపికగా వినడం & సహాయం చేయడం',
          hi: '1. कस्टमर कॉल पर ध्यान से सुनना और समाधान देना',
        },
        durationMinutes: 8,
        summary: {
          en: 'When a customer is frustrated about a delayed order, follow L.E.A.R.N.: Listen fully without interrupting, Empathize ("I understand how frustrating that is"), Action (state what you are checking), and Next time update.',
          te: 'కస్టమర్ ఆలస్యం గురించి కోపంగా ఉన్నప్పుడు, అడ్డుపడకుండా పూర్తిగా వినండి, వారి సమస్యను అర్థం చేసుకున్నట్లు చెప్పండి, మరియు పరిష్కారాన్ని వివరించండి.',
          hi: 'ग्राहक परेशान हो तो बिना टोके पूरी बात सुनें, सहानुभूति जताएं और साफ बताएं कि आप क्या कदम उठा रही हैं।',
        },
        keyTakeaways: [
          {
            en: 'Never take an angry customer personally — focus on fixing the issue together.',
            te: 'కస్టమర్ కోపాన్ని వ్యక్తిగతంగా తీసుకోకండి — సమస్య పరిష్కారంపై దృష్టి పెట్టండి.',
            hi: 'ग्राहक के गुस्से को व्यक्तिगत रूप से न लें — समाधान पर ध्यान दें।',
          },
        ],
        practicePrompt: {
          en: 'Write a 2-sentence calm reply to a customer waiting 2 days for a delivery update.',
          te: 'డెలివరీ ఆలస్యమైన కస్టమర్‌కు ఓదార్పునిచ్చేలా 2 వాక్యాల సమాధానం రాయండి.',
          hi: 'डिलीवरी में देरी का इंतजार कर रहे ग्राहक के लिए 2 वाक्यों का शांत उत्तर लिखें।',
        },
        quiz: {
          question: {
            en: 'What is the best first step when a customer complains?',
            te: 'కస్టమర్ ఫిర్యాదు చేసినప్పుడు మొదటి అడుగు ఏమిటి?',
            hi: 'जब कोई ग्राहक शिकायत करे तो पहला सही कदम क्या है?',
          },
          options: [
            {
              en: 'Listen completely and acknowledge their concern calmly.',
              te: 'పూర్తిగా విని, వారి సమస్యను అర్థం చేసుకున్నట్లు మర్యాదగా చెప్పడం.',
              hi: 'पूरी बात सुनना और उनकी समस्या को शांति से स्वीकार करना।',
            },
            { en: 'Tell them it is not your department right away.', te: 'వెంటనే అది నా పని కాదని చెప్పడం.', hi: 'तुरंत कहना कि यह मेरा काम नहीं है।' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Feeling heard calms most customer concerns within 20 seconds.',
            te: 'తమ మాట వింటున్నారని తెలిస్తే కస్టమర్లు వెంటనే శాంతిస్తారు.',
            hi: 'ध्यान से सुनने से ग्राहक का तनाव तुरंत कम होता है।',
          },
        },
      },
      {
        id: 'cm-2',
        title: {
          en: '2. Clear Daily Status Updates for Remote Managers',
          te: '2. మేనేజర్‌లకు రోజువారీ పని అప్‌డేట్ ఇవ్వడం',
          hi: '2. रिमोट मैनेजर को दैनिक कार्य अपडेट भेजना',
        },
        durationMinutes: 6,
        summary: {
          en: 'Working remotely succeeds when your manager never has to guess your progress. Send a short 3-bullet evening summary: Done today, Pending for tomorrow, Any help needed.',
          te: 'మీరు పూర్తి చేసిన పనులు, రేపు చేయాల్సిన పనులు మరియు ఏదైనా సహాయం అవసరమైతే చిన్న 3-లైన్ల అప్‌డేట్ పంపండి.',
          hi: 'काम खत्म होने पर 3 बिंदुओं में संदेश भेजें: आज क्या पूरा हुआ, कल क्या होगा, और कोई मदद चाहिए या नहीं।',
        },
        keyTakeaways: [
          {
            en: 'Short structured messages save time and build strong reliability.',
            te: 'క్లుప్తమైన అప్‌డేట్లు మీ వృత్తిపరమైన నైపుణ్యాన్ని చూపుతాయి.',
            hi: 'संक्षिप्त और स्पष्ट संदेश आपकी विश्वसनीयता बढ़ाते हैं।',
          },
        ],
        practicePrompt: {
          en: 'Write a 3-bullet end-of-day message for a sample work shift.',
          te: 'ఈరోజు చేసిన పనుల గురించి 3 పాయింట్ల సందేశం రాయండి.',
          hi: 'अपने काम के अंत का 3-बिंदु वाला संदेश लिखें।',
        },
        quiz: {
          question: {
            en: 'Which message helps a remote team lead the most?',
            te: 'రిమోట్ టీమ్ లీడ్‌కు ఏ సందేశం ఎక్కువ ఉపయోగపడుతుంది?',
            hi: 'रिमोट टीम लीडर के लिए कौन-सा संदेश सबसे उपयोगी है?',
          },
          options: [
            {
              en: '"Completed 25 customer calls today; 3 follow-ups scheduled for 10 AM tomorrow."',
              te: '"ఈరోజు 25 కస్టమర్ కాల్స్ పూర్తయ్యాయి; రేపు ఉదయం 10 గంటలకు 3 ఫాలో-అప్స్ ఉన్నాయి."',
              hi: '"आज 25 कस्टमर कॉल पूरे हुए; कल सुबह 10 बजे 3 फॉलो-अप तय हैं।"',
            },
            { en: '"Working on stuff."', te: '"పని చేస్తున్నాను."', hi: '"काम कर रही हूँ।"' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Specific counts and next steps eliminate follow-up confusion.',
            te: 'ఖచ్చితమైన సంఖ్యలు మరియు తదుపరి సమయం గందరగోళాన్ని తొలగిస్తాయి.',
            hi: 'सटीक संख्या और समय बताने से कोई भ्रम नहीं रहता।',
          },
        },
      },
      {
        id: 'cm-3',
        title: {
          en: '3. Handling Regional Language Support Professionally',
          te: '3. తెలుగు / హిందీలో ప్రొఫెషనల్ కస్టమర్ సపోర్ట్',
          hi: '3. क्षेत्रीय भाषाओं में प्रोफ़ेशनल कस्टमर सपोर्ट',
        },
        durationMinutes: 7,
        summary: {
          en: 'Your fluency in Telugu or Hindi is a major career asset! Many Indian startups, banks, and e-commerce platforms hire women specifically to guide regional customers clearly.',
          te: 'మీకు తెలుగు లేదా హిందీ స్పష్టంగా రావడం ఒక పెద్ద బలం! అనేక కంపెనీలు ప్రాంతీయ భాషలలో కస్టమర్లకు సహాయం చేసే మహిళలను నియమించుకుంటున్నాయి.',
          hi: 'तेलुगु या हिंदी पर आपकी पकड़ एक बड़ी ताकत है! कई कंपनियाँ क्षेत्रीय भाषाओं में ग्राहकों को समझाने के लिए महिलाओं को नियुक्त करती हैं।',
        },
        keyTakeaways: [
          {
            en: 'Use respectful pronouns ("మీరు" / "आप") and clear simple terms without jargon.',
            te: 'ఎల్లప్పుడూ గౌరవప్రదమైన పదాలను ("మీరు") ఉపయోగించండి.',
            hi: 'हमेशा सम्मानजनक शब्दों ("आप") और सरल भाषा का उपयोग करें।',
          },
        ],
        practicePrompt: {
          en: 'Explain how to reset a password in 3 simple sentences in your preferred language.',
          te: 'పాస్‌వర్డ్ మార్చుకోవడం ఎలాగో మీ భాషలో 3 సులభ వాక్యాలలో చెప్పండి.',
          hi: 'पासवर्ड रीसेट करने का तरीका अपनी भाषा में 3 सरल वाक्यों में बताएं।',
        },
        quiz: {
          question: {
            en: 'Why do employers value bilingual Telugu/Hindi + English speakers?',
            te: 'రెండు భాషలు మాట్లాడేవారిని కంపెనీలు ఎందుకు ఎక్కువగా కోరుకుంటాయి?',
            hi: 'कंपनियाँ दो भाषाएँ जानने वालों को क्यों प्राथमिकता देती हैं?',
          },
          options: [
            {
              en: 'They can support customers warmly in their native language while documenting notes in English.',
              te: 'కస్టమర్లతో వారి మాతృభాషలో మాట్లాడుతూనే, రికార్డులను ఇంగ్లీషులో నమోదు చేయగలరు.',
              hi: 'वे ग्राहकों से उनकी मातृभाषा में बात कर सकती हैं और रिपोर्ट अंग्रेज़ी में लिख सकती हैं।',
            },
            { en: 'They only work night shifts.', te: 'రాత్రి షిఫ్టుల కోసమే.', hi: 'केवल रात की शिफ्ट के लिए।' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Regional fluency plus basic English documentation is one of the highest-demand remote skill sets.',
            te: 'మాతృభాషా ప్రావీణ్యం మరియు ప్రాథమిక ఇంగ్లీష్ కలయికకు మార్కెట్లో మంచి డిమాండ్ ఉంది.',
            hi: 'मातृभाषा और बुनियादी अंग्रेज़ी का मेल रिमोट नौकरियों में बहुत मांग में है।',
          },
        },
      },
    ],
  },
  {
    id: 'course-digital-marketing',
    category: 'digital-marketing',
    title: {
      en: 'Digital Marketing & WhatsApp Business Growth',
      te: 'డిజిటల్ మార్కెటింగ్ & వాట్సాప్ బిజినెస్',
      hi: 'डिजिटल मार्केटिंग और व्हाट्सएप बिजनेस',
    },
    description: {
      en: 'Help local boutiques, tutors, and small brands grow online using Instagram reels captions, Canva posters, and WhatsApp product catalogs.',
      te: 'చిన్న వ్యాపారాలకు ఇన్‌స్టాగ్రామ్ పోస్టులు, కాన్వా డిజైన్లు మరియు వాట్సాప్ క్యాటలాగ్‌ల ద్వారా ఆన్‌లైన్ అమ్మకాలు పెంచడం నేర్చుకోండి.',
      hi: 'स्थानीय व्यवसायों के लिए इंस्टाग्राम पोस्ट, कैनवा डिज़ाइन और व्हाट्सएप कैटलॉग के ज़रिए ऑनलाइन बिक्री बढ़ाना सीखें।',
    },
    level: { en: 'Creative & Flexible', te: 'సృజనాత్మక నైపుణ్యం', hi: 'रचनात्मक कौशल' },
    unlocksSkills: ['digital-marketing', 'whatsapp-business'],
    lessons: [
      {
        id: 'dm-1',
        title: {
          en: '1. Setting Up a Clean WhatsApp Business Catalog',
          te: '1. వాట్సాప్ బిజినెస్ క్యాటలాగ్ తయారు చేయడం',
          hi: '1. व्हाट्सएप बिजनेस कैटलॉग बनाना',
        },
        durationMinutes: 9,
        summary: {
          en: 'Thousands of home-based boutiques and bakeries need part-time help organizing product photos, prices, and quick replies on WhatsApp Business.',
          te: 'ఇంటి నుండే వ్యాపారం చేసేవారికి వాట్సాప్ క్యాటలాగ్‌లో ఫోటోలు, ధరలు మరియు తక్షణ సమాధానాలు సర్దిపెట్టే సహాయకులు అవసరం.',
          hi: 'कई छोटे व्यवसाय प्रोडक्ट फ़ोटो, कीमत और त्वरित उत्तर व्यवस्थित करने के लिए पार्ट-टाइम सहायक रखते हैं।',
        },
        keyTakeaways: [
          {
            en: 'Every catalog item needs: 1 bright daylight photo, clear price, size/weight, and delivery timeline.',
            te: 'ప్రతి ఉత్పత్తికి స్పష్టమైన ఫోటో, ధర, మరియు డెలివరీ సమయం తప్పనిసరి.',
            hi: 'हर उत्पाद में साफ फ़ोटो, कीमत, आकार और डिलीवरी समय लिखा होना चाहिए।',
          },
        ],
        practicePrompt: {
          en: 'Write a 3-line product description for a handmade saree or homemade spice pack.',
          te: 'ఒక ఉత్పత్తికి ధర మరియు వివరాలతో 3 లైన్ల వివరణ రాయండి.',
          hi: 'किसी उत्पाद के लिए कीमत और विवरण के साथ 3 लाइन का कैप्शन लिखें।',
        },
        quiz: {
          question: {
            en: 'What makes a WhatsApp catalog convert more buyers?',
            te: 'వాట్సాప్ క్యాటలాగ్‌లో కొనుగోలుదారులకు ఏది నమ్మకాన్ని ఇస్తుంది?',
            hi: 'व्हाट्सएप कैटलॉग में ग्राहकों को सबसे ज़्यादा क्या पसंद आता है?',
          },
          options: [
            {
              en: 'Clear pricing, bright photos, and honest product details.',
              te: 'స్పష్టమైన ధర, మంచి ఫోటోలు మరియు నిజమైన వివరాలు.',
              hi: 'साफ कीमत, अच्छी रोशनी वाली फ़ोटो और पूरी जानकारी।',
            },
            { en: 'Asking customers to DM for every price.', te: 'ప్రతి ధరకు మెసేజ్ చేయమని చెప్పడం.', hi: 'हर कीमत के लिए अलग से मैसेज करने को कहना।' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Transparent pricing reduces back-and-forth messages and builds trust.',
            te: 'ధరలు స్పష్టంగా ఉంటే కస్టమర్లు త్వరగా ఆర్డర్ చేస్తారు.',
            hi: 'स्पष्ट कीमत बताने से ग्राहक जल्दी ऑर्डर करते हैं।',
          },
        },
      },
      {
        id: 'dm-2',
        title: {
          en: '2. Writing Engaging Social Captions & Hashtags',
          te: '2. ఆకర్షణీయమైన సోషల్ మీడియా క్యాప్షన్లు రాయడం',
          hi: '2. आकर्षक सोशल मीडिया कैप्शन और हैशटैग लिखना',
        },
        durationMinutes: 8,
        summary: {
          en: 'Follow the Hook → Value → Call-to-Action structure for Instagram and Facebook posts. Keep paragraphs short with 5 relevant local hashtags.',
          te: 'ఇన్‌స్టాగ్రామ్ పోస్టుల కోసం Hook → వివరాలు → ఆర్డర్ లింక్ అనే పద్ధతిని అనుసరించండి.',
          hi: 'पोस्ट लिखते समय Hook → लाभ → कॉल-टू-एक्शन का तरीका अपनाएं और 5 स्थानीय हैशटैग जोड़ें।',
        },
        keyTakeaways: [
          {
            en: 'Always end a business post with what to do next (e.g., "Message us on WhatsApp to book").',
            te: 'పోస్ట్ చివరిలో "ఆర్డర్ కోసం మెసేజ్ చేయండి" వంటి స్పష్టమైన సూచన ఉంచండి.',
            hi: 'पोस्ट के अंत में स्पष्ट बताएं कि ग्राहक को आगे क्या करना है।',
          },
        ],
        practicePrompt: {
          en: 'Write an Instagram caption promoting a weekend children’s art class.',
          te: 'పిల్లల ఆర్ట్ క్లాస్ కోసం ఒక చిన్న ఇన్‌స్టాగ్రామ్ క్యాప్షన్ రాయండి.',
          hi: 'बच्चों की आर्ट क्लास के प्रचार के लिए एक इंस्टाग्राम कैप्शन लिखें।',
        },
        quiz: {
          question: {
            en: 'What is a Call-to-Action (CTA) in digital marketing?',
            te: 'డిజిటల్ మార్కెటింగ్‌లో Call-to-Action (CTA) అంటే ఏమిటి?',
            hi: 'डिजिटल मार्केटिंग में Call-to-Action (CTA) क्या होता है?',
          },
          options: [
            {
              en: 'A clear instruction telling the viewer what step to take next, like "Order Now".',
              te: 'చూసేవారికి తదుపరి ఏం చేయాలో చెప్పే సూచన (ఉదా: "ఇప్పుడే ఆర్డర్ చేయండి").',
              hi: 'दर्शक को अगला कदम बताने वाला वाक्य, जैसे "अभी ऑर्डर करें"।',
            },
            { en: 'A phone alarm.', te: 'ఫోన్ అలారం.', hi: 'फ़ोन का अलार्म।' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Every effective marketing post guides interested readers to a clear action.',
            te: 'ప్రతి మంచి మార్కెటింగ్ పోస్ట్ కస్టమర్‌ను ఆర్డర్ వైపు నడిపిస్తుంది.',
            hi: 'हर अच्छी पोस्ट पाठक को स्पष्ट अगले कदम की ओर ले जाती है।',
          },
        },
      },
      {
        id: 'dm-3',
        title: {
          en: '3. Designing Simple Posters on Mobile (Canva Basics)',
          te: '3. మొబైల్‌లో సులభమైన పోస్టర్ డిజైన్ (Canva బేసిక్స్)',
          hi: '3. मोबाइल से सरल पोस्टर डिज़ाइन (Canva बेसिक्स)',
        },
        durationMinutes: 10,
        summary: {
          en: 'You do not need expensive software to create festival offers or class flyers. Use free Canva templates with 2 readable fonts and plenty of breathing room.',
          te: 'ఖరీదైన సాఫ్ట్‌వేర్ లేకుండానే ఉచిత Canva టెంప్లేట్‌లతో అందమైన పోస్టర్లు తయారు చేయవచ్చు.',
          hi: 'बिना महंगे सॉफ्टवेयर के Canva के मुफ़्त टेम्पलेट से सुंदर फ़्लायर और ऑफर पोस्टर बनाए जा सकते हैं।',
        },
        keyTakeaways: [
          {
            en: 'Limit each poster to 1 headline, 1 image, and 1 contact detail so it stays readable on phones.',
            te: 'పోస్టర్‌లో ఎక్కువ టెక్స్ట్ పెట్టకండి — ఒక శీర్షిక, ఒక ఫోటో మరియు ఫోన్ నంబర్ చాలు.',
            hi: 'पोस्टर पर कम टेक्स्ट रखें ताकि मोबाइल स्क्रीन पर आसानी से पढ़ा जा सके।',
          },
        ],
        practicePrompt: {
          en: 'Sketch or plan a 3-element poster layout for a local home-tuition service.',
          te: 'హోమ్ ట్యూషన్ కోసం 3 భాగాలతో ఒక పోస్టర్ ఆలోచన రాయండి.',
          hi: 'होम ट्यूशन सेवा के लिए 3 तत्वों वाला एक पोस्टर लेआउट प्लान करें।',
        },
        quiz: {
          question: {
            en: 'Which design rule makes mobile flyers easiest to read?',
            te: 'మొబైల్ పోస్టర్లు సులభంగా చదవడానికి ఏ నియమం పాటించాలి?',
            hi: 'मोबाइल पर पोस्टर आसानी से पढ़ने योग्य बनाने का मुख्य नियम क्या है?',
          },
          options: [
            {
              en: 'High text contrast and generous empty space around the headline.',
              te: 'స్పష్టమైన రంగు కాంట్రాస్ట్ మరియు ఖాళీ స్థలం ఉంచడం.',
              hi: 'साफ रंग कंट्रास्ट और हेडलाइन के आसपास खाली जगह।',
            },
            { en: 'Using 7 different bright fonts.', te: '7 రకాల రంగుల ఫాంట్లు వాడటం.', hi: '7 अलग-अलग चमकदार फ़ॉन्ट उपयोग करना।' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Simplicity and contrast make small-screen graphics look professional.',
            te: 'సరళత మరియు కాంట్రాస్ట్ డిజైన్‌ను ప్రొఫెషనల్‌గా మారుస్తాయి.',
            hi: 'सादगी और अच्छा कंट्रास्ट डिज़ाइन को प्रोफ़ेशनल बनाता है।',
          },
        },
      },
    ],
  },
  {
    id: 'course-job-oriented',
    category: 'job-oriented',
    title: {
      en: 'Job-Oriented Readiness: Data Entry, Tutoring & Freelancing',
      te: 'ఉద్యోగ-ఆధారిత నైపుణ్యాలు: డేటా ఎంట్రీ, ఆన్‌లైన్ బోధన & ఫ్రీలాన్సింగ్',
      hi: 'रोजगार-उन्मुख कौशल: डेटा एंट्री, ऑनलाइन शिक्षण और फ्रीलांसिंग',
    },
    description: {
      en: 'Bridge your skills directly into paid remote work — from accurate catalog data entry to online school tutoring and client onboarding.',
      te: 'మీ నైపుణ్యాలను ఆదాయంగా మార్చుకోండి — డేటా ఎంట్రీ, ఆన్‌లైన్ ట్యూషన్ మరియు ఫ్రీలాన్స్ పనుల కోసం పూర్తి మార్గదర్శి.',
      hi: 'अपने कौशल को सीधे आय में बदलें — डेटा एंट्री, ऑनलाइन ट्यूशन और फ्रीलांस काम की पूरी तैयारी।',
    },
    level: { en: 'Career Launchpad', te: 'కెరీర్ లాంచ్‌ప్యాడ్', hi: 'करियर लॉन्चपैड' },
    unlocksSkills: ['data-entry', 'online-tutoring'],
    lessons: [
      {
        id: 'jo-1',
        title: {
          en: '1. E-Commerce Product Listing & Catalog Data Entry',
          te: '1. ఈ-కామర్స్ ప్రొడక్ట్ లిస్టింగ్ & డేటా ఎంట్రీ',
          hi: '1. ई-कॉमर्स प्रोडक्ट लिस्टिंग और डेटा एंट्री',
        },
        durationMinutes: 10,
        summary: {
          en: 'Online sellers hire remote assistants to enter product titles, sizes, SKU codes, and stock counts into spreadsheets accurately. Learn how SKU codes and validation checks work.',
          te: 'ఆన్‌లైన్ దుకాణాలు తమ ఉత్పత్తుల పేర్లు, సైజులు మరియు స్టాక్ వివరాలను షీట్లలో నమోదు చేయడానికి ఇంటి నుండి పనిచేసే వారిని తీసుకుంటాయి.',
          hi: 'ऑनलाइन विक्रेता उत्पादों के नाम, साइज, SKU कोड और स्टॉक संख्या दर्ज करने के लिए रिमोट सहायक रखते हैं।',
        },
        keyTakeaways: [
          {
            en: 'Standardize units (e.g., always write "500 g" instead of mixing "500gm" and "half kg").',
            te: 'యూనిట్లను ఒకే రకంగా రాయండి (ఉదా: ఎప్పుడూ "500 g").',
            hi: 'इकाइयों को एक समान लिखें (जैसे हमेशा "500 g")।',
          },
        ],
        practicePrompt: {
          en: 'Format 3 sample grocery items with consistent Name, Weight, and Price columns.',
          te: '3 కిరాణా వస్తువులను పేరు, బరువు మరియు ధర కాలమ్‌లతో వరుసగా రాయండి.',
          hi: '3 किराना वस्तुओं को नाम, वजन और कीमत के एकसमान कॉलम में लिखें।',
        },
        quiz: {
          question: {
            en: 'Why do catalog teams use consistent formatting like "500 g"?',
            te: 'క్యాటలాగ్‌లలో ఒకే విధమైన ఫార్మాటింగ్ ఎందుకు అవసరం?',
            hi: 'कैटलॉग में एकसमान फ़ॉर्मेटिंग क्यों ज़रूरी है?',
          },
          options: [
            {
              en: 'So website search filters and price comparisons work accurately.',
              te: 'వెబ్‌సైట్ సెర్చ్ ఫిల్టర్లు సరిగ్గా పని చేయడానికి.',
              hi: 'ताकि वेबसाइट के सर्च फ़िल्टर सही से काम करें।',
            },
            { en: 'To make files bigger.', te: 'ఫైల్ సైజు పెంచడానికి.', hi: 'फ़ाइल बड़ी करने के लिए।' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Clean structured data powers accurate e-commerce search.',
            te: 'శుభ్రమైన డేటా ఆన్‌లైన్ షాపింగ్‌ను సులభతరం చేస్తుంది.',
            hi: 'व्यवस्थित डेटा से ऑनलाइन खोज और तुलना सही होती है।',
          },
        },
      },
      {
        id: 'jo-2',
        title: {
          en: '2. Structuring a 40-Minute Online Tutoring Session',
          te: '2. 40 నిమిషాల ఆన్‌లైన్ ట్యూషన్ క్లాస్ నిర్వహణ',
          hi: '2. 40 मिनट की ऑनलाइन ट्यूशन क्लास की योजना',
        },
        durationMinutes: 9,
        summary: {
          en: 'Online tutoring is ideal for mothers because classes fit school after-hours. Structure every session as: 5 min Warmup, 20 min Concept with examples, 10 min Guided practice, 5 min Parent/student recap.',
          te: 'పిల్లల స్కూల్ సమయం తర్వాత ఆన్‌లైన్ ట్యూషన్ చెప్పడం తల్లులకు ఎంతో అనుకూలం. 5 ని. వార్మప్, 20 ని. పాఠం, 10 ని. సాధన, 5 ని. సమీక్షగా విభజించండి.',
          hi: 'माताओं के लिए ऑनलाइन ट्यूशन बेहतरीन विकल्प है। क्लास को 5 मिनट रिवीजन, 20 मिनट विषय, 10 मिनट अभ्यास और 5 मिनट सारांश में बांटें।',
        },
        keyTakeaways: [
          {
            en: 'Teaching regional languages (Telugu/Hindi), early phonics, or primary math is in steady demand.',
            te: 'తెలుగు, హిందీ, ఇంగ్లీష్ ఫోనిక్స్ మరియు ప్రాథమిక గణిత బోధనకు మంచి డిమాండ్ ఉంది.',
            hi: 'हिंदी, तेलुगु, अंग्रेज़ी फ़ोनिक्स और प्राथमिक गणित की ऑनलाइन ट्यूशन की अच्छी मांग है।',
          },
        ],
        practicePrompt: {
          en: 'Outline a 15-minute demo topic you feel confident teaching to a Class 4 student.',
          te: '4వ తరగతి విద్యార్థికి మీరు చెప్పగల ఒక 15 నిమిషాల డెమో పాఠాన్ని ప్లాన్ చేయండి.',
          hi: 'कक्षा 4 के छात्र को पढ़ाने के लिए 15 मिनट का एक डेमो टॉपिक तैयार करें।',
        },
        quiz: {
          question: {
            en: 'What builds strong trust with parents during online tutoring?',
            te: 'ఆన్‌లైన్ ట్యూషన్‌లో తల్లిదండ్రుల నమ్మకాన్ని ఏది గెలుచుకుంటుంది?',
            hi: 'ऑनलाइन ट्यूशन में माता-पिता का भरोसा किससे बढ़ता है?',
          },
          options: [
            {
              en: 'Punctual starts and a brief weekly progress note on what the child learned.',
              te: 'సమయానికి క్లాస్ ప్రారంభించడం మరియు వారాంతపు పురోగతి వివరాలు పంచుకోవడం.',
              hi: 'समय पर क्लास शुरू करना और बच्चे की साप्ताहिक प्रगति साझा करना।',
            },
            { en: 'Giving 2 hours of homework daily.', te: 'రోజూ 2 గంటల హోంవర్క్ ఇవ్వడం.', hi: 'रोज़ 2 घंटे का होमवर्क देना।' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Clear communication with parents leads to long-term referrals.',
            te: 'తల్లిదండ్రులతో స్పష్టమైన సంప్రదింపులు మీకు మరిన్ని అవకాశాలు తెస్తాయి.',
            hi: 'माता-पिता से नियमित संवाद से लंबे समय तक छात्र मिलते हैं।',
          },
        },
      },
      {
        id: 'jo-3',
        title: {
          en: '3. Building a Simple Portfolio & Setting Weekly Income Goals',
          te: '3. సింపుల్ పోర్ట్‌ఫోలియో & వారపు ఆదాయ లక్ష్యాలు',
          hi: '3. सरल पोर्टफोलियो और साप्ताहिक आय लक्ष्य',
        },
        durationMinutes: 8,
        summary: {
          en: 'Whether applying for part-time jobs or freelance tasks, prepare 2 sample work items (a sample spreadsheet, a Canva flyer, or a short teaching video) and track your weekly hours and earnings.',
          te: 'పార్ట్-టైమ్ లేదా ఫ్రీలాన్స్ పనుల కోసం మీ 2 నమూనా పనులను సిద్ధంగా ఉంచుకుని, మీ వారపు ఆదాయ లక్ష్యాన్ని ప్లాన్ చేసుకోండి.',
          hi: 'पार्ट-टाइम या फ्रीलांस काम के लिए अपने 2 सैंपल काम तैयार रखें और अपनी साप्ताहिक आय व घंटों का लक्ष्य तय करें।',
        },
        keyTakeaways: [
          {
            en: 'Even 3–4 focused hours a day can grow into ₹12,000–₹25,000/month steadily.',
            te: 'రోజుకు 3–4 గంటల క్రమశిక్షణతో నెలకు ₹12,000–₹25,000 వరకు సంపాదించవచ్చు.',
            hi: 'रोज़ाना 3–4 घंटे के नियमित काम से महीने में ₹12,000–₹25,000 तक कमाया जा सकता है।',
          },
        ],
        practicePrompt: {
          en: 'Pick one target monthly income and divide it into realistic weekly work hours.',
          te: 'మీ నెలవారీ ఆదాయ లక్ష్యాన్ని ఎంచుకుని, వారపు గంటలుగా విభజించండి.',
          hi: 'अपना मासिक आय लक्ष्य चुनें और उसके अनुसार साप्ताहिक कार्य घंटे तय करें।',
        },
        quiz: {
          question: {
            en: 'How can a beginner without prior office experience prove her readiness?',
            te: 'గత ఆఫీసు అనుభవం లేని మహిళ తన సామర్థ్యాన్ని ఎలా నిరూపించుకోవచ్చు?',
            hi: 'बिना पिछले ऑफिस अनुभव के कोई महिला अपनी तैयारी कैसे दिखा सकती है?',
          },
          options: [
            {
              en: 'By showing 1–2 small practice samples created during her skill lessons.',
              te: 'నేర్చుకునేటప్పుడు తయారు చేసిన 1–2 నమూనా పనులను చూపించడం ద్వారా.',
              hi: 'सीखने के दौरान बनाए गए 1–2 छोटे अभ्यास सैंपल दिखाकर।',
            },
            { en: 'Waiting 2 years before applying.', te: 'దరఖాస్తు చేయడానికి 2 ఏళ్లు వేచి ఉండటం.', hi: 'आवेदन करने के लिए 2 साल इंतजार करके।' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Practical samples speak louder than long resumes for flexible roles.',
            te: 'మీరు చేసిన చిన్న నమూనా పని మీ ప్రతిభను వెంటనే చూపిస్తుంది.',
            hi: 'आपके बनाए व्यावहारिक सैंपल बड़े रिज्यूमे से ज़्यादा असर डालते हैं।',
          },
        },
      },
    ],
  },
];
