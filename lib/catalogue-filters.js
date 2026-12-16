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
    'Éclairage endoculaire', 'Phacoémulsification', 'Phacoémulsification & vitrectomie'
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
  return !query.trim() || searchScore(product, query) > 0;
}
const compact = value => normalize(value).replace(/[^a-z0-9]/g, '');

function nearMatch(term, word) {
  if (term.length < 4 || /\d/.test(term) || Math.abs(term.length - word.length) > 1) return false;
  let i = 0;
  while (i < term.length && term[i] === word[i]) i++;
  return term.slice(i + Number(term.length >= word.length)) === word.slice(i + Number(word.length >= term.length));
}

export function searchScore(product, query) {
  const key = compact(query);
  if (!key) return 0;
  const name = compact(product.name);
  if (name === key) return 100;
  if (name.includes(key)) return 80;
  const label = normalize([product.name, product.brand, product.sub, product.category, product.slug, product.description].join(' '));
  const words = label.split(/[^a-z0-9]+/);
  const full = compact(label);
  const terms = normalize(query).split(/[^a-z0-9]+/).filter(Boolean);
  let score = 1;
  for (const term of terms) {
    if (name.includes(term)) score += 10;
    else if (full.includes(term)) score += 3;
    else if (!words.some(word => nearMatch(term, word))) return 0;
  }
  return score;
}
