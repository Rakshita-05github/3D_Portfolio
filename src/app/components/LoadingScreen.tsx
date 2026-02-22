import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Initializing Portfolio...');

  useEffect(() => {
    const messages = [
      '⚡ Initializing Systems...',
      '🔮 Loading Assets...',
      '🚀 Booting Systems...',
      '⚡ Preparing Interface...',
      '🎮 Welcome!'
    ];
    
    let textIndex = 0;
    let currentProgress = 0;

    const progressInterval = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(progressInterval);
        setTimeout(onLoadingComplete, 500);
      }
      setProgress(currentProgress);

      if (currentProgress > textIndex * 20 && textIndex < messages.length) {
        setLoadingText(messages[textIndex]);
        textIndex++;
      }
    }, 200);

    return () => clearInterval(progressInterval);
  }, [onLoadingComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F0F1A]"
    >
      {/* Glitch Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-br from-[#00F5FF]/10 via-[#FF00FF]/10 to-[#9D00FF]/10"
        />
        
        {/* Animated Grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(90deg, rgba(0, 245, 255, 0.1) 1px, transparent 1px),
            linear-gradient(rgba(0, 245, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}>
          <motion.div
            animate={{ y: [0, 50] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="w-full h-full"
          />
        </div>
      </div>

      <div className="relative z-10 text-center">
        {/* Glitch Text */}
        <motion.div
          animate={{
            opacity: [1, 0.8, 1],
            x: [0, -2, 2, 0],
          }}
          transition={{ duration: 0.3, repeat: Infinity }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 glitch-text">
            {loadingText}
          </h1>
        </motion.div>

        {/* Progress Bar */}
        <div className="w-80 h-4 bg-[#1A1A2E] rounded-full overflow-hidden border-2 border-[#00F5FF]/50">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-gradient-to-r from-[#00F5FF] via-[#FF00FF] to-[#9D00FF] relative"
          >
            <motion.div
              animate={{
                opacity: [0.5, 1, 0.5],
                x: ['-100%', '200%']
              }}
              transition={{ duration: 1, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
            />
          </motion.div>
        </div>

        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="mt-4 text-[#00F5FF] text-xl font-mono"
        >
          {Math.round(progress)}%
        </motion.p>

        {/* Spinning Loader */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="mt-8 mx-auto w-16 h-16 border-4 border-[#00F5FF] border-t-transparent rounded-full"
        />
      </div>

      <style>{`
        .glitch-text {
          text-shadow: 
            2px 2px 0 #00F5FF,
            -2px -2px 0 #FF00FF,
            0 0 20px #00F5FF,
            0 0 40px #FF00FF;
        }
      `}</style>
    </motion.div>
  );
}