import { Home } from '../../views/home';
import { resolveLocale, type LocaleParams } from '../../lib/locale-routes';

export default async function Page({ params }: LocaleParams) {
  return <Home locale={await resolveLocale(params)} />;
}
