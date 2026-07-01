import { useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Github, Eye } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Brand Identity Design',
    category: 'Graphic Design',
    description: 'Complete brand identity package including logo, color palette, and brand guidelines for a startup company.',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Branding', 'Logo Design', 'Identity'],
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 2,
    title: 'Social Media Campaign',
    category: 'Digital Marketing',
    description: 'Comprehensive social media marketing campaign with content strategy, scheduling, and performance analytics.',
    image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Social Media', 'Marketing', 'Strategy'],
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 3,
    title: 'E-commerce Website',
    category: 'Web Development',
    description: 'Modern, responsive e-commerce website with product listings, cart functionality, and smooth animations.',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['React', 'E-commerce', 'Frontend'],
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 4,
    title: 'Canva Templates Suite',
    category: 'Canva Design',
    description: 'Collection of professional Canva templates for social media, presentations, and marketing materials.',
    image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Canva', 'Templates', 'Social Media'],
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-orange-500 to-yellow-500',
  },
  {
    id: 5,
    title: 'Marketing Dashboard',
    category: 'Digital Marketing',
    description: 'Interactive marketing analytics dashboard with real-time data visualization and reporting features.',
    image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Analytics', 'Dashboard', 'Data'],
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-indigo-500 to-violet-500',
  },
  {
    id: 6,
    title: 'Portfolio Website',
    category: 'Web Development',
    description: 'Elegant portfolio website showcasing creative work with smooth animations and modern design.',
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['React', 'Portfolio', 'UI/UX'],
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-rose-500 to-red-500',
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-150, 150], [15, -15]), { stiffness: 400, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-150, 150], [-15, 15]), { stiffness: 400, damping: 30 });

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

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative group"
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full"
      >
        {/* Card */}
        <motion.div
          animate={{
            scale: isHovered ? 1.02 : 1,
          }}
          className="relative glass rounded-2xl overflow-hidden h-full"
        >
          {/* Image */}
          <div className="relative h-48 overflow-hidden">
            <motion.img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              animate={{
                scale: isHovered ? 1.1 : 1,
              }}
              transition={{ duration: 0.6 }}
            />
            {/* Overlay */}
            <motion.div
              animate={{
                opacity: isHovered ? 1 : 0,
              }}
              className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/60 to-transparent"
            />

            {/* Category badge */}
            <div
              className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${project.color}`}
              style={{ transform: 'translateZ(40px)' }}
            >
              {project.category}
            </div>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: isHovered ? 1 : 0,
                y: isHovered ? 0 : 20,
              }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-4 left-4 right-4 flex justify-center gap-3"
              style={{ transform: 'translateZ(50px)' }}
            >
              <motion.a
                href={project.liveUrl}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-electric-blue text-white text-sm font-medium"
              >
                <Eye className="w-4 h-4" />
                Live Preview
              </motion.a>
              <motion.a
                href={project.githubUrl}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full glass text-off-white text-sm font-medium"
              >
                <Github className="w-4 h-4" />
                Code
              </motion.a>
            </motion.div>
          </div>

          {/* Content */}
          <div className="p-6" style={{ transform: 'translateZ(30px)' }}>
            <h3 className="text-xl font-display font-bold text-off-white mb-2" style={{ transform: 'translateZ(20px)' }}>
              {project.title}
            </h3>
            <p className="text-off-white/60 text-sm mb-4 line-clamp-2" style={{ transform: 'translateZ(10px)' }}>
              {project.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2" style={{ transform: 'translateZ(15px)' }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs bg-deep-navy text-off-white/70 border border-electric-blue/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Gradient border glow */}
          <motion.div
            animate={{
              opacity: isHovered ? 1 : 0,
            }}
            className={`absolute inset-0 rounded-2xl p-[2px] pointer-events-none`}
            style={{
              background: `linear-gradient(135deg, var(--electric-blue), var(--neon-cyan), var(--neon-purple))`,
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />

          {/* Hover glow */}
          <motion.div
            animate={{
              opacity: isHovered ? 0.15 : 0,
              scale: isHovered ? 1.2 : 0.8,
            }}
            className={`absolute inset-0 rounded-2xl blur-2xl bg-gradient-to-r ${project.color}`}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  useInView(sectionRef, { once: true, margin: '-100px' });
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Web Development', 'Graphic Design', 'Digital Marketing', 'Canva Design'];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-neon-purple/5 to-transparent" />
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-1/4 right-0 w-96 h-96 opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-emerald-accent mb-4 block">Featured Work</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            <span className="text-off-white">My </span>
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-4 text-off-white/60 max-w-2xl mx-auto">
            A collection of projects showcasing my skills in design, development, and digital marketing.
          </p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setFilter(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === category
                  ? 'bg-gradient-to-r from-electric-blue to-neon-cyan text-white shadow-glow-sm'
                  : 'glass text-off-white/70 hover:text-off-white hover:border-electric-blue/50'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>

        {/* View more button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-outline flex items-center gap-2 mx-auto"
          >
            <ExternalLink className="w-5 h-5" />
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
