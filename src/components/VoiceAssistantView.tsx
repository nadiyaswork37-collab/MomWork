import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  Course,
  JobListing,
  Language,
  NavSection,
  UserProfile,
  VoiceActionSuggestion,
  VoiceHistoryEntry,
} from '../types';
import { LANGUAGE_LABELS, UI_TEXT } from '../data/translations';
import { analyzeVoiceQuery } from '../utils/matching';
import {
  SpeakStatus,
  SpeechErrorCode,
  SpeechSessionHandle,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  speakText,
  startSpeechSession,
  stopSpeaking,
} from '../utils/speech';

interface VoiceAssistantViewProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  profile: UserProfile;
  courses: Course[];
  jobs: JobListing[];
  onNavigate: (section: NavSection) => void;
  onOpenCourse: (courseId: string) => void;
  onOpenJob: (jobId: string) => void;
}

const SAMPLE_PROMPTS: Record<Language, string[]> = {
  en: [
    'Show me work from home jobs',
    'I want to learn Spoken English',
    'Find part time data entry work',
    'How do I learn digital marketing?',
  ],
  te: [
    'ఇంటి నుండి చేసే ఉద్యోగాలు చూపించు',
    'నేను స్పోకెన్ ఇంగ్లీష్ నేర్చుకోవాలనుకుంటున్నాను',
    'పార్ట్-టైమ్ డేటా ఎంట్రీ పని చూపించు',
    'డిజిటల్ మార్కెటింగ్ ఎలా నేర్చుకోవాలి?',
  ],
  hi: [
    'मुझे घर से काम करने वाली नौकरियाँ दिखाएं',
    'मैं स्पोकन इंग्लिश सीखना चाहती हूँ',
    'पार्ट-टाइम डेटा एंट्री की नौकरी खोजें',
    'डिजिटल मार्केटिंग कैसे सीखें?',
  ],
};

export function VoiceAssistantView({
  language,
  onChangeLanguage,
  profile,
  courses,
  jobs,
  onNavigate,
  onOpenCourse,
  onOpenJob,
}: VoiceAssistantViewProps) {
  const [isListening, setIsListening] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [recognizedText, setRecognizedText] = useState('');
  const [typedInput, setTypedInput] = useState('');
  const [errorCode, setErrorCode] = useState<SpeechErrorCode | null>(null);
  const [speakingEntryId, setSpeakingEntryId] = useState<string | null>(null);
  const [ttsNoticeByEntry, setTtsNoticeByEntry] = useState<Record<string, SpeakStatus['code']>>({});
  const [history, setHistory] = useState<VoiceHistoryEntry[]>([]);

  const sessionRef = useRef<SpeechSessionHandle | null>(null);
  const speechSupported = isSpeechRecognitionSupported();
  const ttsSupported = isSpeechSynthesisSupported();

  useEffect(() => {
    return () => {
      sessionRef.current?.abort();
      stopSpeaking();
    };
  }, []);

  const playEntryAudio = (entryId: string, text: string, lang: Language) => {
    setSpeakingEntryId(entryId);
    speakText(text, lang, {
      onStatus: (status) => {
        setTtsNoticeByEntry((prev) => ({ ...prev, [entryId]: status.code }));
      },
      onEnd: () => {
        setSpeakingEntryId((current) => (current === entryId ? null : current));
      },
    });
  };

  const handleQuerySubmit = (
    queryText: string,
    source: 'microphone' | 'typed' | 'sample',
    queryLang: Language = language
  ) => {
    const cleaned = queryText.trim();
    if (!cleaned) return;

    setRecognizedText(cleaned);
    const { responseText, suggestions } = analyzeVoiceQuery(
      cleaned,
      queryLang,
      profile,
      jobs,
      courses
    );

    const entryId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const entry: VoiceHistoryEntry = {
      id: entryId,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language: queryLang,
      transcript: cleaned,
      source,
      responseText,
      suggestions,
    };

    setHistory((prev) => [entry, ...prev]);

    if (source === 'microphone' && ttsSupported) {
      playEntryAudio(entryId, responseText, queryLang);
    }
  };

  const startListening = () => {
    setErrorCode(null);
    stopSpeaking();
    setSpeakingEntryId(null);

    if (!speechSupported) {
      setErrorCode('unsupported');
      return;
    }

    sessionRef.current?.abort();
    setLiveTranscript('');

    const activeLang = language;
    sessionRef.current = startSpeechSession({
      language: activeLang,
      pauseToleranceMs: 2800,
      maxDurationMs: 25000,
      onStateChange: (listening) => {
        setIsListening(listening);
      },
      onTranscriptUpdate: (combined) => {
        setLiveTranscript(combined);
        if (combined.trim()) {
          setRecognizedText(combined.trim());
        }
      },
      onComplete: (finalTranscript) => {
        setLiveTranscript('');
        if (finalTranscript.trim()) {
          handleQuerySubmit(finalTranscript.trim(), 'microphone', activeLang);
        }
      },
      onError: (code) => {
        setLiveTranscript('');
        setErrorCode(code);
      },
    });
  };

  const stopListening = () => {
    sessionRef.current?.stop();
  };

  const handleLanguageSwitch = (nextLang: Language) => {
    if (isListening) {
      sessionRef.current?.abort();
      setIsListening(false);
      setLiveTranscript('');
    }
    stopSpeaking();
    setSpeakingEntryId(null);
    setErrorCode(null);
    onChangeLanguage(nextLang);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!typedInput.trim()) return;
    handleQuerySubmit(typedInput, 'typed', language);
    setTypedInput('');
  };

  const handleSuggestionClick = (suggestion: VoiceActionSuggestion) => {
    if (suggestion.type === 'course' && suggestion.courseId) {
      onOpenCourse(suggestion.courseId);
    } else if (suggestion.type === 'job' && suggestion.jobId) {
      onOpenJob(suggestion.jobId);
    } else if (suggestion.type === 'navigate' && suggestion.targetSection) {
      onNavigate(suggestion.targetSection);
    }
  };

  const toggleReadAloud = (entry: VoiceHistoryEntry) => {
    if (speakingEntryId === entry.id) {
      stopSpeaking();
      setSpeakingEntryId(null);
    } else {
      playEntryAudio(entry.id, entry.responseText, entry.language);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header & Language Selector */}
      <section className="bg-white border border-[#E8E2D9] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl font-bold text-[#1E1B2E]">
              {UI_TEXT.voice.title[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#575366] leading-relaxed">
              {UI_TEXT.voice.subtitle[language]}
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#FAF7F2] border border-[#E8E2D9] rounded-lg shrink-0 self-start">
            {(['en', 'te', 'hi'] as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => handleLanguageSwitch(lang)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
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

        {/* Microphone Control Area */}
        <div className="bg-[#FAF7F2] border border-[#E8E2D9] rounded-xl p-6 flex flex-col items-center text-center gap-4">
          <button
            type="button"
            onClick={isListening ? stopListening : startListening}
            aria-pressed={isListening}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/40 ${
              isListening
                ? 'bg-[#0F766E] text-white shadow-md'
                : 'bg-[#5B21B6] hover:bg-[#4C1D95] text-white shadow-sm'
            }`}
          >
            {isListening ? (
              <MicOff className="w-8 h-8" aria-hidden="true" />
            ) : (
              <Mic className="w-8 h-8" aria-hidden="true" />
            )}
          </button>

          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#1E1B2E]">
              {isListening
                ? UI_TEXT.voice.stopListening[language]
                : UI_TEXT.voice.startListening[language]}
            </p>
            <p className="text-xs text-[#575366]">
              {isListening
                ? `${UI_TEXT.voice.listeningActive[language]} (${UI_TEXT.voice.stopAndSend[language]})`
                : `${LANGUAGE_LABELS[language].native} (${LANGUAGE_LABELS[language].speechCode})`}
            </p>
          </div>

          {/* Live Recognized Speech Box */}
          {(liveTranscript || recognizedText) && (
            <div className="w-full max-w-xl bg-white border border-[#E8E2D9] rounded-lg p-4 text-left">
              <p className="text-xs font-medium text-[#0F766E] mb-1">
                {UI_TEXT.voice.recognizedLabel[language]}
              </p>
              <p className="text-sm sm:text-base text-[#1E1B2E] font-medium">
                {liveTranscript || recognizedText}
              </p>
            </div>
          )}

          {/* Clear Microphone / Browser Support Error Banner with Retry */}
          {(errorCode || !speechSupported) && (
            <div
              role="alert"
              className="w-full max-w-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] rounded-lg p-4 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <AlertCircle
                  className="w-5 h-5 shrink-0 mt-0.5 text-[#DC2626]"
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                  {errorCode
                    ? UI_TEXT.voice.errors[errorCode][language]
                    : UI_TEXT.voice.errors.unsupported[language]}
                </p>
              </div>
              {speechSupported && errorCode !== 'unsupported' && (
                <button
                  type="button"
                  onClick={startListening}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-[#FECACA] hover:bg-[#FEE2E2] text-xs font-semibold text-[#991B1B] whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{UI_TEXT.voice.retryButton[language]}</span>
                </button>
              )}
            </div>
          )}

          {/* Accessible Text Input Fallback */}
          <form onSubmit={handleFormSubmit} className="w-full max-w-xl flex items-center gap-2 pt-2">
            <label htmlFor="voice-text-fallback" className="sr-only">
              {UI_TEXT.voice.typeFallbackPlaceholder[language]}
            </label>
            <input
              id="voice-text-fallback"
              type="text"
              value={typedInput}
              onChange={(e) => setTypedInput(e.target.value)}
              placeholder={UI_TEXT.voice.typeFallbackPlaceholder[language]}
              className="flex-1 min-w-0 px-4 py-2.5 rounded-lg bg-white border border-[#D6CFC5] text-sm text-[#1E1B2E] placeholder:text-[#78718A] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{UI_TEXT.voice.sendButton[language]}</span>
            </button>
          </form>
        </div>

        {/* Sample Voice Prompts */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[#575366]">
            {UI_TEXT.voice.sampleHeading[language]}
          </p>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_PROMPTS[language].map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleQuerySubmit(prompt, 'sample', language)}
                className="px-3.5 py-2 rounded-lg bg-[#FAF7F2] hover:bg-[#F3ECF8] border border-[#E8E2D9] text-xs sm:text-sm text-[#1E1B2E] transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
              >
                “{prompt}”
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Voice Responses & Actionable Links */}
      {history.length > 0 && (
        <section aria-label="Assistant responses" className="space-y-4">
          {history.map((item) => {
            const isEntrySpeaking = speakingEntryId === item.id;
            return (
              <article
                key={item.id}
                className="bg-white border border-[#E8E2D9] rounded-xl p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-center justify-between text-xs text-[#575366]">
                  <span>
                    {LANGUAGE_LABELS[item.language].native} · {item.timestamp}
                  </span>
                  {ttsSupported && (
                    <button
                      type="button"
                      onClick={() => toggleReadAloud(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] hover:text-[#0D5F59] whitespace-nowrap"
                    >
                      {isEntrySpeaking ? (
                        <>
                          <VolumeX className="w-4 h-4" aria-hidden="true" />
                          <span>{UI_TEXT.voice.stopSpeaking[language]}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-4 h-4" aria-hidden="true" />
                          <span>{UI_TEXT.voice.readAloud[language]}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                <p className="text-sm font-semibold text-[#5B21B6]">“{item.transcript}”</p>
                <p className="text-sm sm:text-base text-[#1E1B2E] leading-relaxed">
                  {item.responseText}
                </p>

                {ttsNoticeByEntry[item.id] === 'fallback-used' && (
                  <p className="text-xs text-[#0F766E] bg-[#E6F4F1] border border-[#0F766E]/20 rounded-lg px-3 py-2">
                    {UI_TEXT.voice.teluguVoiceFallback[language]}
                  </p>
                )}

                {ttsNoticeByEntry[item.id] === 'unavailable' && (
                  <p className="text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
                    {UI_TEXT.voice.ttsUnavailable[language]}
                  </p>
                )}

                {item.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-[#F0ECE4]">
                    {item.suggestions.map((sug, index) => (
                      <button
                        key={`${item.id}-${index}`}
                        type="button"
                        onClick={() => handleSuggestionClick(sug)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
                      >
                        <span>{sug.label[language]}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
