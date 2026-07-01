import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';

const stats = [
  { label: 'Projects', value: 25, suffix: '+' },
  { label: 'Skills', value: 8, suffix: '' },
  { label: 'Learning Hours', value: 500, suffix: '+' },
  { label: 'Experience', value: 2, suffix: ' Years' },
];

function AnimatedCounter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const end = value;
    const duration = 2000;
    const incrementTime = duration / end;

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, inView]);

  return (
    <span className="counter text-4xl md:text-5xl font-display font-bold gradient-text">
      {count}{suffix}
    </span>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [countersStarted, setCountersStarted] = useState(false);

  useEffect(() => {
    if (!isInView) return;

    setCountersStarted(true);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-content',
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.about-image',
        { x: 50, opacity: 0, scale: 0.9 },
        { x: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 }
      );
      gsap.fromTo(
        '.stat-card',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out', delay: 0.4 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-electric-blue/10 rounded-full blur-3xl translate-x-1/4" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-electric-blue mb-4 block">Get to know me</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            <span className="text-off-white">About </span>
            <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            className="about-content space-y-6"
          >
            <div className="glass rounded-3xl p-8">
              <p className="text-lg text-off-white/80 leading-relaxed mb-6">
                Hi, I'm <span className="text-neon-cyan font-semibold">Zaheefa</span>, a passionate creative professional interested in{' '}
                <span className="text-electric-blue">Digital Marketing</span>,{' '}
                <span className="text-neon-purple">Graphic Design</span>,{' '}
                <span className="text-electric-blue">Canva Design</span>, and{' '}
                <span className="text-neon-cyan">Web Development</span>.
              </p>
              <p className="text-lg text-off-white/70 leading-relaxed mb-6">
                I enjoy creating visually engaging digital experiences and continuously improving my skills through learning and practical experience.
              </p>
              <p className="text-lg text-off-white/70 leading-relaxed">
                I believe in <span className="text-emerald-accent font-medium">creativity</span>,{' '}
                <span className="text-electric-blue font-medium">consistency</span>, and{' '}
                <span className="text-neon-cyan font-medium">delivering quality work</span>.
              </p>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            ref={imageRef}
            className="about-image relative flex justify-center"
          >
            <div className="relative">
              {/* Animated border */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-4 rounded-3xl opacity-50"
                style={{
                  background: 'conic-gradient(from 0deg, #3B82F6, #22D3EE, #8B5CF6, #10B981, #3B82F6)',
                }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-2 rounded-2xl opacity-30"
                style={{
                  background: 'conic-gradient(from 180deg, transparent, #22D3EE, transparent, #8B5CF6, transparent)',
                }}
              />

              {/* Image container */}
              <div className="relative glass-strong rounded-2xl p-2 overflow-hidden">
                <div
                  className="w-72 h-80 md:w-80 md:h-96 rounded-xl bg-gradient-to-br from-deep-navy to-midnight flex items-center justify-center"
                >
                  {/* Profile placeholder - gradient avatar */}
                  <div className="relative">
                    <motion.div
                      animate={{
                        scale: [1, 1.05, 1],
                        opacity: [0.8, 1, 0.8],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="w-40 h-40 rounded-full bg-gradient-to-br from-electric-blue via-neon-cyan to-neon-purple"
                      style={{ filter: 'blur(40px)', position: 'absolute', inset: '0' }}
                    />
                    <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-electric-blue to-neon-cyan flex items-center justify-center">
                      <span className="text-5xl font-display font-bold text-off-white">Z</span>
                    </div>
                  </div>
                </div>

                {/* Glowing overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-electric-blue/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-xl" />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -right-4 top-20 glass rounded-xl px-4 py-2 shadow-glow-sm"
              >
                <span className="text-neon-cyan text-sm font-medium">Designer</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                className="absolute -left-4 top-40 glass rounded-xl px-4 py-2 shadow-glow-purple"
              >
                <span className="text-neon-purple text-sm font-medium">Developer</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
                className="absolute -right-8 bottom-20 glass rounded-xl px-4 py-2 shadow-glow-cyan"
              >
                <span className="text-electric-blue text-sm font-medium">Marketer</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="stat-card glass rounded-2xl p-6 text-center group hover:shadow-glow-md transition-shadow duration-300"
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} inView={countersStarted} />
              <p className="text-off-white/60 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
