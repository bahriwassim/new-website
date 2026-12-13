'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { localPath } from '../lib/site-routes';
import { productName, productType } from '../lib/product-copy';
import { media } from '../lib/catalog';
import { matchesCatalogue, matchesSearch } from '../lib/catalogue-filters';
import { en } from '../lib/translations';

const collectionLabels = {
  consommables: 'Consommables',
  'implants-pliables': 'Implants pliables',
  'appareils-de-chirurgie': 'Appareils de chirurgie'
};

function FilterSelect({ name, label, all, selected, values, onChange, translate }) {
  const current = values.find(value => value.localeCompare(selected, 'fr', { sensitivity: 'base' }) === 0);
  return <select name={name} value={current || selected} onChange={event => onChange(name, event.target.value)} aria-label={translate(label)}>
    <option value="">{translate(all)}</option>
    {selected && !current && <option value={selected}>{translate(selected)}</option>}
    {values.map(value => <option key={value} value={value}>{translate(value)}</option>)}
  </select>;
}

export function CatalogClient({ products, locale: language, initialBrand }) {
  const href = path => localPath(path, language);
  const translate = text => language === 'en' ? en[text] || text : text;
  const [filters, setFilters] = useState({ category: '', sub: '', brand: initialBrand, collection: '' });
  const [term, setTerm] = useState('');
  const dialog = useRef(null);
  const english = language === 'en';

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 761px)');
    function closeOnDesktop(event) {
      if (event.matches) dialog.current?.close();
    }
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);
  const list = products.filter(product => matchesCatalogue(product, filters) && (matchesSearch(product, term) || (language === 'en' && matchesSearch({ ...product, name: productName(product, language), sub: productType(product, language), category: translate(product.category) }, term))));
  const valuesFor = (key, productValues) => [...new Set(products
    .filter(product => matchesCatalogue(product, { ...filters, [key]: '', ...(key === 'category' ? { sub: '' } : {}) }))
    .flatMap(productValues))].sort((first, second) => first.localeCompare(second, language));

  function updateFilter(name, value) {
    const next = { ...filters, [name]: value };
    if (name === 'category' && !products.some(product => matchesCatalogue(product, next))) next.sub = '';
    setFilters(next);
  }

  const scope = [collectionLabels[filters.collection], filters.category, filters.sub, filters.brand].filter(Boolean);
  const count = new Intl.NumberFormat(language).format(list.length);
  const countLabel = language === 'en' ? (list.length === 1 ? 'product' : 'products') : (list.length === 1 ? 'produit' : 'produits');

  const filterFields = <>
      <FilterSelect name="category" label="Filtrer par catégorie" all="Toutes les catégories" selected={filters.category} values={valuesFor('category', product => product.category)} onChange={updateFilter} translate={translate}/>
      <FilterSelect name="sub" label="Filtrer par sous-catégorie" all="Toutes les sous-catégories" selected={filters.sub} values={valuesFor('sub', product => [product.sub, ...(product.additionalFamilies || [])])} onChange={updateFilter} translate={translate}/>
      <FilterSelect name="brand" label="Filtrer par fabricant" all="Tous les fabricants" selected={filters.brand} values={valuesFor('brand', product => product.brand)} onChange={updateFilter} translate={translate}/>
  </>;

  return <div data-no-translate>
    <div className="catalog-controls">
      <input value={term} onChange={event => setTerm(event.target.value)} placeholder={translate('Rechercher un produit, une marque ou une technologie…')} aria-label={translate('Rechercher dans le catalogue')} />
      <div className="catalog-desktop-filters">{filterFields}</div>
      <button className="catalog-filter-trigger" type="button" aria-haspopup="dialog" aria-controls="catalog-filter-dialog" onClick={() => dialog.current?.showModal()}>
        {english ? 'Filters' : 'Filtres'}{scope.length > 0 && <span>{scope.length}</span>}
      </button>
    </div>
    <dialog className="catalog-filter-dialog" id="catalog-filter-dialog" ref={dialog} aria-labelledby="catalog-filter-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="catalog-filter-sheet">
        <div className="catalog-filter-heading">
          <h2 id="catalog-filter-title">{english ? 'Filters' : 'Filtres'}</h2>
          <button type="button" aria-label={english ? 'Close filters' : 'Fermer les filtres'} onClick={() => dialog.current?.close()}>×</button>
        </div>
        {filterFields}
        <button type="button" className="cta" onClick={() => dialog.current?.close()}>{english ? 'View results' : 'Voir les résultats'} <b>{count}</b></button>
      </div>
    </dialog>
    {scope.length > 0 && <div className="catalog-selection">
      <p>{[...new Set(scope)].map(translate).join(' / ')}</p>
      <button type="button" onClick={() => { setTerm(''); setFilters({ category: '', sub: '', brand: '', collection: '' }); }}>{translate('Effacer les filtres')}</button>
    </div>}
    <p className="results" aria-live="polite">{count} {countLabel}</p>
    {list.length > 0 ? <div className="catalog-grid">{list.map(product => <Link href={href(`/produits/${product.slug}`)} className="catalog-card" key={product.slug}><div><img src={media(product.image)} alt={productName(product, language)} loading="lazy"/></div><small>{product.brand} · {translate(product.sub)}</small><h2>{productName(product, language)}</h2><span>{translate('Voir le produit')} <b>→</b></span></Link>)}</div> : <div className="catalog-empty"><h2>{translate('Aucun produit dans cette sélection.')}</h2><p>{translate('Écrivez-nous pour connaître les disponibilités ou retirez un filtre pour afficher le catalogue.')}</p><Link className="cta" href={href("/contact")}>{translate('Contacter Freedom Distribution')} <b>↗</b></Link></div>}
  </div>;
}
