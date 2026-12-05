'use client';

import Link from 'next/link';
import { useState } from 'react';
import { megaMenu } from '../lib/navigation';
import { en } from '../lib/translations';
import { useLanguage } from './use-language';

const copy = {
  fr: {home:'Accueil',about:'À propos',solutions:'Solutions',products:'Produits',makers:'Fabricants',services:'Services',contact:'Contact',quote:'Demander un devis',catalog:'CATALOGUE FREEDOM',explore:'Explorer toutes nos technologies'},
  en: {home:'Home',about:'About',solutions:'Solutions',products:'Products',makers:'Manufacturers',services:'Services',contact:'Contact',quote:'Request a quote',catalog:'FREEDOM CATALOGUE',explore:'Explore all our technologies'}
};

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const locale = useLanguage();
  const setLanguage = language => {
    localStorage.setItem('freedom-locale', language);
    window.dispatchEvent(new Event('freedom-locale-change'));
  };
  const text = copy[locale];
  const translate = value => locale === 'en' ? en[value] || value : value;
  const languages = <div className="languages" aria-label={locale === 'en' ? 'Language' : 'Langue'}>
    <button type="button" aria-pressed={locale === 'fr'} className={locale === 'fr' ? 'active' : ''} onClick={() => setLanguage('fr')}>FR</button>
    <i aria-hidden="true">/</i>
    <button type="button" aria-pressed={locale === 'en'} className={locale === 'en' ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button>
  </div>;
  const closeMenus = () => { setMega(false); setOpen(false); };

  return <header data-no-translate className={`site-header ${open ? 'header-open' : ''}`}>
    <Link href="/" className="wordmark" aria-label="Freedom Distribution" onClick={closeMenus}><img src="/media/cropped-logo-retina-final-freedom-medical-ophtalmologies%20(1).png" alt="Freedom Distribution"/></Link>
    <nav onClick={closeMenus}><div className="nav-mobile-languages" onClick={event => event.stopPropagation()}>{languages}</div><Link href="/">{text.home}</Link><Link href="/a-propos">{text.about}</Link><Link href="/#solutions">{text.solutions}</Link><button onClick={event => {event.stopPropagation(); setMega(value => !value);}} aria-expanded={mega}>{text.products} <b>⌄</b></button><Link href="/fabricants">{text.makers}</Link><Link href="/#services">{text.services}</Link><Link href="/contact">{text.contact}</Link></nav>
    <div className="nav-right">{languages}<Link className="cta small" href="/contact">{text.quote} <b>↗</b></Link></div>
    <button className="hamburger" onClick={() => setOpen(value => !value)} aria-label="Menu" aria-expanded={open}>{open ? '×' : '☰'}</button>
    {mega && <div className="mega mega-seven"><div className="mega-groups">{megaMenu.map(section => <section key={section.slug}><Link className="mega-title" onClick={closeMenus} href={section.href || `/catalogue/${section.slug}`}><strong>{translate(section.name)}</strong></Link>{section.items.map(item => <Link onClick={closeMenus} href={item.href || `/catalogue/${item.slug}`} key={item.slug}>{translate(item.name)}</Link>)}</section>)}</div><Link onClick={closeMenus} href="/produits" className="mega-cta"><span>{text.catalog}</span><b>{text.explore} <i>→</i></b></Link></div>}
  </header>;
}
