'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { products } from '../lib/catalog';
import { searchScore } from '../lib/catalogue-filters';
import { productName, productType, englishDescriptions } from '../lib/product-copy';
import { localPath } from '../lib/site-routes';
import './product-search.css';

export function ProductSearch({ locale, closeMenus }) {
  const dialog = useRef(null);
  const [query, setQuery] = useState('');
  const english = locale === 'en';
  const title = english ? 'Search products' : 'Rechercher un produit';
  const results = query.trim() ? products.map(product => {
    const name = productName(product, locale);
    const sub = productType(product, locale);
    const score = searchScore({ ...product, name, sub, description: english ? englishDescriptions[product.slug] : product.description }, query);
    return { name, sub, score, slug: product.slug };
  }).filter(item => item.score).sort((a,b) => b.score - a.score) : [];

  return <>
    <button className="search-trigger" aria-label={title} aria-haspopup="dialog" onClick={() => {
      closeMenus();
      dialog.current.showModal();
      dialog.current.querySelector('input').focus();
    }}>
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
    </button>
    <dialog className="product-search" ref={dialog} aria-label={title} onClose={() => setQuery('')}
      onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div>
        <div className="search-line">
          <input type="search" aria-label={title} placeholder={english ? 'Model, brand, specialty…' : 'Modèle, marque, spécialité…'}
            value={query} onChange={event => setQuery(event.target.value)}
            onKeyDown={event => { if (event.key === 'Enter') dialog.current.querySelector('a')?.click(); }}/>
          <button aria-label={english ? 'Close' : 'Fermer'} onClick={() => dialog.current.close()}>×</button>
        </div>
        <p role="status">{query.trim() ? (english ? 'Results' : 'Résultats') + ' · ' + results.length : title}</p>
        {results.map(item => <Link key={item.slug} prefetch={false} href={localPath('/produits/' + item.slug, locale)} onClick={() => dialog.current.close()}>
          <strong>{item.name}</strong><small>{item.sub}</small>
        </Link>)}
      </div>
    </dialog>
  </>;
}
