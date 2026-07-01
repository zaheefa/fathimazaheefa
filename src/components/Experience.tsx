import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Briefcase, MapPin, Calendar, FileText, Users, Folder } from 'lucide-react';

const experiences = [
  {
    title: 'Office Assistant',
    company: 'Royal Group',
    location: 'Bangalore, India',
    period: '2022 - Present',
    description: 'Managing administrative tasks and supporting office operations with efficiency and attention to detail.',
    responsibilities: [
      { icon: FileText, text: 'Document handling and organization' },
      { icon: Users, text: 'Office coordination and communication' },
      { icon: Folder, text: 'File management and record keeping' },
      { icon: MapPin, text: 'Administrative support across departments' },
    ],
  },
];

function TimelineItem({ experience, index }: { experience: typeof experiences[0]; index: number }) {
  const itemRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ['start end', 'start center'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const x = useTransform(scrollYProgress, [0, 0.5], [index % 2 === 0 ? -50 : 50, 0]);

  return (
    <motion.div
      ref={itemRef}
      style={{ opacity, x }}
      className={`relative grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 ${
        index % 2 === 0 ? '' : 'md:flex-row-reverse'
      }`}
    >
      {/* Timeline dot */}
      <div className="absolute left-1/2 top-8 -translate-x-1/2 z-10 hidden md:block">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="relative"
        >
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-electric-blue to-neon-cyan shadow-glow-sm" />
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.2, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full bg-electric-blue blur-md"
          />
        </motion.div>
      </div>

      {/* Content - alternating sides */}
      <div className={`${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:col-start-2 md:pl-12'}`}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className={`glass rounded-2xl p-8 relative group hover:shadow-glow-md transition-all duration-300 ${
            index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
          }`}
        >
          {/* Gradient border */}
          <div className="absolute inset-0 rounded-2xl p-[1px] pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity">
            <div
              className="w-full h-full rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, transparent, #3B82F6 50%, transparent)',
              }}
            />
          </div>

          {/* Date badge */}
          <div className={`flex items-center gap-2 mb-4 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
            <Calendar className="w-4 h-4 text-neon-cyan" />
            <span className="text-sm text-neon-cyan font-medium">{experience.period}</span>
          </div>

          {/* Title */}
          <h3 className="text-2xl font-display font-bold text-off-white mb-2">
            {experience.title}
          </h3>

          {/* Company */}
          <div className={`flex items-center gap-2 mb-4 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
            <Briefcase className="w-4 h-4 text-electric-blue" />
            <span className="text-lg text-electric-blue">{experience.company}</span>
          </div>

          {/* Location */}
          <div className={`flex items-center gap-2 mb-6 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
            <MapPin className="w-4 h-4 text-off-white/50" />
            <span className="text-off-white/50">{experience.location}</span>
          </div>

          {/* Description */}
          <p className="text-off-white/70 mb-6">{experience.description}</p>

          {/* Responsibilities */}
          <div className="space-y-3">
            {experience.responsibilities.map((resp, i) => {
              const Icon = resp.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className={`flex items-center gap-3 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="p-2 rounded-lg bg-deep-navy">
                    <Icon className="w-4 h-4 text-neon-cyan" />
                  </div>
                  <span className="text-sm text-off-white/80">{resp.text}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Empty column for timeline */}
      <div className="hidden md:block" />
    </motion.div>
  );
}

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  useInView(sectionRef, { once: true, margin: '-100px' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ['0%', '100%']);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-electric-blue/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-neon-purple/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-neon-purple mb-4 block">Where I've worked</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            <span className="text-off-white">My </span>
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="mt-4 text-off-white/60 max-w-2xl mx-auto">
            Building professional skills and contributing to organizational success through dedicated work.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-electric-blue via-neon-cyan to-neon-purple/20 transform md:-translate-x-1/2">
            <motion.div
              style={{ height: lineHeight }}
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-neon-cyan to-electric-blue"
            />
          </div>

          {/* Mobile timeline dots */}
          <div className="absolute left-4 top-8 transform -translate-x-1/2 md:hidden">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="w-3 h-3 rounded-full bg-gradient-to-br from-electric-blue to-neon-cyan shadow-glow-sm"
            />
          </div>

          {/* Timeline items */}
          <div className="md:ml-0 ml-8">
            {experiences.map((exp, index) => (
              <TimelineItem
                key={exp.company}
                experience={exp}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
