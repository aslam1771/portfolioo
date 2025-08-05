import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Smartphone, Globe, Database, Palette, Zap } from 'lucide-react';

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Full-stack web applications using modern frameworks like React, Vue.js, and Node.js with responsive design and optimal performance.',
      features: ['Responsive Design', 'SEO Optimization', 'Performance Tuning', 'Cross-browser Support'],
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Cross-platform mobile applications using React Native and Flutter for both iOS and Android platforms.',
      features: ['Cross-platform', 'Native Performance', 'App Store Deployment', 'Push Notifications'],
      color: 'from-green-500 to-teal-600'
    },
    {
      icon: Database,
      title: 'Backend Development',
      description: 'Robust backend solutions with RESTful APIs, database design, and cloud integration for scalable applications.',
      features: ['RESTful APIs', 'Database Design', 'Cloud Integration', 'Security Implementation'],
      color: 'from-orange-500 to-red-600'
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'User-centered design solutions with modern interfaces, wireframing, and prototyping for optimal user experience.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
      color: 'from-pink-500 to-rose-600'
    },
    {
      icon: Code,
      title: 'Custom Software',
      description: 'Tailored software solutions to meet specific business requirements with clean, maintainable, and scalable code.',
      features: ['Custom Solutions', 'Code Quality', 'Documentation', 'Maintenance Support'],
      color: 'from-indigo-500 to-blue-600'
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Application performance tuning, code optimization, and speed enhancement for better user experience.',
      features: ['Speed Optimization', 'Code Refactoring', 'Bundle Analysis', 'Performance Monitoring'],
      color: 'from-yellow-500 to-orange-600'
    }
  ];

  return (
    <section id="services" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            My <span className="text-gradient">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive development services to bring your ideas to life
            with cutting-edge technology and best practices.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group perspective-1000"
              >
                <motion.div
                  whileHover={{ rotateY: 180 }}
                  transition={{ duration: 0.6 }}
                  className="relative w-full h-80 preserve-3d cursor-pointer"
                >
                  {/* Front face */}
                  <div className="absolute inset-0 glass-card p-6 backface-hidden rounded-xl">
                    <div className="flex flex-col items-center text-center h-full justify-center">
                      <div className={`p-4 rounded-full bg-gradient-to-r ${service.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {service.description}
                      </p>
                      <div className="mt-4 text-primary text-sm font-medium">
                        Hover to see features →
                      </div>
                    </div>
                  </div>

                  {/* Back face */}
                  <div className="absolute inset-0 glass-card p-6 backface-hidden rotate-y-180 rounded-xl">
                    <div className="flex flex-col h-full">
                      <div className={`p-3 rounded-full bg-gradient-to-r ${service.color} w-fit mx-auto mb-4`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-center mb-6">{service.title}</h3>
                      <div className="space-y-3 flex-1">
                        {service.features.map((feature, featureIndex) => (
                          <motion.div
                            key={featureIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * featureIndex }}
                            className="flex items-center"
                          >
                            <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                            <span className="text-sm">{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full mt-4 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-medium hover:shadow-lg transition-shadow duration-300"
                        onClick={() => {
                          const contactSection = document.getElementById('contact');
                          if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        Get Started
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="glass-card p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Start Your <span className="text-gradient">Project</span>?
            </h3>
            <p className="text-muted-foreground mb-6">
              Let's collaborate to bring your ideas to life with innovative solutions
              and cutting-edge technology.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-hero"
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Let's Work Together
            </motion.button>
          </div>
        </motion.div>
      </div>

    </section>
  );
};

export default Services;