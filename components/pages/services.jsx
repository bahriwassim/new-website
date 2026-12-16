import Link from 'next/link';
import { Breadcrumbs } from '../structured-data';
import { services } from '../../lib/services';
import { localPath } from '../../lib/site-routes';

export default function Services({ locale }) {
  const i = Number(locale === 'en');
  return <>
    <section className="page-hero"><Breadcrumbs locale={locale} items={[['Services', '/services']]} />
      <h1>{i ? 'Ophthalmic equipment services' : 'Services pour équipements ophtalmologiques'}</h1>
      <p>{i ? 'Tell us which equipment you use or plan to install and where your team is based.' : 'Indiquez le matériel concerné et le lieu d’intervention pour préciser votre demande.'}</p>
    </section>
    <section className="about-page-content services-grid">
      {services.map(service => <article id={service.id} key={service.id}><h2>{service.name[i]}</h2><p>{service.copy[i]}</p></article>)}
      <Link prefetch={true} href={localPath('/contact', locale)} className="cta">{i ? 'Contact Freedom Distribution' : 'Contacter Freedom Distribution'} <b>→</b></Link>
    </section>
  </>;
}
