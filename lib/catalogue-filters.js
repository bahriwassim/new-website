const filterKeys = ['category', 'sub', 'brand', 'collection'];
const normalize = value => (value || '').trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

const collections = {
  consommables: product => product.category === 'Implants intraoculaires' || (
    product.category === 'Chirurgie' && [
      'Couteaux ophtalmiques', 'Anneaux de tension', 'Segments d’anneaux',
      'Rétracteurs à iris', 'Produits de contraste', 'Produits de tamponnement'
    ].includes(product.sub)
  ),
  'implants-pliables': product => product.category === 'Implants intraoculaires' && [
    'Implants pliables', 'Monofocal', 'Monofocal torique', 'Multifocal bifocal', 'Multifocal'
  ].includes(product.sub),
  'appareils-de-chirurgie': product => product.category === 'Chirurgie' && [
    'Phacoémulsification', 'Phacoémulsification & vitrectomie'
  ].includes(product.sub)
};

export function catalogueHref(filters = {}) {
  const query = new URLSearchParams();
  for (const key of filterKeys) {
    if (filters[key]) query.set(key, filters[key]);
  }
  return query.size ? `/produits?${query}` : '/produits';
}

export function readCatalogueFilters(searchParams) {
  return Object.fromEntries(filterKeys.map(key => [key, searchParams.get(key)?.trim() || '']));
}

export function matchesCatalogue(product, { category, sub, brand, collection }) {
  return (!collection || (Object.hasOwn(collections, collection) && collections[collection](product))) &&
    (!category || normalize(product.category) === normalize(category)) &&
    (!sub || [product.sub, ...(product.additionalFamilies || [])].some(family => normalize(family) === normalize(sub))) &&
    (!brand || normalize(product.brand) === normalize(brand));
}

export function matchesSearch(product, query) {
  return normalize(`${product.name} ${product.brand} ${product.sub} ${product.category}`).includes(normalize(query));
}
