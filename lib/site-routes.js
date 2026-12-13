const englishSections = { 'a-propos': 'about', equipe: 'team', produits: 'products', fabricants: 'manufacturers' };

const englishCategories = {
  'implants-intraoculaires': 'intraocular-lenses', 'explorations-fonctionnelles': 'diagnostics',
  'appareils-de-chirurgie': 'surgical-systems', 'microscopes-operatoires': 'operating-microscopes',
  chirurgie: 'surgery', consommables: 'consumables', 'instruments-chirurgicaux': 'surgical-instruments',
  'couteaux-ophtalmiques': 'ophthalmic-knives', anneaux: 'rings', 'retracteurs-a-iris': 'iris-retractors',
  'produits-de-contraste': 'contrast-agents', 'produits-de-tamponnement': 'tamponade-products',
  'retinographes-angiographes': 'fundus-imaging-and-angiography', 'unites-de-consultation': 'examination-units',
  'biometres-echographes': 'biometry-and-ultrasound', 'champs-visuels': 'visual-fields',
  'laser-ppr': 'retinal-photocoagulation', 'laser-yag': 'yag-lasers', 'instruments-appasamy': 'appasamy-instruments',
  'appareils-geuder': 'geuder-systems', 'microscopes-leica': 'leica-microscopes',
  'microscopes-mediworks': 'mediworks-microscopes', 'microscopes-takagi': 'takagi-microscopes',
  'microscopes-appasamy': 'appasamy-microscopes', 'diagnostic-dry-eye': 'dry-eye-diagnostics',
  'implants-pliables': 'foldable-lenses', 'implants-pmmacp': 'posterior-chamber-pmma-lenses',
  'implants-pmmaca': 'anterior-chamber-pmma-lenses', 'implants-3-pieces': 'three-piece-lenses',
  'anneaux-de-tension': 'capsular-tension-rings', 'segments-danneaux': 'capsular-tension-segments',
  'tables-de-consultation': 'examination-tables', 'lampes-a-fente': 'slit-lamps',
  refractometres: 'refractometers', tensiometres: 'tonometers', 'boites-a-verres': 'trial-lens-sets',
  'topographes-corneens': 'corneal-topographers', 'microscopes-speculaires': 'specular-microscopes',
  electrophysiologie: 'electrophysiology', 'traitement-dry-eye': 'dry-eye-treatment', 'implants-iris-claw': 'iris-fixated-lenses',
  'lunettes-dessai': 'trial-frames', 'champs-visuels-automatiques': 'automated-perimetry',
  'champs-visuels-oldmar': 'goldmann-kinetic-perimetry'
};

const englishProducts = {
  'pmma-freedom': 'freedom-pmma-lenses', 'geuder-couteaux': 'geuder-ophthalmic-knives',
  'f-decalin-vial': 'f-decalin-vial', 'f-decalin-syringe': 'f-decalin-syringe',
  'geuder-iris-retractor': 'geuder-iris-retractor', 'artis-torique': 'artis-toric'
};

function translateParts(path, locale) {
  const [section, slug, ...rest] = path.split('/').filter(Boolean);
  const slugs = section === 'catalogue' ? englishCategories : section === 'produits' ? englishProducts : {};
  const mapped = [englishSections[section] || section, slugs[slug] || slug, ...rest].filter(Boolean);
  return locale === 'en' ? ['/en', ...mapped].join('/') : path;
}

export function localPath(path, locale = 'fr') {
  const pathname = path.split(/[?#]/, 1)[0];
  return translateParts(pathname, locale) + path.slice(pathname.length);
}

function fromEnglish(map, value) {
  return Object.keys(map).find(key => map[key] === value) || value;
}

export function frenchPath(path) {
  if (!/^\/en(?:\/|$)/.test(path)) return path;
  const [, , section, slug, ...rest] = path.split('/');
  const root = fromEnglish(englishSections, section);
  const reverse = root === 'catalogue' ? englishCategories : root === 'produits' ? englishProducts : {};
  return '/' + [root, fromEnglish(reverse, slug), ...rest].filter(Boolean).join('/');
}
