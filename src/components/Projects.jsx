import { motion } from 'framer-motion';
import { ExternalLink, Github, TerminalSquare } from 'lucide-react';
import { projectsData } from '../data/projectsData';

const Projects = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="dev-projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Development <span className="text-primary">Projects</span></h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-4"></div>
        <p className="text-gray-400 max-w-2xl mx-auto">Building modern, animated web applications and scalable backend systems using the latest technologies.</p>
      </motion.div>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
      >
        {projectsData.map((project) => (
          <motion.div 
            key={project.id} 
            variants={item}
            className="glass-card rounded-2xl p-8 flex flex-col h-full hover:-translate-y-2 transition-transform duration-300 relative group overflow-hidden border border-white/5"
          >
            {/* Subtle glowing background effect on hover */}
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500 rounded-2xl pointer-events-none"></div>
            
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-primary/10 rounded-xl text-primary border border-primary/20 shadow-lg shadow-primary/5">
                <TerminalSquare size={28} />
              </div>
              <div className="flex gap-4 items-center">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="GitHub Repository">
                    <Github size={22} />
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors" aria-label="Live Demo">
                    <ExternalLink size={22} />
                  </a>
                )}
              </div>
            </div>

            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">{project.title}</h3>
            <p className="text-gray-400 mb-8 flex-grow leading-relaxed">{project.description}</p>
            
            <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/5">
              {project.tech.map((tech, index) => (
                <span key={index} className="px-3 py-1 text-xs font-mono font-medium tracking-wide text-accent bg-accent/10 rounded-md border border-accent/20">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;
