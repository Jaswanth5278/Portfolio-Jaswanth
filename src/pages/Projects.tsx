import { motion } from 'framer-motion';
import { ExternalLink, Github, Sparkles } from 'lucide-react';
import Layout from '../components/Layout';

const projects = [
  {
    title: 'Face Recognition Attendance System',
    description: 'A face recognition attendance system using Python and OpenCV.',
    tags: ['Python', 'OpenCV', 'Face Recognition'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop',
    github: '#',
    demo: '#',
    featured: true,
  },
  {
    title: 'News Summarizer',
    description: 'A news summarizer using NLP and OpenAI.',
    tags: ['Python', 'NLP', 'OpenAI'],
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&h=400&fit=crop',
    github: '#',
    demo: '#',
    featured: true,
  },
  
    
  {
    title: 'Library Management System',
    description: 'A library management system using Python and MySQL.',
    tags: ['Python', 'MySQL', 'Library Management'],
    image: 'https://thearchitecturedesigns.com/wp-content/uploads/2019/12/2-library-house.jpg',
    github: '#',
    demo: '#',
    featured: false,
  },
  {
    title: 'Portfolio v2',
    description: 'This interactive portfolio with modern animations.',
    tags: ['React', 'Framer', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop',
    github: '#',
    demo: '#',
    featured: false,
  },
];

const floatAnim = {
  y: [0, -30, 0],
  rotate: [0, 10, -6, 0],
};

const Projects = () => {
  return (
    <Layout>
      <section className="relative py-20 overflow-hidden">
        {/* BACKGROUND — no blur on cards; shapes use soft opacity instead of blur */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          {/* soft colored radial blobs (no arbitrary blur utility used on card overlays) */}
          <div
            className="absolute rounded-full"
            style={{
              width: 520,
              height: 520,
              background:
                'radial-gradient(circle at 30% 30%, rgba(124,58,237,0.18), transparent 40%)',
              top: -120,
              left: -140,
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              width: 420,
              height: 420,
              background:
                'radial-gradient(circle at 70% 70%, rgba(236,72,153,0.14), transparent 40%)',
              bottom: -100,
              right: -120,
            }}
          />

          {/* Floating shape 1 */}
          <motion.div
            animate={floatAnim}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute rounded-3xl border border-white/6"
            style={{
              width: 160,
              height: 160,
              top: '18%',
              left: '8%',
              background:
                'linear-gradient(135deg, rgba(99,102,241,0.20), rgba(236,72,153,0.14))',
              transformStyle: 'preserve-3d',
            }}
          />

          {/* Floating shape 2 */}
          <motion.div
            animate={{ y: [0, 40, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute rounded-full border border-white/6"
            style={{
              width: 128,
              height: 128,
              bottom: '18%',
              right: '14%',
              background:
                'linear-gradient(135deg, rgba(14,165,233,0.16), rgba(99,102,241,0.12))',
            }}
          />
        </div>

        <div className="container relative px-4 md:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-3">
              My <span className="text-gradient">Projects</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              High-impact projects with AI, Machine Learning and Data Science Engineering
            </p>
          </motion.div>

          {/* Projects Grid — smaller cards */}
          <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <div className="h-full">
                  <div className="rounded-xl overflow-hidden border border-border bg-card shadow-sm hover:shadow-lg transition-shadow duration-200">
                    {/* IMAGE - no overlay blur */}
                    <div className="relative h-32 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />

                      {project.featured && (
                        <div className="absolute top-3 left-3 px-3 py-1 bg-gradient-warm rounded-full flex items-center gap-1 text-xs font-medium text-primary-foreground shadow-sm">
                          <Sparkles className="w-3 h-3" />
                          Featured
                        </div>
                      )}

                      {/* Action icons — visible on hover but no blur effect */}
                      <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                        <a
                          href={project.github}
                          className="pointer-events-auto p-2 rounded-full border border-border bg-card/95 hover:bg-primary/90 hover:text-primary-foreground transition"
                          aria-label={`${project.title} GitHub`}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                        <a
                          href={project.demo}
                          className="pointer-events-auto p-2 rounded-full border border-border bg-card/95 hover:bg-primary/90 hover:text-primary-foreground transition"
                          aria-label={`${project.title} Demo`}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div className="p-3">
                      <h3 className="text-lg font-semibold mb-1 text-foreground">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-3">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-3">
                        <a
                          href={project.github}
                          className="p-2 rounded-full border border-border hover:bg-primary/90 transition"
                          aria-label="github"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                        <a
                          href={project.demo}
                          className="p-2 rounded-full border border-border hover:bg-primary/90 transition"
                          aria-label="demo"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Projects;
