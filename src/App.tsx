import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Specialists from './components/Specialists';
import Treatments from './components/Treatments';
import Transformations from './components/Transformations';
import Technology from './components/Technology';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import FAQ from './components/FAQ';
import Insurance from './components/Insurance';
import Location from './components/Location';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navigation />
      <main>
        <Hero />
        <Philosophy />
        <Specialists />
        <Treatments />
        <Transformations />
        <Technology />
        <Experience />
        <Testimonials />
        <Booking />
        <FAQ />
        <Insurance />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
