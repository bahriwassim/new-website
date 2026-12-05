import './globals.css';
import './overrides.css';
import './ux.css';
import './team-footer.css';
import './logos.css';
import './final-overrides.css';
import './manufacturer-logo.css';
import './nav-size.css';
import './classy-motion.css';
import './catalogue.css';
import './home-hero.css';
import './media-viewer.css';
import { SiteShell } from '../components/site-shell';

import { pageMetadata, salesEmail, siteName, siteUrl } from '../lib/site-metadata';

const home = pageMetadata({
  title: 'Matériel ophtalmologique en Tunisie',
  description: 'Freedom Distribution fournit des équipements ophtalmologiques, implants intraoculaires et instruments chirurgicaux en Tunisie. Consultez le catalogue et demandez un devis.',
  path: '/'
});
export const metadata = {
  ...home,
  metadataBase: new URL(siteUrl),
  title: { default: `${home.title} | ${siteName}`, template: `%s | ${siteName}` }
};

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteUrl}/#organisation`,
  name: siteName,
  url: siteUrl,
  email: salesEmail,
  telephone: '+21673226630'
};

export default function RootLayout({ children }) {
  return <html lang="fr"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} /><SiteShell>{children}</SiteShell></body></html>;
}
