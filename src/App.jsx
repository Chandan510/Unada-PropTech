import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductOverview from './components/ProductOverview';
import ClientMarquee from './components/ClientMarquee';
import KeyBenefits from './components/KeyBenefits';
import Experience from './components/Experience';

import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans text-slate-900 bg-white selection:bg-slate-900 selection:text-white">
      <Navbar />
      <Hero />
      <ProductOverview />
      <ClientMarquee />
      <KeyBenefits />
      <Experience />
      {/* <Features /> */}
      <CTA />
      <Footer />
    </div>
  )
}

export default App
