import React from 'react';
import { Shield } from 'lucide-react';

interface WelcomeStepProps {
  onStart: () => void;
}

export default function WelcomeStep({ onStart }: WelcomeStepProps) {
  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center justify-center text-center px-4 py-8">
      
      {/* Centered Decorative App Shield Logo */}
      <div className="flex flex-col items-center gap-1.5 mb-10">
        {/* Elegant top pill badge based on screenshot */}
        <div className="mb-4 inline-flex items-center gap-1.5 border border-blue-500/30 px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono font-medium tracking-widest text-blue-400 uppercase bg-blue-950/20">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
          CONCURSOS DE TI • ÁREA DE ELITE
        </div>

        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-950 flex items-center justify-center border border-blue-500/20 shadow-lg mb-1">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <span className="font-display font-black tracking-widest text-[#FFF] uppercase text-[11px] leading-none">
          Dev<span className="text-blue-500">Estável</span>
        </span>
      </div>

      {/* Progress placeholder bar (inactive/thin) to mirror Snapshot 1 */}
      <div className="w-full max-w-md h-1 bg-zinc-900/60 rounded-full overflow-hidden mb-12">
        <div className="h-full bg-white/10 rounded-full w-[2%]" />
      </div>

      {/* Core Direct Response Headline */}
      <h1 className="text-3xl sm:text-4xl font-display font-semibold text-white tracking-tight leading-tight max-w-lg mx-auto mb-6">
        Se apenas <span className="text-blue-400 font-serif italic font-medium">‘querer passar’</span> funcionasse, você já estaria aprovado.
      </h1>

      {/* Direct Response Sub-headline */}
      <p className="text-zinc-400 font-sans text-sm sm:text-base leading-relaxed max-w-md mx-auto mb-10">
        Faça o diagnóstico e receba o seu <span className="text-white font-medium">plano prático de transição imediata</span> para os cargos públicos mais estáveis e bem pagos de TI.
      </p>

      {/* Large direct-response CTA Button matching screenshot style */}
      <div className="w-full max-w-md mx-auto mb-8">
        <button
          onClick={onStart}
          className="w-full bg-[#040814] hover:bg-[#070e24] text-white border border-blue-900/60 hover:border-blue-500/40 py-4 px-6 rounded-xl font-display font-bold text-sm tracking-wide uppercase shadow-xl transition-all duration-150 cursor-pointer text-center active:scale-[0.99] transform"
        >
          Começar o meu teste
        </button>
      </div>

      {/* Disclaimers from screenshot 1 */}
      <div className="space-y-2 max-w-sm mx-auto text-zinc-500 font-mono text-[10px] uppercase tracking-widest">
        <p>*Teste de menos de 1 minuto</p>
        <p className="normal-case leading-normal text-[9px] text-zinc-650 max-w-xs mx-auto">
          *Todas as suas respostas são anônimas, após serem utilizadas para avaliação elas serão apagadas de nossa base para garantir maior confidencialidade e segurança!
        </p>
      </div>

    </div>
  );
}
