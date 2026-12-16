import Link from 'next/link';
import { Breadcrumbs } from '../structured-data';
import { brandSlug, productPath } from '../../lib/site-metadata';
import { products, media } from '../../lib/catalog';
import { localPath } from '../../lib/site-routes';
import { productName, productType } from '../../lib/product-copy';

export default function ManufacturerPage({ brand, locale, meta }) {
  const english = locale === 'en';
  const t = (fr, en) => english ? en : fr;
  const slug = brandSlug(brand);
  const list = products.filter(p => p.brand === brand);
  return <>
    <section className="maker-hero">
      <Breadcrumbs locale={locale} items={[[t('Fabricants', 'Manufacturers'), '/fabricants'], [brand, '/fabricants/' + slug]]}/>
      <p className="kicker red">{t('Fabricant', 'Manufacturer')}</p><h1>{brand}</h1><p>{meta.description}</p>
    </section>
    <section className="maker-products"><div className="heading-row"><h2>{t('Le catalogue', 'Catalogue')} {brand}</h2><Link prefetch={true} className="cta" href={localPath('/contact?brand=' + slug, locale)}>{t('Demander un devis', 'Request a quote')} →</Link></div>
      {list.length > 0 ? <div className="catalog-grid">{list.map(p => <Link href={localPath(productPath(p), locale)} className="catalog-card" key={p.slug}><div><img src={media(p.image)} alt={productName(p, locale)} loading="lazy"/></div><small>{productType(p, locale)}</small><h3>{productName(p, locale)}</h3><span>{t('Voir le produit', 'View product')} →</span></Link>)}</div> : <p className="empty">{t('Contactez notre équipe pour connaître les références disponibles.', 'Contact our team for model and availability information.')}</p>}
    </section>
  </>;
}
