import React from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Gamepad2, Wrench, Star } from 'lucide-react';

const skillCategories = [
    {
        icon: Code2,
        title: 'Programming Languages',
        skills: ['C++', 'C#', 'JavaScript', 'SQL'],
        color: 'blue',
    },
    {
        icon: Gamepad2,
        title: 'Game Engines',
        skills: ['Unity', 'Unreal Engine'],
        color: 'purple',
    },
    {
        icon: Wrench,
        title: 'Tools & Platforms',
        skills: ['Git', 'GitHub', 'Jira', 'Visual Studio', 'Blender', 'MySQL'],
        color: 'emerald',
    },
    {
        icon: Star,
        title: 'Specialties',
        skills: [
            'Gameplay Systems',
            'AI Behavior',
            'UI Systems',
            'Inventory Systems',
            'Procedural Generation',
            'Debugging',
            'Optimization',
        ],
        color: 'amber',
    },
];

const colorMap = {
    blue: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20', pill: 'bg-blue-500/10 text-blue-300' },
    purple: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/20', pill: 'bg-purple-500/10 text-purple-300' },
    emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', pill: 'bg-emerald-500/10 text-emerald-300' },
    amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', pill: 'bg-amber-500/10 text-amber-300' },
};

export default function SkillsSection() {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="skills" className="py-24 md:py-32 bg-zinc-900/30">
            <div className="max-w-7xl mx-auto px-6" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    <p className="text-xs font-semibold text-blue-500 uppercase tracking-widest mb-3">Technical Skills</p>
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">
                        My Technical Toolkit
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {skillCategories.map((cat, i) => {
                        const c = colorMap[cat.color];
                        return (
                            <motion.div
                                key={cat.title}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
                                className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/60 hover:border-zinc-700/80 transition-all duration-300 group"
                            >
                                <div className="flex items-center gap-3 mb-5">
                                    <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center`}>
                                        <cat.icon size={18} className={c.text} />
                                    </div>
                                    <h3 className="text-base font-semibold text-white">{cat.title}</h3>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {cat.skills.map(skill => (
                                        <span
                                            key={skill}
                                            className={`px-3 py-1.5 rounded-lg text-xs font-medium ${c.pill} border ${c.border}`}
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}