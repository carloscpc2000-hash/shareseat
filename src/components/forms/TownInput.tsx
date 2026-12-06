"use client";

import { useEffect, useId, useRef, useState } from "react";
import { IRISH_TOWNS, type Town } from "@/lib/irish-towns";

const DEBOUNCE_MS = 400;
const MIN_LIVE_QUERY_LENGTH = 3;

export function TownInput({
  name,
  placeholder,
  defaultValue = "",
  required = false,
  onSelect,
}: {
  name: string;
  placeholder?: string;
  defaultValue?: string;
  required?: boolean;
  /** Fired when the user picks a town from the list (not on free typing). */
  onSelect?: (town: Town) => void;
}) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(-1);
  const [liveMatches, setLiveMatches] = useState<Town[]>([]);
  const [searching, setSearching] = useState(false);
  const listId = useId();
  const requestIdRef = useRef(0);

  const query = value.trim().toLowerCase();
  const localMatches =
    query.length > 0
      ? IRISH_TOWNS.filter((town) => town.name.toLowerCase().includes(query)).slice(0, 5)
      : [];

  // Gated here (not in the effect) so a short query reads as "no live
  // results yet" without needing an extra setState to clear stale ones.
  const effectiveLiveMatches = query.length >= MIN_LIVE_QUERY_LENGTH ? liveMatches : [];
  const knownNames = new Set(localMatches.map((t) => t.name.toLowerCase()));
  const matches = [
    ...localMatches,
    ...effectiveLiveMatches.filter((t) => !knownNames.has(t.name.toLowerCase())),
  ].slice(0, 8);
  const showList = open && (matches.length > 0 || searching);

  // Small places (villages, townlands) aren't in the curated list — after a
  // short pause in typing, fall back to a live search covering all of
  // Ireland via our /api/geocode proxy (OSM Nominatim).
  useEffect(() => {
    if (query.length < MIN_LIVE_QUERY_LENGTH) {
      return;
    }

    const requestId = ++requestIdRef.current;
    // Signals the start of a fetch this same effect is about to kick off —
    // the standard "begin loading" sync, not incidental derived state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSearching(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/geocode?q=${encodeURIComponent(query)}`);
        const data = (await res.json()) as { results: Town[] };
        if (requestIdRef.current === requestId) {
          setLiveMatches(data.results ?? []);
        }
      } catch {
        if (requestIdRef.current === requestId) setLiveMatches([]);
      } finally {
        if (requestIdRef.current === requestId) setSearching(false);
      }
    }, DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [query]);

  function selectTown(town: Town) {
    setValue(town.name);
    setOpen(false);
    setHighlighted(-1);
    onSelect?.(town);
  }

  return (
    <div className="relative">
      <input
        type="text"
        name={name}
        placeholder={placeholder}
        value={value}
        required={required}
        autoComplete="off"
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        className="w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
        onChange={(e) => {
          setValue(e.target.value);
          setOpen(true);
          setHighlighted(-1);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => {
          // Delay closing so a click on an option registers first.
          setTimeout(() => setOpen(false), 100);
        }}
        onKeyDown={(e) => {
          if (!showList || matches.length === 0) return;
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setHighlighted((h) => Math.min(h + 1, matches.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setHighlighted((h) => Math.max(h - 1, 0));
          } else if (e.key === "Enter" && highlighted >= 0) {
            e.preventDefault();
            selectTown(matches[highlighted]);
          } else if (e.key === "Escape") {
            setOpen(false);
          }
        }}
      />
      {showList && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-20 mt-1 max-h-56 w-full overflow-auto rounded-md border border-border-subtle bg-white text-sm shadow-md"
        >
          {matches.map((town, i) => (
            <li
              key={town.name}
              role="option"
              aria-selected={i === highlighted}
              className={`cursor-pointer px-3 py-2 ${
                i === highlighted ? "bg-brand-light" : "hover:bg-surface"
              }`}
              onMouseDown={(e) => {
                e.preventDefault();
                selectTown(town);
              }}
            >
              {town.name}
            </li>
          ))}
          {searching && (
            <li className="px-3 py-2 text-xs text-foreground/40">Searching more places…</li>
          )}
        </ul>
      )}
    </div>
  );
}
