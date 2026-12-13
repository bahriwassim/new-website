import { routeMetadata, routeParams, SiteRoute } from '../../../components/pages/route';

export const generateStaticParams = () => routeParams('en');
export const generateMetadata = props => routeMetadata(props, 'en');
export default function Page(props) {
  return <SiteRoute {...props} locale="en" />;
}
