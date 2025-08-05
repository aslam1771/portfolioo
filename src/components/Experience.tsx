import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
      title: 'Full Stack Developer Intern',
      company: 'Pantech Solutions',
      period: 'Mar 2025 - Jun 2025',
      location: 'Remote',
      description: [
        'Developed responsive web applications using React.js and Node.js',
        'Collaborated with senior developers to implement new features',
        'Participated in code reviews and agile development processes',
        'Built RESTful APIs and integrated third-party services'
      ],
      technologies: ['React', 'Node.js', 'MongoDB', 'Express.js', 'Git'],
      link: '#'
    },
    {
      title: 'Frontend Developer Intern',
      company: 'Notime Community',
      period: 'Mar 2024 - Jun 2024',
      location: 'Kochi, Kerala',
      description: [
        'Created interactive user interfaces using modern JavaScript frameworks',
        'Optimized application performance and improved user experience',
        'Worked closely with UI/UX designers to implement pixel-perfect designs',
        'Maintained and updated existing web applications'
      ],
      technologies: ['Vue.js', 'TypeScript', 'Tailwind CSS', 'Figma', 'Webpack'],
      link: '#'
    }
  ];

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Building expertise through hands-on experience in real-world projects
            and collaborative development environments.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-accent to-secondary rounded-full" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
                className={`flex flex-col md:flex-row items-start ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Experience card */}
                <div className={`flex-1 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="glass-card p-6 group cursor-pointer relative overflow-hidden"
                  >
                    {/* Hover effect background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gradient mb-2">
                            {exp.title}
                          </h3>
                          <p className="text-lg text-primary font-semibold mb-2">
                            {exp.company}
                          </p>
                        </div>
                        <motion.a
                          href={exp.link}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 rounded-full bg-primary/20 hover:bg-primary/30 transition-colors"
                        >
                          <ExternalLink size={16} className="text-primary" />
                        </motion.a>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Calendar size={16} className="mr-2" />
                          {exp.period}
                        </div>
                        <div className="flex items-center">
                          <MapPin size={16} className="mr-2" />
                          {exp.location}
                        </div>
                      </div>

                      <ul className="space-y-2 mb-6">
                        {exp.description.map((item, idx) => (
                          <li key={idx} className="text-muted-foreground flex items-start">
                            <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background relative z-10">
                  <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-75" />
                </div>

                {/* Spacer for desktop layout */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;