import Link from 'next/link';
import { localPath } from '../lib/site-routes';

const solutions = [
  ['implants-intraoculaires', 'Implants intraoculaires', 'Intraocular lenses'],
  ['explorations-fonctionnelles', 'Exploration & diagnostic', 'Diagnostic equipment'],
  ['chirurgie', 'Chirurgie', 'Surgery'], ['oct', 'OCT', 'OCT'],
  ['microscopes-operatoires', 'Microscopes opératoires', 'Operating microscopes'],
  ['appareils-de-chirurgie', 'Appareils de chirurgie', 'Surgical systems'],
  ['dry-eye', 'Dry Eye', 'Dry Eye']
];

export function SiteFooter({ locale }) {
  const t = (fr, en) => locale === 'en' ? en : fr;
  const href = path => localPath(path, locale);
  return <footer className="site-footer">
    <div className="footer-brand"><Link href={href('/')} className="wordmark"><img src="/media/cropped-logo-retina-final-freedom-medical-ophtalmologies%20(1).png" alt="Freedom Distribution" loading="lazy"/></Link><p>{t('Freedom Distribution distribue des technologies ophtalmologiques en Tunisie et en Afrique.', 'Freedom Distribution distributes ophthalmic technologies in Tunisia and Africa.')}</p><a className="footer-phone" href="tel:+21673226630">+216 73 226 630</a><a className="footer-phone" href="tel:+21620517450">+216 20 517 450</a></div>
    <div><b>Freedom Distribution</b><Link href={href('/a-propos')}>{t('À propos de nous', 'About us')}</Link><Link href={href('/a-propos#equipe')}>{t('Notre équipe', 'Our team')}</Link><Link href={href('/fabricants')}>{t('Nos fabricants', 'Our manufacturers')}</Link><Link href={href('/services')}>Services</Link><Link prefetch={true} href={href('/contact')}>Contact</Link></div>
    <div><b>Solutions</b>{solutions.map(([slug, fr, en]) => <Link key={slug} href={href('/catalogue/' + slug)}>{t(fr, en)}</Link>)}</div>
    <div className="footer-addresses"><b>{t('Nos implantations', 'Our locations')}</b><address><strong>Sousse</strong>Immeuble Freedom<br/>Av. Ibn Jazzar, 4000 Sousse</address><address><strong>Tunis</strong>Avenue 9 Avril N° 167<br/>Tunis</address><address><strong>Sfax</strong>IMM El Borj · Bloc B<br/>Bureau N° B4, Sfax</address></div>
    <div className="copyright"><a href="mailto:smaoui.amine@freedomophtalmiques.com">smaoui.amine@freedomophtalmiques.com</a><span>© 2026 Freedom Distribution<br/>{t('Tous droits réservés.', 'All rights reserved.')}</span><a href="https://www.stiky-consulting.com/">{t('Développé par Stiky Consulting', 'Developed by Stiky Consulting')}</a></div>
  </footer>;
}
