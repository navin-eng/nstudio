import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import StatsTimeline from '@/components/StatsTimeline';
import Testimonials from '@/components/Testimonials';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      {/* Navigation */}
      <Navbar />

      <main className="flex-grow">
        {/* Hero Landing */}
        <Hero />

        {/* Capabilities Grid (11 Services) */}
        <Services />

        {/* Showcase Portfolio Case Studies */}
        <Portfolio />

        {/* Process Timeline and Stats */}
        <StatsTimeline />

        {/* Client Reviews Slider */}
        <Testimonials />

        {/* Interactive Contact Form (connected to DB) */}
        <ContactForm />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
