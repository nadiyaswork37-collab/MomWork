import { ReactNode } from 'react';
import {
  BookOpen,
  Briefcase,
  Home,
  Mic,
  UserCircle,
  Globe,
} from 'lucide-react';
import { Language, NavSection } from '../types';
import { LANGUAGE_LABELS, UI_TEXT } from '../data/translations';

interface NavigationShellProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  userName: string;
  children: ReactNode;
}

const NAV_ITEMS: { id: NavSection; icon: typeof Home }[] = [
  { id: 'home', icon: Home },
  { id: 'voice', icon: Mic },
  { id: 'learn', icon: BookOpen },
  { id: 'jobs', icon: Briefcase },
  { id: 'profile', icon: UserCircle },
];

export function NavigationShell({
  activeSection,
  onSelectSection,
  language,
  onChangeLanguage,
  userName,
  children,
}: NavigationShellProps) {
  const sectionLabel = UI_TEXT.nav[activeSection][language];

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1E1B2E] flex flex-col lg:flex-row">
      {/* Desktop Left Sidebar */}
      <aside
        aria-label="Primary navigation"
        className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-white border-r border-[#E8E2D9] lg:sticky lg:top-0 lg:h-screen"
      >
        <div className="px-6 py-5 border-b border-[#E8E2D9]">
          <button
            type="button"
            onClick={() => onSelectSection('home')}
            className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded-md"
          >
            <span className="font-display text-2xl font-bold tracking-tight text-[#5B21B6] whitespace-nowrap">
              MomWork
            </span>
          </button>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1">
          {NAV_ITEMS.map(({ id, icon: Icon }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectSection(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                  isActive
                    ? 'bg-[#F3ECF8] text-[#5B21B6]'
                    : 'text-[#4A455C] hover:bg-[#FAF7F2] hover:text-[#1E1B2E]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#6D28D9]' : 'text-[#6E6882]'}`}
                  aria-hidden="true"
                />
                <span className="truncate">{UI_TEXT.nav[id][language]}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#E8E2D9] space-y-3">
          <div>
            <label
              htmlFor="sidebar-lang-select"
              className="flex items-center gap-1.5 text-xs font-medium text-[#575366] mb-1.5"
            >
              <Globe className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
              <span>{UI_TEXT.topbar.languageLabel[language]}</span>
            </label>
            <div className="grid grid-cols-3 gap-1 p-1 bg-[#FAF7F2] border border-[#E8E2D9] rounded-lg">
              {(['en', 'te', 'hi'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onChangeLanguage(lang)}
                  className={`py-1.5 px-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                    language === lang
                      ? 'bg-[#5B21B6] text-white'
                      : 'text-[#4A455C] hover:text-[#1E1B2E]'
                  }`}
                >
                  {LANGUAGE_LABELS[lang].native}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectSection('profile')}
            className="w-full text-left px-3 py-2 rounded-lg bg-[#FAF7F2] hover:bg-[#F3ECF8]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
          >
            <p className="text-xs text-[#575366] truncate">{UI_TEXT.nav.profile[language]}</p>
            <p className="text-sm font-semibold text-[#1E1B2E] truncate">{userName}</p>
          </button>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0">
        {/* Clean Top Bar */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-[#E8E2D9] px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => onSelectSection('home')}
              className="lg:hidden font-display text-xl font-bold text-[#5B21B6] whitespace-nowrap shrink-0"
            >
              MomWork
            </button>
            <span className="lg:hidden text-[#D6CFC5]" aria-hidden="true">
              /
            </span>
            <h1 className="text-sm sm:text-base font-semibold text-[#1E1B2E] truncate">
              {sectionLabel}
            </h1>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Mobile language selector */}
            <div className="flex lg:hidden items-center gap-1 p-0.5 bg-[#FAF7F2] border border-[#E8E2D9] rounded-lg">
              {(['en', 'te', 'hi'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onChangeLanguage(lang)}
                  className={`px-2 py-1 text-xs font-medium rounded-md whitespace-nowrap ${
                    language === lang ? 'bg-[#5B21B6] text-white' : 'text-[#4A455C]'
                  }`}
                >
                  {lang === 'en' ? 'EN' : lang === 'te' ? 'తె' : 'हि'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onSelectSection('voice')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2"
            >
              <Mic className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{UI_TEXT.topbar.primaryAction[language]}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation (compact <= 64px height to respect mobile sticky budget) */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E8E2D9] grid grid-cols-5 h-16"
      >
        {NAV_ITEMS.map(({ id, icon: Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectSection(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6D28D9] ${
                isActive ? 'text-[#5B21B6]' : 'text-[#575366]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate max-w-full">{UI_TEXT.nav[id][language]}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
