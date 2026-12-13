import { TeamSection } from '../team-section';
import { Breadcrumbs } from '../structured-data';

export default function TeamPage({ locale }) {
  const english = locale === 'en';
  return <>
    <section className="page-hero team-hero">
      <Breadcrumbs locale={locale} items={[[english ? 'Team' : 'Équipe', '/equipe']]}/>
      <p className="kicker red">Freedom Distribution</p>
      <h1>{english ? 'Our team' : 'Notre équipe'}</h1>
    </section>
    <TeamSection locale={locale}/>
  </>;
}
