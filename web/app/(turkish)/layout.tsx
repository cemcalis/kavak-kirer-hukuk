import { AppShell, shellMetadata } from '../../views/shell';

export const generateMetadata = () => shellMetadata('tr');

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AppShell locale="tr">{children}</AppShell>;
}
