import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Folder, Star, Blocks, Database, Cloud, Code2, Settings, Award, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import data from '../data/projectsContent.json';
import certData from '../data/certificatesContent.json';
import PageHead from '../components/PageHead';

// Eager-load all certificate images via Vite glob
const certImageModules = import.meta.glob('../assets/images/certificates/*', { eager: true });
const certImages = {};
for (const path in certImageModules) {
    const filename = path.split('/').pop();
    certImages[filename] = certImageModules[path].default;
}

// Eager-load all project images via Vite glob
const projectImageModules = import.meta.glob('../assets/images/projects/*', { eager: true });
const projectImages = {};
for (const path in projectImageModules) {
    const filename = path.split('/').pop();
    projectImages[filename] = projectImageModules[path].default;
}

const Projects = () => {
    const { projects: rawProjects, header, featured: rawFeatured, archive, techStack, cta } = data;
    const { header: certHeader, items: rawCertItems } = certData;

    // Map imageFile to resolved imageUrl for featured project
    const featured = {
        ...rawFeatured,
        image_url: projectImages[rawFeatured.imageFile] || ''
    };

    // Map imageFile to resolved imageUrl for projects
    const projects = rawProjects.map(item => ({
        ...item,
        imageUrl: projectImages[item.imageFile] || ''
    }));

    // Map imageFile to resolved imageUrl
    const certItems = rawCertItems.map(item => ({
        ...item,
        imageUrl: certImages[item.imageFile] || ''
    }));
    
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [certIndex, setCertIndex] = useState(0);

    const totalSlides = Math.ceil(certItems.length / 2);
    const maxIndex = totalSlides - 1;

    // Always return 2 certs per slide, wrapping around for odd totals
    const getCertPair = (index) => {
        const first = certItems[index * 2 % certItems.length];
        const second = certItems[(index * 2 + 1) % certItems.length];
        return [first, second];
    };

    useEffect(() => {
        const timer = setInterval(() => {
            setCertIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
        }, 5000); // Otomatis geser setiap 5 detik
        return () => clearInterval(timer);
    }, [maxIndex]);

    const categories = ['Semua', ...new Set(projects.map(p => p.category))];

    const filteredProjects = activeCategory === 'Semua' 
        ? projects 
        : projects.filter(p => p.category === activeCategory);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    return (
        <>
            <PageHead title="Projects" />
            <div className="container mx-auto px-4 md:px-8 py-20 pb-32">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-20 pt-10">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-6"
                >
                    <Folder size={16} className="text-primary" />
                    <span className="text-sm font-medium tracking-wide text-primary">{header.badge}</span>
                </motion.div>
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-7xl font-display font-semibold mb-6"
                >
                    {header.titleLine1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{header.titleBadge}</span>
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-text-muted"
                >
                    {header.subtitle}
                </motion.p>
            </div>

            {/* Featured Project */}
            <motion.section 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mb-24"
            >
                <div className="glass rounded-[3rem] p-2 border border-primary/20 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/5 -z-10 group-hover:opacity-100 transition-opacity opacity-50"></div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center p-8 md:p-12">
                        <div>
                            <div className="flex items-center gap-2 mb-6">
                                <Star size={18} className="text-accent fill-accent" />
                                <span className="text-accent font-bold tracking-wider text-sm uppercase">{featured.badge}</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">{featured.title}</h2>
                            <p className="text-lg text-text-muted mb-8 leading-relaxed">
                                {featured.description}
                            </p>
                            <div className="flex flex-wrap gap-3 mb-10">
                                {featured.tech.map((tech, i) => (
                                    <span key={i} className="px-4 py-2 bg-white/5 rounded-full text-sm font-medium text-white/90 glass">{tech}</span>
                                ))}
                            </div>
                            <div className="flex flex-wrap items-center gap-4">
                                <a href={featured.linkLive} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 h-14 px-8 rounded-full bg-primary hover:bg-primary-hover text-white font-bold transition-all hover:-translate-y-1 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                                    <ExternalLink size={20} />
                                    <span>{featured.btnLive}</span>
                                </a>
                                <a href={featured.linkCode} target="_blank" rel="noopener noreferrer" className="flex flex-row items-center gap-2 h-14 px-8 rounded-full glass hover:bg-white/10 text-white font-bold transition-all hover:-translate-y-1 border border-white/10">
                                    <Github size={20} />
                                    <span>{featured.btnCode}</span>
                                </a>
                            </div>
                        </div>
                        <div className="relative rounded-3xl overflow-hidden aspect-video border border-white/10 glass bg-white/5">
                            <img src={featured.image_url} alt="Featured Project Snapshot" className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700" />
                        </div>
                    </div>
                </div>
            </motion.section>

            {/* Filter */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
                <h2 className="text-3xl font-display font-bold">{archive.title}</h2>
                <div className="flex flex-wrap gap-2 justify-center">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                                activeCategory === cat 
                                ? 'bg-primary text-white shadow-[0_0_20px_rgba(16,185,129,0.3)]' 
                                : 'glass text-text-muted hover:text-white hover:bg-white/5'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid */}
            <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24"
            >
                <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project) => (
                        <motion.div 
                            layout
                            key={project.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            className="glass rounded-3xl flex flex-col h-full group hover:bg-white/5 hover:-translate-y-2 transition-all duration-300 relative overflow-hidden border border-white/5"
                        >
                            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-primary/20 transition-all duration-500 z-0"></div>
                            
                            {/* Project Image */}
                            <div className="relative aspect-video overflow-hidden bg-white/5">
                                <img 
                                    src={project.imageUrl} 
                                    alt={project.title} 
                                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                                    <div className="w-10 h-10 rounded-xl bg-primary/20 backdrop-blur-md text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Folder size={20} />
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 flex flex-col flex-grow relative z-10">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-2xl font-display font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                                    <div className="flex gap-3">
                                        {project.github && (
                                            <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white transition-colors" aria-label="GitHub Repository">
                                                <Github size={20} className="group-hover/icon" />
                                            </a>
                                        )}
                                        {project.demo && (
                                            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-primary transition-colors" aria-label="Live Demo">
                                                <ExternalLink size={20} />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <p className="text-text-muted leading-relaxed mb-6">
                                    {project.description}
                                </p>

                                <div className="mt-auto pt-6 border-t border-white/10 flex flex-wrap gap-2">
                                    {project.tech.map((tech, index) => (
                                        <span key={index} className="text-xs font-mono px-3 py-1 bg-white/5 rounded-full text-text-muted">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {/* Tech Stack Section */}
            <section className="py-32 border-t border-white/5 relative overflow-hidden -mx-4 md:-mx-8 px-4 md:px-8">
                {/* Modern Background Elements */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full -mr-64 -mt-64 -z-10 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 blur-[150px] rounded-full -ml-64 -mb-64 -z-10"></div>
                
                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="text-center mb-20">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass border border-primary/30 mb-6"
                        >
                            <Blocks size={18} className="text-primary" />
                            <span className="text-sm font-bold tracking-[0.2em] text-primary uppercase">Ekosistem Teknologi</span>
                        </motion.div>
                        
                        <h2 className="text-5xl md:text-6xl font-display font-bold mb-8 leading-tight">
                            {techStack.titleLine1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary to-accent">{techStack.titleBadge}</span>
                        </h2>
                        
                        <p className="text-text-muted text-xl max-w-3xl mx-auto leading-relaxed">
                            {techStack.subtitle}
                        </p>
                    </div>
                
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-2">
                        {techStack.categories.map((cat, i) => {
                            const IconComponent = cat.icon === 'Blocks' ? Blocks : cat.icon === 'Database' ? Database : cat.icon === 'Code2' ? Code2 : cat.icon === 'Settings' ? Settings : Cloud;
                            return (
                                <motion.div 
                                    key={cat.id}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.7, delay: i * 0.15 }}
                                    className="group relative"
                                >
                                    {/* Glowing Border Background on Hover */}
                                    <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/50 to-accent/50 rounded-[3rem] blur opacity-0 group-hover:opacity-30 transition duration-1000 group-hover:duration-200"></div>
                                    
                                    <div className="glass relative h-full p-8 md:p-12 rounded-[3rem] border border-white/10 flex flex-col overflow-hidden">
                                        {/* Animated Background Decoration */}
                                        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10 rounded-bl-[80%]"></div>
                                        
                                        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8">
                                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg shadow-primary/5">
                                                <IconComponent size={32} />
                                            </div>
                                            <div>
                                                <h3 className="text-3xl font-bold font-display text-white mb-2">{cat.name}</h3>
                                                <div className="h-1 w-12 bg-primary/50 rounded-full group-hover:w-32 transition-all duration-700"></div>
                                            </div>
                                        </div>
                                        
                                        <p className="text-text-muted mb-10 text-lg leading-relaxed font-medium">
                                            {cat.desc}
                                        </p>
                                        
                                        <div className="flex flex-wrap gap-3 mt-auto">
                                            {cat.tools.map((tool, idx) => (
                                                <motion.a 
                                                    whileHover={{ 
                                                        y: -5, 
                                                        backgroundColor: "rgba(16, 185, 129, 0.15)",
                                                        borderColor: "rgba(16, 185, 129, 0.5)",
                                                        boxShadow: "0 10px 20px -10px rgba(16, 185, 129, 0.3)"
                                                    }}
                                                    key={idx} 
                                                    href={tool.url} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer" 
                                                    className="px-5 py-2.5 rounded-2xl glass border border-white/5 text-sm font-semibold text-white/70 hover:text-white transition-all cursor-pointer flex items-center gap-3 active:scale-95"
                                                >
                                                    <span className="w-2.5 h-2.5 rounded-full bg-primary relative">
                                                        <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-40"></span>
                                                    </span>
                                                    {tool.name}
                                                </motion.a>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Certificates Section */}
            <section className="mt-24 pt-16 border-t border-white/5">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
                    <div>
                        <h2 className="text-4xl font-display font-bold mb-4">{certHeader.titleLine1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{certHeader.titleBadge}</span></h2>
                        <p className="text-text-muted text-lg max-w-2xl">{certHeader.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={() => setCertIndex(prev => prev === 0 ? maxIndex : prev - 1)}
                            className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button 
                            onClick={() => setCertIndex(prev => prev >= maxIndex ? 0 : prev + 1)}
                            className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>

                <div className="overflow-hidden relative pb-10">
                    <AnimatePresence mode="wait">
                        <motion.div 
                            key={certIndex}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-8"
                        >
                            {getCertPair(certIndex).map((cert, idx) => (
                                <div key={`${certIndex}-${idx}`} className="glass p-4 rounded-3xl group border border-white/5 hover:border-primary/30 transition-colors">
                                    <div className="rounded-[1.5rem] overflow-hidden relative mb-6 bg-white/95">
                                        <img src={cert.imageUrl} alt={cert.title} className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-700" />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-primary text-white font-bold rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all shadow-lg">
                                                <ExternalLink size={18} /> Validasi
                                            </a>
                                        </div>
                                    </div>
                                    <div className="px-4 pb-2">
                                        <div className="flex justify-between items-start mb-3">
                                            <h3 className="text-xl font-display font-bold text-white tracking-wide pr-4">{cert.title}</h3>
                                            <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                                                <Award size={18} />
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between text-sm text-text-muted font-semibold">
                                            <span className="bg-white/5 py-1 px-3 rounded-full">{cert.issuer}</span>
                                            <span>{cert.date}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                    
                    {/* Dots indicator */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2">
                        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                            <button 
                                key={i}
                                onClick={() => setCertIndex(i)}
                                className={`h-2.5 rounded-full transition-all ${i === certIndex ? 'w-8 bg-primary shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'w-2.5 bg-white/20 hover:bg-white/40'}`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="mt-24 pt-16 border-y border-white/5 pb-24">
                <div className="glass rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden border border-primary/20">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/10 blur-[120px] rounded-full -z-10"></div>
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">{cta.title}</h2>
                    <p className="text-xl text-text-muted mb-10 max-w-2xl mx-auto">
                        {cta.subtitle}
                    </p>
                    <Link to="/contact" className="inline-flex h-14 items-center justify-center px-10 rounded-full bg-primary hover:bg-primary-hover text-white text-lg font-bold shadow-[0_0_40px_rgba(16,185,129,0.4)] transition-transform hover:-translate-y-1">
                        {cta.btnText}
                    </Link>
                </div>
            </section>
        </div>
      </>
    );
};

export default Projects;
