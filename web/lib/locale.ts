import en from './messages/en-ui.json';
import de from './messages/de-ui.json';
import ru from './messages/ru-ui.json';
import ar from './messages/ar-ui.json';

export const languages = [
  { id: 'tr', name: 'Türkçe' },
  { id: 'en', name: 'English' },
  { id: 'de', name: 'Deutsch' },
  { id: 'ru', name: 'Русский' },
  { id: 'ar', name: 'العربية' },
] as const;

export type Locale = (typeof languages)[number]['id'];
export const defaultLocale: Locale = 'tr';
const messages: Partial<Record<Locale, Record<string, string>>> = { en, de, ru, ar };

export const translate = (locale: Locale) => (text: string) => messages[locale]?.[text] ?? text;
export const isLocale = (value: string): value is Locale => languages.some(language => language.id === value);

export function localizedPath(locale: Locale, path: string) {
  return locale === defaultLocale ? path : '/' + locale + path;
}

export function countLabel(locale: Locale, count: number, kind: 'questions' | 'areas') {
  const category = new Intl.PluralRules(locale).select(count);
  const labels = {
    tr: kind === 'areas' ? ['faaliyet alanı'] : ['soru'],
    en: kind === 'areas' ? ['practice areas', 'practice area'] : ['questions', 'question'],
    de: kind === 'areas' ? ['Tätigkeitsbereiche', 'Tätigkeitsbereich'] : ['Fragen', 'Frage'],
    ru: kind === 'areas' ? ['направлений', 'направление', 'направления'] : ['вопросов', 'вопрос', 'вопроса'],
    ar: kind === 'areas' ? ['مجال عمل', 'مجال عمل', 'مجالا عمل', 'مجالات عمل'] : ['سؤال', 'سؤال', 'سؤالان', 'أسئلة'],
  };
  const index = category === 'one' ? 1 : category === 'two' ? 2 : category === 'few' ? (locale === 'ar' ? 3 : 2) : 0;
  return new Intl.NumberFormat(locale).format(count) + ' ' + (labels[locale][index] ?? labels[locale][0]);
}
