import { CredentialsPage } from '../../../views/certificates';
import { resolveLocale, localizedMetadata, type LocaleParams } from '../../../lib/locale-routes';

export async function generateMetadata({ params }: LocaleParams) {
  return localizedMetadata(await resolveLocale(params), 'Sertifikalar', '/belgeler');
}

export default async function Page({ params }: LocaleParams) {
  return <CredentialsPage locale={await resolveLocale(params)} />;
}
