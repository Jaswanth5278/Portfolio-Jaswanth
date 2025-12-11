import { motion } from 'framer-motion';
import { BookOpen, Users, Lightbulb, Globe, Star, Quote } from 'lucide-react';
import Layout from '../components/Layout';
import TiltCard from '../components/ui/TiltCard';
import TiltImage from '../components/ui/TiltImage';
import profileImage from '@/assets/profile-image.png';

const traits = [
  { icon: Lightbulb, title: 'Quick Learner', description: 'Rapidly adapting to new technologies' },
  { icon: Users, title: 'Team Player', description: 'Collaborative problem-solving' },
  { icon: BookOpen, title: 'Problem Solver', description: 'Analytical mindset' },
  { icon: Globe, title: 'Multilingual', description: 'Telugu & English' },
];

const About = () => {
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
              About <span className="text-gradient">Me</span>
            </h1>
            <div className="w-24 h-1 bg-gradient-warm mx-auto rounded-full" />
          </motion.div>

          {/* Main Content - Unique Layout */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column - Image & Quote */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 space-y-6"
            >
              {/* Profile Image with holographic design */}
              <motion.div 
                className="relative group max-w-xs mx-auto lg:mx-0 lg:ml-6"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
              >
                {/* Animated glowing border effect - holographic style */}
                <motion.div 
                  className="absolute -inset-2 rounded-3xl opacity-60"
                  animate={{
                    background: [
                      'linear-gradient(45deg, hsl(var(--primary)), hsl(var(--accent)), hsl(var(--primary)))',
                      'linear-gradient(135deg, hsl(var(--accent)), hsl(var(--primary)), hsl(var(--accent)))',
                      'linear-gradient(225deg, hsl(var(--primary)), hsl(var(--accent)), hsl(var(--primary)))',
                      'linear-gradient(315deg, hsl(var(--accent)), hsl(var(--primary)), hsl(var(--accent)))',
                      'linear-gradient(45deg, hsl(var(--primary)), hsl(var(--accent)), hsl(var(--primary)))',
                    ],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  style={{ filter: 'blur(8px)' }}
                />
                <motion.div 
                  className="absolute -inset-1 rounded-3xl opacity-80"
                  animate={{
                    background: [
                      'linear-gradient(45deg, hsl(var(--primary)), hsl(var(--accent)), hsl(var(--primary)))',
                      'linear-gradient(135deg, hsl(var(--accent)), hsl(var(--primary)), hsl(var(--accent)))',
                      'linear-gradient(225deg, hsl(var(--primary)), hsl(var(--accent)), hsl(var(--primary)))',
                      'linear-gradient(315deg, hsl(var(--accent)), hsl(var(--primary)), hsl(var(--accent)))',
                      'linear-gradient(45deg, hsl(var(--primary)), hsl(var(--accent)), hsl(var(--primary)))',
                    ],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  style={{ filter: 'blur(4px)' }}
                />
                
                {/* Image container with enhanced hover effects */}
                <motion.div 
                  className="relative rounded-3xl overflow-hidden bg-card/80 border-2 border-primary/30 group-hover:border-primary/60 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="relative w-full aspect-[3/4] overflow-hidden rounded-3xl">
                    <TiltImage
                      src={profileImage}
                      alt="D . Jaswanth Reddy"
                      className="w-full h-full object-cover object-center"
                      containerClassName="w-full h-full rounded-3xl"
                    />
                    {/* Holographic gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    {/* Shine effect on hover */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '200%' }}
                      transition={{ duration: 0.8, ease: 'easeInOut' }}
                    />
                  </div>
                </motion.div>
                
                {/* Floating badge with enhanced hover */}
                <motion.div 
                  className="absolute -bottom-6 -right-6 glass-card p-4 rounded-2xl shadow-elevated border-2 border-primary/30 z-10"
                  whileHover={{ scale: 1.15, y: -5, rotate: 2 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center gap-2">
                    <motion.div 
                      className="w-10 h-10 rounded-full bg-gradient-warm flex items-center justify-center shadow-lg"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6, ease: 'easeInOut' }}
                    >
                      <Star className="w-5 h-5 text-primary-foreground fill-current" />
                    </motion.div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Student in</p>
                      <p className="font-bold text-foreground text-sm">Data Science</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Quote Card with enhanced hover */}
              <TiltCard tiltAmount={8} glareEnabled={false}>
                <motion.div 
                  className="glass-card p-6 rounded-2xl mt-12 border border-border/50 group hover:border-primary/30 transition-all duration-300"
                  whileHover={{ y: -4, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Quote className="w-8 h-8 text-primary/50 mb-3 group-hover:text-primary transition-colors" />
                  </motion.div>
                  <p className="text-foreground/90 italic leading-relaxed font-medium group-hover:text-foreground transition-colors">
                    &quot;Passionate about creating innovative solutions that bridge the gap between complex technology and user-friendly experiences.&quot;
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <motion.div 
                      className="w-10 h-10 rounded-full bg-gradient-warm"
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div>
                      <p className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">D . Jaswanth Reddy</p>
                      <p className="text-xs text-muted-foreground">Data Scientist & Developer</p>
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            </motion.div>

            {/* Right Column - Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-7 space-y-8"
            >
              {/* Bio */}
              <div className="space-y-4">
                <h2 className="font-display text-3xl font-semibold text-foreground">
                  Hello! I&apos;m Jaswanth
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  A passionate Data Science student and Machine learning based in Thamballapalli, 
                  Andhra Pradesh. I specialize in building AI-powered solutions that make a real impact.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Currently exploring the intersection of machine learning and Coding in Python and Java to 
                  create intelligent, user-friendly applications. When not coding, you can find me 
                  contributing to open-source projects or mentoring fellow developers.
                </p>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: '5+', label: 'Projects' },
                
                  { value: '5+', label: 'Technologies' },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="text-center p-4 rounded-2xl bg-card border border-border"
                  >
                    <p className="font-display text-3xl font-bold text-gradient">
                      {stat.value}
                    </p>
                    <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Traits Grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {traits.map((trait, index) => (
                  <motion.div
                    key={trait.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-warm flex items-center justify-center shrink-0 shadow-lg">
                      <trait.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{trait.title}</h4>
                      <p className="text-sm text-muted-foreground">{trait.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Learning Tags */}
              <div>
                <p className="text-sm font-medium text-foreground mb-3">Currently Learning:</p>
                <div className="flex flex-wrap gap-2">
                  {['Deep Learning', 'NLP', 'Advanced React', 'Cloud Computing', 'DSA'].map((tag) => (
                    <motion.span
                      key={tag}
                      whileHover={{ scale: 1.1, y: -4, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 text-sm bg-primary/10 text-primary rounded-full border border-primary/20 hover:border-primary/40 hover:bg-primary/20 cursor-pointer font-medium transition-all duration-200"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
