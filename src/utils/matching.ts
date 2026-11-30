import {
  Course,
  EducationLevel,
  JobListing,
  JobMatchResult,
  Language,
  SkillId,
  UserProfile,
  VoiceActionSuggestion,
} from '../types';
import { SKILL_LABELS } from '../data/translations';

const EDUCATION_RANK: Record<EducationLevel, number> = {
  '10th-pass': 1,
  '12th-pass': 2,
  diploma: 3,
  graduate: 4,
  postgraduate: 5,
};

export function matchJobsToProfile(
  jobs: JobListing[],
  profile: UserProfile,
  courses: Course[]
): JobMatchResult[] {
  const userSkills = new Set<SkillId>(profile.skills);
  const userEduRank = EDUCATION_RANK[profile.education] ?? 1;

  return jobs
    .map((job) => {
      const matchedSkills = job.requiredSkills.filter((s) => userSkills.has(s));
      const missingSkills = job.requiredSkills.filter((s) => !userSkills.has(s));
      const skillRatio =
        job.requiredSkills.length > 0 ? matchedSkills.length / job.requiredSkills.length : 1;

      const meetsEducation = userEduRank >= (EDUCATION_RANK[job.minEducation] ?? 1);
      const matchesWorkType =
        profile.workPreferences.length === 0 ||
        profile.workPreferences.includes(job.workType);

      const rawScore =
        skillRatio * 75 + (meetsEducation ? 15 : 5) + (matchesWorkType ? 10 : 0);
      const matchPercentage = Math.min(100, Math.round(rawScore));

      const recommendedCourses = courses.filter((course) => {
        const unlocksNeeded = course.unlocksSkills.some((s) => missingSkills.includes(s));
        const directlyMapped = job.recommendedCourseIds.includes(course.id);
        return unlocksNeeded || (missingSkills.length > 0 && directlyMapped);
      });

      return {
        job,
        matchPercentage,
        matchedSkills,
        missingSkills,
        meetsEducation,
        matchesWorkType,
        recommendedCourses: recommendedCourses.slice(0, 2),
      };
    })
    .sort((a, b) => b.matchPercentage - a.matchPercentage);
}

export function analyzeVoiceQuery(
  rawQuery: string,
  language: Language,
  profile: UserProfile,
  jobs: JobListing[],
  courses: Course[]
): {
  responseText: string;
  suggestions: VoiceActionSuggestion[];
} {
  const q = rawQuery.toLowerCase().trim();
  const matches = matchJobsToProfile(jobs, profile, courses);
  const suggestions: VoiceActionSuggestion[] = [];

  const wantsWfh =
    q.includes('home') ||
    q.includes('wfh') ||
    q.includes('remote') ||
    q.includes('ఇంటి') ||
    q.includes('ఇంట్లో') ||
    q.includes('घर');
  const wantsPartTime =
    q.includes('part') ||
    q.includes('hours') ||
    q.includes('flexible') ||
    q.includes('పార్ట్') ||
    q.includes('గంట') ||
    q.includes('సౌకర్య') ||
    q.includes('पार्ट') ||
    q.includes('घंटे') ||
    q.includes('लचील');
  const wantsEnglish =
    q.includes('english') ||
    q.includes('spoken') ||
    q.includes('ఇంగ్లీష్') ||
    q.includes('అంగ్ల') ||
    q.includes('ఆంగ్ల') ||
    q.includes('अंग्रेजी') ||
    q.includes('अंग्रेज़ी') ||
    q.includes('इंग्लिश');
  const wantsComputer =
    q.includes('computer') ||
    q.includes('typing') ||
    q.includes('excel') ||
    q.includes('sheet') ||
    q.includes('data') ||
    q.includes('కంప్యూటర్') ||
    q.includes('టైపింగ్') ||
    q.includes('డేటా') ||
    q.includes('कंप्यूटर') ||
    q.includes('टाइपिंग') ||
    q.includes('डेटा');
  const wantsMarketing =
    q.includes('marketing') ||
    q.includes('whatsapp') ||
    q.includes('social') ||
    q.includes('మార్కెటింగ్') ||
    q.includes('వాట్సాప్') ||
    q.includes('मार्केटिंग') ||
    q.includes('व्हाट्सएप');
  const wantsDigital =
    q.includes('digital') ||
    q.includes('email') ||
    q.includes('upi') ||
    q.includes('scam') ||
    q.includes('డిజిటల్') ||
    q.includes('ఇమెయిల్') ||
    q.includes('डिजिटल') ||
    q.includes('ईमेल');
  const wantsTutor =
    q.includes('teach') ||
    q.includes('tutor') ||
    q.includes('బోధ') ||
    q.includes('ట్యూషన్') ||
    q.includes('చదువు చెప్ప') ||
    q.includes('पढ़ा') ||
    q.includes('ट्यूशन') ||
    q.includes('शिक्षण');
  const wantsProfile =
    q.includes('profile') ||
    q.includes('education') ||
    q.includes('qualification') ||
    q.includes('ప్రొఫైల్') ||
    q.includes('చదువు') ||
    q.includes('విద్యార్హత') ||
    q.includes('प्रोफ़ाइल') ||
    q.includes('शिक्षा') ||
    q.includes('योग्यता');
  const wantsJob =
    q.includes('job') ||
    q.includes('work') ||
    q.includes('salary') ||
    q.includes('earn') ||
    q.includes('ఉద్యోగ') ||
    q.includes('పని') ||
    q.includes('జీతం') ||
    q.includes('సంపాద') ||
    q.includes('नौकरी') ||
    q.includes('काम') ||
    q.includes('सैलरी') ||
    q.includes('कमा');
  const wantsLearn =
    q.includes('learn') ||
    q.includes('course') ||
    q.includes('skill') ||
    q.includes('lesson') ||
    q.includes('నేర్చు') ||
    q.includes('కోర్సు') ||
    q.includes('పాఠ') ||
    q.includes('నైపుణ్య') ||
    q.includes('सीख') ||
    q.includes('कोर्स') ||
    q.includes('पाठ') ||
    q.includes('कौशल');

  // 1. Specific Course / Skill intents
  if (wantsEnglish) {
    const course = courses.find((c) => c.category === 'spoken-english')!;
    suggestions.push({
      type: 'course',
      courseId: course.id,
      label: {
        en: 'Open Spoken English Course',
        te: 'స్పోకెన్ ఇంగ్లీష్ కోర్సు తెరవండి',
        hi: 'स्पोकन इंग्लिश कोर्स खोलें',
      },
    });
    const text = {
      en: `I found our beginner friendly "${course.title.en}" track with 3 short audio supported lessons. Completing it unlocks Spoken English on your profile and opens higher paying tutoring and support jobs.`,
      te: `మీ కోసం "${course.title.te}" కోర్సు సిద్ధంగా ఉంది. ఇందులో 3 సులభమైన పాఠాలు ఉన్నాయి. దీన్ని పూర్తి చేస్తే మీ ప్రొఫైల్‌లో స్పోకెన్ ఇంగ్లీష్ నైపుణ్యం చేరుతుంది.`,
      hi: `आपके लिए "${course.title.hi}" कोर्स तैयार है। इसमें 3 आसान ऑडियो पाठ हैं, जिन्हें पूरा करने पर आपकी प्रोफ़ाइल में स्पोकन इंग्लिश जुड़ जाएगा।`,
    };
    return { responseText: text[language], suggestions };
  }

  if (wantsMarketing) {
    const course = courses.find((c) => c.category === 'digital-marketing')!;
    const matchingJob = matches.find((m) => m.job.id === 'job-social-whatsapp-coordinator');
    suggestions.push({
      type: 'course',
      courseId: course.id,
      label: {
        en: 'Start Digital Marketing Course',
        te: 'డిజిటల్ మార్కెటింగ్ ప్రారంభించండి',
        hi: 'डिजिटल मार्केटिंग शुरू करें',
      },
    });
    if (matchingJob) {
      suggestions.push({
        type: 'job',
        jobId: matchingJob.job.id,
        label: {
          en: `View ${matchingJob.job.title.en}`,
          te: matchingJob.job.title.te,
          hi: matchingJob.job.title.hi,
        },
      });
    }
    const text = {
      en: `Digital marketing and WhatsApp Business catalog management are great 3 hour a day roles for mothers. Start the "${course.title.en}" course and check the WhatsApp Store Coordinator opening.`,
      te: `రోజుకు 3 గంటలు చేసే వాట్సాప్ బిజినెస్ మరియు డిజిటల్ మార్కెటింగ్ ఉద్యోగాలు తల్లులకు ఎంతో అనుకూలం. "${course.title.te}" కోర్సుతో ప్రారంభించి వాట్సాప్ స్టోర్ కోఆర్డినేటర్ ఉద్యోగాన్ని చూడండి.`,
      hi: `रोज़ाना 3 घंटे का डिजिटल मार्केटिंग और व्हाट्सएप कैटलॉग काम माताओं के लिए बहुत उपयुक्त है। "${course.title.hi}" कोर्स से शुरुआत करें और व्हाट्सएप स्टोर समन्वयक पद देखें।`,
    };
    return { responseText: text[language], suggestions };
  }

  if (wantsComputer) {
    const course = courses.find((c) => c.category === 'basic-computer')!;
    const dataJob = matches.find((m) => m.job.id === 'job-catalog-data-entry');
    suggestions.push({
      type: 'course',
      courseId: course.id,
      label: {
        en: 'Open Basic Computer Skills',
        te: 'కంప్యూటర్ నైపుణ్యాలు తెరవండి',
        hi: 'कंप्यूटर कौशल खोलें',
      },
    });
    if (dataJob) {
      suggestions.push({
        type: 'job',
        jobId: dataJob.job.id,
        label: {
          en: `View ${dataJob.job.title.en}`,
          te: dataJob.job.title.te,
          hi: dataJob.job.title.hi,
        },
      });
    }
    const text = {
      en: `Our "${course.title.en}" course covers folders, typing accuracy, and simple spreadsheet totals. Those skills match directly with remote Product Catalog and Data Entry roles paying ₹12,000–₹16,000/month.`,
      te: `"${course.title.te}" కోర్సులో ఫోల్డర్లు, టైపింగ్ మరియు స్ప్రెడ్‌షీట్ బేసిక్స్ నేర్చుకోవచ్చు. ఇది ఇంటి నుండి చేసే డేటా ఎంట్రీ ఉద్యోగాలకు ₹12,000–₹16,000/నెల వేతనంతో నేరుగా ఉపయోగపడుతుంది.`,
      hi: `"${course.title.hi}" कोर्स में फ़ोल्डर, टाइपिंग और स्प्रेडशीट सिखाया जाता है। यह घर से डेटा एंट्री की नौकरियों के लिए ₹12,000–₹16,000/माह वेतन के साथ सीधा उपयोगी है।`,
    };
    return { responseText: text[language], suggestions };
  }

  if (wantsDigital) {
    const course = courses.find((c) => c.category === 'digital-literacy')!;
    suggestions.push({
      type: 'course',
      courseId: course.id,
      label: {
        en: 'Open Digital Literacy Course',
        te: 'డిజిటల్ అక్షరాస్యత తెరవండి',
        hi: 'डिजिटल साक्षरता खोलें',
      },
    });
    const text = {
      en: `Learn professional email writing, spotting fake job scams, online payment safety, and video meeting etiquette in "${course.title.en}".`,
      te: `"${course.title.te}" లో ప్రొఫెషనల్ ఇమెయిల్, ఆన్‌లైన్ చెల్లింపు భద్రత మరియు నకిలీ ఉద్యోగాలను గుర్తించడం సులభంగా నేర్చుకోండి.`,
      hi: `"${course.title.hi}" में प्रोफ़ेशनल ईमेल लिखना, ऑनलाइन भुगतान सुरक्षा और नकली नौकरियों से बचना सीखें।`,
    };
    return { responseText: text[language], suggestions };
  }

  if (wantsTutor) {
    const course = courses.find((c) => c.category === 'job-oriented')!;
    const tutorJob = matches.find((m) => m.job.id === 'job-online-tutor');
    if (tutorJob) {
      suggestions.push({
        type: 'job',
        jobId: tutorJob.job.id,
        label: {
          en: `View ${tutorJob.job.title.en}`,
          te: tutorJob.job.title.te,
          hi: tutorJob.job.title.hi,
        },
      });
    }
    suggestions.push({
      type: 'course',
      courseId: course.id,
      label: {
        en: 'Open Online Tutoring Lesson',
        te: 'ఆన్‌లైన్ బోధన పాఠం తెరవండి',
        hi: 'ऑनलाइन शिक्षण पाठ खोलें',
      },
    });
    const text = {
      en: `Online tutoring for 2 to 3 evening hours pays ₹15,000–₹24,000/month. Check our Online Primary Math and Language Tutor listing and the tutoring guide.`,
      te: `సాయంత్రం 2 నుంచి 3 గంటలు ఆన్‌లైన్ ట్యూషన్ చెప్పడం ద్వారా ₹15,000–₹24,000/నెల సంపాదించవచ్చు. వివరాల కోసం ఉద్యోగ జాబితా మరియు పాఠాన్ని చూడండి.`,
      hi: `शाम को 2 से 3 घंटे ऑनलाइन ट्यूशन पढ़ाकर ₹15,000–₹24,000/माह कमाया जा सकता है। नीचे ट्यूटर नौकरी और पाठ देखें।`,
    };
    return { responseText: text[language], suggestions };
  }

  // 2. Profile intents
  if (wantsProfile) {
    suggestions.push({
      type: 'navigate',
      targetSection: 'profile',
      label: {
        en: 'Open My Profile',
        te: 'నా ప్రొఫైల్ తెరవండి',
        hi: 'मेरी प्रोफ़ाइल खोलें',
      },
    });
    const currentSkillNames = profile.skills.map((s) => SKILL_LABELS[s][language]).join(', ');
    const hoursMap = {
      '2-3': { en: '2 to 3 hours per day', te: 'రోజుకు 2 నుంచి 3 గంటలు', hi: '2 से 3 घंटे प्रतिदिन' },
      '4-5': { en: '4 to 5 hours per day', te: 'రోజుకు 4 నుంచి 5 గంటలు', hi: '4 से 5 घंटे प्रतिदिन' },
      '6-8': { en: '6 to 8 hours per day', te: 'రోజుకు 6 నుంచి 8 గంటలు', hi: '6 से 8 घंटे प्रतिदिन' },
    }[profile.workingHours];

    const text = {
      en: `Your profile currently lists ${profile.skills.length} skills, ${currentSkillNames || 'none yet'}, with ${hoursMap.en} availability. Update your education or preferred hours anytime in My Profile.`,
      te: `మీ ప్రొఫైల్‌లో ప్రస్తుతం ${profile.skills.length} నైపుణ్యాలు ఉన్నాయి, ${currentSkillNames || 'ఇంకా ఏవీ లేవు'}, మరియు ${hoursMap.te} పని సమయం ఉంది. మీరు ఎప్పుడైనా మీ చదువు మరియు సమయాన్ని అప్‌డేట్ చేయవచ్చు.`,
      hi: `आपकी प्रोफ़ाइल में अभी ${profile.skills.length} कौशल दर्ज हैं, ${currentSkillNames || 'कोई नहीं'}, और ${hoursMap.hi} का समय तय है। आप अपनी शिक्षा और समय कभी भी अपडेट कर सकती हैं।`,
    };
    return { responseText: text[language], suggestions };
  }

  // 3. Job / WFH / Part-time intents
  if (wantsJob || wantsWfh || wantsPartTime) {
    const filtered = wantsWfh
      ? matches.filter((m) => m.job.workType === 'work-from-home')
      : wantsPartTime
        ? matches.filter((m) => m.job.workType === 'part-time' || m.job.workType === 'flexible')
        : matches;

    const top = (filtered.length > 0 ? filtered : matches).slice(0, 2);
    top.forEach((m) => {
      suggestions.push({
        type: 'job',
        jobId: m.job.id,
        label: {
          en: `${m.job.title.en} (${m.matchPercentage}% match)`,
          te: `${m.job.title.te} (${m.matchPercentage}% మ్యాచ్)`,
          hi: `${m.job.title.hi} (${m.matchPercentage}% मिलान)`,
        },
      });
    });

    if (top[0]?.recommendedCourses[0]) {
      const rec = top[0].recommendedCourses[0];
      suggestions.push({
        type: 'course',
        courseId: rec.id,
        label: {
          en: `Boost match: ${rec.title.en}`,
          te: `మ్యాచ్ పెంచుకోండి: ${rec.title.te}`,
          hi: `मिलान बढ़ाएं: ${rec.title.hi}`,
        },
      });
    }

    const filterLabel = wantsWfh
      ? { en: 'work from home', te: 'ఇంటి నుండి చేసే', hi: 'घर से काम करने वाली' }
      : wantsPartTime
        ? { en: 'part time and flexible', te: 'పార్ట్-టైమ్ మరియు సౌకర్యవంతమైన', hi: 'पार्ट-टाइम और लचीली' }
        : { en: 'recommended', te: 'మీకు సరిపోయే', hi: 'उपयुक्त' };

    const text = {
      en: `Based on your ${profile.skills.length} skills, your top ${filterLabel.en} match is ${top[0].job.title.en} at ${top[0].job.company}, with ${top[0].matchPercentage}% skill match and pay of ${top[0].job.monthlyPayInr}/month.`,
      te: `మీ ${profile.skills.length} నైపుణ్యాల ఆధారంగా, మీకు ${filterLabel.te} ఉత్తమ ఉద్యోగం ${top[0].job.title.te}. ఇది ${top[0].matchPercentage}% నైపుణ్య మ్యాచ్ మరియు ${top[0].job.monthlyPayInr}/నెల వేతనం అందిస్తుంది.`,
      hi: `आपके ${profile.skills.length} कौशलों के आधार पर सबसे उपयुक्त ${filterLabel.hi} नौकरी ${top[0].job.title.hi} है, जिसमें ${top[0].matchPercentage}% कौशल मिलान और ${top[0].job.monthlyPayInr}/माह वेतन है।`,
    };
    return { responseText: text[language], suggestions };
  }

  // 4. General learning intent or fallback guidance
  if (wantsLearn) {
    suggestions.push({
      type: 'navigate',
      targetSection: 'learn',
      label: {
        en: 'Go to Learning Dashboard',
        te: 'అభ్యాస కేంద్రానికి వెళ్ళండి',
        hi: 'कौशल डैशबोर्ड पर जाएं',
      },
    });
  }

  const topMatch = matches[0];
  if (suggestions.length === 0) {
    suggestions.push(
      {
        type: 'navigate',
        targetSection: 'learn',
        label: {
          en: 'Explore 6 Skill Courses',
          te: '6 నైపుణ్య కోర్సులు చూడండి',
          hi: '6 कौशल कोर्स देखें',
        },
      },
      {
        type: 'job',
        jobId: topMatch.job.id,
        label: {
          en: `Top Job Match: ${topMatch.job.title.en}`,
          te: `ఉత్తమ ఉద్యోగం: ${topMatch.job.title.te}`,
          hi: `शीर्ष नौकरी: ${topMatch.job.title.hi}`,
        },
      }
    );
  }

  const defaultText = {
    en: `You said: ${rawQuery}. You can explore our 6 skill tracks including Spoken English, Digital Literacy, Computer Skills, Communication, Digital Marketing, and Job Readiness, or view your ${topMatch.matchPercentage}% match for ${topMatch.job.title.en}.`,
    te: `మీరు చెప్పినది: ${rawQuery}. మీరు స్పోకెన్ ఇంగ్లీష్, డిజిటల్ అక్షరాస్యత, కంప్యూటర్ నైపుణ్యాలు, కమ్యూనికేషన్ మరియు డిజిటల్ మార్కెటింగ్ కోర్సులను నేర్చుకోవచ్చు లేదా మీకు ${topMatch.matchPercentage}% సరిపోయే ${topMatch.job.title.te} ఉద్యోగాన్ని చూడవచ్చు.`,
    hi: `आपने कहा: ${rawQuery}। आप स्पोकन इंग्लिश, डिजिटल साक्षरता, कंप्यूटर कौशल, संवाद और डिजिटल मार्केटिंग जैसे 6 कोर्स देख सकती हैं या अपनी ${topMatch.matchPercentage}% मिलान वाली नौकरी ${topMatch.job.title.hi} देख सकती हैं।`,
  };
  return { responseText: defaultText[language], suggestions };
}
