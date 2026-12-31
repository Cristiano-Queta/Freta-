import React, { useState } from 'react';
import { Truck, RouteOpportunity } from '../types';
import { 
  Navigation, 
  MapPin, 
  CheckCircle, 
  AlertTriangle, 
  Zap, 
  ArrowUpRight, 
  TrendingUp, 
  Compass, 
  Volume2, 
  Clock, 
  RotateCcw, 
  Sparkles,
  Phone,
  ShieldAlert,
  Radio,
  FileCheck2,
  CheckCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface DriverScreenProps {
  truck: Truck;
  opportunity: RouteOpportunity;
  isDetourAccepted: boolean;
  onAcceptDetour: () => void;
  driverStep: 'aviso_recebido' | 'aceito_a_caminho' | 'cheguei_recolha' | 'entregue_sucesso';
  onChangeDriverStep: (step: 'aviso_recebido' | 'aceito_a_caminho' | 'cheguei_recolha' | 'entregue_sucesso') => void;
  onResetSimulation: () => void;
}

export const DriverScreen: React.FC<DriverScreenProps> = ({
  truck,
  opportunity,
  isDetourAccepted,
  onAcceptDetour,
  driverStep,
  onChangeDriverStep,
  onResetSimulation,
}) => {
  const [soundEnabled, setSoundEnabled] = useState(true);

  const handleAccept = () => {
    onAcceptDetour();
    onChangeDriverStep('aceito_a_caminho');
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.7 },
      colors: ['#FF6B00', '#FFC300', '#10B981'],
    });
  };

  const handleArrived = () => {
    onChangeDriverStep('cheguei_recolha');
  };

  const handleDelivered = () => {
    onChangeDriverStep('entregue_sucesso');
    confetti({
      particleCount: 100,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#10B981', '#FFC300', '#3B82F6', '#FFFFFF'],
    });
  };

  return (
    <div className="w-full flex flex-col gap-3 text-zinc-100">
      {/* Driver Cockpit Navigation Top Bar */}
      <div className="bg-black/90 border border-zinc-800 rounded-2xl p-4 flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black shadow-lg">
            <Navigation className="w-6 h-6 rotate-45" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-blue-400 font-mono uppercase">
                EN-230 km 142 • Dondo Sul
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-extrabold">
                GPS LIVE
              </span>
            </div>
            <h3 className="text-base font-extrabold text-white">
              Próxima saída à direita em 1.2 km
            </h3>
          </div>
        </div>

        {/* Speed & ETA Gauge */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-2xl font-black text-white font-mono leading-none">68</div>
            <div className="text-[10px] text-zinc-400 font-medium">km/h</div>
          </div>
          <div className="h-8 w-[1px] bg-zinc-800"></div>
          <div className="text-right">
            <div className="text-sm font-bold text-[#FFC300] font-mono leading-none">14:20</div>
            <div className="text-[10px] text-zinc-400">Chegada Huambo</div>
          </div>
        </div>
      </div>

      {/* 🌟 CARD DE FRETE EXTRA OBRIGATÓRIO: "DESVIO +3KM, LUCRO +150K" */}
      <div className="bg-gradient-to-br from-zinc-950 via-zinc-900 to-black border-2 border-[#FF6B00] rounded-2xl p-4 sm:p-5 shadow-[0_0_25px_rgba(255,107,0,0.2)] relative overflow-hidden">
        {/* Glow Header */}
        <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#FF6B00] animate-ping"></span>
            <span className="w-3 h-3 rounded-full bg-[#FF6B00] -ml-5"></span>
            <span className="text-xs font-black uppercase tracking-wider text-[#FF6B00]">
              Oportunidade de Frete na Rota
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-zinc-400">Aprovado pelo Fretador</span>
            <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 text-[10px] font-bold">
              Camião {truck.plate}
            </span>
          </div>
        </div>

        {/* Highlight Banner: "Desvio +3km | Lucro +150k" */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
          <div className="bg-black/60 p-3 rounded-xl border border-zinc-800 text-center">
            <span className="text-[10px] text-zinc-400 block font-medium">DESVIO MÍNIMO</span>
            <div className="text-lg font-black text-white font-mono mt-0.5">
              +{opportunity.detourKm} <span className="text-xs text-[#FFC300]">km</span>
            </div>
            <span className="text-[9px] text-zinc-500">+18 min no trajeto</span>
          </div>

          <div className="bg-emerald-950/40 p-3 rounded-xl border border-emerald-500/50 text-center">
            <span className="text-[10px] text-emerald-300 block font-medium">LUCRO EXTRA MOTORISTA</span>
            <div className="text-lg font-black text-emerald-400 font-mono mt-0.5">
              +150.000 <span className="text-xs">Kz</span>
            </div>
            <span className="text-[9px] text-emerald-400/80">líquido no seu bolso</span>
          </div>

          <div className="bg-black/60 p-3 rounded-xl border border-zinc-800 text-center">
            <span className="text-[10px] text-zinc-400 block font-medium">CARGA DISPONÍVEL</span>
            <div className="text-base font-bold text-white font-mono mt-0.5 truncate">
              {opportunity.tonnage} Toneladas
            </div>
            <span className="text-[9px] text-zinc-500 truncate block">Farinha em sacos</span>
          </div>

          <div className="bg-black/60 p-3 rounded-xl border border-zinc-800 text-center">
            <span className="text-[10px] text-zinc-400 block font-medium">LOCAL DE RECOLHA</span>
            <div className="text-xs font-bold text-[#FFC300] mt-1 truncate">
              {opportunity.pickupLocation}
            </div>
            <span className="text-[9px] text-zinc-500 truncate block">Polo Norte Dondo</span>
          </div>
        </div>

        {/* Route Visualizer Info */}
        <div className="bg-black/40 p-3 rounded-xl border border-zinc-800/80 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
            <span className="text-zinc-300 font-medium">Rota Atual: Luanda ➔ Huambo</span>
            <span className="text-zinc-600">|</span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B00]"></span>
            <span className="text-[#FF6B00] font-bold">Desvio Rápido: Armazém Kwanza</span>
          </div>
          <div className="text-zinc-400 text-[11px]">
            Cliente: <strong>{opportunity.clientName}</strong> • Tel: +244 923 118 902
          </div>
        </div>

        {/* 🌟 OS TRÊS BOTÕES GRANDES OBRIGATÓRIOS: ACEITAR FRETE EXTRA, CHEGUEI, ENTREGUE */}
        <div className="space-y-2">
          {/* BOTÃO 1: ACEITAR FRETE EXTRA */}
          {driverStep === 'aviso_recebido' && (
            <button
              onClick={handleAccept}
              className="w-full py-5 px-6 rounded-2xl bg-gradient-to-r from-[#FF6B00] to-[#FFC300] hover:brightness-110 active:scale-[0.99] text-black font-black text-lg uppercase tracking-wider shadow-[0_6px_25px_rgba(255,107,0,0.4)] transition-all flex items-center justify-center gap-3 cursor-pointer"
              id="btn-aceitar-frete-extra"
            >
              <Zap className="w-6 h-6 fill-black" />
              <span>ACEITAR FRETE EXTRA (+150.000 KZ)</span>
            </button>
          )}

          {/* BOTÃO 2: CHEGUEI (ao ponto de recolha / entrega) */}
          {driverStep === 'aceito_a_caminho' && (
            <div className="space-y-2">
              <div className="p-3 bg-amber-500/15 border border-amber-500/40 rounded-xl text-xs text-amber-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                <span>Navegando pelo desvio de 3.1 km até o Armazém Kwanza em Dondo...</span>
              </div>
              <button
                onClick={handleArrived}
                className="w-full py-5 px-6 rounded-2xl bg-[#FFC300] hover:bg-[#ffd233] active:scale-[0.99] text-black font-black text-lg uppercase tracking-wider shadow-[0_6px_25px_rgba(255,195,0,0.4)] transition-all flex items-center justify-center gap-3 cursor-pointer"
                id="btn-motorista-cheguei"
              >
                <MapPin className="w-6 h-6" />
                <span>CHEGUEI AO LOCAL</span>
              </button>
            </div>
          )}

          {/* BOTÃO 3: ENTREGUE */}
          {driverStep === 'cheguei_recolha' && (
            <div className="space-y-2">
              <div className="p-3 bg-blue-500/15 border border-blue-500/40 rounded-xl text-xs text-blue-300 flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Carga de 8 Toneladas acoplada. Prossiga para descarregar ou confirmar entrega.</span>
              </div>
              <button
                onClick={handleDelivered}
                className="w-full py-5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-black font-black text-lg uppercase tracking-wider shadow-[0_6px_25px_rgba(16,185,129,0.4)] transition-all flex items-center justify-center gap-3 cursor-pointer"
                id="btn-motorista-entregue"
              >
                <CheckCheck className="w-6 h-6" />
                <span>CONFIRMAR: CARGA ENTREGUE COM SUCESSO!</span>
              </button>
            </div>
          )}

          {/* Carga Entregue State with Total Extra Balance */}
          {driverStep === 'entregue_sucesso' && (
            <div className="p-4 bg-emerald-950/80 border-2 border-emerald-500 rounded-2xl text-center space-y-3 animate-in zoom-in-95 duration-300">
              <div className="w-12 h-12 rounded-full bg-emerald-500 text-black flex items-center justify-center mx-auto font-extrabold text-xl shadow-lg">
                ✓
              </div>
              <div>
                <h4 className="text-lg font-black text-white">
                  Frete Finalizado! +150.000 Kz no Saldo
                </h4>
                <p className="text-xs text-emerald-300/90 mt-1">
                  Camião nunca viajou vazio. Rota retomada rumo ao Huambo com lucro recorde na viagem!
                </p>
              </div>
              <button
                onClick={onResetSimulation}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reiniciar Simulação do Corredor
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
