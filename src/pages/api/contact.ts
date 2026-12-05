// Contact endpoint (server only). Resend over fetch, no SDK. Keys come from env, never the client.
import type { APIRoute } from 'astro';

export const prerender = false;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const GET: APIRoute = () => json({ ok: false, error: 'method_not_allowed' }, 405);

export const POST: APIRoute = async ({ request }) => {
  try {
    return await handle(request);
  } catch (err) {
    console.error('[contact] unexpected error:', err instanceof Error ? err.message : err);
    return json({ ok: false, error: 'server_error' }, 500);
  }
};

async function handle(request: Request): Promise<Response> {
  let data: Record<string, string> = {};
  try {
    const type = request.headers.get('content-type') || '';
    data = type.includes('json') ? await request.json() : Object.fromEntries(await request.formData()) as Record<string, string>;
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  if (data.website) return json({ ok: true }); // honeypot: pretend success, send nothing

  const name = String(data.name || '').trim().slice(0, 120);
  const email = String(data.email || '').trim().slice(0, 200);
  const message = String(data.message || '').trim().slice(0, 5000);
  if (!name || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ ok: false, error: 'invalid' }, 422);

  // Server-only secrets. process.env covers Vercel's runtime env; import.meta.env covers local `.env` in dev.
  const env = (k: string): string | undefined => (typeof process !== 'undefined' ? process.env[k] : undefined) || (import.meta.env as Record<string, string | undefined>)[k];
  const key = env('RESEND_API_KEY');
  const to = env('CONTACT_TO') || 'Michael@hokkinen.com';
  // Default sender uses the verified hokkinen.com domain. (onboarding@resend.dev only delivers to the Resend account owner.)
  const from = env('CONTACT_FROM') || 'Michael Hokkinen <contact@hokkinen.com>';
  if (!key || !to) return json({ ok: false, error: 'not_configured' }, 503);

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `New message from ${name.replace(/[\r\n]+/g, ' ')} (${email})`,
      html: `<p><strong>${esc(name)}</strong><br><a href="mailto:${esc(email)}">${esc(email)}</a><br><small>Language: ${esc(String(data.locale || 'en'))}</small></p><hr><p>${esc(message).replace(/\n/g, '<br>')}</p><hr><p><small>Press Reply to answer ${esc(name)} directly.</small></p>`,
      text: `${name} <${email}>\nLanguage: ${String(data.locale || 'en')}\n\n${message}\n\n(Press Reply to answer ${name} directly.)`,
    }),
  });
  if (!res.ok) {
    // Visible in Vercel function logs. Never logs the key or the message body.
    console.error('[contact] Resend rejected the email:', res.status, (await res.text().catch(() => '')).slice(0, 300));
    return json({ ok: false, error: 'send_failed' }, 502);
  }
  return json({ ok: true });
}
