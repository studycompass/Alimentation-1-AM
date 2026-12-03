import React from 'react';

export interface FrenchVoiceOption {
  voiceURI: string;
  name: string;
  lang: string;
  score: number;
}

export interface SpeechContextValue {
  supported: boolean;
  muted: boolean;
  rate: number;
  voices: FrenchVoiceOption[];
  selectedVoiceURI: string;
  isSpeaking: boolean;
  speakingText: string | null;
  setSelectedVoiceURI: (uri: string) => void;
  setRate: (rate: number) => void;
  speak: (text: string) => void;
  stop: () => void;
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function scoreFrenchVoice(voice: SpeechSynthesisVoice): number {
  const lang = voice.lang.toLowerCase().replace('_', '-');
  const name = voice.name.toLowerCase();

  if (!lang.startsWith('fr')) return -1;

  let score = 10;

  // Strongly prefer pure Metropolitan French (fr-FR)
  if (lang === 'fr-fr') score += 50;
  else if (lang === 'fr-be' || lang === 'fr-ch') score += 25;
  else if (lang === 'fr-ca') score += 15;

  // Prefer high-quality natural / neural French voices
  const preferredNames = [
    'google français',
    'denise',
    'henri',
    'audrey',
    'thomas',
    'amélie',
    'amelie',
    'hortense',
    'virginie',
    'julie',
    'paul',
    'lea',
    'natural',
    'online',
    'enhanced',
    'premium',
  ];

  for (const keyword of preferredNames) {
    if (name.includes(keyword)) {
      score += 20;
    }
  }

  if (voice.localService) {
    score += 5;
  }

  return score;
}

export function getPureFrenchVoices(): FrenchVoiceOption[] {
  if (!isSpeechSupported()) return [];
  const rawVoices = window.speechSynthesis.getVoices();
  return rawVoices
    .map((v) => ({
      voiceURI: v.voiceURI,
      name: v.name,
      lang: v.lang,
      score: scoreFrenchVoice(v),
    }))
    .filter((v) => v.score > 0)
    .sort((a, b) => b.score - a.score);
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakFrench(
  text: string,
  muted: boolean,
  onEnd?: () => void,
  options?: { voiceURI?: string; rate?: number }
): void {
  if (muted || !isSpeechSupported() || !text.trim()) {
    onEnd?.();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.rate = options?.rate ?? 0.9;
    utterance.pitch = 1.0;

    const allVoices = window.speechSynthesis.getVoices();
    let chosen: SpeechSynthesisVoice | undefined;

    if (options?.voiceURI) {
      chosen = allVoices.find((v) => v.voiceURI === options.voiceURI);
    }

    if (!chosen) {
      const ranked = getPureFrenchVoices();
      if (ranked.length > 0) {
        chosen = allVoices.find((v) => v.voiceURI === ranked[0].voiceURI);
      }
    }

    if (chosen) {
      utterance.voice = chosen;
      utterance.lang = chosen.lang || 'fr-FR';
    }

    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    onEnd?.();
  }
}

const SpeechContext = React.createContext<SpeechContextValue | null>(null);

export function SpeechProvider({
  muted,
  children,
}: {
  muted: boolean;
  children: React.ReactNode;
}) {
  const supported = isSpeechSupported();
  const [voices, setVoices] = React.useState<FrenchVoiceOption[]>(() =>
    getPureFrenchVoices()
  );
  const [selectedVoiceURI, setSelectedVoiceURI] = React.useState<string>('');
  const [rate, setRate] = React.useState<number>(0.9);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [speakingText, setSpeakingText] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!supported) return;

    const refresh = () => {
      const list = getPureFrenchVoices();
      setVoices(list);
      setSelectedVoiceURI((prev) => {
        if (prev && list.some((v) => v.voiceURI === prev)) return prev;
        return list[0]?.voiceURI || '';
      });
    };

    refresh();
    window.speechSynthesis.addEventListener?.('voiceschanged', refresh);
    // Fallback timer for browsers that populate voices asynchronously
    const timer = window.setTimeout(refresh, 400);

    return () => {
      window.clearTimeout(timer);
      window.speechSynthesis.removeEventListener?.('voiceschanged', refresh);
    };
  }, [supported]);

  React.useEffect(() => {
    if (muted) {
      stopSpeaking();
      setIsSpeaking(false);
      setSpeakingText(null);
    }
  }, [muted]);

  const stop = React.useCallback(() => {
    stopSpeaking();
    setIsSpeaking(false);
    setSpeakingText(null);
  }, []);

  const speak = React.useCallback(
    (text: string) => {
      if (muted || !supported || !text.trim()) return;
      setIsSpeaking(true);
      setSpeakingText(text);
      speakFrench(
        text,
        muted,
        () => {
          setIsSpeaking(false);
          setSpeakingText(null);
        },
        { voiceURI: selectedVoiceURI, rate }
      );
    },
    [muted, supported, selectedVoiceURI, rate]
  );

  const value = React.useMemo<SpeechContextValue>(
    () => ({
      supported,
      muted,
      rate,
      voices,
      selectedVoiceURI,
      isSpeaking,
      speakingText,
      setSelectedVoiceURI,
      setRate,
      speak,
      stop,
    }),
    [supported, muted, rate, voices, selectedVoiceURI, isSpeaking, speakingText, speak, stop]
  );

  return React.createElement(SpeechContext.Provider, { value }, children);
}

export function useSpeech(): SpeechContextValue {
  const ctx = React.useContext(SpeechContext);
  if (!ctx) {
    return {
      supported: isSpeechSupported(),
      muted: false,
      rate: 0.9,
      voices: [],
      selectedVoiceURI: '',
      isSpeaking: false,
      speakingText: null,
      setSelectedVoiceURI: () => {},
      setRate: () => {},
      speak: (text: string) => speakFrench(text, false),
      stop: stopSpeaking,
    };
  }
  return ctx;
}
