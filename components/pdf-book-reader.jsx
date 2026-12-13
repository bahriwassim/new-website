'use client';

import { useMemo, useState } from 'react';
import { media } from '../lib/catalog';

export function PdfBookReader({ documents, locale, productName }) {
  const t = (fr, en) => locale === 'en' ? en : fr;
  const [selected, setSelected] = useState(0);
  const [page, setPage] = useState(1);
  const document = documents[selected];
  const source = useMemo(() => `${media(document.file)}#page=${page}&view=FitH&toolbar=0&navpanes=0`, [document.file, page]);

  function chooseDocument(event) {
    setSelected(Number(event.target.value));
    setPage(1);
  }

  return <section className="pdf-book" aria-label={t("Lecteur de documents PDF", "PDF document viewer")}>
    <div className="pdf-book-toolbar">
      <label htmlFor="pdf-select">{t("Document à lire", "Document to read")}</label>
      <select id="pdf-select" value={selected} onChange={chooseDocument}>
        {documents.map((item, index) => <option value={index} key={item.file}>{item.name}</option>)}
      </select>
      <div className="pdf-page-controls">
        <button type="button" onClick={() => setPage(value => Math.max(1, value - 1))} disabled={page <= 1} aria-label={t("Page précédente", "Previous page")}>‹</button>
        <span>Page {page}</span>
        <button type="button" onClick={() => setPage(value => value + 1)} aria-label={t("Page suivante", "Next page")}>›</button>
      </div>
      <a href={media(document.file)} download>{t(`Télécharger ${documents.length === 1 && document.name.startsWith("Brochure") ? "la brochure " + productName : "le document " + document.name} (PDF)`, `Download ${document.name} (PDF)`)}</a>
    </div>
    <iframe key={source} title={t(`Lecture : ${document.name}`, `Read: ${document.name}`)} src={source} className="pdf-book-page" loading="lazy" />
  </section>;
}
