import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Award,
  CheckCircle2,
  Download,
  FileText,
  Gamepad2,
  ListOrdered,
  Mic,
  MicOff,
  RotateCcw,
  TimerOff,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  CASE_STUDIES,
  DIRECTOR_GAME_SCENARIOS,
  QUIZ_QUESTIONS,
  TIMELINE_CHALLENGES,
} from '../data/curriculumData';
import { ChapterId, StudentProgressState, TimelineBlock } from '../types/curriculum';
import { useAccessibility } from '../context/AccessibilityContext';

type EvalTab = 'quiz' | 'game1' | 'game2' | 'casestudy';

interface EvaluationHubProps {
  progress: StudentProgressState;
  onSelectQuizAnswer: (questionId: string, optionIndex: number) => void;
  onSubmitQuiz: () => void;
  onResetQuiz: () => void;
  onSaveGame1Score: (score: number) => void;
  onSaveGame2Accuracy: (accuracy: number) => void;
  onUpdateCaseStudy: (caseId: string, value: string) => void;
  onJumpToChapter: (ch: ChapterId) => void;
}

function shuffleBlocks(blocks: TimelineBlock[]): TimelineBlock[] {
  const arr = [...blocks];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure not already completely sorted
  if (arr.every((b, idx) => b.correctOrder === idx + 1) && arr.length > 1) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export function EvaluationHub({
  progress,
  onSelectQuizAnswer,
  onSubmitQuiz,
  onResetQuiz,
  onSaveGame1Score,
  onSaveGame2Accuracy,
  onUpdateCaseStudy,
  onJumpToChapter,
}: EvaluationHubProps) {
  const [activeTab, setActiveTab] = useState<EvalTab>('quiz');
  const { settings, speakText, toggleTimerOff } = useAccessibility();

  /* ---------------- QUIZ STATE ---------------- */
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>('all');
  const filteredQuestions = useMemo(
    () => (chapterFilter === 'all' ? QUIZ_QUESTIONS : QUIZ_QUESTIONS.filter((q) => q.chapter === chapterFilter)),
    [chapterFilter]
  );

  const chapterScores = useMemo(() => {
    const calc = (ch: ChapterId) => {
      const qs = QUIZ_QUESTIONS.filter((q) => q.chapter === ch);
      const correct = qs.filter((q) => progress.quizAnswers[q.id] === q.correctIndex).length;
      return { correct, total: qs.length, pct: Math.round((correct / qs.length) * 100) };
    };
    return { bab1: calc('bab1'), bab2: calc('bab2'), bab3: calc('bab3') };
  }, [progress.quizAnswers]);

  const totalCorrect = chapterScores.bab1.correct + chapterScores.bab2.correct + chapterScores.bab3.correct;
  const totalScorePct = Math.round((totalCorrect / QUIZ_QUESTIONS.length) * 100);

  /* ---------------- GAME 1 STATE (Sutradara Cepat) ---------------- */
  const [g1Index, setG1Index] = useState(0);
  const [g1Shot, setG1Shot] = useState('');
  const [g1Angle, setG1Angle] = useState('');
  const [g1Move, setG1Move] = useState('');
  const [g1Checked, setG1Checked] = useState(false);
  const [g1Score, setG1Score] = useState(0);
  const [g1TimeLeft, setG1TimeLeft] = useState(45);
  const [g1Finished, setG1Finished] = useState(false);

  const currentScenario = DIRECTOR_GAME_SCENARIOS[g1Index];

  useEffect(() => {
    if (activeTab !== 'game1' || settings.timerOff || g1Checked || g1Finished) return;
    const timer = window.setInterval(() => {
      setG1TimeLeft((prev) => {
        if (prev <= 1) {
          setG1Checked(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeTab, settings.timerOff, g1Checked, g1Finished]);

  const handleCheckGame1 = () => {
    if (g1Checked) return;
    let pts = 0;
    if (g1Shot === currentScenario.correctShot) pts += 10;
    if (g1Angle === currentScenario.correctAngle) pts += 10;
    if (g1Move === currentScenario.correctMovement) pts += 10;
    const updatedScore = g1Score + pts;
    setG1Score(updatedScore);
    setG1Checked(true);
    onSaveGame1Score(updatedScore);
  };

  const handleNextGame1 = () => {
    if (g1Index + 1 >= DIRECTOR_GAME_SCENARIOS.length) {
      setG1Finished(true);
      onSaveGame1Score(g1Score);
      return;
    }
    setG1Index((i) => i + 1);
    setG1Shot('');
    setG1Angle('');
    setG1Move('');
    setG1Checked(false);
    setG1TimeLeft(45);
  };

  const handleRestartGame1 = () => {
    setG1Index(0);
    setG1Shot('');
    setG1Angle('');
    setG1Move('');
    setG1Checked(false);
    setG1Score(0);
    setG1TimeLeft(45);
    setG1Finished(false);
  };

  /* ---------------- GAME 2 STATE (Susun Timeline) ---------------- */
  const [g2MissionIdx, setG2MissionIdx] = useState(0);
  const currentMission = TIMELINE_CHALLENGES[g2MissionIdx];
  const [g2Order, setG2Order] = useState<TimelineBlock[]>(() => shuffleBlocks(TIMELINE_CHALLENGES[0].blocks));
  const [g2Checked, setG2Checked] = useState(false);
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  const switchMission = (idx: number) => {
    setG2MissionIdx(idx);
    setG2Order(shuffleBlocks(TIMELINE_CHALLENGES[idx].blocks));
    setG2Checked(false);
  };

  const moveBlock = (from: number, to: number) => {
    if (to < 0 || to >= g2Order.length) return;
    const next = [...g2Order];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setG2Order(next);
    setG2Checked(false);
  };

  const g2CorrectSlots = g2Order.filter((item, idx) => item.correctOrder === idx + 1).length;
  const g2AccuracyPct = Math.round((g2CorrectSlots / g2Order.length) * 100);

  const handleCheckGame2 = () => {
    setG2Checked(true);
    onSaveGame2Accuracy(g2AccuracyPct);
  };

  /* ---------------- CASE STUDY SPEECH-TO-TEXT ---------------- */
  const [listeningCaseId, setListeningCaseId] = useState<string | null>(null);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  const handleDictate = (caseId: string) => {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (!SpeechRec) {
      setSpeechNotice('Browser saat ini belum mendukung dikte suara otomatis. Silakan ketik jawaban langsung di kotak teks.');
      return;
    }

    try {
      const recognition = new SpeechRec() as {
        lang: string;
        interimResults: boolean;
        onresult: (ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
      recognition.lang = 'id-ID';
      recognition.interimResults = false;
      setListeningCaseId(caseId);
      setSpeechNotice('Mendengarkan suara (Bahasa Indonesia)… silakan ucapkan rancangan shot list kamu.');

      recognition.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript || '';
        if (transcript) {
          const prev = progress.caseStudyResponses[caseId] || '';
          const combined = prev ? `${prev}\n${transcript}` : transcript;
          onUpdateCaseStudy(caseId, combined);
        }
      };
      recognition.onerror = () => {
        setSpeechNotice('Dikte suara dihentikan atau izin mikrofon belum diberikan.');
        setListeningCaseId(null);
      };
      recognition.onend = () => {
        setListeningCaseId(null);
      };
      recognition.start();
    } catch {
      setSpeechNotice('Gagal memulai dikte suara. Gunakan keyboard untuk mengisi jawaban.');
      setListeningCaseId(null);
    }
  };

  const downloadCaseStudies = () => {
    const lines = [
      'LEMBAR JAWABAN STUDI KASUS HOTS — SINEMATIK PSPT SMK',
      `Nama Murid: ${progress.studentName || '(Belum diisi)'}`,
      `Kelas: ${progress.studentClass || '(Belum diisi)'}`,
      `Tanggal: ${new Date().toLocaleDateString('id-ID')}`,
      '====================================================',
      '',
      ...CASE_STUDIES.flatMap((cs) => [
        cs.title,
        `Format: ${cs.format} (${cs.duration})`,
        'Jawaban Murid:',
        progress.caseStudyResponses[cs.id]?.trim() || '(Belum diisi)',
        '',
        '----------------------------------------------------',
        '',
      ]),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Studi_Kasus_Sinematik_${(progress.studentName || 'Murid').replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const tabs: { id: EvalTab; label: string; icon: React.ReactNode }[] = [
    { id: 'quiz', label: 'Kuis 15 Soal', icon: <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> },
    { id: 'game1', label: 'Game: Sutradara Cepat', icon: <Gamepad2 className="h-4 w-4" aria-hidden="true" /> },
    { id: 'game2', label: 'Game: Susun Timeline', icon: <ListOrdered className="h-4 w-4" aria-hidden="true" /> },
    { id: 'casestudy', label: 'Studi Kasus HOTS', icon: <FileText className="h-4 w-4" aria-hidden="true" /> },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            Evaluasi, Games & Studi Kasus HOTS
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Uji pemahaman dengan umpan balik langsung, permainan interaktif tanpa batas waktu opsional, dan praktik studi kasus industri.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleTimerOff}
          aria-pressed={settings.timerOff}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition-colors ${
            settings.timerOff
              ? 'border-emerald-500 bg-emerald-600 text-white'
              : 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
          }`}
        >
          <TimerOff className="h-4 w-4" aria-hidden="true" />
          <span>{settings.timerOff ? 'Mode Tanpa Timer: AKTIF' : 'Matikan Timer (Santai)'}</span>
        </button>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih Aktivitas Evaluasi">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                active
                  ? 'border-amber-500 bg-amber-500 text-slate-950'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ================= TAB 1: QUIZ 15 SOAL ================= */}
      {activeTab === 'quiz' && (
        <div className="space-y-6" role="tabpanel" aria-label="Kuis Pilihan Ganda 15 Soal">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter soal berdasarkan bab">
              {[
                { id: 'all', label: 'Semua (15 Soal)' },
                { id: 'bab1', label: 'Bab 1 (5 Soal)' },
                { id: 'bab2', label: 'Bab 2 (5 Soal)' },
                { id: 'bab3', label: 'Bab 3 (5 Soal)' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setChapterFilter(f.id as 'all' | ChapterId)}
                  aria-pressed={chapterFilter === f.id}
                  className={`min-h-[44px] rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                    chapterFilter === f.id
                      ? 'border-sky-500 bg-sky-600 text-white'
                      : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono-tabular text-sm font-semibold text-slate-700 dark:text-slate-300">
                Terjawab: {Object.keys(progress.quizAnswers).length}/{QUIZ_QUESTIONS.length}
              </span>
              <button
                type="button"
                onClick={onResetQuiz}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ulangi Kuis</span>
              </button>
            </div>
          </div>

          {/* Score Summary Card if Submitted */}
          {progress.quizSubmitted && (
            <section
              aria-live="polite"
              className="surface-card rounded-2xl border border-amber-500/60 bg-amber-500/10 p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-amber-700 dark:text-amber-300">HASIL EVALUASI KUIS</p>
                  <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
                    Skor Akhir: <span className="font-mono-tabular">{totalScorePct} / 100</span> ({totalCorrect} Benar dari 15 Soal)
                  </h2>
                </div>
                <Award className="h-10 w-10 text-amber-500" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {(['bab1', 'bab2', 'bab3'] as ChapterId[]).map((ch, idx) => {
                  const data = chapterScores[ch];
                  const needReview = data.pct < 80;
                  return (
                    <div
                      key={ch}
                      className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Bab {idx + 1}</p>
                      <p className="font-mono-tabular text-lg font-bold text-slate-900 dark:text-white">
                        {data.correct}/{data.total} Benar ({data.pct}%)
                      </p>
                      <p className={`mt-1 text-xs font-semibold ${needReview ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                        {needReview ? 'Disarankan mengulang materi bab ini' : 'Penguasaan sangat baik'}
                      </p>
                      {needReview && (
                        <button
                          type="button"
                          onClick={() => onJumpToChapter(ch)}
                          className="mt-2 text-xs font-bold text-sky-600 hover:underline dark:text-sky-400"
                        >
                          Buka Materi Bab {idx + 1} →
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Question List */}
          <div className="space-y-5">
            {filteredQuestions.map((q, idx) => {
              const chosen = progress.quizAnswers[q.id];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === q.correctIndex;

              return (
                <article
                  key={q.id}
                  className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                      Soal {idx + 1} · {q.chapter.toUpperCase()} · {q.bloomLevel}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        speakText(
                          `Soal ${idx + 1}. ${q.question}. Pilihan A: ${q.options[0]}. Pilihan B: ${q.options[1]}. Pilihan C: ${q.options[2]}. Pilihan D: ${q.options[3]}.`,
                          `Soal Kuis ${idx + 1}`
                        )
                      }
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Volume2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
                      <span>Bacakan Soal</span>
                    </button>
                  </div>

                  <h3 className="mt-2 font-display text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                    {q.question}
                  </h3>

                  <div className="mt-4 grid grid-cols-1 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const selected = chosen === optIdx;
                      const letter = ['A', 'B', 'C', 'D'][optIdx];
                      let stateStyle =
                        'border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800';
                      if (isAnswered) {
                        if (optIdx === q.correctIndex) {
                          stateStyle = 'border-emerald-500 bg-emerald-500/15 text-emerald-950 dark:text-emerald-200 font-semibold';
                        } else if (selected) {
                          stateStyle = 'border-rose-500 bg-rose-500/15 text-rose-950 dark:text-rose-200';
                        }
                      }

                      return (
                        <button
                          key={letter}
                          type="button"
                          onClick={() => onSelectQuizAnswer(q.id, optIdx)}
                          aria-pressed={selected}
                          className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${stateStyle}`}
                        >
                          <span className="font-mono-tabular font-bold shrink-0">{letter}.</span>
                          <span className="flex-1">{opt}</span>
                          {isAnswered && optIdx === q.correctIndex && (
                            <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" aria-label="Jawaban Benar" />
                          )}
                          {isAnswered && selected && optIdx !== q.correctIndex && (
                            <XCircle className="h-5 w-5 text-rose-500 shrink-0" aria-label="Jawaban Kurang Tepat" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Instant Feedback */}
                  {isAnswered && (
                    <div
                      role="status"
                      className={`mt-4 rounded-xl border p-4 text-sm ${
                        isCorrect
                          ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-950 dark:text-emerald-200'
                          : 'border-rose-500/50 bg-rose-500/10 text-rose-950 dark:text-rose-200'
                      }`}
                    >
                      <p className="font-bold flex items-center gap-2">
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                            <span>Jawaban Benar!</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4 text-rose-500" aria-hidden="true" />
                            <span>Kurang Tepat — Jawaban benar: {['A', 'B', 'C', 'D'][q.correctIndex]}</span>
                          </>
                        )}
                      </p>
                      <p className="mt-1 leading-relaxed">{isCorrect ? q.explanationCorrect : q.explanationWrong}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onSubmitQuiz}
              className="min-h-[48px] rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400"
            >
              Hitung & Simpan Nilai Kuis Akhir
            </button>
          </div>
        </div>
      )}

      {/* ================= TAB 2: MINI-GAME 1 (SUTRADARA CEPAT) ================= */}
      {activeTab === 'game1' && (
        <div className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-6" role="tabpanel">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                Mini-Game 1: Sutradara Cepat — Tebak Shot, Angle & Movement
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Baca skenario adegan dan pilih kombinasi 3 keputusan sutradara paling tepat (+10 poin per pilihan benar).
              </p>
            </div>
            <div className="flex items-center gap-4 font-mono-tabular text-sm font-bold">
              <span className="text-amber-600 dark:text-amber-400">Skor: {g1Score}</span>
              <span className="text-sky-600 dark:text-sky-400">
                {settings.timerOff ? 'Tanpa Batas Waktu' : `Waktu: ${g1TimeLeft}d`}
              </span>
            </div>
          </div>

          {g1Finished ? (
            <div className="rounded-xl border border-amber-500/50 bg-amber-500/10 p-6 text-center space-y-4">
              <Award className="mx-auto h-12 w-12 text-amber-500" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
                Produksi Selesai! Total Skor: <span className="font-mono-tabular">{g1Score} / {DIRECTOR_GAME_SCENARIOS.length * 30}</span>
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                Skor tertinggi kamu otomatis tersimpan di Laporan Hasil Belajar.
              </p>
              <button
                type="button"
                onClick={handleRestartGame1}
                className="min-h-[44px] rounded-xl bg-amber-500 px-6 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400"
              >
                Main Lagi
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* SVG Visual Scenario Stage */}
              <div className="lg:col-span-5 space-y-3">
                <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-950">
                  <svg
                    viewBox="0 0 400 240"
                    role="img"
                    aria-label={`Ilustrasi adegan ${currentScenario.title}: ${currentScenario.sceneDescription}`}
                    className="block w-full h-auto"
                  >
                    <rect
                      width="400"
                      height="240"
                      fill={
                        currentScenario.visualMood === 'tension'
                          ? '#1e1b4b'
                          : currentScenario.visualMood === 'heroic'
                          ? '#172554'
                          : currentScenario.visualMood === 'chaos'
                          ? '#3f1d28'
                          : '#0f172a'
                      }
                    />
                    <circle
                      cx="200"
                      cy="100"
                      r="75"
                      fill={currentScenario.visualMood === 'heroic' ? '#fbbf24' : '#38bdf8'}
                      fillOpacity="0.16"
                    />
                    <g transform={currentScenario.visualMood === 'tension' ? 'rotate(-7 200 120)' : undefined}>
                      <rect x="60" y="185" width="280" height="8" rx="4" fill="#334155" />
                      <circle cx="200" cy="95" r="24" fill="#f3c6a5" />
                      <path d="M168,125 Q200,115 232,125 L226,185 L174,185 Z" fill="#0284c7" />
                    </g>
                    <rect x="14" y="14" width="150" height="24" rx="4" fill="#000000" fillOpacity="0.7" />
                    <text x="24" y="30" fill="#facc15" fontSize="11" fontFamily="monospace" fontWeight="bold">
                      ADEGAN {g1Index + 1}/{DIRECTOR_GAME_SCENARIOS.length}
                    </text>
                  </svg>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                      {currentScenario.genre}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        speakText(`${currentScenario.title}. ${currentScenario.sceneDescription}`, currentScenario.title)
                      }
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold dark:border-slate-700"
                    >
                      <Volume2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
                      <span>Bacakan Skenario</span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    {currentScenario.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {currentScenario.sceneDescription}
                  </p>
                </div>
              </div>

              {/* 3 Selector Groups */}
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <p className="mb-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">1. Pilih Tipe Shot:</p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {currentScenario.shotOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        disabled={g1Checked}
                        onClick={() => setG1Shot(opt)}
                        aria-pressed={g1Shot === opt}
                        className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                          g1Checked && opt === currentScenario.correctShot
                            ? 'border-emerald-500 bg-emerald-500/20 text-emerald-900 dark:text-emerald-200'
                            : g1Shot === opt
                            ? 'border-amber-500 bg-amber-500 text-slate-950'
                            : 'border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">2. Pilih Camera Angle:</p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {currentScenario.angleOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        disabled={g1Checked}
                        onClick={() => setG1Angle(opt)}
                        aria-pressed={g1Angle === opt}
                        className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                          g1Checked && opt === currentScenario.correctAngle
                            ? 'border-emerald-500 bg-emerald-500/20 text-emerald-900 dark:text-emerald-200'
                            : g1Angle === opt
                            ? 'border-amber-500 bg-amber-500 text-slate-950'
                            : 'border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">3. Pilih Camera Movement:</p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {currentScenario.movementOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        disabled={g1Checked}
                        onClick={() => setG1Move(opt)}
                        aria-pressed={g1Move === opt}
                        className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                          g1Checked && opt === currentScenario.correctMovement
                            ? 'border-emerald-500 bg-emerald-500/20 text-emerald-900 dark:text-emerald-200'
                            : g1Move === opt
                            ? 'border-amber-500 bg-amber-500 text-slate-950'
                            : 'border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {g1Checked ? (
                  <div role="status" className="rounded-xl border border-sky-500/40 bg-sky-500/10 p-4 text-sm space-y-2">
                    <p className="font-bold text-slate-950 dark:text-white">
                      Kombinasi Sutradara: {currentScenario.correctShot} + {currentScenario.correctAngle} +{' '}
                      {currentScenario.correctMovement}
                    </p>
                    <p className="text-slate-700 dark:text-slate-300">{currentScenario.explanation}</p>
                    <button
                      type="button"
                      onClick={handleNextGame1}
                      className="mt-2 min-h-[44px] rounded-xl bg-amber-500 px-5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400"
                    >
                      {g1Index + 1 >= DIRECTOR_GAME_SCENARIOS.length ? 'Lihat Hasil Akhir' : 'Adegan Berikutnya →'}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={!g1Shot || !g1Angle || !g1Move}
                    onClick={handleCheckGame1}
                    className="min-h-[44px] rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-sky-500 disabled:opacity-45"
                  >
                    Kunci Pilihan & Cek Jawaban
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 3: MINI-GAME 2 (SUSUN TIMELINE) ================= */}
      {activeTab === 'game2' && (
        <div className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-6" role="tabpanel">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                Mini-Game 2: Susun Timeline Sinematik
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Susun klip dengan menyeret (drag-and-drop) ATAU gunakan tombol Naik / Turun yang ramah keyboard & motorik.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {TIMELINE_CHALLENGES.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => switchMission(idx)}
                  aria-pressed={g2MissionIdx === idx}
                  className={`min-h-[44px] rounded-lg border px-3 py-1.5 text-xs font-bold ${
                    g2MissionIdx === idx
                      ? 'border-amber-500 bg-amber-500 text-slate-950'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  Misi {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{currentMission.title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{currentMission.instruction}</p>
          </div>

          <ol className="space-y-2.5" aria-label="Daftar blok timeline yang dapat diurutkan">
            {g2Order.map((block, idx) => {
              const slotCorrect = g2Checked && block.correctOrder === idx + 1;
              const slotWrong = g2Checked && block.correctOrder !== idx + 1;
              return (
                <li
                  key={block.id}
                  draggable
                  onDragStart={() => setDragIdx(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (dragIdx !== null && dragIdx !== idx) {
                      moveBlock(dragIdx, idx);
                    }
                    setDragIdx(null);
                  }}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors ${
                    slotCorrect
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : slotWrong
                      ? 'border-rose-500 bg-rose-500/10'
                      : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono-tabular mt-0.5 flex h-7 w-7 items-center justify-center rounded-lg bg-slate-200 text-xs font-bold text-slate-900 dark:bg-slate-800 dark:text-white shrink-0">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{block.label}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{block.description}</p>
                      {g2Checked && (
                        <p className={`mt-1 text-xs font-semibold ${slotCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                          {slotCorrect ? '✓ Posisi Tepat' : `✕ Posisi seharusnya di urutan ke-${block.correctOrder}`}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Accessible Up/Down Move Buttons */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveBlock(idx, idx - 1)}
                      aria-label={`Pindahkan ${block.label} ke atas`}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 disabled:opacity-35 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    >
                      <ArrowUp className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === g2Order.length - 1}
                      onClick={() => moveBlock(idx, idx + 1)}
                      aria-label={`Pindahkan ${block.label} ke bawah`}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 disabled:opacity-35 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    >
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCheckGame2}
                className="min-h-[44px] rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400"
              >
                Periksa Urutan Timeline
              </button>
              <button
                type="button"
                onClick={() => {
                  setG2Order(shuffleBlocks(currentMission.blocks));
                  setG2Checked(false);
                }}
                className="min-h-[44px] rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-200"
              >
                Acak Ulang
              </button>
            </div>

            {g2Checked && (
              <p role="status" className="font-mono-tabular text-sm font-bold text-slate-900 dark:text-amber-400">
                Ketepatan: {g2CorrectSlots}/{g2Order.length} blok ({g2AccuracyPct}%)
              </p>
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 4: STUDI KASUS HOTS ================= */}
      {activeTab === 'casestudy' && (
        <div className="space-y-6" role="tabpanel">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                Latihan Praktik & Studi Kasus Industri (HOTS)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Rancang shot list dan strategi produksi dari 3 skenario nyata. Kamu bisa mengetik atau memakai Dikte Suara.
              </p>
            </div>
            <button
              type="button"
              onClick={downloadCaseStudies}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-bold text-white hover:bg-sky-500"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Unduh Jawaban (.txt)</span>
            </button>
          </div>

          {speechNotice && (
            <div role="status" className="rounded-xl border border-sky-500/40 bg-sky-500/10 p-3 text-xs font-medium text-sky-900 dark:text-sky-200">
              {speechNotice}
            </div>
          )}

          <div className="space-y-6">
            {CASE_STUDIES.map((cs) => {
              const value = progress.caseStudyResponses[cs.id] || '';
              const isListening = listeningCaseId === cs.id;
              return (
                <article
                  key={cs.id}
                  className="surface-card rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                        {cs.format} · Target Durasi {cs.duration}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white">{cs.title}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(`${cs.title}. ${cs.brief}`, cs.title)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold dark:border-slate-700"
                    >
                      <Volume2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
                      <span>Bacakan Kasus</span>
                    </button>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{cs.brief}</p>

                  <div className="surface-muted rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs space-y-1.5 dark:border-slate-800 dark:bg-slate-950">
                    <p className="font-bold text-slate-900 dark:text-white">Pertanyaan Pemandu:</p>
                    <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-300">
                      {cs.guidingQuestions.map((gq) => (
                        <li key={gq}>{gq}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label htmlFor={`input-${cs.id}`} className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        Rancangan Shot List & Strategi Produksi Kamu:
                      </label>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateCaseStudy(cs.id, value ? `${value}\n\n${cs.sampleScaffold}` : cs.sampleScaffold)}
                          className="min-h-[44px] rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          + Sisipkan Kerangka Jawaban
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDictate(cs.id)}
                          className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold ${
                            isListening
                              ? 'border-rose-500 bg-rose-600 text-white'
                              : 'border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {isListening ? <MicOff className="h-4 w-4" aria-hidden="true" /> : <Mic className="h-4 w-4 text-sky-500" aria-hidden="true" />}
                          <span>{isListening ? 'Mendengarkan…' : 'Dikte Suara (STT)'}</span>
                        </button>
                      </div>
                    </div>

                    <textarea
                      id={`input-${cs.id}`}
                      rows={5}
                      value={value}
                      onChange={(e) => onUpdateCaseStudy(cs.id, e.target.value)}
                      placeholder="Tuliskan rancangan shot berurutan, sudut kamera, pergerakan kamera, tata cahaya, dan teknik editing audio-visualmu di sini…"
                      className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 focus:border-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
