import { NextResponse } from 'next/server';
import { legacyCataloguePath } from './lib/catalogue-pages';
import { frenchPath, localPath } from './lib/site-routes';
import { legacyProducts } from './lib/legacy-products';

const canonicalHost = 'www.freedomophtalmiques.com';

export function middleware(request) {
  const target = new URL(request.url);
  const path = target.pathname;
  const french = frenchPath(path);
  const locale = path === '/en' || path.startsWith('/en/') ? 'en' : 'fr';
  const host = (request.headers.get('host') || target.hostname).toLowerCase();
  const production = host === canonicalHost || host === 'freedomophtalmiques.com';
  let changed = false;
  if (production && (host !== canonicalHost || (request.headers.get('x-forwarded-proto') || target.protocol.replace(':', '')) === 'http')) {
    target.protocol = 'https:';
    target.hostname = canonicalHost;
    target.port = '';
    changed = true;
  }
  if (french === '/construction') {
    target.pathname = localPath('/', locale);
    changed = true;
  }
  if (french === '/produits') {
    const category = legacyCataloguePath(target.searchParams);
    if (category) {
      target.pathname = localPath(category, locale);
      for (const key of ['category', 'sub', 'family', 'brand', 'collection']) target.searchParams.delete(key);
      changed = true;
    }
  }
  if (french.startsWith('/produits/')) {
    const replacement = legacyProducts[french.slice('/produits/'.length)];
    if (replacement) {
      target.pathname = localPath('/produits/' + replacement, locale);
      changed = true;
    }
  }
  if (locale === 'en' && target.pathname === path) {
    const localized = localPath(french, locale);
    if (localized !== path) {
      target.pathname = localized;
      changed = true;
    }
  }
  return changed ? NextResponse.redirect(target, 301) : NextResponse.next();
}

export const config = { matcher: ['/((?!_next/|favicon.ico).*)'] };
