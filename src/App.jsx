import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Filmmaking from './components/Filmmaking';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Workflow from './components/Workflow';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

function App() {
  return (
    <div className="bg-dark-900 min-h-screen text-gray-100 font-sans selection:bg-primary/30 selection:text-white">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Filmmaking />
        <Projects />
        <Skills />
        <Workflow />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
