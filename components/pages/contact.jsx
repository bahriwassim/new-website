import { QuoteForm } from '../quote-form';
import { Breadcrumbs } from '../structured-data';
import { manufacturers, products } from '../../lib/catalog';
import { categoryPage, categoryPages } from '../../lib/catalogue-pages';
import { brandSlug, salesEmail, whatsapp } from '../../lib/site-metadata';
import { productName } from '../../lib/product-copy';

export default function ContactPage({ locale }) {
  const interests = {
    product: Object.fromEntries(products.map(item => [item.slug, productName(item, locale)])),
    brand: Object.fromEntries(manufacturers.map(name => [brandSlug(name), name])),
    family: Object.fromEntries(categoryPages.map(({ slug }) => [slug, categoryPage(slug, locale).name]))
  };
  const english = locale === 'en';
  return <section className="contact-page">
    <div>
      <div className="quote-heading">
        <Breadcrumbs locale={locale} items={[[english ? 'Contact & quotes' : 'Contact et devis', '/contact']]}/>
        <p className="kicker red">Freedom Distribution</p>
        <h1>{english ? 'Request a quote for' : 'Demander un devis'}<br/><em>{english ? 'ophthalmic equipment.' : 'en ophtalmologie.'}</em></h1>
      </div>
      <p>{english ? 'Tell us which equipment you need and where your facility is based. Our teams are located in Sousse, Tunis and Sfax.' : 'Indiquez le matériel recherché et les besoins de votre établissement. Nos équipes sont présentes à Sousse, Tunis et Sfax.'}</p>
      <a href="tel:+21673226630">+216 73 226 630</a><a href={`mailto:${salesEmail}`}>{salesEmail}</a><a href={whatsapp}>WhatsApp ↗</a>
    </div>
    <QuoteForm email={salesEmail} interests={interests} locale={locale}/>
  </section>;
}
