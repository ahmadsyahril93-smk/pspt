import React, { useState } from 'react';
import { Accessibility, Calculator, CheckCircle2, Volume2 } from 'lucide-react';
import { getPredikatInfo, RUBRIC_CRITERIA } from '../data/curriculumData';
import { StudentProgressState } from '../types/curriculum';
import { useAccessibility } from '../context/AccessibilityContext';

interface RubricSectionProps {
  progress: StudentProgressState;
  onChangeRubricScore: (criterionId: 'teknis' | 'komposisi' | 'editing' | 'sikap', score: 1 | 2 | 3 | 4) => void;
  onChangeRubricNotes: (notes: string) => void;
}

export function RubricSection({ progress, onChangeRubricScore, onChangeRubricNotes }: RubricSectionProps) {
  const [viewMode, setViewMode] = useState<'calculator' | 'matrix' | 'udl'>('calculator');
  const { speakText } = useAccessibility();

  const weightedScore = Math.round(
    RUBRIC_CRITERIA.reduce((acc, c) => {
      const level = progress.rubricScores[c.id] || 3;
      return acc + (level / 4) * c.weight;
    }, 0)
  );

  const predikat = getPredikatInfo(weightedScore);

  const udlAccommodations = [
    {
      title: 'Bukti Karya Video Praktik (Standar)',
      target: 'Murid Reguler / Kinestetik',
      detail: 'Menghasilkan video pendek 60–90 detik hasil syuting kamera dan editing dengan subtitle/Closed Caption wajib.',
    },
    {
      title: 'Storyboard Visual atau Foto Berangkai',
      target: 'Murid Tunarungu / Hambatan Bicara',
      detail: 'Menyajikan rangkaian foto still/sketsa framing yang dilengkapi anotasi tipe shot, angle, dan transkrip teks audio-visual.',
    },
    {
      title: 'Naskah Audio & Deskripsi Shot Detail',
      target: 'Murid Tunanetra / Low Vision',
      detail: 'Menyusun naskah penceritaan suara (audio drama/dokumenter radio-TV) plus deskripsi lisan penempatan mikrofon, tata cahaya, dan fungsi shot.',
    },
    {
      title: 'Presentasi Lisan Terpandu atau Bertahap',
      target: 'Murid Disleksia / ADHD / Lamban Belajar',
      detail: 'Menjelaskan pilihan shot dan alur editing secara lisan menggunakan bantuan poin kartu visual dengan kelonggaran waktu tanpa penalti.',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            Rubrik Penilaian & Kalkulator Skor Inklusif
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Panduan penilaian objektif Kurikulum Merdeka PSPT SMK lengkap dengan pembobotan otomatis dan akomodasi UDL.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            speakText(
              `Rubrik Penilaian Sinematik terdiri atas empat aspek: Pengetahuan Teknis 20 persen, Perencanaan dan Komposisi Gambar 30 persen, Teknik Editing dan Penceritaan Visual 30 persen, serta Kreativitas dan Sikap Kerja 20 persen. Skor akhir saat ini adalah ${weightedScore} dengan predikat ${predikat.label}.`,
              'Penjelasan Rubrik Penilaian'
            )
          }
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          <Volume2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
          <span>Bacakan Ringkasan Rubrik</span>
        </button>
      </div>

      {/* Predikat Scale Reference Strip */}
      <section aria-label="Skala Predikat Penilaian" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { score: 4, label: 'Sangat Mahir', range: '91–100', desc: 'Desain visual/audio sinematik kuat, minim kesalahan teknis.' },
          { score: 3, label: 'Mahir', range: '81–90', desc: 'Teknik dasar tepat dan alur cerita jelas.' },
          { score: 2, label: 'Cukup', range: '70–80', desc: 'Konsep dasar dipahami, perlu perbaikan konsistensi framing/pacing.' },
          { score: 1, label: 'Perlu Bimbingan', range: '< 70', desc: 'Masih membutuhkan pendampingan intensif.' },
        ].map((p) => {
          const isCurrent = predikat.level === p.score;
          return (
            <div
              key={p.score}
              className={`surface-card rounded-xl border p-4 transition-colors ${
                isCurrent
                  ? 'border-amber-500 bg-amber-500/15'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-amber-600 dark:text-amber-400">Skor {p.score}</span>
                <span className="font-mono-tabular text-slate-700 dark:text-slate-300">{p.range}</span>
              </div>
              <p className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">{p.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{p.desc}</p>
            </div>
          );
        })}
      </section>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Tampilan Rubrik">
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'calculator'}
          onClick={() => setViewMode('calculator')}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold ${
            viewMode === 'calculator'
              ? 'border-amber-500 bg-amber-500 text-slate-950'
              : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
          }`}
        >
          <Calculator className="h-4 w-4" aria-hidden="true" />
          <span>Kalkulator Skor Guru</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'matrix'}
          onClick={() => setViewMode('matrix')}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold ${
            viewMode === 'matrix'
              ? 'border-amber-500 bg-amber-500 text-slate-950'
              : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>Matriks Rubrik Lengkap</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'udl'}
          onClick={() => setViewMode('udl')}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold ${
            viewMode === 'udl'
              ? 'border-amber-500 bg-amber-500 text-slate-950'
              : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
          }`}
        >
          <Accessibility className="h-4 w-4" aria-hidden="true" />
          <span>Akomodasi Penilaian Inklusif (UDL)</span>
        </button>
      </div>

      {/* Mode 1: Interactive Score Calculator */}
      {viewMode === 'calculator' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12" role="tabpanel">
          <div className="space-y-4 lg:col-span-8">
            {RUBRIC_CRITERIA.map((c) => {
              const selectedLevel = progress.rubricScores[c.id];
              return (
                <article
                  key={c.id}
                  className="surface-card rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                        {c.name} <span className="font-mono-tabular text-sm text-amber-600 dark:text-amber-400">({c.weight}%)</span>
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{c.focus}</p>
                    </div>
                    <span className="font-mono-tabular text-sm font-bold text-sky-600 dark:text-sky-400">
                      Kontribusi: {((selectedLevel / 4) * c.weight).toFixed(1)} poin
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label={`Pilih skor untuk ${c.name}`}>
                    {([4, 3, 2, 1] as const).map((lvl) => {
                      const active = selectedLevel === lvl;
                      const names = { 4: '4 · Sangat Mahir', 3: '3 · Mahir', 2: '2 · Cukup', 1: '1 · Bimbingan' };
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => onChangeRubricScore(c.id, lvl)}
                          aria-pressed={active}
                          className={`min-h-[44px] rounded-xl border px-2.5 py-2 text-xs font-bold transition-colors ${
                            active
                              ? 'border-amber-500 bg-amber-500 text-slate-950'
                              : 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
                          }`}
                        >
                          {names[lvl]}
                        </button>
                      );
                    })}
                  </div>

                  <p className="rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                    <strong>Deskriptor Skor {selectedLevel}:</strong> {c.levels[selectedLevel]}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Live Calculation Summary */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="surface-card rounded-2xl border border-amber-500/60 bg-white p-6 dark:bg-slate-900 space-y-4">
              <p className="text-xs font-bold text-amber-600 dark:text-amber-400">HASIL HITUNG OTOMATIS</p>
              <div>
                <p className="font-mono-tabular text-4xl font-extrabold text-slate-950 dark:text-white">
                  {weightedScore} <span className="text-lg font-medium text-slate-500">/ 100</span>
                </p>
                <p className="mt-1 font-display text-lg font-bold text-sky-600 dark:text-sky-400">{predikat.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{predikat.description}</p>
              </div>

              <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                <label htmlFor="rubric-notes" className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                  Catatan Umpan Balik Guru / Refleksi Murid:
                </label>
                <textarea
                  id="rubric-notes"
                  rows={4}
                  value={progress.rubricNotes}
                  onChange={(e) => onChangeRubricNotes(e.target.value)}
                  placeholder="Tuliskan apresiasi kelebihan karya dan saran perbaikan spesifik…"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Nilai dan catatan ini otomatis masuk ke halaman Cetak Laporan Hasil Belajar.
                </p>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Mode 2: Full Matrix Table */}
      {viewMode === 'matrix' && (
        <div className="surface-card overflow-x-auto rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900" role="tabpanel">
          <table className="w-full min-w-[820px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                <th className="py-3 pr-4">Aspek Penilaian & Bobot</th>
                <th className="py-3 pr-4">4 · Sangat Mahir (91–100)</th>
                <th className="py-3 pr-4">3 · Mahir (81–90)</th>
                <th className="py-3 pr-4">2 · Cukup (70–80)</th>
                <th className="py-3">1 · Perlu Bimbingan (&lt;70)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {RUBRIC_CRITERIA.map((c) => (
                <tr key={c.id} className="align-top">
                  <td className="py-4 pr-4 font-bold text-slate-950 dark:text-white">
                    {c.name}
                    <div className="font-mono-tabular text-xs font-semibold text-amber-600 dark:text-amber-400">
                      Bobot {c.weight}%
                    </div>
                  </td>
                  <td className="py-4 pr-4 text-slate-700 dark:text-slate-300">{c.levels[4]}</td>
                  <td className="py-4 pr-4 text-slate-700 dark:text-slate-300">{c.levels[3]}</td>
                  <td className="py-4 pr-4 text-slate-700 dark:text-slate-300">{c.levels[2]}</td>
                  <td className="py-4 text-slate-700 dark:text-slate-300">{c.levels[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Mode 3: Inclusive UDL Accommodations */}
      {viewMode === 'udl' && (
        <div className="space-y-4" role="tabpanel">
          <div className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              Penyesuaian Penilaian Inklusif (Akomodasi UDL)
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Sesuai prinsip Universal Design for Learning, standar kompetensi tetap setara (tinggi), namun bentuk bukti karya boleh disesuaikan dengan profil aksesibilitas murid:
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {udlAccommodations.map((item) => (
                <div
                  key={item.title}
                  className="surface-muted rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
                >
                  <p className="text-xs font-semibold text-sky-600 dark:text-sky-400">{item.target}</p>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
