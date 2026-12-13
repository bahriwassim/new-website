import { manufacturers, products } from '../lib/catalog';
import { categoryPages } from '../lib/catalogue-pages';
import { absolute, brandSlug, languageLinks, productPath, staticCopy } from '../lib/site-metadata';
import { localPath } from '../lib/site-routes';

export default function sitemap() {
  const paths = [
    ...Object.keys(staticCopy),
    ...categoryPages.map(({ slug }) => '/catalogue/' + slug),
    ...manufacturers.map(brand => '/fabricants/' + brandSlug(brand)),
    ...products.map(productPath)
  ];
  return paths.flatMap(path => ['fr', 'en'].map(locale => ({
    url: absolute(localPath(path, locale)),
    alternates: { languages: languageLinks(path) }
  })));
}
