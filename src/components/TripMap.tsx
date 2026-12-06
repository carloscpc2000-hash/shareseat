"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export type MapPoint = { name: string; lat: number; lng: number };
export type MapRoute = { origin: MapPoint; destination?: MapPoint };

const IRELAND_CENTER: L.LatLngTuple = [53.4, -8.0];

function pinIcon(color: string) {
  return L.divIcon({
    className: "",
    html: `<svg width="22" height="30" viewBox="0 0 22 30" xmlns="http://www.w3.org/2000/svg">
      <path d="M11 0C4.9 0 0 4.9 0 11c0 8.3 11 19 11 19s11-10.7 11-19c0-6.1-4.9-11-11-11z" fill="${color}"/>
      <circle cx="11" cy="11" r="4.5" fill="white"/>
    </svg>`,
    iconSize: [22, 30],
    iconAnchor: [11, 30],
    tooltipAnchor: [0, -28],
  });
}

const originIcon = pinIcon("#0f766e");
const destinationIcon = pinIcon("#0b5a53");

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

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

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
        .bindTooltip(origin.name)
        .addTo(layer);
      bounds.push([origin.lat, origin.lng]);

      if (destination) {
        L.marker([destination.lat, destination.lng], { icon: destinationIcon })
          .bindTooltip(destination.name)
          .addTo(layer);
        L.polyline(
          [
            [origin.lat, origin.lng],
            [destination.lat, destination.lng],
          ],
          { color: "#0f766e", weight: 3, dashArray: "1 9", opacity: 0.8 }
        ).addTo(layer);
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
