import React, { useState } from 'react';
import { Truck, RouteOpportunity } from '../types';
import { 
  Building2, 
  Truck as TruckIcon, 
  TrendingUp, 
  Send, 
  CheckCircle, 
  AlertCircle, 
  ArrowRight, 
  PlusCircle, 
  Radio, 
  Fuel, 
  DollarSign, 
  ShieldCheck, 
  Clock, 
  Compass,
  CheckCheck,
  Zap,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface TransporterScreenProps {
  fleet: Truck[];
  selectedTruck: Truck;
  onSelectTruck: (truck: Truck) => void;
  opportunities: RouteOpportunity[];
  onSendToDriver: (opportunityIds: string[]) => void;
  onNavigateToDriver: () => void;
  isSentToDriver: boolean;
}

export const TransporterScreen: React.FC<TransporterScreenProps> = ({
  fleet,
  selectedTruck,
  onSelectTruck,
  opportunities,
  onSendToDriver,
  onNavigateToDriver,
  isSentToDriver,
}) => {
  const [selectedOppIds, setSelectedOppIds] = useState<string[]>(['OPP-01', 'OPP-02']);
  const [hasDispatched, setHasDispatched] = useState(isSentToDriver);

  // Calculate combined extra revenue & profit from selected opportunities
  const activeOpportunities = opportunities.filter((o) => selectedOppIds.includes(o.id));
  const totalExtraGrossKz = activeOpportunities.reduce((acc, o) => acc + o.grossRevenueKz, 0);
  const totalFuelCostKz = activeOpportunities.reduce((acc, o) => acc + o.fuelCostKz, 0);
  const totalNetExtraKz = activeOpportunities.reduce((acc, o) => acc + o.netProfitKz, 0); // ~350.000 Kz extra!
  const totalDetourKm = activeOpportunities.reduce((acc, o) => acc + o.detourKm, 0);

  const toggleOpportunity = (id: string) => {
    if (selectedOppIds.includes(id)) {
      setSelectedOppIds(selectedOppIds.filter((item) => item !== id));
    } else {
      setSelectedOppIds([...selectedOppIds, id]);
    }
  };

  const handleDispatchToDriver = () => {
    setHasDispatched(true);
    onSendToDriver(selectedOppIds);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFC300', '#10B981', '#3B82F6']
    });
  };

  return (
    <div className="w-full flex flex-col gap-4 text-zinc-100">
      {/* Top Header: Fretador Overview */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-zinc-900/90 border border-zinc-800 rounded-xl p-4 gap-3 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[#FFC300]">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white tracking-tight">
                Frota Trans-Kwanza Logística (7 Camiões)
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                Gestão Ativa
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              Otimização de rotas com zero retornos vazios em Angola
            </p>
          </div>
        </div>

        {/* Fleet KPI Badges */}
        <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto pb-1 sm:pb-0">
          <div className="px-3 py-1.5 bg-black/60 rounded-lg border border-zinc-800 text-right">
            <span className="text-[10px] text-zinc-400 block">Eficiência de Carga</span>
            <span className="text-xs font-bold text-emerald-400">94.2%</span>
          </div>
          <div className="px-3 py-1.5 bg-black/60 rounded-lg border border-zinc-800 text-right">
            <span className="text-[10px] text-zinc-400 block">Lucro Extra / Mês</span>
            <span className="text-xs font-bold text-[#FFC300]">+2.450.000 Kz</span>
          </div>
          <div className="px-3 py-1.5 bg-black/60 rounded-lg border border-zinc-800 text-right">
            <span className="text-[10px] text-zinc-400 block">Retorno Vazio</span>
            <span className="text-xs font-bold text-emerald-400">0% (Eliminado)</span>
          </div>
        </div>
      </div>

      {/* Selector de Camiões da Frota */}
      <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-xl p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
            <TruckIcon className="w-3.5 h-3.5 text-[#FFC300]" />
            Camiões em Tempo Real no Corredor
          </span>
          <span className="text-[11px] text-zinc-500 font-mono">
            {fleet.length} Camiões Rastreados GPS
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {fleet.map((t) => {
            const isSelected = selectedTruck.id === t.id;
            const isAvailableCapacity = t.capacityTon - t.currentLoadTon > 5;

            return (
              <button
                key={t.id}
                onClick={() => onSelectTruck(t)}
                className={`p-2.5 rounded-xl border text-left transition-all relative ${
                  isSelected
                    ? 'bg-zinc-800 border-[#FFC300] shadow-md'
                    : 'bg-zinc-950/80 border-zinc-800/80 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-white">{t.plate}</span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      t.status === 'em_rota_com_espaco'
                        ? 'bg-amber-400 animate-pulse'
                        : t.status === 'voltando_vazio'
                        ? 'bg-rose-500'
                        : 'bg-emerald-500'
                    }`}
                  ></span>
                </div>
                <div className="text-[10px] text-zinc-400 mt-1 truncate">{t.driverName}</div>
                <div className="text-[10px] text-zinc-500 flex items-center justify-between mt-1">
                  <span>{t.currentLoadTon}/{t.capacityTon} Ton</span>
                  {isAvailableCapacity && (
                    <span className="text-[#FFC300] font-bold text-[9px]">Vago</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 🌟 CARD PRINCIPAL OBRIGATÓRIO: "CONTRATO FIXO: VETOR -> FÁBRICA" */}
      <div className="bg-gradient-to-br from-zinc-900 via-zinc-900 to-black border-2 border-blue-500/40 rounded-2xl p-5 shadow-xl relative overflow-hidden">
        {/* Top badge */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping"></div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
              Contrato Fixo Principal (Rota Base)
            </span>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold">
            Camião {selectedTruck.plate}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Col 1: Rota */}
          <div className="space-y-2">
            <span className="text-[11px] text-zinc-400 block font-medium">CONTRATO ATIVO</span>
            <h3 className="text-base font-extrabold text-white">
              Vetor Logística ➔ Fábrica de Cimento Nova Cimangola
            </h3>
            <div className="flex items-center gap-2 text-xs text-zinc-300 pt-1">
              <span className="font-semibold text-white">Luanda (Porto)</span>
              <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
              <span className="font-semibold text-white">Huambo (Fábrica Central)</span>
            </div>
            <p className="text-[11px] text-zinc-500">
              Distância total: 540 km • Motorista: {selectedTruck.driverName}
            </p>
          </div>

          {/* Col 2: Capacidade Ociosa Identificada */}
          <div className="bg-black/60 p-3.5 rounded-xl border border-zinc-800/80 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400">Carga Fixa Atual:</span>
              <span className="font-bold text-white font-mono">18 Toneladas</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400">Capacidade Total:</span>
              <span className="font-bold text-zinc-300 font-mono">35 Toneladas</span>
            </div>
            {/* Progress bar */}
            <div className="w-full bg-zinc-800 rounded-full h-2 overflow-hidden">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '51%' }}></div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#FFC300] font-bold">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Espaço Livre Disponível:
              </span>
              <span>17 TONELADAS VAGAS</span>
            </div>
          </div>

          {/* Col 3: Receita Base do Contrato */}
          <div className="bg-black/60 p-3.5 rounded-xl border border-zinc-800/80 flex flex-col justify-between">
            <div>
              <span className="text-[10px] text-zinc-400 block font-medium">RECEITA DO CONTRATO FIXO</span>
              <div className="text-xl font-black text-white font-mono mt-0.5">
                1.450.000 <span className="text-xs text-blue-400">Kz</span>
              </div>
            </div>
            <div className="text-[11px] text-zinc-400 border-t border-zinc-800/80 pt-2 flex items-center justify-between">
              <span>Status na EN-230:</span>
              <span className="text-emerald-400 font-bold">Em trânsito (Dondo)</span>
            </div>
          </div>
        </div>
      </div>

      {/* 🌟 LISTA AUTOMÁTICA OBRIGATÓRIA: "2 OPORTUNIDADES NA ROTA - +350.000 Kz extra" */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FFC300]/20 border border-[#FFC300]/40 flex items-center justify-center text-[#FFC300]">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white tracking-tight flex items-center gap-2">
                <span>2 OPORTUNIDADES NA ROTA</span>
                <span className="text-emerald-400 font-extrabold bg-emerald-500/20 px-2 py-0.5 rounded-full text-xs">
                  +350.000 Kz extra
                </span>
              </h3>
              <p className="text-xs text-zinc-400">
                Detectadas automaticamente pelo algoritmo no raio de 5km da rota principal Luanda ➔ Huambo
              </p>
            </div>
          </div>

          {/* Total extra summary pill */}
          <div className="flex items-center gap-2 bg-black/60 px-3 py-1.5 rounded-xl border border-zinc-800 text-xs">
            <span className="text-zinc-400">Desvio adicional total:</span>
            <span className="text-[#FFC300] font-bold font-mono">+{totalDetourKm.toFixed(1)} km</span>
          </div>
        </div>

        {/* The Opportunities Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {opportunities.map((opp) => {
            const isChecked = selectedOppIds.includes(opp.id);

            return (
              <div
                key={opp.id}
                onClick={() => toggleOpportunity(opp.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer relative ${
                  isChecked
                    ? 'bg-zinc-950 border-[#FF6B00] shadow-[0_0_15px_rgba(255,107,0,0.15)]'
                    : 'bg-zinc-950/50 border-zinc-800/80 opacity-60 hover:opacity-100'
                }`}
              >
                {/* Header with Title & Checkbox */}
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold tracking-wider text-[#FF6B00] uppercase block">
                      Frete Intermédio • Raio 5km
                    </span>
                    <h4 className="text-sm font-bold text-white">{opp.title}</h4>
                  </div>
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => {}}
                    className="w-4 h-4 accent-[#FF6B00] rounded cursor-pointer mt-1"
                  />
                </div>

                {/* Cargo Details */}
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs bg-black/50 p-2.5 rounded-lg border border-zinc-800/60">
                  <div>
                    <span className="text-[10px] text-zinc-400 block">Carga & Peso</span>
                    <span className="font-semibold text-zinc-200">{opp.cargo}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-400 block">Cliente Solicitante</span>
                    <span className="font-semibold text-zinc-200">{opp.clientName}</span>
                  </div>
                </div>

                {/* Detour & Profit Stats */}
                <div className="mt-3 flex items-center justify-between pt-2 border-t border-zinc-800/80 text-xs">
                  <div className="flex items-center gap-1 text-zinc-300">
                    <Compass className="w-3.5 h-3.5 text-[#FFC300]" />
                    <span>Desvio: </span>
                    <strong className="text-white font-mono">+{opp.detourKm} km</strong>
                    <span className="text-zinc-500 font-normal">({opp.detourMinutes} min)</span>
                  </div>

                  <div className="text-right">
                    <div className="text-emerald-400 font-extrabold font-mono text-sm">
                      +{(opp.netProfitKz).toLocaleString('pt-PT')} Kz
                    </div>
                    <div className="text-[9px] text-zinc-500">lucro líquido estimado</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 🌟 BOTÃO OBRIGATÓRIO: "ENVIAR PARA MOTORISTA" */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={handleDispatchToDriver}
            disabled={selectedOppIds.length === 0}
            className={`flex-1 w-full py-4 px-6 rounded-xl font-black text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-3 cursor-pointer ${
              hasDispatched
                ? 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-[0_4px_15px_rgba(16,185,129,0.3)]'
                : 'bg-[#FFC300] hover:bg-[#ffcd1a] text-black shadow-[0_4px_20px_rgba(255,195,0,0.3)]'
            } disabled:opacity-50`}
            id="btn-enviar-para-motorista"
          >
            {hasDispatched ? (
              <>
                <CheckCheck className="w-5 h-5" />
                <span>FRETE ENVIADO COM SUCESSO AO MOTORISTA</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>
                  ENVIAR PARA MOTORISTA ({selectedOppIds.length} FRETE{selectedOppIds.length > 1 ? 'S' : ''} • +{totalNetExtraKz.toLocaleString('pt-PT')} KZ)
                </span>
              </>
            )}
          </button>

          {/* Quick jump to Driver View */}
          <button
            onClick={onNavigateToDriver}
            className="w-full sm:w-auto py-4 px-5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-zinc-200 transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <span>Ver Cockpit do Motorista</span>
            <ArrowRight className="w-4 h-4 text-[#FFC300]" />
          </button>
        </div>

        {/* Live confirmation message if dispatched */}
        {hasDispatched && (
          <div className="p-3 bg-zinc-950 border border-emerald-500/40 rounded-xl flex items-center justify-between text-xs animate-in fade-in duration-300">
            <span className="text-emerald-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              O motorista Sr. Mateus Kiala (LD-44-89-HT) já recebeu as 2 rotas extras no seu painel.
            </span>
            <button
              onClick={onNavigateToDriver}
              className="text-[#FFC300] font-bold hover:underline"
            >
              Abrir tela do motorista ➔
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
