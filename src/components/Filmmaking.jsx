import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { videoPortfolio } from '../data/videoPortfolio';

const Filmmaking = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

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
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
  };

  return (
    <section id="filmmaking" className="py-24 px-6 md:px-12 bg-dark-800/20 relative z-10 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:text-left flex flex-col md:flex-row md:justify-between md:items-end gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Filmmaking <span className="text-primary">Portfolio</span></h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full mb-4"></div>
            <p className="text-gray-400 max-w-xl">Showcasing my work in videography, narrative storytelling, and professional color grading using DaVinci Resolve.</p>
          </div>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {videoPortfolio.map((video) => (
            <motion.div 
              key={video.id} 
              variants={item}
              className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-video bg-dark-800 border border-white/10 shadow-2xl"
              onClick={() => setSelectedVideo(video)}
            >
              <img 
                src={video.thumbnail} 
                alt={video.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-dark-900/40 to-transparent flex flex-col justify-end p-6 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">{video.category}</span>
                <h3 className="text-2xl font-bold text-white mb-2">{video.title}</h3>
                <p className="text-sm text-gray-300 line-clamp-2 md:line-clamp-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{video.description}</p>
              </div>
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center text-white backdrop-blur-md shadow-lg shadow-primary/30 transform group-hover:scale-110 transition-transform duration-300">
                  <Play size={32} className="ml-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/95 backdrop-blur-sm"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 hover:bg-white/20 text-white transition-colors"
              >
                <X size={24} />
              </button>
              
              {/* Note: Using a standard HTML5 video element for demo purposes. In production, consider a robust player like ReactPlayer. */}
              <video 
                src={selectedVideo.videoUrl} 
                controls 
                autoPlay 
                className="w-full h-full object-contain"
              >
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Filmmaking;
