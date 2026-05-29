import React from 'react';
import { motion, useInView } from 'framer-motion';
import { Gamepad2, MonitorPlay, Code2, Layers } from 'lucide-react';

const stats = [
    { icon: Gamepad2, value: '4+', label: 'Projects Built', sublabel: 'Games & Prototypes' },
    { icon: MonitorPlay, value: '2', label: 'Engines Used', sublabel: 'Unity & Unreal' },
    { icon: Code2, value: '4', label: 'Languages', sublabel: 'C++, C#, JS, SQL' },
    { icon: Layers, value: '7+', label: 'Focus Areas', sublabel: 'Systems & AI' },
];

export default function StatsSection() {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section className="py-20 bg-zinc-950">
            <div className="max-w-5xl mx-auto px-6" ref={ref}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="relative p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/60 text-center group hover:border-blue-500/30 transition-all duration-300"
                        >
                            <div className="absolute inset-0 rounded-2xl bg-blue-600/0 group-hover:bg-blue-600/5 transition-all duration-300" />
                            <div className="relative z-10">
                                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/20 transition-colors">
                                    <stat.icon size={20} className="text-blue-400" />
                                </div>
                                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                                <div className="text-sm font-medium text-zinc-300">{stat.label}</div>
                                <div className="text-xs text-zinc-500 mt-0.5">{stat.sublabel}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}