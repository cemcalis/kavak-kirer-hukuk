import { AppShell, shellMetadata } from '../../views/shell';
import { languages } from '../../lib/locale';
import { resolveLocale, type LocaleParams } from '../../lib/locale-routes';

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.filter(language => language.id !== 'tr').map(({ id }) => ({ locale: id }));
}

export async function generateMetadata({ params }: LocaleParams) {
  return shellMetadata(await resolveLocale(params));
}

export default async function Layout({ children, params }: LocaleParams & { children: React.ReactNode }) {
  return <AppShell locale={await resolveLocale(params)}>{children}</AppShell>;
}
