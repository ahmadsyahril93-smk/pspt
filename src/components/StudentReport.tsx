import React from 'react';
import { Download, Printer, User } from 'lucide-react';
import {
  CASE_STUDIES,
  FIELD_CHECKLIST_ITEMS,
  getPredikatInfo,
  QUIZ_QUESTIONS,
  RUBRIC_CRITERIA,
} from '../data/curriculumData';
import { StudentProgressState } from '../types/curriculum';

interface StudentReportProps {
  progress: StudentProgressState;
  onUpdateStudentInfo: (field: 'studentName' | 'studentClass', value: string) => void;
}

export function StudentReport({ progress, onUpdateStudentInfo }: StudentReportProps) {
  const bab1Pct = Math.round(
    (((progress.completedSections.bab1_teori ? 1 : 0) + (progress.completedSections.bab1_simulasi ? 1 : 0)) / 2) * 100
  );
  const bab2Pct = Math.round(
    (((progress.completedSections.bab2_teori ? 1 : 0) +
      (progress.completedSections.bab2_simulasi ? 1 : 0) +
      (progress.completedSections.bab2_checklist ? 1 : 0)) /
      3) *
      100
  );
  const bab3Pct = Math.round(
    (((progress.completedSections.bab3_teori ? 1 : 0) + (progress.completedSections.bab3_timeline ? 1 : 0)) / 2) * 100
  );

  const quizCorrect = QUIZ_QUESTIONS.filter((q) => progress.quizAnswers[q.id] === q.correctIndex).length;
  const quizScore = Math.round((quizCorrect / QUIZ_QUESTIONS.length) * 100);
  const checklistDone = FIELD_CHECKLIST_ITEMS.filter((i) => progress.checkedFieldItems[i.id]).length;

  const rubricScore = Math.round(
    RUBRIC_CRITERIA.reduce((acc, c) => acc + ((progress.rubricScores[c.id] || 3) / 4) * c.weight, 0)
  );
  const predikat = getPredikatInfo(rubricScore);

  const handleDownloadTxt = () => {
    const content = [
      'LAPORAN HASIL BELAJAR — SINEMATIK: DARI FRAMING HINGGA LAYAR LEBAR',
      'Program Keahlian Produksi dan Siaran Program Televisi (PSPT) SMK',
      '====================================================================',
      `Nama Murid      : ${progress.studentName || '(Belum diisi)'}`,
      `Kelas / Kelompok: ${progress.studentClass || '(Belum diisi)'}`,
      `Tanggal Cetak   : ${new Date().toLocaleDateString('id-ID', { dateStyle: 'long' })}`,
      '',
      '1. PROGRES MODUL MATERI',
      `   - Bab 1 (Jenis & Tipe Shot)        : ${bab1Pct}%`,
      `   - Bab 2 (Pengambilan Gambar)       : ${bab2Pct}%`,
      `   - Bab 3 (Mengedit Video Sinematik) : ${bab3Pct}%`,
      `   - Ceklis Praktik Lapangan          : ${checklistDone}/${FIELD_CHECKLIST_ITEMS.length} langkah`,
      '',
      '2. HASIL EVALUASI & MINI-GAMES',
      `   - Kuis Pilihan Ganda (15 Soal)     : ${quizScore}/100 (${quizCorrect} benar)`,
      `   - Game Sutradara Cepat             : ${progress.game1HighScore} poin`,
      `   - Game Susun Timeline              : ${progress.game2Completed ? `${progress.game2BestAccuracy}% tepat` : 'Belum dikerjakan'}`,
      '',
      '3. PENILAIAN RUBRIK KARYA',
      ...RUBRIC_CRITERIA.map(
        (c) => `   - ${c.name} (${c.weight}%): Skor ${progress.rubricScores[c.id]}/4`
      ),
      `   - Nilai Akhir Rubrik               : ${rubricScore}/100 (${predikat.label})`,
      `   - Catatan Guru / Refleksi          : ${progress.rubricNotes || '-'}`,
      '',
      '4. RINGKASAN STUDI KASUS HOTS',
      ...CASE_STUDIES.map(
        (cs) => `   [${cs.title}]\n   ${progress.caseStudyResponses[cs.id]?.trim() || '(Belum diisi)'}\n`
      ),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Laporan_Sinematik_${(progress.studentName || 'Murid').replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800 no-print">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            Laporan Hasil Belajar Murid
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Lengkapi identitas murid lalu cetak sebagai PDF atau unduh file laporan belajar.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-amber-400"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Cetak / Simpan PDF</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <Download className="h-4 w-4 text-sky-500" aria-hidden="true" />
            <span>Unduh Laporan (.txt)</span>
          </button>
        </div>
      </div>

      {/* Student Identity Inputs */}
      <section className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 no-print">
        <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-950 dark:text-white">
          <User className="h-4 w-4 text-amber-500" aria-hidden="true" />
          <span>Identitas Murid</span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="student-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Nama Lengkap Murid
            </label>
            <input
              id="student-name"
              type="text"
              value={progress.studentName}
              onChange={(e) => onUpdateStudentInfo('studentName', e.target.value)}
              placeholder="Contoh: Nadira Putri"
              className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="student-class" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Kelas / Konsentrasi Keahlian
            </label>
            <input
              id="student-class"
              type="text"
              value={progress.studentClass}
              onChange={(e) => onUpdateStudentInfo('studentClass', e.target.value)}
              placeholder="Contoh: XI PSPT 1"
              className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
        </div>
      </section>

      {/* Printable Report Sheet */}
      <article className="print-only-clean surface-card rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-6">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
              LAPORAN HASIL BELAJAR · KURIKULUM MERDEKA PSPT SMK
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">
              Sinematik: Dari Framing hingga Layar Lebar
            </h2>
          </div>
          <div className="text-left sm:text-right text-sm">
            <p className="font-bold text-slate-900 dark:text-white">
              {progress.studentName || 'Murid Belum Mengisi Nama'}
            </p>
            <p className="text-slate-600 dark:text-slate-300">
              {progress.studentClass || 'Kelas PSPT SMK'} · {new Date().toLocaleDateString('id-ID')}
            </p>
          </div>
        </div>

        {/* Summary Metrics Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">Rata-rata Modul</p>
            <p className="mt-1 font-mono-tabular text-2xl font-bold text-slate-950 dark:text-white">
              {Math.round((bab1Pct + bab2Pct + bab3Pct) / 3)}%
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">Nilai Kuis (15 Soal)</p>
            <p className="mt-1 font-mono-tabular text-2xl font-bold text-slate-950 dark:text-white">
              {quizScore}/100
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">Skor Mini-Games</p>
            <p className="mt-1 font-mono-tabular text-2xl font-bold text-slate-950 dark:text-white">
              {progress.game1HighScore} pts
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">Nilai Rubrik Karya</p>
            <p className="mt-1 font-mono-tabular text-2xl font-bold text-amber-600 dark:text-amber-400">
              {rubricScore}/100
            </p>
          </div>
        </div>

        {/* Detail Per Bab & Rubrik */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
              Rincian Capaian Materi & Praktik
            </h3>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              <li className="flex justify-between border-b border-slate-200 pb-1.5 dark:border-slate-800">
                <span>Bab 1: Jenis & Tipe Shot</span>
                <span className="font-mono-tabular font-bold">{bab1Pct}%</span>
              </li>
              <li className="flex justify-between border-b border-slate-200 pb-1.5 dark:border-slate-800">
                <span>Bab 2: Pengambilan Gambar Sinematik</span>
                <span className="font-mono-tabular font-bold">{bab2Pct}%</span>
              </li>
              <li className="flex justify-between border-b border-slate-200 pb-1.5 dark:border-slate-800">
                <span>Bab 3: Mengedit Video (Post-Production)</span>
                <span className="font-mono-tabular font-bold">{bab3Pct}%</span>
              </li>
              <li className="flex justify-between border-b border-slate-200 pb-1.5 dark:border-slate-800">
                <span>Checklist Pra-Produksi & Lapangan</span>
                <span className="font-mono-tabular font-bold">
                  {checklistDone}/{FIELD_CHECKLIST_ITEMS.length} item
                </span>
              </li>
              <li className="flex justify-between">
                <span>Game Susun Timeline Sinematik</span>
                <span className="font-mono-tabular font-bold">
                  {progress.game2Completed ? `${progress.game2BestAccuracy}%` : 'Belum'}
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
              Rekap Rubrik Penilaian ({predikat.label})
            </h3>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {RUBRIC_CRITERIA.map((c) => (
                <li key={c.id} className="flex justify-between border-b border-slate-200 pb-1.5 dark:border-slate-800">
                  <span>
                    {c.name} ({c.weight}%)
                  </span>
                  <span className="font-mono-tabular font-bold">Skor {progress.rubricScores[c.id]}/4</span>
                </li>
              ))}
            </ul>
            <div className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-950">
              <p className="font-bold text-slate-900 dark:text-white">Catatan Guru / Refleksi:</p>
              <p className="mt-1 text-slate-700 dark:text-slate-300">
                {progress.rubricNotes || 'Belum ada catatan tambahan. Isi melalui tab Rubrik → Kalkulator Skor Guru.'}
              </p>
            </div>
          </div>
        </div>

        {/* Case Studies Summary */}
        <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
          <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
            Catatan Jawaban Studi Kasus HOTS
          </h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {CASE_STUDIES.map((cs) => (
              <div key={cs.id} className="rounded-xl border border-slate-200 p-3 text-xs dark:border-slate-800">
                <p className="font-bold text-slate-900 dark:text-white">{cs.title}</p>
                <p className="mt-1.5 whitespace-pre-wrap text-slate-600 dark:text-slate-300">
                  {progress.caseStudyResponses[cs.id]?.trim() || '(Belum diisi di tab Evaluasi & Game)'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
