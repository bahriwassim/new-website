import { manufacturers, products } from '../lib/catalog';
import { landingPages } from '../lib/catalogue-landings';
import { brandSlug, productPath, siteUrl } from '../lib/site-metadata';

export default function sitemap() {
  const paths = [
    '/', '/produits', '/fabricants', '/a-propos', '/equipe', '/contact',
    ...Object.keys(landingPages).map(slug => `/catalogue/${slug}`),
    ...manufacturers.map(brand => `/fabricants/${brandSlug(brand)}`),
    ...products.map(productPath)
  ];
  return paths.map(path => ({ url: new URL(path, siteUrl).href }));
}
