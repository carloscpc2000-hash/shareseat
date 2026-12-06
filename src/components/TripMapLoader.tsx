"use client";

import dynamic from "next/dynamic";
import type { MapRoute } from "./TripMap";

const TripMap = dynamic(() => import("./TripMap"), {
  ssr: false,
  loading: () => (
    <div className="h-80 w-full animate-pulse rounded-lg border border-border-subtle bg-surface" />
  ),
});

export function TripMapLoader({ routes, height }: { routes: MapRoute[]; height?: number }) {
  return <TripMap routes={routes} height={height} />;
}
