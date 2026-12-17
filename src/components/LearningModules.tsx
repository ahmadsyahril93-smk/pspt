import React from 'react';
import { ArrowRight, CheckCircle2, ClipboardCheck, Volume2 } from 'lucide-react';
import {
  CAMERA_ANGLES,
  CAMERA_MOVEMENTS,
  FIELD_CHECKLIST_ITEMS,
  SHOT_TYPES,
  WORKFLOW_STAGES,
} from '../data/curriculumData';
import { ChapterId, NavPage, StudentProgressState } from '../types/curriculum';
import { useAccessibility } from '../context/AccessibilityContext';
import {
  CameraTechniqueSimulator,
  FramingSimulator,
  TimelineMiniSimulator,
} from './InteractiveSimulators';

interface LearningModulesProps {
  activeChapter: ChapterId;
  onSelectChapter: (ch: ChapterId) => void;
  progress: StudentProgressState;
  onToggleSectionComplete: (sectionKey: string) => void;
  onToggleChecklistItem: (itemId: string) => void;
  onNavigate: (page: NavPage) => void;
}

export function LearningModules({
  activeChapter,
  onSelectChapter,
  progress,
  onToggleSectionComplete,
  onToggleChecklistItem,
  onNavigate,
}: LearningModulesProps) {
  const { speakText } = useAccessibility();

  const chapters: { id: ChapterId; label: string; title: string }[] = [
    { id: 'bab1', label: 'Bab 1', title: 'Jenis & Tipe Shot' },
    { id: 'bab2', label: 'Bab 2', title: 'Pengambilan Gambar' },
    { id: 'bab3', label: 'Bab 3', title: 'Editing Sinematik' },
  ];

  const markCompleteButton = (key: string, label: string) => {
    const done = Boolean(progress.completedSections[key]);
    return (
      <button
        type="button"
        onClick={() => onToggleSectionComplete(key)}
        aria-pressed={done}
        className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
          done
            ? 'border-emerald-500 bg-emerald-600 text-white'
            : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800'
        }`}
      >
        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{done ? `Selesai: ${label}` : `Tandai Selesai: ${label}`}</span>
      </button>
    );
  };

  return (
    <div className="space-y-8">
      {/* Chapter Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            Modul Materi Interaktif
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Materi ringkas setara praktik studio PSPT dengan simulasi langsung dan dukungan narasi suara.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih Bab Pembelajaran">
          {chapters.map((ch) => {
            const active = activeChapter === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectChapter(ch.id)}
                className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'border-amber-500 bg-amber-500 text-slate-950'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {ch.label}: {ch.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= BAB 1 ================= */}
      {activeChapter === 'bab1' && (
        <div className="space-y-8" role="tabpanel" aria-label="Bab 1 Jenis dan Tipe Shot">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
                Bab 1: Jenis dan Tipe Shot untuk Sinematik
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Dalam produksi TV dan film, ukuran bingkai (framing) adalah bahasa emosional untuk menentukan jarak batin penonton dengan tokoh.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                speakText(
                  'Bab 1: Jenis dan Tipe Shot untuk Sinematik. Ukuran shot menentukan seberapa besar subjek tampil di layar serta kedekatan emosi penonton, mulai dari Extreme Long Shot untuk mengenalkan lokasi luas, Medium Shot untuk dialog standar, Close-Up untuk emosi wajah, hingga Over the Shoulder dan Point of View.',
                  'Ringkasan Bab 1'
                )
              }
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <Volume2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
              <span>Bacakan Ringkasan Bab 1</span>
            </button>
          </div>

          {/* Interactive Framing Simulator */}
          <FramingSimulator
            onInteract={() => {
              if (!progress.completedSections.bab1_simulasi) {
                onToggleSectionComplete('bab1_simulasi');
              }
            }}
          />

          {/* Reference Comparison Table */}
          <section className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                Tabel Perbandingan 10 Tipe Shot Sinematik
              </h3>
              {markCompleteButton('bab1_teori', 'Materi Bab 1')}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="py-3 pr-4">Kode</th>
                    <th className="py-3 pr-4">Nama Shot</th>
                    <th className="py-3 pr-4">Batas Framing</th>
                    <th className="py-3 pr-4">Fungsi Naratif & Emosional</th>
                    <th className="py-3">Contoh Kasus Industri</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {SHOT_TYPES.map((shot) => (
                    <tr key={shot.id} className="align-top">
                      <td className="py-3.5 pr-4 font-mono-tabular font-bold text-amber-600 dark:text-amber-400">
                        {shot.code}
                      </td>
                      <td className="py-3.5 pr-4 font-semibold text-slate-900 dark:text-white">{shot.name}</td>
                      <td className="py-3.5 pr-4 text-slate-700 dark:text-slate-300">{shot.framingGuide}</td>
                      <td className="py-3.5 pr-4 text-slate-700 dark:text-slate-300">
                        {shot.narrativeFunction} {shot.emotionalImpact}
                      </td>
                      <td className="py-3.5 text-slate-600 dark:text-slate-400">{shot.industryExample}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onSelectChapter('bab2')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400"
            >
              <span>Lanjut ke Bab 2: Cara Pengambilan Gambar</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* ================= BAB 2 ================= */}
      {activeChapter === 'bab2' && (
        <div className="space-y-8" role="tabpanel" aria-label="Bab 2 Cara Pengambilan Gambar Sinematik">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
                Bab 2: Cara Pengambilan Gambar Sinematik
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Sudut kamera membangun psikologi kekuasaan, gerakan kamera mengarahkan perhatian, sementara eksposur dan pencahayaan menciptakan dimensi visual.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                speakText(
                  'Bab 2: Cara Pengambilan Gambar Sinematik. Mempelajari enam sudut kamera termasuk High Angle, Low Angle, dan Dutch Angle; tujuh pergerakan kamera seperti Pan, Tilt, Dolly, dan Gimbal; aturan shutter 180 derajat; serta Three-Point Lighting dan ceklis keselamatan kerja studio.',
                  'Ringkasan Bab 2'
                )
              }
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <Volume2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
              <span>Bacakan Ringkasan Bab 2</span>
            </button>
          </div>

          <CameraTechniqueSimulator
            onInteract={() => {
              if (!progress.completedSections.bab2_simulasi) {
                onToggleSectionComplete('bab2_simulasi');
              }
            }}
          />

          {/* Compact Reference Cards: Angles & Movements */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                Ringkasan 6 Sudut Kamera (Camera Angle)
              </h3>
              <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
                {CAMERA_ANGLES.map((angle) => (
                  <li key={angle.id} className="py-3 text-sm">
                    <p className="font-bold text-slate-900 dark:text-white">
                      {angle.name} <span className="font-normal text-xs text-slate-500 dark:text-slate-400">· {angle.position}</span>
                    </p>
                    <p className="mt-1 text-slate-700 dark:text-slate-300">{angle.psychologicalEffect}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                  Ringkasan 7 Pergerakan Kamera
                </h3>
                {markCompleteButton('bab2_teori', 'Materi Bab 2')}
              </div>
              <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
                {CAMERA_MOVEMENTS.map((mv) => (
                  <li key={mv.id} className="py-3 text-sm">
                    <p className="font-bold text-slate-900 dark:text-white">
                      {mv.name} <span className="font-normal text-xs text-slate-500 dark:text-slate-400">· {mv.axisOrRig}</span>
                    </p>
                    <p className="mt-1 text-slate-700 dark:text-slate-300">{mv.visualEffect}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Interactive Pre-Production & Field Checklist */}
          <section className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5 text-amber-500" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    Checklist Pra-Produksi & Lapangan (Praktik PSPT)
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Centang setiap langkah saat praktik syuting agar tidak ada kesalahan teknis dan K3 di lapangan.
                  </p>
                </div>
              </div>
              {markCompleteButton('bab2_checklist', 'Ceklis Lapangan')}
            </div>

            <div className="mt-4 space-y-2.5">
              {FIELD_CHECKLIST_ITEMS.map((item) => {
                const checked = Boolean(progress.checkedFieldItems[item.id]);
                return (
                  <label
                    key={item.id}
                    className={`flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                      checked
                        ? 'border-emerald-500/60 bg-emerald-500/10'
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleChecklistItem(item.id)}
                      className="mt-1 h-5 w-5 rounded border-slate-400 text-emerald-600 focus:ring-amber-500 shrink-0"
                    />
                    <div className="space-y-0.5 text-sm">
                      <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">{item.phase}</p>
                      <p className={`font-medium ${checked ? 'line-through text-slate-500 dark:text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                        {item.text}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{item.safetyOrQualityNote}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          <div className="flex justify-between gap-3">
            <button
              type="button"
              onClick={() => onSelectChapter('bab1')}
              className="min-h-[44px] rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-200"
            >
              ← Kembali ke Bab 1
            </button>
            <button
              type="button"
              onClick={() => onSelectChapter('bab3')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400"
            >
              <span>Lanjut ke Bab 3: Editing Sinematik</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* ================= BAB 3 ================= */}
      {activeChapter === 'bab3' && (
        <div className="space-y-8" role="tabpanel" aria-label="Bab 3 Mengedit Video Sinematik">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
                Bab 3: Mengedit Video Sinematik (Post-Production)
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Editing adalah penulisan ulang cerita untuk terakhir kalinya: menjaga ritme, kehalusan transisi audio-visual, dan keselarasan warna.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                speakText(
                  'Bab 3: Mengedit Video Sinematik. Alur kerja standar dimulai dari Ingest, Rough Cut, Fine Cut, Picture Lock, Color Grading, Sound Design, hingga Export. Teknik potongan seperti J-Cut, L-Cut, dan Match Cut menjaga alur cerita mengalir tanpa terasa patah.',
                  'Ringkasan Bab 3'
                )
              }
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <Volume2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
              <span>Bacakan Ringkasan Bab 3</span>
            </button>
          </div>

          {/* 7-Step Workflow */}
          <section className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                Alur Kerja Post-Production (7 Tahap Industri)
              </h3>
              {markCompleteButton('bab3_teori', 'Materi Bab 3')}
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STAGES.map((stage) => (
                <div
                  key={stage.id}
                  className="surface-muted rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
                >
                  <p className="font-mono-tabular text-xs font-bold text-amber-600 dark:text-amber-400">
                    0{stage.stepNumber}. {stage.name}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{stage.summary}</p>
                  <p className="mt-2 text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                    Output: {stage.deliverable}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Interactive Mini Timeline & Audio/Color */}
          <TimelineMiniSimulator
            onInteract={() => {
              if (!progress.completedSections.bab3_timeline) {
                onToggleSectionComplete('bab3_timeline');
              }
            }}
          />

          <div className="flex flex-wrap justify-between gap-3">
            <button
              type="button"
              onClick={() => onSelectChapter('bab2')}
              className="min-h-[44px] rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-200"
            >
              ← Kembali ke Bab 2
            </button>
            <button
              type="button"
              onClick={() => onNavigate('evaluation')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400"
            >
              <span>Uji Pemahaman di Kuis & Mini-Game</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
