import { ContactPage } from '../../../views/contact';
import { resolveLocale, localizedMetadata, type LocaleParams } from '../../../lib/locale-routes';

export async function generateMetadata({ params }: LocaleParams) {
  return localizedMetadata(await resolveLocale(params), 'Bize ulaşın', '/iletisim');
}

export default async function Page({ params }: LocaleParams) {
  return <ContactPage locale={await resolveLocale(params)} />;
}
