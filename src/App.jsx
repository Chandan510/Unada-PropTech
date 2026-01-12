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
      <section id="products">
        <ProductOverview />
      </section>
      <ClientMarquee />
      <section id="benefits">
        <KeyBenefits />
      </section>
      <section id="experience">
        <Experience />
      </section>
      {/* <Features /> */}
      <section id="contact">
        <CTA />
      </section>
      <Footer />
    </div>
  )
}

export default App
