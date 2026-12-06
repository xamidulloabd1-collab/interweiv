import Image from 'next/image';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import type { AppLocale } from '@/lib/i18n/config';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

export async function Header({ locale }: { locale: AppLocale }) {
  const t = await getTranslations('nav');
  const app = await getTranslations('app');

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-5 lg:px-8">
        <Link
          href={`/${locale}`}
          className="flex shrink-0 items-center gap-2.5 rounded-lg"
          aria-label={app('name')}
        >
          <Image src="/logo.svg" alt="" width={34} height={34} priority />
          <span className="hidden text-[17px] font-semibold tracking-[-0.04em] sm:inline">{app('name')}</span>
        </Link>

        <nav aria-label={t('primaryNavigation')} className="hidden items-center gap-8 md:flex">
          <Link
            href={`/${locale}/dashboard`}
            className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            {t('dashboard')}
          </Link>
          <Link
            href={`/${locale}/interview/setup`}
            className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            {t('interview')}
          </Link>
          <Link
            href={`/${locale}/pricing`}
            className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            {t('pricing')}
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <LanguageSwitcher current={locale} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
