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

  const subject = quote.interest ? 'Demande de devis – ' + quote.interest.replace(/[\r\n]+/g, ' ') : 'Demande de devis ophtalmologie';

  try {
    const response = await fetch('https://formsubmit.co/ajax/' + salesEmail, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Referer: request.headers.get('referer') || request.url
      },
      body: JSON.stringify({ ...quote, _subject: subject, _replyto: quote.email, _template: 'table' }),
      signal: AbortSignal.timeout(10000)
    });
    const result = await response.json();
    if (response.ok && (result.success === true || result.success === 'true')) {
      return Response.json({ sent: true });
    }
    console.error('Quote email provider response:', response.status);
  } catch (error) {
    console.error('Quote email transport failed:', error.name);
  }

  return Response.json({ error: 'unavailable' }, { status: 502 });
}
