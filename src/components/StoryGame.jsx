import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, Sparkles, BookOpen } from 'lucide-react';

const storyNodes = {
    start: {
        text: "You stand at the edge of the Digital Void. Before you lies a path woven from lines of code and fragments of memory.",
        choices: [
            { text: "Investigate the glowing light", next: "origin" },
            { text: "Analyze the system architecture", next: "structure" }
        ]
    },
    origin: {
        text: "The light coalesces into a memory: A young developer discovering the magic of creation. 'It starts with a single line,' a voice whispers.",
        background: "bg-gradient-to-br from-indigo-900 to-purple-900",
        choices: [
            { text: "Focus on the craft", next: "craft" },
            { text: "Seek collaborators", next: "team" }
        ]
    },
    structure: {
        text: "You see vast structures—Logic Gates and Data Streams. It's beautiful, but chaotic. It needs order.",
        background: "bg-gradient-to-br from-slate-900 to-blue-900",
        choices: [
            { text: "Build a framework", next: "craft" },
            { text: "Debug the chaos", next: "debug" }
        ]
    },
    craft: {
        text: "You spend nights weaving logic. The 'Sprits' Solace' takes form—a world of puzzles and narrative. You learn that code is not just function, but feeling.",
        background: "bg-gradient-to-br from-emerald-900 to-teal-900",
        choices: [
            { text: "Push for perfection", next: "mastery" },
            { text: "Share with the world", next: "impact" }
        ]
    },
    team: {
        text: "You join forces with others at the Xbox Game Camp. Voices merge, ideas clash and blend. Together, you orchestrate a symphony of gameplay.",
        background: "bg-gradient-to-br from-orange-900 to-red-900",
        choices: [
            { text: "Lead the charge", next: "leadership" },
            { text: "Support the foundation", next: "impact" }
        ]
    },
    debug: {
        text: "The bugs are relentless. Shadows in the code. But with patience (and Git), you untangle the knots. You realize that failure is just an undocumented feature of learning.",
        background: "bg-gradient-to-br from-gray-900 to-black",
        choices: [
            { text: "Refactor everything", next: "mastery" },
            { text: "Document the journey", next: "impact" }
        ]
    },
    leadership: {
        text: "Standing at the helm, you guide the project to completion. 100% on-time delivery. The team celebrates. You've not just built a game; you've built a team.",
        final: true
    },
    mastery: {
        text: "The code sings. Optimization achieved. From AI models analyzing skin tones to simulating courtrooms, your technical prowess grows with every commit.",
        final: true
    },
    impact: {
        text: "Your work touches lives. Whether it's helping readers swap books or law students practice, you see the human connection behind the screen.",
        final: true
    }
};

const StoryGame = ({ onClose }) => {
    const [currentNode, setCurrentNode] = useState('start');
    const [history, setHistory] = useState([]);

    const handleChoice = (next) => {
        setHistory([...history, currentNode]);
        setCurrentNode(next);
    };

    const resetGame = () => {
        setCurrentNode('start');
        setHistory([]);
    };

    const node = storyNodes[currentNode];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
        >
            <div className={`relative w-full max-w-2xl min-h-[500px] glass-panel rounded-2xl overflow-hidden flex flex-col shadow-2xl border border-white/10 ${node.background || 'bg-black/50'}`}>

                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-white/10">
                    <div className="flex items-center gap-2 text-primary">
                        <BookOpen size={20} />
                        <span className="font-serif font-bold tracking-widest">CHRONICLES OF CODE</span>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 p-8 flex flex-col justify-center items-center text-center relative overflow-hidden">
                    {/* Ambient Particles */}
                    <div className="absolute inset-0 pointer-events-none">
                        {[...Array(5)].map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{
                                    y: [0, -100],
                                    opacity: [0, 0.5, 0],
                                    x: Math.random() * 100 - 50
                                }}
                                transition={{
                                    duration: Math.random() * 5 + 5,
                                    repeat: Infinity,
                                    delay: Math.random() * 2
                                }}
                                className="absolute bottom-0 left-1/2 w-1 h-1 bg-white rounded-full blur-sm"
                            />
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentNode}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                            className="z-10"
                        >
                            <p className="text-xl md:text-2xl leading-relaxed font-serif text-gray-100 mb-8 text-glow">
                                "{node.text}"
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Choices */}
                <div className="p-6 bg-black/20 border-t border-white/10">
                    <div className="grid gap-4">
                        {node.final ? (
                            <button
                                onClick={resetGame}
                                className="group flex items-center justify-center w-full p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover:scale-[1.02]"
                            >
                                <span className="font-sans text-lg">Begin a New Journey</span>
                                <Sparkles className="ml-2 text-yellow-400 group-hover:rotate-12 transition-transform" />
                            </button>
                        ) : (
                            node.choices.map((choice, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleChoice(choice.next)}
                                    className="group flex items-center justify-between w-full p-4 rounded-lg bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/50 transition-all text-left"
                                >
                                    <span className="font-sans text-gray-300 group-hover:text-white transition-colors">{choice.text}</span>
                                    <ChevronRight className="text-gray-500 group-hover:text-primary group-hover:translate-x-1 transition-transform" />
                                </button>
                            ))
                        )}
                    </div>
                </div>

            </div>
        </motion.div>
    );
};

export default StoryGame;
