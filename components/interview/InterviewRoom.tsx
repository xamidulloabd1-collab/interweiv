'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { AudioRecorder, type AudioResult } from './AudioRecorder';
import { technicalQuestions } from '@/content/questions/technical';
import { hrQuestions } from '@/content/questions/hr';
import { computeRemaining } from '@/lib/interview-engine/machine';
import { assessAnswer } from '@/lib/assessment-engine/rubric';
import { sessionRepo, audioRepo } from '@/lib/storage/repositories';
import type { InterviewQuestion, InterviewSession, Locale, PracticeAssessment } from '@/types';
import { toast } from 'sonner';

export function InterviewRoom({ session }: { session: InterviewSession }) {
  const t = useTranslations('session');
  const router = useRouter();
  const params = useParams<{ locale: string }>();
  const locale = params.locale as Locale;

  const [state, setState] = useState<InterviewSession>(session);
  const firstId = session.questionIds[session.currentIndex] ?? '';
  const [text, setText] = useState(session.answers[firstId]?.text ?? '');
  const [remaining, setRemaining] = useState<number>(computeRemaining(session));
  const savedRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const allQuestions = useMemo<InterviewQuestion[]>(() => {
    const map = new Map<string, InterviewQuestion>();
    for (const q of [...technicalQuestions, ...hrQuestions]) map.set(q.id, q);
    return session.questionIds.map((id) => map.get(id)).filter((q): q is InterviewQuestion => !!q);
  }, [session.questionIds]);

  const current = allQuestions[state.currentIndex];
  const total = allQuestions.length;

  useEffect(() => {
    if (!state.config.timerEnabled) return;
    const interval = setInterval(() => setRemaining(computeRemaining(state)), 1000);
    return () => clearInterval(interval);
  }, [state]);

  useEffect(() => {
    if (savedRef.current) clearTimeout(savedRef.current);
    savedRef.current = setTimeout(async () => {
      const q = allQuestions[state.currentIndex];
      if (!q) return;
      const next: InterviewSession = {
        ...state,
        updatedAt: Date.now(),
        answers: {
          ...state.answers,
          [q.id]: {
            questionId: q.id,
            text,
            durationMs: state.answers[q.id]?.durationMs ?? 0,
            state: state.answers[q.id]?.state ?? 'answered'
          }
        }
      };
      setState(next);
      await sessionRepo.save(next);
    }, 500);
    return () => { if (savedRef.current) clearTimeout(savedRef.current); };
  }, [text]); // eslint-disable-line react-hooks/exhaustive-deps

  async function onRecorded(r: AudioResult) {
    const q = current;
    if (!q) return;
    const id = crypto.randomUUID();
    await audioRepo.save({
      id,
      sessionId: session.id,
      questionId: q.id,
      blob: r.blob,
      mimeType: r.mimeType,
      durationMs: r.durationMs,
      createdAt: Date.now()
    });
    const next: InterviewSession = {
      ...state,
      updatedAt: Date.now(),
      answers: {
        ...state.answers,
        [q.id]: {
          questionId: q.id,
          text: state.answers[q.id]?.text ?? text,
          audioBlobId: id,
          durationMs: r.durationMs,
          state: 'answered'
        }
      }
    };
    setState(next);
    await sessionRepo.save(next);
    toast.success('Recording saved locally.');
  }

  async function goNext() {
    if (state.currentIndex + 1 >= total) { await finish(); return; }
    const nextIndex = state.currentIndex + 1;
    const nextId = state.questionIds[nextIndex] ?? '';
    const next: InterviewSession = { ...state, currentIndex: nextIndex, updatedAt: Date.now() };
    setState(next);
    await sessionRepo.save(next);
    setText(state.answers[nextId]?.text ?? '');
  }

  async function skip() {
    const q = current;
    if (!q) return;
    const next: InterviewSession = {
      ...state,
      updatedAt: Date.now(),
      answers: {
        ...state.answers,
        [q.id]: {
          questionId: q.id,
          text: state.answers[q.id]?.text ?? '',
          durationMs: 0,
          state: 'skipped'
        }
      }
    };
    setState(next);
    await sessionRepo.save(next);
    await goNext();
  }

  async function finish() {
    const assessments: PracticeAssessment[] = [];
    for (const q of allQuestions) {
      const ans = state.answers[q.id];
      if (ans && ans.state === 'answered' && ans.text.trim()) {
        assessments.push(assessAnswer(q, ans.text));
      }
    }
    const score = assessments.length
      ? Math.round(assessments.reduce((a, b) => a + b.score, 0) / assessments.length)
      : undefined;

    const finalState: InterviewSession = {
      ...state,
      state: 'completed',
      endedAt: Date.now(),
      updatedAt: Date.now(),
      score
    };
    await sessionRepo.save(finalState);
    toast.success('Interview saved locally.');
    router.push(`/${locale}/dashboard`);
  }

  if (!current) return <p>Question data is missing. Please restart the interview.</p>;

  const minutes = Math.floor(remaining / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  return (
    <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(16rem,1fr)]">
      <section className="min-w-0 space-y-4">
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs uppercase tracking-wide text-text-muted">{current.category} · {current.difficulty}</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{current.text[locale]}</h2>
          <p className="mt-3 text-sm text-text-secondary">{t('simulatedInterviewer')}</p>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t('answerPlaceholder')}
          className="min-h-[220px] w-full min-w-0 resize-y rounded-lg border border-border bg-surface p-3 text-sm text-text-primary placeholder:text-text-muted"
        />

        <AudioRecorder onRecorded={onRecorded} />

        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={skip}>{t('skip')}</Button>
          <Button onClick={goNext}>
            {state.currentIndex + 1 >= total ? t('finish') : t('next')}
          </Button>
        </div>
      </section>

      <aside className="min-w-0 space-y-4">
        <div className="rounded-xl border border-border bg-surface p-5 text-sm text-text-secondary">
          <p className="font-medium text-text-primary">{t('questionOf', { current: state.currentIndex + 1, total })}</p>
          {state.config.timerEnabled && (
            <p className="mt-3 font-mono text-lg text-text-primary" role="timer" aria-live="off">
              {t('timeRemaining')}: {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </p>
          )}
          {state.config.timerEnabled && (
            <span className="sr-only" aria-live="polite" aria-atomic="true">
              {minutes > 0 ? t('minutesRemaining', { minutes }) : t('lessThanMinuteRemaining')}
            </span>
          )}
        </div>
      </aside>
    </div>
  );
}
