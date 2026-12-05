import { catalogueHref, matchesCatalogue } from './catalogue-filters';
import { products } from './catalog';

export const landingPages = {
  'implants-intraoculaires': {
    title: 'Implants intraoculaires en Tunisie',
    description: 'Comparez les implants intraoculaires Rayner, Cristalens, Freedom et Appassamy. Consultez les fiches techniques et demandez un devis pour votre établissement.',
    filters: { category: 'Implants intraoculaires' }
  },
  'oct': {
    title: 'OCT ophtalmologiques en Tunisie',
    description: 'Découvrez les systèmes OCT Optopol, Tomey et Optos distribués par Freedom Distribution. Comparez les références et demandez un devis pour votre cabinet ou clinique.',
    filters: { category: 'Exploration & diagnostic', sub: 'OCT' }
  },
  'explorations-fonctionnelles': {
    title: 'Équipements de diagnostic ophtalmologique en Tunisie',
    description: 'OCT, biomètres, rétinographes, topographes et périmètres pour les cabinets et les cliniques d’ophtalmologie. Consultez les références et demandez un devis.',
    filters: { category: 'Exploration & diagnostic' }
  },
  'appareils-de-chirurgie': {
    title: 'Appareils de chirurgie ophtalmologique en Tunisie',
    description: 'Comparez les systèmes Rayner SOPHI et Geuder megaTRON S4 HPS pour la phacoémulsification et la vitrectomie. Demandez un devis à Freedom Distribution.',
    filters: { category: 'Chirurgie', collection: 'appareils-de-chirurgie' }
  },
  'microscopes-operatoires': {
    title: 'Microscopes opératoires ophtalmologiques en Tunisie',
    description: 'Découvrez les microscopes opératoires Leica, Mediworks, Takagi et Appassamy. Consultez les modèles, les brochures et demandez un devis.',
    filters: { category: 'Microscopes opératoires' }
  },
  'dry-eye': {
    title: 'Équipements Dry Eye et sécheresse oculaire en Tunisie',
    description: 'Comparez les équipements de diagnostic et de prise en charge de la sécheresse oculaire distribués par Freedom Distribution. Consultez les fiches et demandez un devis.',
    filters: { category: 'Dry Eye' }
  }
};

export function getLandingPage(slug) {
  if (!Object.hasOwn(landingPages, slug)) return null;
  const landing = landingPages[slug];
  return {
    ...landing,
    href: catalogueHref(landing.filters),
    products: products.filter(product => matchesCatalogue(product, landing.filters))
  };
}
