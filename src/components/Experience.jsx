import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { experience } from '../data';

const Experience = () => {
    return (
        <section id="experience" className="py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-sans">Experience</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full shadow-[0_0_10px_rgba(255,75,31,0.5)]"></div>
                </motion.div>

                <div className="relative max-w-3xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-white/10"></div>

                    {experience.map((job, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className={`relative flex flex-col md:flex-row gap-8 mb-12 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                }`}
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background z-10 mt-1.5 shadow-[0_0_10px_rgba(255,75,31,0.5)]"></div>

                            {/* Content */}
                            <div className="ml-8 md:ml-0 md:w-1/2">
                                <div className={`glass-panel p-6 rounded-xl border border-white/10 hover:border-primary/50 transition-colors ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'
                                    }`}>
                                    <div className={`flex flex-col ${index % 2 === 0 ? 'md:items-start' : 'md:items-end'}`}>
                                        <h3 className="text-xl font-bold text-white font-sans">{job.role}</h3>
                                        <h4 className="text-primary font-medium mb-2 font-mono">{job.company}</h4>
                                        <div className="flex items-center text-gray-500 text-sm mb-4 font-mono">
                                            <Calendar size={14} className="mr-2" />
                                            {job.duration}
                                        </div>
                                        <ul className={`space-y-2 text-gray-400 text-sm font-sans ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                                            {job.description.map((desc, i) => (
                                                <li key={i}>{desc}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Empty space for the other side */}
                            <div className="hidden md:block md:w-1/2"></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
