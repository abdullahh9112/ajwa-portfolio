import Logo from './Logo.jsx';
import useReveal from './useReveal.js';
import { aboutRows, chips } from '../data/content.js';

export default function About() {
  const ref = useReveal();
  return (
    <section className="section" id="me">
      <div className="container row reveal" ref={ref}>
        <div className="about-left">
          <div className="arch-card tilt">
            <Logo circle />
            <h3>Quick bites <em>about me</em></h3>
            <div className="about-rows">
              {aboutRows.map((t, i) => <div key={t}><b>{String(i + 1).padStart(2, '0')}</b><span>{t}</span></div>)}
            </div>
          </div>
        </div>
        <div className="about-right">
          <div className="kicker">About me</div>
          <h2 className="title">Part scientist, <em>part cheerleader for your plate.</em></h2>
          <p>MS in Human Nutrition &amp; Dietetics, now doing a Master in Public Health in China, digging into childhood obesity research. I’ve worked in hospitals, kitchens and food-safety teams.</p>
          <div className="chips">{chips.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
