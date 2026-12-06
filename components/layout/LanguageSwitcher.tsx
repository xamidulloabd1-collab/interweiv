'use client';

import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { locales, type AppLocale } from '@/lib/i18n/config';

export function LanguageSwitcher({ current }: { current: AppLocale }) {
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations('nav');

  function switchTo(code: AppLocale) {
    const segments = (pathname ?? '/').split('/').filter(Boolean);
    if (segments.length > 0 && locales.some((locale) => locale === segments[0])) {
      segments[0] = code;
    } else {
      segments.unshift(code);
    }
    router.push('/' + segments.join('/'));
  }

  return (
    <select
      aria-label={t('language')}
      className="h-9 w-[92px] rounded-lg border border-border bg-surface px-2 text-sm text-text-primary transition-colors hover:bg-surface-2 sm:w-auto sm:max-w-[108px]"
      value={current}
      onChange={(event) => {
        const selectedLocale = locales.find((locale) => locale === event.target.value);
        if (selectedLocale) switchTo(selectedLocale);
      }}
    >
      {locales.map((locale) => (
        <option key={locale} value={locale}>{t(`languages.${locale}`)}</option>
      ))}
    </select>
  );
}
