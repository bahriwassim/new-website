import Link from 'next/link';
import { absolute, logo, salesEmail, siteName, siteUrl } from '../lib/site-metadata';
import { localPath } from '../lib/site-routes';

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export function HomeSchema() {
  const locations = [
    ['Sousse', 'Immeuble Freedom, Av. Ibn Jazzar', '4000'],
    ['Tunis', 'Avenue 9 Avril N° 167'],
    ['Sfax', 'IMM El Borj, Bloc B, Bureau B4']
  ];
  return <JsonLd data={{
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': `${siteUrl}/#organisation`, name: siteName, url: siteUrl, logo: absolute(logo),
        email: salesEmail, telephone: ['+21673226630', '+21620517450'], areaServed: ['Tunisia', 'Africa'],
        location: locations.map(([name, streetAddress, postalCode]) => ({
          '@type': 'Place', name, address: { '@type': 'PostalAddress', streetAddress, addressLocality: name, addressCountry: 'TN', ...(postalCode && { postalCode }) }
        })) },
      { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: siteUrl, name: siteName, inLanguage: ['fr', 'en'], publisher: { '@id': `${siteUrl}/#organisation` } }
    ]
  }} />;
}

export function Breadcrumbs({ locale, items }) {
  const crumbs = [[locale === 'en' ? 'Home' : 'Accueil', '/'], ...items];
  return <>
    <nav className="breadcrumb" aria-label={locale === 'en' ? 'Breadcrumb' : 'Fil d’Ariane'}>
      {crumbs.map(([name, path], i) => <span key={path}>{i > 0 && <span aria-hidden="true"> / </span>}{i === crumbs.length - 1 ? <span aria-current="page">{name}</span> : <Link href={localPath(path, locale)}>{name}</Link>}</span>)}
    </nav>
    <JsonLd data={{
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: crumbs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(localPath(path, locale)) }))
    }} />
  </>;
}
