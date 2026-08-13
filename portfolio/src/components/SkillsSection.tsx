import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SKILLS_DATA } from '../data/portfolioData';
import { Skill } from '../types';
import { 
  Bot, Database, Cpu, Brain, Network, Image, 
  Code2, Server, Webhook, HardDrive, Zap, 
  CircuitBoard, Wifi, Binary, Boxes, ToyBrick, Camera, 
  Figma, Layout, Palette, Layers, CheckCircle2, Sparkles
} from 'lucide-react';

const ICON_MAP: Record<string, React.ElementType> = {
  Bot, Database, Cpu, Brain, Network, Image,
  Code2, Server, Webhook, HardDrive, Zap,
  CircuitBoard, Wifi, Binary, Boxes, ToyBrick, Camera,
  Figma, Layout, Palette
};

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Barcha Ko\'nikmalar' },
    { id: 'ai', label: 'AI & Sun\'iy Intelekt' },
    { id: 'backend', label: 'Backend & Web' },
    { id: 'hardware', label: 'Hardware & IoT' },
    { id: 'design', label: 'Dizayn & Asboblar' },
  ];

  const filteredSkills = activeCategory === 'all'
    ? SKILLS_DATA
    : SKILLS_DATA.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-20 bg-[#0a0a0c] relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5" />
            <span>Texnik Arsenali & Bilimlar</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Texnik Ko'nikmalar Matrixi
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Dasturlash, AI agentlar, mikrokontrollerlar hamda dizayn vositalari bo'yicha chuqurlashtirilgan bilimlar to'plami.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all font-mono ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-lg shadow-cyan-500/20 scale-105'
                  : 'bg-slate-900/90 text-slate-400 hover:text-slate-200 border border-slate-800 hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredSkills.map((skill) => {
              const IconComp = ICON_MAP[skill.iconName] || Code2;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={skill.name}
                  className="bg-slate-900/50 border border-slate-800 hover:border-cyan-500/40 rounded-3xl p-6 space-y-4 hover:shadow-xl hover:shadow-cyan-950/30 transition-all group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-slate-800/90 border border-slate-700/80 group-hover:border-cyan-500/50 flex items-center justify-center text-cyan-400 transition-colors">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-base group-hover:text-cyan-300 transition-colors">
                          {skill.name}
                        </h3>
                        <span className="text-[11px] text-slate-400 font-mono capitalize">
                          {skill.category === 'ai' && 'AI & Machine Learning'}
                          {skill.category === 'backend' && 'Backend & Web'}
                          {skill.category === 'hardware' && 'Hardware & Robotics'}
                          {skill.category === 'design' && 'Dizayn & Prototyping'}
                        </span>
                      </div>
                    </div>

                    <span className="text-xs font-bold text-cyan-400 px-2.5 py-1 bg-cyan-500/10 rounded-lg border border-cyan-500/20 font-mono">
                      {skill.level}%
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed min-h-[36px]">
                    {skill.description}
                  </p>

                  {/* Progress Bar */}
                  <div className="space-y-1">
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-500 rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
