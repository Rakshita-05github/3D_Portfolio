import { motion } from 'motion/react';
import { GraduationCap, Briefcase, Award, Calendar } from 'lucide-react';

export function AboutSection() {
  const education = {
    institution: "St. Joseph's Institute of Technology",
    degree: "B.E in Computer Science and Engineering",
    period: "Nov 2022 – May 2026",
    cgpa: "8.85/10",
    emoji: "🎓"
  };

  const experiences = [
    {
      role: "UI/UX Developer",
      company: "Zuntra Digital Private Limited",
      location: "Perungudi",
      period: "June 2025 – July 2025",
      emoji: "🎨",
      achievements: [
        "Designed responsive interfaces and wireframes using Figma and Adobe XD",
        "Developed interactive prototypes and improved user experience",
        "Collaborated with cross-functional teams to align design with user needs"
      ]
    },
    {
      role: "Information Systems Intern",
      company: "Valeo",
      location: "Oragadam, Chennai",
      period: "July 2024 – August 2024",
      emoji: "⚙️",
      achievements: [
        "Gained hands-on exposure to machine information systems",
        "Observed SAP applications in automotive industry processes",
        "Learned IT security basics including authentication and encryption"
      ]
    }
  ];

  const certifications = [
    { name: "Microsoft Azure AI-900 Fundamentals", emoji: "☁️", issuer: "Microsoft" },
    { name: "Meta Front-End Developer Certification", emoji: "⚛️", issuer: "Meta" },
    { name: "Programming in Java", emoji: "☕", issuer: "NPTEL" },
    { name: "Software Testing", emoji: "🧪", issuer: "NPTEL" },
    { name: "Python for Data Science", emoji: "🐍", issuer: "NPTEL" },
  ];

  return (
    <section id="about" className="relative min-h-screen py-32 px-4">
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
                '0 0 20px rgba(157,0,255,0.5)',
                '0 0 40px rgba(0,245,255,0.5)',
                '0 0 20px rgba(157,0,255,0.5)',
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-5xl md:text-7xl font-bold text-white mb-4"
          >
            👾 <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9D00FF] to-[#00F5FF]">
              ABOUT ME
            </span>
          </motion.h2>
          <p className="text-white/70 text-lg md:text-xl font-mono">
            📜 Journey, Experience & Achievements
          </p>
        </motion.div>

        {/* Player Bio */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-[#0F0F1A]/70 backdrop-blur-xl border-2 border-[#9D00FF]/50 rounded-2xl p-8 shadow-[0_0_30px_rgba(157,0,255,0.3)]">
            <div className="flex items-start gap-6">
              <motion.div
                animate={{
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-7xl"
              >
                🚀
              </motion.div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-4">About the Developer</h3>
                <p className="text-white/70 leading-relaxed text-lg">
                  As an aspiring <span className="text-[#00F5FF] font-semibold">full-stack developer</span> specializing in web development, 
                  I'm skilled in building dynamic and responsive web applications. Passionate about creating seamless user experiences and 
                  robust backend systems. Comfortable with <span className="text-[#FF00FF] font-semibold">data structures and algorithms</span>, 
                  and always learning to improve code quality, security, and performance.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {['Full Stack', 'Web Dev', 'UI/UX', 'Problem Solver', 'Collaborative'].map((tag, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="px-4 py-2 bg-gradient-to-r from-[#9D00FF]/20 to-[#00F5FF]/20 border border-[#9D00FF]/50 rounded-lg text-white font-semibold text-sm"
                    >
                      ✨ {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="w-8 h-8 text-[#00F5FF]" />
            <h3 className="text-3xl font-bold text-white">🎓 Education</h3>
          </div>
          
          <motion.div
            whileHover={{ scale: 1.02, x: 10 }}
            className="bg-[#0F0F1A]/70 backdrop-blur-xl border-2 border-[#00F5FF]/50 rounded-2xl p-6 shadow-[0_0_20px_rgba(0,245,255,0.2)]"
          >
            <div className="flex items-start gap-4">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="text-5xl"
              >
                {education.emoji}
              </motion.div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-white mb-2">{education.degree}</h4>
                <p className="text-[#00F5FF] font-semibold mb-2">{education.institution}</p>
                <div className="flex flex-wrap gap-4 text-sm text-white/60">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{education.period}</span>
                  </div>
                  <div className="px-3 py-1 bg-[#00F5FF]/20 border border-[#00F5FF] rounded-lg text-[#00F5FF] font-bold">
                    CGPA: {education.cgpa}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Experience */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <Briefcase className="w-8 h-8 text-[#FF00FF]" />
            <h3 className="text-3xl font-bold text-white">💼 Experience</h3>
          </div>
          
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.02, x: 10 }}
                className="bg-[#0F0F1A]/70 backdrop-blur-xl border-2 border-[#FF00FF]/50 rounded-2xl p-6 shadow-[0_0_20px_rgba(255,0,255,0.2)]"
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                    className="text-5xl"
                  >
                    {exp.emoji}
                  </motion.div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-white mb-1">{exp.role}</h4>
                    <p className="text-[#FF00FF] font-semibold mb-1">{exp.company} • {exp.location}</p>
                    <div className="flex items-center gap-2 text-sm text-white/60 mb-4">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-start gap-2 text-white/70 text-sm"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-[#FF00FF] mt-2 flex-shrink-0" />
                          <span>{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-8 h-8 text-[#9D00FF]" />
            <h3 className="text-3xl font-bold text-white">🏆 Certifications</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-[#0F0F1A]/70 backdrop-blur-xl border-2 border-[#9D00FF]/50 rounded-xl p-5 shadow-[0_0_20px_rgba(157,0,255,0.2)] relative overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#9D00FF]/10 to-[#00F5FF]/10 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
                <div className="relative z-10 flex items-center gap-3">
                  <motion.div
                    animate={{
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    className="text-4xl"
                  >
                    {cert.emoji}
                  </motion.div>
                  <div className="flex-1">
                    <h4 className="text-white font-bold mb-1">{cert.name}</h4>
                    <p className="text-[#9D00FF] text-sm font-semibold">{cert.issuer}</p>
                  </div>
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-2xl"
                  >
                    ✅
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}