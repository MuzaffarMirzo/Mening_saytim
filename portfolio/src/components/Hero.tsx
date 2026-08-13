import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, CONTACT_DATA } from '../data/portfolioData';
import { Send, Phone, Mail, ArrowRight, Terminal, User, Image as ImageIcon, Maximize2, Zap, Cpu, Sparkles, Globe } from 'lucide-react';
import { ImageModal } from './ImageModal';
import { useApp } from '../context/AppContext';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const { theme, t } = useApp();
  const [modalImage, setModalImage] = useState<{ src: string; alt: string; title: string } | null>(null);

  return (
    <section id="hero" className={`relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#0a0a0c]' : 'bg-slate-50'
    }`}>
      {/* Background Decorative Grids & Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className={`absolute inset-0 pointer-events-none bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] ${
        theme === 'dark'
          ? 'bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)]'
          : 'bg-[linear-gradient(to_right,#e2e8f080_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f080_1px,transparent_1px)]'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Hero Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Availability Badge */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold uppercase tracking-widest font-mono shadow-sm ${
                theme === 'dark'
                  ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'
                  : 'bg-cyan-100 border-cyan-200 text-cyan-800'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>{t.hero.availabilityBadge}</span>
            </motion.div>

            {/* Name & Headline */}
            <div>
              <h1 className={`text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}>
                {t.hero.greeting} <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-600 bg-clip-text text-transparent">
                  {PERSONAL_INFO.name}
                </span>
              </h1>
              <p className={`mt-4 text-base sm:text-lg font-mono flex items-center justify-center lg:justify-start gap-2 ${
                theme === 'dark' ? 'text-cyan-300/90' : 'text-cyan-700'
              }`}>
                <Terminal className="w-5 h-5 text-cyan-400 animate-pulse" />
                <span>{t.hero.title}</span>
              </p>
            </div>

            {/* Subtitle Bio */}
            <p className={`text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
            }`}>
              {t.hero.bio}
            </p>

            {/* Tech Badges Row */}
            <div className="pt-2">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] mb-3 font-mono flex items-center justify-center lg:justify-start gap-2">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>{t.hero.coreTechStack}</span>
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                {[
                  { name: 'Python', color: 'text-cyan-400' },
                  { name: 'Django REST', color: 'text-cyan-400' },
                  { name: 'AI Agents', color: 'text-cyan-400' },
                  { name: 'RAG Systems', color: 'text-cyan-400' },
                  { name: 'ESP32 / IoT', color: 'text-teal-400' },
                  { name: 'Arduino', color: 'text-teal-400' },
                  { name: 'C++', color: 'text-teal-400' },
                  { name: 'Figma', color: 'text-amber-400' },
                  { name: 'LEGO Robotics', color: 'text-rose-400' }
                ].map((tech) => (
                  <motion.span
                    whileHover={{ scale: 1.05, y: -2 }}
                    key={tech.name}
                    className={`px-3 py-1.5 border rounded-lg text-xs font-mono transition-all shadow-sm ${
                      theme === 'dark'
                        ? 'bg-slate-900/80 border-slate-800 ' + tech.color + ' hover:border-cyan-500/40'
                        : 'bg-white border-slate-200 text-slate-800 font-bold hover:border-cyan-400'
                    }`}
                  >
                    {tech.name}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* CTA Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="px-8 py-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold font-mono text-xs uppercase tracking-wider rounded-xl hover:opacity-95 transition-all flex items-center gap-2 shadow-xl shadow-cyan-500/20"
              >
                <span>{t.hero.viewProjects}</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={`https://t.me/${CONTACT_DATA.telegram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-8 py-4 border font-bold font-mono text-xs uppercase tracking-wider rounded-xl transition-all flex items-center gap-2 shadow-md ${
                  theme === 'dark'
                    ? 'bg-slate-900/80 border-slate-700 text-white hover:bg-slate-800 hover:border-cyan-500/40'
                    : 'bg-white border-slate-300 text-slate-900 hover:bg-slate-100 hover:border-cyan-400'
                }`}
              >
                <Send className="w-4 h-4 text-cyan-400" />
                <span>{t.hero.telegramBtn}: {CONTACT_DATA.telegram}</span>
              </motion.a>

              <button
                onClick={onOpenResume}
                className={`px-6 py-4 border rounded-xl font-bold font-mono text-xs uppercase tracking-wider transition-all ${
                  theme === 'dark'
                    ? 'bg-slate-900/80 text-slate-300 hover:text-white border-slate-800 hover:border-cyan-500/40'
                    : 'bg-slate-200/80 text-slate-800 hover:text-black border-slate-300 hover:border-cyan-500/40'
                }`}
              >
                {t.hero.resumeBtn}
              </button>
            </div>

            {/* Quick Contact Row */}
            <div className={`pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs font-mono border-t ${
              theme === 'dark' ? 'border-slate-800/80 text-slate-400' : 'border-slate-200 text-slate-600'
            }`}>
              <a href={`tel:${CONTACT_DATA.phone}`} className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                <span>{CONTACT_DATA.phone}</span>
              </a>
              <a href={`mailto:${CONTACT_DATA.email}`} className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>{CONTACT_DATA.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Clean Profile Photo Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div className="w-full max-w-md">
              {/* Clean Photo Container */}
              <div className={`relative rounded-3xl border shadow-2xl overflow-hidden transition-all ${
                theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              } p-3`}>
                <div 
                  className="relative cursor-pointer group overflow-hidden rounded-2xl"
                  onClick={() => setModalImage({ src: PERSONAL_INFO.profileImage, alt: PERSONAL_INFO.name, title: 'Muzaffar Boydadayev' })}
                >
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={PERSONAL_INFO.name}
                    className="w-full h-auto object-contain rounded-2xl block transition-transform duration-300 group-hover:scale-[1.02]"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle Lightbox Icon */}
                  <div className="absolute top-3 right-3 p-2 bg-slate-950/70 hover:bg-cyan-400 hover:text-black text-cyan-400 rounded-xl transition-all shadow-md backdrop-blur-sm">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                {/* Simple Stats Row Below */}
                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                  <div className={`p-2.5 rounded-xl border ${
                    theme === 'dark' ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <span className="block font-extrabold text-cyan-400 text-base">{PERSONAL_INFO.studentsTaught}</span>
                    <span className={`text-[10px] ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>{t.hero.studentsCount}</span>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${
                    theme === 'dark' ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <span className="block font-extrabold text-teal-400 text-base">{PERSONAL_INFO.experienceYears}</span>
                    <span className={`text-[10px] ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>{t.hero.experienceCount}</span>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${
                    theme === 'dark' ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <span className="block font-extrabold text-blue-400 text-base">15+</span>
                    <span className={`text-[10px] ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>{t.hero.projectsCount}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Image Modal Lightbox */}
      {modalImage && (
        <ImageModal
          isOpen={!!modalImage}
          src={modalImage.src}
          alt={modalImage.alt}
          title={modalImage.title}
          onClose={() => setModalImage(null)}
        />
      )}
    </section>
  );
};


