import { media } from './catalog';

export const siteUrl = 'https://www.freedomophtalmiques.com';
export const siteName = 'Freedom Distribution';
export const salesEmail = 'smaoui.amine@freedomophtalmiques.com';
const defaultImage = media('site-media/images/expertise-diagnostics.jpg');

export function pageMetadata({ title, description, path, image = defaultImage, index = true }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(index ? {} : { robots: { index: false, follow: true } }),
    openGraph: { title: `${title} | ${siteName}`, description, url: path, siteName, images: [{ url: image }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] }
  };
}

export const productPath = product => `/produits/${product.slug}`;
export const brandSlug = brand => brand.toLowerCase().replaceAll(' ', '-');

export function productMetadata(product) {
  const description = product.description.toLowerCase().includes(product.name.toLowerCase())
    ? product.description
    : `${product.name} — ${product.description}`;
  return pageMetadata({
    title: product.name.toLowerCase().includes(product.brand.toLowerCase()) ? product.name : `${product.name} – ${product.brand}`,
    description: `${description} Demandez un devis à Freedom Distribution, distributeur en Tunisie.`,
    path: productPath(product),
    image: media(product.image)
  });
}
