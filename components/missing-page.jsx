'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { localPath } from '../lib/site-routes';
import styles from './missing-page.module.css';

export default function MissingPage({ locale }) {
  const en = locale === 'en';
  const eye = useRef(null);

  function look(event) {
    const node = eye.current;
    const box = node.getBoundingClientRect();
    const dx = event.clientX - box.left - box.width / 2;
    const dy = event.clientY - box.top - box.height / 2;
    const scale = 17 / Math.max(box.width, Math.hypot(dx, dy));
    node.style.setProperty('--x', dx * scale + '%');
    node.style.setProperty('--y', dy * scale + '%');
  }

  return (
    <section className={styles.page} onPointerMove={look} onPointerDown={look}>
      <title>{en ? '404 · Page not found | Freedom Distribution' : '404 · Page introuvable | Freedom Distribution'}</title>
      <div className={styles.chart} aria-hidden="true">
        <span>4</span>
        <svg ref={eye} viewBox="0 0 200 200" className={styles.eye}>
          <circle cx="100" cy="100" r="93" fill="white" stroke="currentColor" strokeWidth="14"/>
          <g className={styles.lids}>
            <g className={styles.gaze}>
              <circle cx="100" cy="100" r="54" fill="#e00026"/>
              <circle cx="100" cy="100" r="38" fill="currentColor"/>
              <circle cx="85" cy="83" r="12" fill="white"/>
              <circle cx="115" cy="115" r="5" fill="white"/>
            </g>
          </g>
          <path className={styles.wink} d="M45 108 Q100 75 155 108" stroke="currentColor" strokeWidth="12" strokeLinecap="round" fill="none"/>
        </svg>
        <span>4</span>
      </div>
      <p className={styles.label}>{en ? 'Error 404 · Page not found' : 'Erreur 404 · Page introuvable'}</p>
      <h1>{en ? 'Your eyesight is fine.' : 'Votre vue va très bien.'}</h1>
      <p className={styles.copy}>{en ? 'We can’t see this page either.' : 'Nous non plus, on ne voit pas cette page.'}</p>
      <div className={styles.actions}>
        <Link href={localPath('/', locale)}>{en ? 'Back home' : 'Retour à l’accueil'} <span aria-hidden="true">→</span></Link>
        <Link href={localPath('/produits', locale)}>{en ? 'Browse the catalogue' : 'Voir le catalogue'}</Link>
      </div>
    </section>
  );
}
