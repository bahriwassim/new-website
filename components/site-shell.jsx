'use client';

import { usePathname } from 'next/navigation';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import { Preloader } from './preloader';

export function SiteShell({ children, locale }) {
  const product = /^\/(?:produits|en\/products)\/[^/]+$/.test(usePathname() || '');
  return <><Preloader /><SiteHeader locale={locale} /><main>{children}</main><SiteFooter locale={locale} />
    <a className={product ? 'whatsapp-float whatsapp-float-product' : 'whatsapp-float'} href="https://wa.me/21620517450" target="_blank" rel="noopener noreferrer" aria-label={locale === 'en' ? 'Contact Freedom Distribution on WhatsApp' : 'Contacter Freedom Distribution sur WhatsApp'}>
      WhatsApp <span aria-hidden="true">&#8599;</span>
    </a>
  </>;
}
