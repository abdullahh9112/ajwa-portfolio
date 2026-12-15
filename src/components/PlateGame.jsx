import { useState } from 'react';
import useReveal from './useReveal.js';
import { foods } from '../data/content.js';

export default function PlateGame() {
  const ref = useReveal();
  const [plate, setPlate] = useState([]);
  const cnt = (id) => plate.filter((x) => x === id).length;

  let score = 0;
  foods.forEach((f) => { if (f.good) score += Math.min(cnt(f.id), f.good) * (f.id === 'veg' ? 20 : 15); });
  score = Math.max(0, Math.min(100, score - cnt('swt') * 15));

  let tip = 'Start with veggies — they should fill half your plate.';
  if (cnt('swt') > 1) tip = 'Whoa, sweet tooth! Swap one for fruit.';
  else if (score >= 100) tip = 'Perfect balance! That’s a plate I’d prescribe.';
  else if (cnt('veg') < 2 && plate.length) tip = 'More greens please — add another veggie.';
  else if (!cnt('pro') && plate.length) tip = 'Looking good! Add some protein to stay full.';
  else if (plate.length) tip = 'Nearly there — what’s missing? Grains, fruit or dairy?';

  const add = (id) => setPlate((p) => (p.length >= 8 ? p : [...p, id]));
  const name = (id) => foods.find((f) => f.id === id).name;

  return (
    <section className="section dark on-dark" id="plate">
      <div className="container reveal" ref={ref}>
        <div className="kicker">Let’s play</div>
        <h2 className="title">Build a <em>balanced plate</em></h2>
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <div className="plate-left">
            {foods.map((f) => (
              <button key={f.id} className="food tilt" onClick={() => add(f.id)}>
                <b>{f.name}</b><span>{f.hint}</span>
              </button>
            ))}
          </div>
          <div className="plate-right">
            <div className="plate" aria-live="polite">
              {plate.length === 0 && <em>Tap foods to fill me up</em>}
              {plate.map((id, i) => <span className="item" key={i}>{name(id)}</span>)}
            </div>
            <div className="meter">
              <div className="meter-label"><span>Balance meter</span><span>{score}%</span></div>
              <div className="bar" role="progressbar" aria-valuenow={score} aria-valuemin="0" aria-valuemax="100" aria-label="Balance meter">
                <i className={score === 100 ? 'full' : ''} style={{ width: `${score}%` }} />
              </div>
            </div>
            <div className="tip"><b>Ajwa says:</b> {tip}</div>
            <button className="link-btn" onClick={() => setPlate([])}>Clear the plate</button>
          </div>
        </div>
      </div>
    </section>
  );
}
