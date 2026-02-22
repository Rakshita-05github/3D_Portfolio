import { motion } from 'motion/react';
import { Heart, Code, Coffee } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/Rakshita-05github', emoji: '💻' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/rakshita-vinodh', emoji: '💼' },
    { name: 'LeetCode', url: 'https://leetcode.com/rakshita', emoji: '🧠' },
    { name: 'Portfolio', url: '#', emoji: '🚀' },
  ];

  return (
    <footer className="relative border-t-2 border-[#00F5FF]/30 bg-[#0F0F1A]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00F5FF] to-[#FF00FF] rounded-lg flex items-center justify-center text-2xl">
                🎮
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">RAKSHITA.DEV</h3>
                <p className="text-[#00F5FF] text-xs font-mono">Full Stack Developer</p>
              </div>
            </div>
            <p className="text-white/60 text-sm">
              Building powerful digital experiences with cutting-edge technologies. 
              Passionate about creating seamless user experiences and robust systems.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-white font-bold mb-4 flex items-center gap-2">
              <Code className="w-5 h-5 text-[#00F5FF]" />
              Quick Links
            </h4>
            <div className="space-y-2">
              {['Home', 'Skills Tree', 'Missions', 'About', 'Contact'].map((link, index) => (
                <motion.a
                  key={index}
                  href={`#${link.toLowerCase().replace(' ', '-')}`}
                  whileHover={{ x: 5 }}
                  className="block text-white/60 hover:text-[#00F5FF] transition-colors text-sm"
                >
                  → {link}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-white font-bold mb-4 flex items-center gap-2">
              <Coffee className="w-5 h-5 text-[#FF00FF]" />
              Connect
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-3 py-2 bg-[#1A1A2E] border border-[#00F5FF]/30 rounded-lg text-white text-sm hover:border-[#00F5FF] transition-all"
                >
                  <span className="text-lg">{social.emoji}</span>
                  <span>{social.name}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="h-px bg-gradient-to-r from-transparent via-[#00F5FF] to-transparent mb-8"
        />

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="text-white/60 text-sm flex items-center gap-2">
            <span>© {currentYear} Rakshita V. Made with</span>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
            >
              <Heart className="w-4 h-4 text-[#FF00FF] fill-[#FF00FF]" />
            </motion.div>
            <span>& lots of</span>
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Coffee className="w-4 h-4 text-[#00F5FF]" />
            </motion.div>
          </div>

          <div className="flex items-center gap-4 text-xs text-white/40">
            <motion.span
              animate={{
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="text-[#00F5FF]"
            >
              🎮 GAME OVER... OR IS IT? 🚀
            </motion.span>
          </div>
        </motion.div>

        {/* Easter Egg */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <motion.p
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="text-white/30 text-xs font-mono"
          >
            🎯 Press ↑↑↓↓←→←→BA for a surprise... Just kidding! 😄
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
}