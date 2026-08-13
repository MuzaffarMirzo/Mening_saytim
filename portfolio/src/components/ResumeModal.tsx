import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO, CONTACT_DATA, EXPERIENCE_DATA, VALUE_PILLARS, SKILLS_DATA } from '../data/portfolioData';
import { FileText, Download, Copy, Check, X, Phone, Mail, Send, Linkedin, MapPin, GraduationCap, Award, Briefcase, Terminal } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const triggerConfetti = () => {
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 }
    });
  };

  const handleCopyResumeText = () => {
    const resumeContent = `
MUZAFFAR BOYDADAYEV
AI ENGINEER · IT MENTOR · IOT & ROBOTICS SPECIALIST

ALOQA MALUMOTLARI:
- Tel: ${CONTACT_DATA.phone}
- Email: ${CONTACT_DATA.email}
- Telegram: ${CONTACT_DATA.telegram}
- LinkedIn: ${CONTACT_DATA.linkedin}
- Hudud: ${CONTACT_DATA.location}

O'ZIM HAQIMDA:
${PERSONAL_INFO.bio}

TA'LIM:
- ${PERSONAL_INFO.education}

TIL BILISH DARAJASI:
- O'zbek tili: Mukammal
- Rus tili: B2
- Ingliz tili: A2 (Jarayonda)

TEXNIK KO'NIKMALAR:
- Software & AI: Python, Django, REST API, AI Agentlar, RAG Tizimlari, LLM, Prompt Engineering, Machine Learning
- Hardware & IoT: Arduino, ESP32, C++, LEGO Spike, EV3, Wedo 2.0, Makerzoid, Video Kuzatuv
- Design & Tools: Figma, FigJam, Canva

ISH TAJRIBASI:
1. IT Mentor — Najot Ta'lim (2024 — 2026)
   - Python, Django va AI yo'nalishlarida guruhlarga dars berish
   - O'quv dasturi va amaliy topshiriqlar tayyorlash
   - O'quvchilarni bitiruv loyihalari va portfolio yig'ishda yo'naltirish

2. IT Mentor — Robbit Akademiyasi (2024 — 2026)
   - Dasturlash, robototexnika va mikrokontrollerlar bo'yicha amaliy mashg'ulotlar
   - Yosh o'quvchilar bilan ishlash va guruh boshqaruvi
    `.trim();

    navigator.clipboard.writeText(resumeContent);
    setCopied(true);
    triggerConfetti();
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    triggerConfetti();
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-[#0a0a0c] border border-slate-800 rounded-3xl max-w-4xl w-full my-auto shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Top Action Bar */}
          <div className="p-4 sm:p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm sm:text-base">
                  Muzaffar Boydadayev — Rasmiy Rezüme (CV)
                </h3>
                <p className="text-[11px] font-mono text-slate-400">
                  AI Engineer & IT Mentor Portfoliosiga biriktirilgan
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono">
              <button
                onClick={handleCopyResumeText}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold border border-slate-700 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-cyan-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
                <span>{copied ? 'Nusxalandi!' : 'Nusxalash'}</span>
              </button>

              <button
                onClick={handlePrint}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-white text-black rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-cyan-400 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-black" />
                <span>Chop Etish / PDF</span>
              </button>

              <button
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-800 rounded-xl transition-colors font-mono"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Document View */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-8 bg-[#0a0a0c] text-slate-200 font-sans printable-resume">
            
            {/* Header / Basic Info */}
            <div className="flex flex-col sm:flex-row justify-between gap-6 pb-6 border-b border-slate-800">
              <div className="space-y-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Muzaffar Boydadayev
                </h1>
                <div className="text-sm font-bold font-mono text-cyan-400">
                  AI ENGINEER · IT MENTOR · IOT & ROBOTICS SPECIALIST
                </div>
                <p className="text-xs text-slate-400 max-w-xl leading-relaxed">
                  {PERSONAL_INFO.bio}
                </p>
              </div>

              <div className="space-y-2 text-xs font-mono text-slate-300 shrink-0 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{CONTACT_DATA.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{CONTACT_DATA.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Send className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{CONTACT_DATA.telegram}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Linkedin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{CONTACT_DATA.linkedin}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{CONTACT_DATA.location}</span>
                </div>
              </div>
            </div>

            {/* Technical Skills Overview */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                <span>Texnik Ko'nikmalar & Vositalar</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                  <div className="font-bold text-white mb-1 font-mono">AI & Backend</div>
                  <div className="text-slate-400">Python, Django, REST API, AI Agentlar, RAG, LLM, Prompt Eng.</div>
                </div>
                <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                  <div className="font-bold text-white mb-1 font-mono">Hardware & Robotics</div>
                  <div className="text-slate-400">Arduino, ESP32, C++, LEGO Spike, EV3, Wedo 2.0, Makerzoid</div>
                </div>
                <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                  <div className="font-bold text-white mb-1 font-mono">Dizayn & Workflow</div>
                  <div className="text-slate-400">Figma, FigJam, Canva, Claude, Cursor, Codex, Copilot</div>
                </div>
              </div>
            </div>

            {/* Work Experience */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                <span>Ish va Mentorlik Tajribasi (2024 — 2026)</span>
              </h4>

              {EXPERIENCE_DATA.map((exp) => (
                <div key={exp.id} className="p-5 bg-slate-900/50 rounded-2xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-white text-sm">{exp.role} — <span className="text-cyan-400">{exp.company}</span></div>
                    <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">{exp.period}</span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                    {exp.description.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Value Pillars */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <Award className="w-4 h-4" />
                <span>Auditoriyaga Beriladigan Qiymat</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {VALUE_PILLARS.map((vp) => (
                  <div key={vp.title} className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                    <div className="font-bold text-white">{vp.title}</div>
                    <div className="text-slate-400 mt-0.5">{vp.description}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Languages */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800 text-xs">
              <div>
                <div className="font-bold font-mono text-cyan-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4" />
                  <span>Ta'lim</span>
                </div>
                <div className="text-white font-semibold">{PERSONAL_INFO.education}</div>
                <div className="text-slate-400">Muhandislik yo'nalishi</div>
              </div>

              <div>
                <div className="font-bold font-mono text-cyan-400 uppercase tracking-wider mb-1">
                  Tillar
                </div>
                <div className="text-slate-300 font-mono">
                  O'zbek tili (Mukammal) · Rus tili (B2) · Ingliz tili (A2)
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
