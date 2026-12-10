import { FaqPage } from '../../../views/faq';
import { resolveLocale, localizedMetadata, type LocaleParams } from '../../../lib/locale-routes';

export async function generateMetadata({ params }: LocaleParams) {
  return localizedMetadata(await resolveLocale(params), 'Sıkça sorulan sorular', '/sss');
}

export default async function Page({ params }: LocaleParams) {
  return <FaqPage locale={await resolveLocale(params)} />;
}
