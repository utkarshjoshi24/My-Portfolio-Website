import { motion } from 'framer-motion';
import { skillsData } from '../data/skillsData';

const Skills = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
  };

  return (
    <section id="skills" className="py-24 px-6 md:px-12 bg-dark-800/20 relative z-10 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical <span className="text-accent">Skills</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent to-primary mx-auto rounded-full mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">Languages, frameworks, and tools that I use to bring ideas to life.</p>
        </motion.div>

        <div className="flex flex-col gap-12">
          {skillsData.map((categoryGroup, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col md:flex-row gap-6 md:gap-12 items-start md:items-center"
            >
              <div className="md:w-1/4">
                <h3 className="text-xl font-bold text-white border-l-4 border-accent pl-4 py-1">{categoryGroup.category}</h3>
              </div>
              
              <motion.div 
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="md:w-3/4 flex flex-wrap gap-3"
              >
                {categoryGroup.skills.map((skill, skillIndex) => (
                  <motion.div 
                    key={skillIndex} 
                    variants={item}
                    className="glass px-5 py-2.5 rounded-full text-sm font-medium tracking-wide text-gray-200 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all cursor-default shadow-lg shadow-black/5"
                  >
                    {skill}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
