"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeSwitch } from "@/registry/components/theme-switch/theme-switch";
import { Kbd } from "@/registry/components/kbd/kbd";
import { useTheme } from "./theme-provider";

export function SiteHeader({ onSearch }: { onSearch: () => void }) {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  return (
    <header className="topbar">
      <Link className="brand" href="/">
        <span className="brand-mark" aria-hidden="true" />
        Lumen
      </Link>
      <nav className="nav-pill" aria-label="Bibliotheek">
        <Link href="/components" aria-current={pathname.startsWith("/components") ? "page" : undefined}>Componenten</Link>
        <Link href="/blocks" aria-current={pathname.startsWith("/blocks") ? "page" : undefined}>Blokken</Link>
        <Link href="/screens" aria-current={pathname.startsWith("/screens") ? "page" : undefined}>Schermen</Link>
        <Link href="/docs/introduction" aria-current={pathname.startsWith("/docs") ? "page" : undefined}>Docs</Link>
      </nav>
      <div className="top-actions">
        <button type="button" className="search-btn" onClick={onSearch}>
          Zoeken <Kbd>⌘K</Kbd>
        </button>
        <ThemeSwitch theme={theme} onThemeChange={setTheme} />
      </div>
    </header>
  );
}
