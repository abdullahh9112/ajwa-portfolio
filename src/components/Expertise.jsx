import { useState } from 'react';
import useReveal from './useReveal.js';
import { expertise } from '../data/content.js';

const LeafIcon = () => (
  <svg width="40" height="40" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 90 C10 40 40 10 90 10 C90 60 60 90 10 90Z" /><path d="M10 90 L70 30" />
  </svg>
);

export default function Expertise() {
  const ref = useReveal();
  const [sel, setSel] = useState(0);
  const x = expertise[sel];
  return (
    <section className="section light" id="expertise">
      <div className="container reveal" ref={ref}>
        <div className="kicker">Expertise</div>
        <h2 className="title">Tap a leaf to explore</h2>
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <div className="exp-left">
            {expertise.map((e, i) => (
              <button key={e.title} className={`exp-btn tilt ${i === sel ? 'on' : ''}`} aria-pressed={i === sel} onClick={() => setSel(i)}>
                <LeafIcon /><b>{e.title}</b>
              </button>
            ))}
          </div>
          <div className="exp-panel tilt">
            <div key={sel} className="fade-in">
              <div className="k">{x.kicker}</div>
              <h3>{x.title}</h3>
              <p>{x.body}</p>
              <div className="tags">{x.tags.map((t) => <span key={t}>{t}</span>)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
