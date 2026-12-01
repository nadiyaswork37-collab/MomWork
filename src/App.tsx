/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { COURSES } from './data/courses';
import { JOBS } from './data/jobs';
import {
  Course,
  Language,
  NavSection,
  SkillId,
  UserProfile,
} from './types';
import { matchJobsToProfile } from './utils/matching';
import { NavigationShell } from './components/NavigationShell';
import { HomeView } from './components/HomeView';
import { VoiceAssistantView } from './components/VoiceAssistantView';
import { LearnSkillsView } from './components/LearnSkillsView';
import { FindJobsView } from './components/FindJobsView';
import { ProfileView } from './components/ProfileView';

const STORAGE_KEY = 'momwork_app_state_v1';

const PERSONA_LAKSHMI: UserProfile = {
  name: 'Lakshmi Devi',
  education: '12th-pass',
  skills: ['digital-literacy', 'communication'],
  customSkills: ['Telugu Typing', 'Home Organization'],
  experience:
    'Managed household finances and children’s schooling for 4 years; looking for 3–4 hours daily work-from-home opportunities.',
  preferredLanguage: 'en',
  workingHours: '4-5',
  workPreferences: ['work-from-home', 'part-time'],
  location: 'Hyderabad',
};

const PERSONA_PRIYA: UserProfile = {
  name: 'Priya Sharma',
  education: 'graduate',
  skills: ['spoken-english', 'basic-computer', 'spreadsheet-basics', 'communication'],
  customSkills: ['Primary Math Tutoring'],
  experience:
    'B.Com graduate with 2 years prior office coordination experience before a 5-year family break.',
  preferredLanguage: 'hi',
  workingHours: '4-5',
  workPreferences: ['work-from-home', 'flexible', 'part-time'],
  location: 'Pune',
};

interface PersistedState {
  language: Language;
  profile: UserProfile;
  completedLessonIds: string[];
  savedJobIds: string[];
  appliedJobIds: string[];
}

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (parsed.profile && parsed.language) {
        return {
          language: parsed.language,
          profile: parsed.profile,
          completedLessonIds: parsed.completedLessonIds ?? [],
          savedJobIds: parsed.savedJobIds ?? [],
          appliedJobIds: parsed.appliedJobIds ?? [],
        };
      }
    }
  } catch {
    // Ignore malformed localStorage and fall back to default state
  }

  return {
    language: 'en',
    profile: PERSONA_LAKSHMI,
    completedLessonIds: ['dl-1'],
    savedJobIds: [],
    appliedJobIds: [],
  };
}

export default function App() {
  const initial = useMemo(() => loadInitialState(), []);

  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [language, setLanguage] = useState<Language>(initial.language);
  const [profile, setProfile] = useState<UserProfile>(initial.profile);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(
    initial.completedLessonIds
  );
  const [savedJobIds, setSavedJobIds] = useState<string[]>(initial.savedJobIds);
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>(initial.appliedJobIds);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [highlightedJobId, setHighlightedJobId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        language,
        profile,
        completedLessonIds,
        savedJobIds,
        appliedJobIds,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [language, profile, completedLessonIds, savedJobIds, appliedJobIds]);

  const jobMatches = useMemo(
    () => matchJobsToProfile(JOBS, profile, COURSES),
    [profile]
  );

  const handleOpenCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
    setActiveSection('learn');
  };

  const handleOpenJob = (jobId: string) => {
    setHighlightedJobId(jobId);
    setActiveSection('jobs');
  };

  const handleToggleLessonComplete = (lessonId: string, course: Course) => {
    setCompletedLessonIds((prev) => {
      const alreadyDone = prev.includes(lessonId);
      const next = alreadyDone
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId];

      // Unlock the course's skills automatically once at least 2 lessons or all lessons are completed
      const completedInCourse = course.lessons.filter((l) => next.includes(l.id)).length;
      if (!alreadyDone && completedInCourse >= Math.min(2, course.lessons.length)) {
        setProfile((currentProfile) => {
          const mergedSkills = Array.from(
            new Set<SkillId>([...currentProfile.skills, ...course.unlocksSkills])
          );
          return { ...currentProfile, skills: mergedSkills };
        });
      }

      return next;
    });
  };

  const handleToggleSaveJob = (jobId: string) => {
    setSavedJobIds((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    );
  };

  const handleApplyJob = (jobId: string) => {
    setAppliedJobIds((prev) => (prev.includes(jobId) ? prev : [...prev, jobId]));
  };

  const handleLoadPersona = (persona: 'lakshmi' | 'priya') => {
    const nextProfile = persona === 'lakshmi' ? PERSONA_LAKSHMI : PERSONA_PRIYA;
    setProfile(nextProfile);
    setLanguage(nextProfile.preferredLanguage);
  };

  return (
    <NavigationShell
      activeSection={activeSection}
      onSelectSection={(section) => {
        setActiveSection(section);
        if (section !== 'learn') {
          setSelectedCourseId(null);
        }
      }}
      language={language}
      onChangeLanguage={(lang) => {
        setLanguage(lang);
        setProfile((prev) => ({ ...prev, preferredLanguage: lang }));
      }}
      userName={profile.name}
    >
      <div
  role="alert"
  className="mx-4 mt-3 rounded-lg border-2 border-amber-400 bg-amber-50 p-4 text-sm text-amber-950"
>
  <h3 className="mb-2 font-bold">
    ⚠️ IMPORTANT NOTICE — PROTOTYPE UNDER DEVELOPMENT
  </h3>

  <p>
    MomWork is an early-stage prototype developed for demonstration
    and hackathon evaluation purposes. This platform is not fully
    developed and has not been launched as a functional employment
    service. Some features may be incomplete, simulated or unavailable.
  </p>

  <p className="mt-2">
    No job placement or employment opportunity is guaranteed.
    Please do not submit sensitive personal information or rely
    on this prototype for employment decisions.
  </p>
</div>
      {activeSection === 'home' && (
        <HomeView
          language={language}
          profile={profile}
          completedLessonIds={completedLessonIds}
          courses={COURSES}
          jobMatches={jobMatches}
          appliedJobIds={appliedJobIds}
          onNavigate={setActiveSection}
          onOpenCourse={handleOpenCourse}
          onOpenJob={handleOpenJob}
        />
      )}

      {activeSection === 'voice' && (
        <VoiceAssistantView
          language={language}
          onChangeLanguage={(lang) => {
            setLanguage(lang);
            setProfile((prev) => ({ ...prev, preferredLanguage: lang }));
          }}
          profile={profile}
          courses={COURSES}
          jobs={JOBS}
          onNavigate={setActiveSection}
          onOpenCourse={handleOpenCourse}
          onOpenJob={handleOpenJob}
        />
      )}

      {activeSection === 'learn' && (
        <LearnSkillsView
          language={language}
          courses={COURSES}
          completedLessonIds={completedLessonIds}
          selectedCourseId={selectedCourseId}
          onSelectCourse={setSelectedCourseId}
          onToggleLessonComplete={handleToggleLessonComplete}
          userSkills={profile.skills}
          onGoToJobs={() => setActiveSection('jobs')}
        />
      )}

      {activeSection === 'jobs' && (
        <FindJobsView
          language={language}
          profile={profile}
          jobMatches={jobMatches}
          savedJobIds={savedJobIds}
          appliedJobIds={appliedJobIds}
          highlightedJobId={highlightedJobId}
          onToggleSaveJob={handleToggleSaveJob}
          onApplyJob={handleApplyJob}
          onOpenCourse={handleOpenCourse}
          onOpenProfile={() => setActiveSection('profile')}
        />
      )}

      {activeSection === 'profile' && (
        <ProfileView
          language={language}
          profile={profile}
          onSaveProfile={setProfile}
          onChangeLanguage={setLanguage}
          onLoadPersona={handleLoadPersona}
        />
      )}
    </NavigationShell>
  );
}
