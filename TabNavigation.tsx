export interface CardInfo {
  name: string;
  address: string;
  reviewCount: number;
  lat: number;
  lon: number;
  originalUrl: string;
}

export interface GridPoint {
  id: string;
  lat: number;
  lon: number;
  status: 'pending' | 'processing' | 'completed' | 'error';
  position?: number;
  error?: string;
  timestamp?: number;
}

export interface GridConfig {
  size: number;
  centerLat: number;
  centerLon: number;
  radiusKm: number;
}

export interface ProcessingState {
  isRunning: boolean;
  mode: 'automatic' | 'manual';
  currentCardInfo?: CardInfo;
  currentGrid?: GridPoint[];
  completedCount: number;
  errorCount: number;
  results: ProcessingResult[];
}

export interface ProcessingResult {
  gridPointId: string;
  lat: number;
  lon: number;
  position: number | null;
  error: string | null;
  timestamp: number;
  mode: 'automatic' | 'manual';
}

export interface ContentScriptMessage {
  type: 'search_card' | 'get_position' | 'debug_info';
  payload?: Record<string, any>;
}

export interface ContentScriptResponse {
  success: boolean;
  data?: any;
  error?: string;
}
