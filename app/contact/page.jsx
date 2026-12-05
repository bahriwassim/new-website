import { QuoteForm } from '../../components/quote-form';
import { manufacturers, products } from '../../lib/catalog';
import { landingPages } from '../../lib/catalogue-landings';
import { brandSlug, pageMetadata, salesEmail } from '../../lib/site-metadata';

export const metadata = pageMetadata({
  title: 'Demander un devis pour du matériel ophtalmologique',
  description: 'Contactez Freedom Distribution pour un devis sur les équipements, implants et instruments ophtalmologiques en Tunisie.',
  path: '/contact'
});

export default async function ContactPage({ searchParams }) {
  const { brand, product, family } = await searchParams;
  const interest = products.find(item => item.slug === product)?.name ||
    manufacturers.find(name => brandSlug(name) === brand) ||
    (Object.hasOwn(landingPages, family) ? landingPages[family].title : '');

  return <section className="contact-page">
    <div>
      <p className="kicker red">Freedom Distribution</p>
      <h1>Demander un devis<br/><em>en ophtalmologie.</em></h1>
      <p>Indiquez le matériel recherché et les besoins de votre établissement. Notre équipe commerciale vous répondra par email.</p>
      <a href="tel:+21673226630">+216 73 226 630</a>
      <a href={`mailto:${salesEmail}`}>{salesEmail}</a>
    </div>
    <QuoteForm key={interest} email={salesEmail} interest={interest}/>
  </section>;
}
