import { motion } from 'framer-motion';
import { Award, Briefcase, Film, Code } from 'lucide-react';

const About = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">About <span className="text-primary">Me</span></h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Col: Text */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-6 text-gray-400 text-lg"
        >
          <p>
            I am a versatile creator navigating the intersection of visual storytelling and software engineering. My background in filmmaking taught me how to craft compelling narratives, direct attention, and elicit emotion.
          </p>
          <p>
            Transitioning into a full-stack developer, I found that coding relies on the same core principles: creative problem solving, structuring narrative (user experience), and combining tools to produce a cohesive final product.
          </p>
          <p>
            Whether I'm color grading a documentary in DaVinci Resolve or building a scalable backend with Node.js and MongoDB, my passion lies in delivering high-quality, impactful digital experiences.
          </p>
        </motion.div>

        {/* Right Col: Timeline/Cards */}
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <motion.div variants={item} className="glass-card p-6 rounded-2xl flex flex-col items-center text-center gap-3 hover:-translate-y-2 transition-transform duration-300">
            <Film size={40} className="text-primary mb-2" />
            <h3 className="text-xl font-bold text-white">Videography</h3>
            <p className="text-sm text-gray-400">Capturing moments with cinematic composition and lighting.</p>
          </motion.div>
          
          <motion.div variants={item} className="glass-card p-6 rounded-2xl flex flex-col items-center text-center gap-3 hover:-translate-y-2 transition-transform duration-300">
            <Award size={40} className="text-accent mb-2" />
            <h3 className="text-xl font-bold text-white">Video Editing</h3>
            <p className="text-sm text-gray-400">6+ months experience mastering DaVinci Resolve & grading.</p>
          </motion.div>

          <motion.div variants={item} className="glass-card p-6 rounded-2xl flex flex-col items-center text-center gap-3 hover:-translate-y-2 transition-transform duration-300">
            <Code size={40} className="text-primary mb-2" />
            <h3 className="text-xl font-bold text-white">Frontend</h3>
            <p className="text-sm text-gray-400">Crafting animated, responsive UI with React and Tailwind.</p>
          </motion.div>

          <motion.div variants={item} className="glass-card p-6 rounded-2xl flex flex-col items-center text-center gap-3 hover:-translate-y-2 transition-transform duration-300">
            <Briefcase size={40} className="text-accent mb-2" />
            <h3 className="text-xl font-bold text-white">Backend</h3>
            <p className="text-sm text-gray-400">Building robust REST APIs and managing database schemas.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
