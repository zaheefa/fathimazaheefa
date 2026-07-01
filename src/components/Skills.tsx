import { useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Globe, Palette, Layout, Code, MessageCircle, Lightbulb, Users, Clock } from 'lucide-react';

const skills = [
  {
    name: 'Digital Marketing',
    percentage: 85,
    icon: Globe,
    color: 'from-blue-500 to-cyan-400',
    shadowColor: 'shadow-blue-500/30',
    description: 'SEO, SEM, Social Media, Analytics',
  },
  {
    name: 'Canva Designing',
    percentage: 95,
    icon: Layout,
    color: 'from-purple-500 to-pink-400',
    shadowColor: 'shadow-purple-500/30',
    description: 'Social Media Graphics, Presentations',
  },
  {
    name: 'Graphic Design',
    percentage: 80,
    icon: Palette,
    color: 'from-cyan-500 to-teal-400',
    shadowColor: 'shadow-cyan-500/30',
    description: 'Brand Identity, Print Design',
  },
  {
    name: 'Web Development',
    percentage: 75,
    icon: Code,
    color: 'from-green-500 to-emerald-400',
    shadowColor: 'shadow-green-500/30',
    description: 'React, TypeScript, Tailwind',
  },
  {
    name: 'Communication',
    percentage: 90,
    icon: MessageCircle,
    color: 'from-orange-500 to-yellow-400',
    shadowColor: 'shadow-orange-500/30',
    description: 'Team Collaboration, Presentation',
  },
  {
    name: 'Creativity',
    percentage: 95,
    icon: Lightbulb,
    color: 'from-pink-500 to-rose-400',
    shadowColor: 'shadow-pink-500/30',
    description: 'Design Thinking, Problem Solving',
  },
  {
    name: 'Teamwork',
    percentage: 88,
    icon: Users,
    color: 'from-indigo-500 to-violet-400',
    shadowColor: 'shadow-indigo-500/30',
    description: 'Collaborative Projects, Leadership',
  },
  {
    name: 'Time Management',
    percentage: 92,
    icon: Clock,
    color: 'from-teal-500 to-cyan-400',
    shadowColor: 'shadow-teal-500/30',
    description: 'Deadline Management, Prioritization',
  },
];

function ProgressCircle({ percentage, color, inView }: { percentage: number; color: string; inView: boolean }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative w-24 h-24">
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="50%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        {/* Background circle */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="rgba(59, 130, 246, 0.1)"
          strokeWidth="8"
        />
        {/* Progress circle */}
        <motion.circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={`url(#gradient-${color})`}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: inView ? strokeDashoffset : circumference }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ delay: 0.6 }}
          className="text-lg font-bold text-off-white"
        >
          {percentage}%
        </motion.span>
      </div>
    </div>
  );
}

function SkillCard({ skill, index, inView }: { skill: typeof skills[0]; index: number; inView: boolean }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-100, 100], [15, -15]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-15, 15]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const Icon = skill.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: 1000,
      }}
      className="relative group"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative glass rounded-2xl p-6 transition-all duration-300 ${
          isHovered ? 'shadow-glow-lg' : ''
        }`}
      >
        {/* Gradient border on hover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 rounded-2xl p-[2px] pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, #3B82F6, #22D3EE, #8B5CF6)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${skill.color}`} style={{ transform: 'translateZ(30px)' }}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          <ProgressCircle percentage={skill.percentage} color={skill.color} inView={inView} />
        </div>

        <h3
          className="text-xl font-display font-semibold text-off-white mb-2"
          style={{ transform: 'translateZ(20px)' }}
        >
          {skill.name}
        </h3>
        <p
          className="text-sm text-off-white/60"
          style={{ transform: 'translateZ(10px)' }}
        >
          {skill.description}
        </p>

        {/* Hover glow effect */}
        <motion.div
          animate={{
            opacity: isHovered ? 0.15 : 0,
            scale: isHovered ? 1.2 : 0.8,
          }}
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${skill.color} blur-xl`}
        />
      </motion.div>
    </motion.div>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-neon-purple/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-neon-cyan mb-4 block">What I excel at</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            <span className="text-off-white">My </span>
            <span className="gradient-text">Skills</span>
          </h2>
          <p className="mt-4 text-off-white/60 max-w-2xl mx-auto">
            A blend of creative and technical skills that I continuously hone and develop through real-world projects.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} inView={isInView} />
          ))}
        </div>

        {/* Additional floating elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-20 left-10 opacity-20 hidden lg:block"
        >
          <div className="w-24 h-24 border-2 border-dashed border-electric-blue rounded-full" />
        </motion.div>
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          className="absolute bottom-20 right-10 opacity-20 hidden lg:block"
        >
          <div className="w-16 h-16 border-2 border-neon-cyan rotate-45" />
        </motion.div>
      </div>
    </section>
  );
}
