import React, { useState, useMemo } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ChevronRight, Search, X } from 'lucide-react';
import ProjectModal from './ProjectModal';

const TAG_CATEGORIES = {
    Role: ['Gameplay', 'AI', 'Systems', 'Tools'],
    Engine: ['Unity', 'Unreal Engine'],
    Language: ['C#', 'C++'],
};

const ALL_TAGS = Object.values(TAG_CATEGORIES).flat();

const projects = [
    {
        title: "Newton's Gambit",
        genre: 'Puzzle-Platformer',
        description: 'A zero-gravity puzzle-platformer featuring recoil-based movement mechanics and procedurally generated environments.',
        longDescription: 'Players navigate through physics-defying levels using weapon recoil as their primary means of locomotion. Each chamber is procedurally assembled from hand-crafted tiles, ensuring a fresh experience on every run while maintaining deliberate puzzle design.',
        contributions: ['Core recoil movement system', 'Procedural level generation', 'Physics-based puzzle mechanics', 'Zero-gravity simulation', 'Custom camera rig for weightless feel'],
        challenges: [
            'Designing a movement system that felt satisfying and precise while fully dependent on physics recoil — required iterating on recoil force curves and adding per-weapon momentum dampening.',
            'Procedural generation that still felt hand-crafted: solved by separating structural generation from puzzle element placement, then running a solvability pass.',
            'Managing physics jitter at floating-point precision limits in large level spaces — resolved with origin-shifting at runtime.',
        ],
        codeSnippetTitle: 'Recoil Movement Controller (C#)',
        codeSnippetLang: 'C# — Unity',
        codeSnippet: `void ApplyRecoil(Vector2 direction, float force)
{
    Vector2 current = rb.velocity;
    float dot = Vector2.Dot(current, -direction);
    if (dot > 0f)
        current -= (-direction) * dot;

    rb.velocity = current;
    rb.AddForce(-direction * force, ForceMode2D.Impulse);
    StartCoroutine(RecoilCooldown());
}

IEnumerator RecoilCooldown()
{
    canShoot = false;
    yield return new WaitForSeconds(recoilCooldown);
    canShoot = true;
}`,
        tech: ['Unity', 'C#', 'Physics System', 'ProBuilder'],
        tags: ['Gameplay', 'Systems', 'Unity', 'C#'],
        videoUrl: null,
    },
    {
        title: 'Crownfall',
        genre: 'Medieval RTS',
        description: 'A medieval real-time strategy game featuring deep unit control, building systems, resource management, and strategic warfare.',
        longDescription: 'Command armies, construct fortifications, and conquer territories in a medieval world. Crownfall focuses on emergent strategic gameplay through layered resource economies and responsive unit AI.',
        contributions: ['Unit selection & control system', 'Building placement system', 'Resource management pipeline', 'Strategic AI opponents', 'Fog of war implementation'],
        challenges: [
            'Building a scalable unit selection system that handled groups of 50+ units without frame drops — solved using spatial hashing and deferred command dispatching.',
            'Designing AI opponents that felt challenging without being able to cheat — implemented a tiered goal hierarchy with resource pressure simulation.',
            'Fog of war with dynamic vision ranges required a custom chunked visibility map updated only on unit movement events.',
        ],
        codeSnippetTitle: 'Unit Group Selection (C++)',
        codeSnippetLang: 'C++ — Unreal Engine',
        codeSnippet: `void APlayerController::ProcessSelectionBox(FBox2D SelectionBox)
{
    SelectedUnits.Empty();
    for (AUnit* Unit : ActiveUnits)
    {
        FVector2D ScreenPos;
        ProjectWorldLocationToScreen(
            Unit->GetActorLocation(), ScreenPos);

        if (SelectionBox.IsInside(ScreenPos))
        {
            SelectedUnits.Add(Unit);
            Unit->SetSelected(true);
        }
    }
    OnSelectionChanged.Broadcast(SelectedUnits);
}`,
        tech: ['Unreal Engine', 'C++', 'Blueprints', 'AI Trees'],
        tags: ['Gameplay', 'AI', 'Systems', 'Unreal Engine', 'C++'],
        videoUrl: null,
    },
    {
        title: 'Dungeon Blasters',
        genre: 'Co-op Dungeon Crawler',
        description: 'A co-op and single-player world-building dungeon crawler with character classes, resource gathering, crafting systems, and deep progression.',
        longDescription: 'Explore procedurally generated dungeons, gather rare materials, craft powerful gear, and build your legacy. Dungeon Blasters supports up to 4 players and features a modular class system with synergistic abilities.',
        contributions: ['Class & ability systems', 'Inventory & crafting pipeline', 'Dungeon generation algorithm', 'Multiplayer networking setup', 'Loot table system'],
        challenges: [
            'Designing a modular ability system where class skills could combine dynamically — used a tag-based effect system where abilities query and react to active effect tags.',
            'Dungeon generation that produced traversable, non-trivial layouts: implemented BSP room splitting with hallway flood-fill validation.',
            'Synchronizing inventory state across multiplayer sessions — resolved with authoritative server inventory with client-side prediction for drag-and-drop interactions.',
        ],
        codeSnippetTitle: 'Inventory Slot System (C#)',
        codeSnippetLang: 'C# — Unity',
        codeSnippet: `public bool TryAddItem(ItemData item, int quantity = 1)
{
    foreach (var slot in slots)
    {
        if (slot.Item == item && slot.CanStack(quantity))
        {
            slot.AddQuantity(quantity);
            OnInventoryChanged?.Invoke();
            return true;
        }
    }
    var empty = slots.Find(s => s.IsEmpty);
    if (empty == null) return false;

    empty.SetItem(item, quantity);
    OnInventoryChanged?.Invoke();
    return true;
}`,
        tech: ['Unity', 'C#', 'Netcode', 'Scriptable Objects'],
        tags: ['Gameplay', 'Systems', 'Tools', 'Unity', 'C#'],
        videoUrl: null,
    },
    {
        title: 'Upcoming Project',
        genre: 'In Development',
        description: 'A new project currently in early development. Stay tuned for details on this exciting new game featuring innovative mechanics.',
        longDescription: 'Details will be revealed soon. Currently in the pre-production and prototyping phase, exploring new gameplay pillars and technical systems.',
        contributions: ['Architecture design', 'Core systems prototyping', 'Technical documentation'],
        challenges: ['More details coming soon as development progresses.'],
        tech: ['TBD'],
        tags: ['Gameplay'],
        videoUrl: null,
        codeSnippet: null,
    },
];

export default function ProjectsSection() {
    const [query, setQuery] = useState('');
    const [activeTags, setActiveTags] = useState([]);
    const [selectedProject, setSelectedProject] = useState(null);
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    const toggleTag = (tag) => {
        setActiveTags(prev =>
            prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
        );
    };

    const clearAll = () => {
        setQuery('');
        setActiveTags([]);
    };

    const filtered = useMemo(() => {
        const q = query.toLowerCase().trim();
        return projects.filter(p => {
            const matchesSearch = !q ||
                p.title.toLowerCase().includes(q) ||
                p.description.toLowerCase().includes(q) ||
                p.tech.some(t => t.toLowerCase().includes(q)) ||
                p.tags.some(t => t.toLowerCase().includes(q)) ||
                p.contributions.some(c => c.toLowerCase().includes(q));
            const matchesTags = activeTags.length === 0 ||
                activeTags.every(tag => p.tags.includes(tag));
            return matchesSearch && matchesTags;
        });
    }, [query, activeTags]);

    const hasFilters = query.length > 0 || activeTags.length > 0;

    return (
        <section id="projects" className="py-24 md:py-32 bg-zinc-950">
            <div className="max-w-7xl mx-auto px-6" ref={ref}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    <p className="text-xs font-semibold text-blue-500 uppercase tracking-widest mb-3">Featured Work</p>
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Projects & Games</h2>
                    <p className="text-zinc-500 max-w-xl mb-8">
                        Search by technology, role, or keyword — or filter by tag to find exactly what you're looking for.
                    </p>
                </motion.div>

                {/* Search + Filters */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="space-y-4 mb-10"
                >
                    {/* Search bar */}
                    <div className="relative max-w-lg">
                        <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                        <input
                            type="text"
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            placeholder="Search by tech, role, keyword… e.g. C++, AI, inventory"
                            className="w-full bg-zinc-900 border border-zinc-800 text-white text-sm placeholder:text-zinc-600 rounded-xl pl-10 pr-10 py-3 focus:outline-none focus:border-blue-500/60 transition-colors"
                        />
                        {query && (
                            <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300">
                                <X size={14} />
                            </button>
                        )}
                    </div>

                    {/* Tag groups */}
                    <div className="flex flex-wrap gap-y-3 gap-x-6">
                        {Object.entries(TAG_CATEGORIES).map(([group, tags]) => (
                            <div key={group} className="flex items-center gap-2 flex-wrap">
                                <span className="text-[10px] font-semibold text-zinc-600 uppercase tracking-wider w-14 flex-shrink-0">{group}</span>
                                <div className="flex flex-wrap gap-1.5">
                                    {tags.map(tag => (
                                        <button
                                            key={tag}
                                            onClick={() => toggleTag(tag)}
                                            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${activeTags.includes(tag)
                                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                                                    : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-600 hover:text-zinc-200'
                                                }`}
                                        >
                                            {tag}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Active filters summary */}
                    <AnimatePresence>
                        {hasFilters && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="flex items-center gap-3 overflow-hidden"
                            >
                                <span className="text-xs text-zinc-500">
                                    {filtered.length} result{filtered.length !== 1 ? 's' : ''}
                                </span>
                                {activeTags.map(tag => (
                                    <button
                                        key={tag}
                                        onClick={() => toggleTag(tag)}
                                        className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs border border-blue-500/20 hover:bg-blue-500/20 transition-colors"
                                    >
                                        {tag} <X size={10} />
                                    </button>
                                ))}
                                <button onClick={clearAll} className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors underline underline-offset-2">
                                    Clear all
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>

                {/* Project grid */}
                <AnimatePresence mode="popLayout">
                    {filtered.length > 0 ? (
                        <motion.div
                            key="grid"
                            layout
                            className="grid grid-cols-1 md:grid-cols-2 gap-6"
                        >
                            {filtered.map((project, i) => (
                                <motion.div
                                    key={project.title}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.35, delay: i * 0.06 }}
                                    onClick={() => setSelectedProject(project)}
                                    className="group rounded-2xl bg-zinc-900/60 border border-zinc-800/60 overflow-hidden hover:border-blue-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-blue-600/5 cursor-pointer"
                                >
                                    {/* Thumbnail */}
                                    <div className="aspect-video bg-zinc-800/50 relative overflow-hidden">
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="text-center">
                                                <div className="text-3xl font-bold text-zinc-700/50 group-hover:text-blue-500/30 transition-colors duration-300">
                                                    {project.title.charAt(0)}
                                                </div>
                                                <p className="text-xs text-zinc-600 mt-1">{project.genre}</p>
                                            </div>
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent" />
                                        <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-all duration-300 flex items-center justify-center">
                                            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs font-medium text-white/70 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                                                Click to explore
                                            </span>
                                        </div>
                                        <div className="absolute bottom-3 left-4">
                                            <span className="text-xs font-medium text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
                                                {project.genre}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="text-sm text-zinc-400 leading-relaxed mb-4 line-clamp-2">
                                            {project.description}
                                        </p>

                                        <ul className="space-y-1 mb-4">
                                            {project.contributions.slice(0, 3).map(c => (
                                                <li key={c} className="flex items-center gap-2 text-xs text-zinc-400">
                                                    <ChevronRight size={10} className="text-blue-500" />
                                                    {c}
                                                </li>
                                            ))}
                                        </ul>

                                        {/* Tech tags — highlight matches */}
                                        <div className="flex flex-wrap gap-1.5 mb-5">
                                            {project.tech.map(t => {
                                                const isMatch = activeTags.includes(t) || (query && t.toLowerCase().includes(query.toLowerCase()));
                                                return (
                                                    <span
                                                        key={t}
                                                        className={`px-2 py-1 rounded text-[10px] font-medium border transition-colors ${isMatch
                                                                ? 'bg-blue-500/15 text-blue-300 border-blue-500/30'
                                                                : 'bg-zinc-800 text-zinc-400 border-zinc-700/50'
                                                            }`}
                                                    >
                                                        {t}
                                                    </span>
                                                );
                                            })}
                                        </div>

                                        <div className="flex gap-3" onClick={e => e.stopPropagation()}>
                                            <button
                                                onClick={() => setSelectedProject(project)}
                                                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600/10 text-blue-400 text-xs font-medium hover:bg-blue-600/20 transition-colors border border-blue-500/20"
                                            >
                                                <ExternalLink size={12} />
                                                View Details
                                            </button>
                                            <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-800 text-zinc-400 text-xs font-medium hover:bg-zinc-700 hover:text-white transition-colors border border-zinc-700/50">
                                                <Github size={12} />
                                                GitHub
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="empty"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="py-20 text-center"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto mb-4">
                                <Search size={20} className="text-zinc-600" />
                            </div>
                            <p className="text-zinc-400 font-medium mb-1">No projects found</p>
                            <p className="text-sm text-zinc-600 mb-4">Try adjusting your search or removing some filters.</p>
                            <button onClick={clearAll} className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
                                Clear all filters
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {selectedProject && (
                <ProjectModal
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}
        </section>
    );
}