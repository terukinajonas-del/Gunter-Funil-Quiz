import React, { useState, useEffect } from 'react';
import { Shield, Clock, HardDrive, Wifi } from 'lucide-react';

export default function GunterHeader() {
  const [time, setTime] = useState('17:26:10');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('pt-BR', { hour12: false }));
    };
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="w-full border-b border-gray-800/80 bg-gray-950/40 backdrop-blur-md sticky top-0 z-50 px-4 py-3.5 transition-all">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        {/* Brand Emblem */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-blue-950/20">
            <Shield className="w-4 h-4 text-white stroke-[2.5]" />
          </div>
          <div>
            <span className="font-display font-bold tracking-tight text-white block text-sm sm:text-base leading-none">
              Dev<span className="text-blue-500 font-extrabold">Estável</span>
            </span>
            <span className="text-[10px] font-mono text-gray-400 leading-none">
              Gunter Amorim (@rotinadeguerreiro)
            </span>
          </div>
        </div>

        {/* Live Metrics - Authentic direct-response tracking */}
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="hidden sm:flex items-center gap-1.5 text-gray-400">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span>Diagnóstico Ativo</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-400 bg-gray-900 px-2 py-1 rounded border border-gray-800/50">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            <span>{time}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
