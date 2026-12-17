import React from 'react';
import { Captions, VolumeX, X } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

export function CaptionBar() {
  const { currentCaption, captionTitle, isSpeaking, stopSpeaking, dismissCaption, settings } = useAccessibility();

  if (!currentCaption || !settings.captionsEnabled) return null;

  return (
    <aside
      aria-live="polite"
      aria-label="Closed Caption dan Transkrip Audio"
      className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 rounded-xl border border-amber-400 bg-slate-950/95 px-4 py-3 text-white shadow-2xl no-print"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
            <Captions className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{captionTitle || 'Closed Caption (CC)'}</span>
            {isSpeaking && <span className="text-sky-300">· Sedang Dibacakan</span>}
          </div>
          <p className="text-sm leading-relaxed text-slate-100">{currentCaption}</p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {isSpeaking && (
            <button
              type="button"
              onClick={stopSpeaking}
              aria-label="Hentikan pembacaan suara"
              className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-100 hover:bg-slate-800"
            >
              <VolumeX className="h-4 w-4" aria-hidden="true" />
              <span>Stop</span>
            </button>
          )}
          <button
            type="button"
            onClick={dismissCaption}
            aria-label="Tutup teks transkrip"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
