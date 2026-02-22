import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface Skill {
  id: string;
  name: string;
  emoji: string;
  level: number;
  category: string;
}

type CategoryKey = 'all' | 'programming' | 'frontend' | 'databases' | 'tools' | 'design';

interface Category {
  name: string;
  emoji: string;
  color: string;
}

export function SkillsTree() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skills: Skill[] = [
    // Programming
    { id: 'java', name: 'Java', emoji: '☕', level: 88, category: 'programming' },
    { id: 'c', name: 'C', emoji: '💻', level: 80, category: 'programming' },
    { id: 'javascript', name: 'JavaScript', emoji: '⚡', level: 90, category: 'programming' },
    
    // Frontend
    { id: 'html', name: 'HTML5', emoji: '🌐', level: 95, category: 'frontend' },
    { id: 'css', name: 'CSS3', emoji: '🎨', level: 90, category: 'frontend' },
    { id: 'react', name: 'React.js', emoji: '⚛', level: 92, category: 'frontend' },
    { id: 'nextjs', name: 'Next.js', emoji: '▲', level: 85, category: 'frontend' },
    { id: 'tailwind', name: 'Tailwind CSS', emoji: '💨', level: 95, category: 'frontend' },
    
    // Databases
    { id: 'mysql', name: 'MySQL', emoji: '🐬', level: 85, category: 'databases' },
    { id: 'mongodb', name: 'MongoDB', emoji: '🍃', level: 80, category: 'databases' },
    { id: 'snowflake', name: 'Snowflake SQL', emoji: '❄', level: 75, category: 'databases' },
    
    // Developer Tools
    { id: 'github', name: 'GitHub', emoji: '🐙', level: 90, category: 'tools' },
    { id: 'vscode', name: 'VS Code', emoji: '🖥', level: 95, category: 'tools' },
    { id: 'vercel', name: 'Vercel', emoji: '🚀', level: 88, category: 'tools' },
    { id: 'render', name: 'Render', emoji: '🔥', level: 85, category: 'tools' },
    { id: 'postman', name: 'Postman', emoji: '📡', level: 87, category: 'tools' },
    
    // Design
    { id: 'figma', name: 'Figma', emoji: '🎨', level: 88, category: 'design' },
    { id: 'excalidraw', name: 'Excalidraw', emoji: '✏', level: 82, category: 'design' },
  ];

  const categories: Record<CategoryKey, Category> = {
    all: { name: 'All Skills', emoji: '🎯', color: '#FFFFFF' },
    programming: { name: 'Programming', emoji: '💻', color: '#00F5FF' },
    frontend: { name: 'Frontend', emoji: '🎨', color: '#FF00FF' },
    databases: { name: 'Databases', emoji: '🗄', color: '#9D00FF' },
    tools: { name: 'Developer Tools', emoji: '🛠', color: '#00FF88' },
    design: { name: 'Design', emoji: '🎯', color: '#FFD700' },
  };

  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="relative min-h-screen py-32 px-4">
      {/* Floating Particles Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#00F5FF] rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, Math.random() * window.innerHeight],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2
            animate={{
              textShadow: [
                '0 0 20px rgba(0,245,255,0.5)',
                '0 0 40px rgba(255,0,255,0.5)',
                '0 0 20px rgba(0,245,255,0.5)',
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-5xl md:text-7xl font-bold text-white mb-4"
          >
            🌳 <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#FF00FF]">
              SKILLS DASHBOARD
            </span>
          </motion.h2>
          <p className="text-white/70 text-lg md:text-xl font-mono">
            ⚡ Unlocked Abilities & Power-Ups
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {(Object.entries(categories) as [CategoryKey, Category][]).map(([key, cat]) => {
            const isActive = activeCategory === key;
            
            return (
              <motion.button
                key={key}
                onClick={() => setActiveCategory(key)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`
                  relative px-6 py-3 backdrop-blur-xl border-2 rounded-xl font-semibold 
                  flex items-center gap-2 transition-all duration-300 overflow-hidden
                  ${isActive ? 'bg-[#0F0F1A]/90' : 'bg-[#0F0F1A]/50'}
                `}
                style={{ 
                  borderColor: isActive ? cat.color : `${cat.color}50`,
                  boxShadow: isActive ? `0 0 30px ${cat.color}80` : 'none',
                }}
              >
                {/* Animated glow effect for active category */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0"
                    animate={{
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                    style={{
                      background: `radial-gradient(circle at center, ${cat.color}30, transparent 70%)`,
                    }}
                  />
                )}
                
                <span className="text-2xl relative z-10">{cat.emoji}</span>
                <span className="text-white relative z-10">{cat.name}</span>
                
                {/* Active indicator pulse */}
                {isActive && (
                  <motion.span
                    className="relative z-10 ml-1"
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                    }}
                  >
                    ✨
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Skills Grid with AnimatePresence */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              const category = categories[skill.category as CategoryKey];
              const isHovered = hoveredSkill === skill.id;
              
              return (
                <motion.div
                  key={skill.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -20 }}
                  transition={{ 
                    duration: 0.4,
                    delay: index * 0.03,
                    layout: { duration: 0.4 }
                  }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -10,
                    rotateY: 6,
                    rotateX: 6,
                  }}
                  onHoverStart={() => setHoveredSkill(skill.id)}
                  onHoverEnd={() => setHoveredSkill(null)}
                  className="relative group"
                  style={{ 
                    transformStyle: 'preserve-3d',
                    perspective: '1000px',
                  }}
                >
                  {/* Skill Card */}
                  <div
                    className={`
                      relative bg-[#0F0F1A]/70 backdrop-blur-xl rounded-2xl p-6 h-full
                      border-2 transition-all duration-300 overflow-hidden
                    `}
                    style={{
                      borderColor: isHovered ? category.color : `${category.color}50`,
                      boxShadow: isHovered 
                        ? `0 0 40px ${category.color}80, 0 10px 30px rgba(0,0,0,0.5)` 
                        : `0 0 20px ${category.color}20`,
                    }}
                  >
                    {/* Glow Effect */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(circle at center, ${category.color}20, transparent 70%)`,
                      }}
                    />

                    {/* Glassmorphism overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />

                    {/* Content */}
                    <div className="relative z-10 text-center">
                      {/* Emoji Icon */}
                      <motion.div
                        animate={{
                          rotate: isHovered ? [0, 10, -10, 0] : 0,
                          scale: isHovered ? [1, 1.2, 1] : 1,
                        }}
                        transition={{ duration: 0.5 }}
                        className="text-6xl mb-4"
                      >
                        {skill.emoji}
                      </motion.div>

                      {/* Skill Name */}
                      <h3 className="text-white font-bold text-lg mb-3">
                        {skill.name}
                      </h3>

                      {/* Level Progress */}
                      <div className="mb-2">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-mono font-bold" style={{ color: category.color }}>
                            LVL
                          </span>
                          <span className="text-xs font-bold text-white">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2 bg-[#1A1A2E] rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ duration: 1, delay: index * 0.03 }}
                            className="h-full rounded-full relative"
                            style={{ backgroundColor: category.color }}
                          >
                            {/* Shimmer effect */}
                            <motion.div
                              animate={{
                                x: ['-100%', '200%'],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: 'linear',
                              }}
                              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                            />
                          </motion.div>
                        </div>
                      </div>

                      {/* Unlocked Badge */}
                      <motion.div
                        animate={{
                          opacity: [0.7, 1, 0.7],
                          boxShadow: [
                            `0 0 10px ${category.color}40`,
                            `0 0 20px ${category.color}80`,
                            `0 0 10px ${category.color}40`,
                          ],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                        className="inline-block px-3 py-1 rounded-full text-xs font-bold mt-2"
                        style={{
                          backgroundColor: `${category.color}20`,
                          color: category.color,
                          border: `1px solid ${category.color}`,
                        }}
                      >
                        ✅ UNLOCKED
                      </motion.div>
                    </div>

                    {/* Particle Effect on Hover */}
                    {isHovered && (
                      <>
                        {[...Array(8)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{
                              opacity: [0, 1, 0],
                              scale: [0, 1.5, 0],
                              x: [0, (Math.random() - 0.5) * 100],
                              y: [0, (Math.random() - 0.5) * 100],
                            }}
                            transition={{
                              duration: 1,
                              delay: i * 0.1,
                              repeat: Infinity,
                              repeatDelay: 0.5,
                            }}
                            className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
                            style={{ backgroundColor: category.color }}
                          />
                        ))}
                      </>
                    )}
                  </div>

                  {/* Shadow pulse effect */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl blur-xl opacity-50 -z-10"
                    animate={isHovered ? {
                      opacity: [0.3, 0.6, 0.3],
                    } : {}}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                    }}
                    style={{
                      backgroundColor: category.color,
                    }}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          
        </motion.div>
      </div>
    </section>
  );
}
