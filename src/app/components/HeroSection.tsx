import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, MapPin, Phone, FileText } from 'lucide-react';

export function HeroSection() {
  const [displayText, setDisplayText] = useState('');
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  
  const phrases = [
    'Full Stack Developer',
    'Web Developer',
    'UI/UX Enthusiast',
    'Problem Solver',
    'Creative Engineer'
  ];

  useEffect(() => {
    const phrase = phrases[currentPhraseIndex];
    let currentIndex = 0;
    
    const typingInterval = setInterval(() => {
      if (currentIndex <= phrase.length) {
        setDisplayText(phrase.substring(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        }, 2000);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, [currentPhraseIndex]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden pt-32">
      {/* Animated Grid Floor */}
      <div className="absolute inset-0 perspective-[1000px]">
        <motion.div
          animate={{
            rotateX: [60, 65, 60],
            y: [0, -50, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 origin-bottom"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(0, 245, 255, 0.2) 2px, transparent 2px),
              linear-gradient(to bottom, rgba(0, 245, 255, 0.2) 2px, transparent 2px)
            `,
            backgroundSize: '100px 100px',
            transform: 'rotateX(60deg) translateZ(-200px)',
          }}
        />
      </div>

      {/* Shooting Stars */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ x: -100, y: Math.random() * 500, opacity: 0 }}
          animate={{
            x: window.innerWidth + 100,
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            delay: i * 2,
            repeat: Infinity,
            repeatDelay: 8,
          }}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            boxShadow: '0 0 10px 2px rgba(0, 245, 255, 0.8), 0 0 20px 4px rgba(255, 0, 255, 0.4)',
          }}
        />
      ))}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center max-w-5xl"
      >
        {/* Game Boot Text */}
        <motion.div variants={itemVariants} className="mb-6">
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[#00F5FF] font-mono text-sm md:text-base mb-2"
          >
            {'>'} SYSTEM INITIALIZED_
          </motion.p>
        </motion.div>

        {/* Greeting with Glitch Effect */}
        <motion.div variants={itemVariants} className="mb-4">
          <motion.h1
            animate={{
              textShadow: [
                '0 0 20px rgba(0,245,255,0.5)',
                '0 0 30px rgba(255,0,255,0.5)',
                '0 0 20px rgba(157,0,255,0.5)',
                '0 0 30px rgba(0,245,255,0.5)',
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-5xl md:text-8xl font-bold text-white mb-4 glitch-text"
          >
            👋 Hey, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] via-[#FF00FF] to-[#9D00FF]">
              RAKSHITA
            </span>
          </motion.h1>
        </motion.div>

        {/* Typing Animation Role */}
        <motion.div variants={itemVariants} className="mb-8 h-20">
          <h2 className="text-2xl md:text-4xl font-bold text-[#00F5FF] mb-2">
            ⚡ {displayText}
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="inline-block w-1 h-8 md:h-10 bg-[#00F5FF] ml-2"
            />
          </h2>
          <p className="text-white/70 text-lg md:text-xl font-mono">
            🎯 Building Powerful Digital Experiences
          </p>
        </motion.div>

        {/* Stats Display */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { emoji: '🎮', label: 'Rank', value: 'Dev Adventurer' },
{ emoji: '🔥', label: 'XP', value: '1000 +∞ Learning' },
            { emoji: '⚡', label: 'Projects', value: '4+' },
            { emoji: '🏆', label: 'Skills', value: '10+' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-[#0F0F1A]/50 backdrop-blur-xl border-2 border-[#00F5FF]/30 rounded-xl p-4 relative overflow-hidden group"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#00F5FF]/10 to-[#FF00FF]/10"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
              <div className="relative z-10">
                <div className="text-3xl mb-2">{stat.emoji}</div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-[#00F5FF] text-sm font-mono">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-4 mb-8"
        >
          <motion.a
            href="https://github.com/Rakshita-05github"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 bg-gradient-to-r from-[#00F5FF] to-[#FF00FF] rounded-xl font-bold text-white flex items-center gap-2 overflow-hidden shadow-[0_0_30px_rgba(0,245,255,0.5)]"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#FF00FF] to-[#9D00FF]"
              initial={{ x: '100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
            <Github className="w-5 h-5 relative z-10" />
            <span className="relative z-10">View GitHub</span>
          </motion.a>

          <motion.a
            href="https://linkedin.com/in/rakshita-vinodh"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-[#1A1A2E] border-2 border-[#00F5FF] rounded-xl font-bold text-[#00F5FF] flex items-center gap-2 hover:bg-[#00F5FF] hover:text-[#0F0F1A] transition-all duration-300 shadow-[0_0_20px_rgba(0,245,255,0.3)]"
          >
            <Linkedin className="w-5 h-5" />
            <span>Connect</span>
          </motion.a>
        </motion.div>

        {/* Quick Info */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-6 text-white/60 text-sm"
        >
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#00F5FF]" />
            <span>Chennai, India</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#FF00FF]" />
            <span>rakshita.vinodh05@gmail.com</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#9D00FF]" />
            <span>+91 7395993541</span>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[#00F5FF] text-4xl"
          >
            ⬇️
          </motion.div>
        </motion.div>
      </motion.div>

      <style>{`
        .glitch-text {
          position: relative;
        }
        
        @keyframes glitch {
          0% {
            transform: translate(0);
          }
          20% {
            transform: translate(-2px, 2px);
          }
          40% {
            transform: translate(-2px, -2px);
          }
          60% {
            transform: translate(2px, 2px);
          }
          80% {
            transform: translate(2px, -2px);
          }
          100% {
            transform: translate(0);
          }
        }
      `}</style>
    </section>
  );
}
