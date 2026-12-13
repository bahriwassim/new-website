import { routeMetadata, routeParams, SiteRoute } from '../../../components/pages/route';

export const generateStaticParams = () => routeParams('fr');
export const generateMetadata = props => routeMetadata(props, 'fr');
export default function Page(props) {
  return <SiteRoute {...props} locale="fr" />;
}
