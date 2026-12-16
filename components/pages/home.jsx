import Link from 'next/link';
import { Reveal } from '../reveal';
import { HomeSchema } from '../structured-data';
import { manufacturers, media, products } from '../../lib/catalog';
import { brandSlug } from '../../lib/site-metadata';
import { localPath } from '../../lib/site-routes';
import { productName } from '../../lib/product-copy';
import { en } from '../../lib/translations';
import { services } from '../../lib/services';

const leicaImage = '/site-assets/microscope-operatoire-leica-chirurgie-ophtalmologique.webp';
const solutions = [
  ['implants-intraoculaires', 'Implants intraoculaires', 'Intraocular lenses', 'Implants pour la chirurgie de la cataracte.', 'Intraocular lenses for cataract surgery.', 'Voir les implants intraoculaires', 'View intraocular lenses', 'expertise-exam.jpg', 'Examen ophtalmologique avec un instrument de mesure', 'Ophthalmic examination with a measuring instrument'],
  ['explorations-fonctionnelles', 'Exploration & diagnostic', 'Diagnostic equipment', 'Imagerie et équipements pour l’examen ophtalmologique.', 'Imaging and equipment for ophthalmic examination.', 'Voir les OCT et équipements de diagnostic', 'View OCT and diagnostic equipment', 'expertise-diagnostics.jpg', 'Équipement de diagnostic ophtalmologique', 'Ophthalmic diagnostic equipment'],
  ['chirurgie', 'Chirurgie de la rétine', 'Retinal surgery', 'Instruments, fluides et gaz pour la chirurgie ophtalmologique.', 'Instruments, fluids and gases for ophthalmic surgery.', 'Voir le matériel de chirurgie ophtalmologique', 'View ophthalmic surgical equipment', 'expertise-surgery.jpg', 'Équipe chirurgicale travaillant au microscope opératoire', 'Surgical team working at an operating microscope'],
  ['dry-eye', 'Dry Eye', 'Dry Eye', 'Équipements d’évaluation et de prise en charge de l’œil sec.', 'Equipment for dry eye assessment and management.', 'Voir les solutions Dry Eye', 'View Dry Eye equipment', 'expertise-dry-eye.jpg', 'Examen des yeux par un professionnel de santé', 'Eye examination by a healthcare professional'],
  ['microscopes-operatoires', 'Microscopes opératoires', 'Operating microscopes', 'Microscopes pour la chirurgie ophtalmologique.', 'Microscopes for ophthalmic surgery.', 'Voir les microscopes opératoires', 'View operating microscopes', 'expertise-operating-microscope.png', 'Microscope opératoire dans une salle de chirurgie', 'Operating microscope in a surgical theatre'],
  ['appareils-de-chirurgie', 'Phacoémulsification et vitrectomie', 'Phacoemulsification and vitrectomy', 'Plateformes pour la chirurgie de la cataracte et de la rétine.', 'Platforms for cataract and retinal surgery.', 'Voir les appareils de phacoémulsification et de vitrectomie', 'View phacoemulsification and vitrectomy systems', 'expertise-phaco-vitrectomy.png', 'Plateforme de phacoémulsification et de vitrectomie', 'Phacoemulsification and vitrectomy platform']
];

const about = [
  'Freedom Distribution distribue du matériel ophtalmologique en Tunisie et en Afrique auprès des cabinets, cliniques et hôpitaux. Son catalogue couvre les implants intraoculaires, les systèmes OCT et autres équipements de diagnostic, les plateformes de phacoémulsification et de vitrectomie, les microscopes opératoires et les solutions dédiées à l’œil sec. Ses implantations à Sousse, Tunis et Sfax permettent aux professionnels d’échanger avec l’équipe sur leurs projets. Le conseil porte sur le choix du matériel. Les modalités d’installation, de formation et de support technique sont précisées selon l’équipement et les besoins de l’établissement.',
  'Freedom Distribution supplies ophthalmic equipment to practices, clinics and hospitals in Tunisia and Africa. Its catalogue covers intraocular lenses, OCT systems and other diagnostic equipment, phacoemulsification and vitrectomy platforms, operating microscopes and dry eye equipment. The company’s locations in Sousse, Tunis and Sfax give eye care professionals points of contact for their equipment projects. The team can discuss equipment selection and the needs of each facility. Installation, training and technical support arrangements depend on the equipment and the facility’s requirements.'
];

export default function Home({ locale = 'fr' }) {
  const i = Number(locale === 'en');
  const t = (fr, english) => i ? english : fr;
  const href = path => localPath(path, locale);
  const quote = t('Demander un devis', 'Request a quote');
  const featured = products.filter(product => ['rayone-hydrophobic-aspheric', 'casia-2', 'revo-fc130'].includes(product.slug));

  return <>
    <HomeSchema />
    <section className="hero-premium">
      <video className="hero-video" autoPlay muted loop playsInline preload="metadata" poster={leicaImage} aria-hidden="true">
        <source src={'/site-assets/hero-motion-mobile.mp4'} type="video/mp4" media="(max-width: 767px)"/>
        <source src={media('produits/hero-motion.mp4')} type="video/mp4"/>
      </video>
      <div className="hero-copy"><div className="hero-intro">
        <p className="kicker">Freedom Distribution</p>
        <h1>{t('Matériel ophtalmologique', 'Ophthalmic equipment')}<br/><em>{t('en Tunisie et en Afrique.', 'in Tunisia and Africa.')}</em></h1>
        <p>{t('Freedom Distribution, partenaire MedTech dédié aux équipements, implants et technologies ophtalmologiques de précision pour les cabinets, cliniques et hôpitaux.', 'Freedom Distribution is a MedTech partner supplying precision ophthalmic equipment, implants and technologies for practices, clinics and hospitals.')}</p>
        <div className="hero-actions"><Link prefetch={true} className="cta" href={href('/contact')}>{quote} <b>→</b></Link><Link className="link-light" href={href('/produits')}>{t('Voir le catalogue', 'View the catalogue')} <b>↗</b></Link></div>
      </div></div>
      <a className="hero-scroll" href="#partners"><span>{t('Défiler', 'Scroll')}</span><i aria-hidden="true">↓</i></a>
    </section>

    <section className="manufacturer-strip" id="partners">
      <div className="partner-showcase">
        <Reveal className="partner-copy"><p className="kicker red">{t('Partenaires internationaux', 'International partners')}</p><h2>{t('Les fabricants', 'Manufacturers')}<br/><em>{t('de notre catalogue.', 'in our catalogue.')}</em></h2><p>{t('Consultez les gammes d’équipements et les brochures par fabricant.', 'Browse equipment ranges and brochures by manufacturer.')}</p><Link className="arrow-link" href={href('/fabricants')}>{t('Voir tous les fabricants', 'View all manufacturers')} <b>→</b></Link></Reveal>
        <Reveal className="partner-visual" delay={.12}><figure className="home-feature-photo"><img src={leicaImage} width={1600} height={1066} loading="lazy" decoding="async" alt={t('Un professionnel utilise un microscope opératoire Leica', 'A clinician using a Leica operating microscope')}/><figcaption>{t('Microscope opératoire Leica', 'Leica operating microscope')}</figcaption></figure></Reveal>
      </div>
      <div className="logo-flow">{[...manufacturers, ...manufacturers].map((name, index) => <Link href={href('/fabricants/' + brandSlug(name))} key={`${name}-${index}`} tabIndex={index >= manufacturers.length ? -1 : undefined} aria-hidden={index >= manufacturers.length || undefined}>{name}</Link>)}</div>
    </section>
    <section id="about" className="about-section"><Reveal><p className="kicker red">{t('À propos de nous', 'About us')}</p><h2>Freedom Distribution,<br/><em>{t('partenaire de votre pratique.', 'your partner in practice.')}</em></h2><p>{about[i]}</p></Reveal></section>
    <section id="solutions" className="solution-section">
      <Reveal><h2>{t('Équipements et implants', 'Equipment and implants')}<br/><em>{t('pour l’ophtalmologie.', 'for ophthalmology.')}</em></h2></Reveal>
      <div className="solution-grid-next">{solutions.map(([slug, frName, enName, frCopy, enCopy, frCta, enCta, image, frAlt, enAlt], index) =>
        <Reveal key={slug} delay={index * .08}><Link href={href('/catalogue/' + slug)} className={'solution-tile tile-' + index}><div><h3>{t(frName, enName)}</h3><p>{t(frCopy, enCopy)}</p><b>{t(frCta, enCta)} <span aria-hidden="true">→</span></b></div><img src={media('site-media/images/' + image)} alt={t(frAlt, enAlt)} loading="lazy"/></Link></Reveal>
      )}</div>
    </section>
    <section className="feature-products"><div className="heading-row"><Reveal><h2>{t('Nos solutions phares.', 'Featured solutions.')}</h2></Reveal><Link href={href('/produits')} className="arrow-link">{t('Explorer tous les produits', 'Explore all products')} <b>→</b></Link></div>
      <div className="featured-grid">{featured.map((product, index) => <Reveal key={product.slug} delay={index * .07}><Link href={href('/produits/' + product.slug)} className="product-tile"><div className="product-photo"><img src={media(product.image)} alt={productName(product, locale)} loading="lazy"/></div><small>{product.brand} · {t(product.category, en[product.category])}</small><h3>{product.name}</h3><span>{t('Voir le produit', 'View product')} <b>↗</b></span></Link></Reveal>)}</div>
    </section>
    <section id="services" className="value-section"><Reveal><h2>{t('Au-delà du produit', 'Beyond the product')}</h2></Reveal><div className="value-list">{services.map(service => <Reveal key={service.id}><article><h3><Link href={href('/services#' + service.id)}>{service.name[i]} <span aria-hidden="true">→</span></Link></h3><p>{service.copy[i]}</p></article></Reveal>)}</div></section>
    <section className="cta-panel"><Reveal><h2>{t('Un besoin spécifique ?', 'Have a specific requirement?')}</h2><Link prefetch={true} className="cta" href={href('/contact')}>{quote} <b>→</b></Link></Reveal></section>
  </>;
}
