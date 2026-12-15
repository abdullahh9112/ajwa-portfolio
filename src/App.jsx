import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import About from './components/About.jsx';
import PlateGame from './components/PlateGame.jsx';
import Expertise from './components/Expertise.jsx';
import Journey from './components/Journey.jsx';
import Education from './components/Education.jsx';
import Research from './components/Research.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <PlateGame />
        <Expertise />
        <Journey />
        <Education />
        <Research />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
