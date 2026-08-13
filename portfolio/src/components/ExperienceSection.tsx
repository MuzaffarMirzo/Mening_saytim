import React from 'react';
import { motion } from 'motion/react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ExperienceSection: React.FC = () => {
  const { theme, t } = useApp();

  return (
    <section id="experience" className={`py-20 relative border-t transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#0a0a0c] border-slate-800/60' : 'bg-slate-50 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold font-mono uppercase tracking-widest ${
            theme === 'dark' ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' : 'bg-cyan-100 border-cyan-200 text-cyan-800'
          }`}>
            <Briefcase className="w-3.5 h-3.5" />
            <span>{t.experience.tag}</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-slate-900'
          }`}>
            {t.experience.title}
          </h2>
          <p className={`text-sm sm:text-base ${
            theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
          }`}>
            {t.experience.subtitle}
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {EXPERIENCE_DATA.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className={`relative border hover:border-cyan-500/40 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl transition-all group ${
                theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              {/* Badge & Period Header */}
              <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b ${
                theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
              }`}>
                <div>
                  <span className="inline-block px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs font-bold font-mono rounded-lg mb-2">
                    {exp.type}
                  </span>
                  <h3 className={`text-xl sm:text-2xl font-bold group-hover:text-cyan-400 transition-colors ${
                    theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}>
                    {exp.role}
                  </h3>
                  <div className="text-base font-semibold text-cyan-400 mt-0.5">
                    {exp.company}
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-1 text-xs text-slate-400">
                  <div className={`flex items-center gap-1.5 font-bold font-mono px-3 py-1.5 rounded-xl border ${
                    theme === 'dark' ? 'text-slate-200 bg-slate-800/80 border-slate-700/60' : 'text-slate-800 bg-slate-100 border-slate-200'
                  }`}>
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-400">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Description Bullets */}
              <ul className={`space-y-3 text-sm leading-relaxed ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
              }`}>
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Skills Tags */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <span className={`text-xs font-bold font-mono uppercase mr-1 ${
                  theme === 'dark' ? 'text-slate-500' : 'text-slate-600'
                }`}>
                  {t.experience.skillsHeader}:
                </span>
                {exp.skillsUsed.map((sk) => (
                  <span
                    key={sk}
                    className={`px-2.5 py-1 text-xs font-mono rounded-lg border ${
                      theme === 'dark'
                        ? 'bg-slate-950 text-cyan-400/90 border-slate-800'
                        : 'bg-slate-100 text-cyan-800 border-slate-200'
                    }`}
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

