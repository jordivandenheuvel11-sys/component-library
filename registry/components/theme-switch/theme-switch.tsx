"use client";
import styles from "./theme-switch.module.css";

export function ThemeSwitch({ theme, onThemeChange }: { theme: "light" | "dark"; onThemeChange: (theme: "light" | "dark") => void }) {
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button type="button" className={styles.switch} onClick={() => onThemeChange(next)} aria-label={next === "dark" ? "Donker thema" : "Licht thema"}>
      {theme === "dark" ? "Licht" : "Donker"}
    </button>
  );
}
