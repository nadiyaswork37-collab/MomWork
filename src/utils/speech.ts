import { Language } from '../types';
import { LANGUAGE_LABELS } from '../data/translations';

export type SpeechErrorCode =
  | 'unsupported'
  | 'notAllowed'
  | 'noSpeech'
  | 'audioCapture'
  | 'generic';

export interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

export interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

export interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

export interface SpeechRecognitionErrorEventLike {
  error: string;
}

export interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  }
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function createSpeechRecognition(language: Language): SpeechRecognitionInstance | null {
  if (typeof window === 'undefined') return null;
  const Constructor = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Constructor) return null;

  const instance = new Constructor();
  // Strictly enforce the selected language code (en-IN, te-IN, hi-IN)
  instance.lang = LANGUAGE_LABELS[language].speechCode;
  instance.interimResults = true;
  instance.continuous = true;
  instance.maxAlternatives = 3;
  return instance;
}

export function mapSpeechError(errorCode: string): SpeechErrorCode {
  switch (errorCode) {
    case 'not-allowed':
    case 'service-not-allowed':
      return 'notAllowed';
    case 'no-speech':
      return 'noSpeech';
    case 'audio-capture':
      return 'audioCapture';
    default:
      return 'generic';
  }
}

export interface SpeechSessionOptions {
  language: Language;
  /** Milliseconds of silence after speech before auto-finalizing (default: 2800ms) */
  pauseToleranceMs?: number;
  /** Maximum total session duration in ms (default: 25000ms) */
  maxDurationMs?: number;
  /** Optional custom constructor for testing */
  recognitionFactory?: (language: Language) => SpeechRecognitionInstance | null;
  onTranscriptUpdate?: (interimOrPartial: string, finalizedSoFar: string) => void;
  onComplete: (finalTranscript: string) => void;
  onError: (code: SpeechErrorCode) => void;
  onStateChange?: (isListening: boolean) => void;
}

export interface SpeechSessionHandle {
  stop: () => void;
  abort: () => void;
}

/**
 * Starts a continuous, pause-tolerant speech recognition session in the exact selected language.
 * Captures complete multi-clause sentences without cutting off on brief natural pauses.
 */
export function startSpeechSession(options: SpeechSessionOptions): SpeechSessionHandle {
  const {
    language,
    pauseToleranceMs = 2800,
    maxDurationMs = 25000,
    recognitionFactory = createSpeechRecognition,
    onTranscriptUpdate,
    onComplete,
    onError,
    onStateChange,
  } = options;

  let recognition: SpeechRecognitionInstance | null = null;
  let manuallyStopped = false;
  let aborted = false;
  let completed = false;
  let silenceTimer: ReturnType<typeof setTimeout> | null = null;
  let maxTimer: ReturnType<typeof setTimeout> | null = null;

  const finalizedSegments: string[] = [];
  let latestInterim = '';
  let hasReceivedAnySpeech = false;
  let restartAttempts = 0;
  const MAX_AUTO_RESTARTS = 2;

  const clearTimers = () => {
    if (silenceTimer !== null) {
      clearTimeout(silenceTimer);
      silenceTimer = null;
    }
    if (maxTimer !== null) {
      clearTimeout(maxTimer);
      maxTimer = null;
    }
  };

  const getCombinedTranscript = () => {
    const joinedFinal = finalizedSegments.join(' ').replace(/\s+/g, ' ').trim();
    const trimmedInterim = latestInterim.replace(/\s+/g, ' ').trim();
    if (joinedFinal && trimmedInterim) {
      // Avoid duplicating if interim mirrors the end of finalized text
      if (joinedFinal.endsWith(trimmedInterim)) return joinedFinal;
      return `${joinedFinal} ${trimmedInterim}`.trim();
    }
    return joinedFinal || trimmedInterim;
  };

  const finishSession = () => {
    if (completed || aborted) return;
    completed = true;
    clearTimers();
    onStateChange?.(false);

    try {
      recognition?.stop();
    } catch {
      // Ignore stop errors if already ended
    }

    const fullText = getCombinedTranscript();
    if (fullText) {
      onComplete(fullText);
    } else if (!manuallyStopped) {
      onError('noSpeech');
    }
  };

  const scheduleSilenceFinish = () => {
    if (silenceTimer !== null) clearTimeout(silenceTimer);
    silenceTimer = setTimeout(() => {
      finishSession();
    }, pauseToleranceMs);
  };

  const attachHandlers = (rec: SpeechRecognitionInstance) => {
    // Strictly lock language on every start/restart
    rec.lang = LANGUAGE_LABELS[language].speechCode;
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 3;

    let sessionFinalIndex = 0;

    rec.onresult = (event) => {
      if (aborted || completed) return;

      let currentInterim = '';
      for (let i = Math.max(event.resultIndex, sessionFinalIndex); i < event.results.length; i += 1) {
        const result = event.results[i];
        const transcript = (result[0]?.transcript ?? '').trim();
        if (!transcript) continue;

        hasReceivedAnySpeech = true;
        if (result.isFinal) {
          finalizedSegments.push(transcript);
          sessionFinalIndex = i + 1;
        } else {
          currentInterim = currentInterim ? `${currentInterim} ${transcript}` : transcript;
        }
      }

      latestInterim = currentInterim;
      const combined = getCombinedTranscript();
      onTranscriptUpdate?.(combined, finalizedSegments.join(' ').trim());

      if (hasReceivedAnySpeech) {
        scheduleSilenceFinish();
      }
    };

    rec.onerror = (event) => {
      if (aborted || completed) return;
      const mapped = mapSpeechError(event.error);

      // If browser reports no-speech during a pause after user already started speaking,
      // finalize what was captured instead of throwing away their sentence.
      if (mapped === 'noSpeech' && hasReceivedAnySpeech) {
        finishSession();
        return;
      }

      // If browser reported 'aborted' from an internal restart, ignore
      if (event.error === 'aborted') {
        return;
      }

      completed = true;
      clearTimers();
      onStateChange?.(false);
      onError(mapped);
    };

    rec.onend = () => {
      if (aborted || completed) return;

      // If the user explicitly clicked Stop, finalize immediately with everything captured
      if (manuallyStopped) {
        finishSession();
        return;
      }

      // Some browsers fire onend prematurely after a brief breath even with continuous=true.
      // If we haven't timed out yet and haven't exceeded restart limit, preserve segments & keep listening.
      if (restartAttempts < MAX_AUTO_RESTARTS) {
        if (latestInterim.trim()) {
          finalizedSegments.push(latestInterim.trim());
          latestInterim = '';
        }
        restartAttempts += 1;
        try {
          const nextRec = recognitionFactory(language);
          if (nextRec) {
            recognition = nextRec;
            attachHandlers(nextRec);
            nextRec.start();
            return;
          }
        } catch {
          // Fall through to finish
        }
      }

      finishSession();
    };
  };

  try {
    recognition = recognitionFactory(language);
    if (!recognition) {
      onStateChange?.(false);
      onError('unsupported');
      return {
        stop: () => {},
        abort: () => {},
      };
    }

    attachHandlers(recognition);
    onStateChange?.(true);

    maxTimer = setTimeout(() => {
      finishSession();
    }, maxDurationMs);

    recognition.start();
  } catch {
    completed = true;
    clearTimers();
    onStateChange?.(false);
    onError('notAllowed');
  }

  return {
    stop: () => {
      if (completed || aborted) return;
      manuallyStopped = true;
      finishSession();
    },
    abort: () => {
      aborted = true;
      completed = true;
      clearTimers();
      onStateChange?.(false);
      try {
        recognition?.abort();
      } catch {
        // Ignore abort errors
      }
    },
  };
}

// ============================================================================
// Natural Indian Number-to-Words & Speech Formatting (English / Telugu / Hindi)
// ============================================================================

const EN_ONES = [
  '',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
];
const EN_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

function twoDigitsEn(n: number): string {
  if (n < 20) return EN_ONES[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o > 0 ? `${EN_TENS[t]} ${EN_ONES[o]}` : EN_TENS[t];
}

function threeDigitsEn(n: number): string {
  const h = Math.floor(n / 100);
  const rem = n % 100;
  if (h === 0) return twoDigitsEn(rem);
  if (rem === 0) return `${EN_ONES[h]} hundred`;
  return `${EN_ONES[h]} hundred ${twoDigitsEn(rem)}`;
}

export function numberToEnglishWords(num: number): string {
  if (!Number.isFinite(num) || num < 0) return String(num);
  const n = Math.floor(num);
  if (n === 0) return 'zero';

  const parts: string[] = [];
  const crore = Math.floor(n / 10000000);
  const lakh = Math.floor((n % 10000000) / 100000);
  const thousand = Math.floor((n % 100000) / 1000);
  const rest = n % 1000;

  if (crore > 0) parts.push(`${numberToEnglishWords(crore)} crore`);
  if (lakh > 0) parts.push(`${twoDigitsEn(lakh)} lakh`);
  if (thousand > 0) parts.push(`${twoDigitsEn(thousand)} thousand`);
  if (rest > 0) parts.push(threeDigitsEn(rest));

  return parts.join(' ').trim();
}

const TE_0_TO_19 = [
  'సున్నా',
  'ఒకటి',
  'రెండు',
  'మూడు',
  'నాలుగు',
  'ఐదు',
  'ఆరు',
  'ఏడు',
  'ఎనిమిది',
  'తొమ్మిది',
  'పది',
  'పదకొండు',
  'పన్నెండు',
  'పదమూడు',
  'పద్నాలుగు',
  'పదిహేను',
  'పదహారు',
  'పదిహేడు',
  'పద్దెనిమిది',
  'పంతొమ్మిది',
];
const TE_TENS_EXACT = ['', 'పది', 'ఇరవై', 'ముప్పై', 'నలభై', 'యాభై', 'అరవై', 'డెబ్బై', 'ఎనభై', 'తొంభై'];

function twoDigitsTe(n: number): string {
  if (n < 20) return TE_0_TO_19[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o > 0 ? `${TE_TENS_EXACT[t]} ${TE_0_TO_19[o]}` : TE_TENS_EXACT[t];
}

function threeDigitsTe(n: number): string {
  const h = Math.floor(n / 100);
  const rem = n % 100;
  if (h === 0) return twoDigitsTe(rem);
  const hundredWord =
    h === 1
      ? rem === 0
        ? 'వంద'
        : 'నూట'
      : rem === 0
        ? `${TE_0_TO_19[h]} వందలు`
        : `${TE_0_TO_19[h]} వందల`;
  return rem === 0 ? hundredWord : `${hundredWord} ${twoDigitsTe(rem)}`;
}

export function numberToTeluguWords(num: number): string {
  if (!Number.isFinite(num) || num < 0) return String(num);
  const n = Math.floor(num);
  if (n === 0) return 'సున్నా';

  const parts: string[] = [];
  const crore = Math.floor(n / 10000000);
  const lakh = Math.floor((n % 10000000) / 100000);
  const thousand = Math.floor((n % 100000) / 1000);
  const rest = n % 1000;

  if (crore > 0) {
    parts.push(crore === 1 ? 'ఒక కోటి' : `${numberToTeluguWords(crore)} కోట్ల`);
  }
  if (lakh > 0) {
    parts.push(lakh === 1 ? (thousand + rest > 0 ? 'ఒక లక్ష' : 'లక్ష') : `${twoDigitsTe(lakh)} లక్షల`);
  }
  if (thousand > 0) {
    if (thousand === 1) {
      parts.push(rest > 0 ? 'వెయ్యి' : 'ఒక వెయ్యి');
    } else {
      parts.push(`${twoDigitsTe(thousand)} వేల`);
    }
  }
  if (rest > 0) {
    parts.push(threeDigitsTe(rest));
  }

  return parts.join(' ').trim();
}

const HI_0_TO_99: string[] = [
  'शून्य', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ',
  'दस', 'ग्यारह', 'बारह', 'तेरह', 'चौदह', 'पंद्रह', 'सोलह', 'सत्रह', 'अठारह', 'उन्नीस',
  'बीस', 'इक्कीस', 'बाईस', 'तेईस', 'चौबीस', 'पच्चीस', 'छब्बीस', 'सत्ताईस', 'अट्ठाईस', 'उनतीस',
  'तीस', 'इकतीस', 'बत्तीस', 'तैंतीस', 'चौंतीस', 'पैंतीस', 'छत्तीस', 'सैंतीस', 'अड़तीस', 'उनतालीस',
  'चालीस', 'इकतालीस', 'बयालीस', 'तैंतालीस', 'चवालीस', 'पैंतालीस', 'छियालीस', 'सैंतालीस', 'अड़तालीस', 'उनचास',
  'पचास', 'इक्यावन', 'बावन', 'तिरेपन', 'चौवन', 'पचपन', 'छप्पन', 'सत्तावन', 'अट्ठावन', 'उनसठ',
  'साठ', 'इकसठ', 'बासठ', 'तिरेसठ', 'चौंसठ', 'पैंसठ', 'छियासठ', 'सरसठ', 'अड़सठ', 'उनहत्तर',
  'सत्तर', 'इकहत्तर', 'बहत्तर', 'तिहत्तर', 'चौहत्तर', 'पचहत्तर', 'छिहत्तर', 'सतहत्तर', 'अठहत्तर', 'उनासी',
  'अस्सी', 'इक्यासी', 'बयासी', 'तिरासी', 'चौरासी', 'पचासी', 'छियासी', 'सत्तासी', 'अट्ठासी', 'नवासी',
  'नब्बे', 'इक्यानबे', 'बानबे', 'तिरानबे', 'चौरानबे', 'पचानबे', 'छियानबे', 'सत्तानबे', 'अट्ठानबे', 'निन्यानबे',
];

function threeDigitsHi(n: number): string {
  const h = Math.floor(n / 100);
  const rem = n % 100;
  if (h === 0) return HI_0_TO_99[rem];
  if (rem === 0) return `${HI_0_TO_99[h]} सौ`;
  return `${HI_0_TO_99[h]} सौ ${HI_0_TO_99[rem]}`;
}

export function numberToHindiWords(num: number): string {
  if (!Number.isFinite(num) || num < 0) return String(num);
  const n = Math.floor(num);
  if (n === 0) return 'शून्य';

  const parts: string[] = [];
  const crore = Math.floor(n / 10000000);
  const lakh = Math.floor((n % 10000000) / 100000);
  const thousand = Math.floor((n % 100000) / 1000);
  const rest = n % 1000;

  if (crore > 0) parts.push(`${numberToHindiWords(crore)} करोड़`);
  if (lakh > 0) parts.push(`${HI_0_TO_99[lakh]} लाख`);
  if (thousand > 0) parts.push(`${HI_0_TO_99[thousand]} हजार`);
  if (rest > 0) parts.push(threeDigitsHi(rest));

  return parts.join(' ').trim();
}

function numberToWords(num: number, language: Language): string {
  if (language === 'te') return numberToTeluguWords(num);
  if (language === 'hi') return numberToHindiWords(num);
  return numberToEnglishWords(num);
}

function parseIndianDigits(raw: string): number {
  return Number.parseInt(raw.replace(/,/g, ''), 10);
}

/**
 * Converts display text containing currency symbols (₹), dashes (–, -), brackets,
 * slashes, percentages, and math/formula tokens into natural spoken prose in the
 * selected language so TTS never reads punctuation or symbols literally.
 */
export function formatTextForSpeech(text: string, language: Language): string {
  let out = text;

  // 1. Currency ranges with optional "/month" / "/నెల" / "/మాసం" / "/माह"
  // e.g. "₹12,000–₹16,000/month" or "₹12,000 - ₹16,000"
  const currencyRangeRegex =
    /₹\s*([\d,]+)\s*[–—-]\s*₹?\s*([\d,]+)(?:\s*\/\s*(month|mo|నెల|మాసం|माह|महीना))?/gi;
  out = out.replace(currencyRangeRegex, (_match, rawMin: string, rawMax: string, period?: string) => {
    const minWords = numberToWords(parseIndianDigits(rawMin), language);
    const maxWords = numberToWords(parseIndianDigits(rawMax), language);
    const hasMonth = Boolean(period);

    if (language === 'te') {
      const base = `${minWords} నుంచి ${maxWords} రూపాయలు`;
      return hasMonth ? `నెలకు ${base}` : base;
    }
    if (language === 'hi') {
      const base = `${minWords} से ${maxWords} रुपये`;
      return hasMonth ? `${base} प्रति माह` : base;
    }
    const base = `${minWords} to ${maxWords} rupees`;
    return hasMonth ? `${base} per month` : base;
  });

  // 2. Single currency values with optional "/month"
  // e.g. "₹15,000/month" or "₹15,000"
  const singleCurrencyRegex = /₹\s*([\d,]+)(?:\s*\/\s*(month|mo|నెల|మాసం|माह|महीना))?/gi;
  out = out.replace(singleCurrencyRegex, (_match, rawAmt: string, period?: string) => {
    const amtWords = numberToWords(parseIndianDigits(rawAmt), language);
    const hasMonth = Boolean(period);

    if (language === 'te') {
      const base = `${amtWords} రూపాయలు`;
      return hasMonth ? `నెలకు ${base}` : base;
    }
    if (language === 'hi') {
      const base = `${amtWords} रुपये`;
      return hasMonth ? `${base} प्रति माह` : base;
    }
    const base = `${amtWords} rupees`;
    return hasMonth ? `${base} per month` : base;
  });

  // 3. Common formula & keyboard shortcut tokens inside lessons
  if (language === 'te') {
    out = out.replace(/=SUM\([^)]*\)/gi, 'సమ్ ఫార్ములా');
    out = out.replace(/=SUM\(\)/gi, 'సమ్ ఫార్ములా');
    out = out.replace(/\bCtrl\s*\+\s*([A-Z])\b/gi, 'కంట్రోల్ $1');
  } else if (language === 'hi') {
    out = out.replace(/=SUM\([^)]*\)/gi, 'सम फॉर्मूला');
    out = out.replace(/=SUM\(\)/gi, 'सम फॉर्मूला');
    out = out.replace(/\bCtrl\s*\+\s*([A-Z])\b/gi, 'कंट्रोल $1');
  } else {
    out = out.replace(/=SUM\([^)]*\)/gi, 'equals SUM formula');
    out = out.replace(/=SUM\(\)/gi, 'equals SUM formula');
    out = out.replace(/\bCtrl\s*\+\s*([A-Z])\b/gi, 'Control $1');
  }

  // 4. Number ranges like "2–3" or "4-5" or "1–5"
  out = out.replace(/(\d+)\s*[–—-]\s*(\d+)/g, (_m, a: string, b: string) => {
    if (language === 'te') return `${a} నుంచి ${b}`;
    if (language === 'hi') return `${a} से ${b}`;
    return `${a} to ${b}`;
  });

  // 5. Percentages like "75%"
  out = out.replace(/(\d+)\s*%/g, (_m, num: string) => {
    if (language === 'te') return `${num} శాతం`;
    if (language === 'hi') return `${num} प्रतिशत`;
    return `${num} percent`;
  });

  // 6. Rate slashes like "/day", "/month", "/hr"
  if (language === 'te') {
    out = out.replace(/\/\s*day\b/gi, ' రోజుకు');
    out = out.replace(/\/\s*month\b/gi, ' నెలకు');
    out = out.replace(/\/\s*hr\b/gi, ' గంటకు');
    out = out.replace(/\bhrs\b/gi, 'గంటలు');
  } else if (language === 'hi') {
    out = out.replace(/\/\s*day\b/gi, ' प्रति दिन');
    out = out.replace(/\/\s*month\b/gi, ' प्रति माह');
    out = out.replace(/\/\s*hr\b/gi, ' प्रति घंटे');
    out = out.replace(/\bhrs\b/gi, 'घंटे');
  } else {
    out = out.replace(/\/\s*day\b/gi, ' per day');
    out = out.replace(/\/\s*month\b/gi, ' per month');
    out = out.replace(/\/\s*hr\b/gi, ' per hour');
    out = out.replace(/\bhrs\b/gi, 'hours');
  }

  // 7. Word/word slashes -> "or" / "లేదా" / "या"
  out = out.replace(/\s*\/\s*/g, () => {
    if (language === 'te') return ' లేదా ';
    if (language === 'hi') return ' या ';
    return ' or ';
  });

  // 8. Replace arrows and middots with gentle pauses
  out = out.replace(/[→·•|]/g, ', ');

  // 9. Replace dashes/hyphens between spaced words with gentle commas (never spoken as "hyphen")
  out = out.replace(/\s+[–—-]+\s+/g, ', ');
  out = out.replace(/[–—]/g, ' ');

  // 10. Remove brackets, parentheses, and quotation marks completely
  out = out.replace(/[()[\]{}"'“”‘’]/g, ' ');

  // 11. Remove stray mathematical symbols (=, +, *, #)
  out = out.replace(/[=+*#]/g, ' ');

  // 12. Normalize whitespace and repeated commas
  out = out.replace(/\s*,\s*,+/g, ',');
  out = out.replace(/\s+/g, ' ').trim();

  // Capitalize first letter in English for clean TTS cadence
  if (language === 'en' && out.length > 0) {
    out = out.charAt(0).toUpperCase() + out.slice(1);
  }

  return out;
}

// ============================================================================
// Text-to-Speech Playback with Reliable Telugu (te-IN) Discovery & Fallback
// ============================================================================

export type SpeakStatusCode = 'native' | 'fallback-used' | 'unavailable';

export interface SpeakStatus {
  code: SpeakStatusCode;
  language: Language;
  selectedVoiceLang?: string;
  selectedVoiceName?: string;
}

export interface SpeakCallbacks {
  onEnd?: () => void;
  onStatus?: (status: SpeakStatus) => void;
}

let activePlaybackToken = 0;

export function isSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

function normalizeBcp47(lang: string): string {
  return lang.trim().replace(/_/g, '-').toLowerCase();
}

export function findBestVoiceForLanguage(
  voices: SpeechSynthesisVoice[],
  language: Language
): SpeechSynthesisVoice | undefined {
  if (!voices || voices.length === 0) return undefined;

  const targetLang = normalizeBcp47(LANGUAGE_LABELS[language].speechCode); // e.g. 'te-in'
  const prefix = targetLang.split('-')[0]; // e.g. 'te'

  // 1. Exact BCP-47 match (e.g. te-IN / te_IN)
  const exactMatch = voices.find((v) => normalizeBcp47(v.lang) === targetLang);
  if (exactMatch) return exactMatch;

  // 2. Language prefix match (e.g. 'te' or 'te-Latn')
  const prefixMatch = voices.find((v) => {
    const norm = normalizeBcp47(v.lang);
    return norm === prefix || norm.startsWith(`${prefix}-`);
  });
  if (prefixMatch) return prefixMatch;

  // 3. Name-based fallback for browsers with non-standard lang metadata
  if (language === 'te') {
    return voices.find((v) => {
      const n = v.name.toLowerCase();
      return n.includes('telugu') || v.name.includes('తెలుగు');
    });
  }
  if (language === 'hi') {
    return voices.find((v) => {
      const n = v.name.toLowerCase();
      return n.includes('hindi') || v.name.includes('हिन्दी') || v.name.includes('हिंदी');
    });
  }

  return voices.find((v) => normalizeBcp47(v.lang).startsWith('en'));
}

export function checkVoiceAvailability(
  language: Language,
  voicesList?: SpeechSynthesisVoice[]
): {
  ttsSupported: boolean;
  hasNativeVoice: boolean;
  voice?: SpeechSynthesisVoice;
} {
  if (!isSpeechSynthesisSupported()) {
    return { ttsSupported: false, hasNativeVoice: false };
  }
  const voices = voicesList ?? window.speechSynthesis.getVoices();
  const voice = findBestVoiceForLanguage(voices, language);
  return {
    ttsSupported: true,
    hasNativeVoice: Boolean(voice),
    voice,
  };
}

export function waitForVoices(timeoutMs = 500): Promise<SpeechSynthesisVoice[]> {
  if (!isSpeechSynthesisSupported()) return Promise.resolve([]);
  const existing = window.speechSynthesis.getVoices();
  if (existing && existing.length > 0) {
    return Promise.resolve(existing);
  }

  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.speechSynthesis.removeEventListener?.('voiceschanged', onVoicesChanged);
      resolve(window.speechSynthesis.getVoices() ?? []);
    };
    const onVoicesChanged = () => {
      const loaded = window.speechSynthesis.getVoices();
      if (loaded && loaded.length > 0) finish();
    };

    window.speechSynthesis.addEventListener?.('voiceschanged', onVoicesChanged);
    setTimeout(finish, timeoutMs);
  });
}

/**
 * Transliterates Telugu script (U+0C00..U+0C7F) into Devanagari script so that when a
 * browser/OS lacks a te-IN TTS voice, an available Hindi (hi-IN) voice can pronounce
 * Telugu words clearly and naturally instead of producing silence.
 */
export function transliterateTeluguToDevanagari(input: string): string {
  const map: Record<string, string> = {
    'ం': 'ं',
    'ః': 'ः',
    'అ': 'अ',
    'आ': 'आ',
    'ఆ': 'आ',
    'ఇ': 'इ',
    'ఈ': 'ई',
    'ఉ': 'उ',
    'ఊ': 'ऊ',
    'ఋ': 'ऋ',
    'ఎ': 'ए',
    'ఏ': 'ए',
    'ఐ': 'ऐ',
    'ఒ': 'ओ',
    'ఓ': 'ओ',
    'ఔ': 'औ',
    'క': 'क',
    'ఖ': 'ख',
    'గ': 'ग',
    'ఘ': 'घ',
    'ఙ': 'ङ',
    'చ': 'च',
    'ఛ': 'छ',
    'జ': 'ज',
    'ఝ': 'झ',
    'ఞ': 'ञ',
    'ట': 'ट',
    'ठ': 'ठ',
    'ఠ': 'ठ',
    'డ': 'ड',
    'ఢ': 'ढ',
    'ణ': 'ण',
    'త': 'त',
    'థ': 'थ',
    'ద': 'द',
    'ధ': 'ध',
    'న': 'न',
    'ప': 'प',
    'ఫ': 'फ',
    'బ': 'ब',
    'భ': 'भ',
    'మ': 'म',
    'య': 'य',
    'ర': 'र',
    'ఱ': 'र',
    'ల': 'ल',
    'ళ': 'ल',
    'వ': 'व',
    'శ': 'श',
    'ష': 'ष',
    'స': 'स',
    'హ': 'ह',
    'ా': 'ा',
    'ి': 'ि',
    'ీ': 'ी',
    'ు': 'ु',
    'ూ': 'ू',
    'ృ': 'ृ',
    'ె': 'े',
    'ే': 'े',
    'ై': 'ै',
    'ొ': 'ो',
    'ో': 'ो',
    'ౌ': 'ौ',
    '్': '्',
    '౦': '0',
    '౧': '1',
    '౨': '2',
    '౩': '3',
    '౪': '4',
    '౫': '5',
    '౬': '6',
    '౭': '7',
    '౮': '8',
    '౯': '9',
  };

  let out = '';
  for (const ch of input) {
    out += map[ch] ?? ch;
  }
  return out;
}

/**
 * Transliterates Telugu script into readable phonetic Romanized syllables for an
 * English (en-IN / en) voice when neither te-IN nor hi-IN TTS voices are available.
 */
export function transliterateTeluguToPhoneticEnglish(input: string): string {
  const independentVowels: Record<string, string> = {
    'అ': 'a',
    'ఆ': 'aa',
    'ఇ': 'i',
    'ఈ': 'ee',
    'ఉ': 'u',
    'ఊ': 'oo',
    'ఋ': 'ru',
    'ఎ': 'e',
    'ఏ': 'ae',
    'ఐ': 'ai',
    'ఒ': 'o',
    'ఓ': 'oh',
    'ఔ': 'au',
  };

  const consonants: Record<string, string> = {
    'క': 'k', 'ఖ': 'kh', 'గ': 'g', 'ఘ': 'gh', 'ఙ': 'ng',
    'చ': 'ch', 'ఛ': 'chh', 'జ': 'j', 'ఝ': 'jh', 'ఞ': 'ny',
    'ట': 't', 'ఠ': 'th', 'డ': 'd', 'ఢ': 'dh', 'ణ': 'n',
    'త': 't', 'థ': 'th', 'ద': 'd', 'ధ': 'dh', 'న': 'n',
    'ప': 'p', 'ఫ': 'ph', 'బ': 'b', 'భ': 'bh', 'మ': 'm',
    'య': 'y', 'ర': 'r', 'ఱ': 'r', 'ల': 'l', 'ళ': 'l',
    'వ': 'v', 'శ': 'sh', 'ష': 'sh', 'స': 's', 'హ': 'h',
  };

  const vowelSigns: Record<string, string> = {
    'ా': 'aa', 'ి': 'i', 'ీ': 'ee', 'ు': 'u', 'ూ': 'oo',
    'ృ': 'ru', 'ె': 'e', 'ే': 'ae', 'ై': 'ai', 'ొ': 'o',
    'ో': 'oh', 'ౌ': 'au',
  };

  const chars = Array.from(input);
  let out = '';
  for (let i = 0; i < chars.length; i += 1) {
    const ch = chars[i];
    if (independentVowels[ch]) {
      out += independentVowels[ch];
      continue;
    }
    if (consonants[ch]) {
      const next = chars[i + 1];
      if (next === '్') {
        out += consonants[ch];
        i += 1;
      } else if (next && vowelSigns[next]) {
        out += consonants[ch] + vowelSigns[next];
        i += 1;
      } else {
        out += `${consonants[ch]}a`;
      }
      continue;
    }
    if (ch === 'ం') {
      out += 'm';
    } else if (ch === 'ః') {
      out += 'ha';
    } else {
      out += ch;
    }
  }
  return out.replace(/\s+/g, ' ').trim();
}

function chunkTextForSpeech(text: string, maxLen = 160): string[] {
  const sentences = text
    .split(/(?<=[.?!।])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  for (const sentence of sentences) {
    if (sentence.length <= maxLen) {
      chunks.push(sentence);
      continue;
    }
    const subParts = sentence.split(/,\s*/);
    let current = '';
    for (const part of subParts) {
      const candidate = current ? `${current}, ${part}` : part;
      if (candidate.length <= maxLen) {
        current = candidate;
      } else {
        if (current) chunks.push(current);
        current = part;
      }
    }
    if (current) chunks.push(current);
  }
  return chunks.length > 0 ? chunks : [text];
}

function speakChunksSequentially(
  chunks: string[],
  langCode: string,
  voice: SpeechSynthesisVoice | undefined,
  rate: number,
  token: number,
  onComplete: () => void,
  onFailure: () => void
): void {
  let index = 0;

  const speakNext = () => {
    if (token !== activePlaybackToken) return;
    if (index >= chunks.length) {
      onComplete();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(chunks[index]);
    utterance.lang = langCode;
    utterance.rate = rate;
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => {
      if (token !== activePlaybackToken) return;
      index += 1;
      speakNext();
    };

    utterance.onerror = () => {
      if (token !== activePlaybackToken) return;
      onFailure();
    };

    window.speechSynthesis.speak(utterance);
  };

  speakNext();
}

export function speakText(
  rawText: string,
  language: Language,
  onEndOrCallbacks?: (() => void) | SpeakCallbacks
): boolean {
  const callbacks: SpeakCallbacks =
    typeof onEndOrCallbacks === 'function'
      ? { onEnd: onEndOrCallbacks }
      : (onEndOrCallbacks ?? {});

  if (!isSpeechSynthesisSupported()) {
    callbacks.onStatus?.({ code: 'unavailable', language });
    callbacks.onEnd?.();
    return false;
  }

  const spokenText = formatTextForSpeech(rawText, language);
  if (!spokenText) {
    callbacks.onEnd?.();
    return false;
  }

  activePlaybackToken += 1;
  const token = activePlaybackToken;

  const wasBusy = window.speechSynthesis.speaking || window.speechSynthesis.pending;
  if (wasBusy) {
    window.speechSynthesis.cancel();
  }

  const beginPlayback = (voices: SpeechSynthesisVoice[]) => {
    if (token !== activePlaybackToken) return;

    const targetLang = LANGUAGE_LABELS[language].speechCode; // en-IN / te-IN / hi-IN
    const nativeVoice = findBestVoiceForLanguage(voices, language);
    const rate = language === 'en' ? 0.95 : 0.92;

    const tryFallbackPlayback = () => {
      if (token !== activePlaybackToken) return;

      if (language === 'te') {
        const hindiVoice = findBestVoiceForLanguage(voices, 'hi');
        if (hindiVoice) {
          const devanagariText = transliterateTeluguToDevanagari(spokenText);
          const fallbackChunks = chunkTextForSpeech(devanagariText);
          callbacks.onStatus?.({
            code: 'fallback-used',
            language,
            selectedVoiceLang: hindiVoice.lang,
            selectedVoiceName: hindiVoice.name,
          });
          speakChunksSequentially(
            fallbackChunks,
            hindiVoice.lang || 'hi-IN',
            hindiVoice,
            0.9,
            token,
            () => callbacks.onEnd?.(),
            () => {
              callbacks.onStatus?.({ code: 'unavailable', language });
              callbacks.onEnd?.();
            }
          );
          return;
        }

        const englishVoice = findBestVoiceForLanguage(voices, 'en');
        if (englishVoice) {
          const romanText = transliterateTeluguToPhoneticEnglish(spokenText);
          const fallbackChunks = chunkTextForSpeech(romanText);
          callbacks.onStatus?.({
            code: 'fallback-used',
            language,
            selectedVoiceLang: englishVoice.lang,
            selectedVoiceName: englishVoice.name,
          });
          speakChunksSequentially(
            fallbackChunks,
            englishVoice.lang || 'en-IN',
            englishVoice,
            0.9,
            token,
            () => callbacks.onEnd?.(),
            () => {
              callbacks.onStatus?.({ code: 'unavailable', language });
              callbacks.onEnd?.();
            }
          );
          return;
        }
      }

      callbacks.onStatus?.({ code: 'unavailable', language });
      callbacks.onEnd?.();
    };

    // If Telugu is requested and NO native Telugu voice exists in the browser,
    // immediately invoke the graceful phonetic fallback instead of letting the browser
    // pick an English voice that silently skips Telugu Unicode characters.
    if (language === 'te' && !nativeVoice) {
      tryFallbackPlayback();
      return;
    }

    const chunks = chunkTextForSpeech(spokenText);
    callbacks.onStatus?.({
      code: 'native',
      language,
      selectedVoiceLang: nativeVoice?.lang ?? targetLang,
      selectedVoiceName: nativeVoice?.name,
    });

    speakChunksSequentially(
      chunks,
      nativeVoice?.lang || targetLang,
      nativeVoice,
      rate,
      token,
      () => callbacks.onEnd?.(),
      () => {
        // If native voice errored (e.g., offline remote voice), fall back gracefully
        if (language === 'te') {
          tryFallbackPlayback();
        } else {
          callbacks.onStatus?.({ code: 'unavailable', language });
          callbacks.onEnd?.();
        }
      }
    );
  };

  try {
    const startAfterCancel = () => {
      const immediateVoices = window.speechSynthesis.getVoices();
      if (immediateVoices && immediateVoices.length > 0) {
        beginPlayback(immediateVoices);
      } else {
        void waitForVoices(500).then((loadedVoices) => {
          beginPlayback(loadedVoices);
        });
      }
    };

    if (wasBusy) {
      setTimeout(startAfterCancel, 60);
    } else {
      startAfterCancel();
    }
    return true;
  } catch {
    callbacks.onStatus?.({ code: 'unavailable', language });
    callbacks.onEnd?.();
    return false;
  }
}

export function stopSpeaking(): void {
  activePlaybackToken += 1;
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}
