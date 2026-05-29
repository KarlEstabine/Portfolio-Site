import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const footerLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
];

const socials = [
    { icon: Github, href: 'https://github.com/karlestabine', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/karlestabine', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:karl.estabine@email.com', label: 'Email' },
];

export default function Footer() {
    const handleNav = (href) => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="bg-zinc-950 border-t border-zinc-800/60">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    <div>
                        <div className="text-lg font-bold text-white mb-2">
                            Karl<span className="text-blue-500">.</span>Estabine
                        </div>
                        <p className="text-sm text-zinc-500 max-w-xs">
                            Game Developer & Gameplay Programmer building immersive interactive experiences.
                        </p>
                    </div>

                    <div className="flex flex-col gap-2">
                        <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1">Navigation</p>
                        {footerLinks.map(link => (
                            <button
                                key={link.href}
                                onClick={() => handleNav(link.href)}
                                className="text-sm text-zinc-500 hover:text-white transition-colors text-left"
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-col gap-3">
                        <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1">Connect</p>
                        <div className="flex gap-3">
                            {socials.map(social => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-600 transition-all duration-200"
                                >
                                    <social.icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-zinc-800/60 flex flex-col md:flex-row justify-between items-center gap-2">
                    <p className="text-xs text-zinc-600">© {new Date().getFullYear()} Karl Estabine. All rights reserved.</p>
                    <p className="text-xs text-zinc-600">Built with passion for game development.</p>
                </div>
            </div>
        </footer>
    );
}