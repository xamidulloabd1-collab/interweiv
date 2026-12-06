import { getRequestConfig } from 'next-intl/server';

export const locales = ['uz', 'ru', 'en'] as const;
export type AppLocale = (typeof locales)[number];
export const defaultLocale: AppLocale = 'uz';

export default getRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = await requestLocale;
  const locale = locales.find((supportedLocale) => supportedLocale === requestedLocale) ?? defaultLocale;

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default
  };
});
