import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import FloatingNavbar from './components/FloatingNavbar';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import PortfolioSection from './components/PortfolioSection';
import SpaceBackground from './components/SpaceBackground';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#03050c] text-slate-100">
      <SpaceBackground />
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
