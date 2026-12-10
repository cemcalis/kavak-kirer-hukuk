import Link from 'next/link';
import { localizedPath, translate, type Locale } from '../lib/locale';

export function Brand({ locale }: { locale: Locale }) {
  const t = translate(locale);
  return <Link href={localizedPath(locale, '/')} className="brand" aria-label={'Demo Hukuk · ' + t('Ana sayfa')}>
    <svg className="brand-symbol" width="46" height="46" viewBox="0 0 46 46" fill="none" aria-hidden="true">
      <path d="M1 1h44v44H1zM13 11v24m0-11 13-13m-13 13 13 11m-4-11 12-13m-12 13 12 11" stroke="currentColor" strokeWidth="1.25" />
    </svg>
    <span><strong dir="ltr">Demo Hukuk</strong><small>{t('Hukuk ve Danışmanlık')}</small></span>
  </Link>;
}
