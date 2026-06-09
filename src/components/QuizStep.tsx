import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Question } from '../types';
import { ArrowLeft, Check, Sparkles } from 'lucide-react';

interface QuizStepProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  onAnswer: (id: 'A' | 'B' | 'C') => void;
  onBack: () => void;
}

export default function QuizStep({
  question,
  currentIndex,
  totalQuestions,
  onAnswer,
  onBack
}: QuizStepProps) {
  const [selectedId, setSelectedId] = useState<'A' | 'B' | 'C' | null>(null);

  // Reset selected ID when question changes
  useEffect(() => {
    setSelectedId(null);
  }, [question.id]);

  const progressPercent = Math.round(((currentIndex) / totalQuestions) * 100);

  const handleNext = () => {
    if (selectedId) {
      onAnswer(selectedId);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center justify-center text-center px-4">
      
      {/* Top Header Controls */}
      <div className="w-full flex items-center justify-between mb-6">
        {currentIndex > 0 ? (
          <button
            onClick={onBack}
            className="p-2 -ml-2 text-zinc-400 hover:text-white transition-colors flex items-center gap-1 text-xs font-mono uppercase"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar</span>
          </button>
        ) : (
          <div className="w-10 h-1" />
        )}

        <div className="text-[10px] font-mono text-zinc-400 tracking-wider uppercase bg-blue-950/40 px-2.5 py-1 rounded border border-blue-900/30 animate-pulse">
          DevEstável 2026
        </div>
      </div>

      {/* Progress container aligned with Screenshot 2 */}
      <div className="w-full max-w-md mx-auto mb-8 space-y-2">
        <div className="w-full h-1 bg-zinc-900/60 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]"
            initial={{ width: `${(currentIndex / totalQuestions) * 100}%` }}
            animate={{ width: `${((currentIndex) / totalQuestions) * 100}%` }}
            transition={{ duration: 0.35 }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-widest px-1">
          <span>Risco de CLT</span>
          <span>Fase {currentIndex + 1} de {totalQuestions} ({progressPercent}%)</span>
        </div>
      </div>

      {/* Animate Entry for Each Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="w-full space-y-8"
        >
          {/* Question Text Centered as seen in snapshot 2 */}
          <h2 className="text-2xl sm:text-3xl font-display font-medium text-white tracking-tight leading-tight max-w-lg mx-auto">
            {question.text}
          </h2>

          {/* Options Grid (Vertical option blocks with circles) */}
          <div className="w-full space-y-3 max-w-lg mx-auto">
            {question.options.map((option) => {
               const isSelected = selectedId === option.id;
               return (
                 <button
                   key={option.id}
                   onClick={() => setSelectedId(option.id)}
                   className={`w-full text-left relative bg-black hover:bg-zinc-950 border ${
                     isSelected ? 'border-blue-500 bg-zinc-950/40 text-white' : 'border-zinc-800 text-zinc-200'
                   } rounded-xl p-4 sm:p-5 transition-all duration-150 cursor-pointer focus:outline-none flex items-center justify-between gap-4`}
                 >
                   <p className="text-sm sm:text-base font-sans font-normal leading-relaxed">
                     {option.text}
                   </p>
                   
                   {/* Circle Selection Indicator matching Screenshot 2 */}
                   <div className={`w-6 h-6 rounded-full flex-shrink-0 border flex items-center justify-center transition-all ${
                     isSelected ? 'border-blue-500 bg-blue-500 text-white' : 'border-zinc-700 bg-transparent'
                   }`}>
                     {isSelected && <Check className="w-3.5 h-3.5 stroke-[3] text-white" />}
                   </div>
                 </button>
               );
            })}
          </div>

          {/* Solid white Action Button as seen in screenshot 2 */}
          <div className="w-full max-w-lg mx-auto pt-4">
            <button
              onClick={handleNext}
              disabled={!selectedId}
              className={`w-full py-4 rounded-xl font-display font-bold text-sm uppercase tracking-wide transition-all ${
                selectedId
                  ? 'bg-white hover:bg-zinc-100 text-black shadow-lg cursor-pointer transform active:scale-[0.99]'
                  : 'bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-50'
              }`}
            >
              Continuar
            </button>
            <p className="text-[10px] text-zinc-500 font-mono mt-3 uppercase tracking-widest">
              *Responda com honestidade de guerreiro
            </p>
          </div>

        </motion.div>
      </AnimatePresence>
    </div>
  );
}
