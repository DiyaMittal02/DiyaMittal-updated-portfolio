import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Cpu, Database, Lock, Unlock, RefreshCw } from 'lucide-react';

const fragments = [
    { id: 1, type: 'memory', content: "First Line of Code", detail: "The spark of creation.", icon: <Code2 size={24} /> },
    { id: 2, type: 'project', content: "Xbox Game Camp", detail: "Leading the team.", icon: <Gamepad2 size={24} /> },
    { id: 3, type: 'skill', content: "Problem Solving", detail: "Debugging reality.", icon: <Cpu size={24} /> },
    { id: 4, type: 'memory', content: "Late Night Commits", detail: "Coffee and logic.", icon: <Database size={24} /> },
    { id: 5, type: 'project', content: "Myntra Aura", detail: "AI meets Fashion.", icon: <Sparkles size={24} /> },
    { id: 6, type: 'skill', content: "System Design", detail: "Architecting dreams.", icon: <Layout size={24} /> },
    { id: 7, type: 'memory', content: "Open Source", detail: "Community power.", icon: <Globe size={24} /> },
    { id: 8, type: 'project', content: "Moot Court", detail: "Digital Justice.", icon: <Scale size={24} /> },
    { id: 9, type: 'core', content: "CORE MEMORY", detail: "Passion for Tech.", icon: <Heart size={24} /> },
];

import { Code2, Gamepad2, Sparkles, Layout, Globe, Scale, Heart } from 'lucide-react';

const MemoryGame = ({ onClose }) => {
    const [grid, setGrid] = useState(Array(9).fill(null).map((_, i) => ({
        ...fragments[i],
        status: 'locked', // locked, unlocking, unlocked
        glitch: Math.random() > 0.7
    })));

    const [progress, setProgress] = useState(0);
    const [selectedFragment, setSelectedFragment] = useState(null);

    useEffect(() => {
        const interval = setInterval(() => {
            setGrid(prev => prev.map(item => ({
                ...item,
                glitch: item.status === 'locked' && Math.random() > 0.8
            })));
        }, 200);
        return () => clearInterval(interval);
    }, []);

    const handleUnlock = (index) => {
        if (grid[index].status === 'unlocked') {
            setSelectedFragment(grid[index]);
            return;
        }

        const newGrid = [...grid];
        newGrid[index].status = 'unlocking';
        setGrid(newGrid);

        setTimeout(() => {
            newGrid[index].status = 'unlocked';
            setGrid([...newGrid]);
            setProgress(prev => Math.min(prev + (100 / 9), 100));
            setSelectedFragment(newGrid[index]);
        }, 800);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4"
        >
            <div className="relative w-full max-w-4xl h-[600px] glass-panel rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-2xl border border-primary/30">

                {/* Left Panel: Game Grid */}
                <div className="flex-1 p-8 border-r border-white/10 flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-2 text-primary">
                            <Database size={20} />
                            <span className="font-mono font-bold tracking-widest">MEMORY CORE RESTORATION</span>
                        </div>
                        <div className="text-xs font-mono text-primary/70">
                            INTEGRITY: {Math.round(progress)}%
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-1 bg-white/10 rounded-full mb-8 overflow-hidden">
                        <motion.div
                            className="h-full bg-primary shadow-[0_0_10px_rgba(255,75,31,0.5)]"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                        />
                    </div>

                    <div className="grid grid-cols-3 gap-4 flex-1">
                        {grid.map((item, index) => (
                            <motion.button
                                key={item.id}
                                onClick={() => handleUnlock(index)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`relative rounded-xl border overflow-hidden transition-all duration-300 flex items-center justify-center group
                  ${item.status === 'locked'
                                        ? 'bg-black/40 border-white/10 hover:border-primary/50'
                                        : 'bg-primary/10 border-primary/50 shadow-[0_0_15px_rgba(255,75,31,0.2)]'
                                    }
                  ${item.glitch ? 'translate-x-1' : ''}
                `}
                            >
                                {item.status === 'locked' ? (
                                    <Lock size={24} className={`text-gray-600 group-hover:text-primary transition-colors ${item.glitch ? 'opacity-50' : ''}`} />
                                ) : item.status === 'unlocking' ? (
                                    <RefreshCw size={24} className="text-primary animate-spin" />
                                ) : (
                                    <div className="text-primary">
                                        {item.icon}
                                    </div>
                                )}

                                {/* Glitch Effect Overlay */}
                                {item.glitch && (
                                    <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
                                )}
                            </motion.button>
                        ))}
                    </div>
                </div>

                {/* Right Panel: Details */}
                <div className="w-full md:w-80 bg-black/20 p-8 flex flex-col relative">
                    <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
                        <X size={24} />
                    </button>

                    <div className="flex-1 flex flex-col justify-center items-center text-center">
                        <AnimatePresence mode="wait">
                            {selectedFragment ? (
                                <motion.div
                                    key={selectedFragment.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="space-y-4"
                                >
                                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto text-primary mb-4 border border-primary/30 shadow-[0_0_20px_rgba(255,75,31,0.3)]">
                                        {selectedFragment.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-white font-mono">{selectedFragment.content}</h3>
                                    <p className="text-gray-400 font-sans">{selectedFragment.detail}</p>
                                    <div className="pt-4">
                                        <span className="text-xs font-mono text-primary/50 border border-primary/20 px-2 py-1 rounded">
                                            DATA RESTORED
                                        </span>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-gray-500 font-mono text-sm"
                                >
                                    <Cpu size={48} className="mx-auto mb-4 opacity-20" />
                                    <p>SELECT A MEMORY BLOCK TO DECRYPT</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

            </div>
        </motion.div>
    );
};

export default MemoryGame;
