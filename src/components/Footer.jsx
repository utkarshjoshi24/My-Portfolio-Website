import { Code } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-900 border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
        <div className="flex items-center gap-2">
          <Code size={20} className="text-primary" />
          <span className="text-xl font-bold tracking-tight text-white">UJ<span className="text-primary">.dev</span></span>
        </div>
        
        <p className="text-gray-500 text-sm flex-grow md:text-center">
          &copy; {new Date().getFullYear()} Utkarsh Joshi. Built with React & Tailwind CSS.
        </p>
        
        <div className="flex gap-4 text-sm text-gray-400">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#filmmaking" className="hover:text-white transition-colors">Portfolio</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
