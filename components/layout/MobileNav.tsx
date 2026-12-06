'use client';

import { LayoutDashboard, Play } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function MobileNav() {
  const pathname = usePathname();
  const t = useTranslations('nav');
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length < 2) return null;

  const locale = segments[0];
  if (!locale) return null;

  const onDashboard = segments[1] === 'dashboard';
  const onInterview = segments[1] === 'interview';

  return (
    <nav
      aria-label={t('mobileNavigation')}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="mx-auto flex h-16 max-w-lg items-stretch justify-around px-4">
        <Link
          href={`/${locale}/dashboard`}
          aria-current={onDashboard ? 'page' : undefined}
          className={`flex min-w-24 flex-col items-center justify-center gap-1 rounded-lg text-xs font-medium transition-colors ${
            onDashboard ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          <LayoutDashboard aria-hidden="true" size={19} />
          {t('dashboard')}
        </Link>
        <Link
          href={`/${locale}/interview/setup`}
          aria-current={onInterview ? 'page' : undefined}
          className={`flex min-w-24 flex-col items-center justify-center gap-1 rounded-lg text-xs font-medium transition-colors ${
            onInterview ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          <Play aria-hidden="true" size={19} />
          {t('interview')}
        </Link>
      </div>
    </nav>
  );
}
