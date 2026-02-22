import { motion } from 'motion/react';
import { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Send, MessageSquare, User } from 'lucide-react';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'rakshita.vinodh05@gmail.com',
      href: 'mailto:rakshita.vinodh05@gmail.com',
      emoji: '📧',
      color: '#00F5FF'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 7395993541',
      href: 'tel:+917395993541',
      emoji: '📱',
      color: '#FF00FF'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Chennai, India',
      href: 'https://maps.google.com/?q=Chennai,India',
      emoji: '📍',
      color: '#9D00FF'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/rakshita-vinodh',
      href: 'https://linkedin.com/in/rakshita-vinodh',
      emoji: '💼',
      color: '#00FF88'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/rakshita',
      href: 'https://github.com/rakshita',
      emoji: '💻',
      color: '#FFD700'
    },
  ];

  return (
    <section id="contact" className="relative min-h-screen py-32 px-4">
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
                '0 0 20px rgba(0,255,136,0.5)',
                '0 0 40px rgba(0,245,255,0.5)',
                '0 0 20px rgba(0,255,136,0.5)',
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-5xl md:text-7xl font-bold text-white mb-4"
          >
            📡 <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF88] to-[#00F5FF]">
              CONTACT
            </span>
          </motion.h2>
          <p className="text-white/70 text-lg md:text-xl font-mono">
            🚀 Let's Connect & Build Something Amazing
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-[#0F0F1A]/70 backdrop-blur-xl border-2 border-[#00F5FF]/50 rounded-2xl p-8 shadow-[0_0_30px_rgba(0,245,255,0.3)] relative overflow-hidden">
              {/* Animated Background */}
              <motion.div
                animate={{
                  background: [
                    'radial-gradient(circle at 0% 0%, rgba(0,245,255,0.1), transparent 50%)',
                    'radial-gradient(circle at 100% 100%, rgba(255,0,255,0.1), transparent 50%)',
                    'radial-gradient(circle at 0% 0%, rgba(0,245,255,0.1), transparent 50%)',
                  ]
                }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute inset-0"
              />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <motion.div
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-4xl"
                  >
                    💌
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white">Send a Message</h3>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Input */}
                  <div>
                    <label className="flex items-center gap-2 text-white/70 text-sm font-semibold mb-2">
                      <User className="w-4 h-4 text-[#00F5FF]" />
                      Your Name
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.02 }}
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-[#1A1A2E] border-2 border-[#00F5FF]/30 rounded-xl text-white placeholder-white/40 focus:border-[#00F5FF] focus:outline-none transition-all duration-300"
                      placeholder="Enter your name..."
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="flex items-center gap-2 text-white/70 text-sm font-semibold mb-2">
                      <Mail className="w-4 h-4 text-[#FF00FF]" />
                      Email Address
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.02 }}
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-[#1A1A2E] border-2 border-[#FF00FF]/30 rounded-xl text-white placeholder-white/40 focus:border-[#FF00FF] focus:outline-none transition-all duration-300"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  {/* Message Input */}
                  <div>
                    <label className="flex items-center gap-2 text-white/70 text-sm font-semibold mb-2">
                      <MessageSquare className="w-4 h-4 text-[#9D00FF]" />
                      Message
                    </label>
                    <motion.textarea
                      whileFocus={{ scale: 1.02 }}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-[#1A1A2E] border-2 border-[#9D00FF]/30 rounded-xl text-white placeholder-white/40 focus:border-[#9D00FF] focus:outline-none transition-all duration-300 resize-none"
                      placeholder="What would you like to discuss?"
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-4 bg-gradient-to-r from-[#00F5FF] to-[#FF00FF] rounded-xl font-bold text-white flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(0,245,255,0.5)] relative overflow-hidden group"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-[#FF00FF] to-[#9D00FF]"
                      initial={{ x: '100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    <Send className="w-5 h-5 relative z-10" />
                    <span className="relative z-10">Launch Message 🚀</span>
                  </motion.button>
                </form>

                {/* Success Message */}
                {showSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="mt-4 p-4 bg-[#00FF88]/20 border-2 border-[#00FF88] rounded-xl text-[#00FF88] font-semibold text-center"
                  >
                    ✅ Message sent successfully! I'll get back to you soon.
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <div className="bg-[#0F0F1A]/70 backdrop-blur-xl border-2 border-[#FF00FF]/50 rounded-2xl p-6 shadow-[0_0_30px_rgba(255,0,255,0.3)] mb-6">
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  animate={{
                    rotate: [0, -10, 10, 0],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-4xl"
                >
                  📬
                </motion.div>
                <h3 className="text-2xl font-bold text-white">Get in Touch</h3>
              </div>
              <p className="text-white/70 leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. 
                Feel free to reach out through any of the channels below!
              </p>
            </div>

            {contactInfo.map((contact, index) => {
              const Icon = contact.icon;
              return (
                <motion.a
                  key={index}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, x: 10 }}
                  whileTap={{ scale: 0.95 }}
                  className="block bg-[#0F0F1A]/70 backdrop-blur-xl border-2 rounded-xl p-5 shadow-[0_0_20px_rgba(0,245,255,0.2)] relative overflow-hidden group"
                  style={{ borderColor: `${contact.color}50` }}
                >
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at center, ${contact.color}20, transparent 70%)`
                    }}
                  />
                  
                  <div className="relative z-10 flex items-center gap-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
                      style={{
                        backgroundColor: `${contact.color}20`,
                        border: `2px solid ${contact.color}`,
                      }}
                    >
                      {contact.emoji}
                    </motion.div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="w-4 h-4" style={{ color: contact.color }} />
                        <h4 className="font-bold text-white">{contact.label}</h4>
                      </div>
                      <p className="text-sm" style={{ color: contact.color }}>
                        {contact.value}
                      </p>
                    </div>

                    <motion.div
                      animate={{
                        x: [0, 5, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                      }}
                      className="text-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      →
                    </motion.div>
                  </div>
                </motion.a>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-[#0F0F1A]/70 backdrop-blur-xl border-2 border-[#00F5FF]/30 rounded-2xl p-6">
            <p className="text-white/70 font-mono mb-2">
              💡 <span className="text-[#00F5FF]">STATUS:</span> <span className="text-[#00FF88]">Available for Projects</span>
            </p>
            <p className="text-white/50 text-sm">
              Currently seeking full-time opportunities in Full Stack Development
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
