'use client';

import { useRef, useState } from 'react';

const copy = {
  fr: {
    name: 'Nom et prénom', organization: 'Établissement', email: 'Email professionnel',
    interest: 'Produit ou fabricant', message: 'Votre besoin', send: 'Envoyer ma demande', sending: 'Envoi en cours…',
    sent: 'Votre demande de devis a été envoyée.',
    failed: 'L’envoi depuis le site a échoué. Réessayez ou ouvrez votre demande dans votre messagerie.',
    retry: 'Ouvrir dans ma messagerie', copy: 'Copier la demande', copied: 'Demande copiée.',
    copyError: 'La copie a échoué. Vous pouvez ouvrir le brouillon ou écrire à l’adresse indiquée.',
    subject: 'Demande de devis ophtalmologie'
  },
  en: {
    name: 'Full name', organization: 'Organisation', email: 'Work email',
    interest: 'Product or manufacturer', message: 'Your requirements', send: 'Send my request', sending: 'Sending…',
    sent: 'Your quote request has been sent.',
    failed: 'The website could not send your request. Try again or open the draft in your email app.',
    retry: 'Open in my email app', copy: 'Copy request', copied: 'Request copied.',
    copyError: 'The request could not be copied. Open the draft or write to the email address shown.',
    subject: 'Ophthalmology quote request'
  }
};

export function QuoteForm({ interest, email, locale }) {
  const text = copy[locale];
  const [draft, setDraft] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [status, setStatus] = useState('idle');
  const submission = useRef(null);

  async function sendQuote(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const payload = Object.fromEntries(fields);
    const fingerprint = JSON.stringify(payload);
    if (submission.current?.fingerprint !== fingerprint) {
      submission.current = { fingerprint, requestId: crypto.randomUUID() };
    }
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
    setDraft(null);
    setStatus('sending');
    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, requestId: submission.current.requestId })
      });
      const result = await response.json();
      if (!response.ok || result.sent !== true) throw new Error('Quote not sent');
      form.reset();
      submission.current = null;
      setStatus('sent');
    } catch {
      setDraft({ href, body });
      setStatus('failed');
    }
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft.body);
      setFeedback(text.copied);
    } catch {
      setFeedback(text.copyError);
    }
  }

  return <form onSubmit={sendQuote} data-no-translate>
    <div hidden><input name="website" autoComplete="off" tabIndex={-1}/></div>
    <label>{text.name}<input name="name" autoComplete="name" maxLength={120} required/></label>
    <label>{text.organization}<input name="organization" autoComplete="organization" maxLength={160}/></label>
    <label>{text.email}<input name="email" type="email" autoComplete="email" maxLength={254} required/></label>
    <label>{text.interest}<input name="interest" defaultValue={interest} maxLength={160}/></label>
    <label className="wide">{text.message}<textarea name="message" maxLength={1400} required/></label>
    <button className="cta wide" type="submit" disabled={status === 'sending'}>{status === 'sending' ? text.sending : text.send} <span aria-hidden="true">→</span></button>
    {status === 'sent' && <p className="wide quote-form-note" role="status">{text.sent}</p>}
    {draft && <div className="wide quote-draft">
      <p role="alert">{text.failed}</p>
      <a href={draft.href}>{text.retry}</a>
      <button type="button" onClick={copyDraft}>{text.copy}</button>
      <p role="status">{feedback}</p>
    </div>}
  </form>;
}
