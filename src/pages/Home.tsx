import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Portfolio from '@/components/Portfolio';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-950 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"
          style={{ transform: 'translateY(-50%)' }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent-500/5 rounded-full blur-3xl"
        />
      </div>

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Portfolio />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
