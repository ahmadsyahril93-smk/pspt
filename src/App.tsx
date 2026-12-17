import React, { useEffect, useState } from 'react';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { TopBar } from './components/TopBar';
import { AccessibilityDrawer } from './components/AccessibilityDrawer';
import { CaptionBar } from './components/CaptionBar';
import { DashboardHome } from './components/DashboardHome';
import { LearningModules } from './components/LearningModules';
import { EvaluationHub } from './components/EvaluationHub';
import { RubricSection } from './components/RubricSection';
import { StudentReport } from './components/StudentReport';
import { ChapterId, NavPage, StudentProgressState } from './types/curriculum';

const PROGRESS_STORAGE_KEY = 'sinematik_progress_v1';

const initialProgress: StudentProgressState = {
  studentName: '',
  studentClass: '',
  completedSections: {},
  checkedFieldItems: {},
  quizAnswers: {},
  quizSubmitted: false,
  game1HighScore: 0,
  game1Completed: false,
  game2BestAccuracy: 0,
  game2Completed: false,
  caseStudyResponses: {},
  rubricScores: {
    teknis: 3,
    komposisi: 3,
    editing: 3,
    sikap: 4,
  },
  rubricNotes: '',
};

function AppShell() {
  const [activePage, setActivePage] = useState<NavPage>('home');
  const [activeChapter, setActiveChapter] = useState<ChapterId>('bab1');
  const [progress, setProgress] = useState<StudentProgressState>(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (saved) {
        return { ...initialProgress, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return initialProgress;
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const handleNavigate = (page: NavPage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartLearning = (chapter?: ChapterId) => {
    if (chapter) setActiveChapter(chapter);
    setActivePage('modules');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSectionComplete = (sectionKey: string) => {
    setProgress((prev) => ({
      ...prev,
      completedSections: {
        ...prev.completedSections,
        [sectionKey]: !prev.completedSections[sectionKey],
      },
    }));
  };

  const handleToggleChecklistItem = (itemId: string) => {
    setProgress((prev) => ({
      ...prev,
      checkedFieldItems: {
        ...prev.checkedFieldItems,
        [itemId]: !prev.checkedFieldItems[itemId],
      },
    }));
  };

  const handleSelectQuizAnswer = (questionId: string, optionIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [questionId]: optionIndex,
      },
    }));
  };

  const handleSubmitQuiz = () => {
    setProgress((prev) => ({ ...prev, quizSubmitted: true }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetQuiz = () => {
    setProgress((prev) => ({ ...prev, quizAnswers: {}, quizSubmitted: false }));
  };

  const handleSaveGame1Score = (score: number) => {
    setProgress((prev) => ({
      ...prev,
      game1Completed: true,
      game1HighScore: Math.max(prev.game1HighScore, score),
    }));
  };

  const handleSaveGame2Accuracy = (accuracy: number) => {
    setProgress((prev) => ({
      ...prev,
      game2Completed: true,
      game2BestAccuracy: Math.max(prev.game2BestAccuracy, accuracy),
    }));
  };

  const handleUpdateCaseStudy = (caseId: string, value: string) => {
    setProgress((prev) => ({
      ...prev,
      caseStudyResponses: {
        ...prev.caseStudyResponses,
        [caseId]: value,
      },
    }));
  };

  const handleChangeRubricScore = (criterionId: 'teknis' | 'komposisi' | 'editing' | 'sikap', score: 1 | 2 | 3 | 4) => {
    setProgress((prev) => ({
      ...prev,
      rubricScores: {
        ...prev.rubricScores,
        [criterionId]: score,
      },
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Skip to Main Content link for Screen Readers & Keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-amber-500 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-slate-950"
      >
        Loncat ke Konten Utama
      </a>

      <TopBar activePage={activePage} onNavigate={handleNavigate} />
      <AccessibilityDrawer />

      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        {activePage === 'home' && (
          <DashboardHome progress={progress} onStartLearning={handleStartLearning} onNavigate={handleNavigate} />
        )}

        {activePage === 'modules' && (
          <LearningModules
            activeChapter={activeChapter}
            onSelectChapter={setActiveChapter}
            progress={progress}
            onToggleSectionComplete={handleToggleSectionComplete}
            onToggleChecklistItem={handleToggleChecklistItem}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'evaluation' && (
          <EvaluationHub
            progress={progress}
            onSelectQuizAnswer={handleSelectQuizAnswer}
            onSubmitQuiz={handleSubmitQuiz}
            onResetQuiz={handleResetQuiz}
            onSaveGame1Score={handleSaveGame1Score}
            onSaveGame2Accuracy={handleSaveGame2Accuracy}
            onUpdateCaseStudy={handleUpdateCaseStudy}
            onJumpToChapter={(ch) => handleStartLearning(ch)}
          />
        )}

        {activePage === 'rubric' && (
          <RubricSection
            progress={progress}
            onChangeRubricScore={handleChangeRubricScore}
            onChangeRubricNotes={(notes) => setProgress((p) => ({ ...p, rubricNotes: notes }))}
          />
        )}

        {activePage === 'report' && (
          <StudentReport
            progress={progress}
            onUpdateStudentInfo={(field, value) => setProgress((p) => ({ ...p, [field]: value }))}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 no-print">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <span>Sinematik: Dari Framing hingga Layar Lebar · Kurikulum Merdeka PSPT SMK</span>
          <span>Desain Inklusif WCAG 2.1 Level AA · Tekan Alt + A untuk Panel Aksesibilitas</span>
        </div>
      </footer>

      <CaptionBar />
    </div>
  );
}

export default function App() {
  return (
    <AccessibilityProvider>
      <AppShell />
    </AccessibilityProvider>
  );
}
