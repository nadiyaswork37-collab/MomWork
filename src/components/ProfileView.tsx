import { FormEvent, useEffect, useRef, useState } from 'react';
import { CheckCircle2, Mic, MicOff, Plus, RotateCcw } from 'lucide-react';
import {
  EducationLevel,
  Language,
  SkillId,
  UserProfile,
  WorkType,
} from '../types';
import {
  EDUCATION_LABELS,
  LANGUAGE_LABELS,
  SKILL_LABELS,
  UI_TEXT,
  WORK_TYPE_LABELS,
} from '../data/translations';
import {
  SpeechSessionHandle,
  isSpeechRecognitionSupported,
  startSpeechSession,
} from '../utils/speech';

interface ProfileViewProps {
  language: Language;
  profile: UserProfile;
  onSaveProfile: (updated: UserProfile) => void;
  onChangeLanguage: (lang: Language) => void;
  onLoadPersona: (persona: 'lakshmi' | 'priya') => void;
}

const ALL_SKILLS: SkillId[] = Object.keys(SKILL_LABELS) as SkillId[];
const ALL_EDUCATION: EducationLevel[] = [
  '10th-pass',
  '12th-pass',
  'diploma',
  'graduate',
  'postgraduate',
];
const ALL_WORK_TYPES: WorkType[] = [
  'work-from-home',
  'part-time',
  'flexible',
  'full-time',
];

export function ProfileView({
  language,
  profile,
  onSaveProfile,
  onChangeLanguage,
  onLoadPersona,
}: ProfileViewProps) {
  const [draft, setDraft] = useState<UserProfile>(profile);
  const [customSkillInput, setCustomSkillInput] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const [isRecordingBio, setIsRecordingBio] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const bioSessionRef = useRef<SpeechSessionHandle | null>(null);

  useEffect(() => {
    setDraft(profile);
  }, [profile]);

  useEffect(() => {
    return () => {
      bioSessionRef.current?.abort();
    };
  }, []);

  const toggleSkill = (skill: SkillId) => {
    setDraft((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const toggleWorkPreference = (type: WorkType) => {
    setDraft((prev) => ({
      ...prev,
      workPreferences: prev.workPreferences.includes(type)
        ? prev.workPreferences.filter((w) => w !== type)
        : [...prev.workPreferences, type],
    }));
  };

  const addCustomSkill = () => {
    const cleaned = customSkillInput.trim();
    if (!cleaned) return;
    if (!draft.customSkills.includes(cleaned)) {
      setDraft((prev) => ({
        ...prev,
        customSkills: [...prev.customSkills, cleaned],
      }));
    }
    setCustomSkillInput('');
  };

  const handleVoiceBio = () => {
    if (isRecordingBio) {
      bioSessionRef.current?.stop();
      return;
    }

    setVoiceError(null);
    if (!isSpeechRecognitionSupported()) {
      setVoiceError(UI_TEXT.voice.errors.unsupported[language]);
      return;
    }

    const activeLang = draft.preferredLanguage;
    bioSessionRef.current?.abort();
    bioSessionRef.current = startSpeechSession({
      language: activeLang,
      pauseToleranceMs: 2800,
      maxDurationMs: 25000,
      onStateChange: (listening) => setIsRecordingBio(listening),
      onTranscriptUpdate: (combined) => {
        if (combined.trim()) {
          setDraft((prev) => ({ ...prev, experience: combined.trim() }));
        }
      },
      onComplete: (finalTranscript) => {
        if (finalTranscript.trim()) {
          setDraft((prev) => ({ ...prev, experience: finalTranscript.trim() }));
        }
      },
      onError: (code) => {
        setVoiceError(UI_TEXT.voice.errors[code][language]);
      },
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveProfile(draft);
    onChangeLanguage(draft.preferredLanguage);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 4000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <section className="bg-white border border-[#E8E2D9] rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl font-bold text-[#1E1B2E]">
              {UI_TEXT.profile.title[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#575366]">
              {UI_TEXT.profile.subtitle[language]}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onLoadPersona('lakshmi')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E8E2D9] hover:bg-[#F3ECF8] text-xs font-medium text-[#1E1B2E]"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#5B21B6]" aria-hidden="true" />
              <span>Lakshmi (12th)</span>
            </button>
            <button
              type="button"
              onClick={() => onLoadPersona('priya')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E8E2D9] hover:bg-[#F3ECF8] text-xs font-medium text-[#1E1B2E]"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
              <span>Priya (Graduate)</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 pt-2">
          {/* Basic Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="profile-name" className="block text-xs font-semibold text-[#575366]">
                {UI_TEXT.profile.fullName[language]}
              </label>
              <input
                id="profile-name"
                type="text"
                required
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D6CFC5] text-sm text-[#1E1B2E] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="profile-location"
                className="block text-xs font-semibold text-[#575366]"
              >
                {UI_TEXT.profile.cityTown[language]}
              </label>
              <input
                id="profile-location"
                type="text"
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D6CFC5] text-sm text-[#1E1B2E] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]"
              />
            </div>
          </div>

          {/* Education, Preferred Language, Working Hours */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="profile-education"
                className="block text-xs font-semibold text-[#575366]"
              >
                {UI_TEXT.profile.education[language]}
              </label>
              <select
                id="profile-education"
                value={draft.education}
                onChange={(e) =>
                  setDraft({ ...draft, education: e.target.value as EducationLevel })
                }
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D6CFC5] text-sm text-[#1E1B2E] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]"
              >
                {ALL_EDUCATION.map((edu) => (
                  <option key={edu} value={edu}>
                    {EDUCATION_LABELS[edu][language]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="profile-language"
                className="block text-xs font-semibold text-[#575366]"
              >
                {UI_TEXT.profile.preferredLanguage[language]}
              </label>
              <select
                id="profile-language"
                value={draft.preferredLanguage}
                onChange={(e) =>
                  setDraft({ ...draft, preferredLanguage: e.target.value as Language })
                }
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D6CFC5] text-sm text-[#1E1B2E] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]"
              >
                {(['en', 'te', 'hi'] as Language[]).map((lang) => (
                  <option key={lang} value={lang}>
                    {LANGUAGE_LABELS[lang].native} ({LANGUAGE_LABELS[lang].english})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="profile-hours"
                className="block text-xs font-semibold text-[#575366]"
              >
                {UI_TEXT.profile.workingHours[language]}
              </label>
              <select
                id="profile-hours"
                value={draft.workingHours}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    workingHours: e.target.value as UserProfile['workingHours'],
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D6CFC5] text-sm text-[#1E1B2E] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]"
              >
                <option value="2-3">{UI_TEXT.profile.hours2_3[language]}</option>
                <option value="4-5">{UI_TEXT.profile.hours4_5[language]}</option>
                <option value="6-8">{UI_TEXT.profile.hours6_8[language]}</option>
              </select>
            </div>
          </div>

          {/* Employment Preferences */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#575366]">
              {UI_TEXT.profile.employmentPrefs[language]}
            </span>
            <div className="flex flex-wrap gap-2">
              {ALL_WORK_TYPES.map((type) => {
                const selected = draft.workPreferences.includes(type);
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => toggleWorkPreference(type)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                      selected
                        ? 'bg-[#5B21B6] border-[#5B21B6] text-white'
                        : 'bg-[#FAF7F2] border-[#D6CFC5] text-[#4A455C] hover:text-[#1E1B2E]'
                    }`}
                  >
                    {WORK_TYPE_LABELS[type][language]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Existing Skills Selector */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#575366]">
              {UI_TEXT.profile.currentSkills[language]}
            </span>
            <div className="flex flex-wrap gap-2">
              {ALL_SKILLS.map((skill) => {
                const selected = draft.skills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                      selected
                        ? 'bg-[#0F766E] border-[#0F766E] text-white'
                        : 'bg-[#FAF7F2] border-[#D6CFC5] text-[#4A455C] hover:text-[#1E1B2E]'
                    }`}
                  >
                    {SKILL_LABELS[skill][language]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Skills */}
          <div className="space-y-2">
            <label
              htmlFor="custom-skill-input"
              className="block text-xs font-semibold text-[#575366]"
            >
              {UI_TEXT.profile.additionalSkills[language]}
            </label>
            <div className="flex items-center gap-2 max-w-md">
              <input
                id="custom-skill-input"
                type="text"
                value={customSkillInput}
                onChange={(e) => setCustomSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addCustomSkill();
                  }
                }}
                placeholder={UI_TEXT.profile.addSkillPlaceholder[language]}
                className="flex-1 px-3.5 py-2 rounded-lg bg-[#FAF7F2] border border-[#D6CFC5] text-sm text-[#1E1B2E] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]"
              />
              <button
                type="button"
                onClick={addCustomSkill}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-[#D6CFC5] bg-white hover:bg-[#FAF7F2] text-sm font-medium text-[#1E1B2E]"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>{UI_TEXT.profile.addButton[language]}</span>
              </button>
            </div>
            {draft.customSkills.length > 0 && (
              <p className="text-xs text-[#575366]">{draft.customSkills.join(' · ')}</p>
            )}
          </div>

          {/* Experience & Career Break Details with Continuous Voice Input */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="profile-experience"
                className="block text-xs font-semibold text-[#575366]"
              >
                {UI_TEXT.profile.experienceLabel[language]}
              </label>
              <button
                type="button"
                onClick={handleVoiceBio}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B21B6] hover:underline"
              >
                {isRecordingBio ? (
                  <>
                    <MicOff className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                    <span>{UI_TEXT.profile.listeningShort[language]}</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {UI_TEXT.profile.speakInLang[language]}{' '}
                      {LANGUAGE_LABELS[draft.preferredLanguage].native}
                    </span>
                  </>
                )}
              </button>
            </div>
            <textarea
              id="profile-experience"
              rows={3}
              value={draft.experience}
              onChange={(e) => setDraft({ ...draft, experience: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D6CFC5] text-sm text-[#1E1B2E] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]"
            />
            {voiceError && <p className="text-xs text-[#DC2626]">{voiceError}</p>}
          </div>

          {/* Submit */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#F0ECE4]">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-sm font-semibold transition-colors"
            >
              {UI_TEXT.profile.saveProfile[language]}
            </button>

            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#0F766E]">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>{UI_TEXT.profile.savedConfirmation[language]}</span>
              </span>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
