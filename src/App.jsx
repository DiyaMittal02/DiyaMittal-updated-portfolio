import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import Starfield from './components/Starfield';

function App() {
  return (
    <div className="bg-background min-h-screen text-white selection:bg-primary selection:text-white cursor-none relative">
      <Starfield />
      <CustomCursor />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="bg-black/50 backdrop-blur-md py-8 text-center text-gray-500 text-sm border-t border-white/5">
        <p>© {new Date().getFullYear()} Diya Mittal. All rights reserved.</p>
        <p className="mt-2">Crafted with React, Tailwind CSS & Framer Motion</p>
      </footer>
    </div>
  );
}

export default App;
