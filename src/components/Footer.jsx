import React from 'react';
import { Github, Linkedin, Instagram, ArrowRight, MessageCircle, Hexagon, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="relative pt-32 pb-12 overflow-hidden border-t border-white/5 bg-background-dark">
            {/* Background Aesthetic Elements */}
            <div className="absolute top-0 right-0 w-[800px] h-full bg-gradient-to-bl from-primary/5 to-transparent -z-10 pointer-events-none"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] bg-accent/5 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>

            <div className="container mx-auto px-4 md:px-8">
                {/* Massive CTA Section */}
                <div className="flex flex-col items-center text-center mb-32 relative z-10 w-full group">
                    <div className="px-5 py-2.5 rounded-full glass border border-white/10 text-xs font-bold tracking-widest uppercase mb-10 text-primary shadow-[0_0_20px_rgba(16,185,129,0.15)] flex items-center gap-3 hover:bg-white/5 transition-colors cursor-default">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        Status Terbuka
                    </div>

                    <h2 className="text-[14vw] md:text-[9rem] font-display font-black leading-[0.85] tracking-tighter text-white mb-10 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-white hover:to-white/50 transition-all duration-500 select-none">
                        LET'S COLLAB
                    </h2>

                    <a href="https://wa.me/62895706077200" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 bg-white text-background-dark px-10 py-5 rounded-full text-xl md:text-2xl font-bold transition-all hover:scale-105 hover:bg-primary hover:text-white shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_rgba(16,185,129,0.4)]">
                        <MessageCircle size={24} className="group-hover:-rotate-12 transition-transform" />
                        <span>Mulai Diskusi Sekarang</span>
                        <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                    </a>
                </div>

                {/* Separator */}
                <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-20"></div>

                {/* Links Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-20 relative z-10">
                    <div className="md:col-span-5 lg:col-span-4">
                        <Link to="/" className="flex items-center gap-3 mb-8 group w-max">
                            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] group-hover:rotate-12 transition-transform">
                                <Hexagon size={24} />
                            </div>
                            <span className="text-3xl font-black font-display tracking-tight text-white">ALVIN<span className="text-primary">.</span></span>
                        </Link>
                        <p className="text-text-muted text-lg leading-relaxed max-w-[90%] mb-10">
                            Merancang masa depan digital yang memadukan estetika murni dengan fungsionalitas berkinerja tinggi. Spesialis kode dan seni interaktif.
                        </p>
                        <div className="flex gap-4">
                            {[
                                { i: Github, url: 'https://github.com/ganden16' },
                                { i: Linkedin, url: 'https://www.linkedin.com/in/alvindian' },
                                { i: Instagram, url: 'https://www.instagram.com/alvinn_ardi' },
                                { i: Send, url: 'https://t.me/alvinn_ardi' }
                            ].map((Social, idx) => (
                                <a key={idx} href={Social.url} target="_blank" rel="noopener noreferrer" className="w-14 h-14 glass rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all hover:-translate-y-2 text-text-muted border border-white/5 hover:shadow-[0_10px_25px_rgba(16,185,129,0.3)]">
                                    <Social.i size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="md:col-span-3 md:col-start-7 lg:col-start-7">
                        <h4 className="font-display font-bold text-2xl mb-8 text-white tracking-tight">Pranala Utama</h4>
                        <ul className="flex flex-col gap-5 text-text-muted font-medium text-lg">
                            {[
                                { name: 'Jelajahi Proyek', path: '/projects' },
                                { name: 'Galeri Karya', path: '/gallery' },
                                { name: 'Jurnal / Blog', path: '/blog' },
                                { name: 'Tentang Saya', path: '/about' }
                            ].map((item) => (
                                <li key={item.name}>
                                    <Link to={item.path} className="hover:text-primary transition-all flex items-center gap-3 group w-max origin-left hover:scale-105">
                                        <div className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-primary group-hover:scale-150 transition-all"></div>
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-4 lg:col-span-3">
                        <h4 className="font-display font-bold text-2xl mb-8 text-white tracking-tight">Informasi Lanjut</h4>
                        <ul className="flex flex-col gap-8 text-text-muted font-medium">
                            <li className="flex flex-col gap-2">
                                <span className="text-xs font-bold uppercase tracking-widest text-primary/80">Email Langsung</span>
                                <a href="mailto:alvindian58@gmail.com" className="text-white hover:text-primary transition-colors text-xl font-display font-semibold hover:underline underline-offset-4">alvindian58@gmail.com</a>
                            </li>
                            <li className="flex flex-col gap-2">
                                <span className="text-xs font-bold uppercase tracking-widest text-primary/80">Lokasi Saat Ini</span>
                                <span className="text-white text-xl font-display font-semibold">Sidoarjo, ID (GMT+7)</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Copyright Line */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-white/5 relative z-10">
                    <p className="text-text-muted font-medium text-center md:text-left">© {new Date().getFullYear()} Alvin Dev. Hak cipta dilindungi undang-undang.</p>
                    <div className="text-text-muted font-medium flex items-center gap-2 w-max px-4 py-2 glass rounded-full">
                        Didesain & Dibangun dengan <span className="text-red-500 animate-pulse text-lg select-none">React & Tailwind</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
