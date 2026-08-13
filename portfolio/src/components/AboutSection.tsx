import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { UserCheck, GraduationCap, Languages, Code, Cpu, ShieldCheck, Maximize2, Activity, Globe } from 'lucide-react';
import { ImageModal } from './ImageModal';
import { useApp } from '../context/AppContext';

export const AboutSection: React.FC = () => {
  const { theme, t } = useApp();
  const [showLabModal, setShowLabModal] = useState(false);

  return (
    <section id="about" className={`py-20 relative border-t transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#0a0a0c] border-slate-800/60' : 'bg-slate-100/60 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold font-mono uppercase tracking-widest ${
            theme === 'dark' ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' : 'bg-cyan-100 border-cyan-200 text-cyan-800'
          }`}>
            <UserCheck className="w-3.5 h-3.5" />
            <span>{t.about.tag}</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-slate-900'
          }`}>
            {t.about.title}
          </h2>
          <p className={`text-sm sm:text-base ${
            theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
          }`}>
            {t.about.subtitle}
          </p>
        </div>

        {/* Showcase Banner Card featuring AI & IoT Laboratory photo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`mb-12 border rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden group transition-all ${
            theme === 'dark'
              ? 'bg-slate-900/50 border-slate-800 hover:border-cyan-500/40'
              : 'bg-white border-slate-200 hover:border-cyan-400 shadow-slate-200/50'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Image Column */}
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-video bg-slate-950 border border-slate-800 group/img">
              <img
                src={PERSONAL_INFO.bannerImage}
                alt="AI & Hardware Robotics Laboratory"
                className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              
              {/* Radar pulse effect on image */}
              <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                </span>
                <span>AI-IOT LAB ACTIVE</span>
              </div>

              <button
                onClick={() => setShowLabModal(true)}
                className="absolute bottom-4 right-4 p-2.5 bg-slate-950/90 hover:bg-cyan-400 hover:text-black text-cyan-400 border border-cyan-500/40 rounded-xl transition-all font-mono text-xs font-bold flex items-center gap-1.5 backdrop-blur-md shadow-lg"
              >
                <Maximize2 className="w-4 h-4" />
                <span>{t.about.expandImage}</span>
              </button>
            </div>

            {/* Right Information Column */}
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
                <Activity className="w-3.5 h-3.5" />
                <span>{t.about.labBadge}</span>
              </div>

              <h3 className={`text-2xl font-bold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                {t.about.labTitle}
              </h3>

              <p className={`text-sm leading-relaxed ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                {t.about.labDesc}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2 font-mono text-xs">
                <div className={`p-3 rounded-xl border ${
                  theme === 'dark' ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="text-slate-500 text-[10px]">MENTORING</div>
                  <div className="text-cyan-400 font-extrabold text-sm mt-0.5">{t.about.studentsTaughtLabel}</div>
                </div>
                <div className={`p-3 rounded-xl border ${
                  theme === 'dark' ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="text-slate-500 text-[10px]">LOGS</div>
                  <div className="text-teal-400 font-extrabold text-sm mt-0.5">{t.about.labLogsLabel}</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Core Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Story Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`lg:col-span-7 border rounded-3xl p-6 sm:p-8 space-y-6 flex flex-col justify-between shadow-xl ${
              theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div className="space-y-4">
              <h3 className={`text-xl sm:text-2xl font-bold flex items-center gap-2.5 ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}>
                <span className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                  <Cpu className="w-5 h-5" />
                </span>
                <span>{t.about.methodologyTitle}</span>
              </h3>
              
              <p className={`text-sm sm:text-base leading-relaxed ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
              }`}>
                {t.about.methodologyDesc}
              </p>
            </div>

            {/* Vibe Coding Workflow Highlight */}
            <div className={`pt-4 border-t ${theme === 'dark' ? 'border-slate-800/80' : 'border-slate-200'}`}>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3 font-mono">
                <Code className="w-4 h-4 text-cyan-400" />
                <span>Vibe Coding & AI Workflow:</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PERSONAL_INFO.vibeCodingStack.map((item) => (
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    key={item.name} 
                    className={`p-3.5 rounded-2xl border transition-all ${
                      theme === 'dark'
                        ? 'bg-slate-950/90 border-slate-800 hover:border-cyan-500/30'
                        : 'bg-slate-50 border-slate-200 hover:border-cyan-400'
                    }`}
                  >
                    <div className={`font-bold text-xs mb-1 flex items-center gap-1.5 font-mono ${
                      theme === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}>
                      <Code className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{item.name}</span>
                    </div>
                    <div className={`text-[11px] leading-snug ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>{item.desc}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Info Cards Column */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`border rounded-3xl p-6 shadow-xl ${
                theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-cyan-400 border border-blue-500/20 font-mono">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{t.about.eduTitle}</h4>
                  <p className="text-xs text-slate-400 font-mono">{t.about.eduSubtitle}</p>
                </div>
              </div>
              <div className={`p-4 rounded-2xl border ${
                theme === 'dark' ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="font-bold text-cyan-400 text-sm sm:text-base">
                  {PERSONAL_INFO.education}
                </div>
                <div className="text-xs font-mono text-slate-400 mt-1">
                  {t.about.eduDesc}
                </div>
              </div>
            </motion.div>

            {/* Languages Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className={`border rounded-3xl p-6 shadow-xl ${
                theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                  <Languages className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{t.about.langTitle}</h4>
                </div>
              </div>

              <div className="space-y-2.5 font-mono">
                {PERSONAL_INFO.languages.map((lang) => (
                  <div key={lang.name} className={`flex items-center justify-between p-3 rounded-xl border text-xs ${
                    theme === 'dark' ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <span className={`font-medium ${theme === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>{lang.name}</span>
                    <span className="px-2.5 py-1 rounded-md bg-cyan-500/20 text-cyan-400 text-[11px] font-bold border border-cyan-500/30">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Location & Status Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-gradient-to-r from-blue-950/40 via-slate-900/60 to-cyan-950/40 border border-cyan-500/20 rounded-3xl p-5 shadow-xl flex items-center gap-3"
            >
              <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 shrink-0 font-mono">
                <Globe className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <div className="font-bold text-white">{t.about.availabilityTitle}</div>
                <div className="text-slate-300 mt-0.5 font-mono">{t.about.availabilityDesc}</div>
              </div>
            </motion.div>

          </div>

        </div>
      </div>

      {/* Lab Image Lightbox Modal */}
      {showLabModal && (
        <ImageModal
          isOpen={showLabModal}
          src={PERSONAL_INFO.bannerImage}
          alt="AI & Hardware Robotics Laboratory"
          title="AI & Hardware Robotics Laboratory Showcase"
          subtitle="Najot Ta'lim va Robbit IT Mentori Muzaffar Boydadayev Stendi"
          onClose={() => setShowLabModal(false)}
        />
      )}
    </section>
  );
};


