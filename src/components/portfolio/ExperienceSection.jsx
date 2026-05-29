import React from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Shield, Code, Briefcase } from 'lucide-react';

const timeline = [
    {
        icon: GraduationCap,
        title: 'Full Sail University',
        subtitle: 'Computer Science — Game Development',
        period: '2023 — Present',
        description: 'Pursuing a degree in Computer Science with a focus on Game Development. Core studies include C++, C#, data structures, algorithms, game engine architecture, and software engineering.',
        highlights: ['Game Engine Architecture', 'Data Structures & Algorithms', 'Software Engineering', 'Agile Development'],
        type: 'education',
    },
    {
        icon: Code,
        title: 'Independent Game Developer',
        subtitle: 'Personal & Academic Projects',
        period: '2022 — Present',
        description: 'Designing and developing multiple game projects across Unity and Unreal Engine, focusing on gameplay systems, AI behaviors, and procedural generation.',
        highlights: ['3+ Complete Game Projects', 'Unity & Unreal Engine', 'Gameplay Systems Design', 'Team Collaboration'],
        type: 'development',
    },
    {
        icon: Shield,
        title: 'U.S. Army Reservist',
        subtitle: 'Finance Specialist',
        period: '2020 — Present',
        description: 'Serving as a Finance Specialist in the Army Reserves. This experience has built a strong foundation in discipline, accountability, teamwork under pressure, and meticulous attention to detail.',
        highlights: ['Leadership & Discipline', 'Financial Accountability', 'Team Coordination', 'High-Pressure Decision Making'],
        type: 'military',
    },
];

const typeColors = {
    education: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    development: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    military: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
};

export default function ExperienceSection() {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="experience" className="py-24 md:py-32 bg-zinc-900/30">
            <div className="max-w-4xl mx-auto px-6" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    <p className="text-xs font-semibold text-blue-500 uppercase tracking-widest mb-3">Background</p>
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">
                        Experience & Education
                    </h2>
                </motion.div>

                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-5 top-0 bottom-0 w-px bg-zinc-800 hidden md:block" />

                    <div className="space-y-8">
                        {timeline.map((item, i) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.1 + i * 0.12 }}
                                className="relative md:pl-16"
                            >
                                {/* Timeline dot */}
                                <div className="hidden md:flex absolute left-0 top-6 w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 items-center justify-center z-10">
                                    <item.icon size={16} className="text-blue-400" />
                                </div>

                                <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/60 hover:border-zinc-700/80 transition-all duration-300">
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                                        <div>
                                            <h3 className="text-base font-bold text-white">{item.title}</h3>
                                            <p className="text-sm text-zinc-400">{item.subtitle}</p>
                                        </div>
                                        <span className={`text-xs font-medium px-3 py-1 rounded-full border w-fit ${typeColors[item.type]}`}>
                                            {item.period}
                                        </span>
                                    </div>
                                    <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                                        {item.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {item.highlights.map(h => (
                                            <span key={h} className="px-2.5 py-1 rounded-lg text-[10px] font-medium bg-zinc-800 text-zinc-400 border border-zinc-700/50">
                                                {h}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}