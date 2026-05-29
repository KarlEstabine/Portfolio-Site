import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, ChevronRight, Code2, Play } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    if (!project) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex justify-end">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                />

                {/* Slide-over panel */}
                <motion.div
                    initial={{ x: '100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '100%' }}
                    transition={{ type: 'spring', damping: 28, stiffness: 220 }}
                    className="relative w-full max-w-2xl h-full bg-zinc-950 border-l border-zinc-800 flex flex-col overflow-hidden"
                >
                    {/* Header */}
                    <div className="flex items-start justify-between p-6 border-b border-zinc-800/60 flex-shrink-0">
                        <div>
                            <span className="text-xs font-medium text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
                                {project.genre}
                            </span>
                            <h2 className="text-2xl font-bold text-white mt-2">{project.title}</h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-600 transition-all"
                        >
                            <X size={16} />
                        </button>
                    </div>

                    {/* Scrollable content */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-8">

                        {/* Thumbnail / Video area */}
                        <div className="aspect-video rounded-xl bg-zinc-900 border border-zinc-800 relative overflow-hidden flex items-center justify-center group">
                            {project.videoUrl ? (
                                <iframe
                                    src={project.videoUrl}
                                    title={`${project.title} gameplay`}
                                    className="w-full h-full"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            ) : (
                                <div className="text-center">
                                    <div className="w-14 h-14 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center mx-auto mb-3 group-hover:border-blue-500/40 transition-colors">
                                        <Play size={20} className="text-zinc-500 group-hover:text-blue-400 transition-colors ml-0.5" />
                                    </div>
                                    <p className="text-sm text-zinc-600">Gameplay video coming soon</p>
                                </div>
                            )}
                        </div>

                        {/* Overview */}
                        <div>
                            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Overview</h3>
                            <p className="text-sm text-zinc-300 leading-relaxed">{project.description}</p>
                            {project.longDescription && (
                                <p className="text-sm text-zinc-400 leading-relaxed mt-3">{project.longDescription}</p>
                            )}
                        </div>

                        {/* Challenges */}
                        {project.challenges && project.challenges.length > 0 && (
                            <div>
                                <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Technical Challenges</h3>
                                <div className="space-y-3">
                                    {project.challenges.map((c, i) => (
                                        <div key={i} className="flex gap-3 p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/60">
                                            <div className="w-5 h-5 rounded bg-blue-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <ChevronRight size={10} className="text-blue-400" />
                                            </div>
                                            <p className="text-sm text-zinc-300 leading-relaxed">{c}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Code Snippet */}
                        {project.codeSnippet && (
                            <div>
                                <div className="flex items-center gap-2 mb-3">
                                    <Code2 size={14} className="text-zinc-400" />
                                    <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                                        {project.codeSnippetTitle || 'Code Snippet'}
                                    </h3>
                                </div>
                                <div className="rounded-xl bg-zinc-900 border border-zinc-800 overflow-hidden">
                                    <div className="flex items-center gap-1.5 px-4 py-2.5 bg-zinc-800/60 border-b border-zinc-800">
                                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                                        <span className="ml-2 text-xs text-zinc-500 font-mono">{project.codeSnippetLang || 'code'}</span>
                                    </div>
                                    <pre className="p-4 text-xs text-zinc-300 font-mono overflow-x-auto leading-relaxed whitespace-pre">
                                        {project.codeSnippet}
                                    </pre>
                                </div>
                            </div>
                        )}

                        {/* Key Contributions */}
                        <div>
                            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Key Contributions</h3>
                            <ul className="space-y-2">
                                {project.contributions.map((c, i) => (
                                    <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                                        {c}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Tech Stack */}
                        <div>
                            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Tech Stack</h3>
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map(t => (
                                    <span key={t} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-800 text-zinc-300 border border-zinc-700/50">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Footer actions */}
                    <div className="flex gap-3 p-6 border-t border-zinc-800/60 flex-shrink-0">
                        <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all">
                            <ExternalLink size={13} />
                            View Live
                        </button>
                        <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-sm font-medium border border-zinc-800 hover:border-zinc-600 transition-all">
                            <Github size={13} />
                            GitHub
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}