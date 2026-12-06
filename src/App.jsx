import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import EngineeringBackground from './components/EngineeringBackground';
import FloatingNavbar from './components/FloatingNavbar';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import PortfolioSection from './components/PortfolioSection';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#080a08] text-zinc-100">
      <EngineeringBackground />
      <FloatingNavbar />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <PortfolioSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
