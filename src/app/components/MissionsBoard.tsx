import { motion } from 'motion/react';
import { ExternalLink, Github, Award, Zap, Shield } from 'lucide-react';
import { useState } from 'react';

interface Project {
  id: string;
  title: string;
  description: string;
  emoji: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
  status: 'Completed' | 'In Progress';
  technologies: string[];
  github: string;
  achievements: string[];
  color: string;
}

export function MissionsBoard() {
  const [selectedMission, setSelectedMission] = useState<string | null>(null);

  const projects: Project[] = [
    {
      id: 'blogbytes',
      title: 'BlogBytes',
      description: 'AI-Powered Blog Platform with dynamic content rendering and image optimization. Integrated Gemini API for auto-generating blog content suggestions.',
      emoji: '📝',
      difficulty: 'Expert',
      status: 'Completed',
      technologies: ['React', 'Node.js', 'MongoDB', 'Gemini API', 'ImageKit'],
      github: 'https://github.com/rakshita/blogbytes',
      achievements: ['AI Integration Master', 'Full Stack Pro', 'Performance Optimizer'],
      color: '#00F5FF',
    },
    {
      id: 'vehicle-assistance',
      title: 'On Road Vehicle Breakdown Assistance',
      description: 'Secure MERN backend with JWT authentication, real-time status updates via Socket.IO, and communication through Twilio SMS for customers and mechanics.',
      emoji: '🚗',
      difficulty: 'Expert',
      status: 'Completed',
      technologies: ['MERN', 'JWT', 'Socket.IO', 'Twilio', 'Real-time'],
      github: 'https://github.com/rakshita/vehicle-assistance',
      achievements: ['Real-time Champion', 'Security Expert', 'API Master'],
      color: '#FF00FF',
    },
    {
      id: 'skin-disease',
      title: 'Skin Disease Classification System',
      description: 'Deep learning-based web app to classify skin diseases using CNN on uploaded images. Integrated location-based dermatologist suggestions through map API.',
      emoji: '🔬',
      difficulty: 'Hard',
      status: 'Completed',
      technologies: ['Python', 'TensorFlow', 'Keras', 'Flask', 'CNN'],
      github: 'https://github.com/rakshita/skin-disease-classification',
      achievements: ['AI/ML Pioneer', 'Healthcare Tech', 'Model Training Pro'],
      color: '#9D00FF',
    },
    {
      id: 'ecommerce',
      title: 'E-Commerce Platform',
      description: 'Full-featured online shopping platform with user authentication, product management, shopping cart, and payment integration.',
      emoji: '🛒',
      difficulty: 'Medium',
      status: 'Completed',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
      github: 'https://github.com/rakshita/ecommerce',
      achievements: ['Payment Integration', 'State Management', 'Full Stack'],
      color: '#00FF88',
    },
  ];

  const difficultyColors = {
    'Easy': '#00FF88',
    'Medium': '#FFD700',
    'Hard': '#FF6B00',
    'Expert': '#FF00FF',
  };

  return (
    <section id="projects" className="relative min-h-screen py-32 px-4">
      <div className="max-w-7xl mx-auto">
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
                '0 0 20px rgba(255,0,255,0.5)',
                '0 0 40px rgba(0,245,255,0.5)',
                '0 0 20px rgba(255,0,255,0.5)',
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-5xl md:text-7xl font-bold text-white mb-4"
          >
            🎯 <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF00FF] to-[#00F5FF]">
              MISSIONS BOARD
            </span>
          </motion.h2>
          <p className="text-white/70 text-lg md:text-xl font-mono">
            🚀 Completed Quests & Epic Builds
          </p>
        </motion.div>

        {/* Mission Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { emoji: '✅', label: 'Completed', value: projects.filter(p => p.status === 'Completed').length, color: '#00FF88' },
            { emoji: '⚡', label: 'In Progress', value: projects.filter(p => p.status === 'In Progress').length, color: '#FFD700' },
            { emoji: '🏆', label: 'Achievements', value: projects.reduce((acc, p) => acc + p.achievements.length, 0), color: '#FF00FF' },
            { emoji: '💻', label: 'Technologies', value: new Set(projects.flatMap(p => p.technologies)).size, color: '#00F5FF' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-[#0F0F1A]/70 backdrop-blur-xl border-2 rounded-xl p-4"
              style={{ borderColor: `${stat.color}50` }}
            >
              <div className="text-3xl mb-2">{stat.emoji}</div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm font-mono" style={{ color: stat.color }}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => {
            const isSelected = selectedMission === project.id;
            
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.02, rotateY: 2 }}
                onHoverStart={() => setSelectedMission(project.id)}
                onHoverEnd={() => setSelectedMission(null)}
                className="relative group"
                style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
              >
                {/* Mission Card */}
                <div
                  className={`
                    relative bg-[#0F0F1A]/70 backdrop-blur-xl rounded-2xl p-6
                    border-2 transition-all duration-500 overflow-hidden h-full
                    ${isSelected ? 'shadow-[0_0_50px_rgba(255,0,255,0.5)]' : 'shadow-[0_0_20px_rgba(0,245,255,0.2)]'}
                  `}
                  style={{
                    borderColor: isSelected ? project.color : `${project.color}50`,
                  }}
                >
                  {/* Animated Background Gradient */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    animate={{
                      background: [
                        `radial-gradient(circle at 0% 0%, ${project.color}20, transparent 50%)`,
                        `radial-gradient(circle at 100% 100%, ${project.color}20, transparent 50%)`,
                        `radial-gradient(circle at 0% 0%, ${project.color}20, transparent 50%)`,
                      ],
                    }}
                    transition={{ duration: 5, repeat: Infinity }}
                  />

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <motion.div
                          animate={isSelected ? {
                            rotate: [0, 360],
                            scale: [1, 1.2, 1],
                          } : {}}
                          transition={{ duration: 0.6 }}
                          className="text-5xl"
                        >
                          {project.emoji}
                        </motion.div>
                        <div>
                          <h3 className="text-white font-bold text-xl mb-1">
                            {project.title}
                          </h3>
                          <div className="flex items-center gap-2">
                            <span
                              className="px-2 py-1 rounded text-xs font-bold"
                              style={{
                                backgroundColor: `${difficultyColors[project.difficulty]}20`,
                                color: difficultyColors[project.difficulty],
                                border: `1px solid ${difficultyColors[project.difficulty]}`,
                              }}
                            >
                              ⚡ {project.difficulty}
                            </span>
                            <span
                              className="px-2 py-1 rounded text-xs font-bold"
                              style={{
                                backgroundColor: `${project.color}20`,
                                color: project.color,
                                border: `1px solid ${project.color}`,
                              }}
                            >
                              ✅ {project.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-white/70 text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-4 h-4" style={{ color: project.color }} />
                        <span className="text-xs font-bold text-white/60">TECH STACK</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            whileHover={{ scale: 1.1 }}
                            className="px-3 py-1 bg-[#1A1A2E] border rounded-lg text-xs font-mono text-white"
                            style={{ borderColor: `${project.color}30` }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Achievements */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Award className="w-4 h-4" style={{ color: project.color }} />
                        <span className="text-xs font-bold text-white/60">ACHIEVEMENTS UNLOCKED</span>
                      </div>
                      <div className="space-y-1">
                        {project.achievements.map((achievement, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-center gap-2 text-xs"
                          >
                            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: project.color }} />
                            <span className="text-white/60">{achievement}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-bold text-white transition-all duration-300"
                        style={{
                          background: `linear-gradient(135deg, ${project.color}, ${project.color}dd)`,
                          boxShadow: `0 0 20px ${project.color}50`,
                        }}
                      >
                        <Github className="w-4 h-4" />
                        <span>View Code</span>
                      </motion.a>
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-3 bg-[#1A1A2E] border-2 rounded-lg font-bold transition-all duration-300"
                        style={{
                          borderColor: project.color,
                          color: project.color,
                        }}
                      >
                        <ExternalLink className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </div>

                  {/* Particle Burst Effect */}
                  {isSelected && (
                    <>
                      {[...Array(8)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{
                            opacity: [0, 1, 0],
                            scale: [0, 2, 0],
                            x: [0, Math.cos(i * 45 * Math.PI / 180) * 100],
                            y: [0, Math.sin(i * 45 * Math.PI / 180) * 100],
                          }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            repeatDelay: 0.5,
                          }}
                          className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
                          style={{ backgroundColor: project.color }}
                        />
                      ))}
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <motion.a
            href="https://github.com/Rakshita-05github"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#00F5FF] to-[#FF00FF] rounded-xl font-bold text-white shadow-[0_0_40px_rgba(0,245,255,0.5)]"
          >
            <Github className="w-6 h-6" />
            <span>View All Projects on GitHub</span>
            <ExternalLink className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
