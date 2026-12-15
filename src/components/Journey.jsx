import { useState } from 'react';
import useReveal from './useReveal.js';
import { jobs } from '../data/content.js';

export default function Journey() {
  const ref = useReveal();
  const [open, setOpen] = useState(0);
  return (
    <section className="section" id="path">
      <div className="container narrow reveal" ref={ref}>
        <div className="kicker">Professional journey</div>
        <h2 className="title">My little <em>journey</em></h2>
        <div className="timeline">
          {jobs.map((j, i) => {
            const isOpen = open === i;
            return (
              <div key={j.role + j.org} className={`job tilt ${isOpen ? 'open' : ''}`}>
                <button className="job-head" aria-expanded={isOpen} aria-controls={`job-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span className="who"><b>{j.role}</b><small>{j.org}</small></span>
                  <span className="date-pill">{j.when}</span>
                  <span className="toggle" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                <div className="job-body" id={`job-${i}`} role="region">
                  <div><p>{j.body}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
