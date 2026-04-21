import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, MessageCircle, Send, Sparkles } from 'lucide-react';
import data from '../data/contactContent.json';
import PageHead from '../components/PageHead';

const Contact = () => {
    const { header, info, form } = data;

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
            
            setTimeout(() => setSubmitStatus(null), 5000);
        }, 1500);
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    const DynamicIcon = ({ name, size }) => {
        switch(name) {
            case 'Mail': return <Mail size={size} />;
            case 'MessageCircle': return <MessageCircle size={size} />;
            case 'MapPin': return <MapPin size={size} />;
            default: return <Send size={size} />;
        }
    };

    return (
        <>
            <PageHead title="Contact" />
            <div className="container mx-auto px-4 md:px-8 py-20 pb-32">
            <div className="text-center max-w-3xl mx-auto mb-20">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-6"
                >
                    <Sparkles size={16} className="text-primary" />
                    <span className="text-sm font-medium tracking-wide text-primary">{header.titleBadge}</span>
                </motion.div>
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-7xl font-display font-semibold mb-6 text-white"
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

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
                {/* Contact Info */}
                <motion.div 
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                    }}
                    className="lg:col-span-5 space-y-6"
                >
                    {info.map((item, index) => (
                        <motion.a 
                            key={index}
                            variants={fadeInUp}
                            href={item.link !== "#" ? item.link : undefined}
                            target={item.link.startsWith('http') ? '_blank' : '_self'}
                            rel="noopener noreferrer"
                            className={`flex items-start gap-6 p-8 rounded-3xl glass border border-white/5 transition-all group ${item.link !== "#" ? 'hover:border-primary/50 cursor-pointer' : 'cursor-default'}`}
                        >
                            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                                <DynamicIcon name={item.icon} size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-medium text-text-muted mb-1">{item.label}</h3>
                                <p className="text-xl font-display font-semibold text-white group-hover:text-primary transition-colors">{item.value}</p>
                            </div>
                        </motion.a>
                    ))}
                    
                    <motion.div variants={fadeInUp} className="p-8 rounded-3xl bg-primary relative overflow-hidden mt-8">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                        <h3 className="text-2xl font-display font-bold text-white mb-2 relative z-10">Tersedia untuk Freelance</h3>
                        <p className="text-white/80 relative z-10 mb-6 font-medium">Saya membantu perusahaan mengembangkan website kustom yang andal dan aman.</p>
                        <a href="https://wa.me/62895706077200" target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-primary px-6 py-3 rounded-full font-bold relative z-10 hover:shadow-lg transition-all hover:-translate-y-1">
                            Diskusikan Proyek
                        </a>
                    </motion.div>
                </motion.div>

                {/* Contact Form */}
                <motion.div 
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="lg:col-span-7 glass rounded-[3rem] p-8 md:p-12 border border-white/10 relative overflow-hidden"
                >
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
                    
                    <h2 className="text-3xl font-display font-bold text-white mb-8">{form.title}</h2>
                    
                    {submitStatus === 'success' ? (
                        <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center mt-10">
                            <div className="w-20 h-20 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mb-6">
                                <Send size={32} />
                            </div>
                            <h3 className="text-3xl font-display font-bold text-white mb-4">{form.successAlert}</h3>
                            <p className="text-text-muted font-medium text-lg max-w-sm">Terima kasih atas pesan Anda.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-text-muted mb-2 ml-1">{form.nameLabel}</label>
                                    <input 
                                        type="text" 
                                        id="name" 
                                        name="name" 
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-background-dark border border-white/10 focus:border-primary rounded-2xl px-6 py-4 text-white outline-none transition-colors"
                                        placeholder={form.namePlaceholder}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-text-muted mb-2 ml-1">{form.emailLabel}</label>
                                    <input 
                                        type="email" 
                                        id="email" 
                                        name="email" 
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-background-dark border border-white/10 focus:border-primary rounded-2xl px-6 py-4 text-white outline-none transition-colors"
                                        placeholder={form.emailPlaceholder}
                                    />
                                </div>
                            </div>
                            
                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-text-muted mb-2 ml-1">{form.subjectLabel}</label>
                                <input 
                                    type="text" 
                                    id="subject" 
                                    name="subject" 
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-background-dark border border-white/10 focus:border-primary rounded-2xl px-6 py-4 text-white outline-none transition-colors"
                                    placeholder={form.subjectPlaceholder}
                                />
                            </div>
                            
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-text-muted mb-2 ml-1">{form.messageLabel}</label>
                                <textarea 
                                    id="message" 
                                    name="message" 
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="6"
                                    className="w-full bg-background-dark border border-white/10 focus:border-primary rounded-2xl px-6 py-4 text-white outline-none transition-colors resize-none"
                                    placeholder={form.messagePlaceholder}
                                ></textarea>
                            </div>
                            
                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="w-full h-14 bg-primary hover:bg-primary-hover text-white rounded-full font-bold text-lg transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:-translate-y-1 disabled:opacity-70 flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        <span>{form.btnSending}</span>
                                    </>
                                ) : (
                                    <>
                                        <Send size={20} />
                                        <span>{form.btnText}</span>
                                    </>
                                )}
                            </button>
                        </form>
                    )}
                </motion.div>
            </div>
        </div>
      </>
    );
};

export default Contact;
