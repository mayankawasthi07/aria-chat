
import Hero from './components/Hero';
import Features from './components/Features';
import Demo from './components/Demo';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Navbar from './components/NavBar';

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <Features />
      <Demo />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;