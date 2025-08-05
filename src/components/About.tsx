import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { number: '3+', label: 'Projects Completed', icon: Award },
    { number: '2', label: 'Internships Done', icon: GraduationCap },
    { number: '100%', label: 'Passion for Tech', icon: MapPin },
    { number: '24/7', label: 'Learning Mode', icon: Calendar },
  ];

  const education = [
    {
      degree: 'Bachelor of Technology in Information Technology',
      institution: 'Cochin University of Science and Technology',
      year: '2022 - 2026',
      description: 'Specialized in software development and computer science fundamentals.',
    },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate software engineer with a love for creating innovative solutions
            and learning cutting-edge technologies.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-gradient">My Journey</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              I'm Muhammed Aslam P S, an aspiring software engineer with a deep passion for 
              technology and problem-solving. My journey in the world of programming began 
              during my college years, where I discovered the power of code to transform ideas 
              into reality.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              I specialize in full-stack development, with expertise in modern web technologies 
              and frameworks. I believe in writing clean, efficient code and creating user 
              experiences that not only function well but also delight users.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, contributing to 
              open-source projects, or planning my next innovative solution to real-world problems.
            </p>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="glass-card p-6 text-center hover:scale-105 transition-transform duration-300"
                >
                  <Icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <div className="text-3xl font-bold text-gradient mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Education Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20"
        >
          <h3 className="text-3xl font-bold text-center mb-12">
            Education <span className="text-gradient">Journey</span>
          </h3>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-accent to-secondary rounded-full" />

            <div className="space-y-12">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1 + index * 0.2 }}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Content card */}
                  <div className="flex-1 lg:w-5/12">
                    <div className="glass-card p-6 hover:scale-105 transition-transform duration-300">
                      <div className="flex items-center mb-3">
                        <GraduationCap className="w-6 h-6 text-primary mr-3" />
                        <span className="text-sm text-accent font-medium">
                          {edu.year}
                        </span>
                      </div>
                      <h4 className="text-xl font-bold mb-2">{edu.degree}</h4>
                      <p className="text-primary mb-3">{edu.institution}</p>
                      <p className="text-muted-foreground text-sm">
                        {edu.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline dot */}
                  <div className="flex-shrink-0 w-4 h-4 bg-primary rounded-full border-4 border-background relative z-10 mx-8" />

                  {/* Spacer for alignment */}
                  <div className="flex-1 lg:w-5/12 hidden lg:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;