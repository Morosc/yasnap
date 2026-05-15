export const EXTENSION_NAME = 'Yandex Maps Position Tracker';

export const GRID_SIZES = [5, 10, 15, 20];
export const DEFAULT_GRID_SIZE = 10;
export const DEFAULT_RADIUS_KM = 5;

export const TIMEOUT_PAGE_LOAD = 10000;
export const TIMEOUT_SEARCH = 8000;
export const TIMEOUT_CARD_DETECTION = 5000;

export const MAX_CONCURRENT_TABS = 3;
export const MAX_RETRY_ATTEMPTS = 3;
export const RETRY_DELAYS = [1000, 2000, 4000];

export const STORAGE_KEYS = {
  CARD_INFO: 'card_info',
  GRID_CONFIG: 'grid_config',
  GRID_POINTS: 'grid_points',
  PROCESSING_STATE: 'processing_state',
  RESULTS: 'results',
  SESSIONS: 'sessions',
  DEBUG_LOG: 'debug_log',
} as const;

export const YANDEX_MAPS_BASE_URL = 'https://yandex.ru/maps';

export const DEFAULT_ZOOM = 18;
