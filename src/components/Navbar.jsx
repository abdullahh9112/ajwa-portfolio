import { useEffect, useState } from 'react';
import Logo from './Logo.jsx';

const links = [['About', '#me'], ['Play', '#plate'], ['Expertise', '#expertise'], ['Journey', '#path'], ['Research', '#papers']];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="brand"><Logo /><span>ajwa.eats</span></a>
        <nav className="nav-links" aria-label="Main">
          {links.map(([l, h]) => <a key={h} href={h} className="pill">{l}</a>)}
          <a href="#hello" className="btn btn-fill">Say hello!</a>
        </nav>
      </div>
    </header>
  );
}
