export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "salmansync-theme";
const LIGHT_STYLE_ID = "salmansync-light-theme";

export const DARK_THEME_VARS: Record<string, string> = {
  "--bg-canvas": "#09090b",
  "--bg-surface": "#121216",
  "--bg-header": "rgba(9, 9, 11, 0.8)",
  "--bg-drawer": "rgba(9, 9, 11, 0.95)",
  "--text-primary": "#f4f4f5",
  "--text-muted": "#a1a1aa",
  "--border-subtle": "rgba(255, 255, 255, 0.08)",
  "--border-active": "rgba(255, 255, 255, 0.22)",
  "--surface-hover": "rgba(255, 255, 255, 0.04)",
  "--surface-active": "rgba(255, 255, 255, 0.08)",
  "--grid-line": "rgba(255, 255, 255, 0.055)",
  "--accent": "#ef4444",
  "--accent-strong": "#dc2626",
  "--accent-glow": "rgba(239, 68, 68, 0.25)",
  "--accent-soft": "rgba(239, 68, 68, 0.14)",
  "--accent-border": "rgba(239, 68, 68, 0.65)",
  "--svg-accent": "#ef4444",
  "--svg-bio-stroke": "#ffffff",
  "--bat-fill": "linear-gradient(180deg, #ffffff 0%, #e4e4e7 100%)",
  "--bat-label": "#09090b",
  "--bat-glow": "rgba(244, 244, 245, 0.28)",
  "--bat-hover-glow": "rgba(239, 68, 68, 0.35)",
  "--cv-bg":
    "linear-gradient(180deg, rgba(24, 24, 27, 0.92) 0%, rgba(14, 14, 17, 0.96) 100%)",
  "--cv-border": "rgba(255, 255, 255, 0.16)",
  "--strap-bg": "#dc2626",
  "--strap-pattern":
    "repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.22) 0px, rgba(255, 255, 255, 0.22) 2px, rgba(127, 29, 29, 0.45) 2px, rgba(127, 29, 29, 0.45) 8px)",
  "--strap-border": "rgba(248, 113, 113, 0.5)",
  "--strap-glow": "0 6px 18px rgba(220, 38, 38, 0.35)",
};

export const LIGHT_THEME_VARS: Record<string, string> = {
  "--bg-canvas": "#1f2226",
  "--bg-surface": "#121216",
  "--bg-header": "#09090b",
  "--bg-drawer": "#09090b",
  "--text-primary": "#f4f4f5",
  "--text-muted": "#a1a1aa",
  "--border-subtle": "rgba(255, 255, 255, 0.08)",
  "--border-active": "rgba(255, 255, 255, 0.45)",
  "--surface-hover": "rgba(255, 255, 255, 0.05)",
  "--surface-active": "rgba(255, 255, 255, 0.12)",
  "--grid-line": "rgba(243, 244, 246, 0.07)",
  "--accent": "#ffffff",
  "--accent-strong": "#e4e4e7",
  "--accent-glow": "rgba(255, 255, 255, 0.32)",
  "--accent-soft": "rgba(255, 255, 255, 0.14)",
  "--accent-border": "rgba(255, 255, 255, 0.65)",
  "--svg-accent": "#ffffff",
  "--svg-bio-stroke": "#f6f4ec",
  "--bat-fill": "#ffffff",
  "--bat-label": "#09090b",
  "--bat-glow": "rgba(255, 255, 255, 0.55)",
  "--bat-hover-glow": "rgba(255, 255, 255, 0.72)",
  "--cv-bg": "linear-gradient(180deg, #18181b 0%, #09090b 100%)",
  "--cv-border": "rgba(255, 255, 255, 0.22)",
  "--strap-bg": "#27272a",
  "--strap-pattern":
    "repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.24) 0px, rgba(255, 255, 255, 0.24) 2px, rgba(9, 9, 11, 0.55) 2px, rgba(9, 9, 11, 0.55) 8px)",
  "--strap-border": "rgba(255, 255, 255, 0.65)",
  "--strap-glow":
    "0 0 18px rgba(255, 255, 255, 0.55), 0 0 36px rgba(255, 255, 255, 0.22)",
};

/**
 * Light-mode surface/accent overrides injected only when light theme is active
 * so globals.css stays dark-base only and dark paints parse zero override CSS.
 */
const LIGHT_OVERRIDES_CSS = `
html.light main,
html.light section {
  background-color: #1f2226 !important;
  color: #f4f4f5;
}
html.light header,
html.light header nav[aria-label="Mobile Primary"] {
  background-color: #09090b !important;
  color: #ffffff !important;
  border-color: rgba(255, 255, 255, 0.08) !important;
}
html.light header [data-logo],
html.light header svg,
html.light header svg path,
html.light header svg rect,
html.light header svg polygon {
  color: #ffffff !important;
  fill: #ffffff !important;
}
html.light .batman-btn::before {
  background: #ffffff !important;
  filter: drop-shadow(0 0 14px rgba(255, 255, 255, 0.55)) !important;
}
html.light .batman-btn,
html.light .batman-btn__label {
  color: #09090b !important;
}
html.light [data-card="true"],
html.light .bg-\\[\\#121216\\],
html.light .bg-\\[\\#141418\\],
html.light .bg-\\[\\#0e0e12\\],
html.light .bg-\\[\\#0c0c10\\],
html.light .bg-\\[\\#101015\\],
html.light .bg-\\[\\#111116\\] {
  background-color: #121216 !important;
}
html.light [data-id-card="true"] {
  background: linear-gradient(180deg, #18181b 0%, #111115 100%) !important;
  color: #f4f4f5 !important;
  border-color: rgba(255, 255, 255, 0.18) !important;
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.85), 0 0 22px rgba(255, 255, 255, 0.16) !important;
}
html.light [data-id-card="true"] h3,
html.light [data-id-card="true"] strong {
  color: #f4f4f5 !important;
}
html.light [data-id-card="true"] p,
html.light [data-id-card="true"] span {
  color: #a1a1aa !important;
}
html.light .bg-red-500,
html.light .bg-red-500\\/15,
html.light .bg-red-500\\/10 {
  background-color: rgba(255, 255, 255, 0.16) !important;
}
html.light .text-red-300,
html.light .text-red-400,
html.light .text-red-500 {
  color: #f4f4f5 !important;
}
html.light .border-red-500,
html.light .border-red-500\\/40,
html.light .border-red-500\\/45,
html.light .border-red-500\\/50,
html.light .border-red-500\\/60,
html.light .border-red-500\\/75,
html.light .border-red-500\\/80 {
  border-color: #ffffff !important;
}
html.light .hover\\:border-zinc-400\\/75:hover,
html.light .hover\\:border-white\\/25:hover,
html.light .hover\\:border-red-500\\/50:hover,
html.light .hover\\:border-red-500\\/60:hover {
  border-color: #ffffff !important;
}
html.light [data-card="true"]:hover {
  border-color: #ffffff !important;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.65), 0 0 20px rgba(255, 255, 255, 0.22) !important;
}
/* White pills/badges -> #09090b ink */
html.light .bg-white,
html.light .bg-zinc-100,
html.light .bg-zinc-200,
html.light [data-location-pill="true"],
html.light span.bg-white,
html.light a.bg-white {
  background-color: #ffffff !important;
  color: #09090b !important;
  border-color: #ffffff !important;
}
html.light .bg-white *,
html.light .bg-zinc-100 *,
html.light .bg-zinc-200 *,
html.light [data-location-pill="true"] *,
html.light span.bg-white *,
html.light a.bg-white * {
  color: #09090b !important;
  fill: #09090b !important;
}
/* White dots across sections */
html.light [data-pill-dot="true"] {
  background-color: #ffffff !important;
  border-color: #ffffff !important;
  box-shadow: 0 0 8px rgba(255, 255, 255, 0.45) !important;
}
/* Dot inside Dhaka, BD white pill -> black (#09090b) */
html.light [data-location-pill="true"] [data-pill-dot="true"] {
  background-color: #09090b !important;
  border-color: #09090b !important;
  box-shadow: none !important;
}
/* Shipped badge & dot: transparent red bg with red border, text & dot */
html.light [data-status="shipped"] {
  background-color: rgba(239, 68, 68, 0.16) !important;
  border-color: rgba(239, 68, 68, 0.65) !important;
  color: #f87171 !important;
  box-shadow: 0 0 12px rgba(239, 68, 68, 0.25) !important;
}
html.light [data-status="shipped"] [data-status-dot="shipped"] {
  background-color: #ef4444 !important;
  border-color: #ef4444 !important;
  box-shadow: 0 0 8px rgba(239, 68, 68, 0.75) !important;
}
/* Live green badge & glow (#22c55e) — overrides dot rule above */
html.light [data-live="true"],
html.light .bg-emerald-500\\/15,
html.light .bg-emerald-500\\/20 {
  background-color: rgba(34, 197, 94, 0.16) !important;
  border-color: rgba(34, 197, 94, 0.65) !important;
  color: #22c55e !important;
}
html.light [data-live="true"] * {
  color: #22c55e !important;
}
html.light [data-live-dot="true"],
html.light [data-live="true"] [data-live-dot="true"],
html.light .bg-emerald-400.rounded-full,
html.light .bg-emerald-500.rounded-full {
  background-color: #22c55e !important;
  border-color: #22c55e !important;
  box-shadow: 0 0 10px rgba(34, 197, 94, 0.75) !important;
}
html.light .text-emerald-400,
html.light .text-emerald-500 {
  color: #22c55e !important;
}
/* Dissolve card: crisp white border, glow & dashed ring */
html.light [data-dissolve="true"],
html.light [data-dissolve="true"]:hover {
  border-color: rgba(255, 255, 255, 0.72) !important;
  box-shadow: 0 0 20px rgba(255, 255, 255, 0.18) !important;
}
html.light [data-dissolve-ring="true"] {
  border-color: rgba(255, 255, 255, 0.75) !important;
}
/* Contact: black BUILD corners & cursor with white outline */
html.light #contact [data-build-corner="true"] {
  background-color: #09090b !important;
  border-color: #09090b !important;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.65) !important;
}
html.light #contact [data-build-cursor="true"] path {
  fill: #09090b !important;
  stroke: #ffffff !important;
  stroke-width: 1.5px !important;
}
html.light #contact [data-avatar="true"] {
  background-color: #09090b !important;
  color: #ffffff !important;
  border: 1.5px solid #ffffff !important;
}
/* Contact Email CTA: hover circle white with #09090b fill:none arrow */
html.light #contact [data-email-cta="true"] {
  background-color: #18181b !important;
  color: #f4f4f5 !important;
  border-color: rgba(255, 255, 255, 0.25) !important;
}
html.light #contact [data-email-circle="true"] svg,
html.light #contact [data-email-circle="true"] svg path {
  fill: none !important;
  stroke: #f4f4f5 !important;
}
html.light #contact [data-email-cta="true"]:hover [data-email-circle="true"] {
  background-color: #ffffff !important;
  border-color: #ffffff !important;
}
html.light #contact [data-email-cta="true"]:hover [data-email-circle="true"] svg,
html.light #contact [data-email-cta="true"]:hover [data-email-circle="true"] svg path {
  fill: none !important;
  stroke: #09090b !important;
}
/* Contact NEW-MESSAGE.EML form: dark charcoal/obsidian (#121216) matching light theme */
html.light #contact form[data-contact-form="true"] {
  background: #121216 !important;
  color: #f4f4f5 !important;
  border: 1.5px solid rgba(255, 255, 255, 0.35) !important;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65), 0 0 28px rgba(255, 255, 255, 0.14) !important;
}
html.light #contact form[data-contact-form="true"] > div:first-child {
  background-color: #18181b !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14) !important;
  color: #a1a1aa !important;
}
html.light #contact form[data-contact-form="true"] > div:first-child span {
  color: #a1a1aa !important;
}
html.light #contact form[data-contact-form="true"] input,
html.light #contact form[data-contact-form="true"] textarea,
html.light #contact form[data-contact-form="true"] p,
html.light #contact form[data-contact-form="true"] span {
  color: #f4f4f5 !important;
}
html.light #contact form[data-contact-form="true"] label,
html.light #contact form[data-contact-form="true"] .text-zinc-500 {
  color: #a1a1aa !important;
}
html.light #contact form[data-contact-form="true"] input::placeholder,
html.light #contact form[data-contact-form="true"] textarea::placeholder {
  color: #a1a1aa !important;
}
html.light #contact form[data-contact-form="true"] button[type="submit"] {
  background-color: #ffffff !important;
  color: #09090b !important;
  border: 1.5px solid #ffffff !important;
  box-shadow: 0 0 18px rgba(255, 255, 255, 0.22) !important;
}
html.light #contact form[data-contact-form="true"] button[type="submit"] span,
html.light #contact form[data-contact-form="true"] button[type="submit"] svg {
  color: #09090b !important;
  stroke: #09090b !important;
}
html.light #contact form[data-contact-form="true"] button[type="submit"] span:last-child {
  background-color: rgba(9, 9, 11, 0.12) !important;
}
`;

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((cb) => cb());
}

export function readThemeFromClient(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "light" ? "light" : "dark";
  } catch {
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
  }
}

export function applyTheme(nextTheme: Theme): void {
  if (typeof document === "undefined") return;
  const resolved: Theme = nextTheme === "light" ? "light" : "dark";
  const root = document.documentElement;

  root.dataset.theme = resolved;
  root.classList.toggle("light", resolved === "light");
  root.classList.toggle("dark", resolved === "dark");
  root.style.colorScheme = resolved;

  const vars = resolved === "light" ? LIGHT_THEME_VARS : DARK_THEME_VARS;
  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value);
  }

  let styleEl = document.getElementById(LIGHT_STYLE_ID) as HTMLStyleElement | null;
  if (resolved === "light") {
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = LIGHT_STYLE_ID;
      styleEl.textContent = LIGHT_OVERRIDES_CSS;
      document.head.appendChild(styleEl);
    }
  } else if (styleEl) {
    styleEl.remove();
  }
}

export function setStoredTheme(nextTheme: Theme): void {
  const resolved: Theme = nextTheme === "light" ? "light" : "dark";
  applyTheme(resolved);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, resolved);
  } catch {
    // Ignore storage write errors in restricted contexts
  }
  notifyListeners();
}

export function subscribeTheme(callback: () => void): () => void {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_STORAGE_KEY) {
      applyTheme(readThemeFromClient());
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

/**
 * Tiny pre-paint head script preventing theme flash before hydration.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var k=${JSON.stringify(
  THEME_STORAGE_KEY
)};var t=localStorage.getItem(k)==="light"?"light":"dark";var r=document.documentElement;r.dataset.theme=t;r.classList.toggle("light",t==="light");r.classList.toggle("dark",t==="dark");r.style.colorScheme=t;if(t==="light"){var v=${JSON.stringify(
  LIGHT_THEME_VARS
)};for(var p in v){r.style.setProperty(p,v[p]);}var s=document.createElement("style");s.id=${JSON.stringify(
  LIGHT_STYLE_ID
)};s.textContent=${JSON.stringify(
  LIGHT_OVERRIDES_CSS
)};document.head.appendChild(s);}}catch(e){}})();`;
