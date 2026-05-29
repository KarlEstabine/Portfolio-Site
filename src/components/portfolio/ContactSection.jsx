import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, Github, Linkedin, Mail, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const socials = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/karlestabine', handle: '@karlestabine' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/karlestabine', handle: 'Karl Estabine' },
    { icon: Mail, label: 'Email', href: 'mailto:karl.estabine@email.com', handle: 'karl.estabine@email.com' },
];

export default function ContactSection() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [sending, setSending] = useState(false);
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.message) {
            toast.error('Please fill in all fields');
            return;
        }
        setSending(true);
        // Simulate send
        await new Promise(r => setTimeout(r, 1200));
        toast.success('Message sent! Karl will get back to you soon.');
        setForm({ name: '', email: '', message: '' });
        setSending(false);
    };

    return (
        <section id="contact" className="py-24 md:py-32 bg-zinc-950">
            <div className="max-w-5xl mx-auto px-6" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-14"
                >
                    <p className="text-xs font-semibold text-blue-500 uppercase tracking-widest mb-3">Get in Touch</p>
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                        Let's Build Something Great
                    </h2>
                    <p className="text-zinc-500 max-w-lg mx-auto">
                        Whether you're a recruiter, a fellow developer, or a studio looking for talent —
                        I'd love to hear from you.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
                    {/* Form */}
                    <motion.form
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        onSubmit={handleSubmit}
                        className="md:col-span-3 space-y-4"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Input
                                placeholder="Your Name"
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                                className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-blue-500/50 h-12"
                            />
                            <Input
                                type="email"
                                placeholder="Your Email"
                                value={form.email}
                                onChange={e => setForm({ ...form, email: e.target.value })}
                                className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-blue-500/50 h-12"
                            />
                        </div>
                        <Textarea
                            placeholder="Your Message"
                            value={form.message}
                            onChange={e => setForm({ ...form, message: e.target.value })}
                            rows={6}
                            className="bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-blue-500/50 resize-none"
                        />
                        <Button
                            type="submit"
                            disabled={sending}
                            className="w-full sm:w-auto px-8 py-3 h-12 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/20"
                        >
                            {sending ? (
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Sending...
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <Send size={14} />
                                    Send Message
                                </div>
                            )}
                        </Button>
                    </motion.form>

                    {/* Socials */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="md:col-span-2 space-y-4"
                    >
                        <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Connect Directly</p>
                        {socials.map(social => (
                            <a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/60 hover:border-zinc-600 transition-all duration-200 group"
                            >
                                <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center group-hover:bg-blue-500/10 transition-colors">
                                    <social.icon size={16} className="text-zinc-400 group-hover:text-blue-400 transition-colors" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-white">{social.label}</p>
                                    <p className="text-xs text-zinc-500">{social.handle}</p>
                                </div>
                                <ArrowRight size={14} className="text-zinc-600 group-hover:text-zinc-400 transition-colors" />
                            </a>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}