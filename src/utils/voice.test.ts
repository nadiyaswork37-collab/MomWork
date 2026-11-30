import assert from 'node:assert/strict';
import { COURSES } from '../data/courses';
import { JOBS } from '../data/jobs';
import { Language, UserProfile } from '../types';
import { analyzeVoiceQuery } from './matching';
import {
  SpeakStatus,
  SpeechRecognitionInstance,
  checkVoiceAvailability,
  findBestVoiceForLanguage,
  formatTextForSpeech,
  speakText,
  startSpeechSession,
  transliterateTeluguToDevanagari,
  transliterateTeluguToPhoneticEnglish,
} from './speech';

const TEST_PROFILE: UserProfile = {
  name: 'Lakshmi Devi',
  education: '12th-pass',
  skills: ['digital-literacy', 'communication'],
  customSkills: [],
  experience: 'Home organization',
  preferredLanguage: 'en',
  workingHours: '4-5',
  workPreferences: ['work-from-home', 'part-time'],
  location: 'Hyderabad',
};

function createMockRecognitionFactory(
  capturedLangs: string[],
  scriptedEvents: (rec: SpeechRecognitionInstance) => void
) {
  return (_lang: Language): SpeechRecognitionInstance => {
    const rec: SpeechRecognitionInstance = {
      lang: '',
      interimResults: false,
      continuous: false,
      maxAlternatives: 1,
      onresult: null,
      onerror: null,
      onend: null,
      start: () => {
        capturedLangs.push(rec.lang);
        scriptedEvents(rec);
      },
      stop: () => {},
      abort: () => {},
    };
    return rec;
  };
}

async function testContinuousPauseTolerantRecognition() {
  const scenarios: { lang: Language; expectedCode: string; part1: string; part2: string }[] = [
    {
      lang: 'en',
      expectedCode: 'en-IN',
      part1: 'I am looking for part time',
      part2: 'data entry jobs from home',
    },
    {
      lang: 'te',
      expectedCode: 'te-IN',
      part1: 'నాకు ఇంటి నుండి చేసే',
      part2: 'డేటా ఎంట్రీ ఉద్యోగాలు చూపించు',
    },
    {
      lang: 'hi',
      expectedCode: 'hi-IN',
      part1: 'मुझे घर से काम करने वाली',
      part2: 'डेटा एंट्री की नौकरी दिखाएं',
    },
  ];

  for (const s of scenarios) {
    const capturedLangs: string[] = [];
    const finalTranscript = await new Promise<string>((resolve, reject) => {
      startSpeechSession({
        language: s.lang,
        pauseToleranceMs: 80,
        maxDurationMs: 2000,
        recognitionFactory: createMockRecognitionFactory(capturedLangs, (rec) => {
          setTimeout(() => {
            rec.onresult?.({
              resultIndex: 0,
              results: {
                length: 1,
                0: { isFinal: true, length: 1, 0: { transcript: s.part1, confidence: 0.96 } },
              },
            });
          }, 10);

          setTimeout(() => {
            rec.onresult?.({
              resultIndex: 1,
              results: {
                length: 2,
                0: { isFinal: true, length: 1, 0: { transcript: s.part1, confidence: 0.96 } },
                1: { isFinal: true, length: 1, 0: { transcript: s.part2, confidence: 0.95 } },
              },
            });
          }, 40);
        }),
        onComplete: (text) => resolve(text),
        onError: (err) => reject(new Error(`Unexpected error for ${s.lang}: ${err}`)),
      });
    });

    assert.equal(capturedLangs[0], s.expectedCode, `Lang code mismatch for ${s.lang}`);
    assert.equal(
      finalTranscript,
      `${s.part1} ${s.part2}`,
      `Complete multi-clause sentence must be captured in ${s.lang}`
    );
  }
  console.log('✓ Speech recognition pause-tolerance & language locking passed (EN, TE, HI)');
}

function testTtsFormatting() {
  const enCurrency = formatTextForSpeech('₹12,000–₹16,000/month', 'en');
  assert.equal(enCurrency, 'Twelve thousand to sixteen thousand rupees per month');

  const teCurrency = formatTextForSpeech('₹12,000–₹16,000/నెల', 'te');
  assert.equal(teCurrency, 'నెలకు పన్నెండు వేల నుంచి పదహారు వేల రూపాయలు');

  const teCurrencyEnMonth = formatTextForSpeech('₹12,000–₹16,000/month', 'te');
  assert.equal(teCurrencyEnMonth, 'నెలకు పన్నెండు వేల నుంచి పదహారు వేల రూపాయలు');

  const hiCurrency = formatTextForSpeech('₹12,000–₹16,000/माह', 'hi');
  assert.equal(hiCurrency, 'बारह हजार से सोलह हजार रुपये प्रति माह');

  const hiCurrencyEnMonth = formatTextForSpeech('₹12,000–₹16,000/month', 'hi');
  assert.equal(hiCurrencyEnMonth, 'बारह हजार से सोलह हजार रुपये प्रति माह');

  const samples: { lang: Language; input: string }[] = [
    {
      lang: 'en',
      input: 'Check (60% match) — ₹15,000–₹24,000/month · 2–3 hrs/day · =SUM(B2:B6) [Ctrl+Z]',
    },
    {
      lang: 'te',
      input: 'మీ మ్యాచ్ (75%) — ₹13,500–₹20,000/నెల · 3–4 hrs/day · Ctrl+Z',
    },
    {
      lang: 'hi',
      input: 'आपका मिलान (80%) — ₹15,000–₹24,000/माह · 2–3 hrs/day · =SUM(B2:B6)',
    },
  ];

  for (const sample of samples) {
    const spoken = formatTextForSpeech(sample.input, sample.lang);
    assert.equal(/[₹–—()[\]{}"'=/]/.test(spoken), false, `Forbidden symbol found in: ${spoken}`);
    assert.equal(/\s-\s/.test(spoken), false, `Spaced hyphen found in: ${spoken}`);
  }
  console.log('✓ Text-to-Speech currency, range & symbol normalization passed (EN, TE, HI)');
}

function testLanguageConsistency() {
  const teResult = analyzeVoiceQuery(
    'ఇంటి నుండి చేసే డేటా ఎంట్రీ ఉద్యోగాలు చూపించు',
    'te',
    TEST_PROFILE,
    JOBS,
    COURSES
  );
  assert.ok(teResult.responseText.length > 10);
  const teSpoken = formatTextForSpeech(teResult.responseText, 'te');
  assert.equal(/\b(match|month|skills|hours)\b/i.test(teSpoken), false, `English leaked into TE: ${teSpoken}`);

  const hiResult = analyzeVoiceQuery(
    'मुझे घर से काम करने वाली डेटा एंट्री की नौकरी दिखाएं',
    'hi',
    TEST_PROFILE,
    JOBS,
    COURSES
  );
  assert.ok(hiResult.responseText.length > 10);
  const hiSpoken = formatTextForSpeech(hiResult.responseText, 'hi');
  assert.equal(/\b(match|month|skills|hours)\b/i.test(hiSpoken), false, `English leaked into HI: ${hiSpoken}`);

  const enResult = analyzeVoiceQuery(
    'Show me part time data entry jobs from home',
    'en',
    TEST_PROFILE,
    JOBS,
    COURSES
  );
  assert.ok(enResult.responseText.length > 10);
  const enSpoken = formatTextForSpeech(enResult.responseText, 'en');
  assert.equal(/[\u0C00-\u0C7F\u0900-\u097F]/.test(enSpoken), false, `Non-English leaked into EN: ${enSpoken}`);

  console.log('✓ Language consistency & intent routing passed (EN, TE, HI)');
}

interface MockUtterance {
  text: string;
  lang: string;
  rate: number;
  voice?: SpeechSynthesisVoice;
  onend: (() => void) | null;
  onerror: (() => void) | null;
}

function installMockSpeechSynthesis(
  voices: SpeechSynthesisVoice[],
  options?: { failVoiceName?: string }
) {
  const spokenUtterances: MockUtterance[] = [];

  class MockSpeechSynthesisUtterance implements MockUtterance {
    text: string;
    lang = '';
    rate = 1;
    voice?: SpeechSynthesisVoice;
    onend: (() => void) | null = null;
    onerror: (() => void) | null = null;
    constructor(text: string) {
      this.text = text;
    }
  }

  const mockSynth = {
    speaking: false,
    pending: false,
    getVoices: () => voices,
    cancel: () => {
      mockSynth.speaking = false;
      mockSynth.pending = false;
    },
    speak: (u: MockUtterance) => {
      spokenUtterances.push(u);
      mockSynth.speaking = true;
      setTimeout(() => {
        mockSynth.speaking = false;
        if (options?.failVoiceName && u.voice?.name === options.failVoiceName) {
          u.onerror?.();
        } else {
          u.onend?.();
        }
      }, 5);
    },
    addEventListener: () => {},
    removeEventListener: () => {},
  };

  Object.defineProperty(globalThis, 'window', {
    value: { speechSynthesis: mockSynth },
    configurable: true,
    writable: true,
  });
  Object.defineProperty(globalThis, 'SpeechSynthesisUtterance', {
    value: MockSpeechSynthesisUtterance,
    configurable: true,
    writable: true,
  });

  return { spokenUtterances };
}

async function testTeluguTtsPlaybackAndFallbacks() {
  const mkVoice = (name: string, lang: string): SpeechSynthesisVoice =>
    ({ name, lang, default: false, localService: true, voiceURI: name } as SpeechSynthesisVoice);

  // 1. Voice discovery handles te-IN, te_IN, and Telugu name
  const teExact = findBestVoiceForLanguage([mkVoice('Google తెలుగు', 'te-IN')], 'te');
  assert.equal(teExact?.lang, 'te-IN');

  const teUnderscore = findBestVoiceForLanguage([mkVoice('Android Telugu', 'te_IN')], 'te');
  assert.equal(teUnderscore?.lang, 'te_IN');

  // 2. Native te-IN playback speaks Telugu directly
  {
    const voices = [
      mkVoice('Google UK English', 'en-GB'),
      mkVoice('Google हिन्दी', 'hi-IN'),
      mkVoice('Google తెలుగు', 'te-IN'),
    ];
    const { spokenUtterances } = installMockSpeechSynthesis(voices);
    const availability = checkVoiceAvailability('te', voices);
    assert.equal(availability.hasNativeVoice, true);
    assert.equal(availability.voice?.lang, 'te-IN');

    const status = await new Promise<SpeakStatus>((resolve) => {
      let lastStatus: SpeakStatus | null = null;
      speakText('మీకు ₹12,000–₹16,000/నెల వేతనం లభిస్తుంది.', 'te', {
        onStatus: (s) => {
          lastStatus = s;
        },
        onEnd: () => resolve(lastStatus!),
      });
    });

    assert.equal(status.code, 'native');
    assert.equal(status.selectedVoiceLang, 'te-IN');
    assert.equal(spokenUtterances.length, 1);
    assert.equal(spokenUtterances[0].lang, 'te-IN');
    assert.ok(spokenUtterances[0].text.includes('నెలకు పన్నెండు వేల నుంచి పదహారు వేల రూపాయలు'));
  }

  // 3. When NO Telugu voice is installed (only EN + HI), graceful Hindi-phonetic fallback produces audible speech
  {
    const voices = [
      mkVoice('Microsoft Ravi - English (India)', 'en-IN'),
      mkVoice('Microsoft Hemant - Hindi (India)', 'hi-IN'),
    ];
    const { spokenUtterances } = installMockSpeechSynthesis(voices);
    const availability = checkVoiceAvailability('te', voices);
    assert.equal(availability.hasNativeVoice, false);

    const status = await new Promise<SpeakStatus>((resolve) => {
      let lastStatus: SpeakStatus | null = null;
      speakText('నెలకు పన్నెండు వేల రూపాయలు', 'te', {
        onStatus: (s) => {
          lastStatus = s;
        },
        onEnd: () => resolve(lastStatus!),
      });
    });

    assert.equal(status.code, 'fallback-used');
    assert.equal(status.selectedVoiceLang, 'hi-IN');
    assert.equal(spokenUtterances.length, 1);
    assert.equal(spokenUtterances[0].text, transliterateTeluguToDevanagari('నెలకు పన్నెండు వేల రూపాయలు'));
  }

  // 4. When ONLY English voice is installed, phonetic Romanized fallback produces audible speech
  {
    const voices = [mkVoice('Microsoft Ravi - English (India)', 'en-IN')];
    const { spokenUtterances } = installMockSpeechSynthesis(voices);

    const status = await new Promise<SpeakStatus>((resolve) => {
      let lastStatus: SpeakStatus | null = null;
      speakText('నమస్తే', 'te', {
        onStatus: (s) => {
          lastStatus = s;
        },
        onEnd: () => resolve(lastStatus!),
      });
    });

    assert.equal(status.code, 'fallback-used');
    assert.equal(status.selectedVoiceLang, 'en-IN');
    assert.equal(spokenUtterances[0].text, transliterateTeluguToPhoneticEnglish('నమస్తే'));
  }

  // 5. If native te-IN voice fails at runtime, recovers gracefully with fallback instead of failing silently
  {
    const voices = [
      mkVoice('Google తెలుగు', 'te-IN'),
      mkVoice('Google हिन्दी', 'hi-IN'),
    ];
    const { spokenUtterances } = installMockSpeechSynthesis(voices, {
      failVoiceName: 'Google తెలుగు',
    });

    const status = await new Promise<SpeakStatus>((resolve) => {
      let lastStatus: SpeakStatus | null = null;
      speakText('మీ కోసం ఉద్యోగం సిద్ధంగా ఉంది', 'te', {
        onStatus: (s) => {
          lastStatus = s;
        },
        onEnd: () => resolve(lastStatus!),
      });
    });

    assert.equal(status.code, 'fallback-used');
    assert.equal(spokenUtterances.length, 2);
    assert.equal(spokenUtterances[1].lang, 'hi-IN');
  }

  // 6. Verify English & Hindi continue working normally
  {
    const voices = [
      mkVoice('Google English India', 'en-IN'),
      mkVoice('Google हिन्दी', 'hi-IN'),
    ];
    const { spokenUtterances } = installMockSpeechSynthesis(voices);

    const enStatus = await new Promise<SpeakStatus>((resolve) => {
      let lastStatus: SpeakStatus | null = null;
      speakText('Twelve thousand rupees', 'en', {
        onStatus: (s) => {
          lastStatus = s;
        },
        onEnd: () => resolve(lastStatus!),
      });
    });
    assert.equal(enStatus.code, 'native');
    assert.equal(enStatus.selectedVoiceLang, 'en-IN');

    const hiStatus = await new Promise<SpeakStatus>((resolve) => {
      let lastStatus: SpeakStatus | null = null;
      speakText('बारह हजार रुपये', 'hi', {
        onStatus: (s) => {
          lastStatus = s;
        },
        onEnd: () => resolve(lastStatus!),
      });
    });
    assert.equal(hiStatus.code, 'native');
    assert.equal(hiStatus.selectedVoiceLang, 'hi-IN');
    assert.equal(spokenUtterances.length, 2);
  }

  console.log('✓ Telugu TTS te-IN selection, runtime recovery & graceful fallback passed');
}

async function runAll() {
  await testContinuousPauseTolerantRecognition();
  testTtsFormatting();
  testLanguageConsistency();
  await testTeluguTtsPlaybackAndFallbacks();
  console.log('All MomWork multilingual voice tests passed.');
}

runAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
