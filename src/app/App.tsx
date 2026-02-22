import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';
import { Background3D } from './components/Background3D';
import { ParticleEffect } from './components/ParticleEffect';
import { GameMenu } from './components/GameMenu';
import { HeroSection } from './components/HeroSection';
import { SkillsTree } from './components/SkillsTree';
import { MissionsBoard } from './components/MissionsBoard';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'skills', 'projects', 'about', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (section: string) => {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="relative min-h-screen bg-[#0F0F1A] overflow-x-hidden">
          {/* Mouse Trail Effect */}
          <motion.div
            className="fixed w-6 h-6 rounded-full pointer-events-none z-50 mix-blend-screen"
            style={{
              background: 'radial-gradient(circle, rgba(0,245,255,0.6), rgba(255,0,255,0.6))',
              filter: 'blur(10px)',
            }}
            animate={{
              x: mousePosition.x - 12,
              y: mousePosition.y - 12,
            }}
            transition={{ type: 'spring', damping: 30, stiffness: 200 }}
          />

          {/* 3D Background */}
          <Background3D />

          {/* Grid Overlay */}
          <div 
            className="fixed inset-0 -z-10 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(90deg, rgba(0, 245, 255, 0.03) 1px, transparent 1px),
                linear-gradient(rgba(0, 245, 255, 0.03) 1px, transparent 1px)
              `,
              backgroundSize: '80px 80px',
            }}
          />

          {/* Radial Gradient Overlay */}
          <div className="fixed inset-0 -z-10 pointer-events-none bg-gradient-radial from-transparent via-[#0F0F1A]/50 to-[#0F0F1A]" />

          {/* Navigation */}
          <GameMenu onNavigate={handleNavigate} activeSection={activeSection} />

          {/* Main Content */}
          <main>
            <div id="hero">
              <HeroSection />
            </div>
            
            <div id="skills">
              <SkillsTree />
            </div>
            
            <div id="projects">
              <MissionsBoard />
            </div>
            
            <div id="about">
              <AboutSection />
            </div>
            
            <div id="contact">
              <ContactSection />
            </div>
          </main>

          {/* Footer */}
          <Footer />

          {/* Floating Action Button - Scroll to Top */}
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: activeSection !== 'hero' ? 1 : 0, scale: activeSection !== 'hero' ? 1 : 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleNavigate('hero')}
            className="fixed bottom-8 right-8 z-40 w-14 h-14 bg-gradient-to-r from-[#00F5FF] to-[#FF00FF] rounded-full flex items-center justify-center text-2xl shadow-[0_0_30px_rgba(0,245,255,0.5)] cursor-pointer"
          >
            ⬆️
          </motion.button>

          {/* Ambient Glow Effects */}
          <div className="fixed top-0 left-0 w-96 h-96 bg-[#00F5FF]/10 rounded-full filter blur-[120px] pointer-events-none -z-10" />
          <div className="fixed bottom-0 right-0 w-96 h-96 bg-[#FF00FF]/10 rounded-full filter blur-[120px] pointer-events-none -z-10" />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#9D00FF]/10 rounded-full filter blur-[120px] pointer-events-none -z-10" />
        </div>
      )}
    </>
  );
}