import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, FileText, Send, Terminal, Sun, Moon, Globe, ChevronDown } from 'lucide-react';
import { CONTACT_DATA } from '../data/portfolioData';
import { useApp } from '../context/AppContext';
import { Language } from '../data/translations';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const { theme, toggleTheme, language, setLanguage, t } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.about, href: '#about' },
    { name: t.nav.skills, href: '#skills' },
    { name: t.nav.projects, href: '#projects' },
    { name: t.nav.experience, href: '#experience' },
    { name: t.nav.simulators, href: '#simulators' },
    { name: t.nav.contact, href: '#contact' },
  ];

  const languagesList: { code: Language; label: string; flag: string }[] = [
    { code: 'uz', label: "O'zbek", flag: '🇺🇿' },
    { code: 'ru', label: 'Русский', flag: '🇷🇺' },
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'uz_cyrl', label: 'Ўзбек', flag: '🇺🇿' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? theme === 'dark'
            ? 'bg-[#0a0a0c]/85 backdrop-blur-lg border-b border-cyan-500/15 shadow-lg shadow-cyan-950/20 py-3'
            : 'bg-white/90 backdrop-blur-lg border-b border-slate-200 shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 p-[1px] shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            <div className={`w-full h-full rounded-[11px] flex items-center justify-center ${theme === 'dark' ? 'bg-[#0a0a0c]' : 'bg-white'}`}>
              <Terminal className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <span className={`text-lg font-bold tracking-tight flex items-center gap-1 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
              Muzaffar
              <span className="text-cyan-400">.</span>
            </span>
            <div className={`flex items-center gap-1.5 text-[11px] font-mono ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span>AI Engineer & Mentor</span>
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className={`hidden lg:flex items-center gap-1 p-1.5 rounded-full border backdrop-blur-md ${
          theme === 'dark' ? 'bg-slate-900/70 border-slate-800/90' : 'bg-slate-100/80 border-slate-200'
        }`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full transition-all ${
                theme === 'dark'
                  ? 'text-slate-300 hover:text-cyan-400 hover:bg-slate-800/70'
                  : 'text-slate-700 hover:text-cyan-600 hover:bg-slate-200/80'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Action Controls: Lang Switcher + Theme Switcher + Resume & Telegram */}
        <div className="hidden md:flex items-center gap-2.5">
          {/* Language Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-bold rounded-xl border transition-all ${
                theme === 'dark'
                  ? 'bg-slate-900/90 text-slate-200 border-slate-800 hover:border-cyan-500/40'
                  : 'bg-slate-100 text-slate-800 border-slate-200 hover:border-cyan-500/40'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>{languagesList.find(l => l.code === language)?.flag}</span>
              <span className="uppercase">{language}</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${langDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {langDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`absolute right-0 mt-2 w-36 rounded-2xl border shadow-xl p-1 z-50 ${
                    theme === 'dark'
                      ? 'bg-slate-900 border-slate-800 text-slate-200'
                      : 'bg-white border-slate-200 text-slate-800'
                  }`}
                >
                  {languagesList.map((item) => (
                    <button
                      key={item.code}
                      onClick={() => {
                        setLanguage(item.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 text-xs font-mono rounded-xl transition-all ${
                        language === item.code
                          ? 'bg-cyan-500/20 text-cyan-400 font-bold'
                          : theme === 'dark' ? 'hover:bg-slate-800' : 'hover:bg-slate-100'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{item.flag}</span>
                        <span>{item.label}</span>
                      </span>
                      {language === item.code && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-xl border transition-all ${
              theme === 'dark'
                ? 'bg-slate-900/90 text-amber-400 border-slate-800 hover:bg-slate-800'
                : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
            }`}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Resume Modal Opener */}
          <button
            onClick={onOpenResume}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-xl border transition-all shadow-sm ${
              theme === 'dark'
                ? 'bg-slate-900/90 text-slate-200 border-slate-700/80 hover:border-cyan-500/50 hover:bg-slate-800'
                : 'bg-white text-slate-800 border-slate-300 hover:border-cyan-500/50 hover:bg-slate-50'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-cyan-400" />
            <span>{t.nav.resumeBtn}</span>
          </button>

          {/* Telegram link */}
          <a
            href={`https://t.me/${CONTACT_DATA.telegram.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 hover:opacity-95 rounded-xl transition-all shadow-md shadow-cyan-500/20 active:scale-95"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Telegram</span>
          </a>
        </div>

        {/* Mobile Menu Toggle & Actions */}
        <div className="flex md:hidden items-center gap-1.5">
          {/* Lang Switcher Mobile */}
          <button
            onClick={() => {
              const langs: Language[] = ['uz', 'ru', 'en', 'uz_cyrl'];
              const idx = langs.indexOf(language);
              setLanguage(langs[(idx + 1) % langs.length]);
            }}
            className={`px-2.5 py-1.5 text-xs font-mono font-bold rounded-lg border ${
              theme === 'dark' ? 'bg-slate-900 text-cyan-400 border-slate-800' : 'bg-slate-100 text-cyan-600 border-slate-200'
            }`}
          >
            {languagesList.find(l => l.code === language)?.flag} {language.toUpperCase()}
          </button>

          {/* Theme Toggle Mobile */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg border ${
              theme === 'dark' ? 'bg-slate-900 text-amber-400 border-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200'
            }`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-xl border ${
              theme === 'dark' ? 'bg-slate-900/90 text-slate-300 border-slate-800' : 'bg-slate-100 text-slate-800 border-slate-200'
            }`}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden border-b px-4 pt-3 pb-6 space-y-3 ${
              theme === 'dark' ? 'bg-slate-950/95 border-slate-800' : 'bg-white/95 border-slate-200 shadow-lg'
            }`}
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                    theme === 'dark' ? 'text-slate-300 hover:text-cyan-400 hover:bg-slate-900' : 'text-slate-800 hover:text-cyan-600 hover:bg-slate-100'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold rounded-xl border ${
                  theme === 'dark' ? 'bg-slate-900 text-slate-200 border-slate-800' : 'bg-slate-100 text-slate-800 border-slate-300'
                }`}
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>{t.nav.resumeBtn}</span>
              </button>

              <a
                href={`https://t.me/${CONTACT_DATA.telegram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 rounded-xl shadow-md"
              >
                <Send className="w-4 h-4" />
                <span>Telegram</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

