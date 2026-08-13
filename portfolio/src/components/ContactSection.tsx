import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { CONTACT_DATA } from '../data/portfolioData';
import { Phone, Mail, Send, MapPin, MessageSquare, CheckCircle2, Sparkles, Copy, Check, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ContactSection: React.FC = () => {
  const { theme, t } = useApp();
  const [formData, setFormData] = useState({ name: '', phoneOrTelegram: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    confetti({ particleCount: 50, spread: 50, origin: { y: 0.8 } });
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <section id="contact" className={`py-20 relative border-t transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#0a0a0c] border-slate-800/60' : 'bg-slate-100/60 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold font-mono uppercase tracking-widest ${
            theme === 'dark' ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' : 'bg-cyan-100 border-cyan-200 text-cyan-800'
          }`}>
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{t.contact.tag}</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-slate-900'
          }`}>
            {t.contact.title}
          </h2>
          <p className={`text-sm sm:text-base ${
            theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
          }`}>
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Contact Details Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Telegram Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`border rounded-3xl p-5 shadow-xl flex items-center justify-between group hover:border-cyan-400 transition-all ${
                theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Send className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold font-mono text-slate-400 uppercase tracking-wider">Telegram</div>
                  <div className={`font-bold font-mono text-sm sm:text-base ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                    {CONTACT_DATA.telegram}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy(CONTACT_DATA.telegram, 'telegram')}
                  className={`p-2 rounded-xl border text-xs flex items-center gap-1 font-mono ${
                    theme === 'dark' ? 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                  }`}
                  title="Nusxalash"
                >
                  {copiedField === 'telegram' ? <Check className="w-3.5 h-3.5 text-cyan-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <a
                  href={`https://t.me/${CONTACT_DATA.telegram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold font-mono text-xs uppercase tracking-wider rounded-xl hover:opacity-90 transition-opacity"
                >
                  {t.contact.telegramBtn}
                </a>
              </div>
            </motion.div>

            {/* Phone Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`border rounded-3xl p-5 shadow-xl flex items-center justify-between group hover:border-cyan-500/40 transition-all ${
                theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold font-mono text-slate-400 uppercase tracking-wider">{t.contact.phoneLabel}</div>
                  <div className={`font-bold font-mono text-sm sm:text-base ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                    {CONTACT_DATA.phone}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy(CONTACT_DATA.phone, 'phone')}
                  className={`p-2 rounded-xl border text-xs font-mono ${
                    theme === 'dark' ? 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                  }`}
                >
                  {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-cyan-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <a
                  href={`tel:${CONTACT_DATA.phone}`}
                  className={`px-3.5 py-2 font-bold font-mono text-xs rounded-xl border transition-colors ${
                    theme === 'dark' ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700' : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                  }`}
                >
                  {t.contact.callBtn}
                </a>
              </div>
            </motion.div>

            {/* Email Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className={`border rounded-3xl p-5 shadow-xl flex items-center justify-between group hover:border-cyan-500/40 transition-all ${
                theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold font-mono text-slate-400 uppercase tracking-wider">{t.contact.emailLabel}</div>
                  <div className={`font-bold font-mono text-xs sm:text-sm ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                    {CONTACT_DATA.email}
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleCopy(CONTACT_DATA.email, 'email')}
                className={`p-2 rounded-xl border text-xs font-mono ${
                  theme === 'dark' ? 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                }`}
              >
                {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-cyan-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </motion.div>

            {/* Global Availability Card */}
            <div className={`p-5 border rounded-3xl text-xs space-y-1 ${
              theme === 'dark' ? 'bg-slate-900/50 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-600'
            }`}>
              <div className={`flex items-center gap-2 font-bold font-mono ${theme === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>
                <Globe className="w-4 h-4 text-cyan-400" />
                <span>{t.contact.availabilityTitle}</span>
              </div>
              <p className="pl-6">
                {t.contact.availabilityDesc}
              </p>
            </div>

          </div>

          {/* Right Message Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`lg:col-span-7 border rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl ${
              theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div className="space-y-1">
              <h3 className={`text-xl font-bold flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <span>{t.contact.formTitle}</span>
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                {t.contact.formSubtitle}
              </p>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-center space-y-4"
              >
                <div className="w-12 h-12 bg-cyan-500/20 text-cyan-400 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{t.contact.successTitle}</h4>
                <p className={`text-xs sm:text-sm max-w-md mx-auto ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                  {t.contact.successDesc}
                </p>
                <a
                  href={`https://t.me/${CONTACT_DATA.telegram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold font-mono text-xs uppercase tracking-wider rounded-xl hover:opacity-90 transition-opacity"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.contact.telegramBtn}</span>
                </a>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-xs font-bold font-mono mb-1 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                      {t.contact.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t.contact.namePlaceholder}
                      className={`w-full border focus:border-cyan-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none font-mono ${
                        theme === 'dark'
                          ? 'bg-slate-900 border-slate-800 text-white'
                          : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-bold font-mono mb-1 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                      {t.contact.contactLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.phoneOrTelegram}
                      onChange={(e) => setFormData({ ...formData, phoneOrTelegram: e.target.value })}
                      placeholder={t.contact.contactPlaceholder}
                      className={`w-full border focus:border-cyan-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none font-mono ${
                        theme === 'dark'
                          ? 'bg-slate-900 border-slate-800 text-white'
                          : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-bold font-mono mb-1 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t.contact.messagePlaceholder}
                    className={`w-full border focus:border-cyan-500 rounded-xl p-4 text-sm focus:outline-none resize-none font-mono ${
                      theme === 'dark'
                        ? 'bg-slate-900 border-slate-800 text-white'
                        : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-extrabold font-mono text-xs uppercase tracking-wider rounded-xl hover:opacity-95 shadow-lg shadow-cyan-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-black" />
                  <span>{t.contact.sendBtn}</span>
                </button>
              </form>
            )}

          </motion.div>

        </div>
      </div>
    </section>
  );
};

