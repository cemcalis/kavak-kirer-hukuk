import 'server-only';

import en from './messages/en-content.json';
import de from './messages/de-content.json';
import ru from './messages/ru-content.json';
import ar from './messages/ar-content.json';
import type { Locale } from './locale';

const translations: Partial<Record<Locale, Record<string, string>>> = { en, de, ru, ar };
export const translateContent = (locale: Locale) => (text: string) => translations[locale]?.[text] ?? text;
