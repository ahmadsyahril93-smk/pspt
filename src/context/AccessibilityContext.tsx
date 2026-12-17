import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AccessibilitySettings, TextScale, ThemeContrastMode } from '../types/curriculum';

const STORAGE_KEY = 'sinematik_a11y_v1';

const defaultSettings: AccessibilitySettings = {
  theme: 'dark',
  textScale: 'md',
  dyslexiaFont: false,
  focusMode: false,
  timerOff: false,
  speechRate: 1,
  captionsEnabled: true,
};

interface AccessibilityContextValue {
  settings: AccessibilitySettings;
  setTheme: (theme: ThemeContrastMode) => void;
  setTextScale: (scale: TextScale) => void;
  toggleDyslexiaFont: () => void;
  toggleFocusMode: () => void;
  toggleTimerOff: () => void;
  setSpeechRate: (rate: number) => void;
  toggleCaptions: () => void;
  resetAccessibility: () => void;
  isSpeaking: boolean;
  currentCaption: string | null;
  captionTitle: string | null;
  speakText: (text: string, title?: string) => void;
  stopSpeaking: () => void;
  showCaptionCue: (title: string, transcript: string, freqHz?: number, playSound?: boolean) => void;
  dismissCaption: () => void;
  isPanelOpen: boolean;
  setIsPanelOpen: (open: boolean) => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...defaultSettings, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return defaultSettings;
  });

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentCaption, setCurrentCaption] = useState<string | null>(null);
  const [captionTitle, setCaptionTitle] = useState<string | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const captionTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }

    const root = document.documentElement;
    root.classList.remove('dark', 'hc-dark', 'hc-light');
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else if (settings.theme === 'hc-dark') {
      root.classList.add('dark', 'hc-dark');
    } else if (settings.theme === 'hc-light') {
      root.classList.add('hc-light');
    }

    root.classList.remove('text-scale-sm', 'text-scale-md', 'text-scale-lg', 'text-scale-xl');
    root.classList.add(`text-scale-${settings.textScale}`);

    root.classList.toggle('dyslexia-mode', settings.dyslexiaFont);
    root.classList.toggle('focus-mode', settings.focusMode);
  }, [settings]);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const dismissCaption = useCallback(() => {
    stopSpeaking();
    setCurrentCaption(null);
    setCaptionTitle(null);
    if (captionTimeoutRef.current) {
      window.clearTimeout(captionTimeoutRef.current);
      captionTimeoutRef.current = null;
    }
  }, [stopSpeaking]);

  const speakText = useCallback(
    (text: string, title = 'Narasi Suara (Text-to-Speech)') => {
      if (captionTimeoutRef.current) {
        window.clearTimeout(captionTimeoutRef.current);
        captionTimeoutRef.current = null;
      }

      if (settings.captionsEnabled) {
        setCaptionTitle(title);
        setCurrentCaption(text);
      }

      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setCaptionTitle(`${title} (Transkrip Teks)`);
        setCurrentCaption(text);
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
      if (idVoice) {
        utterance.voice = idVoice;
      }
      utterance.lang = 'id-ID';
      utterance.rate = settings.speechRate;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    },
    [settings.captionsEnabled, settings.speechRate]
  );

  const showCaptionCue = useCallback(
    (title: string, transcript: string, freqHz = 440, playSound = true) => {
      if (captionTimeoutRef.current) {
        window.clearTimeout(captionTimeoutRef.current);
      }
      setCaptionTitle(title);
      setCurrentCaption(transcript);

      if (playSound && typeof window !== 'undefined') {
        try {
          const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          if (AudioCtx) {
            if (!audioCtxRef.current) {
              audioCtxRef.current = new AudioCtx();
            }
            const ctx = audioCtxRef.current;
            if (ctx.state === 'suspended') {
              ctx.resume().catch(() => {});
            }
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freqHz, ctx.currentTime);
            gain.gain.setValueAtTime(0.06, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.6);
          }
        } catch {
          // ignore Web Audio block errors
        }
      }

      captionTimeoutRef.current = window.setTimeout(() => {
        setCurrentCaption((prev) => (prev === transcript ? null : prev));
      }, 9000);
    },
    []
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setIsPanelOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const value: AccessibilityContextValue = {
    settings,
    setTheme: (theme) => setSettings((s) => ({ ...s, theme })),
    setTextScale: (textScale) => setSettings((s) => ({ ...s, textScale })),
    toggleDyslexiaFont: () => setSettings((s) => ({ ...s, dyslexiaFont: !s.dyslexiaFont })),
    toggleFocusMode: () => setSettings((s) => ({ ...s, focusMode: !s.focusMode })),
    toggleTimerOff: () => setSettings((s) => ({ ...s, timerOff: !s.timerOff })),
    setSpeechRate: (speechRate) => setSettings((s) => ({ ...s, speechRate })),
    toggleCaptions: () => setSettings((s) => ({ ...s, captionsEnabled: !s.captionsEnabled })),
    resetAccessibility: () => setSettings(defaultSettings),
    isSpeaking,
    currentCaption,
    captionTitle,
    speakText,
    stopSpeaking,
    showCaptionCue,
    dismissCaption,
    isPanelOpen,
    setIsPanelOpen,
  };

  return <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>;
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility must be used inside AccessibilityProvider');
  }
  return ctx;
}
