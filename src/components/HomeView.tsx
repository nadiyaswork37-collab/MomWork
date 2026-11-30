import { ArrowRight, BookOpen, Briefcase, CheckCircle2, Mic } from 'lucide-react';
import {
  Course,
  JobMatchResult,
  Language,
  NavSection,
  UserProfile,
} from '../types';
import { SKILL_LABELS, UI_TEXT, WORK_TYPE_LABELS } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  language: Language;
  profile: UserProfile;
  completedLessonIds: string[];
  courses: Course[];
  jobMatches: JobMatchResult[];
  appliedJobIds: string[];
  onNavigate: (section: NavSection) => void;
  onOpenCourse: (courseId: string) => void;
  onOpenJob: (jobId: string) => void;
}

const COMMUNITY_STORIES = [
  {
    name: 'Lakshmi Narayana',
    role: {
      en: 'Catalog & Data Specialist · Hyderabad',
      te: 'క్యాటలాగ్ & డేటా స్పెషలిస్ట్ · హైదరాబాద్',
      hi: 'कैटलॉग और डेटा विशेषज्ञ · हैदराबाद',
    },
    quote: {
      en: '“I practiced Spoken English and spreadsheets for 20 minutes every morning after my children left for school. Now I earn ₹15,000 a month from home.”',
      te: '“పిల్లలు స్కూల్‌కు వెళ్ళిన తర్వాత రోజూ ఉదయం 20 నిమిషాలు స్పోకెన్ ఇంగ్లీష్ మరియు స్ప్రెడ్‌షీట్ నేర్చుకున్నాను. ఇప్పుడు ఇంటి నుండే నెలకు ₹15,000 సంపాదిస్తున్నాను.”',
      hi: '“बच्चों के स्कूल जाने के बाद मैंने रोज़ 20 मिनट स्पोकन इंग्लिश और स्प्रेडशीट सीखी। अब मैं घर से ₹15,000 प्रति माह कमा रही हूँ।”',
    },
    avatar: '/src/assets/images/avatar_lakshmi_1795980967631.jpg',
  },
  {
    name: 'Priya Deshmukh',
    role: {
      en: 'Part-Time Online Tutor · Pune',
      te: 'పార్ట్-టైమ్ ఆన్‌లైన్ ట్యూటర్ · పూణే',
      hi: 'पार्ट-टाइम ऑनलाइन ट्यूटर · पुणे',
    },
    quote: {
      en: '“After a 5-year family break, I felt nervous about interviews. MomWork guided me step by step in Hindi until I matched with an evening teaching batch.”',
      te: '“5 ఏళ్ల విరామం తర్వాత ఇంటర్వ్యూలంటే భయం ఉండేది. MomWork సహాయంతో సాయంత్రం ఆన్‌లైన్ ట్యూషన్ ఉద్యోగం పొందాను.”',
      hi: '“5 साल के ब्रेक के बाद इंटरव्यू से डर लगता था। MomWork ने हिंदी में मार्गदर्शन दिया और अब मैं शाम की ऑनलाइन क्लास पढ़ाती हूँ।”',
    },
    avatar: '/src/assets/images/avatar_priya_1795980969441.jpg',
  },
  {
    name: 'Anitha Reddy',
    role: {
      en: 'WhatsApp Store Coordinator · Vijayawada',
      te: 'వాట్సాప్ స్టోర్ కోఆర్డినేటర్ · విజయవాడ',
      hi: 'व्हाट्सएप स्टोर समन्वयक · विजयवाड़ा',
    },
    quote: {
      en: '“Learning WhatsApp Business catalogs on my phone helped me manage orders for two local boutiques while taking care of my toddler.”',
      te: '“నా ఫోన్‌లోనే వాట్సాప్ బిజినెస్ క్యాటలాగ్ నేర్చుకుని, బాబును చూసుకుంటూనే రెండు బోటిక్‌లకు ఆర్డర్లు నిర్వహిస్తున్నాను.”',
      hi: '“फ़ोन पर व्हाट्सएप बिजनेस कैटलॉग सीखकर मैं अपने बच्चे की देखभाल के साथ दो बुटीक के ऑर्डर संभालती हूँ।”',
    },
    avatar: '/src/assets/images/avatar_anitha_1795980968433.jpg',
  },
];

export function HomeView({
  language,
  profile,
  completedLessonIds,
  courses,
  jobMatches,
  appliedJobIds,
  onNavigate,
  onOpenCourse,
  onOpenJob,
}: HomeViewProps) {
  const totalLessons = courses.reduce((sum, c) => sum + c.lessons.length, 0);
  const strongMatchesCount = jobMatches.filter((m) => m.matchPercentage >= 60).length;
  const topJob = jobMatches[0];

  // Find next incomplete course to recommend
  const nextCourse =
    courses.find((c) => c.lessons.some((l) => !completedLessonIds.includes(l.id))) ??
    courses[0];

  return (
    <div className="space-y-10">
      {/* Hero Split */}
      <section className="bg-white border border-[#E8E2D9] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-xs sm:text-sm font-medium text-[#0F766E]">
              {UI_TEXT.home.kicker[language]}
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#1E1B2E] text-balance leading-tight">
              {UI_TEXT.home.heroTitle[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#575366] leading-relaxed max-w-xl">
              {UI_TEXT.home.heroSubtitle[language]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('voice')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2"
            >
              <Mic className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{UI_TEXT.home.ctaVoice[language]}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('learn')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#D6CFC5] bg-white hover:bg-[#FAF7F2] text-[#1E1B2E] text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
            >
              <BookOpen className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
              <span>{UI_TEXT.home.ctaLearn[language]}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[240px] lg:min-h-full relative bg-[#F3ECF8]">
          <ResilientImage
            src="/src/assets/images/hero_momwork_home_1795980967454.jpg"
            alt="Mother learning and working confidently on her laptop at a sunlit home desk"
            className="w-full h-full object-cover lg:absolute lg:inset-0"
            fallbackTitle="MomWork"
          />
        </div>
      </section>

      {/* 4-Column Progress Summary Strip */}
      <section
        aria-label="Personal progress metrics"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="bg-white border border-[#E8E2D9] rounded-xl p-5">
          <p className="text-xs text-[#575366]">{UI_TEXT.home.stats.lessonsCompleted[language]}</p>
          <p className="mt-1.5 font-mono-tabular text-2xl font-semibold text-[#1E1B2E]">
            {completedLessonIds.length}
            <span className="text-sm font-normal text-[#6E6882]"> / {totalLessons}</span>
          </p>
        </div>

        <div className="bg-white border border-[#E8E2D9] rounded-xl p-5">
          <p className="text-xs text-[#575366]">{UI_TEXT.home.stats.unlockedSkills[language]}</p>
          <p className="mt-1.5 font-mono-tabular text-2xl font-semibold text-[#0F766E]">
            {profile.skills.length}
          </p>
        </div>

        <div className="bg-white border border-[#E8E2D9] rounded-xl p-5">
          <p className="text-xs text-[#575366]">{UI_TEXT.home.stats.topMatches[language]}</p>
          <p className="mt-1.5 font-mono-tabular text-2xl font-semibold text-[#5B21B6]">
            {strongMatchesCount}
          </p>
        </div>

        <div className="bg-white border border-[#E8E2D9] rounded-xl p-5">
          <p className="text-xs text-[#575366]">{UI_TEXT.home.stats.appliedJobs[language]}</p>
          <p className="mt-1.5 font-mono-tabular text-2xl font-semibold text-[#1E1B2E]">
            {appliedJobIds.length}
          </p>
        </div>
      </section>

      {/* Core Journey Strip: LEARN -> DEVELOP SKILLS -> FIND EMPLOYMENT -> FINANCIAL INDEPENDENCE */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#1E1B2E]">
            {UI_TEXT.home.journeyHeading[language]}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {UI_TEXT.home.journeySteps.map((item, idx) => {
            const isComplete =
              (idx === 0 && completedLessonIds.length > 0) ||
              (idx === 1 && profile.skills.length >= 2) ||
              (idx === 2 && appliedJobIds.length > 0);
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => onNavigate(item.target)}
                className="text-left bg-white border border-[#E8E2D9] hover:border-[#6D28D9]/50 rounded-xl p-5 transition-colors flex flex-col justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="font-mono-tabular text-[#5B21B6]">Step {item.step}</span>
                    {isComplete && (
                      <span className="inline-flex items-center gap-1 text-[#0F766E]">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{UI_TEXT.learn.completedBadge[language]}</span>
                      </span>
                    )}
                  </div>
                  <h4 className="font-display text-base font-bold text-[#1E1B2E]">
                    {item.title[language]}
                  </h4>
                  <p className="text-sm text-[#575366] leading-relaxed">{item.desc[language]}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B21B6]">
                  <span>{UI_TEXT.nav[item.target][language]}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Personalized Next Steps: Next Course + Best Matching Job */}
      <section className="space-y-4">
        <h3 className="font-display text-lg sm:text-xl font-bold text-[#1E1B2E]">
          {UI_TEXT.home.recommendedSection[language]}
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Next Recommended Course */}
          <div className="bg-white border border-[#E8E2D9] rounded-xl p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#0F766E]">
                {UI_TEXT.nav.learn[language]} · {nextCourse.level[language]}
              </p>
              <h4 className="font-display text-lg font-bold text-[#1E1B2E]">
                {nextCourse.title[language]}
              </h4>
              <p className="text-sm text-[#575366] leading-relaxed">
                {nextCourse.description[language]}
              </p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#F0ECE4]">
              <span className="text-xs text-[#575366] font-mono-tabular">
                {
                  nextCourse.lessons.filter((l) => completedLessonIds.includes(l.id))
                    .length
                }{' '}
                / {nextCourse.lessons.length} {UI_TEXT.learn.completedBadge[language]}
              </span>
              <button
                type="button"
                onClick={() => onOpenCourse(nextCourse.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>{UI_TEXT.home.ctaLearn[language]}</span>
              </button>
            </div>
          </div>

          {/* Top Matched Job */}
          {topJob && (
            <div className="bg-white border border-[#E8E2D9] rounded-xl p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-[#575366]">
                  <span className="font-semibold text-[#5B21B6]">
                    {topJob.matchPercentage}% {UI_TEXT.jobs.matchLabel[language]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{WORK_TYPE_LABELS[topJob.job.workType][language]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{topJob.job.monthlyPayInr}</span>
                </div>
                <h4 className="font-display text-lg font-bold text-[#1E1B2E]">
                  {topJob.job.title[language]}
                </h4>
                <p className="text-sm text-[#575366]">
                  {topJob.job.company} · {topJob.job.hoursPerDay}
                </p>
                <p className="text-xs text-[#575366]">
                  {UI_TEXT.jobs.matchedSkillsLabel[language]}:{' '}
                  <span className="text-[#1E1B2E] font-medium">
                    {topJob.matchedSkills.length > 0
                      ? topJob.matchedSkills.map((s) => SKILL_LABELS[s][language]).join(', ')
                      : '—'}
                  </span>
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#F0ECE4]">
                <span className="text-xs text-[#575366]">
                  {topJob.job.location[language]}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenJob(topJob.job.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                  <span>{UI_TEXT.nav.jobs[language]}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Community Stories */}
      <section className="space-y-4 pb-4">
        <h3 className="font-display text-lg sm:text-xl font-bold text-[#1E1B2E]">
          {UI_TEXT.home.storiesHeading[language]}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {COMMUNITY_STORIES.map((story) => (
            <article
              key={story.name}
              className="bg-white border border-[#E8E2D9] rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <p className="text-sm text-[#353047] leading-relaxed">{story.quote[language]}</p>
              <div className="flex items-center gap-3 pt-3 border-t border-[#F0ECE4]">
                <ResilientImage
                  src={story.avatar}
                  alt={story.name}
                  className="w-11 h-11 rounded-full object-cover shrink-0 border border-[#E8E2D9]"
                  fallbackTitle={story.name.split(' ')[0]}
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1E1B2E] truncate">{story.name}</p>
                  <p className="text-xs text-[#575366] truncate">{story.role[language]}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
