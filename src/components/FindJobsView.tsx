import { useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Search,
  Send,
  X,
} from 'lucide-react';
import {
  JobMatchResult,
  Language,
  UserProfile,
  WorkType,
} from '../types';
import {
  EDUCATION_LABELS,
  SKILL_LABELS,
  UI_TEXT,
  WORK_TYPE_LABELS,
} from '../data/translations';

interface FindJobsViewProps {
  language: Language;
  profile: UserProfile;
  jobMatches: JobMatchResult[];
  savedJobIds: string[];
  appliedJobIds: string[];
  highlightedJobId: string | null;
  onToggleSaveJob: (jobId: string) => void;
  onApplyJob: (jobId: string) => void;
  onOpenCourse: (courseId: string) => void;
  onOpenProfile: () => void;
}

const WORK_TYPE_TABS: (WorkType | 'all')[] = [
  'all',
  'work-from-home',
  'part-time',
  'flexible',
  'full-time',
];

export function FindJobsView({
  language,
  profile,
  jobMatches,
  savedJobIds,
  appliedJobIds,
  highlightedJobId,
  onToggleSaveJob,
  onApplyJob,
  onOpenCourse,
  onOpenProfile,
}: FindJobsViewProps) {
  const [selectedWorkType, setSelectedWorkType] = useState<WorkType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [applyingJobMatch, setApplyingJobMatch] = useState<JobMatchResult | null>(null);
  const [applicationNote, setApplicationNote] = useState('');

  const filteredMatches = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return jobMatches.filter((match) => {
      if (selectedWorkType !== 'all' && match.job.workType !== selectedWorkType) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        match.job.title.en,
        match.job.title.te,
        match.job.title.hi,
        match.job.company,
        match.job.description[language],
        ...match.job.requiredSkills.map((s) => SKILL_LABELS[s][language]),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [jobMatches, selectedWorkType, searchQuery, language]);

  const handleConfirmApply = () => {
    if (!applyingJobMatch) return;
    onApplyJob(applyingJobMatch.job.id);
    setApplyingJobMatch(null);
    setApplicationNote('');
  };

  return (
    <div className="space-y-6">
      {/* Header + Filter Controls */}
      <section className="bg-white border border-[#E8E2D9] rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#1E1B2E]">
              {UI_TEXT.jobs.title[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#575366]">
              {UI_TEXT.jobs.subtitle[language]}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenProfile}
            className="px-4 py-2 rounded-lg border border-[#D6CFC5] bg-[#FAF7F2] hover:bg-[#F3ECF8] text-xs sm:text-sm font-semibold text-[#5B21B6] transition-colors whitespace-nowrap self-start"
          >
            {UI_TEXT.nav.profile[language]} ({profile.skills.length})
          </button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-1">
          {/* Interactive Work-Type Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FAF7F2] border border-[#E8E2D9] rounded-lg">
            {WORK_TYPE_TABS.map((type) => {
              const active = selectedWorkType === type;
              const label =
                type === 'all'
                  ? UI_TEXT.jobs.allFilter[language]
                  : WORK_TYPE_LABELS[type][language];
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedWorkType(type)}
                  className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#5B21B6] text-white'
                      : 'text-[#4A455C] hover:text-[#1E1B2E]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-[#78718A] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={UI_TEXT.jobs.searchPlaceholder[language]}
              aria-label={UI_TEXT.jobs.searchPlaceholder[language]}
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#FAF7F2] border border-[#D6CFC5] text-sm text-[#1E1B2E] placeholder:text-[#78718A] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]"
            />
          </div>
        </div>
      </section>

      {/* Job Match Cards */}
      {filteredMatches.length === 0 ? (
        <div className="bg-white border border-[#E8E2D9] rounded-xl p-10 text-center space-y-4">
          <p className="text-sm sm:text-base text-[#575366]">
            {UI_TEXT.jobs.emptyState[language]}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedWorkType('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-lg bg-[#5B21B6] text-white text-sm font-semibold"
          >
            {UI_TEXT.jobs.allFilter[language]}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredMatches.map((match) => {
            const { job } = match;
            const isSaved = savedJobIds.includes(job.id);
            const isApplied = appliedJobIds.includes(job.id);
            const isHighlighted = highlightedJobId === job.id;

            return (
              <article
                key={job.id}
                className={`bg-white rounded-xl p-6 flex flex-col justify-between gap-5 border transition-colors ${
                  isHighlighted
                    ? 'border-[#6D28D9] ring-2 ring-[#6D28D9]/20'
                    : 'border-[#E8E2D9]'
                }`}
              >
                <div className="space-y-3">
                  {/* Top clean unboxed metadata line */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#575366]">
                    <span>
                      {WORK_TYPE_LABELS[job.workType][language]} · {job.hoursPerDay} ·{' '}
                      <span className="font-mono-tabular font-semibold text-[#1E1B2E]">
                        {job.monthlyPayInr}
                      </span>
                    </span>
                    <span
                      className={`font-mono-tabular font-semibold ${
                        match.matchPercentage >= 70
                          ? 'text-[#0F766E]'
                          : 'text-[#5B21B6]'
                      }`}
                    >
                      {match.matchPercentage}% {UI_TEXT.jobs.matchLabel[language]}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-[#1E1B2E]">
                      {job.title[language]}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#575366] mt-0.5">
                      {job.company} · {job.location[language]} ·{' '}
                      {EDUCATION_LABELS[job.minEducation][language]}
                    </p>
                  </div>

                  <p className="text-sm text-[#353047] leading-relaxed">
                    {job.description[language]}
                  </p>

                  {/* Transparent Skill Match Breakdown */}
                  <div className="bg-[#FAF7F2] border border-[#E8E2D9] rounded-lg p-3.5 space-y-2 text-xs">
                    <div className="flex items-start gap-2">
                      <span className="font-semibold text-[#0F766E] shrink-0">
                        {UI_TEXT.jobs.matchedSkillsLabel[language]}:
                      </span>
                      <span className="text-[#1E1B2E]">
                        {match.matchedSkills.length > 0
                          ? match.matchedSkills.map((s) => SKILL_LABELS[s][language]).join(', ')
                          : '—'}
                      </span>
                    </div>

                    {match.missingSkills.length > 0 && (
                      <div className="flex items-start gap-2">
                        <span className="font-semibold text-[#5B21B6] shrink-0">
                          {UI_TEXT.jobs.missingSkillsLabel[language]}:
                        </span>
                        <span className="text-[#575366]">
                          {match.missingSkills.map((s) => SKILL_LABELS[s][language]).join(', ')}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Skill-Gap Learning Recommendation */}
                  {match.missingSkills.length > 0 && match.recommendedCourses.length > 0 && (
                    <div className="bg-[#F3ECF8]/60 border border-[#E2D4F0] rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#5B21B6]">
                          {UI_TEXT.jobs.recommendedCourseBridge[language]}
                        </p>
                        <p className="text-xs sm:text-sm font-medium text-[#1E1B2E] truncate">
                          {match.recommendedCourses[0].title[language]}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenCourse(match.recommendedCourses[0].id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-[#D4BEEB] hover:bg-[#FAF7F2] text-xs font-semibold text-[#5B21B6] whitespace-nowrap shrink-0"
                      >
                        <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{UI_TEXT.jobs.startCourseBtn[language]}</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#F0ECE4]">
                  <button
                    type="button"
                    onClick={() => onToggleSaveJob(job.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                      isSaved
                        ? 'bg-[#F3ECF8] border-[#6D28D9]/40 text-[#5B21B6]'
                        : 'bg-white border-[#D6CFC5] text-[#4A455C] hover:text-[#1E1B2E]'
                    }`}
                  >
                    <Bookmark className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {isSaved ? UI_TEXT.jobs.savedBtn[language] : UI_TEXT.jobs.saveBtn[language]}
                    </span>
                  </button>

                  {isApplied ? (
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E6F4F1] text-[#0F766E] text-xs sm:text-sm font-semibold whitespace-nowrap">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>{UI_TEXT.jobs.appliedBtn[language]}</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setApplyingJobMatch(match)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>{UI_TEXT.jobs.applyBtn[language]}</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Application Modal */}
      {applyingJobMatch && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#E8E2D9] rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#0F766E]">
                  {applyingJobMatch.job.company}
                </p>
                <h3 id="apply-modal-title" className="font-display text-lg font-bold text-[#1E1B2E]">
                  {applyingJobMatch.job.title[language]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setApplyingJobMatch(null)}
                aria-label="Close application dialog"
                className="p-1.5 rounded-lg text-[#575366] hover:bg-[#FAF7F2]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#FAF7F2] border border-[#E8E2D9] rounded-xl p-4 text-xs sm:text-sm space-y-1.5">
              <p>
                <span className="font-semibold">{profile.name}</span> ·{' '}
                {EDUCATION_LABELS[profile.education][language]}
              </p>
              <p className="text-[#575366]">
                {profile.workingHours} hrs/day · {profile.location}
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="application-note"
                className="block text-xs font-semibold text-[#575366]"
              >
                Short note to employer (optional)
              </label>
              <textarea
                id="application-note"
                rows={3}
                value={applicationNote}
                onChange={(e) => setApplicationNote(e.target.value)}
                placeholder="Share your preferred shift timing or relevant experience..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D6CFC5] text-sm text-[#1E1B2E] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setApplyingJobMatch(null)}
                className="px-4 py-2 rounded-lg border border-[#D6CFC5] text-sm font-medium text-[#4A455C]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmApply}
                className="px-5 py-2 rounded-lg bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-sm font-semibold"
              >
                {UI_TEXT.jobs.applyBtn[language]}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
