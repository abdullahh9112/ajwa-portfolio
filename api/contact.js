// Serverless function (Vercel) — keeps the Resend API key on the server, never in the browser.
const TO = process.env.CONTACT_TO || 'ajwaakram0@gmail.com';
const FROM = process.env.CONTACT_FROM || 'Ajwa Website <onboarding@resend.dev>';

const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(500).json({ error: 'Email service not configured' });

  const { name = '', email = '', interest = '', message = '' } = req.body || {};
  if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid name or email' });

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: email,
      subject: `New message from ${name.slice(0, 80)}${interest ? ` — ${interest}` : ''}`,
      html: `<h2>New website message</h2>
<p><b>Name:</b> ${esc(name)}</p>
<p><b>Email:</b> ${esc(email)}</p>
<p><b>Interested in:</b> ${esc(interest) || '—'}</p>
<p><b>Message:</b><br>${esc(message).replace(/\n/g, '<br>') || '—'}</p>`,
    }),
  });
  if (!r.ok) {
    console.error('Resend error', r.status, await r.text());
    return res.status(502).json({ error: 'Could not send email' });
  }
  return res.status(200).json({ ok: true });
}
