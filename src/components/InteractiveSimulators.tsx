import React, { useState } from 'react';
import {
  Camera,
  Check,
  Grid3X3,
  Lightbulb,
  Play,
  Sliders,
  Volume2,
} from 'lucide-react';
import {
  AUDIO_LAYERS,
  CAMERA_ANGLES,
  CAMERA_MOVEMENTS,
  EDITING_CUTS,
  SHOT_TYPES,
} from '../data/curriculumData';
import { useAccessibility } from '../context/AccessibilityContext';

/* =========================================================
   1. SIMULASI FRAMING INTERAKTIF (BAB 1)
   ========================================================= */
export function FramingSimulator({ onInteract }: { onInteract?: () => void }) {
  const [selectedId, setSelectedId] = useState<string>('ms');
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [aspectCinema, setAspectCinema] = useState<boolean>(false);
  const { speakText } = useAccessibility();

  const currentShot = SHOT_TYPES.find((s) => s.id === selectedId) || SHOT_TYPES[4];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    onInteract?.();
  };

  return (
    <div className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
            Simulasi Framing Interaktif (Viewfinder Kamera)
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Pilih tipe shot untuk melihat perubahan batas bingkai pada layar monitor dan fungsi naratifnya.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            aria-pressed={showGrid}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              showGrid
                ? 'border-amber-500 bg-amber-500/20 text-amber-800 dark:text-amber-300'
                : 'border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300'
            }`}
          >
            <Grid3X3 className="h-4 w-4" aria-hidden="true" />
            <span>Rule of Thirds</span>
          </button>

          <button
            type="button"
            onClick={() => setAspectCinema((v) => !v)}
            aria-pressed={aspectCinema}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              aspectCinema
                ? 'border-sky-500 bg-sky-600 text-white'
                : 'border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300'
            }`}
          >
            <span>{aspectCinema ? 'Rasio 2.39:1' : 'Rasio 16:9'}</span>
          </button>
        </div>
      </div>

      {/* Shot Selector Buttons */}
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Pilih tipe shot kamera">
        {SHOT_TYPES.map((shot) => {
          const active = shot.id === currentShot.id;
          return (
            <button
              key={shot.id}
              type="button"
              onClick={() => handleSelect(shot.id)}
              aria-pressed={active}
              className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                active
                  ? 'border-amber-500 bg-amber-500 text-slate-950'
                  : 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {shot.code} · {shot.name.split(' (')[0]}
            </button>
          );
        })}
      </div>

      {/* Two-Zone Sandbox Layout: Stage (left) + Control/Concept Deck (right) */}
      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Interactive Viewfinder SVG */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-xl border-2 border-slate-800 bg-slate-950 shadow-inner">
            <svg
              viewBox="0 0 640 360"
              role="img"
              aria-label={`Simulasi viewfinder untuk ${currentShot.name} (${currentShot.code}): ${currentShot.framingGuide}`}
              className="block w-full h-auto"
            >
              <defs>
                <linearGradient id="studioSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0f172a" />
                  <stop offset="65%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                <radialGradient id="spotGlow" cx="50%" cy="35%" r="55%">
                  <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="640" height="360" fill="url(#studioSky)" />
              <rect width="640" height="360" fill="url(#spotGlow)" />

              {/* Scalable Scene Layer */}
              <g
                transform={`translate(320, 180) scale(${currentShot.scale}) translate(-320, ${-180 + currentShot.offsetY})`}
                style={{ transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)' }}
              >
                {/* Studio / Outdoor Horizon & Architecture */}
                <rect x="-250" y="245" width="1140" height="240" fill="#1e293b" />
                <line x1="-250" y1="245" x2="890" y2="245" stroke="#475569" strokeWidth="2" />
                {/* Distant buildings & studio lights */}
                <rect x="60" y="130" width="56" height="115" fill="#0f172a" opacity="0.8" />
                <rect x="130" y="155" width="42" height="90" fill="#0f172a" opacity="0.7" />
                <rect x="465" y="120" width="68" height="125" fill="#0f172a" opacity="0.8" />
                <circle cx="215" cy="95" r="14" fill="#fbbf24" opacity="0.35" />
                <circle cx="430" cy="95" r="14" fill="#38bdf8" opacity="0.3" />

                {/* Main Talent Subject (Centered at x=320) */}
                {currentShot.mode === 'pov' ? (
                  <g aria-hidden="true">
                    {/* Subjective POV: Table + Camera/Clapperboard seen directly from character's eyes */}
                    <rect x="180" y="195" width="280" height="110" rx="8" fill="#334155" stroke="#64748b" strokeWidth="2" />
                    <rect x="255" y="150" width="130" height="82" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
                    <rect x="255" y="150" width="130" height="16" fill="#f59e0b" />
                    <text x="320" y="198" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="bold">
                      SCENE 01 · TAKE 03
                    </text>
                    {/* Left & Right Hands entering bottom frame */}
                    <path d="M165,330 Q210,245 258,230 L272,250 Q235,280 205,335 Z" fill="#eab38f" />
                    <path d="M475,330 Q430,245 382,230 L368,250 Q405,280 435,335 Z" fill="#eab38f" />
                  </g>
                ) : (
                  <g aria-hidden="true">
                    {/* Legs & Shoes (visible in ELS, LS, FS, MLS) */}
                    <rect x="297" y="198" width="19" height="80" rx="6" fill="#1d4ed8" />
                    <rect x="324" y="198" width="19" height="80" rx="6" fill="#1d4ed8" />
                    <rect x="292" y="274" width="26" height="10" rx="4" fill="#0f172a" />
                    <rect x="322" y="274" width="26" height="10" rx="4" fill="#0f172a" />

                    {/* Torso & Jacket */}
                    <path d="M282,126 Q320,118 358,126 L352,202 L288,202 Z" fill="#0284c7" />
                    <path d="M311,124 L320,165 L329,124 Z" fill="#f8fafc" />
                    {/* Arms */}
                    <path d="M282,128 L266,192 L280,196 L292,142 Z" fill="#0369a1" />
                    <path d="M358,128 L374,192 L360,196 L348,142 Z" fill="#0369a1" />

                    {/* Neck & Head */}
                    <rect x="313" y="108" width="14" height="18" fill="#eab38f" />
                    <ellipse cx="320" cy="88" rx="22" ry="26" fill="#f3c6a5" />
                    {/* Hair */}
                    <path d="M297,85 Q298,58 320,58 Q342,58 343,85 Q335,70 320,70 Q305,70 297,85 Z" fill="#1e293b" />
                    {/* Eyes & Eyebrows */}
                    <circle cx="312" cy="87" r="2.6" fill="#0f172a" />
                    <circle cx="328" cy="87" r="2.6" fill="#0f172a" />
                    <path d="M307,81 Q312,79 316,81" stroke="#0f172a" strokeWidth="1.6" fill="none" />
                    <path d="M324,81 Q328,79 333,81" stroke="#0f172a" strokeWidth="1.6" fill="none" />
                    {/* Mouth */}
                    <path d="M313,99 Q320,104 327,99" stroke="#9a3412" strokeWidth="1.8" fill="none" />
                  </g>
                )}
              </g>

              {/* Foreground blurred shoulder for OTS */}
              {currentShot.mode === 'ots' && (
                <g aria-hidden="true">
                  <path
                    d="M-20,360 L-20,210 Q55,190 120,235 Q165,265 180,360 Z"
                    fill="#020617"
                    opacity="0.9"
                  />
                  <ellipse cx="75" cy="175" rx="48" ry="56" fill="#020617" opacity="0.88" />
                </g>
              )}

              {/* Rule of Thirds Grid Overlay */}
              {showGrid && (
                <g stroke="#f8fafc" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="4 4">
                  <line x1="213" y1="0" x2="213" y2="360" />
                  <line x1="427" y1="0" x2="427" y2="360" />
                  <line x1="0" y1="120" x2="640" y2="120" />
                  <line x1="0" y1="240" x2="640" y2="240" />
                </g>
              )}

              {/* CinemaScope 2.39:1 Letterbox Bars */}
              {aspectCinema && (
                <g fill="#000000">
                  <rect x="0" y="0" width="640" height="46" />
                  <rect x="0" y="314" width="640" height="46" />
                </g>
              )}

              {/* Camera Monitor HUD Overlay */}
              <g fill="#f8fafc" fontSize="12" fontFamily="monospace">
                <rect x="14" y="14" width="128" height="24" rx="4" fill="#000000" fillOpacity="0.7" />
                <text x="24" y="30" fill="#facc15" fontWeight="bold">
                  SHOT: {currentShot.code}
                </text>
                <rect x="515" y="14" width="110" height="24" rx="4" fill="#000000" fillOpacity="0.7" />
                <text x="525" y="30" fill="#38bdf8">
                  24fps · 1/48
                </text>
                {/* Corner Framing Brackets */}
                <path d="M18,62 L18,48 L34,48" stroke="#f8fafc" strokeWidth="2" fill="none" strokeOpacity="0.75" />
                <path d="M606,48 L622,48 L622,62" stroke="#f8fafc" strokeWidth="2" fill="none" strokeOpacity="0.75" />
                <path d="M18,298 L18,312 L34,312" stroke="#f8fafc" strokeWidth="2" fill="none" strokeOpacity="0.75" />
                <path d="M606,312 L622,312 L622,298" stroke="#f8fafc" strokeWidth="2" fill="none" strokeOpacity="0.75" />
              </g>
            </svg>
          </div>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
            Deskripsi Visual: {currentShot.framingGuide}
          </p>
        </div>

        {/* Concept Explanation Deck */}
        <div className="flex flex-col justify-between space-y-4 lg:col-span-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                {currentShot.category}
              </span>
              <button
                type="button"
                onClick={() =>
                  speakText(
                    `${currentShot.name} atau ${currentShot.code}. Panduan framing: ${currentShot.framingGuide}. Fungsi naratif: ${currentShot.narrativeFunction}. Dampak emosional: ${currentShot.emotionalImpact}.`,
                    `Penjelasan ${currentShot.code}`
                  )
                }
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <Volume2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
                <span>Bacakan</span>
              </button>
            </div>

            <h4 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              {currentShot.name} ({currentShot.code})
            </h4>

            <div className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Fungsi Naratif</p>
                <p>{currentShot.narrativeFunction}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Dampak Emosional</p>
                <p>{currentShot.emotionalImpact}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Contoh Produksi TV/Film</p>
                <p>{currentShot.industryExample}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   2. SIMULASI KAMERA, EKSPOSUR & 3-POINT LIGHTING (BAB 2)
   ========================================================= */
export function CameraTechniqueSimulator({ onInteract }: { onInteract?: () => void }) {
  const [angleId, setAngleId] = useState<string>('eye-level');
  const [moveId, setMoveId] = useState<string>('pan');
  const [fps, setFps] = useState<number>(24);
  const [aperture, setAperture] = useState<number>(2.8);
  const [iso, setIso] = useState<number>(400);
  const [lights, setLights] = useState({ key: true, fill: true, back: true });
  const [lightImgFailed, setLightImgFailed] = useState(false);
  const { settings, speakText } = useAccessibility();

  const currentAngle = CAMERA_ANGLES.find((a) => a.id === angleId) || CAMERA_ANGLES[0];
  const currentMove = CAMERA_MOVEMENTS.find((m) => m.id === moveId) || CAMERA_MOVEMENTS[0];
  const shutterDenom = fps * 2;

  const bokehLabel =
    aperture <= 2.8
      ? 'Sangat Dangkal (Bokeh Sinematik Kuat)'
      : aperture <= 5.6
      ? 'Sedang (Subjek Fokus, Latar Lembut)'
      : 'Dalam / Tajam (Latar Belakang Ikut Jelas)';

  const noiseLabel =
    iso <= 400 ? 'Bersih (Minim Noise)' : iso <= 1600 ? 'Sedang (Aman di Sensor Modern)' : 'Tinggi (Risiko Grain/Noise)';

  return (
    <div className="space-y-6">
      {/* Angle & Movement Stage */}
      <div className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              Laboratorium Sudut & Pergerakan Kamera
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Kombinasikan posisi sudut kamera dan pergerakan rig untuk melihat dampaknya pada adegan.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              speakText(
                `Sudut kamera terpilih: ${currentAngle.name}. ${currentAngle.psychologicalEffect}. Pergerakan kamera: ${currentMove.name}. ${currentMove.visualEffect}`,
                'Simulasi Sudut & Pergerakan Kamera'
              )
            }
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <Volume2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
            <span>Bacakan Kombinasi</span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive SVG Diagram */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-950">
              <svg
                viewBox="0 0 500 280"
                role="img"
                aria-label={`Diagram posisi kamera ${currentAngle.name} dengan gerakan ${currentMove.name} mengarah ke subjek talent`}
                className="block w-full h-auto"
              >
                <rect width="500" height="280" fill="#0f172a" />
                {/* Studio Floor */}
                <line x1="20" y1="240" x2="480" y2="240" stroke="#334155" strokeWidth="2" />
                {/* Subject standing at x=365 */}
                <g aria-hidden="true">
                  <rect x="352" y="160" width="12" height="80" fill="#1d4ed8" />
                  <rect x="366" y="160" width="12" height="80" fill="#1d4ed8" />
                  <rect x="346" y="102" width="38" height="62" rx="6" fill="#0284c7" />
                  <circle cx="365" cy="80" r="17" fill="#f3c6a5" />
                  <line x1="0" y1="80" x2="500" y2="80" stroke="#64748b" strokeDasharray="4 4" strokeOpacity="0.45" />
                  <text x="395" y="75" fill="#94a3b8" fontSize="11">
                    Garis Mata (Eye Line)
                  </text>
                </g>

                {/* Camera Rig Position */}
                <g
                  transform={`translate(115, ${Math.round((currentAngle.heightPct / 100) * 190 + 30)}) rotate(${
                    currentAngle.id === 'dutch-angle' ? 0 : currentAngle.tiltDeg
                  })`}
                  style={{ transition: settings.focusMode ? 'none' : 'transform 220ms ease-out' }}
                >
                  {/* Sight Cone */}
                  <polygon points="24,0 240,-45 240,45" fill="#facc15" fillOpacity="0.14" />
                  {/* Camera Body */}
                  <rect x="-24" y="-14" width="44" height="28" rx="4" fill="#f59e0b" />
                  <rect x="20" y="-9" width="14" height="18" rx="2" fill="#e2e8f0" />
                  <circle cx="-6" cy="-20" r="8" fill="#475569" />
                  <circle cx="10" cy="-20" r="8" fill="#475569" />
                </g>

                {/* Movement Vector Indicator */}
                <g fill="#38bdf8" fontSize="12" fontFamily="monospace">
                  <rect x="16" y="16" width="230" height="44" rx="6" fill="#020617" fillOpacity="0.85" />
                  <text x="26" y="34" fill="#facc15" fontWeight="bold">
                    ANGLE: {currentAngle.name}
                  </text>
                  <text x="26" y="50" fill="#38bdf8">
                    MOVE: {currentMove.name}
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-4 lg:col-span-6">
            <div>
              <p className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-300">1. Pilih Camera Angle</p>
              <div className="flex flex-wrap gap-1.5">
                {CAMERA_ANGLES.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => {
                      setAngleId(a.id);
                      onInteract?.();
                    }}
                    aria-pressed={a.id === angleId}
                    className={`min-h-[44px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      a.id === angleId
                        ? 'border-amber-500 bg-amber-500 text-slate-950'
                        : 'border-slate-300 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                    }`}
                  >
                    {a.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-300">2. Pilih Camera Movement</p>
              <div className="flex flex-wrap gap-1.5">
                {CAMERA_MOVEMENTS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setMoveId(m.id);
                      onInteract?.();
                    }}
                    aria-pressed={m.id === moveId}
                    className={`min-h-[44px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      m.id === moveId
                        ? 'border-sky-500 bg-sky-600 text-white'
                        : 'border-slate-300 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="surface-muted rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm space-y-2 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-slate-800 dark:text-slate-200">
                <span className="font-bold text-amber-600 dark:text-amber-400">Psikologi {currentAngle.name}: </span>
                {currentAngle.psychologicalEffect} ({currentAngle.position})
              </p>
              <p className="text-slate-800 dark:text-slate-200">
                <span className="font-bold text-sky-600 dark:text-sky-400">Efek {currentMove.name}: </span>
                {currentMove.visualEffect}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Exposure 180-degree rule & Three-Point Lighting */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Segitiga Eksposur & 180-Degree Rule */}
        <div className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex items-center gap-2">
            <Sliders className="h-5 w-5 text-amber-500" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              Kalkulator Segitiga Eksposur & 180° Rule
            </h3>
          </div>

          <div className="space-y-4">
            <div>
              <p className="mb-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                Frame Rate Kamera: <span className="font-mono-tabular text-amber-600 dark:text-amber-400">{fps} fps</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[24, 25, 30, 50, 60].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setFps(val)}
                    aria-pressed={fps === val}
                    className={`min-h-[44px] rounded-lg border px-3 py-1.5 font-mono-tabular text-xs font-bold ${
                      fps === val
                        ? 'border-amber-500 bg-amber-500 text-slate-950'
                        : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {val} fps
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                Bukaan Lensa (Aperture): <span className="font-mono-tabular text-sky-600 dark:text-sky-400">f/{aperture}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[1.8, 2.8, 4, 5.6, 8].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAperture(val)}
                    aria-pressed={aperture === val}
                    className={`min-h-[44px] rounded-lg border px-3 py-1.5 font-mono-tabular text-xs font-bold ${
                      aperture === val
                        ? 'border-sky-500 bg-sky-600 text-white'
                        : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    f/{val}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                Sensitivitas Sensor (ISO): <span className="font-mono-tabular">{iso}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[100, 400, 800, 1600, 3200].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setIso(val)}
                    aria-pressed={iso === val}
                    className={`min-h-[44px] rounded-lg border px-3 py-1.5 font-mono-tabular text-xs font-bold ${
                      iso === val
                        ? 'border-amber-500 bg-amber-500 text-slate-950'
                        : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    ISO {val}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="surface-muted rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm space-y-1.5 dark:border-slate-800 dark:bg-slate-950">
            <p className="font-semibold text-slate-950 dark:text-white">
              Shutter Speed Ideal (180° Rule):{' '}
              <span className="font-mono-tabular text-amber-600 dark:text-amber-400">1/{shutterDenom} detik</span>
            </p>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              Depth of Field: <strong>{bokehLabel}</strong>
            </p>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              Kualitas Noise: <strong>{noiseLabel}</strong>
            </p>
          </div>
        </div>

        {/* Three-Point Lighting Simulator + Generated Photo Reference */}
        <div className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-amber-500" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              Simulasi Three-Point Lighting
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setLights((l) => ({ ...l, key: !l.key }))}
              aria-pressed={lights.key}
              className={`min-h-[44px] rounded-lg border px-2 py-2 text-xs font-bold ${
                lights.key
                  ? 'border-amber-500 bg-amber-500 text-slate-950'
                  : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
              }`}
            >
              Key Light: {lights.key ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={() => setLights((l) => ({ ...l, fill: !l.fill }))}
              aria-pressed={lights.fill}
              className={`min-h-[44px] rounded-lg border px-2 py-2 text-xs font-bold ${
                lights.fill
                  ? 'border-sky-500 bg-sky-600 text-white'
                  : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
              }`}
            >
              Fill Light: {lights.fill ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={() => setLights((l) => ({ ...l, back: !l.back }))}
              aria-pressed={lights.back}
              className={`min-h-[44px] rounded-lg border px-2 py-2 text-xs font-bold ${
                lights.back
                  ? 'border-emerald-500 bg-emerald-600 text-white'
                  : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
              }`}
            >
              Back Light: {lights.back ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 items-center">
            <svg
              viewBox="0 0 260 190"
              role="img"
              aria-label={`Diagram pencahayaan Three-Point Lighting: Key Light ${lights.key ? 'aktif' : 'mati'}, Fill Light ${lights.fill ? 'aktif' : 'mati'}, Back Light ${lights.back ? 'aktif' : 'mati'}`}
              className="w-full rounded-xl border border-slate-700 bg-slate-950"
            >
              <rect width="260" height="190" fill="#090d16" />
              {/* Back Rim Glow */}
              {lights.back && <ellipse cx="130" cy="86" rx="44" ry="50" fill="#34d399" fillOpacity="0.28" />}
              {/* Key Light Beam */}
              {lights.key && <polygon points="30,150 130,65 130,120" fill="#fbbf24" fillOpacity="0.22" />}
              {/* Fill Light Beam */}
              {lights.fill && <polygon points="230,150 130,70 130,120" fill="#38bdf8" fillOpacity="0.16" />}

              {/* Subject Head */}
              <circle
                cx="130"
                cy="90"
                r="26"
                fill={lights.key ? '#e2a984' : lights.fill ? '#94a3b8' : '#1e293b'}
                stroke={lights.back ? '#6ee7b7' : 'none'}
                strokeWidth={lights.back ? 3 : 0}
              />
              {/* Shadow side if Fill is OFF */}
              {!lights.fill && lights.key && (
                <path d="M130,64 A26,26 0 0,1 130,116 Z" fill="#020617" fillOpacity="0.72" />
              )}

              {/* Light Icons */}
              <circle cx="30" cy="155" r="10" fill={lights.key ? '#fbbf24' : '#334155'} />
              <text x="14" y="178" fill="#cbd5e1" fontSize="10">
                Key
              </text>

              <circle cx="230" cy="155" r="10" fill={lights.fill ? '#38bdf8' : '#334155'} />
              <text x="218" y="178" fill="#cbd5e1" fontSize="10">
                Fill
              </text>

              <circle cx="130" cy="24" r="10" fill={lights.back ? '#34d399' : '#334155'} />
              <text x="146" y="28" fill="#cbd5e1" fontSize="10">
                Back
              </text>

              {/* Camera Icon Bottom */}
              <rect x="115" y="158" width="30" height="18" rx="3" fill="#e2e8f0" />
              <text x="108" y="186" fill="#94a3b8" fontSize="9">
                Kamera
              </text>
            </svg>

            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
              {!lightImgFailed && !settings.focusMode ? (
                <img
                  src="/src/assets/images/studio_lighting_setup_1797487464366.jpg"
                  alt="Foto tata letak nyata studio wawancara Three-Point Lighting dengan lampu Key, Fill, Back Light, dan kamera"
                  referrerPolicy="no-referrer"
                  onError={() => setLightImgFailed(true)}
                  className="h-44 w-full object-cover"
                />
              ) : (
                <div className="flex h-44 flex-col items-center justify-center bg-slate-900 p-4 text-center text-xs text-slate-300">
                  <Camera className="mb-2 h-7 w-7 text-amber-400" aria-hidden="true" />
                  <span>Referensi Tata Cahaya Studio TV</span>
                </div>
              )}
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300">
            Status Visual:{' '}
            {lights.key && lights.fill && lights.back
              ? 'Pencahayaan seimbang 3 titik: wajah terang berdimensi, bayangan lembut, bahu terpisah jelas dari latar.'
              : !lights.fill && lights.key
              ? 'Tanpa Fill Light: sisi bayangan wajah gelap kontras (cocok untuk adegan misteri/dramatis).'
              : !lights.back
              ? 'Tanpa Back Light: tepi kepala/bahu terasa menempel ke latar belakang.'
              : 'Aktifkan Key Light sebagai sumber cahaya utama wajah.'}
          </p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   3. TIMELINE MINI INTERAKTIF & AUDIO MIXER (BAB 3)
   ========================================================= */
export function TimelineMiniSimulator({ onInteract }: { onInteract?: () => void }) {
  const [selectedCutId, setSelectedCutId] = useState<string>('j-cut');
  const [colorMood, setColorMood] = useState<'neutral' | 'warm' | 'cool'>('neutral');
  const { showCaptionCue } = useAccessibility();

  const currentCut = EDITING_CUTS.find((c) => c.id === selectedCutId) || EDITING_CUTS[0];

  const handleSelectCut = (cutId: string) => {
    setSelectedCutId(cutId);
    const found = EDITING_CUTS.find((c) => c.id === cutId);
    if (found) {
      showCaptionCue(`Simulasi Potongan: ${found.name}`, found.ccTranscript, 480, true);
    }
    onInteract?.();
  };

  return (
    <div className="space-y-6">
      <div className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              Timeline Mini Interaktif (NLE Video & Audio)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Klik jenis potongan di bawah untuk melihat bentuk track di timeline serta transkrip audio-visualnya (CC).
            </p>
          </div>
        </div>

        {/* Cut selector buttons */}
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Pilih teknik potongan editing">
          {EDITING_CUTS.map((cut) => {
            const active = cut.id === currentCut.id;
            return (
              <button
                key={cut.id}
                type="button"
                onClick={() => handleSelectCut(cut.id)}
                aria-pressed={active}
                className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
                  active
                    ? 'border-amber-500 bg-amber-500 text-slate-950'
                    : 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {cut.name.split(' (')[0]}
              </button>
            );
          })}
        </div>

        {/* Visual NLE Track Diagram */}
        <div className="mt-5 rounded-xl border border-slate-700 bg-slate-950 p-4 text-slate-100">
          <div className="mb-3 flex items-center justify-between text-xs font-mono-tabular text-slate-400">
            <span>00:00:00:00</span>
            <span>00:00:04:00</span>
            <span className="text-amber-400 font-bold">TITIK POTONG (CUT)</span>
            <span>00:00:08:00</span>
          </div>

          <div className="space-y-2.5">
            {/* V2 Cutaway Track */}
            <div className="grid grid-cols-12 items-center gap-2">
              <span className="col-span-2 font-mono-tabular text-xs font-bold text-slate-300">V2 Insert</span>
              <div className="col-span-10 relative h-9 rounded bg-slate-900 border border-slate-800 flex items-center">
                {currentCut.timelinePattern === 'cutaway' && (
                  <div className="ml-[35%] w-[30%] h-7 rounded bg-amber-500 text-slate-950 px-2 text-xs font-bold flex items-center justify-center">
                    Insert ECU Tangan
                  </div>
                )}
              </div>
            </div>

            {/* V1 Main Video Track */}
            <div className="grid grid-cols-12 items-center gap-2">
              <span className="col-span-2 font-mono-tabular text-xs font-bold text-sky-300">V1 Video</span>
              <div className="col-span-10 relative h-11 rounded bg-slate-900 border border-slate-800 flex items-center overflow-hidden">
                {currentCut.timelinePattern === 'montage' ? (
                  <div className="flex w-full gap-1 px-1">
                    {['Shot 1', 'Shot 2', 'Shot 3', 'Shot 4', 'Shot 5', 'Shot 6'].map((s, idx) => (
                      <div
                        key={s}
                        className={`flex-1 h-8 rounded text-[11px] font-bold flex items-center justify-center ${
                          idx % 2 === 0 ? 'bg-sky-600 text-white' : 'bg-indigo-600 text-white'
                        }`}
                      >
                        {s}
                      </div>
                    ))}
                  </div>
                ) : currentCut.timelinePattern === 'jump' ? (
                  <div className="flex w-full gap-2 px-1">
                    <div className="w-[32%] h-8 rounded bg-sky-600 px-2 text-xs font-bold flex items-center">A (08:00)</div>
                    <div className="w-[32%] h-8 rounded bg-sky-500 px-2 text-xs font-bold flex items-center">A (11:00)</div>
                    <div className="w-[32%] h-8 rounded bg-sky-400 text-slate-950 px-2 text-xs font-bold flex items-center">A (15:00)</div>
                  </div>
                ) : (
                  <div className="flex w-full gap-0.5 px-1">
                    <div className="w-1/2 h-8 rounded-l bg-sky-700 px-3 text-xs font-bold flex items-center">
                      {currentCut.timelinePattern === 'match' ? 'Klip A: Roda Sepeda' : 'Klip A (Video)'}
                    </div>
                    <div className="w-1/2 h-8 rounded-r bg-emerald-600 px-3 text-xs font-bold flex items-center">
                      {currentCut.timelinePattern === 'match' ? 'Klip B: Ring Lensa' : 'Klip B (Video)'}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* A1 Audio Track */}
            <div className="grid grid-cols-12 items-center gap-2">
              <span className="col-span-2 font-mono-tabular text-xs font-bold text-emerald-300">A1 Audio</span>
              <div className="col-span-10 relative h-11 rounded bg-slate-900 border border-slate-800 flex items-center px-1">
                {currentCut.timelinePattern === 'jcut' ? (
                  <div className="flex w-full gap-0.5">
                    <div className="w-[35%] h-8 rounded-l bg-sky-800 px-2 text-xs font-semibold flex items-center">Audio A</div>
                    <div className="w-[65%] h-8 rounded-r bg-emerald-500 text-slate-950 px-3 text-xs font-bold flex items-center">
                      ← Audio Klip B Masuk Lebih Dulu (Bentuk J)
                    </div>
                  </div>
                ) : currentCut.timelinePattern === 'lcut' ? (
                  <div className="flex w-full gap-0.5">
                    <div className="w-[68%] h-8 rounded-l bg-sky-600 px-3 text-xs font-bold flex items-center">
                      Audio Klip A Mengalir Lanjut (Bentuk L) →
                    </div>
                    <div className="w-[32%] h-8 rounded-r bg-emerald-700 px-2 text-xs font-semibold flex items-center">Audio B</div>
                  </div>
                ) : (
                  <div className="flex w-full gap-0.5">
                    <div className="w-1/2 h-8 rounded-l bg-sky-800 px-2 text-xs font-semibold flex items-center">Audio A</div>
                    <div className="w-1/2 h-8 rounded-r bg-emerald-700 px-2 text-xs font-semibold flex items-center">Audio B</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Cut explanation + CC */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <h4 className="font-display text-base font-bold text-slate-950 dark:text-white">{currentCut.name}</h4>
            <p>{currentCut.definition}</p>
            <p>
              <strong>Kapan digunakan:</strong> {currentCut.whenToUse}
            </p>
          </div>
          <div className="surface-muted rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-bold text-amber-600 dark:text-amber-400">Contoh Adegan & Closed Caption</p>
            <p className="mt-1 text-slate-800 dark:text-slate-200">{currentCut.exampleScene}</p>
            <p className="mt-2 font-mono-tabular text-xs text-sky-700 dark:text-sky-300">{currentCut.ccTranscript}</p>
          </div>
        </div>
      </div>

      {/* Color Grading & Sound Design Interactive Preview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Color Correction vs Color Grading */}
        <div className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
            Simulasi Mood Color Correction vs Color Grading
          </h3>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'neutral', label: 'Color Correction (Netral)' },
              { id: 'warm', label: 'Grading Hangat (Nostalgia/UMKM)' },
              { id: 'cool', label: 'Grading Dingin (Misteri/Berita)' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setColorMood(item.id as 'neutral' | 'warm' | 'cool')}
                aria-pressed={colorMood === item.id}
                className={`min-h-[44px] rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  colorMood === item.id
                    ? 'border-amber-500 bg-amber-500 text-slate-950'
                    : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div
            className="rounded-xl border border-slate-700 p-6 transition-all"
            style={{
              background:
                colorMood === 'warm'
                  ? 'linear-gradient(135deg, #451a03 0%, #92400e 60%, #d97706 100%)'
                  : colorMood === 'cool'
                  ? 'linear-gradient(135deg, #020617 0%, #0f172a 55%, #0369a1 100%)'
                  : 'linear-gradient(135deg, #1e293b 0%, #334155 60%, #475569 100%)',
            }}
          >
            <p className="text-xs font-mono-tabular font-bold text-amber-300">
              {colorMood === 'neutral'
                ? 'TAHAP 1: COLOR CORRECTION'
                : colorMood === 'warm'
                ? 'TAHAP 2: GRADING HANGAT (AMBER / GOLDEN)'
                : 'TAHAP 2: GRADING DINGIN (TEAL / SLATE)'}
            </p>
            <p className="mt-2 text-sm text-white leading-relaxed">
              {colorMood === 'neutral'
                ? 'Warna kulit alami, putih benar-benar netral, kontras seimbang. Wajib dilakukan sebelum memberi gaya warna artistik.'
                : colorMood === 'warm'
                ? 'Membangkitkan rasa akrab, lezat, optimis, dan kenangan hangat—cocok untuk profil UMKM kuliner atau drama keluarga.'
                : 'Membangkitkan ketegangan, keseriusan, dan misteri—cocok untuk liputan investigasi atau drama konflik.'}
            </p>
          </div>
        </div>

        {/* Audio Layers & CC Preview */}
        <div className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
            Lapisan Tata Suara & Audio Ducking (Dengan CC)
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Klik tombol Putar untuk mendengar isyarat nada dan menampilkan teks Closed Caption (CC) sinkron.
          </p>
          <div className="space-y-2.5">
            {AUDIO_LAYERS.map((layer) => (
              <div
                key={layer.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{layer.name}</span>
                    <span className="font-mono-tabular text-xs font-semibold text-sky-600 dark:text-sky-400">
                      {layer.targetDb}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{layer.role}</p>
                </div>
                <button
                  type="button"
                  onClick={() => showCaptionCue(layer.name, layer.ccTranscript, layer.freqHz, true)}
                  aria-label={`Putar pratinjau dan teks CC untuk ${layer.name}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-500 shrink-0"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Uji + CC</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
