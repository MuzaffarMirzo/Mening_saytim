import React from 'react';
import { CONTACT_DATA } from '../data/portfolioData';
import { Terminal, ArrowUp, Send, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { theme, t } = useApp();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`border-t pt-12 pb-8 text-xs transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#0a0a0c] border-slate-800/80 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b ${
          theme === 'dark' ? 'border-slate-800/80' : 'border-slate-200'
        }`}>
          {/* Brand */}
          <div className="space-y-2">
            <a href="#hero" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-mono">
                <Terminal className="w-4 h-4" />
              </div>
              <span className={`text-base font-bold tracking-wide ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                Muzaffar <span className="text-cyan-400">Boydadayev</span>
              </span>
            </a>
            <p className={`text-xs max-w-md ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
              {t.footer.description}
            </p>
          </div>

          {/* Quick Contact Links */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <a
              href={`https://t.me/${CONTACT_DATA.telegram.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2.5 rounded-xl border hover:border-cyan-500/50 transition-colors flex items-center gap-1.5 ${
                theme === 'dark' ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-cyan-400' : 'bg-white border-slate-200 text-slate-700 hover:text-cyan-600'
              }`}
            >
              <Send className="w-4 h-4 text-cyan-400" />
              <span>{CONTACT_DATA.telegram}</span>
            </a>

            <a
              href={`tel:${CONTACT_DATA.phone}`}
              className={`p-2.5 rounded-xl border hover:border-cyan-500/50 transition-colors flex items-center gap-1.5 ${
                theme === 'dark' ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-cyan-400' : 'bg-white border-slate-200 text-slate-700 hover:text-cyan-600'
              }`}
            >
              <Phone className="w-4 h-4 text-cyan-400" />
              <span>{CONTACT_DATA.phone}</span>
            </a>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center gap-1.5"
            >
              <span>{t.footer.scrollTop}</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono ${
          theme === 'dark' ? 'text-slate-500' : 'text-slate-500'
        }`}>
          <div>
            © {new Date().getFullYear()} Muzaffar Boydadayev. {t.footer.rights}
          </div>
          <div>
            {t.footer.remoteStatus}
          </div>
        </div>

      </div>
    </footer>
  );
};

