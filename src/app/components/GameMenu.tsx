import { motion } from 'motion/react';
import { useState } from 'react';
import { Home, Code, Trophy, User, Mail } from 'lucide-react';

interface GameMenuProps {
  onNavigate: (section: string) => void;
  activeSection: string;
}

export function GameMenu({ onNavigate, activeSection }: GameMenuProps) {
  const menuItems = [
    { id: 'home', label: 'Home Base', icon: Home, emoji: '🏠' },
    { id: 'skills', label: 'Skills Tree', icon: Code, emoji: '🧠' },
    { id: 'projects', label: 'Missions', icon: Trophy, emoji: '🎯' },
    { id: 'about', label: 'About', icon: User, emoji: '👾' },
    { id: 'contact', label: 'Contact', icon: Mail, emoji: '📡' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="fixed top-0 left-0 right-0 z-40 px-4 py-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#0F0F1A]/80 backdrop-blur-xl border-2 border-[#00F5FF]/30 rounded-2xl p-4 shadow-[0_0_30px_rgba(0,245,255,0.3)]">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#00F5FF] to-[#FF00FF] rounded-lg flex items-center justify-center text-2xl">
                🎮
              </div>
              <div>
                <h2 className="text-white font-bold text-lg tracking-wider">RAKSHITA.DEV</h2>
                <p className="text-[#00F5FF] text-xs font-mono">Full Stack Developer</p>
              </div>
            </motion.div>

            {/* Navigation Buttons */}
            <div className="hidden md:flex gap-2">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onNavigate(item.id)}
                    className={`
                      relative px-4 py-2 rounded-lg font-semibold text-sm
                      transition-all duration-300 flex items-center gap-2
                      ${isActive 
                        ? 'bg-gradient-to-r from-[#00F5FF] to-[#FF00FF] text-white shadow-[0_0_20px_rgba(0,245,255,0.5)]' 
                        : 'bg-[#1A1A2E] text-[#00F5FF] border border-[#00F5FF]/50 hover:border-[#00F5FF]'
                      }
                    `}
                  >
                    <span className="text-lg">{item.emoji}</span>
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                    
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute inset-0 rounded-lg border-2 border-white/50"
                        transition={{ type: 'spring', duration: 0.6 }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Mobile Menu */}
            <div className="md:hidden">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 bg-gradient-to-r from-[#00F5FF] to-[#FF00FF] rounded-lg flex items-center justify-center text-2xl"
              >
                🎯
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}