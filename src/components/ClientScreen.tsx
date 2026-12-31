import React, { useState } from 'react';
import { CARGO_TYPES } from '../data/mockData';
import { 
  MapPin, 
  ArrowRight, 
  Truck as TruckIcon, 
  Weight, 
  Zap, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  TrendingDown, 
  Search,
  ShieldCheck,
  ChevronRight,
  SlidersHorizontal,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ClientScreenProps {
  onOrderCreated?: (orderDetails: any) => void;
  onNavigateToFretador?: () => void;
}

export const ClientScreen: React.FC<ClientScreenProps> = ({ 
  onOrderCreated,
  onNavigateToFretador 
}) => {
  const [origin, setOrigin] = useState('Porto de Luanda (Terminal Multiusos)');
  const [destination, setDestination] = useState('Viana (Polo Industrial - Km 25)');
  const [selectedCargo, setSelectedCargo] = useState(CARGO_TYPES[0].id);
  const [weightTons, setWeightTons] = useState(18);
  const [selectedTruckType, setSelectedTruckType] = useState<'carreta' | 'porta_contentor' | 'basculante'>('porta_contentor');
  const [isSearching, setIsSearching] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  // Quick Angola presets for realistic testing
  const presets = [
    { from: 'Porto de Luanda', to: 'Viana (Polo Industrial)', km: 28, estPrice: 280000, discount: 85000 },
    { from: 'Luanda (Cacuaco)', to: 'Dondo (Fábrica Kwanza)', km: 165, estPrice: 650000, discount: 190000 },
    { from: 'Luanda (Porto)', to: 'Huambo (Cidade Alta)', km: 540, estPrice: 1850000, discount: 550000 },
    { from: 'Huambo (Caála)', to: 'Luena (Moxico CFB)', km: 680, estPrice: 2200000, discount: 680000 },
  ];

  // Pricing calculation
  const cargoInfo = CARGO_TYPES.find((c) => c.id === selectedCargo) || CARGO_TYPES[0];
  const baseDistance = origin.includes('Huambo') || destination.includes('Huambo') ? 540 : 
                       origin.includes('Dondo') || destination.includes('Dondo') ? 165 : 32;
  
  const grossEstimatedPrice = Math.round((baseDistance * cargoInfo.baseRatePerKm * (weightTons / 15)) / 1000) * 1000;
  // "Freta Já" Super Discount: matching with trucks already in route!
  const emptyReturnSaving = Math.round(grossEstimatedPrice * 0.32);
  const finalPriceKz = grossEstimatedPrice - emptyReturnSaving;

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);

    // Simulate Yango style rapid dispatch & corridor matching
    setTimeout(() => {
      setIsSearching(false);
      setOrderConfirmed(true);
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#FFC300', '#FF7A00', '#10B981']
      });

      if (onOrderCreated) {
        onOrderCreated({
          origin,
          destination,
          cargo: cargoInfo.name,
          weightTons,
          finalPriceKz,
          savings: emptyReturnSaving,
        });
      }
    }, 1400);
  };

  return (
    <div className="w-full flex flex-col gap-4 text-zinc-100">
      {/* Top Banner: Concept Explanation */}
      <div className="flex items-center justify-between bg-zinc-900/90 border border-zinc-800 rounded-xl px-4 py-3 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#FFC300] flex items-center justify-center text-black font-extrabold text-sm shadow">
            FJ
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white tracking-tight">FRETA JÁ • CLIENTE</span>
              <span className="px-2 py-0.5 rounded-full bg-[#FFC300]/20 text-[#FFC300] text-[10px] font-bold uppercase tracking-wider">
                Estilo Yango Pesado
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              Economize até 35% conectando-se a camiões pesados que já estão na sua rota.
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={onNavigateToFretador}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200 transition-colors"
          >
            <span>Ver como Fretador</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Form Box: Estilo Yango */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
        {/* Yellow Accent Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#FFC300]"></div>

        <form onSubmit={handleOrderSubmit} className="space-y-5">
          {/* 1. Origem e Destino ("De onde para onde?") */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-zinc-400 tracking-wider uppercase flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#FFC300]" />
                De onde para onde?
              </label>
              <span className="text-[11px] text-zinc-500 font-mono">Angola Trans-Corredor</span>
            </div>

            <div className="relative flex flex-col gap-2.5 bg-black/50 p-3 rounded-xl border border-zinc-800/80">
              {/* Origin */}
              <div className="flex items-center gap-3">
                <div className="w-6 flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full border-2 border-[#FFC300] bg-zinc-900"></div>
                  <div className="w-0.5 h-6 bg-zinc-700 my-0.5"></div>
                </div>
                <div className="flex-1">
                  <label className="text-[10px] text-zinc-400 font-medium block">PONTO DE RECOLHA</label>
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full bg-transparent text-sm font-semibold text-white focus:outline-none placeholder:text-zinc-600"
                    placeholder="Ex: Porto de Luanda, Viana..."
                    required
                    id="input-origin"
                  />
                </div>
              </div>

              {/* Destination */}
              <div className="flex items-center gap-3">
                <div className="w-6 flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-[#FFC300] shadow-[0_0_8px_#FFC300]"></div>
                </div>
                <div className="flex-1">
                  <label className="text-[10px] text-zinc-400 font-medium block">PONTO DE ENTREGA</label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full bg-transparent text-sm font-semibold text-white focus:outline-none placeholder:text-zinc-600"
                    placeholder="Ex: Huambo, Moxico, Dondo..."
                    required
                    id="input-destination"
                  />
                </div>
              </div>
            </div>

            {/* Quick Route Presets */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] text-zinc-500 font-medium mr-1">Rotas Populares:</span>
              {presets.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setOrigin(p.from);
                    setDestination(p.to);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-[11px] font-medium text-zinc-300 transition-colors flex items-center gap-1"
                >
                  <span>{p.from.split(' ')[0]}</span>
                  <ArrowRight className="w-2.5 h-2.5 text-zinc-500" />
                  <span>{p.to.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Tipo de Carga e Peso */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Cargo Type Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 tracking-wider uppercase">
                Tipo de Carga
              </label>
              <div className="grid grid-cols-2 gap-2">
                {CARGO_TYPES.slice(0, 4).map((cargo) => {
                  const isSelected = selectedCargo === cargo.id;
                  return (
                    <button
                      key={cargo.id}
                      type="button"
                      onClick={() => {
                        setSelectedCargo(cargo.id);
                        setWeightTons(cargo.defaultTonnage);
                      }}
                      className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between h-18 ${
                        isSelected
                          ? 'bg-[#FFC300]/10 border-[#FFC300] text-white'
                          : 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                      }`}
                    >
                      <span className="text-[11px] font-semibold line-clamp-1">{cargo.name}</span>
                      <div className="flex items-center justify-between text-[10px] text-zinc-500">
                        <span>{cargo.category}</span>
                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#FFC300]"></span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Weight Slider */}
            <div className="space-y-2 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-zinc-400 tracking-wider uppercase flex items-center gap-1.5">
                  <Weight className="w-3.5 h-3.5 text-[#FFC300]" />
                  Peso da Carga
                </label>
                <span className="text-sm font-extrabold text-[#FFC300] font-mono">
                  {weightTons} Toneladas
                </span>
              </div>

              <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-800 space-y-3">
                <input
                  type="range"
                  min="2"
                  max="40"
                  step="1"
                  value={weightTons}
                  onChange={(e) => setWeightTons(Number(e.target.value))}
                  className="w-full accent-[#FFC300] cursor-pointer"
                  id="range-weight"
                />
                <div className="flex justify-between text-[10px] font-mono text-zinc-500">
                  <span>2t (Leve)</span>
                  <span>15t (Médio)</span>
                  <span>25t (Semirreboque)</span>
                  <span>40t (Máximo)</span>
                </div>
              </div>

              {/* Truck Vehicle Type Preference */}
              <div className="flex items-center gap-2">
                {[
                  { id: 'porta_contentor', label: 'Porta-Contentor' },
                  { id: 'carreta', label: 'Carreta Basculante' },
                  { id: 'plataforma', label: 'Plataforma Aberta' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedTruckType(item.id as any)}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-[10px] font-semibold border transition-all ${
                      selectedTruckType === item.id
                        ? 'bg-zinc-800 text-white border-zinc-600'
                        : 'bg-zinc-950 text-zinc-500 border-zinc-800'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Estimativa de Preço & Match de Rota (O Diferencial FRETA JÁ) */}
          <div className="bg-gradient-to-r from-zinc-950 via-black to-zinc-950 p-4 rounded-xl border border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs text-zinc-400 font-medium">Preço Estimado c/ FRETA JÁ:</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-extrabold flex items-center gap-1">
                  <TrendingDown className="w-3 h-3" />
                  Economia de {(emptyReturnSaving).toLocaleString('pt-PT')} Kz
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-white font-mono tracking-tight">
                  {finalPriceKz.toLocaleString('pt-PT')} <span className="text-sm text-[#FFC300]">Kz</span>
                </span>
                <span className="text-xs text-zinc-500 line-through">
                  {grossEstimatedPrice.toLocaleString('pt-PT')} Kz
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#FFC300]" />
                Camião já em rota encontrado num raio de 5km • Retorno vazio evitado
              </p>
            </div>

            {/* Live Route Intelligence Tag */}
            <div className="flex items-center gap-2 bg-zinc-900 px-3 py-2 rounded-lg border border-zinc-800">
              <Clock className="w-4 h-4 text-[#FFC300]" />
              <div className="text-right sm:text-left">
                <div className="text-[10px] text-zinc-400">Tempo estimado</div>
                <div className="text-xs font-bold text-white">
                  {baseDistance > 200 ? '7h 30min' : '1h 15min'}
                </div>
              </div>
            </div>
          </div>

          {/* 4. BOTÃO AMARELO OBRIGATÓRIO: "PEDIR FRETE AGORA" */}
          <button
            type="submit"
            disabled={isSearching}
            className="w-full py-4 px-6 rounded-xl bg-[#FFC300] hover:bg-[#ffcd1a] active:scale-[0.99] text-black font-extrabold text-base uppercase tracking-wider shadow-[0_4px_20px_rgba(255,195,0,0.3)] transition-all flex items-center justify-center gap-3 disabled:opacity-75 cursor-pointer"
            id="btn-pedir-frete-agora"
          >
            {isSearching ? (
              <>
                <div className="w-5 h-5 border-3 border-black border-t-transparent rounded-full animate-spin"></div>
                <span>LOCALIZANDO CAMIÕES NA SUA ROTA...</span>
              </>
            ) : (
              <>
                <Zap className="w-5 h-5 fill-black" />
                <span>PEDIR FRETE AGORA</span>
              </>
            )}
          </button>
        </form>

        {/* Confirmation Modal / Toast */}
        {orderConfirmed && (
          <div className="mt-4 p-4 rounded-xl bg-emerald-950/70 border border-emerald-500/50 flex items-start gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="text-sm font-bold text-emerald-200">
                Pedido FRETA JÁ confirmado com Sucesso!
              </h4>
              <p className="text-xs text-emerald-300/80 mt-0.5">
                Camião Volvo FH (LD-44-89-HT) aceitou o match de rota no corredor Luanda-Dondo. Preço com 32% de desconto garantido.
              </p>
              <div className="mt-2.5 flex items-center gap-3">
                <button
                  onClick={onNavigateToFretador}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold transition-colors"
                >
                  Ver no Painel do Fretador
                </button>
                <button
                  onClick={() => setOrderConfirmed(false)}
                  className="text-xs text-emerald-400 hover:underline"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
