'use client';

import { ProductSearch } from './product-search';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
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
  const header = useRef(null);
  const desktopTrigger = useRef(null);
  const mobileTrigger = useRef(null);
  const pathname = usePathname();
  const canonical = frenchPath(pathname || '/');
  useEffect(() => {
    if (!mega && !open) return;
    function dismiss(event) {
      if (event.type === 'pointerdown' && header.current?.contains(event.target)) return;
      if (event.type === 'keydown' && event.key !== 'Escape') return;
      setMega(false);
      setOpen(false);
      if (event.type === 'keydown') {
        const trigger = open ? mobileTrigger : desktopTrigger;
        trigger.current?.focus();
      }
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', dismiss);
    };
  }, [mega, open]);
  const text = copy[locale];
  const href = path => localPath(path, locale);
  const translate = ({ name, slug }) => locale === 'en' ? itemLabels[slug] || en[name] || name : name;
  const closeMenus = () => { setMega(false); setOpen(false); };
  const languages = <div className="languages" aria-label={locale === 'en' ? 'Language' : 'Langue'}>
    <Link href={canonical} hrefLang="fr" lang="fr" aria-current={locale === 'fr' ? 'page' : undefined} className={locale === 'fr' ? 'active' : ''} onClick={closeMenus}>FR</Link>
    <i aria-hidden="true">/</i>
    <Link href={localPath(canonical, 'en')} hrefLang="en" lang="en" aria-current={locale === 'en' ? 'page' : undefined} className={locale === 'en' ? 'active' : ''} onClick={closeMenus}>EN</Link>
  </div>;

  const catalogueLabel = locale === 'en' ? 'View the full catalogue' : 'Voir tout le catalogue';
  const sectionPath = section => href('/catalogue/' + section.slug);
  const itemPath = item => href(item.href?.startsWith('/produits/') ? item.href : '/catalogue/' + item.slug);

  return <header ref={header} className={`site-header ${open ? 'header-open' : ''}`}>
    <Link href={href('/')} className="wordmark" aria-label="Freedom Distribution" onClick={closeMenus}><img src="/media/cropped-logo-retina-final-freedom-medical-ophtalmologies%20(1).png" alt="Freedom Distribution"/></Link>
    <nav id="site-navigation" onClick={event => { if (event.target.closest("a")) closeMenus(); }}><div className="nav-mobile-languages">{languages}</div><Link href={href('/')}>{text.home}</Link><Link href={href('/a-propos')}>{text.about}</Link><Link href={href('/#solutions')}>{text.solutions}</Link><button ref={desktopTrigger} className="desktop-products-toggle" onClick={() => setMega(value => !value)} aria-expanded={mega} aria-controls="desktop-catalogue-menu">{text.products} <b aria-hidden="true">⌄</b></button>
    {open && <div className="mobile-catalogue-menu">
      <Link className="mobile-catalogue-all" href={href('/produits')}>{catalogueLabel} <span aria-hidden="true">→</span></Link>
      {megaMenu.map(section => <details key={section.slug}>
        <summary>{translate(section)}</summary>
        <Link href={sectionPath(section)}>{locale === 'en' ? 'View category' : 'Voir la catégorie'} <span aria-hidden="true">→</span></Link>
        {section.items.map(item => <Link href={itemPath(item)} key={item.slug}>{translate(item)}</Link>)}
      </details>)}
    </div>}<Link href={href('/fabricants')}>{text.makers}</Link><Link href={href('/services')}>{text.services}</Link><Link prefetch={true} href={href('/contact')}>{text.contact}</Link></nav>
    <ProductSearch locale={locale} closeMenus={closeMenus}/>
    <div className="nav-right">{languages}<Link prefetch={true} className="cta small" href={href('/contact')}>{text.quote} <b>↗</b></Link></div>
    <button ref={mobileTrigger} className="hamburger" onClick={() => { setMega(false); setOpen(value => !value); }} aria-label="Menu" aria-expanded={open} aria-controls="site-navigation">{open ? '×' : '☰'}</button>
    {mega && <div className="mega mega-seven" id="desktop-catalogue-menu"><div className="mega-groups">{megaMenu.map(section => <section key={section.slug}><Link className="mega-title" onClick={closeMenus} href={sectionPath(section)}><strong>{translate(section)}</strong></Link>{section.items.map(item => <Link onClick={closeMenus} href={itemPath(item)} key={item.slug}>{translate(item)}</Link>)}</section>)}</div><Link onClick={closeMenus} href={href('/produits')} className="mega-cta"><span>{text.catalog}</span><b>{catalogueLabel} <i>→</i></b></Link></div>}
  </header>;
}
