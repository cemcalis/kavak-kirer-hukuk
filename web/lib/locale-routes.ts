import { notFound } from 'next/navigation';
import { isLocale, languages, localizedPath, translate, type Locale } from './locale';

export type LocaleParams = { params: Promise<{ locale: string }> };

export async function resolveLocale(params: LocaleParams['params']): Promise<Locale> {
  const { locale } = await params;
  if (locale === 'tr' || !isLocale(locale)) notFound();
  return locale;
}

export function localizedMetadata(locale: Locale, title: string, path: string) {
  return {
    title: translate(locale)(title),
    alternates: { languages: Object.fromEntries(languages.map(language => [language.id, localizedPath(language.id, path)])) },
  };
}
