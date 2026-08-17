import Navbar from './components/locus/Navbar';
import Hero from './components/locus/Hero';
import Problem from './components/locus/Problem';
import Method from './components/locus/Method';
import Score from './components/locus/Score';
import Benefits from './components/locus/Benefits';
import HowItWorks from './components/locus/HowItWorks';
import Plans from './components/locus/Plans';
import Services from './components/locus/Services';
import Proof from './components/locus/Proof';
import Faq from './components/locus/Faq';
import FinalCta from './components/locus/FinalCta';
import LocalSeo from './components/locus/LocalSeo';
import Footer from './components/locus/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans font-medium tabular-nums text-primary">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Method />
        <Score />
        <Benefits />
        <HowItWorks />
        <Plans />
        <Services />
        <Proof />
        <Faq />
        <FinalCta />
        <LocalSeo />
      </main>
      <Footer />
    </div>
  );
}

export default App;
