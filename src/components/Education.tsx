import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, Award, BookOpen } from 'lucide-react';

const education = [
  {
    degree: '12th Pass (PU)',
    school: 'St. Sebastian English Medium PU College',
    location: 'India',
    period: '2023 - 2025',
    description: 'Completed Pre-University education with focus on building foundational knowledge and developing academic skills.',
    achievements: [
      'Strong academic performance',
      'Active participation in extracurricular activities',
      'Developed leadership and teamwork skills',
    ],
    status: 'completed',
  },
];

function EducationCard({ edu }: { edu: typeof education[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [50, 0]);

  return (
    <motion.div
      ref={cardRef}
      style={{ opacity, y }}
      className="relative"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="glass rounded-2xl p-8 relative group hover:shadow-glow-lg transition-all duration-500"
      >
        {/* Animated gradient border */}
        <motion.div
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute inset-0 rounded-2xl p-[2px] pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, #3B82F6, #22D3EE, #8B5CF6, #10B981)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="p-4 rounded-2xl bg-gradient-to-br from-electric-blue via-neon-cyan to-neon-purple"
            >
              <GraduationCap className="w-8 h-8 text-white" />
            </motion.div>
            <div>
              <h3 className="text-xl md:text-2xl font-display font-bold text-off-white">
                {edu.degree}
              </h3>
              <p className="text-electric-blue">{edu.school}</p>
            </div>
          </div>

          {/* Status badge */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="px-4 py-2 rounded-full bg-emerald-accent/20 border border-emerald-accent/30"
          >
            <span className="text-sm text-emerald-accent font-medium">Completed</span>
          </motion.div>
        </div>

        {/* Meta info */}
        <div className="flex flex-wrap gap-4 mb-6">
          <div className="flex items-center gap-2 text-off-white/60">
            <Calendar className="w-4 h-4 text-neon-cyan" />
            <span>{edu.period}</span>
          </div>
          <div className="flex items-center gap-2 text-off-white/60">
            <MapPin className="w-4 h-4 text-neon-purple" />
            <span>{edu.location}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-off-white/70 mb-6">{edu.description}</p>

        {/* Achievements */}
        <div className="space-y-3">
          <h4 className="text-sm uppercase tracking-wider text-off-white/50 flex items-center gap-2">
            <Award className="w-4 h-4" />
            Highlights
          </h4>
          {edu.achievements.map((achievement, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="flex items-start gap-3 group/item"
            >
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-electric-blue to-neon-cyan mt-2 group-hover/item:scale-150 transition-transform" />
              <span className="text-off-white/80 group-hover/item:text-off-white transition-colors">
                {achievement}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-4 -right-4 w-24 h-24 opacity-10 group-hover:opacity-20 transition-opacity">
          <BookOpen className="w-full h-full text-electric-blue" />
        </div>
      </motion.div>

      {/* Timeline connector */}
      <motion.div
        initial={{ height: 0 }}
        whileInView={{ height: '100%' }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute -bottom-16 left-8 w-0.5 bg-gradient-to-b from-neon-purple to-transparent hidden md:block"
      />
    </motion.div>
  );
}

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);
  useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={sectionRef}
      id="education"
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.05) 0%, transparent 50%)',
          }}
        />
        <div className="absolute top-1/4 right-1/4 w-48 h-48 bg-neon-cyan/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-electric-blue/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
          >
            <GraduationCap className="w-5 h-5 text-neon-cyan" />
            <span className="text-sm text-off-white/70">Academic Journey</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            <span className="text-off-white">My </span>
            <span className="gradient-text">Education</span>
          </h2>
          <p className="mt-4 text-off-white/60 max-w-2xl mx-auto">
            Building a strong foundation through dedicated learning and academic excellence.
          </p>
        </motion.div>

        {/* Education cards */}
        <div className="space-y-8">
          {education.map((edu) => (
            <EducationCard key={edu.school} edu={edu} />
          ))}
        </div>

        {/* Future learning indicator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass text-off-white/60"
          >
            <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
            <span>Continuously learning and growing...</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
