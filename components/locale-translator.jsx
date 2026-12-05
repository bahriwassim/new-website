'use client';

import { useEffect } from 'react';
import { en } from '../lib/translations';

const fr = Object.fromEntries(Object.entries(en).map(([source, translated]) => [translated, source]));

function translatePage(locale) {
  const translate = locale === 'en';
  document.documentElement.lang = locale;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement?.closest('script,style,noscript,svg,[data-no-translate]')) continue;
    const current = node.nodeValue;
    const trimmed = current.trim();
    if (!trimmed) continue;
    const source = fr[trimmed] ?? trimmed;
    const value = translate ? (en[source] ?? trimmed) : source;
    const leading = current.match(/^\s*/)?.[0] ?? '';
    const trailing = current.match(/\s*$/)?.[0] ?? '';
    const next = `${leading}${value}${trailing}`;
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  const attributes = ['alt', 'aria-label', 'placeholder', 'title'];
  document.querySelectorAll(attributes.map(name => `[${name}]`).join(',')).forEach(element => {
    if (element.closest('[data-no-translate]')) return;
    attributes.forEach(name => {
      if (!element.hasAttribute(name)) return;
      const current = element.getAttribute(name);
      const source = fr[current] ?? current;
      const next = translate ? (en[source] ?? current) : source;
      if (element.getAttribute(name) !== next) element.setAttribute(name, next);
    });
  });
}

export function LocaleTranslator() {
  useEffect(() => {
    const applySavedLanguage = () => translatePage(localStorage.getItem('freedom-locale') === 'en' ? 'en' : 'fr');
    applySavedLanguage();
    const observer = new MutationObserver(applySavedLanguage);
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
    window.addEventListener('freedom-locale-change', applySavedLanguage);
    return () => {
      observer.disconnect();
      window.removeEventListener('freedom-locale-change', applySavedLanguage);
    };
  }, []);

  return null;
}
