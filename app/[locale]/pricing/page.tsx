import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { getTranslations } from 'next-intl/server';

export default async function PricingPage({
  params
}: {
  params: { locale: string };
}) {
  const { locale } = params;
  const t = await getTranslations('pricing');
  const plans = ['free', 'pro', 'careerPlus'] as const;

  return (
    <div className="mx-auto max-w-5xl py-16 md:py-24">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold text-text-secondary">{t('eyebrow')}</p>
        <h1 className="mt-3">{t('title')}</h1>
        <p className="mt-4 text-base leading-7 text-text-secondary">{t('description')}</p>
      </header>

      <div
        role="note"
        className="mx-auto mt-8 max-w-3xl rounded-xl border border-warning/30 bg-warning/10 px-4 py-3 text-sm leading-6 text-text-primary"
      >
        {t('futureNotice')}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan}
            className="flex flex-col rounded-xl border border-border bg-surface p-5"
          >
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{t(`plans.${plan}.name`)}</h2>
            <p className="mt-2 text-sm leading-6 text-text-secondary">{t(`plans.${plan}.description`)}</p>
            <p className="mt-7 font-mono text-2xl font-semibold tracking-tight text-text-primary">
              {t(`plans.${plan}.price`)}
              {plan !== 'free' && (
                <span className="ml-1 font-sans text-sm font-medium tracking-normal text-text-secondary">
                  {t('perMonth')}
                </span>
              )}
            </p>
            <p className="mt-2 min-h-10 text-xs leading-5 text-text-muted">
              {plan === 'free' ? t('freeNote') : t('proposedLabel')}
            </p>
            <div className="mt-5 border-t border-border pt-5">
              <p className="flex items-start gap-2 text-sm leading-6 text-text-secondary">
                <Check aria-hidden="true" size={16} className="mt-1 shrink-0 text-success" />
                {t(`plans.${plan}.scope`)}
              </p>
            </div>
            <Link
              href={`/${locale}/interview/setup`}
              className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-2"
            >
              {t('practiceCta')}
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-7 text-center text-xs leading-5 text-text-muted">{t('noPayments')}</p>
    </div>
  );
}
