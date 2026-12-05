import { Reveal } from '../../components/reveal';
import { TeamSection } from '../../components/team-section';

import { pageMetadata } from '../../lib/site-metadata';

export const metadata = pageMetadata({
  title: 'Équipe et accompagnement en ophtalmologie',
  description: 'Découvrez l’équipe commerciale et technique de Freedom Distribution, au service des établissements d’ophtalmologie en Tunisie.',
  path: '/equipe'
});

export default function TeamPage() {
  return <>
    <section className="page-hero team-hero">
      <p className="kicker red">Freedom Distribution</p>
      <h1>Une équipe engagée<br/><em>à vos côtés.</em></h1>
    </section>
    <TeamSection/>
    <section className="team-note">
      <Reveal><p className="kicker red">Notre promesse</p><h2>Une présence locale.<br/><em>Une expertise spécialisée.</em></h2></Reveal>
    </section>
  </>;
}
