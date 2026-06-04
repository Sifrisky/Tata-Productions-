import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { Budget } from './components/Budget';
import { Portfolio } from './components/Portfolio';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Process />
      <Budget />
      <Portfolio />
      <CTA />
      <Footer />
    </div>
  );
}