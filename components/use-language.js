'use client';

import { useSyncExternalStore } from 'react';

function getLanguage() {
  return localStorage.getItem('freedom-locale') === 'en' ? 'en' : 'fr';
}

function subscribe(update) {
  window.addEventListener('freedom-locale-change', update);
  window.addEventListener('storage', update);
  return () => {
    window.removeEventListener('freedom-locale-change', update);
    window.removeEventListener('storage', update);
  };
}

export function useLanguage() {
  return useSyncExternalStore(subscribe, getLanguage, () => 'fr');
}
