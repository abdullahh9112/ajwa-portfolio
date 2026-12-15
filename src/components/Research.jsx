import useReveal from './useReveal.js';
import { papers } from '../data/content.js';

export default function Research() {
  const ref = useReveal();
  return (
    <section className="section" id="papers">
      <div className="container reveal" ref={ref}>
        <div className="kicker">Research</div>
        <h2 className="title">Published work</h2>
        <div className="papers">
          {papers.map((p) => {
            const inner = (
              <>
                <div className="top"><span>{p.journal}</span><span>{p.year}</span></div>
                <h3>{p.title}</h3>
                <div className="foot">{p.footer}</div>
              </>
            );
            return p.href
              ? <a key={p.title} className="paper tilt" href={p.href} target="_blank" rel="noopener noreferrer">{inner}</a>
              : <div key={p.title} className="paper tilt">{inner}</div>;
          })}
        </div>
      </div>
    </section>
  );
}
