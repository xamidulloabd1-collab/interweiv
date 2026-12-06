'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useTranslations } from 'next-intl';

export interface AudioResult { blob: Blob; mimeType: string; durationMs: number; }

export function AudioRecorder({ onRecorded }: { onRecorded: (r: AudioResult) => void; }) {
  const t = useTranslations('session');
  const [supported, setSupported] = useState(true);
  const [recording, setRecording] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUrl, setLastUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const startRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const ok = !!navigator.mediaDevices?.getUserMedia && typeof window.MediaRecorder !== 'undefined';
    setSupported(ok);
  }, []);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((tr) => tr.stop());
      if (lastUrl) URL.revokeObjectURL(lastUrl);
    };
  }, [lastUrl]);

  async function start() {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const mr = new MediaRecorder(stream);
      mediaRecorderRef.current = mr;
      chunksRef.current = [];
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: mr.mimeType || 'audio/webm' });
        const durationMs = Date.now() - startRef.current;
        const url = URL.createObjectURL(blob);
        if (lastUrl) URL.revokeObjectURL(lastUrl);
        setLastUrl(url);
        onRecorded({ blob, mimeType: blob.type, durationMs });
        streamRef.current?.getTracks().forEach((tr) => tr.stop());
        streamRef.current = null;
      };
      startRef.current = Date.now();
      mr.start();
      setRecording(true);
    } catch (e) {
      console.error(e);
      setError(t('recordingError'));
      streamRef.current?.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
  }

  function stop() {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  }

  if (!supported) return <p className="text-sm text-warning">{t('recordingUnsupported')}</p>;

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        {!recording ? (
          <Button type="button" onClick={start}>{t('recordStart')}</Button>
        ) : (
          <Button type="button" variant="secondary" onClick={stop}>{t('recordStop')}</Button>
        )}
        {lastUrl && <audio controls src={lastUrl} className="h-9" aria-label={t('playback')} />}
      </div>
      {recording && (
        <p className="text-xs font-medium text-danger" aria-live="polite">
          {t('recordingStatus')}
        </p>
      )}
      {error && <p className="text-xs text-danger" role="alert">{error}</p>}
    </div>
  );
}
