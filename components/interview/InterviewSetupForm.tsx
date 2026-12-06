'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { technicalQuestions } from '@/content/questions/technical';
import { hrQuestions } from '@/content/questions/hr';
import { pickQuestions, createSession } from '@/lib/interview-engine/machine';
import { sessionRepo } from '@/lib/storage/repositories';
import { toast } from 'sonner';
import type { AnswerMode, Difficulty, ExperienceLevel, InterviewConfiguration, InterviewType } from '@/types';

const fieldControlClass =
  'w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary';

export function InterviewSetupForm() {
  const t = useTranslations('setup');
  const te = useTranslations('experience');
  const td = useTranslations('difficulty');
  const tm = useTranslations('answerMode');
  const router = useRouter();
  const params = useParams<{ locale: string }>();
  const locale = params.locale;

  const [type, setType] = useState<InterviewType>('technical');
  const [experience, setExperience] = useState<ExperienceLevel>('junior');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [questionCount, setQuestionCount] = useState<5 | 10 | 15 | 20>(10);
  const [duration, setDuration] = useState<10 | 15 | 30 | 45 | 60>(15);
  const [answerMode, setAnswerMode] = useState<AnswerMode>('written');
  const [timerEnabled, setTimerEnabled] = useState(true);
  const [busy, setBusy] = useState(false);

  async function start() {
    setBusy(true);
    try {
      const bank = type === 'hr' ? hrQuestions : technicalQuestions;
      const config: InterviewConfiguration = {
        profession: type === 'hr' ? 'General HR' : 'Frontend Developer',
        experience,
        interviewLanguage: locale as 'uz' | 'ru' | 'en',
        difficulty,
        categories: [],
        questionCount,
        durationMinutes: duration,
        answerMode,
        timerEnabled,
        type
      };
      const picked = pickQuestions(bank, config);
      if (picked.length === 0) { toast.error('No questions available.'); return; }
      const id = crypto.randomUUID();
      const session = createSession(id, config, picked);
      await sessionRepo.save(session);
      router.push(`/${locale}/interview/session?id=${id}`);
    } catch (err) {
      console.error(err);
      toast.error('Unable to start the interview.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Field label={t('profession')}>
        <select value={type} onChange={(e) => setType(e.target.value as InterviewType)} className={fieldControlClass}>
          <option value="technical">Frontend Developer (Technical)</option>
          <option value="hr">General HR</option>
        </select>
      </Field>
      <Field label={t('experience')}>
        <select value={experience} onChange={(e) => setExperience(e.target.value as ExperienceLevel)} className={fieldControlClass}>
          {(['beginner', 'intern', 'junior', 'middle', 'senior'] as const).map((v) => (<option key={v} value={v}>{te(v)}</option>))}
        </select>
      </Field>
      <Field label={t('difficulty')}>
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty)} className={fieldControlClass}>
          {(['easy', 'medium', 'hard'] as const).map((v) => (<option key={v} value={v}>{td(v)}</option>))}
        </select>
      </Field>
      <Field label={t('questionCount')}>
        <select value={questionCount} onChange={(e) => setQuestionCount(Number(e.target.value) as 5 | 10 | 15 | 20)} className={fieldControlClass}>
          {[5, 10, 15, 20].map((n) => (<option key={n} value={n}>{n}</option>))}
        </select>
      </Field>
      <Field label={t('duration')}>
        <select value={duration} onChange={(e) => setDuration(Number(e.target.value) as 10 | 15 | 30 | 45 | 60)} className={fieldControlClass}>
          {[10, 15, 30, 45, 60].map((n) => (<option key={n} value={n}>{n}</option>))}
        </select>
      </Field>
      <Field label={t('answerMode')}>
        <select value={answerMode} onChange={(e) => setAnswerMode(e.target.value as AnswerMode)} className={fieldControlClass}>
          {(['written', 'audio', 'mixed'] as const).map((v) => (<option key={v} value={v}>{tm(v)}</option>))}
        </select>
      </Field>
      <label className="col-span-full flex items-center gap-2 text-sm text-text-secondary">
        <input className="accent-secondary" type="checkbox" checked={timerEnabled} onChange={(e) => setTimerEnabled(e.target.checked)} />
        {t('timerEnabled')}
      </label>
      <div className="col-span-full">
        <Button onClick={start} disabled={busy}>{busy ? '…' : t('start')}</Button>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex min-w-0 flex-col gap-1.5 text-sm text-text-secondary">
      <span className="font-medium">{label}</span>
      {children}
    </label>
  );
}
