import { CatalogClient } from '../catalog-client';
import { Breadcrumbs } from '../structured-data';
import { products } from '../../lib/catalog';

export default function ProductsPage({ locale, query }) {
  const english = locale === 'en';
  return <>
    <section className="page-hero">
      <Breadcrumbs locale={locale} items={[['Catalogue', '/produits']]}/>
      <h1>{english ? 'Ophthalmic equipment catalogue' : 'Catalogue de matériel ophtalmologique'}</h1>
      <p>{english ? 'Explore equipment, lenses and instruments distributed by Freedom Distribution.' : 'Explorez les équipements, implants et instruments distribués par Freedom Distribution.'}</p>
    </section>
    <section className="catalog-wrap"><CatalogClient products={products} locale={locale} initialBrand={typeof query.brand === 'string' ? query.brand : ''}/></section>
  </>;
}
