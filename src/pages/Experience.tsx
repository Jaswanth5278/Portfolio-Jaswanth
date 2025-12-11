import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import Layout from '../components/Layout';

const experiences = [
  {
    title: 'Freelance AI & Web Developer',
    company: 'Self-Employed',
    location: 'Remote',
    period: '2023 - Present',
    description: 'Building custom AI-powered web applications for clients. Specializing in React, Python, and machine learning integrations.',
    highlights: ['Full-stack development', 'AI/ML solutions', 'Client consultation'],
  },
  {
    title: 'Tech Community Volunteer',
    company: 'MITS Tech Community',
    location: 'Madanapalle',
    period: '2022 - Present',
    description: 'Organizing workshops, hackathons, and mentoring junior developers in web development and data science.',
    highlights: ['Workshop facilitation', 'Mentorship', 'Event organization'],
  },
];

const Experience = () => {
  return (
    <Layout>
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="font-display text-4xl md:text-6xl font-semibold text-foreground mb-4">
              My <span className="text-gradient">Experience</span>
            </h1>
            <div className="w-24 h-1 bg-gradient-warm mx-auto rounded-full" />
          </motion.div>

          {/* Timeline */}
          <div className="max-w-3xl mx-auto space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.2 }}
                className="relative"
              >
                {/* Timeline Node */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 -top-4 w-8 h-8 rounded-full bg-gradient-warm flex items-center justify-center z-10 shadow-warm">
                  <Briefcase className="w-4 h-4 text-primary-foreground" />
                </div>

                {/* Card */}
                <div className="ml-12 md:ml-0 glass-card p-6 md:p-8 rounded-2xl mt-8 hover:shadow-warm transition-all duration-300 group border border-border">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {exp.title}
                      </h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                    <div className="flex flex-col items-start md:items-end gap-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4">{exp.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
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

export default Experience;
