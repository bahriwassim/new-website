import { brandSlug, pageMetadata } from '../../../lib/site-metadata';
import Link from 'next/link';import { notFound } from 'next/navigation';import { manufacturers,media,products } from '../../../lib/catalog';
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const brand = manufacturers.find(name => brandSlug(name) === slug);
  if (!brand) return {};
  const items = products.filter(product => product.brand === brand);
  const examples = items.slice(0, 3).map(product => product.name).join(', ');
  return pageMetadata({
    title: `${brand} – Catalogue ophtalmologique en Tunisie`,
    description: examples
      ? `Découvrez les références ${brand} distribuées par Freedom Distribution, dont ${examples}. Demandez un devis en Tunisie.`
      : `Renseignez-vous sur le matériel ophtalmologique ${brand} auprès de Freedom Distribution en Tunisie.`,
    path: `/fabricants/${slug}`,
    image: items[0] && media(items[0].image),
    index: Boolean(items.length)
  });
}

export function generateStaticParams(){return manufacturers.map(m=>({slug:brandSlug(m)}))} export default async function Maker({params}){const {slug}=await params;const name=manufacturers.find(m=>brandSlug(m)===slug);if(!name)notFound();const list=products.filter(p=>p.brand===name);return <><section className="maker-hero"><p className="kicker red">Fabricant partenaire</p><h1>{name}</h1><p>Technologies sélectionnées et distribuées par Freedom Distribution.</p></section><section className="maker-products"><div className="heading-row"><div><p className="kicker red">Solutions {name}</p><h2>Le catalogue {name}.</h2></div><Link className="cta" href={`/contact?brand=${slug}`}>Demander un devis →</Link></div>{list.length?<div className="catalog-grid">{list.map(p=><Link href={`/produits/${p.slug}`} className="catalog-card" key={p.slug}><div><img src={media(p.image)} alt={p.name}/></div><small>{p.category}</small><h2>{p.name}</h2><span>Voir le produit →</span></Link>)}</div>:<p className="empty">Les solutions de ce fabricant sont disponibles sur demande auprès de notre équipe.</p>}</section></>}
