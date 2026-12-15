'use client';

import { en } from '../lib/translations';
import { Reveal } from './reveal';

const team = [
  { name: 'Amine Smaoui', role: 'Directeur général' },
  { name: 'Eslem Zalila', role: 'Directrice administrative' },
  { name: 'Saifeddine Trabelsi', role: 'Spécialiste des applications cliniques' },
  { name: 'Mestiri Malek', role: 'Spécialiste des applications terrain' },
  { name: 'Hmaidia Borhen', role: 'Ingénieur d’application' },
  { name: 'Mdallah Ahmed', role: 'Responsable Supply Chain & Affaires réglementaires' },
  { name: 'Issam Mrabet', role: 'Commercial' }
];

export function TeamSection({ locale: language }) {
  const translate = text => language === 'en' ? en[text] || text : text;

  return <section id="equipe" className="team-page" aria-labelledby="team-title" data-no-translate>
    <Reveal className="team-intro">
      <h2 id="team-title">{translate('Notre équipe')}</h2>
      <p>{translate('Une équipe pluridisciplinaire au service de l’ophtalmologie, de la précision clinique et de la performance technique.')}</p>
    </Reveal>
    <div className="team-grid">
      {team.map((member, index) => <Reveal className="team-member" key={member.name} delay={(index % 4) * .055}>
        <article className="team-card">
          <div className="team-photo">
            <img src="/site-assets/team-silhouette.svg" alt="" width="400" height="500"/>
          </div>
          <div className="team-card-caption">
            <h3>{member.name}</h3>
            <p>{translate(member.role)}</p>
          </div>
        </article>
      </Reveal>)}
    </div>
  </section>;
}
