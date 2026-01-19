import Hero from './pages/Hero';
import Features from './pages/Features';
import Pricing from './pages/Pricing';
import Testimonials from './pages/Testimonials';
import HowItWorks from './pages/HowItWorks';
import CTA from './pages/CTA';
import TrustedBy from './pages/TrustedBy';
import FAQ from './pages/FAQ';
import Stats from './pages/Stats';
import Integrations from './pages/Integrations';
import Navbar from './pages/Navbar';
import Footer from './pages/Footer';

const App = () => {

  return (
    <div className='font-sans'>
      <Navbar/>
      <Hero/>
      <TrustedBy/>
      <Features/>
      <HowItWorks/>
      <Stats/>
      <Integrations/>
      <Testimonials/>
      <Pricing/>
      <FAQ/>
      <CTA/>
      <Footer/>
    </div>
  );
}

export default App;