import React from 'react';
import { ScreenMode } from '../types';
import { 
  Truck, 
  MapPin, 
  User, 
  Building2, 
  Navigation, 
  Film, 
  Zap, 
  Sparkles,
  TrendingUp,
  Radio,
  Sliders
} from 'lucide-react';

interface NavbarProps {
  activeScreen: ScreenMode;
  onSelectScreen: (screen: ScreenMode) => void;
  onOpenPitchMode: () => void;
  isPitchActive: boolean;
  viewLayout: 'split' | 'single';
  onToggleViewLayout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeScreen,
  onSelectScreen,
  onOpenPitchMode,
  isPitchActive,
  viewLayout,
  onToggleViewLayout,
}) => {
  return (
    <header className="w-full bg-black/90 border-b border-zinc-800 sticky top-0 z-40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand & Concept */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center">
              <div className="w-10 h-10 rounded-xl bg-[#FFC300] flex items-center justify-center text-black font-black text-lg shadow-[0_0_15px_rgba(255,195,0,0.3)]">
                <Truck className="w-5 h-5 fill-black" />
              </div>
              <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black tracking-tight text-white">
                  FRETA <span className="text-[#FFC300]">JÁ</span>
                </h1>
                <span className="px-2 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-[10px] font-mono font-bold text-zinc-300">
                  ANGOLA LOGÍSTICA
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 font-medium">
                Elimina camiões vazios • Varredura de fretes em raio de 5km
              </p>
            </div>
          </div>

          {/* Mobile Pitch Trigger */}
          <button
            onClick={onOpenPitchMode}
            className="md:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFC300] text-black font-extrabold text-xs shadow"
          >
            <Film className="w-3.5 h-3.5" />
            <span>Vídeo 30s</span>
          </button>
        </div>

        {/* 3 Mandatory Screen Tabs */}
        <nav className="flex items-center bg-zinc-950 p-1 rounded-xl border border-zinc-800/80 w-full md:w-auto justify-center">
          {/* Tab 1: Cliente */}
          <button
            onClick={() => onSelectScreen('cliente')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeScreen === 'cliente'
                ? 'bg-[#FFC300] text-black shadow-md'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
            id="tab-cliente"
          >
            <User className="w-3.5 h-3.5" />
            <span>1. CLIENTE</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded ${activeScreen === 'cliente' ? 'bg-black/20 text-black' : 'bg-zinc-800 text-zinc-500'}`}>
              Yango
            </span>
          </button>

          {/* Tab 2: Fretador */}
          <button
            onClick={() => onSelectScreen('fretador')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeScreen === 'fretador'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
            id="tab-fretador"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>2. FRETADOR</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded ${activeScreen === 'fretador' ? 'bg-white/20 text-white' : 'bg-zinc-800 text-zinc-500'}`}>
              +350k Kz
            </span>
          </button>

          {/* Tab 3: Motorista */}
          <button
            onClick={() => onSelectScreen('motorista')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeScreen === 'motorista'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
            id="tab-motorista"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>3. MOTORISTA</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded ${activeScreen === 'motorista' ? 'bg-white/20 text-white' : 'bg-zinc-800 text-zinc-500'}`}>
              +3km Desvio
            </span>
          </button>
        </nav>

        {/* Right Actions: Pitch Mode & Layout Toggle */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={onToggleViewLayout}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-xs font-semibold transition-colors"
            title="Alternar entre visualização lado a lado ou foco em tela"
          >
            <Sliders className="w-3.5 h-3.5 text-[#FFC300]" />
            <span>{viewLayout === 'split' ? 'Visão Painel Dividido' : 'Foco Tela Cheia'}</span>
          </button>

          <button
            onClick={onOpenPitchMode}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-extrabold text-xs transition-all shadow cursor-pointer ${
              isPitchActive
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-[#FFC300] hover:bg-[#ffd233] text-black'
            }`}
            id="btn-pitch-mode"
          >
            <Film className="w-4 h-4" />
            <span>VÍDEO PITCH (30s)</span>
          </button>
        </div>
      </div>
    </header>
  );
};
