import type { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales, type AppLocale } from '@/lib/i18n/config';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { LocaleProvider } from '@/components/providers/LocaleProvider';
import { Header } from '@/components/layout/Header';
import { MobileNav } from '@/components/layout/MobileNav';
import { Toaster } from 'sonner';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;
  if (!locales.some((supportedLocale) => supportedLocale === locale)) notFound();
  const appLocale = locale as AppLocale;
  setRequestLocale(locale);
  const messages = await getMessages();
  const app = await getTranslations('app');

  return (
    <ThemeProvider>
      <NextIntlClientProvider locale={appLocale} messages={messages}>
        <LocaleProvider locale={appLocale}>
          <a
            href="#main-content"
            className="sr-only z-50 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white focus:fixed focus:left-4 focus:top-4 focus:not-sr-only"
          >
            {app('skipToContent')}
          </a>
          <Header locale={appLocale} />
          <main
            id="main-content"
            tabIndex={-1}
            className="mx-auto min-h-[calc(100vh-72px)] max-w-7xl px-4 pb-24 pt-8 md:pb-8"
          >
            {children}
          </main>
          <MobileNav />
          <Toaster richColors position="top-center" />
        </LocaleProvider>
      </NextIntlClientProvider>
    </ThemeProvider>
  );
}
