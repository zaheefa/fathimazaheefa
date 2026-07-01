import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronDown, Download, Mail, ArrowRight } from 'lucide-react';
import gsap from 'gsap';

const roles = [
  'Digital Marketer',
  'Graphic Designer',
  'Canva Designer',
  'Web Developer',
  'Creative Problem Solver',
];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true });

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRoleIndex]);

  useEffect(() => {
    if (!isInView) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-headline',
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out', delay: 0.2 }
      );
      gsap.fromTo(
        '.hero-subtitle',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power4.out', delay: 0.4 }
      );
      gsap.fromTo(
        '.hero-buttons',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power4.out', delay: 0.6 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isInView]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="hero-subtitle mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-off-white/70">
            <span className="w-2 h-2 rounded-full bg-emerald-accent animate-pulse" />
            Available for opportunities
          </span>
        </motion.div>

        {/* Main headline */}
        <h1 className="hero-headline font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
          <span className="text-off-white">Hi, I'm </span>
          <span className="gradient-text">Zaheefa</span>
        </h1>

        {/* Typewriter text */}
        <div className="h-16 mb-12 overflow-hidden">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-2xl md:text-4xl font-display font-medium text-electric-blue"
          >
            <span>{displayText}</span>
            <span className="animate-blink text-neon-cyan">|</span>
          </motion.p>
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-lg md:text-xl text-off-white/60 max-w-2xl mx-auto mb-12"
        >
          Transforming ideas into immersive digital experiences through
          strategic marketing, creative design, and modern web development.
        </motion.p>

        {/* CTA Buttons */}
        <div className="hero-buttons flex flex-wrap justify-center gap-4 md:gap-6">
          {/* Primary button */}
          <motion.button
            onClick={() => scrollToSection('projects')}
            className="magnetic-wrap btn-glow group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="flex items-center gap-2">
              View My Work
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </motion.button>

          {/* Secondary button */}
          <motion.button
            onClick={() => scrollToSection('contact')}
            className="magnetic-wrap btn-outline group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              Contact Me
            </span>
          </motion.button>

          {/* Tertiary button */}
          <motion.a
            href="/resume.pdf"
            download
            className="magnetic-wrap inline-flex items-center gap-2 px-6 py-3 text-off-white/70 hover:text-off-white transition-colors group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download className="w-5 h-5" />
            Resume
          </motion.a>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.button
          onClick={() => scrollToSection('about')}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-off-white/50 hover:text-off-white transition-colors"
        >
          <span className="text-sm tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-6 h-6" />
        </motion.button>
      </motion.div>

      {/* Decorative elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/4 right-10 w-32 h-32 opacity-10 hidden lg:block"
      >
        <div className="w-full h-full border-2 border-dashed border-electric-blue rounded-full" />
      </motion.div>

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-1/4 left-10 w-20 h-20 opacity-10 hidden lg:block"
      >
        <div className="w-full h-full border-2 border-neon-cyan rounded-lg" />
      </motion.div>
    </section>
  );
}
