import { CatalogClient } from '../../components/catalog-client';
import { products } from '../../lib/catalog';
import { pageMetadata } from '../../lib/site-metadata';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  return pageMetadata({
    title: 'Catalogue de matériel ophtalmologique',
    description: 'Trouvez des implants intraoculaires, de l’équipement de diagnostic et des instruments de chirurgie par catégorie et fabricant. Demandez un devis en Tunisie.',
    path: '/produits',
    index: !['category', 'sub', 'brand', 'collection'].some(key => params[key])
  });
}

export default function ProductsPage() {
  return <>
    <section className="page-hero"><p className="kicker red">Catalogue Freedom</p><h1>Catalogue de matériel<br/><em>ophtalmologique.</em></h1><p>Explorez les solutions distribuées par Freedom Distribution.</p></section>
    <section className="catalog-wrap"><CatalogClient products={products}/></section>
  </>;
}
