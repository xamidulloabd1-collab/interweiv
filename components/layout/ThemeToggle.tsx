'use client';

import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const t = useTranslations('settings');
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-9 w-[92px] sm:w-[104px]" aria-hidden="true" />;

  const current = theme === 'dark' || theme === 'light' ? theme : 'system';

  return (
    <select
      aria-label={t('theme')}
      className="h-9 w-[92px] rounded-lg border border-border bg-surface px-2 text-sm text-text-primary transition-colors hover:bg-surface-2 sm:w-[104px]"
      value={current}
      onChange={(event) => setTheme(event.target.value)}
    >
      <option value="light">{t('themeLight')}</option>
      <option value="dark">{t('themeDark')}</option>
      <option value="system">{t('themeSystem')}</option>
    </select>
  );
}
