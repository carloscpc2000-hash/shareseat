import { NextRequest, NextResponse } from "next/server";
import { searchPlaces } from "@/lib/geocode";

/**
 * Live autocomplete fallback for places outside the curated IRISH_TOWNS list
 * (small villages/townlands Ireland has tens of thousands of). The browser
 * calls this instead of Nominatim directly — see lib/geocode.ts for the
 * User-Agent + rate-limit handling Nominatim's usage policy requires.
 */
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") ?? "";
  const results = await searchPlaces(q, 5);
  return NextResponse.json({ results });
}
