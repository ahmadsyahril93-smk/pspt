import React from 'react';
import {
  Captions,
  Contrast,
  Eye,
  RotateCcw,
  TimerOff,
  Type,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { TextScale, ThemeContrastMode } from '../types/curriculum';

export function AccessibilityDrawer() {
  const {
    settings,
    setTheme,
    setTextScale,
    toggleDyslexiaFont,
    toggleFocusMode,
    toggleTimerOff,
    setSpeechRate,
    toggleCaptions,
    resetAccessibility,
    isSpeaking,
    speakText,
    stopSpeaking,
    isPanelOpen,
    setIsPanelOpen,
  } = useAccessibility();

  if (!isPanelOpen) return null;

  const textScales: { value: TextScale; label: string; aria: string }[] = [
    { value: 'sm', label: 'A-', aria: 'Ukuran teks kecil' },
    { value: 'md', label: 'A', aria: 'Ukuran teks normal' },
    { value: 'lg', label: 'A+', aria: 'Ukuran teks besar' },
    { value: 'xl', label: 'A++', aria: 'Ukuran teks ekstra besar' },
  ];

  const themeOptions: { value: ThemeContrastMode; label: string }[] = [
    { value: 'dark', label: 'Studio Gelap' },
    { value: 'light', label: 'Studio Terang' },
    { value: 'hc-dark', label: 'Kontras Tinggi Gelap' },
    { value: 'hc-light', label: 'Kontras Tinggi Terang' },
  ];

  return (
    <section
      id="accessibility-panel"
      role="dialog"
      aria-label="Panel Pengaturan Aksesibilitas Universal (UDL)"
      className="border-b border-slate-200 bg-slate-100/95 px-4 py-5 shadow-lg dark:border-slate-800 dark:bg-slate-900/95 no-print"
    >
      <div className="mx-auto max-w-7xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3 dark:border-slate-800">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Panel Aksesibilitas Inklusif (WCAG 2.1 AA)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Sesuaikan tampilan visual, suara, dan ritme belajar sesuai kebutuhanmu. Pintasan keyboard: Alt + A
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resetAccessibility}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset Standar</span>
            </button>
            <button
              type="button"
              onClick={() => setIsPanelOpen(false)}
              aria-label="Tutup panel aksesibilitas"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* 1. Ukuran Teks */}
          <div className="surface-card rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Type className="h-4 w-4 text-amber-500" aria-hidden="true" />
              <span>Ukuran Teks</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5" role="group" aria-label="Pilih ukuran teks">
              {textScales.map((item) => {
                const active = settings.textScale === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setTextScale(item.value)}
                    aria-label={item.aria}
                    aria-pressed={active}
                    className={`min-h-[44px] rounded-lg border text-sm font-bold transition-colors ${
                      active
                        ? 'border-amber-500 bg-amber-500 text-slate-950'
                        : 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Kontras & Tema */}
          <div className="surface-card rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Contrast className="h-4 w-4 text-sky-500" aria-hidden="true" />
              <span>Mode Kontras & Tema</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5" role="group" aria-label="Pilih mode kontras dan tema">
              {themeOptions.map((opt) => {
                const active = settings.theme === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setTheme(opt.value)}
                    aria-pressed={active}
                    className={`min-h-[44px] rounded-lg border px-2 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-sky-500 bg-sky-600 text-white'
                        : 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Disleksia, Fokus & Timer */}
          <div className="surface-card rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Eye className="h-4 w-4 text-amber-500" aria-hidden="true" />
              <span>Kenyamanan Baca & Fokus</span>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={toggleDyslexiaFont}
                aria-pressed={settings.dyslexiaFont}
                className={`flex min-h-[44px] w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                  settings.dyslexiaFont
                    ? 'border-amber-500 bg-amber-500/20 text-amber-800 dark:text-amber-300'
                    : 'border-slate-300 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <span>Font Ramah Disleksia</span>
                <span>{settings.dyslexiaFont ? 'AKTIF' : 'NONAKTIF'}</span>
              </button>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={toggleFocusMode}
                  aria-pressed={settings.focusMode}
                  className={`flex min-h-[44px] items-center justify-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-semibold transition-colors ${
                    settings.focusMode
                      ? 'border-sky-500 bg-sky-600 text-white'
                      : 'border-slate-300 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  <span>Mode Fokus</span>
                </button>
                <button
                  type="button"
                  onClick={toggleTimerOff}
                  aria-pressed={settings.timerOff}
                  className={`flex min-h-[44px] items-center justify-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-semibold transition-colors ${
                    settings.timerOff
                      ? 'border-emerald-500 bg-emerald-600 text-white'
                      : 'border-slate-300 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  <TimerOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Timer Off</span>
                </button>
              </div>
            </div>
          </div>

          {/* 4. Narasi Suara (TTS) & Closed Caption */}
          <div className="surface-card rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Volume2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
              <span>Narasi Suara & Teks CC</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-600 dark:text-slate-300">Kecepatan:</span>
                <div className="flex gap-1">
                  {[0.8, 1, 1.2].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setSpeechRate(rate)}
                      aria-pressed={settings.speechRate === rate}
                      className={`min-h-[36px] rounded px-2 text-xs font-mono-tabular font-semibold border ${
                        settings.speechRate === rate
                          ? 'border-amber-500 bg-amber-500 text-slate-950'
                          : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    isSpeaking
                      ? stopSpeaking()
                      : speakText(
                          'Selamat datang di Sinematik: Dari Framing hingga Layar Lebar. Gunakan tombol navigasi untuk mempelajari jenis shot, sudut kamera, dan teknik editing.',
                          'Uji Narasi Suara'
                        )
                  }
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-sky-600 px-2 py-1.5 text-xs font-semibold text-white hover:bg-sky-500"
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Hentikan</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Uji Suara</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleCaptions}
                  aria-pressed={settings.captionsEnabled}
                  className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 text-xs font-semibold ${
                    settings.captionsEnabled
                      ? 'border-amber-500 bg-amber-500/20 text-amber-800 dark:text-amber-300'
                      : 'border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Captions className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>CC {settings.captionsEnabled ? 'ON' : 'OFF'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
