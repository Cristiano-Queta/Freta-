import React, { useState, useEffect } from 'react';
import { Truck, RouteOpportunity } from '../types';
import { ANGOLA_LOCATIONS } from '../data/mockData';
import { 
  Navigation, 
  MapPin, 
  Layers, 
  Maximize2, 
  ZoomIn, 
  ZoomOut, 
  Radio, 
  ShieldCheck, 
  Zap,
  RotateCcw
} from 'lucide-react';

interface InteractiveMapProps {
  activeScreen: 'cliente' | 'fretador' | 'motorista';
  activeTruck?: Truck;
  opportunities?: RouteOpportunity[];
  show5kmRadius?: boolean;
  selectedOpportunityId?: string | null;
  onSelectOpportunity?: (id: string) => void;
  truckProgress?: number; // 0 to 100% along route
  isSimulating?: boolean;
  isDetourAccepted?: boolean;
  onMapClickLocation?: (locationName: string) => void;
  heightClass?: string;
  zoomLevel?: 'national' | 'corridor' | 'driver_focus';
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  activeScreen,
  activeTruck,
  opportunities = [],
  show5kmRadius = true,
  selectedOpportunityId,
  onSelectOpportunity,
  truckProgress = 32,
  isSimulating = false,
  isDetourAccepted = false,
  onMapClickLocation,
  heightClass = 'h-full',
  zoomLevel = 'corridor',
}) => {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [mapStyle, setMapStyle] = useState<'yango_dark' | 'yango_clean'>('yango_dark');
  const [radarPulse, setRadarPulse] = useState(0);

  // Radar pulse effect
  useEffect(() => {
    const interval = setInterval(() => {
      setRadarPulse((prev) => (prev + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Main Route: Luanda -> Viana -> Catete -> Dondo -> Quibala -> Waku Kungo -> Huambo
  // Route coordinates on 1000x800 canvas:
  const mainRoutePoints = [
    { x: 220, y: 180, name: 'Porto de Luanda' },
    { x: 275, y: 225, name: 'Viana Polo' },
    { x: 340, y: 255, name: 'Catete' },
    { x: 420, y: 310, name: 'Dondo' },
    { x: 460, y: 410, name: 'Quibala' },
    { x: 490, y: 480, name: 'Waku Kungo' },
    { x: 470, y: 590, name: 'Huambo' },
  ];

  // Detour points when extra freight accepted:
  // Detour goes from Dondo to a factory nearby (+3km) then back to Quibala
  const detourPoint1 = { x: 445, y: 345, name: 'Desvio Extra 1 (+3km): Armazém Kwanza' };
  const detourPoint2 = { x: 520, y: 510, name: 'Desvio Extra 2 (+2.4km): AgroSul' };

  // Generate SVG path for primary route (Blue)
  const mainPathD = mainRoutePoints.reduce((acc, pt, idx) => {
    return idx === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
  }, '');

  // Secondary route to Moxico (Luena)
  const eastPathD = `M 470 590 L 590 560 L 740 520`;

  // Detour route path (Orange)
  const detourPathD = `M 420 310 Q 455 330, 445 345 T 460 410`;

  // Calculate truck position along route based on truckProgress (0 to 100)
  const getPositionOnPath = (pct: number) => {
    // If detour accepted and progress is in Dondo segment, divert to orange waypoint
    if (isDetourAccepted && pct > 35 && pct < 60) {
      const subPct = (pct - 35) / 25;
      return {
        x: 420 + (detourPoint1.x - 420) * Math.sin(subPct * Math.PI) + (460 - 420) * subPct,
        y: 310 + (detourPoint1.y - 310) * Math.sin(subPct * Math.PI) + (410 - 310) * subPct,
        angle: 45,
      };
    }

    // Default main route interpolation
    const totalSegments = mainRoutePoints.length - 1;
    const scaled = (pct / 100) * totalSegments;
    const segIndex = Math.min(Math.floor(scaled), totalSegments - 1);
    const segT = scaled - segIndex;

    const p1 = mainRoutePoints[segIndex];
    const p2 = mainRoutePoints[segIndex + 1];

    const x = p1.x + (p2.x - p1.x) * segT;
    const y = p1.y + (p2.y - p1.y) * segT;
    const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x) * (180 / Math.PI);

    return { x, y, angle };
  };

  const truckPos = getPositionOnPath(truckProgress);

  // Focus pan to truck when in driver screen
  useEffect(() => {
    if (activeScreen === 'motorista') {
      // center around truckPos
      const targetX = 500 - truckPos.x * 1.3;
      const targetY = 400 - truckPos.y * 1.3;
      setPan({ x: targetX, y: targetY });
      setZoom(1.35);
    } else if (activeScreen === 'cliente') {
      setPan({ x: 120, y: 80 });
      setZoom(1.2);
    } else {
      // Fretador: overview of Angola corridor
      setPan({ x: 20, y: 0 });
      setZoom(1.05);
    }
  }, [activeScreen, isDetourAccepted]);

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <div 
      className={`relative w-full ${heightClass} overflow-hidden rounded-2xl select-none ${
        mapStyle === 'yango_dark' ? 'bg-[#0f1115]' : 'bg-[#e5e9f0]'
      }`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Top Floating Map Controls */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-black/85 backdrop-blur-md rounded-full border border-zinc-800 text-xs font-semibold text-white shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 -ml-2.5"></span>
          <span>Rede Rodoviária Angola</span>
          <span className="text-zinc-500 font-normal">|</span>
          <span className="text-[#FFC300]">GPS Ativo</span>
        </div>

        {/* 5km Radius Corridor Badge */}
        {show5kmRadius && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FFC300]/15 border border-[#FFC300]/40 rounded-full text-xs font-bold text-[#FFC300] backdrop-blur-md shadow-md animate-pulse">
            <Radio className="w-3.5 h-3.5 animate-spin" />
            <span>Varredura Ativa: Raio 5km</span>
          </div>
        )}
      </div>

      {/* Map Style & Zoom Controls */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
        <div className="flex flex-col bg-black/85 backdrop-blur-md rounded-xl border border-zinc-800 overflow-hidden shadow-lg">
          <button
            onClick={() => setZoom((z) => Math.min(z + 0.2, 2.5))}
            className="p-2.5 text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors"
            title="Aumentar Zoom"
            id="btn-map-zoom-in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <div className="h-[1px] bg-zinc-800"></div>
          <button
            onClick={() => setZoom((z) => Math.max(z - 0.2, 0.8))}
            className="p-2.5 text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors"
            title="Diminuir Zoom"
            id="btn-map-zoom-out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <div className="h-[1px] bg-zinc-800"></div>
          <button
            onClick={() => {
              setZoom(1);
              setPan({ x: 0, y: 0 });
            }}
            className="p-2.5 text-zinc-300 hover:text-[#FFC300] hover:bg-zinc-800 transition-colors"
            title="Redefinir Visão"
            id="btn-map-reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={() => setMapStyle((s) => (s === 'yango_dark' ? 'yango_clean' : 'yango_dark'))}
          className="p-2.5 bg-black/85 backdrop-blur-md rounded-xl border border-zinc-800 text-zinc-300 hover:text-[#FFC300] shadow-lg transition-colors"
          title="Alternar estilo de mapa"
          id="btn-map-toggle-style"
        >
          <Layers className="w-4 h-4" />
        </button>
      </div>

      {/* SVG Canvas for High-Precision Map Render */}
      <svg
        viewBox="0 0 1000 750"
        className="w-full h-full cursor-grab active:cursor-grabbing transition-transform duration-75"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: 'center center',
        }}
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="primaryRouteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>

          <linearGradient id="detourRouteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF8C00" />
            <stop offset="100%" stopColor="#FF4500" />
          </linearGradient>

          <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke={mapStyle === 'yango_dark' ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.04)'}
              strokeWidth="1"
            />
          </pattern>

          {/* Radar Corridor Glow Filter */}
          <filter id="corridorGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="truckShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000" floodOpacity="0.5" />
          </filter>
        </defs>

        {/* Map Grid Background */}
        <rect width="1000" height="750" fill="url(#gridPattern)" />

        {/* Angolan Coastline & Topographic Silhouette (Stylized) */}
        <path
          d="M 120 40 C 180 80, 210 140, 215 180 C 220 220, 230 290, 250 350 C 270 420, 310 500, 320 560 C 330 620, 350 720, 340 750 L 0 750 L 0 40 Z"
          fill={mapStyle === 'yango_dark' ? '#0a192f15' : '#dbeafe'}
          stroke={mapStyle === 'yango_dark' ? '#1e3a8a33' : '#bfdbfe'}
          strokeWidth="2"
        />

        {/* Atlantic Ocean Label */}
        <text
          x="70"
          y="380"
          fill={mapStyle === 'yango_dark' ? '#3b82f633' : '#93c5fd'}
          fontSize="14"
          fontWeight="bold"
          letterSpacing="4"
          transform="rotate(-90 70 380)"
        >
          OCEANO ATLÂNTICO (ANGOLA)
        </text>

        {/* Secondary Highway Network (Thin Roads) */}
        <g stroke={mapStyle === 'yango_dark' ? '#27272a' : '#cbd5e1'} strokeWidth="2" fill="none">
          {/* EN-100 Coastal route to Lobito/Benguela */}
          <path d="M 220 180 L 250 340 L 290 450 L 330 550" strokeDasharray="3 3" />
          {/* Crossroad Malanje */}
          <path d="M 340 255 L 530 240 L 670 260" strokeDasharray="2 2" />
        </g>

        {/* 🌟 5KM BUFFER SCANNING CORRIDOR (Função Estrela) */}
        {show5kmRadius && (
          <g>
            {/* The 5km Buffer corridor along the highway */}
            <path
              d={mainPathD}
              fill="none"
              stroke="#FFC300"
              strokeWidth="48"
              strokeOpacity="0.08"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={mainPathD}
              fill="none"
              stroke="#FFC300"
              strokeWidth="24"
              strokeOpacity="0.12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Radar ring scanning near current truck position */}
            <circle
              cx={truckPos.x}
              cy={truckPos.y}
              r={40 + (radarPulse % 30)}
              fill="none"
              stroke="#FFC300"
              strokeWidth="1.5"
              strokeOpacity={0.7 - (radarPulse % 30) / 45}
            />
            <circle
              cx={truckPos.x}
              cy={truckPos.y}
              r={75}
              fill="#FFC300"
              fillOpacity="0.04"
              stroke="#FFC300"
              strokeWidth="1"
              strokeDasharray="4 4"
              strokeOpacity="0.4"
            />
            <text
              x={truckPos.x + 16}
              y={truckPos.y - 45}
              fill="#FFC300"
              fontSize="10"
              fontWeight="bold"
              letterSpacing="0.5"
            >
              RAIO DE CAPTURA 5KM
            </text>
          </g>
        )}

        {/* Secondary Highway to Moxico */}
        <path
          d={eastPathD}
          fill="none"
          stroke={mapStyle === 'yango_dark' ? '#3f3f46' : '#94a3b8'}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="6 6"
        />

        {/* 🛣️ MAIN PRIMARY ROUTE (ROTA PRINCIPAL EM AZUL) */}
        <g id="main-blue-route">
          {/* Outer glow/casing */}
          <path
            d={mainPathD}
            fill="none"
            stroke="#1d4ed8"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.5"
          />
          {/* Main Blue Ribbon */}
          <path
            d={mainPathD}
            fill="none"
            stroke="url(#primaryRouteGrad)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Road center dash animation */}
          <path
            d={mainPathD}
            fill="none"
            stroke="#93c5fd"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="8 12"
            opacity="0.8"
          />
        </g>

        {/* 🟠 EXTRA FREIGHT DETOUR (FRETES EXTRAS EM LARANJA NO CAMINHO) */}
        <g id="detour-orange-routes">
          {/* Detour 1: Catete / Dondo (+3km) */}
          <path
            d={detourPathD}
            fill="none"
            stroke="#FF6B00"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={isDetourAccepted ? 'none' : '6 6'}
          />

          {/* Animated pulses on detour waypoint */}
          <circle
            cx={detourPoint1.x}
            cy={detourPoint1.y}
            r="16"
            fill="#FF6B00"
            fillOpacity="0.2"
            className="animate-ping"
          />
          <circle
            cx={detourPoint1.x}
            cy={detourPoint1.y}
            r="7"
            fill="#FF6B00"
            stroke="#FFFFFF"
            strokeWidth="2"
          />

          {/* Label: Desvio +3km | +150k Kz */}
          <g
            transform={`translate(${detourPoint1.x + 12}, ${detourPoint1.y - 12})`}
            className="cursor-pointer"
            onClick={() => onSelectOpportunity && onSelectOpportunity('OPP-01')}
          >
            <rect
              x="-6"
              y="-14"
              width="156"
              height="28"
              rx="6"
              fill="#18181b"
              stroke="#FF6B00"
              strokeWidth="1.5"
            />
            <text x="4" y="4" fill="#FF6B00" fontSize="11" fontWeight="800">
              DESVIO +3.1 km
            </text>
            <text x="86" y="4" fill="#10B981" fontSize="11" fontWeight="bold">
              +180.000 Kz
            </text>
          </g>

          {/* Detour 2: Waku Kungo (+2.4km) */}
          <g transform={`translate(${detourPoint2.x - 140}, ${detourPoint2.y - 20})`}>
            <rect
              x="0"
              y="0"
              width="144"
              height="26"
              rx="6"
              fill="#18181b"
              stroke="#FFC300"
              strokeWidth="1.5"
            />
            <text x="8" y="17" fill="#FFC300" fontSize="10" fontWeight="bold">
              +2.4km • AgroSul (+170k)
            </text>
          </g>
          <circle
            cx={detourPoint2.x}
            cy={detourPoint2.y}
            r="6"
            fill="#FFC300"
            stroke="#000"
            strokeWidth="1.5"
          />
        </g>

        {/* 📍 CITIES & STRATEGIC LOGISTICS HUBS */}
        {ANGOLA_LOCATIONS.map((loc) => {
          const isMainRoute = mainRoutePoints.some((p) => p.name.includes(loc.name.split(' ')[0]));
          const isHuamboOrLuanda = loc.id.includes('luanda') || loc.id.includes('huambo') || loc.id.includes('viana');

          return (
            <g
              key={loc.id}
              transform={`translate(${loc.x}, ${loc.y})`}
              className="cursor-pointer group"
              onClick={() => onMapClickLocation && onMapClickLocation(loc.name)}
            >
              {/* Hub Base Glow */}
              <circle
                r={isHuamboOrLuanda ? 7 : 4.5}
                fill={isHuamboOrLuanda ? '#FFC300' : isMainRoute ? '#60A5FA' : '#71717A'}
                stroke="#09090B"
                strokeWidth="2"
              />

              {/* Pin Ring for Big Cities */}
              {isHuamboOrLuanda && (
                <circle
                  r="12"
                  fill="none"
                  stroke="#FFC300"
                  strokeWidth="1.5"
                  opacity="0.6"
                />
              )}

              {/* City Name Label */}
              <text
                x={isHuamboOrLuanda ? 14 : 10}
                y="4"
                fill={
                  mapStyle === 'yango_dark'
                    ? isHuamboOrLuanda
                      ? '#FFFFFF'
                      : '#A1A1AA'
                    : '#0F172A'
                }
                fontSize={isHuamboOrLuanda ? '12' : '10'}
                fontWeight={isHuamboOrLuanda ? 'bold' : '500'}
                letterSpacing="0.2"
                className="drop-shadow-md select-none group-hover:fill-[#FFC300]"
              >
                {loc.name}
              </text>
            </g>
          );
        })}

        {/* 🚚 MOVING TRUCK (O CAMIÃO EM TEMPO REAL) */}
        <g
          id="active-animated-truck"
          transform={`translate(${truckPos.x}, ${truckPos.y})`}
          filter="url(#truckShadow)"
        >
          {/* Rotating Heading Compass & Light Cone */}
          <g transform={`rotate(${truckPos.angle})`}>
            {/* Headlights beam */}
            <polygon
              points="14,-6 48,-16 48,16 14,6"
              fill="#FFC300"
              fillOpacity="0.2"
            />

            {/* Truck chassis */}
            <rect
              x="-18"
              y="-10"
              width="36"
              height="20"
              rx="4"
              fill="#18181B"
              stroke="#FFC300"
              strokeWidth="2"
            />
            {/* Cab */}
            <rect
              x="6"
              y="-8"
              width="10"
              height="16"
              rx="2"
              fill="#FFC300"
            />
            {/* Windshield */}
            <line x1="8" y1="-5" x2="8" y2="5" stroke="#000" strokeWidth="2" />

            {/* Wheels */}
            <rect x="-14" y="-12" width="6" height="3" rx="1" fill="#71717A" />
            <rect x="-14" y="9" width="6" height="3" rx="1" fill="#71717A" />
            <rect x="2" y="-12" width="6" height="3" rx="1" fill="#71717A" />
            <rect x="2" y="9" width="6" height="3" rx="1" fill="#71717A" />
          </g>

          {/* Floating Driver HUD Marker above truck */}
          <g transform="translate(-50, -38)">
            <rect
              x="0"
              y="0"
              width="104"
              height="24"
              rx="12"
              fill="#000000"
              stroke="#FFC300"
              strokeWidth="1.5"
            />
            <circle cx="12" cy="12" r="4" fill="#10B981" />
            <text x="22" y="16" fill="#FFFFFF" fontSize="10" fontWeight="bold">
              {activeTruck?.plate || 'LD-44-89-HT'}
            </text>
            <text x="82" y="16" fill="#FFC300" fontSize="9" fontWeight="800">
              68k/h
            </text>
          </g>
        </g>
      </svg>

      {/* Bottom Map Legend Overlay */}
      <div className="absolute bottom-4 left-4 z-20 flex flex-wrap items-center gap-2 pointer-events-none sm:pointer-events-auto">
        <div className="flex items-center gap-3 px-3 py-1.5 bg-black/85 backdrop-blur-md rounded-xl border border-zinc-800 text-[11px] font-medium text-zinc-300 shadow-xl">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-1.5 rounded-full bg-blue-600"></span>
            <span>Rota Principal Contratada</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-1.5 rounded-full bg-[#FF6B00]"></span>
            <span>Frete Extra (+3km / +150k Kz)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full border border-[#FFC300] bg-[#FFC300]/20"></span>
            <span>Varredura Inteligente (5km)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
