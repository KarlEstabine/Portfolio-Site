import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleNav = (href) => {
        setMobileOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800/60' : 'bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <button onClick={() => handleNav('#hero')} className="text-lg font-bold tracking-tight text-white">
                    Karl<span className="text-blue-500">.</span>Estabine
                </button>

                {/* Desktop */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map(link => (
                        <button
                            key={link.href}
                            onClick={() => handleNav(link.href)}
                            className="text-sm text-zinc-400 hover:text-white transition-colors duration-200"
                        >
                            {link.label}
                        </button>
                    ))}
                    <button
                        onClick={() => handleNav('#contact')}
                        className="text-sm px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium transition-all duration-200"
                    >
                        Get In Touch
                    </button>
                </div>

                {/* Mobile toggle */}
                <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-white">
                    {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-800/60 overflow-hidden"
                    >
                        <div className="flex flex-col px-6 py-4 gap-3">
                            {navLinks.map(link => (
                                <button
                                    key={link.href}
                                    onClick={() => handleNav(link.href)}
                                    className="text-sm text-zinc-400 hover:text-white transition-colors py-2 text-left"
                                >
                                    {link.label}
                                </button>
                            ))}
                            <button
                                onClick={() => handleNav('#contact')}
                                className="text-sm px-5 py-2.5 rounded-full bg-blue-600 text-white font-medium mt-2 w-fit"
                            >
                                Get In Touch
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}