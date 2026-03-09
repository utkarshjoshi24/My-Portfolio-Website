import { motion } from 'framer-motion';
import { Lightbulb, FileText, Hammer, TestTube2, Rocket } from 'lucide-react';

const workflowSteps = [
  { icon: <Lightbulb size={24} />, title: "Idea", desc: "Conceptualization and finding the creative angle." },
  { icon: <FileText size={24} />, title: "Plan", desc: "Wireframing, storyboarding, and architecture design." },
  { icon: <Hammer size={24} />, title: "Build", desc: "Crafting the code or capturing the footage." },
  { icon: <TestTube2 size={24} />, title: "Test", desc: "Refining details, QA testing, and color grading." },
  { icon: <Rocket size={24} />, title: "Deploy", desc: "Launching the final product to the world." }
];

const Workflow = () => {
  return (
    <section id="workflow" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">My <span className="text-primary">Workflow</span></h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-4"></div>
        <p className="text-gray-400 max-w-2xl mx-auto">From initial spark to final launch, the structured process behind every successful project.</p>
      </motion.div>

      <div className="relative mt-20 md:mt-32">
        {/* Connecting Line (Responsive) */}
        <div className="hidden md:block absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-primary/20 via-accent/50 to-primary/20 rounded-full z-0"></div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4 relative z-10">
          {workflowSteps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 rounded-full glass-card flex items-center justify-center text-white mb-6 transform group-hover:-translate-y-4 group-hover:scale-110 transition-all duration-300 shadow-xl border border-white/10 group-hover:border-primary/50 group-hover:text-primary relative group-hover:shadow-primary/20">
                {step.icon}
                {/* Arrow indicator for mobile only */}
                {index < workflowSteps.length - 1 && (
                  <div className="md:hidden absolute -bottom-8 text-gray-600">
                    <div className="w-1 h-6 bg-gradient-to-b from-primary/40 to-transparent"></div>
                  </div>
                )}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-gray-400 px-4">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workflow;
