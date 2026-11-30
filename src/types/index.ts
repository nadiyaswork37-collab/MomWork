export type Language = 'en' | 'te' | 'hi';

export type NavSection = 'home' | 'voice' | 'learn' | 'jobs' | 'profile';

export type WorkType = 'work-from-home' | 'part-time' | 'flexible' | 'full-time';

export type EducationLevel =
  | '10th-pass'
  | '12th-pass'
  | 'diploma'
  | 'graduate'
  | 'postgraduate';

export type SkillId =
  | 'spoken-english'
  | 'digital-literacy'
  | 'basic-computer'
  | 'communication'
  | 'digital-marketing'
  | 'customer-support'
  | 'data-entry'
  | 'online-tutoring'
  | 'whatsapp-business'
  | 'spreadsheet-basics';

export interface LocalizedText {
  en: string;
  te: string;
  hi: string;
}

export interface LessonQuiz {
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface Lesson {
  id: string;
  title: LocalizedText;
  durationMinutes: number;
  summary: LocalizedText;
  keyTakeaways: LocalizedText[];
  practicePrompt: LocalizedText;
  quiz: LessonQuiz;
}

export interface Course {
  id: string;
  category:
    | 'spoken-english'
    | 'digital-literacy'
    | 'basic-computer'
    | 'communication'
    | 'digital-marketing'
    | 'job-oriented';
  title: LocalizedText;
  description: LocalizedText;
  level: LocalizedText;
  unlocksSkills: SkillId[];
  lessons: Lesson[];
}

export interface JobListing {
  id: string;
  title: LocalizedText;
  company: string;
  location: LocalizedText;
  workType: WorkType;
  hoursPerDay: string;
  monthlyPayInr: string;
  minEducation: EducationLevel;
  requiredSkills: SkillId[];
  recommendedCourseIds: string[];
  description: LocalizedText;
  highlights: LocalizedText[];
  postedDaysAgo: number;
}

export interface UserProfile {
  name: string;
  education: EducationLevel;
  skills: SkillId[];
  customSkills: string[];
  experience: string;
  preferredLanguage: Language;
  workingHours: '2-3' | '4-5' | '6-8';
  workPreferences: WorkType[];
  location: string;
}

export interface JobMatchResult {
  job: JobListing;
  matchPercentage: number;
  matchedSkills: SkillId[];
  missingSkills: SkillId[];
  meetsEducation: boolean;
  matchesWorkType: boolean;
  recommendedCourses: Course[];
}

export interface VoiceActionSuggestion {
  type: 'navigate' | 'course' | 'job' | 'profile-update';
  label: LocalizedText;
  targetSection?: NavSection;
  courseId?: string;
  jobId?: string;
  workTypeFilter?: WorkType | 'all';
}

export interface VoiceHistoryEntry {
  id: string;
  timestamp: string;
  language: Language;
  transcript: string;
  source: 'microphone' | 'typed' | 'sample';
  responseText: string;
  suggestions: VoiceActionSuggestion[];
}
