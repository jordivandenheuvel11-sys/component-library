"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { SearchPalette } from "./search-palette";
import { SiteHeader } from "./site-header";
import { ThemeProvider } from "./theme-provider";

export function AppShell({ children }: { children: ReactNode }) {
  const [search, setSearch] = useState(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "/" && !(event.target instanceof HTMLInputElement) && !(event.target instanceof HTMLTextAreaElement)) {
        event.preventDefault();
        setSearch(true);
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearch(true);
      }
      if (event.key === "Escape") setSearch(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <ThemeProvider>
      <div className="shell">
        <SiteHeader onSearch={() => setSearch(true)} />
        {children}
        <SearchPalette open={search} onClose={() => setSearch(false)} />
      </div>
    </ThemeProvider>
  );
}
