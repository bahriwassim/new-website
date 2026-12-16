import Link from 'next/link';
import { Breadcrumbs } from '../structured-data';
import { categoryPage } from '../../lib/catalogue-pages';
import { productPath } from '../../lib/site-metadata';
import { productName } from '../../lib/product-copy';
import { localPath } from '../../lib/site-routes';
import { media } from '../../lib/catalog';

export default function CatalogueFamilyPage({ page, locale }) {
  const english = locale === 'en';
  const t = (fr, en) => english ? en : fr;
  const href = path => localPath(path, locale);
  return <>
    <section className="family-hero">
      <div>
        <Breadcrumbs locale={locale} items={[[t('Catalogue', 'Catalogue'), '/produits'], [page.name, '/catalogue/' + page.slug]]}/>
        <p className="kicker red">{t('Catalogue Freedom', 'Freedom Catalogue')}</p>
        <h1>{page.name}</h1><p>{page.description}</p>
        <div className="about-actions"><Link prefetch={true} className="cta" href={href('/contact?family=' + page.slug)}>{t('Demander un devis', 'Request a quote')} <b>→</b></Link></div>
      </div>
      {page.image && <div className="family-hero-image"><img src={media(page.image)} alt={page.name} decoding="async"/></div>}
    </section>
    <section className="family-content">
      {page.items.length > 0 && <>
        <h2>{t('Sous-catégories', 'Subcategories')}</h2>
        <div className={`family-grid${page.items.length === 4 ? ' family-grid-four' : ''}`}>
          {page.items.map(({ slug }) => {
            const child = categoryPage(slug, locale);
            return <Link href={href('/catalogue/' + slug)} className="family-card" key={slug}>
              {child.image && <div className={`family-card-image${child.detailImage ? ' family-card-image-pair' : ''}`}>
                <img src={media(child.image)} alt={english ? child.name : (child.imageAlt || child.name)} loading="lazy" decoding="async"/>
                {child.detailImage && <img src={media(child.detailImage)} alt={english ? child.detailImage.includes('pms603') ? 'Freedom PMS603 intraocular lens' : 'Freedom PCC603H intraocular lens' : child.detailAlt} loading="lazy" decoding="async"/>}
              </div>}
              {child.illustrative && <small className="family-card-image-note">{t('Visuel illustratif', 'Illustrative image')}</small>}
              <h3>{child.name}</h3><p>{child.description}</p><span>{t('Découvrir', 'Explore')} <b>→</b></span>
            </Link>;
          })}
        </div>
      </>}
      {page.products.length > 0 && <div className="family-product-list">
        <h2>{t('Produits au catalogue', 'Products in the catalogue')}</h2>
        <div className="catalog-grid">
          {page.products.map(product => <Link href={href(productPath(product))} className="catalog-card" key={product.slug}>
            <div><img src={media(product.image)} alt={productName(product, locale)} loading="lazy"/></div>
            <small>{product.brand}</small><h3>{productName(product, locale)}</h3><span>{t('Voir le produit', 'View product')} <b>→</b></span>
          </Link>)}
        </div>
      </div>}
      {page.products.length === 0 && page.items.length === 0 && <p>{t('Contactez notre équipe pour connaître les références et leur disponibilité.', 'Contact our team for model and availability information.')}</p>}
    </section>
  </>;
}
