import { motion } from 'framer-motion';
import { Download, FileText, GraduationCap, Briefcase, Award, Code } from 'lucide-react';
import Layout from '../components/Layout';

const Resume = () => {
  const education = [
    {
      degree: 'B.Tech in Computer Science',
      institution: ' MITS Deemed to be University',
      period: '2025 - 2029',
      description: 'Specialization in Data Science and Machine Learning',
    },
  ];

  const certifications = [
    'Python for Data Science',
    'Machine Learning',
    'Deep Learning',
    'Natural Language Processing',
  ];

  const technicalSkills = {
    'Programming Languages': ['Python', 'Java', 'C', 'SQL'],
    'Frameworks & Libraries': ['TensorFlow', 'PyTorch', 'Pandas', 'Numpy', 'Matplotlib'],
    'Tools & Platforms': ['VS Code', 'GitHub', 'Git'],
  };

  return (
    <Layout>
      <section className="min-h-screen py-20">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full" />
        <div className="absolute bottom-1/3 left-1/4 w-[300px] h-[300px] bg-secondary/5 rounded-full" />

        <div className="container relative z-10 px-4 md:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-medium tracking-widest uppercase">
              Resume
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mt-4">
              My <span className="text-gradient">Professional</span> Journey
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
              A comprehensive overview of my education, skills, and achievements
            </p>

            {/* Download Button */}
            <motion.a
              href="/resume.pdf"
              download="D_Jaswanth_Reddy_Resume.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-warm text-primary-foreground rounded-full font-medium mt-8 shadow-warm transition-all hover:shadow-elevated"
            >
              <Download className="w-5 h-5" />
              Download Resume
            </motion.a>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8 rounded-2xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gradient-warm rounded-xl">
                  <GraduationCap className="w-6 h-6 text-primary-foreground" />
                </div>
                <h2 className="font-display text-2xl font-semibold text-foreground">Education</h2>
              </div>
              {education.map((edu, index) => (
                <div key={index} className="border-l-2 border-primary/30 pl-4 ml-2">
                  <h3 className="font-semibold text-foreground">{edu.degree}</h3>
                  <p className="text-primary text-sm">{edu.institution}</p>
                  <p className="text-muted-foreground text-sm">{edu.period}</p>
                  <p className="text-muted-foreground text-sm mt-2">{edu.description}</p>
                </div>
              ))}
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-8 rounded-2xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gradient-warm rounded-xl">
                  <Award className="w-6 h-6 text-primary-foreground" />
                </div>
                <h2 className="font-display text-2xl font-semibold text-foreground">Certifications</h2>
              </div>
              <ul className="space-y-3">
                {certifications.map((cert, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-foreground">{cert}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Technical Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card p-8 rounded-2xl lg:col-span-2"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gradient-warm rounded-xl">
                  <Code className="w-6 h-6 text-primary-foreground" />
                </div>
                <h2 className="font-display text-2xl font-semibold text-foreground">Technical Skills</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {Object.entries(technicalSkills).map(([category, skills], index) => (
                  <div key={category}>
                    <h3 className="font-semibold text-primary mb-3">{category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-primary/10 text-foreground text-sm rounded-full border border-primary/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-card p-8 rounded-2xl lg:col-span-2"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gradient-warm rounded-xl">
                  <Briefcase className="w-6 h-6 text-primary-foreground" />
                </div>
                <h2 className="font-display text-2xl font-semibold text-foreground">Quick Overview</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                {[
                  { label: 'Projects Completed', value: '5+' },
                  { label: 'Technologies', value: '5+' },
                  { label: 'Certifications', value: '4' },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="p-4 bg-primary/5 rounded-xl border border-primary/10"
                  >
                    <p className="font-display text-3xl font-bold text-primary">{stat.value}</p>
                    <p className="text-muted-foreground text-sm mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Resume;
