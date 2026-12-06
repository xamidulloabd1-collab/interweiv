import Link from 'next/link';
import {
  ArrowDown,
  ArrowRight,
  BookOpenCheck,
  Check,
  MessageSquareText,
  Target,
  Video
} from 'lucide-react';
import { getTranslations } from 'next-intl/server';

export default async function LandingPage({
  params
}: {
  params: { locale: string };
}) {
  const { locale } = params;
  const t = await getTranslations('landing');
  const app = await getTranslations('app');
  const nav = await getTranslations('nav');

  const features = [
    { key: 'practice', icon: Video },
    { key: 'questionBank', icon: BookOpenCheck },
    { key: 'feedback', icon: Target }
  ] as const;
  const steps = ['one', 'two', 'three'] as const;
  const faqs = ['local', 'analysis', 'languages'] as const;

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_68%_22%,rgba(99,102,241,0.10),transparent_38%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-text-secondary">
              <MessageSquareText aria-hidden="true" size={14} />
              {t('eyebrow')}
            </p>
            <h1 className="max-w-[13ch] text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              {t('headline')}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
              {t('subhead')}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/${locale}/interview/setup`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                {t('ctaPrimary')}
                <ArrowRight aria-hidden="true" size={17} />
              </Link>
              <Link
                href={`/${locale}/dashboard`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-2"
              >
                {t('ctaSecondary')}
                <ArrowDown aria-hidden="true" size={16} />
              </Link>
            </div>
            <p className="mt-5 text-xs leading-5 text-text-muted">{t('privacyNote')}</p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-2 text-secondary">
                    <MessageSquareText aria-hidden="true" size={18} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{t('previewTitle')}</p>
                    <p className="mt-0.5 text-xs text-text-muted">{t('previewSubtitle')}</p>
                  </div>
                </div>
                <span className="rounded-full bg-success/10 px-2.5 py-1 text-[11px] font-medium text-success">
                  {t('previewStatus')}
                </span>
              </div>
              <div className="space-y-5 p-5">
                <div className="rounded-xl bg-surface-2 p-4">
                  <div className="mb-3 flex items-center gap-2 text-xs font-medium text-text-secondary">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-white">
                      <MessageSquareText aria-hidden="true" size={12} />
                    </span>
                    {t('previewInterviewer')}
                  </div>
                  <p className="text-sm leading-6">{t('previewQuestion')}</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-[10px] font-semibold text-text-muted">
                    {t('previewYou')}
                  </span>
                  <div className="flex-1 rounded-xl border border-border px-4 py-3">
                    <p className="text-sm leading-6 text-text-secondary">{t('previewAnswer')}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                      <span className="text-xs text-text-muted">{t('previewDraft')}</span>
                      <span className="flex items-center gap-1.5 text-xs font-medium text-success">
                        <Check aria-hidden="true" size={14} />
                        {t('previewSaved')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-t border-border bg-surface-2/50 px-5 py-3.5">
                <p className="text-xs leading-5 text-text-secondary">{t('previewFootnote')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-5 py-16 md:py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-text-secondary">{t('featuresEyebrow')}</p>
          <h2 className="mt-3">
            {t('featuresTitle')}
          </h2>
          <p className="mt-4 text-base leading-7 text-text-secondary">{t('featuresDescription')}</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {features.map(({ key, icon: Icon }) => (
            <article
              key={key}
              className="rounded-xl border border-border bg-surface p-5 transition-colors hover:border-secondary/30"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-surface-2 text-secondary">
                <Icon aria-hidden="true" size={21} />
              </span>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">{t(`features.${key}.title`)}</h3>
              <p className="mt-2 text-sm leading-6 text-text-secondary">
                {t(`features.${key}.description`)}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="border-y border-border bg-surface-2/45">
        <div className="mx-auto max-w-7xl px-5 py-16 md:py-24 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-text-secondary">{t('stepsEyebrow')}</p>
            <h2 className="mt-3">
              {t('stepsTitle')}
            </h2>
            <p className="mt-4 text-base leading-7 text-text-secondary">{t('stepsDescription')}</p>
          </div>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step} className="relative">
                <span                 className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-sm font-semibold text-text-secondary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 text-base font-semibold">{t(`steps.${step}.title`)}</h3>
                <p className="mt-2 text-sm leading-6 text-text-secondary">
                  {t(`steps.${step}.description`)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-4xl px-5 py-16 md:py-24">
        <div className="text-center">
          <p className="text-sm font-semibold text-text-secondary">{t('faqEyebrow')}</p>
          <h2 className="mt-3">{t('faqTitle')}</h2>
        </div>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {faqs.map((faq) => (
            <details key={faq} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg text-left text-sm font-semibold text-text-primary [&::-webkit-details-marker]:hidden">
                {t(`faq.${faq}.question`)}
                <span aria-hidden="true" className="text-xl font-normal text-text-muted transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-3xl pt-3 text-sm leading-6 text-text-secondary">
                {t(`faq.${faq}.answer`)}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-5 pb-16 md:pb-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-xl border border-border bg-surface p-5 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2>{t('closingTitle')}</h2>
            <p className="mt-3 text-sm leading-6 text-text-secondary">{t('closingDescription')}</p>
          </div>
          <Link
            href={`/${locale}/interview/setup`}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            {t('ctaPrimary')}
            <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <Link href={`/${locale}`} className="text-sm font-semibold tracking-tight">
              {app('name')}
            </Link>
            <p className="mt-1.5 max-w-md text-xs leading-5 text-text-secondary">{app('tagline')}</p>
          </div>
          <nav aria-label={nav('footerNavigation')} className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link className="text-text-secondary transition-colors hover:text-text-primary" href={`/${locale}/dashboard`}>
              {nav('dashboard')}
            </Link>
            <Link className="text-text-secondary transition-colors hover:text-text-primary" href={`/${locale}/interview/setup`}>
              {nav('interview')}
            </Link>
            <Link className="text-text-secondary transition-colors hover:text-text-primary" href={`/${locale}/pricing`}>
              {nav('pricing')}
            </Link>
          </nav>
          <p className="text-xs text-text-muted">{t('footerNote')}</p>
        </div>
      </footer>
    </>
  );
}
