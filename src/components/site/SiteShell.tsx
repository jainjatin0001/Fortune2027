import { freeCourseNav } from '@/content/sat-free-courses';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { PreFooterCta } from './PreFooterCta';

/** Public site frame: Classical tokens (.site), header, page, pre-footer CTA, footer. */
export function SiteShell({ children, cta = true }: { children: React.ReactNode; cta?: boolean }) {
  return (
    <div className="site">
      <Navbar freeCourses={freeCourseNav()} />
      <main className="flex-1">{children}</main>
      {cta && <PreFooterCta />}
      <Footer />
    </div>
  );
}
