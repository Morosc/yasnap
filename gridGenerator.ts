import { STORAGE_KEYS, MAX_CONCURRENT_TABS } from '../utils/constants';
import { ProcessingState, GridPoint } from '../utils/types';

console.log('[Background Service Worker] Started');

interface TabState {
  tabId: number;
  status: 'idle' | 'loading' | 'processing' | 'completed';
  gridPointId?: string;
}

const activeTabs: Map<number, TabState> = new Map();
const tabQueue: GridPoint[] = [];

chrome.tabs.onRemoved.addListener((tabId) => {
  console.log('[Background] Tab closed:', tabId);
  activeTabs.delete(tabId);
  processQueue();
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
  if (changeInfo.status === 'complete') {
    const tabState = activeTabs.get(tabId);
    if (tabState) {
      tabState.status = 'processing';
      console.log('[Background] Tab loaded and ready for processing:', tabId);
    }
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  (async () => {
    try {
      switch (message.type) {
        case 'get_status':
          const status = await getProcessingStatus();
          sendResponse({ success: true, data: status });
          break;
        case 'start_processing':
          const started = await startProcessing(message.payload);
          sendResponse({ success: true, data: started });
          break;
        case 'pause_processing':
          pauseProcessing();
          sendResponse({ success: true });
          break;
        case 'stop_processing':
          stopProcessing();
          sendResponse({ success: true });
          break;
        case 'report_result':
          await reportResult(message.payload);
          sendResponse({ success: true });
          break;
        default:
          sendResponse({ success: false, error: 'Unknown message type' });
      }
    } catch (error) {
      console.error('[Background] Error:', error);
      sendResponse({ success: false, error: String(error) });
    }
  })();

  return true;
});

async function getProcessingStatus(): Promise<ProcessingState | null> {
  return new Promise((resolve) => {
    chrome.storage.local.get(STORAGE_KEYS.PROCESSING_STATE, (result) => {
      resolve(result[STORAGE_KEYS.PROCESSING_STATE] || null);
    });
  });
}

async function startProcessing(payload: Record<string, any>): Promise<boolean> {
  console.log('[Background] Starting processing with grid points:', payload.gridPoints?.length);
  tabQueue.length = 0;
  tabQueue.push(...payload.gridPoints);
  processQueue();
  return true;
}

function pauseProcessing(): void {
  console.log('[Background] Pausing processing');
}

function stopProcessing(): void {
  console.log('[Background] Stopping processing');
  activeTabs.forEach((_, tabId) => {
    chrome.tabs.remove(tabId, () => {});
  });
  activeTabs.clear();
}

async function reportResult(payload: Record<string, any>): Promise<void> {
  console.log('[Background] Result reported:', payload);
}

function processQueue(): void {
  if (activeTabs.size >= MAX_CONCURRENT_TABS || tabQueue.length === 0) {
    return;
  }

  const point = tabQueue.shift();
  if (!point) return;

  const mapsUrl = `https://yandex.ru/maps/?ll=${point.lon},${point.lat}&z=18`;

  chrome.tabs.create({ url: mapsUrl, active: false }, (tab: any) => {
    try {
      if (tab?.id) {
        activeTabs.set(tab.id, {
          tabId: tab.id,
          status: 'loading',
          gridPointId: point.id,
        });
        console.log('[Background] Created tab for processing:', tab.id, point.id);
      }
    } catch (error) {
      console.error('[Background] Error creating tab:', error);
    }
  });
}
