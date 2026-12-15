import { useRef } from 'react';
import Hero3DScene from './Hero3DScene.jsx';

export default function Hero() {
  const sceneRef = useRef(null);
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const onMove = (e) => {
    const s = sceneRef.current;
    if (!s || reduced()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    s.classList.add('follow');
    s.style.transform = `rotateY(${(x * 24).toFixed(2)}deg) rotateX(${(-y * 24).toFixed(2)}deg)`;
  };
  const onLeave = () => {
    const s = sceneRef.current;
    if (!s) return;
    s.classList.remove('follow');
    s.style.transform = '';
  };

  return (
    <section className="hero" id="top" onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="container row">
        <div className="hero-text">
          <span className="badge"><i /> Hey there, I’m Ajwa! · AHPC Licensed</span>
          <h1>I make healthy feel <em>fun.</em></h1>
          <p className="lead">Registered Nutritionist &amp; Dietitian (AHPC). I turn clinical science into plates you’ll actually love — for mums, little ones, and everyone in between.</p>
          <div className="btns">
            <a href="#plate" className="btn btn-fill">Build a plate with me →</a>
            <a href="#hello" className="btn btn-outline">Book a consult</a>
          </div>
          <div className="stats">
            <div className="stat"><b>5+</b><span>Clinical &amp; food-service roles</span></div>
            <div className="stat"><b>2</b><span>Papers published</span></div>
            <div className="stat"><b>3.64</b><span>CGPA, with distinction</span></div>
          </div>
        </div>
        <Hero3DScene sceneRef={sceneRef} />
      </div>
    </section>
  );
}
