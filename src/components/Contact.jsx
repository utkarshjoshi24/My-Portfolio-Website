import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, handle form submission via API (e.g. EmailJS, Formspree)
    console.log("Form Submitted", formData);
    alert("Message sent! (Mock)");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 relative z-10 bg-dark-800/20 border-t border-white/5">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        
        {/* Text Col */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:w-1/2 space-y-6 text-center md:text-left"
        >
          <h2 className="text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white">Let’s build <br/><span className="text-gradient">something amazing</span> <br/>together.</h2>
          
          <p className="text-gray-400 text-lg">Looking to collaborate on a video project, or need a developer for your next big idea? Feel free to reach out.</p>

          <div className="flex justify-center md:justify-start gap-4 pt-4">
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full glass hover:bg-white/10 hover:text-primary transition-all shadow-lg hover:shadow-primary/20 group">
              <Github size={24} className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full glass hover:bg-white/10 hover:text-accent transition-all shadow-lg hover:shadow-accent/20 group">
              <Linkedin size={24} className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="mailto:hello@example.com" className="p-4 rounded-full glass hover:bg-white/10 hover:text-primary transition-all shadow-lg hover:shadow-primary/20 group">
              <Mail size={24} className="group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </motion.div>

        {/* Form Col */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:w-1/2 w-full"
        >
          <form onSubmit={handleSubmit} className="glass-card p-8 rounded-3xl flex flex-col gap-6">
            <div className="relative group">
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required 
                className="w-full bg-dark-900/50 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-transparent focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all peer" 
                placeholder="Name" 
              />
              <label className="absolute left-4 -top-3 bg-dark-800 px-1 text-sm text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-4 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-primary pointer-events-none rounded">Name</label>
            </div>

            <div className="relative group">
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required 
                className="w-full bg-dark-900/50 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-transparent focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all peer" 
                placeholder="Email" 
              />
              <label className="absolute left-4 -top-3 bg-dark-800 px-1 text-sm text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-4 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-primary pointer-events-none rounded">Email</label>
            </div>

            <div className="relative group">
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                required 
                rows="4"
                className="w-full bg-dark-900/50 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-transparent focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all peer resize-none" 
                placeholder="Message" 
              ></textarea>
              <label className="absolute left-4 -top-3 bg-dark-800 px-1 text-sm text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-4 peer-focus:-top-3 peer-focus:text-sm peer-focus:text-primary pointer-events-none rounded">Message</label>
            </div>
            
            <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-dark-900">
              Send Message <Send size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
