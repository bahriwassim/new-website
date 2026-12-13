import { notFound } from 'next/navigation';
import { manufacturers, media, products } from '../../lib/catalog';
import { categoryPage, categoryPages } from '../../lib/catalogue-pages';
import { brandSlug, pageMetadata, productMetadata, productPath, staticCopy } from '../../lib/site-metadata';
import { frenchPath, localPath } from '../../lib/site-routes';
import Home from './home';
import About from './a-propos';
import Team from './equipe';
import Contact from './contact';
import Products from './produits';
import Product from './produits-detail';
import Manufacturers from './fabricants';
import Manufacturer from './fabricants-detail';
import Category from './catalogue-detail';
import Services from './services';

const staticPages = {
  '/': Home, '/a-propos': About, '/equipe': Team, '/contact': Contact,
  '/produits': Products, '/fabricants': Manufacturers, '/services': Services
};
const productsBySlug = new Map(products.map(p => [p.slug, p]));
const brandsBySlug = new Map(manufacturers.map(name => [brandSlug(name), name]));

export function routeParams(locale) {
  return [
    ...Object.keys(staticPages),
    ...categoryPages.map(({ slug }) => '/catalogue/' + slug),
    ...manufacturers.map(name => '/fabricants/' + brandSlug(name)),
    ...products.map(productPath)
  ].map(path => ({ slug: localPath(path, locale).split('/').filter(Boolean).slice(locale === 'en' ? 1 : 0) }));
}

async function resolve(params, locale) {
  const { slug = [] } = await params;
  const path = frenchPath((locale === 'en' ? '/en' : '') + '/' + slug.join('/'));
  if (Object.hasOwn(staticPages, path)) return { path, View: staticPages[path] };
  const [, group, key, extra] = path.split('/');
  if (!key || extra !== undefined) notFound();
  if (group === 'produits') {
    const product = productsBySlug.get(key);
    if (product) return { path, View: Product, product };
  }
  if (group === 'catalogue') {
    const page = categoryPage(key, locale);
    if (page) return { path, View: Category, page };
  }
  if (group === 'fabricants') {
    const brand = brandsBySlug.get(key);
    if (brand) return { path, View: Manufacturer, brand };
  }
  notFound();
}

function metadataFor({ path, page, product, brand }, locale) {
  const english = locale === 'en';
  if (product) return productMetadata(product, locale);
  if (page) return pageMetadata({ ...page, path, locale, image: page.image ? media(page.image) : undefined });
  if (brand) return pageMetadata({
    path, locale,
    title: english ? `${brand} Distributor in Tunisia | Freedom Distribution` : `Distributeur ${brand} en Tunisie | Freedom Distribution`,
    description: english
      ? `Browse ${brand} products distributed by Freedom Distribution in Tunisia and Africa. View equipment ranges, brochures and quote options.`
      : `Découvrez les produits ${brand} distribués par Freedom Distribution en Tunisie et en Afrique : gamme, brochures, devis.`
  });
  const [title, description] = staticCopy[path][Number(english)];
  return pageMetadata({ path, locale, title, description });
}

export async function routeMetadata({ params }, locale) {
  return metadataFor(await resolve(params, locale), locale);
}

export async function SiteRoute({ locale, params, searchParams }) {
  const route = await resolve(params, locale);
  const { View, ...props } = route;
  const query = route.path === '/contact' || route.path === '/produits' ? await searchParams : {};
  return <View locale={locale} {...props} query={query || {}} meta={metadataFor(route, locale)} />;
}
