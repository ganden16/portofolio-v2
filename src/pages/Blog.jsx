import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import data from '../data/blogContent.json';
import PageHead from '../components/PageHead';

const Blog = () => {
    const { articles, header, tags, featuredBadge, readArticleBtn, minReadLabel, empty, newsletter } = data;

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    return (
        <>
            <PageHead title="Blog" />
            <div className="container mx-auto px-4 md:px-8 py-20 pb-32">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex flex-col items-center"
                >
                    <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4">{header.badge}</span>
                    <h1 className="text-5xl md:text-7xl font-display font-semibold mb-6">
                        {header.titleLine1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{header.titleBadge}</span>
                    </h1>
                </motion.div>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-xl text-text-muted"
                >
                    {header.subtitle}
                </motion.p>
            </div>

            {/* Popular Topics Tags */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="flex flex-wrap justify-center gap-3 mb-20"
            >
                {tags.map((tag, i) => (
                    <button key={i} className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${i === 0 ? 'bg-primary text-white shadow-[0_0_20px_rgba(16,185,129,0.3)]' : 'glass text-text-muted hover:text-white hover:bg-white/5'}`}>
                        {tag}
                    </button>
                ))}
            </motion.div>

            {/* Featured Post (First Blog) */}
            {articles.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-20 glass rounded-[3rem] overflow-hidden border border-white/5 hover:border-primary/30 transition-colors group cursor-pointer block"
                >
                    <Link to={`/blog/${articles[0].slug}`} className="grid grid-cols-1 lg:grid-cols-2">
                        <div className="h-[400px] lg:h-auto overflow-hidden">
                            <img
                                src={articles[0].image_url}
                                alt={articles[0].title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                        <div className="p-10 md:p-14 flex flex-col justify-center">
                            <div className="flex items-center gap-4 text-sm font-medium text-text-muted mb-6">
                                <span className="px-4 py-1.5 rounded-full bg-primary/20 text-primary border border-primary/30">{featuredBadge}</span>
                                <div className="flex items-center gap-1.5">
                                    <Calendar size={16} />
                                    <span>{formatDate(articles[0].created_at)}</span>
                                </div>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6 leading-tight group-hover:text-primary transition-colors">
                                {articles[0].title}
                            </h2>
                            <p className="text-lg text-text-muted mb-8 line-clamp-3">
                                {articles[0].content.substring(0, 200)}...
                            </p>
                            <div className="flex items-center gap-2 text-white font-semibold group/btn mt-auto">
                                {readArticleBtn}
                                <ArrowRight size={20} className="group-hover/btn:translate-x-2 transition-transform text-primary" />
                            </div>
                        </div>
                    </Link>
                </motion.div>
            )}

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {articles.slice(1).map((blog, index) => (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: index * 0.1 }}
                        key={blog.id}
                        className="group glass rounded-3xl overflow-hidden border border-white/5 hover:border-primary/20 transition-all cursor-pointer flex flex-col h-full"
                    >
                        <Link to={`/blog/${blog.slug}`} className="flex flex-col h-full">
                            <div className="h-64 overflow-hidden relative">
                                <img
                                    src={blog.image_url}
                                    alt={blog.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full text-xs font-medium text-white flex items-center gap-1.5">
                                    <Clock size={12} />
                                    {blog.readTime} {minReadLabel}
                                </div>
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <div className="text-sm font-medium text-text-muted mb-4 flex items-center gap-2">
                                    <Calendar size={14} />
                                    {formatDate(blog.created_at)}
                                </div>
                                <h3 className="text-2xl font-display font-bold text-white mb-4 leading-tight group-hover:text-primary transition-colors">
                                    {blog.title}
                                </h3>
                                <p className="text-text-muted flex-1 line-clamp-3 mb-6">
                                    {blog.content.substring(0, 150)}...
                                </p>
                                <div className="flex items-center gap-2 text-white text-sm font-semibold group/btn">
                                    {readArticleBtn}
                                    <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform text-primary" />
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>

            {articles.length === 0 && (
                <div className="text-center py-20 text-text-muted glass rounded-3xl mb-16">
                    <p className="text-xl font-medium mb-2">{empty.title}</p>
                    <p>{empty.subtitle}</p>
                </div>
            )}

        </div>
      </>
    );
};

export default Blog;
