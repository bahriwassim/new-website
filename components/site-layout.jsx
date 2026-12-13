import '../app/globals.css';
import '../app/overrides.css';
import '../app/ux.css';
import '../app/team-footer.css';
import '../app/logos.css';
import '../app/final-overrides.css';
import '../app/manufacturer-logo.css';
import '../app/nav-size.css';
import '../app/classy-motion.css';
import '../app/catalogue.css';
import '../app/home-hero.css';
import '../app/media-viewer.css';
import '../app/seo.css';
import { SiteShell } from './site-shell';

export function SiteLayout({ children, locale }) {
  return <html lang={locale}><body><SiteShell locale={locale}>{children}</SiteShell></body></html>;
}
