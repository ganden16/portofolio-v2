import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Filter } from 'lucide-react';
import data from '../data/galleryContent.json';
import PageHead from '../components/PageHead';

const Gallery = () => {
    const { items, header, filter, creativeProcess } = data;
    const [activeCategory, setActiveCategory] = useState('Semua');
    const categories = ['Semua', ...new Set(items.map(item => item.category))];

    const filteredItems = activeCategory === 'Semua'
        ? items
        : items.filter(item => item.category === activeCategory);

    return (
        <>
            <PageHead title="Gallery" />
            <div className="container mx-auto px-4 md:px-8 py-20 pb-32">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-7xl font-display font-semibold mb-6"
                >
                    {header.titleLine1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{header.titleBadge}</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-xl text-text-muted"
                >
                    {header.subtitle}
                </motion.p>
            </div>

            {/* Filter */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-wrap items-center justify-center gap-3 mb-16"
            >
                <div className="flex items-center gap-2 mr-4 text-text-muted">
                    <Filter size={18} />
                    <span className="font-medium text-sm">{filter.label}</span>
                </div>
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${activeCategory === cat
                                ? 'bg-primary text-white shadow-[0_0_20px_rgba(16,185,129,0.3)]'
                                : 'glass text-text-muted hover:text-white hover:bg-white/5'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </motion.div>

            {/* Grid */}
            <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-1"
            >
                <AnimatePresence>
                    {filteredItems.map((item) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.4 }}
                            key={item.id}
                            className="group relative h-[420px] rounded-[2rem] overflow-hidden cursor-pointer"
                        >
                            <img
                                src={item.image_url}
                                alt={item.title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500"></div>

                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                <div className="flex justify-between items-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                                    <div className="max-w-[80%]">
                                        <span className="text-primary font-medium text-sm mb-3 block tracking-wider uppercase">
                                            {item.category}
                                        </span>
                                        <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2 leading-tight">
                                            {item.title}
                                        </h3>
                                        <p className="text-white/70 line-clamp-2 text-sm opacity-0 h-0 group-hover:opacity-100 group-hover:h-auto transition-all duration-500 overflow-hidden">
                                            {item.description}
                                        </p>
                                    </div>
                                    <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-500 -rotate-45 group-hover:rotate-0">
                                        <ArrowUpRight size={24} />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {filteredItems.length === 0 && (
                <div className="text-center py-20 text-text-muted">
                    <p className="text-xl">{filter.emptyMessage}</p>
                </div>
            )}

            {/* Creative Process Section */}
            <section className="mt-24 pt-20 border-t border-white/5">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">{creativeProcess.title}</h2>
                    <p className="text-text-muted text-lg max-w-2xl mx-auto">{creativeProcess.subtitle}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {creativeProcess.steps.map((item, i) => (
                        <div key={i} className="glass p-8 rounded-3xl relative overflow-hidden group border border-white/5 hover:border-primary/30 transition-colors">
                            <div className="text-6xl font-display font-bold text-white/5 absolute -top-4 -right-4 group-hover:text-primary/10 transition-colors pointer-events-none">{item.step}</div>
                            <h3 className="text-2xl font-display font-bold mb-4 text-white relative z-10">{item.title}</h3>
                            <p className="text-text-muted leading-relaxed relative z-10">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
      </>
    );
};

export default Gallery;
