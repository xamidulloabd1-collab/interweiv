'use client';

import { useEffect, type ReactNode } from 'react';
import type { AppLocale } from '@/lib/i18n/config';

const STORAGE_KEY = 'interviewai.locale';

export function LocaleProvider({ locale, children }: { locale: AppLocale; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    try { localStorage.setItem(STORAGE_KEY, locale); } catch {}
  }, [locale]);
  return <>{children}</>;
}
