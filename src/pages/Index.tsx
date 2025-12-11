import { motion } from 'framer-motion';
import { Github, Linkedin, Mail,Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import TypewriterText from '../components/ui/TypewriterText';
import ParticleBackground from '../components/ui/ParticleBackground';
import TiltImage from '../components/ui/TiltImage';
import profileImage from '@/assets/profile-image.png';

const Index = () => {
  const roles = [
    'Data Science Student',
    'Machine Learning Engineer',
    'AI Enthusiast',
    'Problem Solver',
  ];

  return (
    <Layout>
      <section className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden">
        {/* Particle Background */}s
        <ParticleBackground />
        
        {/* Warm gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background -z-10" />
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full" />
        <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-secondary/10 rounded-full" />

        <div className="container relative z-10 px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-left space-y-6"
            >
             
              
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground leading-tight">
                Crafting
                <br />
                <span className="text-gradient">intelligent</span> solutions.
              </h1>

              <p className="text-muted-foreground text-lg max-w-md">
                Building AI-powered solutions and modern AI-powered web experiences that make a real impact
              </p>

              <div className="h-8 flex items-center">
                <span className="text-muted-foreground">
                  I&apos;m a{' '}
                  <TypewriterText
                    texts={roles}
                    className="text-primary font-semibold"
                  />
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">

  {/* PRIMARY BUTTON */}
  <Link
    to="/projects"
    className="neomorphic-btn neomorphic-primary px-8 py-3 rounded-full font-medium"
  >
    View Projects
  </Link>

  {/* SECONDARY BUTTON */}
  <Link
    to="/contact"
    className="neomorphic-btn neomorphic-secondary px-8 py-3 rounded-full font-medium"
  >
    Contact Me
  </Link>

</div>

              {/* Social Links */}
              <div className="flex gap-4 pt-4">
                {[
                  { icon: Github, href: 'https://github.com/Jaswanth5278', label: 'GitHub' },
                  { icon: Linkedin, href: 'https://www.linkedin.com/in/dugasani-jaswanth-reddy-755a08383?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', label: 'LinkedIn' },
                  { icon: Mail, href: 'mailto:dugasanijaswanthreddy@gmail.com', label: 'Email' },

                ].map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 border border-border rounded-full transition-all duration-300 hover:scale-110 hover:border-primary hover:text-primary"
                    aria-label={label}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex justify-center lg:justify-start lg:ml-6"
            >
              <div className="relative w-full max-w-xs lg:max-w-sm group  left-40">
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
                  className="absolute -inset-1 rounded-3xl opacity-80 "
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
                  className="relative rounded-2xl  overflow-hidden bg-card/80 border-2 border-primary/30 group-hover:border-primary/60 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="relative aspect-[3/4] overflow-hidden  rounded-2xl">
                    <TiltImage
                      src={profileImage}
                      alt="D . Jaswanth Reddy"
                      className="w-full h-full object-cover object-center"
                      containerClassName="w-full h-full rounded-2xl"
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
                
                {/* Overlay card */}
                <motion.div 
                  className="absolute bottom-4 left-4 right-4 glass-card p-4 rounded-xl border border-border/50 shadow-lg"
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                
                  <h3 className="font-display text-xl font-semibold text-foreground mt-1">
                    D . Jaswanth Reddy
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Data Science & Machine Learning Engineer
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
