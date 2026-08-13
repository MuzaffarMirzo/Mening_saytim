import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn, Sparkles, ExternalLink } from 'lucide-react';

interface ImageModalProps {
  isOpen: boolean;
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  onClose: () => void;
}

export const ImageModal: React.FC<ImageModalProps> = ({
  isOpen,
  src,
  alt,
  title = 'Rasm Ko\'rinishi',
  subtitle = 'Muzaffar Boydadayev AI & Hardware Portfoliosi',
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
        {/* Backdrop click to close */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 cursor-pointer"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative max-w-5xl w-full bg-[#0d0e12] border border-cyan-500/30 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[92vh]"
        >
          {/* Top Bar */}
          <div className="p-4 sm:p-5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-white tracking-wide">
                  {title}
                </h3>
                <p className="text-[11px] font-mono text-slate-400">
                  {subtitle}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-800 rounded-xl transition-colors font-mono"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Image View Area */}
          <div className="p-4 sm:p-6 overflow-hidden flex items-center justify-center bg-slate-950/80 relative">
            <img
              src={src}
              alt={alt}
              className="max-h-[70vh] w-auto max-w-full object-contain rounded-2xl border border-slate-800 shadow-2xl"
            />
          </div>

          {/* Footer Info */}
          <div className="p-4 bg-slate-900/80 border-t border-slate-800 text-xs font-mono text-slate-400 flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span>HD Visual Asset · Muzaffar Boydadayev Lab</span>
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-white text-black hover:bg-cyan-400 font-bold uppercase tracking-wider rounded-xl transition-colors"
            >
              Yopish
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
