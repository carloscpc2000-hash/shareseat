"use client";

import { useId, useState } from "react";
import { IRISH_TOWNS, type Town } from "@/lib/irish-towns";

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
  /** Fired when the user picks a known town from the list (not on free typing). */
  onSelect?: (town: Town) => void;
}) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(-1);
  const listId = useId();

  const query = value.trim().toLowerCase();
  const matches =
    query.length > 0
      ? IRISH_TOWNS.filter((town) => town.name.toLowerCase().includes(query)).slice(0, 8)
      : [];
  const showList = open && matches.length > 0;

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
          if (!showList) return;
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
        </ul>
      )}
    </div>
  );
}
