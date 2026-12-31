import React, { useState, useEffect } from 'react';
import { ScreenMode, Truck, RouteOpportunity } from './types';
import { MOCK_TRUCKS, INITIAL_OPPORTUNITIES } from './data/mockData';
import { InteractiveMap } from './components/InteractiveMap';
import { ClientScreen } from './components/ClientScreen';
import { TransporterScreen } from './components/TransporterScreen';
import { DriverScreen } from './components/DriverScreen';
import { PitchModeModal } from './components/PitchModeModal';
import { Navbar } from './components/Navbar';
import { 
  Radio, 
  Sparkles, 
  TrendingUp, 
  Sliders, 
  Info, 
  Play, 
  Pause, 
  RotateCcw,
  CheckCircle2,
  ShieldCheck,
  Fuel,
  Maximize2
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenMode>('fretador');
  const [fleet, setFleet] = useState<Truck[]>(MOCK_TRUCKS);
  const [selectedTruck, setSelectedTruck] = useState<Truck>(MOCK_TRUCKS[0]);
  const [opportunities, setOpportunities] = useState<RouteOpportunity[]>(INITIAL_OPPORTUNITIES);
  const [isSentToDriver, setIsSentToDriver] = useState(true);
  const [isDetourAccepted, setIsDetourAccepted] = useState(false);
  const [driverStep, setDriverStep] = useState<'aviso_recebido' | 'aceito_a_caminho' | 'cheguei_recolha' | 'entregue_sucesso'>('aviso_recebido');
  
  // 🌟 FUNÇÃO ESTRELA: Raio de busca 5km configurável
  const [radiusKm, setRadiusKm] = useState<number>(5);
  const [truckProgress, setTruckProgress] = useState<number>(42); // around Dondo (EN-230)
  const [isSimulatingMove, setIsSimulatingMove] = useState(false);
  const [isPitchActive, setIsPitchActive] = useState(false);
  const [viewLayout, setViewLayout] = useState<'split' | 'single'>('split');

  // Truck auto-progress simulation loop
  useEffect(() => {
    if (!isSimulatingMove) return;

    const interval = setInterval(() => {
      setTruckProgress((prev) => {
        if (prev >= 98) return 10;
        return prev + 1;
      });
    }, 400);

    return () => clearInterval(interval);
  }, [isSimulatingMove]);

  // Handler when Fretador sends to driver
  const handleSendToDriver = (oppIds: string[]) => {
    setIsSentToDriver(true);
    setOpportunities((prev) =>
      prev.map((o) => (oppIds.includes(o.id) ? { ...o, status: 'enviado_ao_motorista' } : o))
    );
  };

  // Handler when Motorista accepts detour
  const handleAcceptDetour = () => {
    setIsDetourAccepted(true);
    setOpportunities((prev) =>
      prev.map((o) => (o.id === 'OPP-01' ? { ...o, status: 'aceito' } : o))
    );
  };

  // Reset demo simulation
  const handleResetSimulation = () => {
    setIsDetourAccepted(false);
    setIsSentToDriver(false);
    setDriverStep('aviso_recebido');
    setTruckProgress(38);
    setOpportunities(INITIAL_OPPORTUNITIES);
    setActiveScreen('cliente');
  };

  // Handler for actions triggered by 30s Pitch Walkthrough
  const handlePitchAction = (action: string) => {
    if (action === 'simulate_client_order') {
      // client screen action
    } else if (action === 'simulate_fretador_dispatch') {
      setIsSentToDriver(true);
    } else if (action === 'simulate_driver_accept') {
      setIsDetourAccepted(true);
      setDriverStep('aceito_a_caminho');
    } else if (action === 'simulate_driver_delivered') {
      setDriverStep('entregue_sucesso');
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.6 },
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0f12] text-zinc-100 flex flex-col font-sans">
      {/* 1. Header Navigation Bar */}
      <Navbar
        activeScreen={activeScreen}
        onSelectScreen={(s) => setActiveScreen(s)}
        onOpenPitchMode={() => setIsPitchActive(true)}
        isPitchActive={isPitchActive}
        viewLayout={viewLayout}
        onToggleViewLayout={() => setViewLayout((l) => (l === 'split' ? 'single' : 'split'))}
      />

      {/* 🌟 2. FUNÇÃO ESTRELA BANNER (Raio 5km & Cálculo de Lucro Extra) */}
      <div className="bg-gradient-to-r from-zinc-950 via-black to-zinc-950 border-b border-zinc-800/80 px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#FFC300]/15 border border-[#FFC300]/30 text-[#FFC300] font-black">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span>FUNÇÃO ESTRELA FRETA JÁ</span>
            </div>
            <p className="text-zinc-300 hidden sm:block">
              Enquanto o camião viaja de <strong>Luanda (A) ➔ Huambo (B)</strong>, o app monitora cargas num raio de{' '}
              <strong className="text-[#FFC300]">{radiusKm} km</strong> da rota.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Radius Slider */}
            <div className="flex items-center gap-2 bg-zinc-900 px-2.5 py-1 rounded-lg border border-zinc-800">
              <span className="text-[11px] text-zinc-400">Raio:</span>
              <input
                type="range"
                min="2"
                max="10"
                step="1"
                value={radiusKm}
                onChange={(e) => setRadiusKm(Number(e.target.value))}
                className="w-16 accent-[#FFC300] cursor-pointer"
                title="Ajustar raio de varredura"
              />
              <span className="text-white font-bold font-mono">{radiusKm} km</span>
            </div>

            {/* Calculated extra profit badge */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-extrabold font-mono">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+350.000 Kz EXTRA</span>
            </div>

            {/* Simulation Play / Pause Button */}
            <button
              onClick={() => setIsSimulatingMove(!isSimulatingMove)}
              className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition-colors flex items-center gap-1"
              title={isSimulatingMove ? 'Pausar movimento do camião' : 'Simular camião em movimento'}
            >
              {isSimulatingMove ? <Pause className="w-3.5 h-3.5 text-[#FFC300]" /> : <Play className="w-3.5 h-3.5" />}
              <span className="text-[10px] font-semibold">{isSimulatingMove ? 'Pausar' : 'Andar'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Main Workspace Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-5 flex flex-col gap-4">
        {viewLayout === 'split' ? (
          /* Desktop Split View: Map on Left (or Top on mobile), Active Screen on Right */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Column: Interactive Map (7 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              <div className="h-[440px] sm:h-[520px] lg:h-[640px] w-full relative shadow-2xl rounded-2xl border border-zinc-800 overflow-hidden">
                <InteractiveMap
                  activeScreen={activeScreen}
                  activeTruck={selectedTruck}
                  opportunities={opportunities}
                  show5kmRadius={true}
                  truckProgress={truckProgress}
                  isSimulating={isSimulatingMove}
                  isDetourAccepted={isDetourAccepted}
                  heightClass="h-full"
                />
              </div>

              {/* Map Context Bar */}
              <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-zinc-400">Camião Selecionado:</span>
                  <strong className="text-white font-mono">{selectedTruck.plate}</strong>
                  <span className="text-zinc-500">• {selectedTruck.model}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-zinc-400">Rota Principal:</span>
                  <span className="text-blue-400 font-bold">Luanda ➔ Huambo (540 km)</span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-zinc-400">Desvio:</span>
                  <span className="text-[#FF6B00] font-bold">+3.1 km (Dondo)</span>
                </div>
              </div>
            </div>

            {/* Right Column: Active Interactive Screen (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {activeScreen === 'cliente' && (
                <ClientScreen
                  onNavigateToFretador={() => setActiveScreen('fretador')}
                />
              )}

              {activeScreen === 'fretador' && (
                <TransporterScreen
                  fleet={fleet}
                  selectedTruck={selectedTruck}
                  onSelectTruck={(t) => setSelectedTruck(t)}
                  opportunities={opportunities}
                  onSendToDriver={handleSendToDriver}
                  onNavigateToDriver={() => setActiveScreen('motorista')}
                  isSentToDriver={isSentToDriver}
                />
              )}

              {activeScreen === 'motorista' && (
                <DriverScreen
                  truck={selectedTruck}
                  opportunity={opportunities[0]}
                  isDetourAccepted={isDetourAccepted}
                  onAcceptDetour={handleAcceptDetour}
                  driverStep={driverStep}
                  onChangeDriverStep={setDriverStep}
                  onResetSimulation={handleResetSimulation}
                />
              )}
            </div>
          </div>
        ) : (
          /* Single View Focus: Centered Phone/App Experience */
          <div className="max-w-2xl mx-auto w-full space-y-4">
            <div className="h-[280px] w-full relative shadow-xl rounded-2xl border border-zinc-800 overflow-hidden">
              <InteractiveMap
                activeScreen={activeScreen}
                activeTruck={selectedTruck}
                opportunities={opportunities}
                show5kmRadius={true}
                truckProgress={truckProgress}
                isSimulating={isSimulatingMove}
                isDetourAccepted={isDetourAccepted}
                heightClass="h-full"
              />
            </div>

            {activeScreen === 'cliente' && (
              <ClientScreen onNavigateToFretador={() => setActiveScreen('fretador')} />
            )}

            {activeScreen === 'fretador' && (
              <TransporterScreen
                fleet={fleet}
                selectedTruck={selectedTruck}
                onSelectTruck={(t) => setSelectedTruck(t)}
                opportunities={opportunities}
                onSendToDriver={handleSendToDriver}
                onNavigateToDriver={() => setActiveScreen('motorista')}
                isSentToDriver={isSentToDriver}
              />
            )}

            {activeScreen === 'motorista' && (
              <DriverScreen
                truck={selectedTruck}
                opportunity={opportunities[0]}
                isDetourAccepted={isDetourAccepted}
                onAcceptDetour={handleAcceptDetour}
                driverStep={driverStep}
                onChangeDriverStep={setDriverStep}
                onResetSimulation={handleResetSimulation}
              />
            )}
          </div>
        )}
      </main>

      {/* 4. Automated 30-Second Investor Pitch Walkthrough Modal */}
      <PitchModeModal
        isOpen={isPitchActive}
        onClose={() => setIsPitchActive(false)}
        onSelectScreen={(s) => setActiveScreen(s)}
        onTriggerAction={handlePitchAction}
        activeScreen={activeScreen}
      />

      {/* 5. Footer with Angola Logistical Summary */}
      <footer className="w-full bg-black border-t border-zinc-900 py-4 px-4 text-center text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            <strong>FRETA JÁ</strong> © 2026 • Plataforma de Logística Pesada Inteligente para Angola (Luanda, Viana, Huambo, Moxico)
          </span>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-zinc-400">Design Minimalista Yango (#FFC300)</span>
            <span>•</span>
            <span className="text-emerald-400 font-semibold">Tese: Retorno Vazio Zero</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
