import { CardInfo } from './types';

export function parseYandexMapsUrl(url: string): Partial<CardInfo> | null {
  try {
    const urlObj = new URL(url);

    if (!urlObj.hostname.includes('yandex.') || !url.includes('/maps')) {
      return null;
    }

    const params = new URLSearchParams(urlObj.search);
    let lat = 0;
    let lon = 0;
    let name = '';
    let address = '';
    let reviewCount = 0;

    // Parse coordinates from URL or hash
    if (params.has('ll')) {
      const ll = params.get('ll')!.split(',');
      lon = parseFloat(ll[0]);
      lat = parseFloat(ll[1]);
    } else if (params.has('z')) {
      // Try to extract from hash or path
      const hashPart = urlObj.hash;
      if (hashPart.includes('ll=')) {
        const llMatch = hashPart.match(/ll=([\d.-]+),([\d.-]+)/);
        if (llMatch) {
          lon = parseFloat(llMatch[1]);
          lat = parseFloat(llMatch[2]);
        }
      }
    }

    // Extract org name from path or search
    const pathMatch = urlObj.pathname.match(/\/org\/(.*)/);
    if (pathMatch) {
      name = decodeURIComponent(pathMatch[1].split('?')[0]).replace(/\//g, ' ');
    }

    // Try to extract from search params or hash
    if (params.has('text')) {
      name = decodeURIComponent(params.get('text')!);
    }

    return {
      name: name || 'Organization',
      address: address || 'Address not parsed',
      reviewCount: reviewCount,
      lat: lat || 55.7558,
      lon: lon || 37.6173,
      originalUrl: url,
    };
  } catch (error) {
    console.error('Failed to parse URL:', error);
    return null;
  }
}

export function generateMapsUrl(lat: number, lon: number, zoom: number = 18): string {
  return `${import.meta.env.VITE_YANDEX_MAPS_URL || 'https://yandex.ru/maps'}/?ll=${lon},${lat}&z=${zoom}`;
}

export function isValidYandexMapsUrl(url: string): boolean {
  try {
    const urlObj = new URL(url);
    return (urlObj.hostname.includes('yandex.') || urlObj.hostname.includes('maps.yandex')) &&
           url.includes('/maps');
  } catch {
    return false;
  }
}

export function extractOrgIdFromUrl(url: string): string | null {
  try {
    const match = url.match(/\/org\/([a-z0-9_-]+)/i);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}
