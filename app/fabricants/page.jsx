import Link from 'next/link';
import { BrandLogo } from '../../components/brand-logo';
import { manufacturers, products } from '../../lib/catalog';

import { pageMetadata } from '../../lib/site-metadata';

export const metadata = pageMetadata({
  title: 'Fabricants de matériel ophtalmologique',
  description: 'Retrouvez les fabricants distribués par Freedom Distribution et leurs équipements, implants et instruments disponibles au catalogue.',
  path: '/fabricants'
});

export default function Manufacturers() {
  return <>
    <section className="page-hero">
      <p className="kicker red">Portfolio international</p>
      <h1>Nos fabricants<br/><em>partenaires.</em></h1>
      <p>Un portefeuille de technologies sélectionnées pour répondre aux exigences de l’ophtalmologie moderne.</p>
    </section>
    <section className="maker-grid">
      {manufacturers.map(name => {
        const count = products.filter(product => product.brand === name).length;
        return <Link href={`/fabricants/${name.toLowerCase().replaceAll(' ', '-')}`} key={name}>
          <BrandLogo name={name}/>
          <p>{count ? `${count} produit${count > 1 ? 's' : ''} au catalogue` : 'Partenaire de référence'}</p>
          <span>Explorer →</span>
        </Link>;
      })}
    </section>
  </>;
}
