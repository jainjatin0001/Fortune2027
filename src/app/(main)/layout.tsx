import { SiteShell } from '@/components/site/SiteShell';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
