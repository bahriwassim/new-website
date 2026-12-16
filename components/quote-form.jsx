'use client';

const copy = {
  fr: {
    name: 'Nom et prénom', organization: 'Établissement', email: 'Email professionnel',
    interest: 'Produit ou fabricant', message: 'Votre besoin', send: 'Envoyer ma demande',
    subject: 'Demande de devis ophtalmologie'
  },
  en: {
    name: 'Full name', organization: 'Organisation', email: 'Work email',
    interest: 'Product or manufacturer', message: 'Your requirements', send: 'Send my request',
    subject: 'Ophthalmology quote request'
  }
};

export function QuoteForm({ interest, email, locale }) {
  const text = copy[locale];
  function setSubject(event) {
    const fields = event.currentTarget.elements;
    const product = fields.namedItem('interest').value.trim();
    fields.namedItem('_subject').value = product ? `${text.subject} – ${product}` : text.subject;
  }

  return <form action={`https://formsubmit.co/${email}`} method="post" onSubmit={setSubject} data-no-translate>
    <input type="hidden" name="_subject" value={text.subject}/>
    <input type="hidden" name="_template" value="table"/>
    <div hidden><input name="_honey" autoComplete="off" tabIndex={-1}/></div>
    <label>{text.name}<input name="name" autoComplete="name" maxLength={120} required/></label>
    <label>{text.organization}<input name="organization" autoComplete="organization" maxLength={160}/></label>
    <label>{text.email}<input name="email" type="email" autoComplete="email" maxLength={254} required/></label>
    <label>{text.interest}<input name="interest" defaultValue={interest} maxLength={160}/></label>
    <label className="wide">{text.message}<textarea name="message" maxLength={1400} required/></label>
    <button className="cta wide" type="submit">{text.send} <span aria-hidden="true">→</span></button>
  </form>;
}
