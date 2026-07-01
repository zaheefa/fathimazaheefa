import { motion } from 'framer-motion';
import { Heart, ArrowUp, Linkedin, Github, Twitter, Instagram } from 'lucide-react';

const socialLinks = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden">
      {/* Wave separator */}
      <div className="relative h-32 overflow-hidden">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-32"
        >
          <motion.path
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            d="M0,0V46.29c47.79,22.2,90.21,47,140.21,68.73C209.57,143.78,288,159.36,366,159.36c72.72,0,146.34-13.42,219-31.78,71.67-18.11,142.33-40.13,215.15-58.73C877.52,49,952.23,34,1026.66,34c71.33,0,143.56,13.42,215.05,30.77C1315.67,83.25,1388.22,102,1460.88,120H0V0Z"
            fill="url(#waveGradient)"
            className="opacity-20"
          />
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="50%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
        </svg>

        {/* Animated wave lines */}
        <motion.div
          animate={{
            x: [0, -50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-0 w-[200%] h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, #3B82F6, #22D3EE, #8B5CF6, transparent)',
          }}
        />
      </div>

      {/* Footer content */}
      <div className="relative bg-deep-navy/50 backdrop-blur-sm">
        {/* Floating particles */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20 - Math.random() * 30, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 3 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            className="absolute w-1 h-1 rounded-full bg-electric-blue"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${20 + Math.random() * 60}%`,
            }}
          />
        ))}

        <div className="max-w-6xl mx-auto px-6 py-16">
          {/* Main footer content */}
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <motion.h3
                whileHover={{ scale: 1.05 }}
                className="text-3xl font-display font-bold gradient-text mb-4 inline-block"
              >
                Zaheefa
              </motion.h3>
              <p className="text-off-white/60 text-sm leading-relaxed">
                Creative professional passionate about digital marketing, design, and web development.
                Let's create something amazing together.
              </p>
            </motion.div>

            {/* Quick links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h4 className="text-lg font-display font-semibold text-off-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5 }}
                      className="text-off-white/60 hover:text-electric-blue transition-colors text-sm inline-flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-electric-blue/50" />
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-lg font-display font-semibold text-off-white mb-4">Follow Me</h4>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -5, scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="p-3 rounded-xl glass hover:bg-electric-blue/10 transition-colors group relative overflow-hidden"
                    >
                      <Icon className="w-5 h-5 text-off-white/70 group-hover:text-electric-blue transition-colors relative z-10" />
                      <motion.div
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1.5 }}
                        className="absolute inset-0 bg-electric-blue/20 rounded-xl"
                      />
                    </motion.a>
                  );
                })}
              </div>
              <p className="mt-4 text-sm text-off-white/40">
                Let's connect and build something great together!
              </p>
            </motion.div>
          </div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-px bg-gradient-to-r from-transparent via-electric-blue/30 to-transparent mb-8"
          />

          {/* Bottom bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm text-off-white/40 flex items-center gap-1"
            >
              Made with{' '}
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              </motion.span>{' '}
              by Zaheefa
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sm text-off-white/40"
            >
              {new Date().getFullYear()} All rights reserved.
            </motion.p>

            {/* Back to top button */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-3 rounded-full glass hover:bg-electric-blue/20 transition-colors group"
            >
              <ArrowUp className="w-5 h-5 text-off-white/70 group-hover:text-electric-blue transition-colors" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
