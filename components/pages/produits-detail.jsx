import descriptions from '../../lib/audit-descriptions.json';
import Link from 'next/link';
import { PdfBookReader } from '../pdf-book-reader';
import { ProductVideos } from '../product-videos';
import { Breadcrumbs, JsonLd } from '../structured-data';
import { absolute, brandSlug, productPath, whatsapp } from '../../lib/site-metadata';
import { localPath } from '../../lib/site-routes';
import { media, products } from '../../lib/catalog';
import { categoryPage, productCategoryPath } from '../../lib/catalogue-pages';
import { englishDescriptions, productDetails, productName, productType } from '../../lib/product-copy';
import { en } from '../../lib/translations';
import { englishOverviews } from '../../lib/product-overviews-en';

// Reader order is independent of the source cited by the technical table.
const raynerBrochure = { name: 'Brochure Rayner – Ophthalmic Solutions', file: 'revisions/sophi.pdf' };
const preferredFiles = {
  'meridian-5g': 'dec2026/meridian-5g.pdf',
  'takagi-om6': 'MICROSCOPE/TAKAGI/OM-6-EN-std-20240611.pdf',
  'takagi-om9': 'MICROSCOPE/TAKAGI/OM-9-EN-std-20240611.pdf',
  'takagi-om19': 'MICROSCOPE/TAKAGI/OM-19-EN-std-20240611.pdf'
};

function readerDocuments(product) {
  const documents = product.documents || [];
  const first = product.brand === 'Rayner' ? raynerBrochure
    : documents.find(item => item.file === preferredFiles[product.slug]);
  return first ? [first, ...documents.filter(item => item.file !== first.file)] : documents;
}

function englishDocument(name) {
  return name.replace(/^Fiche technique /, 'Datasheet: ').replace(/^Guide de chargement /, 'Loading guide: ')
    .replace(/^Brochure patient /, 'Patient brochure: ').replace(/^Brochure /, 'Brochure: ')
    .replace(/^Notice /, 'Instructions: ').replace(/^Spécifications /, 'Specifications: ')
    .replace(/^Catalogue /, 'Catalogue: ').replace(/extrait du catalogue /, 'catalogue extract: ')
    .replace(/^Fiche /, 'Datasheet: ')
    .replace('Anneaux et segments', 'Rings and segments').replace('implants PMMA', 'PMMA intraocular lenses')
    .replace('Rétracteur d’iris', 'Iris retractor').replace('des couteaux', 'knives').replace('gamme', 'range');
}

export default function ProductPage({ product, locale, meta }) {
  const english = locale === 'en';
  const t = (fr, en) => english ? en : fr;
  const href = path => localPath(path, locale);
  const name = productName(product, locale);
  const description = english ? englishDescriptions[product.slug] : product.description;
  const details = productDetails[product.slug]?.[locale];
  const categoryPath = productCategoryPath(product);
  const category = categoryPage(categoryPath.split('/').at(-1), locale);
  const associated = products.filter(item => item.slug !== product.slug && item.category === product.category)
    .sort((a, b) => Number(b.sub === product.sub) - Number(a.sub === product.sub)).slice(0, 3);
  const quote = href('/contact?product=' + product.slug);
  const wa = `${whatsapp}?text=${encodeURIComponent(t('Bonjour, je souhaite un devis pour ', 'Hello, I would like a quote for ') + name + '.')}`;
  const documents = readerDocuments(product).map(item => ({ ...item, name: english ? englishDocument(item.name) : item.name }));
  const audit = !english && descriptions[product.slug];
  const overview = details?.overview || (english
    ? `For ophthalmology professionals, ${name} is listed under ${productType(product, locale).toLowerCase()} in the Freedom Distribution catalogue.`
    : `Cette référence ${product.brand} s’adresse aux professionnels de l’ophtalmologie. Consultez sa gamme et ses documents pour comparer les configurations disponibles.`);

  return <>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Product', name,
      brand: { '@type': 'Brand', name: product.brand },
      category: t(product.category, en[product.category] || product.category),
      description: meta.description, image: absolute(media(product.image)), url: absolute(href(productPath(product))) }} />
    <section className="product-hero">
      <div>
        <Breadcrumbs locale={locale} items={[[t('Catalogue', 'Catalogue'), '/produits'], [category.name, categoryPath], [name, productPath(product)]]} />
        <p className="kicker red">{product.brand} · {t(product.category, en[product.category] || product.category)}</p>
        <h1>{name}</h1><p>{description}</p>
        <div className="hero-product-actions">
          <Link prefetch={true} className="cta" href={quote}>{t('Demander un devis', 'Request a quote')} <b>→</b></Link>
          {details && <a href="#technical" className="document-shortcut">{t('Caractéristiques', 'Specifications')}</a>}
          {documents.length > 0 && <a href="#documents" className="document-shortcut">{t('Brochures et fiches PDF', 'PDF brochures and datasheets')}</a>}
          {product.externalUrl && <a className="document-shortcut" href={product.externalUrl} target="_blank" rel="noreferrer">{t('Site du fabricant', 'Manufacturer website')} ↗</a>}
        </div>
      </div>
      <div className="product-hero-image"><img src={media(product.image)} alt={name} decoding="async" /></div>
    </section>
    <section className="product-info">
      <aside>
        <span>01</span><a href="#overview">{t('Présentation', 'Overview')}</a>
        {details && <><span>02</span><a href="#technical">{t('Caractéristiques', 'Specifications')}</a></>}
        <span>03</span><a href="#applications">{t('Applications', 'Applications')}</a>
        {documents.length > 0 && <><span>04</span><a href="#documents">{t('Documentation', 'Documentation')}</a></>}
      </aside>
      <div>
        <h2 id="overview">{t('Présentation', 'Overview')}</h2>
        {audit ? audit.split('\n').map(text => <p key={text}>{text}</p>) : <p>{overview}</p>}
        {!audit && !details && (english ? (englishOverviews[product.slug] && <p>{englishOverviews[product.slug]}</p>) : product.content?.map(paragraph => <p key={paragraph}>{paragraph}</p>))}
        {details && <section id="technical" className="product-section">
          <h3>{t('Caractéristiques techniques', 'Technical specifications')}</h3>
          <table className="product-specs"><tbody>{details.specs.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table>
          <p><a href={media(product.documents[0].file) + '#page=' + details.page}>{t(`Source : brochure fabricant, p. ${details.page} (PDF)`, `Source: manufacturer brochure, p. ${details.page} (PDF)`)}</a></p>
        </section>}
        <section id="applications" className="product-section">
          <h3>{t('Applications cliniques', 'Clinical applications')}</h3>
          <p>{details?.applications || description}</p>
        </section>
        <section className="product-section">
          <h3>{t('Ce que Freedom Distribution vous apporte', 'What Freedom Distribution provides')}</h3>
          <p>{t('Identifiez avec notre équipe la configuration et les modalités d’installation, de formation et de support technique qui s’appliquent à votre établissement.', 'Discuss the configuration and the installation, training and technical support options for your facility.')}</p>
          <Link href={href('/services')}>{t('Voir les services', 'View services')} →</Link>
        </section>
        <div className="info-grid">
          <article><small>{t('Fabricant', 'Manufacturer')}</small><b><Link href={href('/fabricants/' + brandSlug(product.brand))}>{product.brand}</Link></b></article>
          <article><small>{t('Catégorie', 'Category')}</small><b><Link href={href(categoryPath)}>{category.name}</Link></b></article>
          <article><small>{t('Famille', 'Product family')}</small><b>{productType(product, locale)}</b></article>
        </div>
        {documents.length > 0 && <section className="documents" id="documents">
          <h3>{t('Brochures et fiches techniques', 'Brochures and datasheets')}</h3>
          <PdfBookReader key={product.slug} documents={documents} locale={locale} productName={product.name} />
        </section>}
        {product.videos?.length > 0 && <section className="documents">
          <h3>{t('Vidéos du produit', 'Product videos')}</h3><ProductVideos videos={product.videos} locale={locale} />
        </section>}
        <div className="product-quote hero-product-actions product-action-bar">
          <Link prefetch={true} className="cta" href={quote}>{t('Demander un devis', 'Request a quote')} <b>→</b></Link>
          <a className="whatsapp-action" href={wa} target="_blank" rel="noopener noreferrer" aria-label={t('Nous contacter sur WhatsApp', 'Contact us on WhatsApp')}>WhatsApp ↗</a>
        </div>
      </div>
    </section>
    <section className="related">
      <h2>{t('Produits associés', 'Related products')}</h2>
      <div className="related-grid">{associated.map(item => <Link href={href(productPath(item))} key={item.slug}><img src={media(item.image)} alt={productName(item, locale)} loading="lazy"/><small>{item.brand}</small><h3>{productName(item, locale)}</h3></Link>)}</div>
    </section>
  </>;
}
