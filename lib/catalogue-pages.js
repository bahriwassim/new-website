import { catalogPages } from './navigation';
import { matchesCatalogue, readCatalogueFilters } from './catalogue-filters';
import { products } from './catalog';
import { en } from './translations';

const seo = {
  oct: [
    ['OCT ophtalmologique Tunisie : Optopol, Tomey, Optos', 'Systèmes OCT Optopol REVO, Tomey CASIA 2 et Optos distribués en Tunisie et en Afrique. Comparez les références et demandez un devis.'],
    ['Ophthalmic OCT Tunisia | Optopol, Tomey, Optos', 'Compare Optopol REVO, Tomey CASIA 2 and Optos OCT systems available through Freedom Distribution in Tunisia and Africa. Request a quote.']
  ],
  'implants-intraoculaires': [
    ['Implants intraoculaires (IOL) Tunisie | Rayner', 'Implants intraoculaires pour la chirurgie de la cataracte, dont Rayner RayOne, distribués en Tunisie et en Afrique. Demandez un devis.'],
    ['Intraocular Lenses (IOLs) Tunisia | Rayner', 'Explore intraocular lenses for cataract surgery, including Rayner RayOne, distributed in Tunisia and Africa. Request a quote.']
  ],
  'microscopes-operatoires': [
    ['Microscope opératoire ophtalmologie Tunisie | Leica', 'Microscopes opératoires pour la chirurgie ophtalmologique, distribués par Freedom Distribution. Demandez un devis.'],
    ['Ophthalmic Operating Microscopes Tunisia | Leica', 'Browse operating microscopes for ophthalmic surgery distributed by Freedom Distribution. Request a quote.']
  ],
  'appareils-de-chirurgie': [
    ['Phacoémulsification & vitrectomie Tunisie', 'Plateformes de phacoémulsification et de vitrectomie pour la cataracte et la rétine. Distribution, installation et support.'],
    ['Phacoemulsification & Vitrectomy Tunisia', 'Phacoemulsification and vitrectomy platforms for cataract and retinal surgery. Distribution, installation and technical support.']
  ],
  'dry-eye': [
    ['Dry Eye : solutions professionnelles Tunisie', "Solutions spécialisées pour la prise en charge de l'œil sec, destinées aux cabinets et cliniques. Demandez un devis."],
    ['Professional Dry Eye Equipment Tunisia', 'Explore dry eye assessment and management equipment for ophthalmology practices and clinics. Request a quote.']
  ]
};

const additionalPages = [
  { slug: 'chirurgie', name: 'Chirurgie', description: 'Instruments, consommables et appareils pour la chirurgie ophtalmologique.', href: '/produits?category=Chirurgie', items: [] },
  { slug: 'topographes-corneens', name: 'Topographes cornéens', description: 'Équipements de mesure et de cartographie de la cornée.', href: '/produits?category=Exploration+%26+diagnostic&sub=Topographes+cornéens', items: [] },
  { slug: 'microscopes-speculaires', name: 'Microscopes spéculaires', description: 'Équipements d’imagerie de l’endothélium cornéen.', href: '/produits?category=Exploration+%26+diagnostic&sub=Microscopes+spéculaires', items: [] },
  { slug: 'electrophysiologie', name: 'Électrophysiologie', description: 'Systèmes pour les examens d’électrophysiologie visuelle.', href: '/produits?category=Exploration+%26+diagnostic&sub=Électrophysiologie', items: [] },
  { slug: 'traitement-dry-eye', name: 'Traitement Dry Eye', description: 'Équipements pour la prise en charge de l’œil sec.', href: '/produits?category=Dry+Eye&sub=Traitement+Dry+Eye', items: [] },
  { slug: 'implants-iris-claw', name: 'Implants PMMA à fixation irienne', description: 'Implants intraoculaires PMMA à fixation irienne.', href: '/produits?category=Implants+intraoculaires&sub=PMMA+à+fixation+irienne', items: [] }
];
export const categoryPages = [...catalogPages, ...additionalPages];
const bySlug = new Map(categoryPages.map(page => [page.slug, page]));

const englishNames = {
  'laser-ppr': 'Retinal photocoagulation', 'instruments-appasamy': 'Appassamy instruments',
  'instruments-pricon': 'Pricon instruments', 'diagnostic-dry-eye': 'Dry Eye diagnostics',
  'implants-pmmacp': 'Posterior chamber PMMA lenses', 'implants-pmmaca': 'Anterior chamber PMMA lenses',
  'implants-3-pieces': 'Three-piece intraocular lenses', 'anneaux-de-tension': 'Capsular tension rings',
  'segments-danneaux': 'Capsular tension segments', 'tables-de-consultation': 'Examination tables',
  refractometres: 'Refractometers', tensiometres: 'Tonometers', 'boites-a-verres': 'Trial lens sets',
  'lunettes-dessai': 'Trial frames', 'champs-visuels-automatiques': 'Automated perimetry',
  'champs-visuels-oldmar': 'Goldmann kinetic perimetry', 'topographes-corneens': 'Corneal topographers',
  'microscopes-speculaires': 'Specular microscopes', electrophysiologie: 'Electrophysiology',
  'traitement-dry-eye': 'Dry Eye treatment', 'implants-iris-claw': 'Iris-fixated PMMA lenses',
  'produits-de-contraste': 'Contrast agents'
};

const englishIntros = {
  chirurgie: 'Instruments, consumables and systems for ophthalmic surgery.',
  'explorations-fonctionnelles': 'OCT, retinal imaging, biometry and equipment for ophthalmic examinations.',
  consommables: 'Intraocular lenses, knives, capsular rings and other ophthalmic surgical supplies.',
  'unites-de-consultation': 'Browse slit lamps, refractometers, tonometers and eye examination accessories.',
  anneaux: 'Capsular tension rings and segments for ophthalmic surgery.',
  'champs-visuels': 'Static and kinetic perimetry systems for visual field assessment.',
  'laser-ppr': 'Green lasers for retinal photocoagulation.',
  'tables-de-consultation': 'Examination tables and workstations for ophthalmology practices.',
  'boites-a-verres': 'Trial lens sets for subjective refraction.',
  'lunettes-dessai': 'Trial frames for refraction examinations.',
  'implants-pmmacp': 'Rigid PMMA lenses for posterior chamber implantation.',
  'implants-pmmaca': 'Rigid PMMA lenses for anterior chamber implantation.',
  'implants-3-pieces': 'Three-piece intraocular lenses for cataract surgery.',
  'produits-de-contraste': 'Contrast agents for visualization in ophthalmic surgery.'
};

function itemsFor(page) {
  if (page.slug === 'implants-intraoculaires') return products.filter(p => p.category === page.name);
  if (page.href?.startsWith('/produits/')) return products.filter(p => page.href === '/produits/' + p.slug);
  if (page.href?.includes('?')) {
    const filters = readCatalogueFilters(new URLSearchParams(page.href.split('?')[1]));
    return products.filter(p => matchesCatalogue(p, filters));
  }
  const slugs = new Set(page.items.flatMap(child => itemsFor(bySlug.get(child.slug)).map(p => p.slug)));
  return products.filter(p => slugs.has(p.slug));
}

export function categoryPage(slug, locale = 'fr') {
  const page = bySlug.get(slug);
  if (!page) return null;
  const english = locale === 'en';
  const name = english ? (englishNames[slug] || en[page.name] || page.name) : page.name;
  const details = seo[slug]?.[english ? 1 : 0];
  return {
    ...page, name,
    title: details?.[0] || (english ? `${name} | Freedom Distribution` : `${name} Tunisie | Freedom`),
    description: details?.[1] || (english ? (englishIntros[slug] || en[page.description] || `Explore ${name.toLowerCase()} in the Freedom Distribution catalogue. Request a quote for your ophthalmology practice.`) : page.description),
    products: itemsFor(page)
  };
}

const comparable = text => (text || '').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[^a-z0-9]+/g, '');
const legacyCategory = new Map(categoryPages.filter(page => page.href?.startsWith('/produits?')).map(page => {
  const params = new URLSearchParams(page.href.slice(page.href.indexOf('?') + 1));
  return [legacyKey(params), page.slug];
}));
function legacyKey(params) {
  return ['category', 'sub', 'brand', 'collection'].map(key => comparable(params.get(key))).join('/');
}

const fallbackCategories = {
  implantsintraoculaires: 'implants-intraoculaires', explorationdiagnostic: 'explorations-fonctionnelles',
  chirurgie: 'chirurgie', microscopesoperatoires: 'microscopes-operatoires', dryeye: 'dry-eye', laser: 'laser'
};
export function legacyCataloguePath(params) {
  if (!['category', 'sub', 'family', 'collection'].some(key => params.has(key))) return null;
  const normalized = new URLSearchParams(params);
  if (!normalized.get('sub') && params.get('family')) normalized.set('sub', params.get('family'));
  const sub = comparable(normalized.get('sub'));
  const collection = normalized.get('collection');
  if (collection && bySlug.has(collection) && !normalized.get('brand')) return '/catalogue/' + collection;
  if (sub === 'phacoemulsification' || sub === 'phacoemulsificationvitrectomie') return '/catalogue/appareils-de-chirurgie';
  if (['monofocal','monofocaltorique','multifocal','multifocalbifocal','implantspliables'].includes(sub)) return '/catalogue/implants-pliables';
  const exact = legacyCategory.get(legacyKey(normalized));
  if (exact) return '/catalogue/' + exact;
  const family = params.get('family');
  if (family && bySlug.has(family)) return '/catalogue/' + family;
  if (sub) {
    const category = comparable(normalized.get('category'));
    const match = categoryPages.find(page => {
      if (!page.href?.startsWith('/produits?')) return false;
      const filters = new URLSearchParams(page.href.split('?')[1]);
      return comparable(filters.get('sub')) === sub && (!category || comparable(filters.get('category')) === category) && !filters.has('brand');
    });
    if (match) return '/catalogue/' + match.slug;
  }
  const category = fallbackCategories[comparable(normalized.get('category'))];
  return category ? '/catalogue/' + category : '/produits';
}

export function productCategoryPath(product) {
  if (product.sub === 'OCT') return '/catalogue/oct';
  if (product.sub.startsWith('Phacoémulsification')) return '/catalogue/appareils-de-chirurgie';
  return '/catalogue/' + fallbackCategories[comparable(product.category)];
}
