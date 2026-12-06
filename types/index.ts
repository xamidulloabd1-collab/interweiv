export type Locale = 'uz' | 'ru' | 'en';
export type ExperienceLevel = 'beginner' | 'intern' | 'junior' | 'middle' | 'senior';
export type InterviewType = 'technical' | 'hr' | 'behavioral' | 'coding' | 'mixed' | 'english' | 'custom';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type AnswerMode = 'written' | 'audio' | 'mixed';

export interface InterviewQuestion {
  id: string;
  category: string;
  difficulty: Difficulty;
  estimatedSeconds: number;
  text: { uz: string; ru: string; en: string };
  expectedConcepts: string[];
  exampleAnswer: { uz: string; ru: string; en: string };
  followUp?: string;
}

export interface InterviewConfiguration {
  profession: string;
  experience: ExperienceLevel;
  interviewLanguage: Locale;
  difficulty: Difficulty;
  categories: string[];
  questionCount: 5 | 10 | 15 | 20;
  durationMinutes: 10 | 15 | 30 | 45 | 60;
  answerMode: AnswerMode;
  timerEnabled: boolean;
  type: InterviewType;
}

export interface InterviewAnswer {
  questionId: string;
  text: string;
  audioBlobId?: string;
  durationMs: number;
  state: 'answered' | 'skipped' | 'flagged';
  assessment?: PracticeAssessment;
}

export interface PracticeAssessment {
  mode: 'demo-local';
  score: number;
  matchedConcepts: string[];
  missingConcepts: string[];
  suggestions: string[];
  limitations: string;
}

export type SessionState = 'setup' | 'ready' | 'in_progress' | 'paused' | 'completed' | 'cancelled';

export interface InterviewSession {
  id: string;
  createdAt: number;
  updatedAt: number;
  config: InterviewConfiguration;
  state: SessionState;
  currentIndex: number;
  startedAt?: number;
  endedAt?: number;
  remainingMs: number;
  questionIds: string[];
  answers: Record<string, InterviewAnswer>;
  score?: number;
}

export interface CandidateProfile {
  id: string;
  displayName: string;
  targetProfession: string;
  experience: ExperienceLevel;
  preferredInterviewLanguage: Locale;
  skills: string[];
  goals: string;
  dailyMinutes: number;
  updatedAt: number;
}
