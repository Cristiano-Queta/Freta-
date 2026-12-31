export type ScreenMode = 'cliente' | 'fretador' | 'motorista';

export interface LocationPoint {
  id: string;
  name: string;
  province: string;
  type: 'hub' | 'industria' | 'porto' | 'armazem' | 'mina';
  x: number; // coordinate on map canvas (0 to 1000)
  y: number; // coordinate on map canvas (0 to 1000)
}

export interface CargoType {
  id: string;
  name: string;
  iconName: string;
  category: string;
  defaultTonnage: number;
  baseRatePerKm: number; // in Kwanzas
}

export interface Truck {
  id: string;
  plate: string;
  model: string;
  driverName: string;
  driverPhone: string;
  capacityTon: number;
  currentLoadTon: number;
  status: 'em_rota_com_espaco' | 'voltando_vazio' | 'carregado_100' | 'disponivel';
  fixedContract?: {
    client: string;
    origin: string;
    destination: string;
    revenueKz: number;
  };
  currentLocation: { x: number; y: number; name: string };
  destination: { x: number; y: number; name: string };
  fuelEfficiency: string;
}

export interface RouteOpportunity {
  id: string;
  title: string;
  cargo: string;
  tonnage: number;
  clientName: string;
  pickupLocation: string;
  dropoffLocation: string;
  pickupCoords: { x: number; y: number };
  dropoffCoords: { x: number; y: number };
  detourKm: number;
  detourMinutes: number;
  grossRevenueKz: number;
  fuelCostKz: number;
  netProfitKz: number;
  urgency: 'alta' | 'media' | 'normal';
  status: 'pendente' | 'enviado_ao_motorista' | 'aceito' | 'coletado' | 'entregue';
}

export interface ClientFreightRequest {
  id: string;
  origin: string;
  destination: string;
  cargoType: string;
  weightTons: number;
  truckPreference: string;
  estimatedCostKz: number;
  estimatedHours: number;
  distanceKm: number;
  emptyTruckDiscountKz: number;
  status: 'digitando' | 'buscando' | 'confirmado';
}

export interface PitchStep {
  id: number;
  timeRange: string;
  title: string;
  persona: ScreenMode;
  description: string;
  highlightText: string;
}
