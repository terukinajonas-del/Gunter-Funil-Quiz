import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface LoadingStepProps {
  onComplete: () => void;
}

export default function LoadingStep({ onComplete }: LoadingStepProps) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const startVal = 0;
    const endVal = 100;
    const duration = 2500; // 2.5 seconds total loading
    const intervalTime = 30;
    const totalSteps = duration / intervalTime;
    const increment = (endVal - startVal) / totalSteps;

    let currentVal = startVal;
    const timer = setInterval(() => {
      currentVal += increment;
      if (currentVal >= endVal) {
        clearInterval(timer);
        setPercent(100);
        setTimeout(() => {
          onComplete();
        }, 300);
      } else {
        setPercent(Math.round(currentVal));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center justify-center text-center py-12 px-4">
      {/* Small placeholder logo matching snapshot style */}
      <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest mb-16">
        Dev<span className="text-blue-500 font-bold">Estável</span> // ANALYZER
      </div>

      {/* Top micro progress indicator line */}
      <div className="w-full max-w-md h-1 bg-zinc-900/80 rounded-full overflow-hidden mb-12">
        <div className="h-full bg-zinc-800 rounded-full" style={{ width: '100%' }} />
      </div>

      {/* Main progress bar and percentage matching screenshot 3 */}
      <h3 className="text-2xl sm:text-3xl font-display font-medium text-white tracking-tight mb-4">
        Carregando... <span className="text-blue-400 font-bold">{percent}%</span>
      </h3>

      {/* Double stacked sleek bar from screenshot 3 */}
      <div className="w-full max-w-md h-2 bg-zinc-900 rounded-full overflow-hidden mb-8">
        <motion.div
          className="h-full bg-white rounded-full shadow-[0_0_12px_rgba(255,255,255,0.4)]"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Supporting text from screenshot 3 */}
      <p className="text-sm sm:text-base font-sans text-zinc-400 leading-relaxed max-w-xs mx-auto animate-pulse">
        Estamos analisando suas respostas e montando seu plano DevEstável de transição...
      </p>
    </div>
  );
}
