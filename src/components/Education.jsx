import useReveal from './useReveal.js';
import { education } from '../data/content.js';

export default function Education() {
  const ref = useReveal();
  return (
    <section className="section dark on-dark" id="education">
      <div className="container reveal" ref={ref}>
        <div className="kicker">Education</div>
        <h2 className="title">Rooted in learning</h2>
        <div className="edu-grid">
          {education.map((e) => (
            <div className="edu-card tilt" key={e.degree}>
              <div className="d">{e.when}</div><h3>{e.degree}</h3><p>{e.uni}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
