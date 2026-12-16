'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';

const formId = '564b838c43005d7a4038f51455fefa2a';

const copy = {
  fr: {
    name: 'Nom et prénom', organization: 'Établissement', email: 'Email professionnel',
    interest: 'Produit ou fabricant', message: 'Votre besoin', send: 'Envoyer ma demande', sending: 'Envoi en cours…',
    sent: 'Le service d’envoi a accepté votre demande.',
    failed: 'Envoi non confirmé. Vos informations sont conservées sur cette page. Vous pouvez ouvrir le brouillon et l’envoyer directement à',
    retry: 'Ouvrir dans ma messagerie', copy: 'Copier la demande', copied: 'Demande copiée.',
    copyError: 'La copie a échoué. Vous pouvez ouvrir le brouillon ou écrire à l’adresse indiquée.',
    subject: 'Demande de devis ophtalmologie'
  },
  en: {
    name: 'Full name', organization: 'Organisation', email: 'Work email',
    interest: 'Product or manufacturer', message: 'Your requirements', send: 'Send my request', sending: 'Sending…',
    sent: 'The email service accepted your request.',
    failed: 'Delivery unconfirmed. Your details are still on this page. Open the draft and send it directly to',
    retry: 'Open in my email app', copy: 'Copy request', copied: 'Request copied.',
    copyError: 'The request could not be copied. Open the draft or write to the email address shown.',
    subject: 'Ophthalmology quote request'
  }
};

function InterestField({ interests, pending }) {
  const params = useSearchParams();
  const value = ['product', 'brand', 'family'].map(key => {
    const slug = params.get(key);
    return Object.hasOwn(interests[key], slug) ? interests[key][slug] : '';
  }).find(Boolean) || '';
  return <input key={value} readOnly={pending} name="interest" defaultValue={value} maxLength={160}/>;
}

export function QuoteForm({ interests, email, locale }) {
  const text = copy[locale];
  const [draft, setDraft] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [status, setStatus] = useState('idle');

  async function sendQuote(event) {
    event.preventDefault();
    if (status === 'sending' || status === 'sent') return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const payload = Object.fromEntries(fields);
    if (payload._honey) return;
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
      const response = await fetch(`https://formsubmit.co/ajax/${formId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...payload, _subject: subject, _replyto: payload.email }),
        signal: AbortSignal.timeout(8000)
      });
      const result = await response.json();
      if (!response.ok || ![true, 'true'].includes(result.success) || /activat|confirm your/i.test(result.message || '')) {
        throw new Error('Unconfirmed submission');
      }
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

  function clearResult() {
    if (status === 'sent' || status === 'failed') {
      setStatus('idle');
      setDraft(null);
    }
  }

  return <form action={`https://formsubmit.co/${formId}`} method="post" onSubmit={sendQuote} onInput={clearResult} data-no-translate>
    <input type="hidden" name="_subject" value={text.subject}/>
    <input type="hidden" name="_template" value="table"/>
    <div hidden><input readOnly={status === 'sending'} name="_honey" autoComplete="off" tabIndex={-1}/></div>
    <label>{text.name}<input readOnly={status === 'sending'} name="name" autoComplete="name" maxLength={120} required/></label>
    <label>{text.organization}<input readOnly={status === 'sending'} name="organization" autoComplete="organization" maxLength={160}/></label>
    <label>{text.email}<input readOnly={status === 'sending'} name="email" type="email" autoComplete="email" maxLength={254} required/></label>
    <label>{text.interest}<Suspense fallback={<input readOnly={status === 'sending'} name="interest" maxLength={160}/>}>
      <InterestField interests={interests} pending={status === 'sending'}/>
    </Suspense></label>
    <label className="wide">{text.message}<textarea readOnly={status === 'sending'} name="message" maxLength={1400} required/></label>
    <button className="cta wide" type="submit" disabled={status === 'sending' || status === 'sent'}>{status === 'sending' ? text.sending : text.send} <span aria-hidden="true">→</span></button>
    {status === 'sent' && <p className="wide quote-form-note" role="status">{text.sent}</p>}
    {draft && <div className="wide quote-draft">
      <p role="alert">{text.failed} {email}.</p>
      <a href={draft.href}>{text.retry}</a>
      <button type="button" onClick={copyDraft}>{text.copy}</button>
      <p role="status">{feedback}</p>
    </div>}
  </form>;
}
