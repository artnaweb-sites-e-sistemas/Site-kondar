import Navbar from './components/locus/Navbar';
import Hero from './components/locus/Hero';
import Diagnosis from './components/locus/Diagnosis';
import Score from './components/locus/Score';
import HowItWorks from './components/locus/HowItWorks';
import Plans from './components/locus/Plans';
import Beyond from './components/locus/Beyond';
import Faq from './components/locus/Faq';
import FinalCta from './components/locus/FinalCta';
import Footer from './components/locus/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans font-medium tabular-nums text-primary">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[10px] focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-accent"
      >
        Pular para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Diagnosis />
        <Score />
        <HowItWorks />
        <Plans />
        <Beyond />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

export default App;
