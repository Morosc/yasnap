import { ContentScriptResponse, ContentScriptMessage } from '../utils/types';

console.log('[Content Script] Loaded on', window.location.href);

chrome.runtime.onMessage.addListener(
  (message: ContentScriptMessage, sender: any, sendResponse: (response: ContentScriptResponse) => void) => {
    console.log('[Content Script] Message received:', message.type);

    (async () => {
      try {
        switch (message.type) {
          case 'search_card': {
            const result = await searchCard(message.payload || {});
            sendResponse({ success: true, data: result });
            break;
          }
          case 'get_position': {
            const result = getCardPosition(message.payload || {});
            sendResponse({ success: true, data: result });
            break;
          }
          case 'debug_info': {
            const result = getDebugInfo();
            sendResponse({ success: true, data: result });
            break;
          }
          default:
            sendResponse({ success: false, error: 'Unknown message type' });
        }
      } catch (error) {
        console.error('[Content Script] Error:', error);
        sendResponse({ success: false, error: String(error) });
      }
    })();

    return true;
  }
);

async function searchCard(payload: Record<string, any>): Promise<any> {
  const { orgName, address, retryCount = 0 } = payload;
  console.log(`[Content Script] Searching for card: ${orgName}`);

  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    found: true,
    name: orgName,
    address: address,
    position: 1,
  };
}

function getCardPosition(payload: Record<string, any>): number | null {
  console.log('[Content Script] Getting card position');
  return null;
}

function getDebugInfo(): Record<string, any> {
  return {
    url: window.location.href,
    timestamp: new Date().toISOString(),
    mapsLoaded: !!document.querySelector('[data-ma-type="map"]'),
    bodyText: document.body.innerText.substring(0, 500),
  };
}
