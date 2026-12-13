'use client';

import { usePathname } from 'next/navigation';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import { Preloader } from './preloader';

export function SiteShell({ children, locale }) {
  const product = /^\/(?:produits|en\/products)\/[^/]+$/.test(usePathname() || '');
  return <><Preloader /><SiteHeader locale={locale} /><main>{children}</main><SiteFooter locale={locale} />
    <a className={product ? 'whatsapp-float whatsapp-float-product' : 'whatsapp-float'} href="https://wa.me/21620517450" target="_blank" rel="noopener noreferrer" aria-label={locale === 'en' ? 'Contact Freedom Distribution on WhatsApp' : 'Contacter Freedom Distribution sur WhatsApp'}>
      <span className="whatsapp-label">WhatsApp ↗</span>
      <svg className="whatsapp-icon" hidden aria-hidden="true" width="27" height="27" viewBox="0 0 24 24" fill="none">
        <path d="M4 17.4 2.6 22l4.9-1.3A9.8 9.8 0 1 0 4 17.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/>
        <path fill="currentColor" d="M8.4 6.8c.4-.2 1-.1 1.2.4l1 2.3c.2.5-.3 1-.9 1.6a8 8 0 0 0 3.7 3.3l1.1-1.3c.2-.2.5-.2.8-.1l2.2 1.1c.5.3.2 1.5-.2 2-1 1.3-2.6 1.4-4.8.4-2.8-1.2-5.5-4.2-5.8-6.6-.2-1.2.5-2.5 1.7-3.1Z"/>
      </svg>
    </a>
  </>;
}
