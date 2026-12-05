import Link from 'next/link';
import { Reveal } from '../../components/reveal';
import { TeamSection } from '../../components/team-section';
import { media } from '../../lib/catalog';

import { pageMetadata } from '../../lib/site-metadata';

export const metadata = pageMetadata({
  title: 'À propos de Freedom Distribution',
  description: 'Découvrez Freedom Distribution, son équipe et ses activités dans la distribution de matériel ophtalmologique en Tunisie.',
  path: '/a-propos'
});

export default function AboutPage() {
  return <>
    <section className="page-hero about-hero">
      <p className="kicker red">Freedom Distribution</p>
      <h1>À propos<br/><em>de nous.</em></h1>
      <p>Une entreprise privée au service de l’ophtalmologie en Tunisie et en Afrique.</p>
    </section>
    <section className="about-page-content">
      <Reveal>
        <p className="kicker red">Notre entreprise</p>
        <h2>Des technologies médicales innovantes, au plus près des professionnels.</h2>
        <p>Freedom Distribution est une entreprise privée spécialisée dans la distribution d’équipements, d’implants, d’accessoires ophtalmiques et de technologies médicales innovantes en Tunisie et en Afrique.</p>
        <p>La société propose une large gamme d’accessoires chirurgicaux de haute qualité, sélectionnés auprès de partenaires qualifiés, expérimentés et certifiés, afin d’offrir un service optimal à ses partenaires.</p>
        <div className="about-actions">
          <Link className="cta" href="/contact">Parlons de vos besoins <b>→</b></Link>
          <Link className="arrow-link" href="#equipe">Rencontrer notre équipe <b>↓</b></Link>
        </div>
      </Reveal>
      <Reveal className="about-image" delay={.12}>
        <img src={media('produits/WhatsApp Image 2026-09-30 at 12.15.04.jpeg')} alt="Équipe médicale utilisant un microscope opératoire Leica" decoding="async"/>
      </Reveal>
    </section>
    <TeamSection/>
  </>;
}
