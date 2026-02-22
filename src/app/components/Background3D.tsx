import { motion } from 'motion/react';

export function Background3D() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Animated Gradient Background */}
      <motion.div
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(0, 245, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 0, 255, 0.15) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(255, 0, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 20% 20%, rgba(157, 0, 255, 0.15) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 80%, rgba(157, 0, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 50% 20%, rgba(0, 245, 255, 0.15) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(0, 245, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 0, 255, 0.15) 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0"
      />

      {/* Floating Orbs */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute rounded-full blur-3xl"
          style={{
            width: `${Math.random() * 300 + 200}px`,
            height: `${Math.random() * 300 + 200}px`,
            background: i % 3 === 0 
              ? 'rgba(0, 245, 255, 0.1)' 
              : i % 3 === 1 
              ? 'rgba(255, 0, 255, 0.1)' 
              : 'rgba(157, 0, 255, 0.1)',
          }}
          animate={{
            x: [
              `${Math.random() * 100}vw`,
              `${Math.random() * 100}vw`,
              `${Math.random() * 100}vw`,
            ],
            y: [
              `${Math.random() * 100}vh`,
              `${Math.random() * 100}vh`,
              `${Math.random() * 100}vh`,
            ],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            duration: Math.random() * 20 + 15,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 2,
          }}
        />
      ))}

      {/* Geometric Shapes */}
      <div className="absolute top-1/4 right-1/4">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="w-32 h-32 border-2 border-[#00F5FF]/30"
          style={{
            boxShadow: '0 0 30px rgba(0, 245, 255, 0.3)',
          }}
        />
      </div>

      <div className="absolute bottom-1/3 left-1/4">
        <motion.div
          animate={{
            rotate: [0, -360],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="w-40 h-40 border-2 border-[#FF00FF]/30 rounded-full"
          style={{
            boxShadow: '0 0 30px rgba(255, 0, 255, 0.3)',
          }}
        />
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            width: 0,
            height: 0,
            borderLeft: '60px solid transparent',
            borderRight: '60px solid transparent',
            borderBottom: '100px solid rgba(157, 0, 255, 0.2)',
            boxShadow: '0 0 30px rgba(157, 0, 255, 0.3)',
          }}
        />
      </div>

      {/* Floating Particles */}
      {[...Array(30)].map((_, i) => {
        const colors = ['#00F5FF', '#FF00FF', '#9D00FF', '#00FF88'];
        const color = colors[i % colors.length];
        const size = Math.random() * 4 + 1;
        
        return (
          <motion.div
            key={`particle-${i}`}
            className="absolute rounded-full"
            style={{
              width: size,
              height: size,
              backgroundColor: color,
              boxShadow: `0 0 ${size * 4}px ${color}`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100 - Math.random() * 100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0, 0.8, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              delay: Math.random() * 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        );
      })}

      {/* Light Rays */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`ray-${i}`}
          className="absolute h-px w-full"
          style={{
            top: `${20 + i * 20}%`,
            background: `linear-gradient(90deg, transparent, ${i % 2 === 0 ? '#00F5FF' : '#FF00FF'}40, transparent)`,
            boxShadow: `0 0 10px ${i % 2 === 0 ? '#00F5FF' : '#FF00FF'}`,
          }}
          animate={{
            opacity: [0.1, 0.3, 0.1],
            scaleX: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
          }}
        />
      ))}

      {/* Scanning Line Effect */}
      <motion.div
        className="absolute inset-x-0 h-1"
        style={{
          background: 'linear-gradient(90deg, transparent, #00F5FF, transparent)',
          boxShadow: '0 0 20px #00F5FF',
        }}
        animate={{
          top: ['0%', '100%'],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </div>
  );
}
