import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Personality from './components/Personality';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Coverage from './components/Coverage';
import FocusCardsDemo from './components/FocusCardsDemo';
import FAQ from './components/FAQ';
import CTAFooter from './components/CTAFooter';

function App() {
  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <Navbar />
      <Hero />
      <Services />
      <BeforeAfter />
      <Process />
      <Personality />
      <Testimonials />
      <Coverage />
      <FAQ />
      <CTAFooter />
    </div>
  );
}

export default App;
