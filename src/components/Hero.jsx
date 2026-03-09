import { motion } from 'framer-motion';
import { ArrowDown, Github, Mail, MonitorPlay } from 'lucide-react';

const Hero = () => {
  return (
    <>
      {/* Intro Shutter Animation (Plays once on load) */}
      <motion.div
        className="fixed inset-0 z-[100] bg-dark-900 flex justify-center items-center pointer-events-none"
        initial={{ y: 0 }}
        animate={{ y: "-100%" }}
        transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1], delay: 1.5 }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-white text-3xl md:text-5xl font-bold tracking-[0.3em] uppercase"
        >
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-red-500 inline-block mr-4"
          >
            ●
          </motion.span>
          REC
        </motion.div>
      </motion.div>

      <section id="home" className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden bg-dark-950">
        
        {/* Cinematic Background Video Layer */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-40 mix-blend-screen"
            src="https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
          >
            Your browser does not support the video tag.
          </video>
          
          {/* Vignette & overlays for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-dark-900"></div>
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Hero Content */}
        <div className="z-10 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.p 
            className="text-primary tracking-[0.3em] uppercase text-xs md:text-sm font-semibold mb-6 flex items-center justify-center gap-3 backdrop-blur-sm bg-white/5 py-2 px-6 rounded-full border border-white/10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.2 }}
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            A Creative Portfolio
          </motion.p>
          
          <motion.h1 
            className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 leading-tight drop-shadow-2xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.4, ease: "easeOut" }}
          >
            Filmmaker <br className="md:hidden" />
            <span className="text-gray-500 text-3xl md:text-6xl mx-2">&</span> <br className="hidden md:block" />
            <span className="text-gradient">Full-Stack<br />Developer</span>
          </motion.h1>
          
          <motion.p 
            className="text-gray-300 text-lg md:text-xl max-w-2xl mb-12 drop-shadow-md font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.8 }}
          >
            I craft cinematic stories through the lens and build modern, interactive web applications through code. Bringing creative vision to digital reality.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-5 items-center justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 3 }}
          >
            <a href="#work" className="px-8 py-4 rounded-full bg-white text-dark-900 font-bold flex items-center gap-3 hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.3)]">
              <MonitorPlay size={22} /> View My Work
            </a>
            <a href="#contact" className="px-8 py-4 rounded-full glass font-semibold flex items-center gap-3 hover:bg-white/10 transition-all border border-white/20 hover:border-white/40">
              Contact Me <Mail size={20} />
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-400 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5, duration: 1 }}
        >
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="p-3 rounded-full border border-white/20 bg-dark-900/50 backdrop-blur-md"
          >
            <ArrowDown size={24} />
          </motion.div>
        </motion.div>
      </section>
    </>
  );
};

export default Hero;
