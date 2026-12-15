import { marquee } from '../data/content.js';

export default function Marquee() {
  const group = (hidden) => (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {marquee.map((m) => <span key={m}>{m} ✦</span>)}
    </div>
  );
  return (
    <div className="marquee" role="presentation">
      <div className="marquee-track">{group(false)}{group(true)}</div>
    </div>
  );
}
