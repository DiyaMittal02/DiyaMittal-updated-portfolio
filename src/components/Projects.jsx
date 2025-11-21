import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Folder } from 'lucide-react';
import { projects } from '../data';

const Projects = () => {
    return (
        <section id="projects" className="py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-sans">Featured Projects</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full shadow-[0_0_10px_rgba(255,75,31,0.5)]"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{
                                y: -10,
                                rotateX: 5,
                                rotateY: 5,
                                transition: { duration: 0.2 }
                            }}
                            className="glass-panel rounded-xl overflow-hidden border border-white/10 hover:border-primary/50 transition-all group perspective-1000"
                        >
                            <div className="p-6 h-full flex flex-col relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                        <Folder size={24} />
                                    </div>
                                    <div className="flex gap-3">
                                        <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                                            <Github size={20} />
                                        </a>
                                        <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                                            <ExternalLink size={20} />
                                        </a>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors font-mono">
                                    {project.title}
                                </h3>

                                <div className="text-sm text-gray-500 mb-4 font-mono">{project.date}</div>

                                <div className="space-y-2 mb-6 flex-grow">
                                    {project.description.map((desc, i) => (
                                        <p key={i} className="text-gray-400 text-sm line-clamp-3 font-sans">
                                            {desc}
                                        </p>
                                    ))}
                                </div>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full border border-primary/20 font-mono"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
