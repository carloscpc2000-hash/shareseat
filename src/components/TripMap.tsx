"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export type MapPoint = { name: string; lat: number; lng: number };
export type MapRoute = { origin: MapPoint; destination?: MapPoint };

const IRELAND_CENTER: L.LatLngTuple = [53.4, -8.0];

function pinIcon(color: string) {
  // White outline so the pin stays legible over varied satellite imagery
  // (fields, water, rooftops), not just a flat-colour basemap.
  return L.divIcon({
    className: "",
    html: `<svg width="24" height="32" viewBox="0 0 24 32" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 1C5.9 1 1 5.9 1 12c0 8.3 11 19 11 19s11-10.7 11-19c0-6.1-4.9-11-11-11z" fill="${color}" stroke="white" stroke-width="2"/>
      <circle cx="12" cy="12" r="4.5" fill="white"/>
    </svg>`,
    iconSize: [24, 32],
    iconAnchor: [12, 32],
    tooltipAnchor: [0, -30],
  });
}

const originIcon = pinIcon("#0f766e");
const destinationIcon = pinIcon("#0b5a53");

// Leaflet sets string tooltip content via innerHTML with no sanitization —
// place names can be free text typed by a driver, so build a plain text
// node instead of handing Leaflet a string to parse as HTML.
function textNode(text: string): HTMLSpanElement {
  const span = document.createElement("span");
  span.textContent = text;
  return span;
}

export function TripMap({
  routes,
  height = 320,
}: {
  routes: MapRoute[];
  height?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const map = L.map(containerRef.current, {
      scrollWheelZoom: false,
      attributionControl: true,
    }).setView(IRELAND_CENTER, 6.3);

    // Satellite imagery (free, no API key) + a labels/roads overlay on top,
    // same "hybrid" look as Google/Apple Maps satellite view.
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      {
        attribution:
          "Tiles &copy; Esri — Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community",
        maxZoom: 19,
      }
    ).addTo(map);

    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 19, opacity: 0.9 }
    ).addTo(map);

    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const layer = L.layerGroup().addTo(map);
    const bounds: L.LatLngTuple[] = [];

    for (const route of routes) {
      const { origin, destination } = route;
      L.marker([origin.lat, origin.lng], { icon: originIcon })
        .bindTooltip(textNode(origin.name))
        .addTo(layer);
      bounds.push([origin.lat, origin.lng]);

      if (destination) {
        L.marker([destination.lat, destination.lng], { icon: destinationIcon })
          .bindTooltip(textNode(destination.name))
          .addTo(layer);
        const points: L.LatLngTuple[] = [
          [origin.lat, origin.lng],
          [destination.lat, destination.lng],
        ];
        // A white "casing" underneath keeps the route line legible over
        // busy satellite imagery, the same trick most satellite map UIs use.
        L.polyline(points, { color: "white", weight: 5, opacity: 0.9 }).addTo(layer);
        L.polyline(points, {
          color: "#0f766e",
          weight: 3,
          dashArray: "1 9",
          opacity: 0.95,
        }).addTo(layer);
        bounds.push([destination.lat, destination.lng]);
      }
    }

    if (bounds.length === 1) {
      map.setView(bounds[0], 11);
    } else if (bounds.length > 1) {
      map.fitBounds(bounds, { padding: [32, 32], maxZoom: 10 });
    } else {
      map.setView(IRELAND_CENTER, 6.3);
    }

    return () => {
      layer.remove();
    };
  }, [routes]);

  return (
    <div
      ref={containerRef}
      style={{ height }}
      className="w-full overflow-hidden rounded-lg border border-border-subtle"
    />
  );
}

export default TripMap;
