'use client';

import { media } from '../lib/catalog';
import { en } from '../lib/translations';
import { Reveal } from './reveal';

const team = [
  { name: 'Amine Smaoui', role: 'Directeur général', portrait: 'amine-smaoui' },
  { name: 'Eslem Zalila', role: 'Directrice administrative', image: 'team-eslem.jpg' },
  { name: 'Saifeddine Trabelsi', role: 'Spécialiste des applications cliniques', portrait: 'saifeddine-trabelsi' },
  { name: 'Mestiri Malek', role: 'Spécialiste des applications terrain', image: 'team-mestiri.jpg' },
  { name: 'Hmaidia Borhen', role: 'Ingénieur d’application', image: 'team-hmaidia.jpg' },
  { name: 'Mdallah Ahmed', role: 'Responsable Supply Chain & Affaires réglementaires', portrait: 'mdallah-ahmed' },
  { name: 'Issam Mrabet', role: 'Commercial', image: 'team-issam.jpg' }
];

export function TeamSection({ locale: language }) {
  const translate = text => language === 'en' ? en[text] || text : text;

  const portraitAlt = member => {
    if (!member.portrait) return translate('Portrait illustratif temporaire');
    const role = translate(member.role);
    return language === 'en'
      ? member.name + ', ' + role + ' at Freedom Distribution'
      : member.name + ', ' + role[0].toLowerCase() + role.slice(1) + ' de Freedom Distribution';
  };

  return <section id="equipe" className="team-page" aria-labelledby="team-title" data-no-translate>
    <Reveal className="team-intro">
      <h2 id="team-title">{translate('Notre équipe')}</h2>
      <p>{translate('Une équipe pluridisciplinaire au service de l’ophtalmologie, de la précision clinique et de la performance technique.')}</p>
    </Reveal>
    <div className="team-grid">
      {team.map((member, index) => <Reveal className="team-member" key={member.name} delay={(index % 4) * .055}>
        <article className="team-card">
          <div className="team-photo"><img src={member.portrait ? `/site-assets/${member.portrait}.webp` : media(`site-media/images/${member.image}`)} alt={portraitAlt(member)} width={member.portrait ? 800 : undefined} height={member.portrait ? 1000 : undefined} loading="lazy" decoding="async"/></div>
          <div className="team-card-caption">
            <h3>{member.name}</h3>
            <p>{translate(member.role)}</p>
            {!member.portrait && <i>{translate('Portrait illustratif temporaire')}</i>}
          </div>
        </article>
      </Reveal>)}
    </div>
  </section>;
}
