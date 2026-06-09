import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import GunterHeader from './components/GunterHeader';
import WelcomeStep from './components/WelcomeStep';
import QuizStep from './components/QuizStep';
import LoadingStep from './components/LoadingStep';
import DiagnosticPage from './components/DiagnosticPage';
import { quizQuestions } from './data/quizData';

export default function App() {
  const [step, setStep] = useState<number>(-1); 
  // -1: Welcome page (Snapshot 1)
  // 0-3: Question phases (Snapshot 2)
  // 4: Loading analysis page (Snapshot 3)
  // 5: Final diagnostic direct-response page (Snapshot 4 - bypassing lead capture)

  const [answers, setAnswers] = useState<{ [key: number]: 'A' | 'B' | 'C' }>({});
  const [email, setEmail] = useState<string>('terukinajonas@gmail.com');

  const handleStart = () => {
    setStep(0);
  };

  const handleAnswerSelect = (optionId: 'A' | 'B' | 'C') => {
    setAnswers(prev => ({
      ...prev,
      [quizQuestions[step].id]: optionId
    }));

    if (step < quizQuestions.length - 1) {
      setStep(prev => prev + 1);
    } else {
      setStep(4); // Advance to elegant intermediate loading stage
    }
  };

  const handleBackStep = () => {
    if (step > 0) {
      setStep(prev => prev - 1);
    } else if (step === 0) {
      setStep(-1);
    }
  };

  const handleLoadingComplete = () => {
    // Save to local storage mock log
    try {
      const persistedLeads = JSON.parse(localStorage.getItem('devestavel_leads') || '[]');
      const newLeadObj = {
        email: 'terukinajonas@gmail.com',
        answers,
        submittedAt: new Date().toISOString()
      };
      persistedLeads.push(newLeadObj);
      localStorage.setItem('devestavel_leads', JSON.stringify(persistedLeads));
    } catch (e) {
      console.warn("Storage restricted", e);
    }

    setStep(5); // Go straight to Final diagnostic direct-response page
  };

  const handleResetDiagnostic = () => {
    setStep(-1);
    setAnswers({});
  };

  return (
    <div className="min-h-screen text-gray-100 guerreiro-gradient flex flex-col font-sans selection:bg-blue-500/30 selection:text-blue-300">
      
      {/* Dynamic Brand Header adapted to deep premium blue style */}
      <GunterHeader />

      {/* Main viewport Container */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-8 sm:py-16 relative z-10 w-full">
        
        {/* Sleek aesthetic overlay mesh / grid background */}
        <div className="absolute inset-0 bg-[radial-gradient(#111a2e_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

        <div className="w-full max-w-4xl relative z-20">
          
          <AnimatePresence mode="wait">
            
            {step === -1 && (
              <motion.div
                key="welcome"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <WelcomeStep onStart={handleStart} />
              </motion.div>
            )}

            {step >= 0 && step <= 3 && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <QuizStep
                  question={quizQuestions[step]}
                  currentIndex={step}
                  totalQuestions={quizQuestions.length}
                  onAnswer={handleAnswerSelect}
                  onBack={handleBackStep}
                />
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <LoadingStep onComplete={handleLoadingComplete} />
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <DiagnosticPage 
                  email={email} 
                  answers={answers} 
                  onRestart={handleResetDiagnostic} 
                />
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </main>

      {/* Footer information blocks */}
      <footer className="w-full border-t border-zinc-900 bg-black/40 py-6 text-center text-[10px] font-mono text-zinc-650 px-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 uppercase tracking-wider">
          <p>© 2026 DevEstável — Todos os direitos reservados.</p>
          <p>
            <span>Feito com orgulho pela TI · @rotinadeguerreiro</span>
          </p>
        </div>
      </footer>

    </div>
  );
}
