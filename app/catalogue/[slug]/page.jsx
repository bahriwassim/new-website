import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { getCatalogPage, catalogPages } from '../../../lib/navigation';
import { getLandingPage } from '../../../lib/catalogue-landings';
import { pageMetadata, productPath } from '../../../lib/site-metadata';
import { media } from '../../../lib/catalog';

export function generateStaticParams() {
  return catalogPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getCatalogPage(slug);
  if (!page) return {};
  const landing = getLandingPage(slug);
  return pageMetadata({
    title: landing?.title || page.name,
    description: landing?.description || page.description,
    path: `/catalogue/${slug}`,
    image: page.image ? media(page.image) : undefined,
    index: Boolean(landing)
  });
}

export default async function CatalogueFamilyPage({ params }) {
  const { slug } = await params;
  const page = getCatalogPage(slug);
  if (!page) notFound();
  const landing = getLandingPage(slug);
  if (page.href && !landing) redirect(page.href);

  return <>
    <section className="family-hero">
      <div>
        <Link className="breadcrumb" href="/produits">← Catalogue</Link>
        <p className="kicker red">Catalogue Freedom</p>
        <h1>{landing?.title || page.name}</h1>
        <p>{landing?.description || page.description}</p>
        {landing && <div className="about-actions">
          <Link className="cta" href={`/contact?family=${slug}`}>Demander un devis <b>→</b></Link>
          <Link className="arrow-link" href={landing.href}>Filtrer les produits <b>→</b></Link>
        </div>}
      </div>
      {page.image && <div className="family-hero-image"><img src={media(page.image)} alt={page.name}/></div>}
    </section>
    <section className="family-content">
      {page.items.length ? <>
        <p className="kicker red">Sous-catégories</p>
        <h2>Choisissez votre <em>catégorie.</em></h2>
        <div className={`family-grid${page.items.length === 4 ? ' family-grid-four' : ''}`}>
          {page.items.map(child => <Link href={`/catalogue/${child.slug}`} className="family-card" key={child.slug}>
            {child.image && <div className={`family-card-image${child.detailImage ? ' family-card-image-pair' : ''}`}>
              <img src={media(child.image)} alt={child.imageAlt || ''} loading="lazy" decoding="async"/>
              {child.detailImage && <img src={media(child.detailImage)} alt={child.detailAlt} loading="lazy" decoding="async"/>}
            </div>}
            {child.illustrative && <small className="family-card-image-note">Visuel illustratif</small>}
            <h3>{child.name}</h3><p>{child.description}</p><span>Découvrir <b>→</b></span>
          </Link>)}
        </div>
      </> : !landing && <div className="family-leaf">
        <p className="kicker red">Sélection Freedom</p>
        <h2>Une solution adaptée à votre pratique.</h2>
        <p>Notre équipe vous accompagne dans le choix de l’équipement, de l’instrument ou du consommable adapté à vos besoins cliniques.</p>
        <Link className="cta" href="/contact">Demander un devis <b>→</b></Link>
      </div>}
      {landing && <div className="family-product-list">
        <h2>Produits disponibles au catalogue</h2>
        <div className="catalog-grid">
          {landing.products.map(product => <Link href={productPath(product)} className="catalog-card" key={product.slug}>
            <div><img src={media(product.image)} alt={product.name} loading="lazy"/></div>
            <small>{product.brand}</small>
            <h3>{product.name}</h3>
            <span>Voir le produit <b>→</b></span>
          </Link>)}
        </div>
      </div>}
    </section>
  </>;
}
