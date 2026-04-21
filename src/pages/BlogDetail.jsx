import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft, User } from 'lucide-react';
import data from '../data/blogContent.json';
import PageHead from '../components/PageHead';

const BlogDetail = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const article = data.articles.find(a => a.slug === slug);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!article) {
        return (
            <div className="container mx-auto px-4 py-32 text-center h-[70vh] flex flex-col justify-center items-center">
                <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Artikel Tidak Ditemukan</h1>
                <p className="text-xl text-text-muted mb-10">Artikel yang Anda cari mungkin sudah dipindahkan atau dihapus.</p>
                <button onClick={() => navigate('/blog')} className="px-8 py-4 rounded-full bg-primary text-white font-bold transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:-translate-y-1">
                    Kembali ke Blog
                </button>
            </div>
        );
    }

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('id-ID', options);
    };

    return (
        <>
            <PageHead title={article ? article.title : "Artikel Tidak Ditemukan"} />
            <div className="container mx-auto px-4 md:px-8 py-20 pb-32 max-w-4xl">
            {/* Nav Back */}
            <Link to="/blog" className="inline-flex items-center gap-2 text-text-muted hover:text-primary transition-colors font-medium mb-12 group">
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                Kembali ke Daftar Artikel
            </Link>

            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                    <span className="px-5 py-2 rounded-full glass border border-white/5 text-white text-sm font-medium">
                        {article.category}
                    </span>
                    <div className="flex items-center gap-1.5 text-text-muted font-medium ml-2">
                        <Clock size={16} />
                        {article.readTime} {data.minReadLabel}
                    </div>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-5xl font-display font-bold text-white mb-8 leading-[1.2]">
                    {article.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-6 text-text-muted border-t border-b border-white/5 py-6">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                            <User size={20} />
                        </div>
                        <div>
                            <p className="text-base text-white font-bold tracking-wide">{article.author}</p>
                            <p className="text-sm">Penulis</p>
                        </div>
                    </div>
                    <div className="w-px h-10 bg-white/10 hidden sm:block"></div>
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full glass text-white flex items-center justify-center">
                            <Calendar size={20} />
                        </div>
                        <div>
                            <p className="text-base text-white font-bold tracking-wide">{formatDate(article.created_at)}</p>
                            <p className="text-sm">Tanggal Terbit</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="h-[300px] md:h-[450px] rounded-[3rem] overflow-hidden mb-16 glass p-2 border border-white/5">
                <img 
                    src={article.image_url} 
                    alt={article.title} 
                    className="w-full h-full object-cover rounded-[2.5rem]" 
                />
            </motion.div>

            {/* Content */}
            <motion.article 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: 0.2 }}
                className="prose prose-invert prose-lg max-w-none text-text-muted/90 leading-[1.8] font-medium"
            >
                {article.fullContent ? (
                    article.fullContent.map((paragraph, idx) => (
                        <p key={idx} className="mb-8">
                            {paragraph}
                        </p>
                    ))
                ) : (
                    <p className="mb-8">
                        {article.content}
                    </p>
                )}
            </motion.article>

            {/* Read Next Section */}
            <section className="mt-32 pt-16 border-t border-white/5">
                <h3 className="text-3xl font-display font-bold text-white mb-8">Mungkin Anda juga tertarik</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {data.articles.filter(a => a.id !== article.id).slice(0, 2).map((related) => (
                        <Link to={`/blog/${related.slug}`} key={related.id} className="group glass rounded-[2.5rem] p-6 border border-white/5 hover:border-primary/30 transition-colors flex flex-col sm:flex-row gap-6 items-center">
                            <div className="w-full sm:w-32 h-40 sm:h-32 rounded-2xl overflow-hidden shrink-0">
                                <img src={related.image_url} alt={related.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            </div>
                            <div>
                                <h4 className="text-xl font-display font-bold text-white mb-2 group-hover:text-primary transition-colors leading-snug">{related.title}</h4>
                                <p className="text-sm text-text-muted line-clamp-2">{related.excerpt}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
      </>
    );
};

export default BlogDetail;
