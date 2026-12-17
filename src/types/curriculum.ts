export type NavPage = 'home' | 'modules' | 'evaluation' | 'rubric' | 'report';
export type ChapterId = 'bab1' | 'bab2' | 'bab3';
export type ThemeContrastMode = 'dark' | 'light' | 'hc-dark' | 'hc-light';
export type TextScale = 'sm' | 'md' | 'lg' | 'xl';

export interface AccessibilitySettings {
  theme: ThemeContrastMode;
  textScale: TextScale;
  dyslexiaFont: boolean;
  focusMode: boolean;
  timerOff: boolean;
  speechRate: number;
  captionsEnabled: boolean;
}

export interface ShotType {
  id: string;
  code: string;
  name: string;
  category: 'Wide / Lingkungan' | 'Medium / Interaksi' | 'Close / Emosi' | 'Perspektif Khusus';
  framingGuide: string;
  narrativeFunction: string;
  emotionalImpact: string;
  industryExample: string;
  // Viewfinder simulation parameters
  scale: number;
  offsetY: number;
  mode?: 'standard' | 'ots' | 'pov';
}

export interface CameraAngleItem {
  id: string;
  name: string;
  position: string;
  psychologicalEffect: string;
  usageExample: string;
  tiltDeg: number;
  heightPct: number;
}

export interface CameraMovementItem {
  id: string;
  name: string;
  axisOrRig: string;
  visualEffect: string;
  industryTip: string;
  animationType: 'pan' | 'tilt' | 'dolly' | 'zoom' | 'pedestal' | 'handheld' | 'gimbal';
}

export interface ChecklistItem {
  id: string;
  phase: 'Pra-Produksi' | 'Persiapan Alat' | 'Saat Pengambilan Gambar (Produksi)';
  text: string;
  safetyOrQualityNote: string;
}

export interface WorkflowStage {
  id: string;
  stepNumber: number;
  name: string;
  summary: string;
  deliverable: string;
}

export interface EditingCutItem {
  id: string;
  name: string;
  category: 'Kontinuitas & Audio' | 'Transisi Kreatif & Ritme';
  definition: string;
  whenToUse: string;
  exampleScene: string;
  timelinePattern: 'match' | 'jcut' | 'lcut' | 'jump' | 'cutaway' | 'montage';
  ccTranscript: string;
}

export interface AudioLayerItem {
  id: string;
  name: string;
  role: string;
  targetDb: string;
  practicalTip: string;
  ccTranscript: string;
  freqHz: number;
}

export interface QuizQuestion {
  id: string;
  chapter: ChapterId;
  bloomLevel: 'C2 (Memahami)' | 'C3 (Menerapkan)' | 'C4 (Menganalisis)';
  question: string;
  options: string[];
  correctIndex: number;
  explanationCorrect: string;
  explanationWrong: string;
}

export interface DirectorGameScenario {
  id: string;
  title: string;
  genre: string;
  sceneDescription: string;
  visualMood: 'tension' | 'establishing' | 'dialogue' | 'heroic' | 'chaos' | 'discovery';
  correctShot: string;
  correctAngle: string;
  correctMovement: string;
  shotOptions: string[];
  angleOptions: string[];
  movementOptions: string[];
  explanation: string;
}

export interface TimelineBlock {
  id: string;
  label: string;
  description: string;
  correctOrder: number;
}

export interface TimelineChallenge {
  id: string;
  title: string;
  instruction: string;
  blocks: TimelineBlock[];
}

export interface CaseStudyPrompt {
  id: string;
  title: string;
  format: string;
  duration: string;
  brief: string;
  guidingQuestions: string[];
  sampleScaffold: string;
}

export interface RubricCriterion {
  id: 'teknis' | 'komposisi' | 'editing' | 'sikap';
  name: string;
  weight: number; // percentage e.g. 20, 30, 30, 20
  focus: string;
  levels: {
    4: string;
    3: string;
    2: string;
    1: string;
  };
}

export interface StudentProgressState {
  studentName: string;
  studentClass: string;
  completedSections: Record<string, boolean>; // e.g. bab1_teori, bab1_simulasi, bab2_teori, bab2_simulasi, bab2_checklist, bab3_teori, bab3_timeline
  checkedFieldItems: Record<string, boolean>;
  quizAnswers: Record<string, number>;
  quizSubmitted: boolean;
  game1HighScore: number;
  game1Completed: boolean;
  game2BestAccuracy: number;
  game2Completed: boolean;
  caseStudyResponses: Record<string, string>;
  rubricScores: Record<'teknis' | 'komposisi' | 'editing' | 'sikap', 1 | 2 | 3 | 4>;
  rubricNotes: string;
}
