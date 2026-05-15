import { GridPoint, GridConfig } from './types';

const EARTH_RADIUS_KM = 6371;

function degreesToRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const dLat = degreesToRadians(lat2 - lat1);
  const dLon = degreesToRadians(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(degreesToRadians(lat1)) *
      Math.cos(degreesToRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

function getPointAtDistance(centerLat: number, centerLon: number, distanceKm: number, bearing: number): [number, number] {
  const lat1 = degreesToRadians(centerLat);
  const lon1 = degreesToRadians(centerLon);
  const bearing_rad = degreesToRadians(bearing);
  const d = distanceKm / EARTH_RADIUS_KM;

  const lat2 = Math.asin(
    Math.sin(lat1) * Math.cos(d) +
    Math.cos(lat1) * Math.sin(d) * Math.cos(bearing_rad)
  );

  const lon2 = lon1 +
    Math.atan2(
      Math.sin(bearing_rad) * Math.sin(d) * Math.cos(lat1),
      Math.cos(d) - Math.sin(lat1) * Math.sin(lat2)
    );

  return [lat2 * (180 / Math.PI), lon2 * (180 / Math.PI)];
}

export function generateGridPoints(config: GridConfig): GridPoint[] {
  const { size, centerLat, centerLon, radiusKm } = config;
  const points: GridPoint[] = [];

  const rows = size;
  const cols = size;
  const stepDistance = (radiusKm * 2) / (size - 1);

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const offsetRow = row - (rows - 1) / 2;
      const offsetCol = col - (cols - 1) / 2;

      const distanceNorth = offsetRow * stepDistance;
      const distanceEast = offsetCol * stepDistance;

      const [latNorth, lonNorth] = getPointAtDistance(
        centerLat,
        centerLon,
        Math.abs(distanceNorth),
        distanceNorth >= 0 ? 0 : 180
      );

      const [latFinal, lonFinal] = getPointAtDistance(
        latNorth,
        lonNorth,
        Math.abs(distanceEast),
        distanceEast >= 0 ? 90 : 270
      );

      points.push({
        id: `${row}-${col}`,
        lat: parseFloat(latFinal.toFixed(6)),
        lon: parseFloat(lonFinal.toFixed(6)),
        status: 'pending',
      });
    }
  }

  return points;
}

export function getGridBounds(points: GridPoint[]): { minLat: number; maxLat: number; minLon: number; maxLon: number } {
  if (points.length === 0) {
    return { minLat: 0, maxLat: 0, minLon: 0, maxLon: 0 };
  }

  let minLat = points[0].lat;
  let maxLat = points[0].lat;
  let minLon = points[0].lon;
  let maxLon = points[0].lon;

  for (const point of points) {
    minLat = Math.min(minLat, point.lat);
    maxLat = Math.max(maxLat, point.lat);
    minLon = Math.min(minLon, point.lon);
    maxLon = Math.max(maxLon, point.lon);
  }

  return { minLat, maxLat, minLon, maxLon };
}

export function normalizeCoordinates(lat: number, lon: number): [number, number] {
  const normalizedLat = Math.max(-90, Math.min(90, lat));
  const normalizedLon = ((lon + 180) % 360) - 180;
  return [normalizedLat, normalizedLon];
}
