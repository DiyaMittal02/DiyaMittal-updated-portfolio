import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shield, Zap, Terminal, Lock, Unlock } from 'lucide-react';

const CyberBreach = ({ onClose }) => {
    const [gameState, setGameState] = useState('start'); // start, playing, won, lost
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [nodes, setNodes] = useState([]);
    const [hackLog, setHackLog] = useState([]);
    const gameAreaRef = useRef(null);

    // Game Loop
    useEffect(() => {
        if (gameState !== 'playing') return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    setGameState('lost');
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        const spawner = setInterval(() => {
            if (nodes.length < 5) {
                const id = Math.random().toString(36).substr(2, 9);
                const x = Math.random() * 80 + 10; // 10% to 90%
                const y = Math.random() * 80 + 10;
                const type = Math.random() > 0.8 ? 'firewall' : 'data'; // firewall takes 2 clicks

                setNodes((prev) => [...prev, { id, x, y, type, clicks: type === 'firewall' ? 2 : 1, createdAt: Date.now() }]);
            }
        }, 800);

        return () => {
            clearInterval(timer);
            clearInterval(spawner);
        };
    }, [gameState, nodes.length]);

    // Win Condition
    useEffect(() => {
        if (score >= 100) {
            setGameState('won');
        }
    }, [score]);

    const handleNodeClick = (id, type) => {
        setNodes((prev) => prev.map(node => {
            if (node.id === id) {
                const newClicks = node.clicks - 1;
                if (newClicks <= 0) {
                    // Node destroyed
                    const points = type === 'firewall' ? 20 : 10;
                    setScore(s => s + points);
                    setHackLog(l => [`> Decrypted ${type} packet... +${points}%`, ...l.slice(0, 4)]);
                    return null;
                }
                return { ...node, clicks: newClicks };
            }
            return node;
        }).filter(Boolean));
    };

    const startGame = () => {
        setGameState('playing');
        setScore(0);
        setTimeLeft(30);
        setNodes([]);
        setHackLog(['> Initializing breach protocol...', '> Target: Mainframe']);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 font-mono"
        >
            <div className="relative w-full max-w-5xl h-[600px] bg-black border border-primary/50 rounded-lg overflow-hidden flex shadow-[0_0_50px_rgba(31,221,255,0.2)]">

                {/* Left Panel: Stats & Log */}
                <div className="w-64 bg-black/50 border-r border-primary/30 p-6 flex flex-col">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-primary mb-2 flex items-center gap-2">
                            <Terminal size={24} /> BREACH
                        </h2>
                        <div className="text-xs text-gray-500">SYSTEM STATUS: {gameState === 'playing' ? 'COMPROMISED' : 'SECURE'}</div>
                    </div>

                    <div className="mb-8 space-y-4">
                        <div>
                            <div className="text-xs text-gray-400 mb-1">DECRYPTION PROGRESS</div>
                            <div className="w-full h-4 bg-gray-900 rounded-full overflow-hidden border border-gray-700">
                                <motion.div
                                    className="h-full bg-gradient-to-r from-primary to-secondary"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${Math.min(score, 100)}%` }}
                                />
                            </div>
                            <div className="text-right text-primary font-bold mt-1">{score}%</div>
                        </div>

                        <div>
                            <div className="text-xs text-gray-400 mb-1">TIME REMAINING</div>
                            <div className="text-3xl font-bold text-white">{timeLeft}s</div>
                        </div>
                    </div>

                    <div className="flex-1 bg-black/80 rounded border border-gray-800 p-4 overflow-hidden">
                        <div className="text-xs text-gray-500 mb-2 border-b border-gray-800 pb-1">SYSTEM LOG</div>
                        <div className="space-y-1">
                            {hackLog.map((log, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="text-xs text-green-400 font-mono"
                                >
                                    {log}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Panel: Game Area */}
                <div className="flex-1 relative bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900 to-black overflow-hidden cursor-crosshair" ref={gameAreaRef}>
                    {/* Grid Background */}
                    <div className="absolute inset-0" style={{
                        backgroundImage: 'linear-gradient(rgba(31, 221, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(31, 221, 255, 0.1) 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                    }}></div>

                    {gameState === 'start' && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm z-10">
                            <Shield size={64} className="text-primary mb-4 animate-pulse" />
                            <h1 className="text-4xl font-bold text-white mb-2">SYSTEM LOCKED</h1>
                            <p className="text-gray-400 mb-8">Breach the firewall to access secure data.</p>
                            <button
                                onClick={startGame}
                                className="px-8 py-3 bg-primary text-black font-bold rounded hover:bg-white hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,75,31,0.5)]"
                            >
                                INITIATE HACK
                            </button>
                        </div>
                    )}

                    {gameState === 'lost' && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-900/20 backdrop-blur-sm z-10">
                            <Lock size={64} className="text-red-500 mb-4" />
                            <h1 className="text-4xl font-bold text-white mb-2">ACCESS DENIED</h1>
                            <p className="text-red-300 mb-8">Security protocols engaged. Connection terminated.</p>
                            <button
                                onClick={startGame}
                                className="px-8 py-3 border border-red-500 text-red-500 font-bold rounded hover:bg-red-500 hover:text-white transition-all"
                            >
                                RETRY CONNECTION
                            </button>
                        </div>
                    )}

                    {gameState === 'won' && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-green-900/20 backdrop-blur-sm z-10">
                            <Unlock size={64} className="text-green-500 mb-4" />
                            <h1 className="text-4xl font-bold text-white mb-2">ACCESS GRANTED</h1>
                            <p className="text-green-300 mb-8">Mainframe compromised. Downloading portfolio assets...</p>
                            <button
                                onClick={onClose}
                                className="px-8 py-3 bg-green-500 text-black font-bold rounded hover:bg-white transition-all shadow-[0_0_20px_rgba(34,197,94,0.5)]"
                            >
                                ENTER SYSTEM
                            </button>
                        </div>
                    )}

                    {/* Game Nodes */}
                    <AnimatePresence>
                        {nodes.map((node) => (
                            <motion.button
                                key={node.id}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                style={{
                                    left: `${node.x}%`,
                                    top: `${node.y}%`,
                                }}
                                className={`absolute w-16 h-16 -ml-8 -mt-8 rounded-full flex items-center justify-center border-2 transition-colors
                  ${node.type === 'firewall'
                                        ? 'border-red-500 bg-red-500/20 hover:bg-red-500/40 text-red-500'
                                        : 'border-secondary bg-secondary/20 hover:bg-secondary/40 text-secondary'
                                    }
                `}
                                onClick={() => handleNodeClick(node.id, node.type)}
                            >
                                {node.type === 'firewall' ? <Shield size={24} /> : <Zap size={24} />}
                                {node.type === 'firewall' && node.clicks > 1 && (
                                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full text-black text-xs flex items-center justify-center font-bold">
                                        {node.clicks}
                                    </div>
                                )}
                            </motion.button>
                        ))}
                    </AnimatePresence>

                </div>

                <button onClick={onClose} className="absolute top-4 right-4 z-20 text-gray-500 hover:text-white">
                    <X size={24} />
                </button>
            </div>
        </motion.div>
    );
};

export default CyberBreach;
