import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data';

const About = () => {
    return (
        <section id="about" className="py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-sans">About Me</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full shadow-[0_0_10px_rgba(255,75,31,0.5)]"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="relative"
                    >
                        <div className="aspect-square rounded-2xl overflow-hidden glass-panel border border-white/10 relative group">
                            <img
                                src="/profile.jpg"
                                alt="Diya Mittal"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://ui-avatars.com/api/?name=Diya+Mittal&background=0D8ABC&color=fff&size=500";
                                }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                <span className="text-white font-mono text-sm">System Architect</span>
                            </div>
                        </div>
                        {/* Decorative elements */}
                        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary rounded-full blur-2xl opacity-20"></div>
                        <div className="absolute -top-6 -left-6 w-24 h-24 bg-secondary rounded-full blur-2xl opacity-20"></div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h3 className="text-2xl font-semibold text-white mb-6 font-sans">
                            {personalInfo.role}
                        </h3>
                        <p className="text-gray-300 text-lg leading-relaxed mb-6 font-sans font-light">
                            {personalInfo.about}
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 glass-panel rounded-lg border border-white/10 hover:border-primary/50 transition-colors">
                                <h4 className="text-primary font-bold text-xl mb-1 font-mono">03+</h4>
                                <p className="text-gray-400 text-sm">Years Coding</p>
                            </div>
                            <div className="p-4 glass-panel rounded-lg border border-white/10 hover:border-secondary/50 transition-colors">
                                <h4 className="text-secondary font-bold text-xl mb-1 font-mono">05+</h4>
                                <p className="text-gray-400 text-sm">Projects Completed</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
