import { getTranslations } from 'next-intl/server';
import { InterviewSetupForm } from '@/components/interview/InterviewSetupForm';

export default async function InterviewSetupPage() {
  const t = await getTranslations('setup');
  return (
    <section className="space-y-6">
      <h1>{t('title')}</h1>
      <InterviewSetupForm />
    </section>
  );
}
