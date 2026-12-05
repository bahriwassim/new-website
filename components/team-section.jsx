'use client';

import { media } from '../lib/catalog';
import { en } from '../lib/translations';
import { Reveal } from './reveal';
import { useLanguage } from './use-language';

const team = [
  { name: 'Amine Smaoui', role: 'Directeur général', image: 'team-amine.jpg' },
  { name: 'Eslem Zalila', role: 'Directrice administrative', image: 'team-eslem.jpg' },
  { name: 'Saifeddine Trabelsi', role: 'Spécialiste des applications cliniques', image: 'team-saifeddine.jpg' },
  { name: 'Mestiri Malek', role: 'Spécialiste des applications terrain', image: 'team-mestiri.jpg' },
  { name: 'Hmaidia Borhen', role: 'Ingénieur d’application', image: 'team-hmaidia.jpg' },
  { name: 'Mdallah Ahmed', role: 'Responsable Supply Chain & Affaires réglementaires', image: 'team-mdallah.jpg' },
  { name: 'Issam Mrabet', role: 'Commercial', image: 'team-issam.jpg' }
];

export function TeamSection() {
  const language = useLanguage();
  const translate = text => language === 'en' ? en[text] || text : text;

  return <section id="equipe" className="team-page" aria-labelledby="team-title" data-no-translate>
    <Reveal className="team-intro">
      <h2 id="team-title">{translate('Notre équipe')}</h2>
      <p>{translate('Une équipe pluridisciplinaire au service de l’ophtalmologie, de la précision clinique et de la performance technique.')}</p>
    </Reveal>
    <div className="team-grid">
      {team.map((member, index) => <Reveal className="team-member" key={member.name} delay={(index % 4) * .055}>
        <article className="team-card">
          <div className="team-photo"><img src={media(`site-media/images/${member.image}`)} alt="" loading="lazy" decoding="async"/></div>
          <div className="team-card-caption">
            <h3>{member.name}</h3>
            <p>{translate(member.role)}</p>
            <i>{translate('Portrait illustratif temporaire')}</i>
          </div>
        </article>
      </Reveal>)}
    </div>
  </section>;
}
