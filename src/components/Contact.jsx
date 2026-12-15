import { useState } from 'react';
import useReveal from './useReveal.js';
import { interests } from '../data/content.js';

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;
const empty = { name: '', email: '', interest: '', message: '' };

export default function Contact() {
  const ref = useReveal();
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const validate = () => {
    const er = {};
    if (!v.name.trim()) er.name = 'Please tell me your name.';
    if (!v.email.trim()) er.email = 'Please add your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) er.email = 'That email doesn’t look right.';
    return er;
  };

  const submit = async (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;
    setStatus('sending');
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: v.name, email: v.email, interest: v.interest, message: v.message }),
        });
        if (!res.ok) throw new Error('bad response');
      } else {
        console.warn('VITE_FORM_ENDPOINT is not set — simulating a successful send.');
        await new Promise((r) => setTimeout(r, 800));
      }
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };
  const reset = () => { setV(empty); setErrors({}); setStatus('idle'); };

  return (
    <section className="section" id="hello" style={{ paddingTop: 40 }}>
      <div className="container reveal" ref={ref}>
        <div className="contact row" style={{ alignItems: 'flex-start' }}>
          <div className="contact-left">
            <h2>Hungry for <em>change?</em></h2>
            <p>Consultations, diet plans and workshops. Faisalabad-based, open to relocation. Drop me a note and I’ll reply within 24 hours.</p>
            <div className="btns">
              <a className="btn btn-cream" href="mailto:ajwaakram0@gmail.com">ajwaakram0@gmail.com</a>
              <a className="btn btn-outline-cream" href="https://linkedin.com/in/ajwa-akram" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            </div>
          </div>
          <div className="form-card">
            {status === 'sent' ? (
              <div className="success" role="status">
                <h3>Yay, message sent!</h3>
                <p>Talk to you very soon.</p>
                <button className="btn btn-fill" onClick={reset}>Send another</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="f-name">Your name</label>
                    <input id="f-name" name="name" required placeholder="Full name" value={v.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} />
                    {errors.name && <span className="err" id="e-name">{errors.name}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="f-email">Email</label>
                    <input id="f-email" name="email" type="email" required placeholder="you@email.com" value={v.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'e-email' : undefined} />
                    {errors.email && <span className="err" id="e-email">{errors.email}</span>}
                  </div>
                </div>
                <div className="field" role="group" aria-labelledby="f-int">
                  <span className="lbl" id="f-int">I’m interested in:</span>
                  <div className="int-chips">
                    {interests.map((i) => (
                      <button type="button" key={i} className={`int-chip ${v.interest === i ? 'on' : ''}`} aria-pressed={v.interest === i} onClick={() => setV((s) => ({ ...s, interest: s.interest === i ? '' : i }))}>{i}</button>
                    ))}
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="f-msg">Tell me a little more</label>
                  <textarea id="f-msg" name="message" rows="4" placeholder="Your goals, health conditions, or questions…" value={v.message} onChange={set('message')} />
                </div>
                {status === 'error' && <p className="err" role="alert" style={{ marginBottom: 12 }}>Something went wrong — please try again or email me directly.</p>}
                <button className="submit btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send it my way →'}</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
