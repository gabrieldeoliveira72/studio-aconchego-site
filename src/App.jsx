
import React from 'react';
import { ReactLenis } from 'lenis/react';
import HeroScene from './canvas/HeroScene';
import Hero from './components/Hero';
import About from './components/About';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  return (
    <ReactLenis root>
      <div className="app-container" style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
        <HeroScene />
        <Hero />

        <div style={{ position: 'relative', zIndex: 1, backgroundColor: 'var(--color-bg)' }}>
          <About />
          <Amenities />
          <Gallery />
          <Footer />
        </div>
      </div>
    </ReactLenis>
  );
}

export default App;
