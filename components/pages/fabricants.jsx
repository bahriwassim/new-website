import Link from 'next/link';
import { BrandLogo } from '../brand-logo';
import { Breadcrumbs } from '../structured-data';
import { manufacturers, products } from '../../lib/catalog';
import { brandSlug } from '../../lib/site-metadata';
import { localPath } from '../../lib/site-routes';

export default function Manufacturers({ locale }) {
  const english = locale === 'en';
  return <>
    <section className="page-hero">
      <Breadcrumbs locale={locale} items={[[english ? 'Manufacturers' : 'Fabricants', '/fabricants']]}/>
      <h1>{english ? 'Our manufacturers' : 'Nos fabricants'}</h1>
      <p>{english ? 'Browse manufacturers and their ophthalmic equipment, lenses and surgical instruments.' : 'Consultez les fabricants et leurs gammes d’équipements, d’implants et d’instruments ophtalmologiques.'}</p>
    </section>
    <section className="maker-grid">{manufacturers.map(name => {
      const count = products.filter(product => product.brand === name).length;
      return <Link href={localPath('/fabricants/' + brandSlug(name), locale)} key={name}><BrandLogo name={name}/>
        <p>{count ? (english ? `${count} product${count > 1 ? 's' : ''}` : `${count} produit${count > 1 ? 's' : ''}`) : (english ? 'Contact us for availability' : 'Disponibilité sur demande')}</p>
        <span>{english ? 'Explore' : 'Explorer'} →</span>
      </Link>;
    })}</section>
  </>;
}
