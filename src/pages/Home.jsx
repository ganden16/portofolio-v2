import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Sparkles, MoveRight } from 'lucide-react';
import homeContent from '../data/homeContent.json';
import blogContent from '../data/blogContent.json';
import projectsContent from '../data/projectsContent.json';
import meImage from '../assets/images/me/me1.png';
import PageHead from '../components/PageHead';

// Eager-load all project images via Vite glob
const projectImageModules = import.meta.glob('../assets/images/projects/*', { eager: true });
const projectImages = {};
for (const path in projectImageModules) {
    const filename = path.split('/').pop();
    projectImages[filename] = projectImageModules[path].default;
}

const Home = () => {
    const blogs = blogContent.articles.slice(0, 3);
    
    // Map projects with their resolved images
    const projects = projectsContent.projects.slice(0, 5).map(item => ({
        ...item,
        imageUrl: projectImages[item.imageFile] || ''
    }));

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    return (
        <>
            <PageHead title="Home" />
            <div className="container mx-auto px-4 md:px-8">
            {/* Hero Section */}
            <section className="min-h-[85vh] py-20 relative flex items-center">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center w-full relative z-10">
                    <motion.div 
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                        className="lg:col-span-7"
                    >
                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-8">
                            <Sparkles size={16} className="text-primary" />
                            <span className="text-sm font-medium tracking-wide text-primary">{homeContent.hero.greetingBadge}</span>
                        </motion.div>
                        
                        <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-[5rem] font-display font-semibold leading-[1.1] tracking-tight mb-8 text-white">
                            {homeContent.hero.titleLine1} <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{homeContent.hero.titleLine2}</span>
                        </motion.h1>
                        
                        <motion.p variants={fadeInUp} className="text-lg md:text-xl text-text-muted max-w-xl leading-relaxed mb-10 font-medium">
                            {homeContent.hero.subtitle}
                        </motion.p>
                        
                        <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-6">
                            <Link to="/projects" className="group flex items-center justify-center gap-2 h-14 px-8 rounded-full bg-primary hover:bg-primary-hover text-white text-base font-semibold shadow-[0_0_40px_rgba(16,185,129,0.4)] transition-all hover:scale-105">
                                <span>{homeContent.hero.ctaPrimary}</span>
                                <MoveRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <a href="https://wa.me/62895706077200" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center gap-2 h-14 px-8 rounded-full glass hover:bg-white/5 text-white text-base font-semibold transition-all">
                                <span>{homeContent.hero.ctaSecondary}</span>
                            </a>
                        </motion.div>
                    </motion.div>
                    
                    <motion.div 
                         initial={{ opacity: 0, scale: 0.9, x: 50 }}
                         animate={{ opacity: 1, scale: 1, x: 0 }}
                         transition={{ duration: 0.8, ease: "easeOut" }}
                         className="lg:col-span-5 relative mt-12 lg:mt-0 flex justify-center lg:justify-end"
                    >
                         <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full scale-90 max-w-[360px] mx-auto lg:mr-0"></div>
                         <div className="relative glass p-3 rounded-[3rem] border border-white/10 shadow-2xl bg-surface-dark/50 w-full max-w-[300px] md:max-w-[360px]">
                             <div className="w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden">
                                 <img 
                                     src={meImage} 
                                     alt="Achmad Alvin Ardiansyah" 
                                     className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700" 
                                 />
                             </div>
                         </div>
                    </motion.div>
                </div>
            </section>

            {/* About Highlights Section */}
            <section className="py-24 border-t border-white/5">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">{homeContent.about.titleLine1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{homeContent.about.titleBadge}</span></h2>
                    <p className="text-text-muted text-lg leading-relaxed">{homeContent.about.content}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {homeContent.about.highlights.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.2 }}
                            className="glass p-10 rounded-[2rem] hover:bg-white/5 border border-white/5 hover:border-primary/30 transition-all group"
                        >
                            <h3 className="text-2xl font-display font-bold mb-4 text-white group-hover:text-primary transition-colors">{item.title}</h3>
                            <p className="text-text-muted leading-relaxed font-medium">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 border-t border-white/5 relative overflow-hidden">
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-64 bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                    {homeContent.hero.stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="text-center glass p-8 rounded-3xl"
                        >
                            <h3 className="text-5xl md:text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-white/50 mb-2">{stat.val}</h3>
                            <p className="text-text-muted font-semibold tracking-wide uppercase text-sm mt-3">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Selected Works */}
            <section className="py-24 border-t border-white/5">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">
                            {homeContent.recentWorks.titleLine1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{homeContent.recentWorks.titleBadge}</span>
                        </h2>
                        <p className="text-text-muted text-lg max-w-xl">{homeContent.recentWorks.defaultDescription}</p>
                    </div>
                    <Link to="/projects" className="group flex items-center gap-2 text-primary font-semibold hover:text-white transition-colors">
                        {homeContent.recentWorks.viewAllText}
                        <div className="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:bg-primary transition-colors">
                            <MoveRight size={20} />
                        </div>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-2">
                    {projects.map((project, index) => {
                        const isFeatured = index === 0;
                        return (
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                key={project.id}
                                className={`group cursor-pointer relative overflow-hidden rounded-[2rem] ${isFeatured ? 'md:col-span-8' : 'md:col-span-4'} h-[350px] md:h-[500px] border border-white/5`}
                            >
                                <img
                                    src={project.imageUrl}
                                    alt={project.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>

                                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                    <div className="flex justify-between items-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <div>
                                            <span className="px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-bold mb-4 inline-block backdrop-blur-md">
                                                {project.category}
                                            </span>
                                            <h3 className="text-2xl md:text-3xl font-display font-bold text-white transition-colors group-hover:text-primary/90">{project.title}</h3>
                                        </div>
                                        <Link to="/projects" className="w-12 h-12 rounded-full glass hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-500 shrink-0 shadow-lg">
                                            <ArrowUpRight size={24} />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* Recent Articles Section */}
            <section className="py-24 border-t border-white/5">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">
                            {homeContent.recentArticles.titleLine1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{homeContent.recentArticles.titleBadge}</span>
                        </h2>
                        <p className="text-text-muted text-lg max-w-xl">{homeContent.recentArticles.defaultExcerpt}</p>
                    </div>
                    <Link to="/blog" className="group flex items-center gap-2 text-primary font-semibold hover:text-white transition-colors">
                        {homeContent.recentArticles.viewAllText}
                        <div className="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:bg-primary transition-colors">
                            <MoveRight size={20} />
                        </div>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {blogs.length > 0 ? blogs.map((blog, i) => (
                        <motion.div
                            key={blog.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.2 }}
                            className="group cursor-pointer glass p-5 rounded-[2rem] flex flex-col border border-white/5 hover:border-primary/30 transition-all"
                        >
                            <Link to={`/blog/${blog.slug}`} className="flex flex-col flex-1">
                                <div className="relative h-56 rounded-[1.5rem] overflow-hidden mb-6">
                                    <img
                                        src={blog.image_url || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800'}
                                        alt={blog.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 left-4 bg-background-dark/80 px-4 py-1.5 rounded-full text-xs font-bold text-white backdrop-blur-md">
                                        {blog.category || 'Artikel'}
                                    </div>
                                </div>
                                <h3 className="text-2xl font-display font-bold mb-3 group-hover:text-primary transition-colors text-white">{blog.title}</h3>
                                <p className="text-text-muted line-clamp-2 font-medium">{blog.excerpt}</p>
                            </Link>
                        </motion.div>
                    )) : (
                        <div className="col-span-3 text-center py-10 text-text-muted">{homeContent.recentArticles.loadingText}</div>
                    )}
                </div>
            </section>
        </div>
      </>
    );
};

export default Home;
