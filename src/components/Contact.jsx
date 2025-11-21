import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, Send, Terminal } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { personalInfo } from '../data';

// EmailJS credentials (replace if needed)
const EMAILJS_SERVICE_ID = 'service_32y1d0b';
const EMAILJS_TEMPLATE_ID = 'template_mr7vant';
const EMAILJS_PUBLIC_KEY = '0y1is7tj_Cx65D-eA';

const Contact = () => {
    // ---------- form state ----------
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [chatHistory, setChatHistory] = useState([
        { type: 'system', text: 'Secure connection established.' },
        {
            type: 'bot',
            text: `Hello! I'm ${personalInfo.name}'s AI assistant. How can I help you connect today?`,
        },
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const chatEndRef = useRef(null);

    // ---------- scroll helper ----------
    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    // only scroll when a new user message appears (skip the two initial messages)
    useEffect(() => {
        if (chatHistory.length > 2) {
            scrollToBottom();
        }
    }, [chatHistory]);

    // ---------- send handler ----------
    const handleSend = async (e) => {
        e.preventDefault();
        if (!message.trim()) return;
        const userMsg = message.trim();

        // add user message to chat UI
        setChatHistory((prev) => [...prev, { type: 'user', text: userMsg }]);
        setMessage('');
        setIsTyping(true);

        const templateParams = {
            from_name: name || 'Anonymous User',
            from_email: email || 'No email provided',
            message: userMsg,
            to_name: personalInfo.name,
        };

        try {
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                templateParams,
                EMAILJS_PUBLIC_KEY
            );
            // optional typing delay for UI effect
            await new Promise((resolve) => setTimeout(resolve, 1500));
            setIsTyping(false);
            setChatHistory((prev) => [
                ...prev,
                {
                    type: 'bot',
                    text:
                        "Message received! I've encrypted your transmission and forwarded it to Diya's primary inbox. She'll get back to you shortly.",
                },
            ]);
        } catch (err) {
            console.error('EmailJS error →', err);
            setIsTyping(false);
            setChatHistory((prev) => [
                ...prev,
                { type: 'system', text: 'ERROR: Transmission failed. Please try again later.' },
            ]);
        }
    };

    return (
        <section id="contact" className="py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-sans">
                        Direct Uplink
                    </h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full shadow-[0_0_10px_rgba(255,75,31,0.5)]"></div>
                </motion.div>

                {/* Two‑column layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Contact Info Cards */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="space-y-6"
                    >
                        <div className="p-6 glass-panel rounded-xl border border-white/10 hover:border-primary/50 transition-all group">
                            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                <Terminal className="text-primary" /> Transmission Channels
                            </h3>
                            <div className="space-y-4">
                                {/* Email */}
                                <a
                                    href={`mailto:${personalInfo.contact.email}`}
                                    className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors p-3 rounded-lg hover:bg-white/5"
                                >
                                    <Mail className="text-primary" />
                                    <span>{personalInfo.contact.email}</span>
                                </a>
                                {/* Phone */}
                                <div className="flex items-center gap-4 text-gray-400 p-3 rounded-lg hover:bg-white/5">
                                    <Phone className="text-primary" />
                                    <span>{personalInfo.contact.phone}</span>
                                </div>
                                {/* LinkedIn */}
                                <a
                                    href={personalInfo.contact.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors p-3 rounded-lg hover:bg-white/5"
                                >
                                    <Linkedin className="text-primary" />
                                    <span>LinkedIn Profile</span>
                                </a>
                                {/* GitHub */}
                                <a
                                    href={personalInfo.contact.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors p-3 rounded-lg hover:bg-white/5"
                                >
                                    <Github className="text-primary" />
                                    <span>GitHub Repositories</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Real‑time Chat Interface */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="h-[500px] glass-panel rounded-xl border border-white/10 flex flex-col overflow-hidden relative"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-white/10 bg-black/20 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                <span className="text-white font-mono text-sm">LIVE UPLINK ACTIVE</span>
                            </div>
                            <Terminal size={16} className="text-gray-500" />
                        </div>

                        {/* Messages */}
                        <div className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
                            {chatHistory.map((msg, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-lg text-sm font-sans ${msg.type === 'user'
                                                ? 'bg-primary text-white rounded-br-none'
                                                : msg.type === 'system'
                                                    ? 'bg-transparent text-green-500 font-mono text-xs w-full text-center border border-green-500/20'
                                                    : 'bg-white/10 text-gray-200 rounded-bl-none'
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                </motion.div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white/10 p-3 rounded-lg rounded-bl-none flex gap-1">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                                    </div>
                                </div>
                            )}
                            <div ref={chatEndRef} />
                        </div>

                        {/* Instruction */}
                        <p className="text-gray-400 mb-2 px-4">
                            Please include your <strong>name</strong>, <strong>email</strong>, and a brief <strong>message</strong>. This will be sent directly to Diya's inbox.
                        </p>

                        {/* Input form */}
                        <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-black/20 flex gap-2">
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Your name"
                                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-primary transition-colors font-sans"
                            />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your@email.com"
                                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-primary transition-colors font-sans"
                            />
                            <input
                                type="text"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Type your message..."
                                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary transition-colors font-sans"
                            />
                            <button
                                type="submit"
                                disabled={!message.trim() || isTyping}
                                className="p-2 bg-primary text-white rounded-lg hover:bg-primary/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                <Send size={20} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;