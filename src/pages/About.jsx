import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, GraduationCap, Phone, ExternalLink } from 'lucide-react';
import data from '../data/aboutContent.json';
import meImage from '../assets/images/me/me2.png';
import PageHead from '../components/PageHead';

const About = () => {
    const { header, story, personalInfo, skills, experienceTitle, experience } = data;

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    return (
        <>
            <PageHead title="About" />
            <div className="container mx-auto px-4 md:px-8 py-20 pb-32">
            <motion.div 
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
                }}
            >
                {/* Hero Header */}
                <div className="text-center max-w-3xl mx-auto mb-20 pt-10">
                    <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-display font-semibold mb-6">
                        {header.titleLine1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{header.titleBadge}</span>
                    </motion.h1>
                    <motion.p variants={fadeInUp} className="text-xl text-text-muted leading-relaxed">
                        {header.subtitle}
                    </motion.p>
                </div>

                {/* Main Content Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
                    
                    {/* Story & Personal Info */}
                    <div className="lg:col-span-7">
                        <motion.div variants={fadeInUp} className="mb-16">
                            <h2 className="text-3xl font-display font-bold text-white mb-6">{story.title}</h2>
                            <div className="space-y-6 text-lg text-text-muted leading-relaxed">
                                {story.paragraphs.map((p, i) => (
                                    <p key={i}>{p}</p>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div variants={fadeInUp} className="glass p-8 rounded-3xl border border-white/5 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full"></div>
                            <h3 className="text-2xl font-display font-bold text-white mb-8">Informasi Personal</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 relative z-10">
                                {personalInfo.map((info, i) => (
                                    <div key={i}>
                                        <p className="text-sm text-text-muted mb-2 uppercase tracking-wider font-semibold">{info.label}</p>
                                        <p className="text-lg text-white font-medium">{info.val}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Image & Skills */}
                    <div className="lg:col-span-5 space-y-12">
                        <motion.div variants={fadeInUp} className="relative flex justify-center">
                            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full max-w-[300px] mx-auto"></div>
                            <div className="relative glass p-3 rounded-[2.5rem] border border-white/10 shadow-2xl w-full max-w-[280px] md:max-w-[320px] aspect-[4/5] bg-surface-dark/50">
                                <div className="w-full h-full rounded-[2rem] overflow-hidden">
                                    <img 
                                        src={meImage} 
                                        alt="Profil Alvin Ardiansyah" 
                                        className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                                    />
                                </div>
                            </div>
                        </motion.div>
                        
                        <motion.div variants={fadeInUp} className="relative mt-8">
                            <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent blur-[80px] rounded-[3rem] -z-10"></div>
                            <div className="glass p-10 rounded-[2.5rem] border border-white/10 pt-10">
                                <h3 className="text-2xl font-display font-bold text-white mb-8">{skills.title}</h3>
                                <ul className="space-y-4">
                                    {skills.list.map((skill, i) => (
                                        <li key={i} className="flex items-start gap-4">
                                            <div className="w-6 h-6 shrink-0 mt-0.5 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                                                <div className="w-2 h-2 rounded-full bg-primary"></div>
                                            </div>
                                            <span className="text-lg text-white/90 leading-tight block">{skill}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Experience Timeline */}
                <motion.section variants={fadeInUp} className="pt-20 border-t border-white/5">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-white">{experienceTitle}</h2>
                    </div>

                    <div className="max-w-4xl mx-auto space-y-12">
                        {experience.map((exp, index) => (
                            <motion.div 
                                key={index} 
                                className="relative pl-12 md:pl-0"
                            >
                                {/* Line on Desktop */}
                                <div className="hidden md:block absolute left-[50%] top-12 bottom-[-80%] w-px bg-white/10 -translate-x-[0.5px]"></div>
                                
                                {/* Line on Mobile */}
                                <div className="md:hidden absolute left-[15px] top-12 bottom-[-48px] w-px bg-white/10 -translate-x-[0.5px]"></div>

                                <div className={`flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16 w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                    
                                    {/* Timeline Node */}
                                    <div className="absolute left-[5px] md:left-[50%] md:-translate-x-1/2 w-6 h-6 rounded-full glass border border-primary flex items-center justify-center top-2 shadow-[0_0_15px_rgba(16,185,129,0.3)] z-10 bg-background-dark">
                                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                                    </div>

                                    {/* Content Block */}
                                    <div className={`w-full md:w-[calc(50%-3rem)] glass p-8 rounded-3xl border border-white/5 hover:border-primary/30 transition-colors group relative ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                                        <div className={`inline-block px-4 py-1.5 rounded-full bg-white/5 text-sm font-semibold text-primary mb-6`}>
                                            {exp.duration}
                                        </div>
                                        <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-primary transition-colors">{exp.role}</h3>
                                        <div className={`flex items-center gap-2 text-text-muted font-medium mb-6 ${index % 2 === 0 ? 'justify-start' : 'md:justify-end justify-start'}`}>
                                            <Briefcase size={16} />
                                            <span className="text-lg">{exp.company}</span>
                                        </div>
                                        <p className="text-text-muted leading-relaxed">
                                            {exp.description}
                                        </p>
                                    </div>

                                    {/* Empty space for flex alignment on desktop */}
                                    <div className="hidden md:block md:w-[calc(50%-3rem)]"></div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>
            </motion.div>
        </div>
      </>
    );
};

export default About;
