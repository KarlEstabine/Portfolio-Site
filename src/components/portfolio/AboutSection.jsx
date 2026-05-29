import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { Zap, Brain, Users, Target, Lightbulb } from 'lucide-react';

const qualities = [
    { icon: Zap, label: 'Fast Learner', desc: 'Quickly adapts to new engines, frameworks, and workflows' },
    { icon: Brain, label: 'Systems-Minded', desc: 'Thinks in interconnected systems, not isolated features' },
    { icon: Users, label: 'Team-Oriented', desc: 'Thrives in collaborative, agile development environments' },
    { icon: Target, label: 'Reliable', desc: 'Delivers quality work on time with discipline and focus' },
    { icon: Lightbulb, label: 'Problem Solver', desc: 'Tackles complex technical challenges with creative solutions' },
];

export default function AboutSection() {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="about" className="py-24 md:py-32 bg-zinc-950">
            <div className="max-w-7xl mx-auto px-6" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                    <p className="text-xs font-semibold text-blue-500 uppercase tracking-widest mb-3">About Me</p>
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">
                        Building Worlds Through Code
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
                    {/* Profile image + bio */}
                    <motion.div
                        className="lg:col-span-3 space-y-6"
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="flex flex-col sm:flex-row gap-8 items-start">
                            <div className="w-32 h-32 rounded-2xl bg-zinc-900 border border-zinc-800 flex-shrink-0 overflow-hidden flex items-center justify-center">
                                <div className="text-4xl font-bold text-blue-500/40">KE</div>
                            </div>
                            <div className="space-y-4">
                                <p className="text-zinc-300 leading-relaxed">
                                    I'm Karl Estabine — a <span className="text-white font-medium">Computer Science & Game Development</span> student
                                    at Full Sail University with a deep passion for building interactive experiences that feel alive.
                                    My focus is on <span className="text-white font-medium">gameplay programming, systems design</span>, and
                                    creating the technical backbone that makes games engaging.
                                </p>
                                <p className="text-zinc-400 leading-relaxed">
                                    From designing AI behavior trees and survival mechanics to building inventory systems and procedural
                                    generation pipelines, I love solving the complex technical puzzles that make great games possible.
                                    I bring the same discipline from my service as an Army Reservist to every project I work on —
                                    accountability, teamwork, and a relentless drive to deliver.
                                </p>
                                <p className="text-zinc-400 leading-relaxed">
                                    I'm currently seeking <span className="text-blue-400">internship and junior gameplay programmer</span> opportunities
                                    where I can contribute to a passionate team and grow as a developer.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* What I Bring */}
                    <motion.div
                        className="lg:col-span-2 space-y-3"
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">What I Bring</h3>
                        {qualities.map((q, i) => (
                            <motion.div
                                key={q.label}
                                initial={{ opacity: 0, x: 20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                                className="flex items-start gap-3 p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/60 hover:border-zinc-700/60 transition-colors group"
                            >
                                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-colors">
                                    <q.icon size={14} className="text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-white">{q.label}</p>
                                    <p className="text-xs text-zinc-500 mt-0.5">{q.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}