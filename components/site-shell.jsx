'use client';

import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import { Preloader } from './preloader';

export function SiteShell({ children, locale }) {
  return <><Preloader /><SiteHeader locale={locale} /><main>{children}</main><SiteFooter locale={locale} />
    <a className="whatsapp-float" href="https://wa.me/21620517450" target="_blank" rel="noopener noreferrer" aria-label={locale === 'en' ? 'Contact Freedom Distribution on WhatsApp' : 'Contacter Freedom Distribution sur WhatsApp'}>
      WhatsApp <span aria-hidden="true">&#8599;</span>
    </a>
  </>;
}
