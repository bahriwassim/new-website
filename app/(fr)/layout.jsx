import { SiteLayout } from '../../components/site-layout';
import { siteUrl } from '../../lib/site-metadata';
export const metadata = { metadataBase: new URL(siteUrl) };
export default function Layout({ children }) {
  return <SiteLayout locale="fr">{children}</SiteLayout>;
}
