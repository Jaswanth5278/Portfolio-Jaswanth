import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import SkillCircle from '../components/ui/SkillCircle';
import TiltCard from '../components/ui/TiltCard';

const skillCategories = [

  {
    title: 'Languages',
    skills: [
      { name: 'Python', level: 88, color: '#865D36', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'Java', level: 80, color: '#93785B', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'C', level: 75, color: '#AC8968', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
      { name: 'DS with Python', level: 85, color: '#AC8968', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
    ],
  },
  {
    title: 'AI/ML',
    skills: [
      { name: 'Machine Learning', level: 80, color: '#865D36', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
      { name: 'Deep Learning', level: 75, color: '#93785B', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
      { name: 'NLP', level: 72, color: '#AC8968', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
      { name: 'LLM', level: 72, color: '#AC8968', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
      
    ],
  },
];

const tools = [
  { name: 'Git', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'GitHub', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
  { name: 'VS Code', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
];

const Skills = () => {
  return (
    <Layout>
      <section className="py-16 md:py-24">
        {/* Background accents */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full" />
          <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full" />
        </div>

        <div className="container relative px-4 md:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="font-display text-4xl md:text-6xl font-semibold text-foreground mb-4">
              Skills & <span className="text-gradient">Technologies</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive overview of my technical expertise
            </p>
            <div className="w-24 h-1 bg-gradient-warm mx-auto rounded-full mt-4" />
          </motion.div>

          {/* Skills Circles Grid */}
          <div className="space-y-16">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              >
                <h2 className="font-display text-2xl font-semibold text-foreground mb-8 text-center">
                  {category.title}
                </h2>
                <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                  {category.skills.map((skill, skillIndex) => (
                    <TiltCard 
                      key={skill.name}
                      tiltAmount={15}
                      glareEnabled={false}
                    >
                      <SkillCircle
                        name={skill.name}
                        level={skill.level}
                        color={skill.color}
                        size={140}
                        delay={categoryIndex * 0.2 + skillIndex * 0.1}
                        image={skill.image}
                      />
                    </TiltCard>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tools Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-20"
          >
            <h2 className="font-display text-2xl font-semibold text-foreground mb-8 text-center">
              Tools & Platforms
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 1 + index * 0.05 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="px-5 py-3 bg-card border border-border rounded-full text-foreground font-medium hover:border-primary/50 hover:bg-primary/5 transition-all cursor-default flex items-center gap-2 shadow-card"
                >
                  <img src={tool.image} alt={tool.name} className="w-5 h-5" />
                  {tool.name}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Skills;
