import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';
import { FolderGit2, Sparkles, ArrowUpRight, Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ProjectsSection: React.FC = () => {
  const { theme, t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: t.projects.filterAll },
    { id: 'ai', label: t.projects.filterAi },
    { id: 'backend', label: t.projects.filterBackend },
    { id: 'hardware', label: t.projects.filterHardware },
    { id: 'design', label: t.projects.filterDesign },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className={`py-20 relative border-t transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#0a0a0c] border-slate-800/60' : 'bg-slate-100/60 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold font-mono uppercase tracking-widest ${
            theme === 'dark' ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' : 'bg-cyan-100 border-cyan-200 text-cyan-800'
          }`}>
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>{t.projects.tag}</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-slate-900'
          }`}>
            {t.projects.title}
          </h2>
          <p className={`text-sm sm:text-base ${
            theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
          }`}>
            {t.projects.subtitle}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all font-mono ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-lg shadow-cyan-500/20 scale-105'
                  : theme === 'dark'
                    ? 'bg-slate-900/90 text-slate-400 hover:text-slate-200 border border-slate-800'
                    : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 shadow-sm'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className={`border hover:border-cyan-500/40 rounded-3xl p-6 space-y-5 flex flex-col justify-between shadow-xl hover:shadow-2xl transition-all group ${
                  theme === 'dark'
                    ? 'bg-slate-900/50 border-slate-800 hover:shadow-cyan-950/30'
                    : 'bg-white border-slate-200 hover:shadow-slate-200'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs font-bold font-mono rounded-lg uppercase tracking-wider">
                      {project.category}
                    </span>
                    {project.metrics && (
                      <span className="text-[11px] font-bold font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/20">
                        {project.metrics}
                      </span>
                    )}
                  </div>

                  <h3 className={`text-lg font-bold group-hover:text-cyan-400 transition-colors ${
                    theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}>
                    {project.title}
                  </h3>

                  <p className={`text-xs sm:text-sm leading-relaxed ${
                    theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    {project.description}
                  </p>
                </div>

                <div className={`space-y-4 pt-3 border-t ${theme === 'dark' ? 'border-slate-800/80' : 'border-slate-200'}`}>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2 py-0.5 text-[11px] font-mono font-medium rounded border ${
                          theme === 'dark'
                            ? 'text-cyan-400/90 bg-slate-950 border-slate-800'
                            : 'text-cyan-800 bg-cyan-50 border-cyan-200'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Modal Trigger */}
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold font-mono uppercase tracking-wider border rounded-xl transition-all ${
                      theme === 'dark'
                        ? 'text-slate-200 bg-slate-950 hover:bg-slate-800 border-slate-800 group-hover:border-cyan-500/40'
                        : 'text-slate-800 bg-slate-100 hover:bg-slate-200 border-slate-200 group-hover:border-cyan-400'
                    }`}
                  >
                    <span>{t.projects.detailsBtn}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Detail Modal */}
        <AnimatePresence>
          {activeModalProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`border rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-6 shadow-2xl relative overflow-hidden ${
                  theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className={`flex items-start justify-between gap-4 pb-4 border-b ${
                  theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
                }`}>
                  <div>
                    <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs font-bold font-mono rounded-lg uppercase">
                      {activeModalProject.category}
                    </span>
                    <h3 className={`text-xl sm:text-2xl font-bold mt-2 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                      {activeModalProject.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setActiveModalProject(null)}
                    className={`p-2 rounded-xl font-mono transition-colors ${
                      theme === 'dark' ? 'text-slate-400 hover:text-white bg-slate-800' : 'text-slate-600 hover:text-slate-900 bg-slate-100'
                    }`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-bold font-mono text-cyan-400 uppercase tracking-wider mb-1">
                      {t.projects.modalDescTitle}
                    </h4>
                    <p className={`text-sm leading-relaxed ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                      {activeModalProject.longDescription}
                    </p>
                  </div>

                  {activeModalProject.metrics && (
                    <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-xs text-cyan-400 font-bold font-mono flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>{t.projects.modalResultTitle} {activeModalProject.metrics}</span>
                    </div>
                  )}

                  <div>
                    <h4 className={`text-xs font-bold font-mono uppercase tracking-wider mb-2 ${
                      theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                      {t.projects.modalStackTitle}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeModalProject.tags.map((t) => (
                        <span key={t} className={`px-3 py-1 text-xs font-bold font-mono border rounded-lg ${
                          theme === 'dark' ? 'bg-slate-950 text-cyan-400 border-slate-800' : 'bg-slate-100 text-cyan-800 border-slate-200'
                        }`}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={`pt-4 border-t flex justify-end ${theme === 'dark' ? 'border-slate-800' : 'border-slate-200'}`}>
                  <button
                    onClick={() => setActiveModalProject(null)}
                    className="px-5 py-2.5 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold font-mono text-xs uppercase tracking-wider rounded-xl hover:opacity-90 transition-opacity"
                  >
                    {t.projects.modalClose}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

