import { media } from './catalog';
import { localPath } from './site-routes';
import { productDetails, productName, productType, englishDescriptions } from './product-copy';

export const siteUrl = 'https://www.freedomophtalmiques.com';
export const siteName = 'Freedom Distribution';
export const salesEmail = 'smaoui.amine@freedomophtalmiques.com';
export const whatsapp = 'https://wa.me/21620517450';
export const logo = media('cropped-logo-retina-final-freedom-medical-ophtalmologies (1).png');
const defaultImage = media('site-media/images/expertise-diagnostics.jpg');

export const absolute = path => new URL(path, siteUrl).href;
export function languageLinks(path) {
  const fr = absolute(path);
  return { 'fr-TN': fr, fr, en: absolute(localPath(path, 'en')), 'x-default': fr };
}

function limit(value, max) {
  if (value.length <= max) return value;
  return value.slice(0, max).replace(/\s+\S*$/, '').replace(/[,:;–| ]+$/, '');
}

export function pageMetadata({ title, description, path, locale = 'fr', image = defaultImage, index = true }) {
  const url = absolute(localPath(path, locale));
  title = limit(title, 60);
  description = limit(description, 160);
  return {
    title,
    description,
    alternates: { canonical: url, ...(index && { languages: languageLinks(path) }) },
    ...(index ? {} : { robots: { index: false, follow: true } }),
    openGraph: { title, description, url, siteName, locale: locale === 'fr' ? 'fr_TN' : 'en', images: [{ url: absolute(image) }] },
    twitter: { card: 'summary_large_image', title, description, images: [absolute(image)] }
  };
}

export const productPath = product => `/produits/${product.slug}`;
export const brandSlug = brand => brand.toLowerCase().replaceAll(' ', '-');

export function productMetadata(product, locale) {
  const english = locale === 'en';
  const name = productName(product, locale);
  const seoName = product.slug === "rayone-hydrophobic-aspheric" ? "RayOne 800C Rayner" : name;
  const details = productDetails[product.slug]?.[locale];
  const type = details?.type || productType(product, locale);
  const qualified = `${seoName} – ${type}`;
  const titles = [`${qualified} | Freedom Distribution`, `${qualified} | Freedom`, qualified];
  const title = titles.find(candidate => candidate.length <= 60) || limit(qualified, 60);
  const summary = (details?.features || (english ? englishDescriptions[product.slug] : product.description)).replace(/[.]$/, '');
  const quote = product.documents?.length ? (english ? 'Brochure and quote.' : 'Brochure et devis.') : (english ? 'Request a quote.' : 'Demandez un devis.');
  const region = english ? 'Tunisia and Africa.' : 'Tunisie et Afrique.';
  const fullRegion = english ? 'Freedom Distribution in Tunisia and Africa.' : 'Distribué par Freedom Distribution en Tunisie et en Afrique.';
  const typed = english ? `${type} ${seoName}` : `${type} ${product.name} de ${product.brand}`;
  const candidates = [`${typed} : ${summary}. ${fullRegion} ${quote}`, `${name} : ${summary}. ${fullRegion} ${quote}`, `${name} : ${summary}. ${region} ${quote}`, `${summary}. ${region} ${quote}`];
  const description = candidates.find(candidate => candidate.length <= 160) || `${limit(summary, 158 - region.length - quote.length)}. ${region} ${quote}`;
  return pageMetadata({ title, description, path: productPath(product), locale, image: media(product.image) });
}

export const staticCopy = {
  '/': [
    ['Distributeur matériel ophtalmologique Tunisie | Freedom', "Freedom Distribution distribue du matériel ophtalmologique en Tunisie et en Afrique : OCT, implants intraoculaires, phaco et microscopes. Demandez un devis."],
    ['Ophthalmic Equipment Distributor Tunisia & Africa | Freedom', 'Freedom Distribution supplies ophthalmic equipment, IOLs, OCT and surgical systems from leading manufacturers across Tunisia and Africa. Request a quote.']
  ],
  '/a-propos': [
    ['À propos | Distributeur ophtalmologie Sousse, Tunis, Sfax', 'Équipe, implantations (Sousse, Tunis, Sfax) et expertise de Freedom Distribution, distributeur de technologies ophtalmologiques en Tunisie et en Afrique.'],
    ['About | Ophthalmic Distributor in Sousse, Tunis and Sfax', 'Meet the Freedom Distribution team and learn about its ophthalmic equipment distribution and locations in Sousse, Tunis and Sfax.']
  ],
  '/contact': [
    ['Contact & devis matériel ophtalmologique | Freedom', 'Contactez Freedom Distribution à Sousse, Tunis ou Sfax, ou par WhatsApp, pour un devis sur vos équipements et implants ophtalmologiques.'],
    ['Contact & Ophthalmic Equipment Quotes | Freedom', 'Contact Freedom Distribution in Sousse, Tunis or Sfax, or via WhatsApp, for a quote on ophthalmic equipment and intraocular lenses.']
  ],
  '/fabricants': [
    ['Fabricants ophtalmologie distribués par Freedom', "Rayner, Tomey, Optopol, Optos, Leica, Lumenis, Geuder et d'autres fabricants distribués par Freedom Distribution en Tunisie et en Afrique."],
    ['Ophthalmic Manufacturers | Freedom Distribution', 'Explore Rayner, Tomey, Optopol, Optos, Leica, Lumenis, Geuder and other ophthalmic manufacturers distributed by Freedom in Tunisia and Africa.']
  ],
  '/equipe': [
    ['Équipe ophtalmologie | Freedom Distribution', 'Découvrez l’équipe commerciale et technique de Freedom Distribution, au service des établissements d’ophtalmologie.'],
    ['Ophthalmic Equipment Team | Freedom Distribution', 'Meet the Freedom Distribution sales and technical team supporting ophthalmology practices and clinics.']
  ],
  '/produits': [
    ['Catalogue de matériel ophtalmologique | Freedom', 'Explorez les équipements de diagnostic, les implants intraoculaires et les instruments de chirurgie par catégorie et fabricant.'],
    ['Ophthalmic Equipment Catalogue | Freedom', 'Browse diagnostic equipment, intraocular lenses and surgical instruments by equipment category and manufacturer.']
  ],
  '/services': [
    ['Services pour équipements ophtalmologiques | Freedom', 'Conseil, installation, formation et support technique pour les équipements ophtalmologiques. Échangez avec Freedom Distribution.'],
    ['Ophthalmic Equipment Services | Freedom', 'Discuss equipment selection, installation, training and technical support with Freedom Distribution.']
  ]
};
