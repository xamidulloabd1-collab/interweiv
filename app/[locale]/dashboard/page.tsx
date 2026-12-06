'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { sessionRepo } from '@/lib/storage/repositories';
import type { InterviewSession } from '@/types';

export default function DashboardPage() {
  const t = useTranslations('dashboard');
  const tn = useTranslations('nav');
  const params = useParams<{ locale: string }>();
  const locale = params.locale;
  const [sessions, setSessions] = useState<InterviewSession[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    sessionRepo.list().then((list) => {
      if (!cancelled) setSessions(list);
    });
    return () => { cancelled = true; };
  }, []);

  if (sessions === null) return <p className="text-sm text-text-secondary">Loading…</p>;

  const completed = sessions.filter((s) => s.state === 'completed');
  const answered = completed.reduce(
    (acc, s) => acc + Object.values(s.answers).filter((a) => a.state === 'answered').length,
    0
  );
  const scores = completed.map((s) => s.score).filter((x): x is number => typeof x === 'number');
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;

  return (
    <div className="space-y-8">
      <h1>{t('welcome')}</h1>
      {sessions.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-surface p-5 text-center">
          <p className="mb-4 text-text-secondary">{t('noData')}</p>
          <Link href={`/${locale}/interview/setup`} className="inline-flex min-h-10 items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover">
            {tn('interview')}
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat label={t('completedInterviews')} value={String(completed.length)} />
          <Stat label={t('questionsAnswered')} value={String(answered)} />
          <Stat label={t('averageScore')} value={avg === null ? '—' : `${avg}%`} />
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <p className="text-sm text-text-muted">{label}</p>
      <p className="mt-2 font-mono text-2xl font-semibold text-text-primary">{value}</p>
    </div>
  );
}
