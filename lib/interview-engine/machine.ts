import type { InterviewConfiguration, InterviewQuestion, InterviewSession } from '@/types';

export function pickQuestions(bank: InterviewQuestion[], config: InterviewConfiguration): InterviewQuestion[] {
  const pool = bank.filter((q) => {
    if (config.categories.length && !config.categories.includes(q.category)) return false;
    return true;
  });
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, config.questionCount);
}

export function createSession(id: string, config: InterviewConfiguration, questions: InterviewQuestion[]): InterviewSession {
  const now = Date.now();
  return {
    id,
    createdAt: now,
    updatedAt: now,
    config,
    state: 'in_progress',
    currentIndex: 0,
    startedAt: now,
    remainingMs: config.durationMinutes * 60_000,
    questionIds: questions.map((q) => q.id),
    answers: {}
  };
}

export function computeRemaining(session: InterviewSession): number {
  if (session.state === 'completed' || session.state === 'cancelled') return 0;
  if (!session.startedAt) return session.remainingMs;
  if (session.state === 'paused') return session.remainingMs;
  const elapsed = Date.now() - session.startedAt;
  return Math.max(0, session.remainingMs - elapsed);
}
