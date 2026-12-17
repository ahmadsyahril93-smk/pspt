import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Clapperboard, Film, Gamepad2, SlidersHorizontal, Volume2 } from 'lucide-react';
import { ChapterId, NavPage, StudentProgressState } from '../types/curriculum';
import { FIELD_CHECKLIST_ITEMS, LEARNING_OUTCOMES, QUIZ_QUESTIONS } from '../data/curriculumData';
import { useAccessibility } from '../context/AccessibilityContext';

interface DashboardHomeProps {
  progress: StudentProgressState;
  onStartLearning: (chapter?: ChapterId) => void;
  onNavigate: (page: NavPage) => void;
}

export function DashboardHome({ progress, onStartLearning, onNavigate }: DashboardHomeProps) {
  const { settings, speakText, setIsPanelOpen } = useAccessibility();
  const [heroImgFailed, setHeroImgFailed] = useState(false);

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
  const overallModulePct = Math.round((bab1Pct + bab2Pct + bab3Pct) / 3);

  const answeredCount = Object.keys(progress.quizAnswers).length;
  const correctCount = QUIZ_QUESTIONS.filter((q) => progress.quizAnswers[q.id] === q.correctIndex).length;
  const quizScorePct = progress.quizSubmitted ? Math.round((correctCount / QUIZ_QUESTIONS.length) * 100) : null;

  const checkedFieldCount = FIELD_CHECKLIST_ITEMS.filter((item) => progress.checkedFieldItems[item.id]).length;

  const chapterCards: {
    id: ChapterId;
    label: string;
    title: string;
    summary: string;
    meta: string;
    pct: number;
  }[] = [
    {
      id: 'bab1',
      label: 'Bab 1',
      title: 'Jenis dan Tipe Shot untuk Sinematik',
      summary: 'Kuasai 10 ukuran framing dari ELS hingga POV lengkap dengan simulasi viewfinder interaktif.',
      meta: '10 Tipe Shot · Simulasi Framing',
      pct: bab1Pct,
    },
    {
      id: 'bab2',
      label: 'Bab 2',
      title: 'Cara Pengambilan Gambar Sinematik',
      summary: 'Pelajari sudut kamera, pergerakan kamera, 180-degree shutter rule, Three-Point Lighting, dan ceklis K3 lapangan.',
      meta: '6 Angle · 7 Movement · Ceklis Studio',
      pct: bab2Pct,
    },
    {
      id: 'bab3',
      label: 'Bab 3',
      title: 'Mengedit Video Sinematik (Post-Production)',
      summary: 'Pahami alur Ingest hingga Export, teknik J-Cut, L-Cut, Match Cut, Color Grading, dan Audio Ducking.',
      meta: '7 Tahap Alur · Timeline Mini Interaktif',
      pct: bab3Pct,
    },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="surface-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span>Kurikulum Merdeka · Program Keahlian PSPT SMK</span>
              <button
                type="button"
                onClick={() =>
                  speakText(
                    'Sinematik: Dari Framing hingga Layar Lebar. Media Pembelajaran Interaktif Produksi dan Siaran Program Televisi SMK. Pelajari teknik shot, pergerakan kamera, dan editing video sinematik secara inklusif.',
                    'Pengantar Beranda Sinematik'
                  )
                }
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <Volume2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
                <span>Bacakan Pengantar</span>
              </button>
            </div>

            <h1
              className="font-display font-bold tracking-tight text-slate-950 dark:text-white"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)', textWrap: 'balance', lineHeight: 1.12 }}
            >
              Sinematik: Dari Framing hingga Layar Lebar
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
              Media pembelajaran produksi televisi dan film SMK yang dirancang inklusif untuk semua murid. Eksplorasi simulasi kamera interaktif, timeline editing, permainan sutradara, dan rubrik penilaian terukur.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onStartLearning('bab1')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Mulai Belajar</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('evaluation')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
            >
              <Gamepad2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
              <span>Kuis & Mini-Game</span>
            </button>

            <button
              type="button"
              onClick={() => setIsPanelOpen(true)}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>Atur Tampilan & Suara</span>
            </button>
          </div>
        </div>

        {/* Visual Anchor Studio Frame */}
        <div className="surface-card relative min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 lg:col-span-5 dark:border-slate-800">
          {!heroImgFailed && !settings.focusMode ? (
            <img
              src="/src/assets/images/hero_film_studio_1797487463189.jpg"
              alt="Suasana studio produksi televisi dan film SMK dengan kamera sinema di atas tripod, lampu studio tungsten, dan clapperboard di atas meja"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-slate-900 p-8 text-center text-slate-200">
              <Clapperboard className="mb-3 h-12 w-12 text-amber-400" aria-hidden="true" />
              <p className="font-display text-lg font-semibold">Studio Produksi PSPT SMK</p>
              <p className="mt-1 text-xs text-slate-400">
                {settings.focusMode ? 'Mode Fokus aktif — ilustrasi foto disembunyikan agar bebas distraksi.' : 'Simulasi Framing & Produksi Film'}
              </p>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent p-5">
            <p className="text-xs font-medium text-amber-300">Studio Produksi & Siaran</p>
            <p className="mt-0.5 text-sm font-semibold text-white">
              Standar Industri Penyiaran · Ramah Aksesibilitas Universal
            </p>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Progress Summary Strip */}
      <section aria-label="Ringkasan Progres Belajar" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="surface-card rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Progres Seluruh Modul</p>
          <p className="mt-1 font-mono-tabular text-2xl font-bold text-slate-950 dark:text-white">{overallModulePct}%</p>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" aria-hidden="true">
            <div className="h-full bg-amber-500 transition-all" style={{ width: `${overallModulePct}%` }} />
          </div>
        </div>

        <div className="surface-card rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Evaluasi Kuis (15 Soal)</p>
          <p className="mt-1 font-mono-tabular text-2xl font-bold text-slate-950 dark:text-white">
            {quizScorePct !== null ? `${quizScorePct}/100` : `${answeredCount}/15 dijawab`}
          </p>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
            {quizScorePct !== null ? `${correctCount} jawaban benar dari 15 soal` : 'Kerjakan di tab Evaluasi & Game'}
          </p>
        </div>

        <div className="surface-card rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Skor Mini-Games</p>
          <p className="mt-1 font-mono-tabular text-2xl font-bold text-slate-950 dark:text-white">
            {progress.game1HighScore} pts
          </p>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
            Timeline Game: {progress.game2Completed ? `${progress.game2BestAccuracy}% tepat` : 'Belum dimainkan'}
          </p>
        </div>

        <div className="surface-card rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Ceklis Praktik Lapangan</p>
          <p className="mt-1 font-mono-tabular text-2xl font-bold text-slate-950 dark:text-white">
            {checkedFieldCount}/{FIELD_CHECKLIST_ITEMS.length}
          </p>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">Prosedur alat, framing, & K3 studio</p>
        </div>
      </section>

      {/* Peta Tujuan Pembelajaran (CP/TP) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
              Peta Tujuan Pembelajaran (CP / TP)
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Capaian Pembelajaran Fase F Konsentrasi Keahlian Produksi dan Siaran Program Televisi.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {LEARNING_OUTCOMES.map((tp) => (
            <div
              key={tp.code}
              className="surface-card rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400">
                <span>{tp.code}</span>
                <span aria-hidden="true">·</span>
                <span>{tp.chapter}</span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">{tp.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{tp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Modul Materi Interaktif + Progres per Bab */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
            Modul Materi Interaktif (3 Bab Utama)
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('report')}
            className="text-sm font-semibold text-sky-600 hover:underline dark:text-sky-400"
          >
            Lihat Laporan Hasil Belajar →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {chapterCards.map((ch) => (
            <article
              key={ch.id}
              className="surface-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>{ch.label} · {ch.meta}</span>
                  <span className="font-mono-tabular font-bold text-slate-900 dark:text-amber-400">{ch.pct}%</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-slate-950 dark:text-white">{ch.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{ch.summary}</p>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" aria-hidden="true">
                    <div
                      className={`h-full transition-all ${ch.pct === 100 ? 'bg-emerald-500' : 'bg-sky-500'}`}
                      style={{ width: `${ch.pct}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onStartLearning(ch.id)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-amber-500 hover:border-amber-500 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-amber-500 dark:hover:text-slate-950 transition-colors"
                >
                  {ch.pct === 100 ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Film className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{ch.pct === 100 ? 'Ulangi Bab Ini' : `Buka ${ch.label}`}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
