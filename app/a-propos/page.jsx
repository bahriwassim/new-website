import Link from 'next/link';
import { Reveal } from '../../components/reveal';
import { TeamSection } from '../../components/team-section';
import { media } from '../../lib/catalog';
import { pageMetadata } from '../../lib/site-metadata';

const heroImage = media('produits/WhatsApp Image 2026-09-30 at 12.15.04.jpeg');

export const metadata = pageMetadata({
  title: 'À propos de Freedom Distribution',
  description: 'Découvrez Freedom Distribution, son équipe et ses activités dans la distribution de matériel ophtalmologique en Tunisie.',
  path: '/a-propos',
  image: heroImage
});

export default function AboutPage() {
  return <>
    <section className="about-hero">
      <Reveal className="about-hero-copy">
        <p className="kicker">À propos de Freedom Distribution</p>
        <h1>Au service des professionnels <em>de la vision.</em></h1>
        <p>Nous distribuons des équipements, des implants et des instruments ophtalmologiques en Tunisie et en Afrique.</p>
        <div className="about-actions">
          <Link className="cta" href="/contact">Parlons de vos besoins <b aria-hidden="true">→</b></Link>
          <Link className="about-team-link" href="#equipe">Rencontrer notre équipe <b aria-hidden="true">↓</b></Link>
        </div>
      </Reveal>
      <Reveal className="about-hero-visual" delay={.12}>
        <img src={heroImage} alt="Équipe médicale utilisant un microscope opératoire Leica" fetchPriority="high" decoding="async"/>
      </Reveal>
    </section>
    <section className="about-page-content about-company">
      <Reveal>
        <p className="kicker red">Notre entreprise</p>
        <h2>Des technologies médicales innovantes, au plus près des professionnels.</h2>
      </Reveal>
      <Reveal delay={.1}>
        <p>Freedom Distribution est une entreprise privée spécialisée dans la distribution d’équipements, d’implants, d’accessoires ophtalmiques et de technologies médicales innovantes en Tunisie et en Afrique.</p>
        <p>La société propose une large gamme d’accessoires chirurgicaux de haute qualité, sélectionnés auprès de partenaires qualifiés, expérimentés et certifiés, afin d’offrir un service optimal à ses partenaires.</p>
      </Reveal>
    </section>
    <TeamSection/>
  </>;
}
