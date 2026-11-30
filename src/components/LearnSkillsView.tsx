import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Course, Language, SkillId } from '../types';
import { SKILL_LABELS, UI_TEXT } from '../data/translations';
import {
  SpeakStatus,
  isSpeechSynthesisSupported,
  speakText,
  stopSpeaking,
} from '../utils/speech';

interface LearnSkillsViewProps {
  language: Language;
  courses: Course[];
  completedLessonIds: string[];
  selectedCourseId: string | null;
  onSelectCourse: (courseId: string | null) => void;
  onToggleLessonComplete: (lessonId: string, course: Course) => void;
  userSkills: SkillId[];
  onGoToJobs: () => void;
}

export function LearnSkillsView({
  language,
  courses,
  completedLessonIds,
  selectedCourseId,
  onSelectCourse,
  onToggleLessonComplete,
  userSkills,
  onGoToJobs,
}: LearnSkillsViewProps) {
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<Record<string, number>>({});
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [ttsStatus, setTtsStatus] = useState<SpeakStatus['code'] | null>(null);

  const ttsSupported = isSpeechSynthesisSupported();
  const activeCourse = courses.find((c) => c.id === selectedCourseId) ?? null;

  useEffect(() => {
    setActiveLessonIndex(0);
    stopSpeaking();
    setIsSpeaking(false);
    setTtsStatus(null);
  }, [selectedCourseId]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const totalLessons = courses.reduce((sum, c) => sum + c.lessons.length, 0);
  const completedCount = courses.reduce(
    (sum, c) => sum + c.lessons.filter((l) => completedLessonIds.includes(l.id)).length,
    0
  );
  const overallPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  if (activeCourse) {
    const lesson = activeCourse.lessons[activeLessonIndex] ?? activeCourse.lessons[0];
    const isLessonDone = completedLessonIds.includes(lesson.id);
    const chosenOption = selectedQuizOption[lesson.id];
    const courseCompletedCount = activeCourse.lessons.filter((l) =>
      completedLessonIds.includes(l.id)
    ).length;

    const handleListenLesson = () => {
      if (isSpeaking) {
        stopSpeaking();
        setIsSpeaking(false);
      } else {
        const spokenScript = `${lesson.title[language]}. ${lesson.summary[language]}. ${lesson.practicePrompt[language]}`;
        setIsSpeaking(true);
        setTtsStatus(null);
        speakText(spokenScript, language, {
          onStatus: (status) => setTtsStatus(status.code),
          onEnd: () => setIsSpeaking(false),
        });
      }
    };

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectCourse(null)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B21B6] hover:text-[#4C1D95]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{UI_TEXT.learn.title[language]}</span>
          </button>

          <span className="text-xs font-mono-tabular text-[#575366]">
            {courseCompletedCount} / {activeCourse.lessons.length} {UI_TEXT.learn.completedBadge[language]}
          </span>
        </div>

        {/* Course Header */}
        <section className="bg-white border border-[#E8E2D9] rounded-2xl p-6 space-y-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#0F766E]">
              {activeCourse.level[language]} ·{' '}
              {activeCourse.unlocksSkills.map((s) => SKILL_LABELS[s][language]).join(', ')}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E1B2E]">
              {activeCourse.title[language]}
            </h2>
            <p className="text-sm text-[#575366]">{activeCourse.description[language]}</p>
          </div>

          {/* Lesson Tabs */}
          <div className="flex flex-wrap gap-2 pt-2">
            {activeCourse.lessons.map((item, idx) => {
              const done = completedLessonIds.includes(item.id);
              const isCurrent = idx === activeLessonIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setIsSpeaking(false);
                    setActiveLessonIndex(idx);
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                    isCurrent
                      ? 'bg-[#5B21B6] border-[#5B21B6] text-white'
                      : 'bg-[#FAF7F2] border-[#E8E2D9] text-[#1E1B2E] hover:bg-[#F3ECF8]'
                  }`}
                >
                  {done && (
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isCurrent ? 'text-white' : 'text-[#0F766E]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span className="truncate max-w-[220px]">{item.title[language]}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Lesson Body */}
        <section className="bg-white border border-[#E8E2D9] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#F0ECE4] pb-4">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#1E1B2E]">
                {lesson.title[language]}
              </h3>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#575366]">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="font-mono-tabular">{lesson.durationMinutes} min</span>
              </p>
            </div>

            {ttsSupported && (
              <button
                type="button"
                onClick={handleListenLesson}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#0F766E] text-[#0F766E] hover:bg-[#E6F4F1] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap self-start"
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="w-4 h-4" aria-hidden="true" />
                    <span>{UI_TEXT.voice.stopSpeaking[language]}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                    <span>{UI_TEXT.learn.listenLesson[language]}</span>
                  </>
                )}
              </button>
            )}
          </div>

          <p className="text-sm sm:text-base text-[#1E1B2E] leading-relaxed">
            {lesson.summary[language]}
          </p>

          {ttsStatus === 'fallback-used' && (
            <p className="text-xs text-[#0F766E] bg-[#E6F4F1] border border-[#0F766E]/20 rounded-lg px-3 py-2">
              {UI_TEXT.voice.teluguVoiceFallback[language]}
            </p>
          )}

          {ttsStatus === 'unavailable' && (
            <p className="text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
              {UI_TEXT.voice.ttsUnavailable[language]}
            </p>
          )}

          {/* Key Takeaways */}
          <ul className="space-y-2.5 text-sm text-[#353047]">
            {lesson.keyTakeaways.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{point[language]}</span>
              </li>
            ))}
          </ul>

          {/* 5-Minute Practice */}
          <div className="bg-[#FAF7F2] border border-[#E8E2D9] rounded-xl p-4 sm:p-5 space-y-1.5">
            <p className="text-xs font-semibold text-[#5B21B6]">
              {UI_TEXT.learn.practiceLabel[language]}
            </p>
            <p className="text-sm text-[#1E1B2E]">{lesson.practicePrompt[language]}</p>
          </div>

          {/* Quick Check Quiz */}
          <div className="bg-[#FAF7F2] border border-[#E8E2D9] rounded-xl p-4 sm:p-5 space-y-3">
            <p className="text-xs font-semibold text-[#0F766E]">
              {UI_TEXT.learn.quizLabel[language]}
            </p>
            <p className="text-sm font-semibold text-[#1E1B2E]">
              {lesson.quiz.question[language]}
            </p>
            <div className="space-y-2">
              {lesson.quiz.options.map((opt, idx) => {
                const isSelected = chosenOption === idx;
                const isCorrect = idx === lesson.quiz.correctIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setSelectedQuizOption((prev) => ({ ...prev, [lesson.id]: idx }))
                    }
                    className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors ${
                      isSelected
                        ? isCorrect
                          ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46] font-medium'
                          : 'bg-[#FEF2F2] border-[#F87171] text-[#991B1B]'
                        : 'bg-white border-[#E8E2D9] hover:border-[#6D28D9]/50 text-[#1E1B2E]'
                    }`}
                  >
                    {opt[language]}
                  </button>
                );
              })}
            </div>
            {chosenOption !== undefined && (
              <p className="text-xs text-[#353047] pt-1">
                {lesson.quiz.explanation[language]}
              </p>
            )}
          </div>

          {/* Complete Lesson Action */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F0ECE4]">
            <button
              type="button"
              onClick={() => onToggleLessonComplete(lesson.id, activeCourse)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                isLessonDone
                  ? 'bg-[#E6F4F1] text-[#0F766E] border border-[#0F766E]/30'
                  : 'bg-[#5B21B6] hover:bg-[#4C1D95] text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>
                {isLessonDone
                  ? UI_TEXT.learn.completedBadge[language]
                  : UI_TEXT.learn.markComplete[language]}
              </span>
            </button>

            <button
              type="button"
              onClick={onGoToJobs}
              className="text-sm font-semibold text-[#5B21B6] hover:underline"
            >
              {UI_TEXT.nav.jobs[language]} →
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Overview & Overall Progress Bar */}
      <section className="bg-white border border-[#E8E2D9] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-2xl font-bold text-[#1E1B2E]">
            {UI_TEXT.learn.title[language]}
          </h2>
          <p className="text-sm sm:text-base text-[#575366] leading-relaxed">
            {UI_TEXT.learn.subtitle[language]}
          </p>
        </div>

        <div className="w-full md:w-72 shrink-0 bg-[#FAF7F2] border border-[#E8E2D9] rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#575366]">{UI_TEXT.learn.overallProgress[language]}</span>
            <span className="font-mono-tabular text-[#5B21B6]">{overallPercent}%</span>
          </div>
          <div className="w-full h-2.5 bg-[#E8E2D9] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0F766E] rounded-full transition-all duration-300"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
          <p className="text-xs text-[#575366] font-mono-tabular">
            {completedCount} / {totalLessons} {UI_TEXT.learn.completedBadge[language]}
          </p>
        </div>
      </section>

      {/* 6 Skill Course Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {courses.map((course) => {
          const doneCount = course.lessons.filter((l) =>
            completedLessonIds.includes(l.id)
          ).length;
          const pct = Math.round((doneCount / course.lessons.length) * 100);
          const skillsUnlocked = course.unlocksSkills.every((s) => userSkills.includes(s));

          return (
            <article
              key={course.id}
              className="bg-white border border-[#E8E2D9] rounded-xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-[#575366]">
                  <span className="font-medium text-[#0F766E]">{course.level[language]}</span>
                  <span className="font-mono-tabular">
                    {doneCount}/{course.lessons.length}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#1E1B2E] leading-snug">
                  {course.title[language]}
                </h3>

                <p className="text-sm text-[#575366] leading-relaxed">
                  {course.description[language]}
                </p>

                <p className="text-xs text-[#575366]">
                  {course.unlocksSkills.map((s) => SKILL_LABELS[s][language]).join(' · ')}
                  {skillsUnlocked && (
                    <span className="text-[#0F766E] font-medium">
                      {' '}
                      · ✓ {UI_TEXT.learn.completedBadge[language]}
                    </span>
                  )}
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#F0ECE4]">
                <div className="w-full h-2 bg-[#F0ECE4] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0F766E] rounded-full transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCourse(course.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-sm font-semibold transition-colors"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {doneCount > 0 ? `${pct}% · ${UI_TEXT.nav.learn[language]}` : UI_TEXT.home.ctaLearn[language]}
                  </span>
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
