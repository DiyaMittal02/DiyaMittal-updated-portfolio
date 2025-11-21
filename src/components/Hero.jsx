import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Code2, Terminal } from 'lucide-react';
import { personalInfo } from '../data';
import CyberBreach from './CyberBreach';

const Hero = () => {
    const [showGame, setShowGame] = useState(false);

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-transparent">

            {showGame && <CyberBreach onClose={() => setShowGame(false)} />}

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-white/5 text-gray-300 text-sm font-sans font-semibold mb-6 border border-white/10 backdrop-blur-md">
                        Crafting Digital Experiences
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 font-sans"
                >
                    Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent text-glow">{personalInfo.name}</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-10 font-sans font-light"
                >
                    {personalInfo.tagline}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <a
                        href="#projects"
                        className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/25 transition-all transform hover:-translate-y-1"
                    >
                        View Projects <ArrowRight className="ml-2 h-5 w-5" />
                    </a>
                    <button
                        onClick={() => setShowGame(true)}
                        className="inline-flex items-center justify-center px-8 py-3 border border-white/20 text-base font-medium rounded-full text-white bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all group"
                    >
                        <Sparkles className="mr-2 h-5 w-5 text-yellow-300 group-hover:rotate-12 transition-transform" />
                        Initiate System Breach
                    </button>
                </motion.div>

                {/* Floating Icons */}
                <motion.div
                    animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 left-10 md:left-1/4 text-white/5 pointer-events-none"
                >
                    <Terminal size={64} />
                </motion.div>
                <motion.div
                    animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-1/4 right-10 md:right-1/4 text-white/5 pointer-events-none"
                >
                    <Code2 size={64} />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
