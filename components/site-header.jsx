'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { megaMenu } from '../lib/navigation';
import { en } from '../lib/translations';
import { frenchPath, localPath } from '../lib/site-routes';

const copy = {
  fr: {home:'Accueil',about:'À propos',solutions:'Solutions',products:'Produits',makers:'Fabricants',services:'Services',contact:'Contact',quote:'Demander un devis',catalog:'CATALOGUE FREEDOM',explore:'Explorer toutes nos technologies'},
  en: {home:'Home',about:'About',solutions:'Solutions',products:'Products',makers:'Manufacturers',services:'Services',contact:'Contact',quote:'Request a quote',catalog:'FREEDOM CATALOGUE',explore:'Explore all our technologies'}
};
const itemLabels = { 'laser-ppr': 'Retinal photocoagulation', 'instruments-appasamy': 'Appassamy instruments', 'instruments-pricon': 'Pricon instruments', 'produits-de-contraste': 'Contrast agents' };

export function SiteHeader({ locale }) {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const pathname = usePathname();
  const canonical = frenchPath(pathname || '/');
  const text = copy[locale];
  const href = path => localPath(path, locale);
  const translate = ({ name, slug }) => locale === 'en' ? itemLabels[slug] || en[name] || name : name;
  const closeMenus = () => { setMega(false); setOpen(false); };
  const languages = <div className="languages" aria-label={locale === 'en' ? 'Language' : 'Langue'}>
    <Link href={canonical} hrefLang="fr" lang="fr" aria-current={locale === 'fr' ? 'page' : undefined} className={locale === 'fr' ? 'active' : ''} onClick={closeMenus}>FR</Link>
    <i aria-hidden="true">/</i>
    <Link href={localPath(canonical, 'en')} hrefLang="en" lang="en" aria-current={locale === 'en' ? 'page' : undefined} className={locale === 'en' ? 'active' : ''} onClick={closeMenus}>EN</Link>
  </div>;

  return <header className={`site-header ${open ? 'header-open' : ''}`}>
    <Link href={href('/')} className="wordmark" aria-label="Freedom Distribution" onClick={closeMenus}><img src="/media/cropped-logo-retina-final-freedom-medical-ophtalmologies%20(1).png" alt="Freedom Distribution"/></Link>
    <nav onClick={closeMenus}><div className="nav-mobile-languages">{languages}</div><Link href={href('/')}>{text.home}</Link><Link href={href('/a-propos')}>{text.about}</Link><Link href={href('/#solutions')}>{text.solutions}</Link><button onClick={event => {event.stopPropagation(); setMega(value => !value);}} aria-expanded={mega}>{text.products} <b>⌄</b></button><Link href={href('/fabricants')}>{text.makers}</Link><Link href={href('/services')}>{text.services}</Link><Link href={href('/contact')}>{text.contact}</Link></nav>
    <div className="nav-right">{languages}<Link className="cta small" href={href('/contact')}>{text.quote} <b>↗</b></Link></div>
    <button className="hamburger" onClick={() => setOpen(value => !value)} aria-label="Menu" aria-expanded={open}>{open ? '×' : '☰'}</button>
    {mega && <div className="mega mega-seven"><div className="mega-groups">{megaMenu.map(section => <section key={section.slug}><Link className="mega-title" onClick={closeMenus} href={href('/catalogue/' + section.slug)}><strong>{translate(section)}</strong></Link>{section.items.map(item => <Link onClick={closeMenus} href={href(item.href?.startsWith('/produits/') ? item.href : '/catalogue/' + item.slug)} key={item.slug}>{translate(item)}</Link>)}</section>)}</div><Link onClick={closeMenus} href={href('/produits')} className="mega-cta"><span>{text.catalog}</span><b>{text.explore} <i>→</i></b></Link></div>}
  </header>;
}
