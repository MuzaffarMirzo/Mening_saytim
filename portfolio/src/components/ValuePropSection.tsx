import React from 'react';
import { motion } from 'motion/react';
import { VALUE_PILLARS } from '../data/portfolioData';
import { Users, Cpu, Zap, BookOpen, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ICON_MAP: Record<string, React.ElementType> = {
  Users,
  Cpu,
  Zap,
  BookOpen
};

export const ValuePropSection: React.FC = () => {
  const { theme, t } = useApp();

  return (
    <section className={`py-20 relative border-t transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#0a0a0c] border-slate-800/60' : 'bg-slate-50 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold font-mono uppercase tracking-widest ${
            theme === 'dark' ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' : 'bg-cyan-100 border-cyan-200 text-cyan-800'
          }`}>
            <Award className="w-3.5 h-3.5" />
            <span>{t.valueProps.tag}</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-slate-900'
          }`}>
            {t.valueProps.title}
          </h2>
          <p className={`text-sm sm:text-base ${
            theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
          }`}>
            {t.valueProps.subtitle}
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {VALUE_PILLARS.map((pillar, idx) => {
            const IconComp = ICON_MAP[pillar.icon] || Users;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`border hover:border-cyan-500/40 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl hover:shadow-2xl transition-all relative overflow-hidden group ${
                  theme === 'dark'
                    ? 'bg-slate-900/50 border-slate-800 hover:shadow-cyan-950/30'
                    : 'bg-white border-slate-200 hover:shadow-slate-200'
                }`}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${pillar.bgGradient} opacity-50 group-hover:opacity-100 transition-opacity pointer-events-none`} />

                <div className="relative z-10 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl border group-hover:border-cyan-500/50 flex items-center justify-center text-cyan-400 shadow-md font-mono ${
                      theme === 'dark' ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
                    }`}>
                      <IconComp className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold font-mono text-cyan-400 uppercase tracking-widest">
                        {pillar.subtitle}
                      </span>
                      <h3 className={`text-lg sm:text-xl font-bold group-hover:text-cyan-400 transition-colors ${
                        theme === 'dark' ? 'text-white' : 'text-slate-900'
                      }`}>
                        {pillar.title}
                      </h3>
                    </div>
                  </div>

                  <p className={`text-xs sm:text-sm leading-relaxed pt-1 ${
                    theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};


