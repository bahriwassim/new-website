import { salesEmail } from '../../../lib/contact-details';

const fields = { name: 120, organization: 160, email: 254, interest: 160, message: 1400 };

export async function POST(request) {
  if (Number(request.headers.get('content-length')) > 12000) return Response.json({ error: 'invalid' }, { status: 413 });

  let input;
  try {
    input = await request.json();
  } catch {
    return Response.json({ error: 'invalid' }, { status: 400 });
  }

  if (!input || typeof input !== 'object' || input.website) {
    return Response.json({ error: 'invalid' }, { status: 400 });
  }

  const quote = {};
  for (const [key, limit] of Object.entries(fields)) {
    if (typeof input[key] !== 'string' || input[key].length > limit) {
      return Response.json({ error: 'invalid' }, { status: 400 });
    }
    quote[key] = input[key].trim();
  }

  if (!quote.name || !quote.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quote.email)) {
    return Response.json({ error: 'invalid' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM_EMAIL;
  if (!apiKey || !from) return Response.json({ error: 'unavailable' }, { status: 503 });

  const subject = quote.interest ? 'Demande de devis – ' + quote.interest.replace(/[\r\n]+/g, ' ') : 'Demande de devis ophtalmologie';
  const text = [
    'Nom : ' + quote.name,
    'Établissement : ' + quote.organization,
    'E-mail : ' + quote.email,
    'Produit ou fabricant : ' + quote.interest,
    '',
    quote.message
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + apiKey, 'Content-Type': 'application/json',
        ...(/^[a-f0-9-]{36}$/i.test(input.requestId || '') && { 'Idempotency-Key': 'quote/' + input.requestId })
      },
      body: JSON.stringify({ from, to: [salesEmail], reply_to: quote.email, subject, text }),
      signal: AbortSignal.timeout(10000)
    });
    if (response.ok) return Response.json({ sent: true });
    console.error('Quote email provider response:', response.status);
  } catch (error) {
    console.error('Quote email transport failed:', error.name);
  }

  return Response.json({ error: 'unavailable' }, { status: 502 });
}
