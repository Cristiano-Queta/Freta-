import React, { useState, useEffect } from 'react';
import { ScreenMode } from '../types';
import { PITCH_STEPS } from '../data/mockData';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ChevronRight, 
  Sparkles, 
  Film, 
  CheckCircle2, 
  ArrowRight, 
  TrendingUp, 
  Radio, 
  X,
  Volume2
} from 'lucide-react';

interface PitchModeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectScreen: (screen: ScreenMode) => void;
  onTriggerAction: (action: string) => void;
  activeScreen: ScreenMode;
}

export const PitchModeModal: React.FC<PitchModeModalProps> = ({
  isOpen,
  onClose,
  onSelectScreen,
  onTriggerAction,
  activeScreen,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [seconds, setSeconds] = useState(0); // 0 to 30

  // 30 seconds timer loop
  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev >= 30) {
          setIsPlaying(false);
          return 30;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, isPlaying]);

  // Synchronize screen based on current seconds (0-10s: Cliente, 10-20s: Fretador, 20-30s: Motorista)
  useEffect(() => {
    if (!isOpen) return;

    if (seconds < 10) {
      if (activeScreen !== 'cliente') onSelectScreen('cliente');
      if (seconds === 4) onTriggerAction('simulate_client_order');
    } else if (seconds < 20) {
      if (activeScreen !== 'fretador') onSelectScreen('fretador');
      if (seconds === 14) onTriggerAction('simulate_fretador_dispatch');
    } else {
      if (activeScreen !== 'motorista') onSelectScreen('motorista');
      if (seconds === 23) onTriggerAction('simulate_driver_accept');
      if (seconds === 27) onTriggerAction('simulate_driver_delivered');
    }
  }, [seconds, isOpen]);

  if (!isOpen) return null;

  const currentStepIndex = seconds < 10 ? 0 : seconds < 20 ? 1 : 2;
  const currentStep = PITCH_STEPS[currentStepIndex];

  const handleRestart = () => {
    setSeconds(0);
    setIsPlaying(true);
    onSelectScreen('cliente');
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-[480px] z-50 animate-in slide-in-from-bottom-5 duration-300">
      <div className="bg-zinc-950/95 border-2 border-[#FFC300] rounded-2xl p-4 shadow-[0_10px_40px_rgba(0,0,0,0.8)] backdrop-blur-xl text-zinc-100 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition-colors"
          title="Fechar Modo Apresentação"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Top Header */}
        <div className="flex items-center gap-2 mb-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#FFC300] text-black font-black flex items-center justify-center text-xs shadow">
            <Film className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-[#FFC300]">
                DEMO PITCH INVESTIDOR • 30 SEGUNDOS
              </span>
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
            </div>
            <p className="text-[11px] text-zinc-400">
              Provando que o camião nunca precisa voltar vazio
            </p>
          </div>
        </div>

        {/* Progress Timeline Bar (0:00 to 0:30) */}
        <div className="space-y-1.5 my-3 bg-black/60 p-2.5 rounded-xl border border-zinc-800">
          <div className="flex items-center justify-between text-xs font-mono font-bold">
            <span className="text-[#FFC300] flex items-center gap-1">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              0:{seconds < 10 ? `0${seconds}` : seconds} / 0:30
            </span>
            <span className="text-zinc-400 uppercase text-[10px] tracking-wider">
              {currentStep.title}
            </span>
          </div>

          <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden flex">
            {/* Step 1 Segment */}
            <div
              className={`h-full transition-all duration-300 ${
                seconds >= 10 ? 'bg-[#FFC300]' : 'bg-[#FFC300]/50'
              }`}
              style={{ width: `${Math.min((seconds / 30) * 100, 33.3)}%` }}
            ></div>
            {/* Step 2 Segment */}
            <div
              className={`h-full transition-all duration-300 ${
                seconds >= 20 ? 'bg-blue-500' : 'bg-blue-500/50'
              }`}
              style={{
                width: `${
                  seconds > 10 ? Math.min(((seconds - 10) / 30) * 100, 33.3) : 0
                }%`,
              }}
            ></div>
            {/* Step 3 Segment */}
            <div
              className={`h-full transition-all duration-300 ${
                seconds >= 30 ? 'bg-emerald-500' : 'bg-emerald-500/50'
              }`}
              style={{
                width: `${
                  seconds > 20 ? Math.min(((seconds - 20) / 30) * 100, 33.4) : 0
                }%`,
              }}
            ></div>
          </div>
        </div>

        {/* Live Step Narration Box */}
        <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800 space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-white flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#FFC300]" />
              {currentStep.subtitle}
            </span>
            <span className="text-[10px] text-zinc-400 font-mono">{currentStep.time}</span>
          </div>
          <p className="text-[11px] text-zinc-300 leading-relaxed">
            {currentStep.narration}
          </p>
        </div>

        {/* Controls: Play/Pause, Jump & Reset */}
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-zinc-800">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 rounded-xl bg-[#FFC300] hover:bg-[#ffcd1a] text-black font-bold transition-all flex items-center gap-1.5 text-xs cursor-pointer shadow"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pausar Vídeo' : 'Continuar'}</span>
            </button>

            <button
              onClick={handleRestart}
              className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
              title="Reiniciar os 30 segundos"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar</span>
            </button>
          </div>

          {/* Quick Jump Buttons */}
          <div className="flex items-center gap-1 text-[11px] font-mono">
            <button
              onClick={() => {
                setSeconds(0);
                onSelectScreen('cliente');
              }}
              className={`px-2 py-1 rounded ${
                currentStepIndex === 0 ? 'bg-[#FFC300] text-black font-bold' : 'bg-zinc-800 text-zinc-400'
              }`}
            >
              1. Cliente
            </button>
            <button
              onClick={() => {
                setSeconds(10);
                onSelectScreen('fretador');
              }}
              className={`px-2 py-1 rounded ${
                currentStepIndex === 1 ? 'bg-blue-600 text-white font-bold' : 'bg-zinc-800 text-zinc-400'
              }`}
            >
              2. Fretador
            </button>
            <button
              onClick={() => {
                setSeconds(20);
                onSelectScreen('motorista');
              }}
              className={`px-2 py-1 rounded ${
                currentStepIndex === 2 ? 'bg-emerald-600 text-white font-bold' : 'bg-zinc-800 text-zinc-400'
              }`}
            >
              3. Motorista
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
