"use client";

import { useTheme } from "@/components/ThemeProvider";

export default function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      aria-pressed={isLight}
      className={`theme-toggle-btn inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border px-3 font-mono text-[11px] font-semibold transition ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent-glow)]"
      />
      <span>{isLight ? "Forest Light" : "Dark"}</span>
      <span aria-hidden="true" className="text-xs leading-none">
        {isLight ? "☾" : "☀"}
      </span>
    </button>
  );
}