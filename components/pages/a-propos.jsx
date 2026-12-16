import Link from 'next/link';
import { Reveal } from '../reveal';
import { TeamSection } from '../team-section';
import { Breadcrumbs } from '../structured-data';
import { media } from '../../lib/catalog';
import { localPath } from '../../lib/site-routes';

const hero = media('site-media/images/expertise-surgery.jpg');

export default function AboutPage({ locale }) {
  const english = locale === 'en';
  const t = (fr, en) => english ? en : fr;
  return <>
    <section className="about-hero">
      <Reveal className="about-hero-copy">
        <Breadcrumbs locale={locale} items={[[t('À propos', 'About'), '/a-propos']]}/>
        <p className="kicker">Freedom Distribution</p>
        <h1>{t('Au service des professionnels ', 'Supporting ')}<em>{t('de la vision.', 'eye care professionals.')}</em></h1>
        <p>{t('Nous distribuons des équipements, des implants et des instruments ophtalmologiques en Tunisie et en Afrique.', 'We distribute ophthalmic equipment, implants and instruments in Tunisia and Africa.')}</p>
        <div className="about-actions">
          <Link prefetch={true} className="cta" href={localPath('/contact', locale)}>{t('Parlons de vos besoins', 'Tell us what you need')} <b aria-hidden="true">→</b></Link>
          <a className="about-team-link" href="#equipe">{t('Rencontrer notre équipe', 'Meet our team')} <b aria-hidden="true">↓</b></a>
        </div>
      </Reveal>
      <Reveal className="about-hero-visual" delay={.12}><img src={hero} alt={t('Équipe chirurgicale travaillant au microscope opératoire', 'Surgical team working at an operating microscope')} fetchPriority="high" decoding="async"/></Reveal>
    </section>
    <section className="about-page-content about-company">
      <Reveal><h2>{t('Nos implantations', 'Our locations')}</h2></Reveal>
      <Reveal delay={.1}><p>{t('Nos équipes à Sousse, Tunis et Sfax accompagnent les cabinets, cliniques et hôpitaux dans le choix de leur matériel ophtalmologique.', 'Our teams in Sousse, Tunis and Sfax help ophthalmology practices, clinics and hospitals select equipment.')}</p><Link className="arrow-link" href={localPath('/services', locale)}>{t('Découvrir nos services', 'Explore our services')} →</Link></Reveal>
    </section>
    <TeamSection locale={locale}/>
  </>;
}
