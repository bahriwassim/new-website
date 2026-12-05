'use client';

import { useState } from 'react';
import { useLanguage } from './use-language';

const copy = {
  fr: {
    name: 'Nom et prénom', organization: 'Établissement', email: 'Email professionnel',
    interest: 'Produit ou fabricant', message: 'Votre besoin', send: 'Ouvrir ma demande dans ma messagerie',
    note: 'Votre messagerie ouvrira un email prérempli que vous pourrez envoyer à notre équipe.',
    retry: 'Rouvrir le brouillon', copy: 'Copier la demande', copied: 'Demande copiée.',
    copyError: 'La copie a échoué. Vous pouvez ouvrir le brouillon ou écrire à l’adresse indiquée.',
    subject: 'Demande de devis ophtalmologie'
  },
  en: {
    name: 'Full name', organization: 'Organisation', email: 'Work email',
    interest: 'Product or manufacturer', message: 'Your requirements', send: 'Open quote request in my email app',
    note: 'Your email app will open a draft that you can send to our team.',
    retry: 'Reopen draft', copy: 'Copy request', copied: 'Request copied.',
    copyError: 'The request could not be copied. Open the draft or write to the email address shown.',
    subject: 'Ophthalmology quote request'
  }
};

export function QuoteForm({ interest, email }) {
  const text = copy[useLanguage()];
  const [draft, setDraft] = useState(null);
  const [feedback, setFeedback] = useState('');

  function prepareDraft(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const product = fields.get('interest').trim();
    const subject = product ? `${text.subject} – ${product}` : text.subject;
    const body = [
      `${text.name} — ${fields.get('name').trim()}`,
      `${text.organization} — ${fields.get('organization').trim()}`,
      `${text.email} — ${fields.get('email').trim()}`,
      `${text.interest} — ${product}`,
      '',
      fields.get('message').trim()
    ].join('\r\n');
    const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFeedback('');
    setDraft({ href, body });
    window.location.href = href;
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft.body);
      setFeedback(text.copied);
    } catch {
      setFeedback(text.copyError);
    }
  }

  return <form onSubmit={prepareDraft} data-no-translate>
    <p className="wide quote-form-note">{text.note}</p>
    <label>{text.name}<input name="name" autoComplete="name" maxLength={120} required/></label>
    <label>{text.organization}<input name="organization" autoComplete="organization" maxLength={160}/></label>
    <label>{text.email}<input name="email" type="email" autoComplete="email" maxLength={254} required/></label>
    <label>{text.interest}<input name="interest" defaultValue={interest} maxLength={160}/></label>
    <label className="wide">{text.message}<textarea name="message" maxLength={1400} required/></label>
    <button className="cta wide" type="submit">{text.send} <span aria-hidden="true">→</span></button>
    {draft && <div className="wide quote-draft">
      <a href={draft.href}>{text.retry}</a>
      <button type="button" onClick={copyDraft}>{text.copy}</button>
      <p role="status">{feedback}</p>
    </div>}
  </form>;
}
