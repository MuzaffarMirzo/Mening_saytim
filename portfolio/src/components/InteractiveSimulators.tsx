import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bot, Wifi, Cpu, Play, Search, Terminal, Sparkles, 
  Lightbulb, Sliders, Activity, CheckCircle2, AlertTriangle, RefreshCw
} from 'lucide-react';

export const InteractiveSimulators: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ai' | 'hardware'>('ai');

  // AI Simulator States
  const [queryInput, setQueryInput] = useState<string>('Najot Ta\'lim va Robbit da mentorlik jarayoni qanday yo\'lga qo\'yilgan?');
  const [aiStep, setAiStep] = useState<number>(0);
  const [aiLog, setAiLog] = useState<string[]>([]);
  const [aiResult, setAiResult] = useState<string | null>(null);

  // Hardware Simulator States
  const [ledStatus, setLedStatus] = useState<boolean>(true);
  const [distanceVal, setDistanceVal] = useState<number>(24); // cm
  const [oledText, setOledText] = useState<string>('MUZAFFAR_IOT_LAB');
  const [buzzerAlert, setBuzzerAlert] = useState<boolean>(false);

  const samplePrompts = [
    'Najot Ta\'lim va Robbit da mentorlik jarayoni qanday yo\'lga qo\'yilgan?',
    'ESP32 mikrokontrolleri va AI agentlarini qanday birlashtirish mumkin?',
    'RAG (Retrieval Augmented Generation) tizimi qanday ishlaydi?'
  ];

  const handleRunAiAgent = () => {
    setAiStep(1);
    setAiLog(['[1/4] Vektor ma\'lumotlar bazasidan (Vector DB) o\'xshash kontekstlar izlanmoqda...']);
    setAiResult(null);

    setTimeout(() => {
      setAiStep(2);
      setAiLog((prev) => [...prev, '[2/4] Topilgan 3 ta hujjat bo\'lagi RAG kontekstiga birlashtirildi (Similarity score: 0.96)']);
    }, 800);

    setTimeout(() => {
      setAiStep(3);
      setAiLog((prev) => [...prev, '[3/4] LLM Prompt Injiniring va baholash mantig\'i ishga tushdi...']);
    }, 1600);

    setTimeout(() => {
      setAiStep(4);
      setAiLog((prev) => [...prev, '[4/4] Muvaffaqiyatli javob tayyorlandi!']);

      if (queryInput.includes('mentorlik')) {
        setAiResult(
          "Muzaffar Boydadayev Najot Ta'lim va Robbit akademiyalarida mentor sifatida o'quvchilarga nazariyadan emas, aynan ishlaydigan loyihalardan ta'lim beradi. 200+ dan ortiq o'quvchilar Python, Django, AI agentlar hamda robototexnika yo'nalishlarida real amaliyot o'tagan."
        );
      } else if (queryInput.includes('ESP32') || queryInput.includes('birlashtirish')) {
        setAiResult(
          "ESP32 mikrokontrolleri sensorlar (harorat, masofa) orqali atrof-muhit ma'lumotlarini to'playdi va Wi-Fi orqali Python/Django backend API-ga yuboradi. Backend esa AI model (RAG/LLM) orqali ma'lumotni tahlil qilib, masofaviy xulosalarni qaytaradi."
        );
      } else {
        setAiResult(
          "RAG (Retrieval Augmented Generation) — bu tahliliy ma'lumotlar va hujjatlarni Vector DB (Embedding) da saqlab, foydalanuvchi so'roviga eng mos ma'lumotlarni LLM modeliga taqdim etish va 100% aniq javob olish texnologiyasidir."
        );
      }
    }, 2400);
  };

  const handleDistanceChange = (val: number) => {
    setDistanceVal(val);
    if (val < 15) {
      setBuzzerAlert(true);
      setOledText('WARNING: TOO CLOSE!');
    } else {
      setBuzzerAlert(false);
      setOledText(`DIST: ${val}cm | LED:${ledStatus ? 'ON' : 'OFF'}`);
    }
  };

  const handleToggleLed = () => {
    const nextState = !ledStatus;
    setLedStatus(nextState);
    setOledText(`DIST: ${distanceVal}cm | LED:${nextState ? 'ON' : 'OFF'}`);
  };

  return (
    <section id="simulators" className="py-20 bg-[#0a0a0c] relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Sandbox</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            AI Agent & Hardware Laboratoriya Simulyatori
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Ushbu interaktiv laboratoriyada Muzaffar Boydadayev tomonidan yaratilgan AI Agent va ESP32 Hardware simulyatorlarini jonli sinab ko'rishingiz mumkin.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-8">
          <div className="bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800 flex gap-2">
            <button
              onClick={() => setActiveTab('ai')}
              className={`flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all font-mono ${
                activeTab === 'ai'
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-lg shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Bot className="w-4 h-4" />
              <span>1. AI Agent & RAG Simulator</span>
            </button>

            <button
              onClick={() => setActiveTab('hardware')}
              className={`flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all font-mono ${
                activeTab === 'hardware'
                  ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-lg shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Wifi className="w-4 h-4" />
              <span>2. ESP32 & Hardware IoT Lab</span>
            </button>
          </div>
        </div>

        {/* Tab 1: AI Agent Simulator */}
        {activeTab === 'ai' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Bot className="w-5 h-5 text-cyan-400" />
                  <span>Avtonom AI RAG & Prompt Execution Agent</span>
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Vektor qidiruvi va prompt optimizatsiyasi bilan ishlovchi AI simulyator
                </p>
              </div>
              <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs font-bold rounded-full border border-cyan-500/20 font-mono">
                LIVE DEMO ENGINE
              </span>
            </div>

            {/* Quick Prompts */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                Tayyor so'rovni tanlang:
              </span>
              <div className="flex flex-wrap gap-2">
                {samplePrompts.map((p) => (
                  <button
                    key={p}
                    onClick={() => setQueryInput(p)}
                    className="px-3 py-1.5 text-xs text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-left transition-colors font-mono"
                  >
                    "{p}"
                  </button>
                ))}
              </div>
            </div>

            {/* Input & Run Button */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={queryInput}
                  onChange={(e) => setQueryInput(e.target.value)}
                  placeholder="AI Agentga so'rovingizni kiriting..."
                  className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500/50 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none font-mono"
                />
              </div>
              <button
                onClick={handleRunAiAgent}
                disabled={aiStep > 0 && aiStep < 4}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-black hover:bg-cyan-400 font-bold text-sm rounded-xl disabled:opacity-50 transition-all shrink-0 shadow-lg shadow-cyan-500/10"
              >
                {aiStep > 0 && aiStep < 4 ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Ijro Etilmoqda...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-black" />
                    <span>Agentni Ishga Tushirish</span>
                  </>
                )}
              </button>
            </div>

            {/* Terminal Process Logs */}
            {aiLog.length > 0 && (
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 font-mono text-xs space-y-2">
                <div className="text-slate-500 flex items-center justify-between text-[11px] pb-2 border-b border-slate-800">
                  <span className="flex items-center gap-1.5 text-cyan-400">
                    <Terminal className="w-3.5 h-3.5" />
                    AGENT EXECUTION LOGS
                  </span>
                  <span>STATUS: {aiStep === 4 ? 'COMPLETED' : 'RUNNING...'}</span>
                </div>
                {aiLog.map((log, idx) => (
                  <div key={idx} className="text-slate-300 flex items-start gap-2">
                    <span className="text-cyan-400">&gt;</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            )}

            {/* AI Result Box */}
            {aiResult && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-blue-950/40 border border-cyan-500/30 text-slate-200 text-sm leading-relaxed space-y-2"
              >
                <div className="font-bold text-cyan-300 flex items-center gap-2 text-xs uppercase tracking-wider font-mono">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>AI Agent Xulosasi:</span>
                </div>
                <p>{aiResult}</p>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Tab 2: Hardware IoT Lab Simulator */}
        {activeTab === 'hardware' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-8 shadow-2xl"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Wifi className="w-5 h-5 text-cyan-400" />
                  <span>ESP32 & Arduino Hardware Virtuallashuv Doskasi</span>
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Sensorlar, OLED ekran va ijrochi mexanizmlarni masofaviy simulyatsiya qilish
                </p>
              </div>
              <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs font-bold rounded-full border border-cyan-500/20 font-mono">
                HARDWARE LAB
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Virtual Microcontroller Board UI */}
              <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-300 font-bold">
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    <span>BOARD: ESP32-WROOM-32</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    <span className="text-[11px] text-cyan-400 font-semibold">WI-FI CONNECTED</span>
                  </div>
                </div>

                {/* Virtual OLED Display Screen */}
                <div className="bg-slate-950 border-2 border-slate-700 rounded-xl p-4 font-mono text-center space-y-1 shadow-inner">
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest">0.96" OLED DISPLAY (I2C 0x3C)</div>
                  <div className={`text-base font-extrabold tracking-wider ${buzzerAlert ? 'text-red-400 animate-pulse' : 'text-cyan-300'}`}>
                    {oledText}
                  </div>
                </div>

                {/* Status Indicators */}
                <div className="grid grid-cols-2 gap-4">
                  
                  {/* LED Indicator */}
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-slate-300 font-mono">GPIO 2 (RGB LED)</div>
                      <div className="text-[11px] text-slate-500 font-mono">Holat: {ledStatus ? 'YONIQ' : 'O\'CHIQ'}</div>
                    </div>
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                      ledStatus
                        ? 'bg-cyan-400 border-cyan-300 shadow-lg shadow-cyan-500/50 text-slate-950'
                        : 'bg-slate-800 border-slate-700 text-slate-600'
                    }`}>
                      <Lightbulb className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Buzzer Alert */}
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-slate-300 font-mono">Buzzer Alarm</div>
                      <div className="text-[11px] text-slate-500 font-mono">{buzzerAlert ? 'DIQQAT!' : 'NORMAL'}</div>
                    </div>
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                      buzzerAlert
                        ? 'bg-red-500 border-red-300 shadow-lg shadow-red-500/50 text-white animate-bounce'
                        : 'bg-slate-800 border-slate-700 text-slate-600'
                    }`}>
                      {buzzerAlert ? <AlertTriangle className="w-4 h-4" /> : <Activity className="w-4 h-4" />}
                    </div>
                  </div>

                </div>
              </div>

              {/* Hardware Controls Panel */}
              <div className="lg:col-span-5 space-y-6 bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
                <h4 className="font-bold text-white text-sm flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  <span>Hardware Boshqaruv Paneli</span>
                </h4>

                {/* Distance Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-medium">Ultratovush Masofa Sensori (HC-SR04):</span>
                    <span className="font-bold text-cyan-400 font-mono">{distanceVal} cm</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    value={distanceVal}
                    onChange={(e) => handleDistanceChange(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                  <p className="text-[11px] text-slate-500">
                    * Slayderni 15 sm dan pastga tushiring, buzzer signal beradi.
                  </p>
                </div>

                {/* LED Button Toggle */}
                <div className="pt-2">
                  <button
                    onClick={handleToggleLed}
                    className={`w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all font-mono ${
                      ledStatus
                        ? 'bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30'
                        : 'bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30'
                    }`}
                  >
                    <Lightbulb className="w-4 h-4" />
                    <span>{ledStatus ? 'LED chiroqni o\'chirish (GPIO 2 LOW)' : 'LED chiroqni yoqish (GPIO 2 HIGH)'}</span>
                  </button>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 leading-snug">
                  Muzaffar Boydadayev Robbit va ta'lim laboratoriyalarida xuddi shunday amaliy mikrokontrollerlar orqali o'quvchilarga sensorli boshqaruv va algoritmlarni o'rgatadi.
                </div>
              </div>

            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
};
