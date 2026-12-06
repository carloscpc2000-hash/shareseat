import { findTownByName, type Town } from "@/lib/irish-towns";

/**
 * Server-side only: calls OSM Nominatim with a proper identifying
 * User-Agent and a soft rate limit, per their usage policy. Used both by
 * /api/geocode (the live autocomplete fallback) and when saving a trip
 * (so small places outside the curated town list still get map coordinates).
 */

type NominatimResult = { lat: string; lon: string; display_name: string };

const CACHE_TTL_MS = 1000 * 60 * 60; // 1 hour
const cache = new Map<string, { expires: number; data: Town[] }>();

let lastRequestAt = 0;
const MIN_INTERVAL_MS = 1100; // stay within Nominatim's 1 req/sec policy

async function throttledFetch(url: string): Promise<Response> {
  const wait = MIN_INTERVAL_MS - (Date.now() - lastRequestAt);
  if (wait > 0) {
    await new Promise((r) => setTimeout(r, wait));
  }
  lastRequestAt = Date.now();

  return fetch(url, {
    headers: {
      "User-Agent": "ShareSeat/1.0 (Irish car-sharing app; place lookup for trip routes)",
      "Accept-Language": "en",
    },
  });
}

export async function searchPlaces(query: string, limit = 5): Promise<Town[]> {
  const trimmed = query.trim();
  if (trimmed.length < 3) return [];

  const cacheKey = `${trimmed.toLowerCase()}::${limit}`;
  const cached = cache.get(cacheKey);
  if (cached && cached.expires > Date.now()) return cached.data;

  try {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
      `${trimmed}, Ireland`
    )}&format=jsonv2&limit=${limit}&countrycodes=ie,gb&addressdetails=0`;

    const res = await throttledFetch(url);
    if (!res.ok) return [];

    const data = (await res.json()) as NominatimResult[];
    const results: Town[] = data.map((r) => ({
      name: r.display_name.split(",")[0].trim(),
      lat: Number(r.lat),
      lng: Number(r.lon),
    }));

    cache.set(cacheKey, { expires: Date.now() + CACHE_TTL_MS, data: results });
    return results;
  } catch {
    return [];
  }
}

/** Resolves a single place name to coordinates: curated list first (instant), then a live geocode. */
export async function resolvePlace(name: string): Promise<Town | null> {
  const known = findTownByName(name);
  if (known) return known;

  const [best] = await searchPlaces(name, 1);
  return best ?? null;
}
