import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hexagon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        
        // Prevent body scroll when mobile menu is open
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isOpen]);

    // Close menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    const navLinks = [
        { name: 'Beranda', path: '/' },
        { name: 'Proyek', path: '/projects' },
        { name: 'Galeri', path: '/gallery' },
        { name: 'Blog', path: '/blog' },
        { name: 'Tentang', path: '/about' },
    ];

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ease-in-out ${scrolled ? 'pt-6 pb-4' : 'py-8'}`}>
            <div className="container mx-auto px-4 md:px-8 flex justify-center">
                
                {/* Floating Navigation Island */}
                <div className={`flex items-center justify-between w-full transition-all duration-700 ${
                    scrolled 
                    ? 'max-w-6xl bg-surface-dark/60 backdrop-blur-2xl border border-white/10 rounded-full py-2.5 px-5 shadow-[0_20px_40px_-20px_rgba(16,185,129,0.15)]' 
                    : 'max-w-full bg-transparent p-0'
                }`}>
                    
                    {/* Logo Area */}
                    <div className="flex-1 flex justify-start z-50">
                        <Link to="/" className={`flex items-center gap-3 group transition-all duration-500 ${scrolled ? 'ml-1' : ''}`}>
                            <div className="relative flex items-center justify-center">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-full blur-sm opacity-60 group-hover:opacity-100 transition-opacity"
                                ></motion.div>
                                <div className="w-10 h-10 bg-background-dark rounded-full flex items-center justify-center relative z-10 border border-white/10 group-hover:border-primary/50 transition-colors">
                                    <Hexagon size={18} className="text-white group-hover:text-primary transition-colors" />
                                </div>
                            </div>
                            <span className="text-2xl font-black font-display tracking-tighter text-white">ALVIN<span className="text-primary">.</span></span>
                        </Link>
                    </div>

                    {/* Links - Desktop Centered */}
                    <div className="hidden lg:flex justify-center shrink-0 z-40">
                        <div className={`flex items-center space-x-1 transition-all ${scrolled ? '' : 'glass rounded-full px-2 py-1.5 border border-white/5'}`}>
                            {navLinks.map((link) => {
                                const isActive = location.pathname === link.path;
                                return (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        className={`relative px-5 py-2.5 rounded-full text-sm font-bold tracking-wide transition-colors ${
                                            isActive ? 'text-white' : 'text-text-muted hover:text-white'
                                        }`}
                                    >
                                        {isActive && (
                                            <motion.div 
                                                layoutId="nav-pill"
                                                className="absolute inset-0 bg-white/10 border border-white/5 rounded-full -z-10"
                                                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                            />
                                        )}
                                        <span className="relative z-10">{link.name}</span>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Side CTA */}
                    <div className={`hidden lg:flex flex-1 justify-end items-center gap-5 z-50 transition-all ${scrolled ? 'mr-0' : ''}`}>
                        <div className="hidden xl:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-green-500/20 bg-green-500/5 backdrop-blur-md">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                            </span>
                            <span className="text-xs font-bold text-green-400 uppercase tracking-widest">Available</span>
                        </div>
                        <Link to="/contact" className={`flex items-center gap-2 group overflow-hidden relative rounded-full font-bold transition-all ${scrolled ? 'bg-primary text-white px-7 py-3 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:-translate-y-0.5 hover:shadow-[0_5px_25px_rgba(16,185,129,0.5)]' : 'glass px-7 py-3.5 hover:bg-white/10 border border-white/10'}`}>
                            <span>Kontak</span>
                            <Sparkles size={18} className={`transition-transform duration-300 group-hover:rotate-12 ${scrolled ? 'text-white' : 'text-primary'}`} />
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <div className="lg:hidden z-50">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-white w-12 h-12 flex items-center justify-center glass rounded-full hover:bg-white/10 transition-colors border border-white/10 relative overflow-hidden">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={isOpen ? "close" : "menu"}
                                    initial={{ opacity: 0, rotate: -90 }}
                                    animate={{ opacity: 1, rotate: 0 }}
                                    exit={{ opacity: 0, rotate: 90 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                                </motion.div>
                            </AnimatePresence>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Fullscreen Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, clipPath: 'circle(0% at right 50px)' }}
                        animate={{ opacity: 1, clipPath: 'circle(150% at right 50px)' }}
                        exit={{ opacity: 0, clipPath: 'circle(0% at right 50px)' }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="fixed inset-0 z-40 bg-surface-dark/95 backdrop-blur-xl flex flex-col justify-center"
                    >
                        <div className="container mx-auto px-8 h-full flex flex-col justify-center">
                            <div className="flex flex-col gap-6">
                                {navLinks.map((link, i) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: -30 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -30 }}
                                        transition={{ delay: i * 0.1, duration: 0.4 }}
                                    >
                                        <Link
                                            to={link.path}
                                            className={`text-5xl md:text-7xl font-display font-black tracking-tighter hover:translate-x-4 transition-transform inline-block ${location.pathname === link.path ? 'text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent' : 'text-white/60 hover:text-white'}`}
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                            
                            <motion.div 
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="mt-20 pt-10 border-t border-white/10"
                            >
                                <p className="text-text-muted mb-6 uppercase tracking-widest text-sm font-semibold">Mari Berkreasi Bersama</p>
                                <Link
                                    to="/contact"
                                    className="inline-flex w-full justify-center lg:w-auto items-center gap-3 px-10 py-5 bg-primary text-white rounded-full font-bold text-xl shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:bg-primary-hover transition-colors"
                                >
                                    <Sparkles size={24} />
                                    Mulai Diskusi
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
