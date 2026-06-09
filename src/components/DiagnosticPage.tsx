import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { calculateDiagnostic } from '../utils/diagnosticHelper';
import { 
  Check, ShieldAlert, Award, Clock, ArrowRight, ShieldCheck, Lock, ChevronDown, CheckCircle2 
} from 'lucide-react';

interface DiagnosticPageProps {
  email: string;
  answers: { [key: number]: 'A' | 'B' | 'C' };
  onRestart: () => void;
}

export default function DiagnosticPage({ email, answers, onRestart }: DiagnosticPageProps) {
  const result = calculateDiagnostic(answers);
  const [timeLeft, setTimeLeft] = useState(899); // 15-minute fake panic clock
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [showStory, setShowStory] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 899));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const handleAcquire = () => {
    setShowCheckoutModal(true);
    setCheckoutStep(1);
    setTimeout(() => {
      setCheckoutStep(2);
    }, 1600);
  };

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center text-center px-4 space-y-10 pb-24">
      
      {/* Centered Thin Progress Indicator at 100% to mimic Snapshot 4 */}
      <div className="w-full max-w-md mx-auto space-y-1.5">
        <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
          <div className="h-full bg-blue-500 rounded-full w-full" />
        </div>
        <div className="flex justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-widest px-1">
          <span>DIAGNÓSTICO COMPLETO</span>
          <span>100% Concluído</span>
        </div>
      </div>

      {/* Main Title of the sales page - Snapshot 4 style */}
      <div className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-display font-medium text-white tracking-tight leading-tight max-w-lg mx-auto">
          Seu plano de transição de 28 dias está pronto e <span className="text-blue-400 font-serif italic text-3xl sm:text-4xl block mt-1.5">Personalizado!</span>
        </h1>

        <p className="text-zinc-400 font-sans text-sm sm:text-base leading-relaxed max-w-sm mx-auto">
          Com base nas suas respostas, identificamos seus principais gatilhos, riscos e pontos de vulnerabilidade na CLT.
        </p>
      </div>

      {/* Benefits Content Checklist Card - Snapshot 4 style */}
      <div className="w-full bg-transparent text-left space-y-6 pt-4">
        <p className="text-zinc-300 text-sm font-sans leading-relaxed">
          Agora você tem em mãos um plano passo a passo para reverter os danos da instabilidade tech, resgatar a sua saúde mental e retomar o controle definitivo da sua vida financeira através de um Concurso de TI de Elite.
        </p>
        
        <p className="text-zinc-400 text-xs font-mono uppercase tracking-widest pt-2">
          Dentro do plano você vai encontrar:
        </p>

        {/* Benefits stack with blue check boxes */}
        <div className="space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="w-5 h-5 rounded-md bg-blue-500 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check className="w-3.5 h-3.5 stroke-[3.5]" />
            </div>
            <p className="text-zinc-200 text-sm font-sans leading-relaxed">
              <strong className="text-white">Ações diárias de choque:</strong> Como romper as correntes da CLT e evitar as rodadas intermináveis de layoffs tech de cabeças baixas.
            </p>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-5 h-5 rounded-md bg-blue-500 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check className="w-3.5 h-3.5 stroke-[3.5]" />
            </div>
            <p className="text-zinc-200 text-sm font-sans leading-relaxed">
              <strong className="text-white">Memorização sem mistério:</strong> Técnicas práticas de engenharia reversa para dominar os tópicos cobrados e triturar as bancas organizadoras.
            </p>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-5 h-5 rounded-md bg-blue-500 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check className="w-3.5 h-3.5 stroke-[3.5]" />
            </div>
            <p className="text-zinc-200 text-sm font-sans leading-relaxed">
              <strong className="text-white">Estratégias de remuneração (R$ 10k+):</strong> O atalho perfeito para assumir vagas seguras federais garantidas em lei com jornadas leves de 35h semanais.
            </p>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-5 h-5 rounded-md bg-blue-500 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check className="w-3.5 h-3.5 stroke-[3.5]" />
            </div>
            <p className="text-zinc-200 text-sm font-sans leading-relaxed">
              <strong className="text-white">O Protocolo 90 Minutos:</strong> Um cronograma de estudos projetado para caber no seu dia cansativo sem negligenciar a sua família.
            </p>
          </div>
        </div>
      </div>

      {/* Collapse/Info toggle for diagnostic report details and Gunter's background story */}
      <div className="w-full border-t border-b border-zinc-900 py-4 text-left">
        <button
          onClick={() => setShowStory(!showStory)}
          className="w-full flex items-center justify-between text-zinc-400 hover:text-white transition-colors text-xs font-mono uppercase tracking-wider"
        >
          <span>[Ver Detalhes do Diagnóstico de Risco + História do Gunter]</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${showStory ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {showStory && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden space-y-4 pt-4 text-sm text-zinc-300 font-sans leading-relaxed"
            >
              <div className="p-4 bg-red-950/20 border border-red-900/30 rounded-xl space-y-2">
                <p className="text-xs font-mono text-red-400 font-bold">ALERTA DETECTADO: {result.riskTitle}</p>
                <p className="text-xs text-zinc-300 leading-relaxed">{result.cltAnalysis}</p>
              </div>

              <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-xl space-y-3">
                <p className="text-xs font-mono text-blue-400 uppercase tracking-widest font-bold">Quem é Gunter Amorim</p>
                <p className="text-[13px] leading-relaxed">
                  O Gunter (perfil <span className="text-blue-400 font-bold">@rotinadeguerreiro</span>) trabalhava em uma multinacional tech até as 23h, pegando o ônibus exausto da meia-noite e acordando às 6h30. Foram 19 domingos seguidos sacrificados para enriquecer patrões até ele dar um basta, aprovar em cargo público federal e criar o Movimento DevEstável.
                </p>
                <p className="text-xs italic text-zinc-400">"Enquanto a tristeza grita, a felicidade faz voto de silêncio."</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Pricing / Offer layout exactly matching Snapshot 4 */}
      <div className="w-full space-y-1">
        <p className="text-zinc-500 font-mono text-sm uppercase tracking-wider">
          De: <span className="line-through text-zinc-650">R$ 99,00</span>
        </p>
        <h4 className="text-white font-mono text-base uppercase tracking-widest">
          Por Apenas:
        </h4>
      </div>

      {/* High impact sales badge box matching blue layout from screenshot 4 */}
      <div className="w-full bg-black border border-blue-500/30 rounded-xl overflow-hidden text-left shadow-2xl">
        
        {/* Banner with solid blue/indigo matching screenshot */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 py-3 px-4 text-center">
          <p className="text-white font-display font-extrabold text-xs sm:text-sm uppercase tracking-wider">
            Pagamento Único e Acesso Vitalício
          </p>
        </div>

        {/* Inner product name and price details */}
        <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-display font-black text-white text-lg sm:text-xl leading-snug">
              Manual do Concurso de TI
              <span className="text-blue-500 font-serif italic font-normal text-sm sm:text-base block mt-0.5">Mentoria DevEstável</span>
            </h3>
            <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
              Diagnóstico de Carreira Tech 2026
            </p>
          </div>

          <div className="bg-[#1c1917]/80 border border-zinc-800 rounded-lg p-3 text-right">
            <span className="text-[10px] font-mono font-bold text-[#FBBF24] uppercase block mb-0.5">
              90% OFF
            </span>
            <span className="text-xl sm:text-2xl font-mono font-bold text-white block leading-none">
              R$ 37,00
            </span>
            <span className="text-[9px] font-sans text-zinc-500 block mt-1 uppercase">
              à vista
            </span>
          </div>
        </div>
      </div>

      {/* Prominent dynamic blue CTA matching Snapshot 4 */}
      <div className="w-full pt-2">
        <button
          onClick={handleAcquire}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg font-display font-extrabold text-sm sm:text-base uppercase tracking-wider transition-all duration-150 transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20"
        >
          Quero Garantir o Meu Plano
        </button>
      </div>

      {/* Guarantee and panic triggers */}
      <div className="space-y-3 pt-2">
        <p className="text-blue-400 font-display font-bold text-xs uppercase tracking-widest">
          🛡️ Garantia Incondicional de 7 dias
        </p>
        
        <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest">
          A oportunidade com desconto especial expira em: <span className="text-red-400 font-bold">{formatTime(timeLeft)}</span>
        </p>
      </div>

      {/* Reset Diagnostic Option */}
      <div className="pt-6">
        <button
          onClick={onRestart}
          className="text-[10px] font-mono text-zinc-650 hover:text-zinc-400 uppercase tracking-widest underline transition-colors"
        >
          Refazer diagnóstico técnico
        </button>
      </div>

      {/* Secure checkout simulator modal */}
      <AnimatePresence>
        {showCheckoutModal && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-zinc-950 border border-zinc-900 rounded-2xl max-w-sm w-full p-6 text-center space-y-6"
            >
              {checkoutStep === 1 ? (
                <div className="py-8 space-y-4">
                  <div className="w-10 h-10 rounded-full border-2 border-t-blue-500 border-zinc-800 animate-spin mx-auto" />
                  <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400">Gateway Conexão Segura...</h3>
                  <p className="text-[11px] text-zinc-650 font-mono">Processando o seu manual com desconto de R$ 37...</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-white font-display font-bold text-lg">Acesso Pré-Aprovado!</h3>
                    <p className="text-zinc-400 text-xs font-sans leading-relaxed">
                      Sua coragem de sair do risco da CLT e do Burnout corporativo foi registrada com sucesso!
                    </p>
                    <div className="bg-black p-4 rounded-xl border border-zinc-900 text-left space-y-2 mt-4 text-xs font-mono">
                      <p className="text-zinc-500 uppercase tracking-wider text-[9px]">DIAGNÓSTICO ENVIADO COM SUCESSO</p>
                      <p className="text-blue-400 font-bold break-all">{email || 'terukinajonas@gmail.com'}</p>
                      <p className="text-[10px] text-zinc-500 font-sans leading-normal">
                        Neste ambiente de testes seu manual foi gerado com sucesso. Na vida real, você seria encaminhado para o checkout seguro da Hotmart/Kiwify.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowCheckoutModal(false)}
                    className="w-full bg-zinc-900 hover:bg-zinc-850 text-white font-mono text-xs py-3 rounded-lg border border-zinc-800 uppercase tracking-widest"
                  >
                    Voltar ao Diagnóstico
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
