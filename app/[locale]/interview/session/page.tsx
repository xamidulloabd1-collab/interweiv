'use client';

export const dynamic = 'force-dynamic';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { sessionRepo } from '@/lib/storage/repositories';
import { InterviewRoom } from '@/components/interview/InterviewRoom';
import type { InterviewSession } from '@/types';

function SessionInner() {
  const search = useSearchParams();
  const id = search.get('id');
  const [session, setSession] = useState<InterviewSession | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) { setError('Missing session id.'); return; }
    sessionRepo.get(id).then((s) => {
      if (!s) setError('Session not found.');
      else setSession(s);
    });
  }, [id]);

  if (error) return <p className="rounded-lg border border-danger/20 bg-danger/5 p-4 text-sm text-danger">{error}</p>;
  if (!session) return <p className="text-sm text-text-secondary">Loading…</p>;
  return <InterviewRoom session={session} />;
}

export default function SessionPage() {
  return (
    <Suspense fallback={<p className="text-sm text-text-secondary">Loading…</p>}>
      <SessionInner />
    </Suspense>
  );
}
