"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { catalog, itemHref, kindLabel } from "@/lib/catalog";
import { usePresence } from "@/registry/lib/use-presence";

export function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const { present, leaving } = usePresence(open);
  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.filter((item) => !q || item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q) || item.id.includes(q)).slice(0, 8);
  }, [query]);

  if (!present) return null;

  function go(index: number) {
    const item = matches[index];
    if (!item) return;
    onClose();
    router.push(itemHref(item));
  }

  return (
    <div className="palette" data-leaving={leaving || undefined} onClick={onClose} role="presentation">
      <div className="palette-panel" onClick={(event) => event.stopPropagation()} role="dialog" aria-label="Zoek in de bibliotheek">
        <input
          autoFocus={typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setActive((value) => Math.min(matches.length - 1, value + 1));
            }
            if (event.key === "ArrowUp") {
              event.preventDefault();
              setActive((value) => Math.max(0, value - 1));
            }
            if (event.key === "Enter") {
              event.preventDefault();
              go(active);
            }
          }}
          placeholder="Zoek componenten, blokken en schermen"
        />
        {matches.length ? matches.map((item, index) => (
          <button
            key={item.id}
            type="button"
            data-active={index === active}
            onMouseEnter={() => setActive(index)}
            onClick={() => go(index)}
          >
            <span>{item.title}</span>
            <em>{kindLabel(item.kind)}</em>
          </button>
        )) : <p>Geen resultaten. Pas de zoekterm aan.</p>}
      </div>
    </div>
  );
}
