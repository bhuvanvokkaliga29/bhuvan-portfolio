import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import TrustBuilders from './components/TrustBuilders';
import Projects from './components/Projects';
import Hackathon from './components/Hackathon';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <TrustBuilders />
      <Projects />
      <Hackathon />
      <Contact />

      <footer className="bg-gradient-to-br from-[#D4AF37] to-[#FFD700] py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-white font-medium">
            © 2025 Bhuvan Gowda H K. All rights reserved.
          </p>
          <p className="text-white/80 text-sm mt-2">
            Built with passion and innovation by Trust Builders
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
