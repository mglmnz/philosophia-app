export type ThemeMode = "light" | "dark" | "system" | "auto";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "philosophia:theme-mode";
export const DEFAULT_MODE: ThemeMode = "auto";

// Local-clock dark window: 18:00–05:59 inclusive.
const DARK_HOURS = (h: number) => h >= 18 || h < 6;

export function resolveTheme(mode: ThemeMode, now: Date = new Date(), prefersDark = false): ResolvedTheme {
  switch (mode) {
    case "light":  return "light";
    case "dark":   return "dark";
    case "system": return prefersDark ? "dark" : "light";
    case "auto":   return DARK_HOURS(now.getHours()) ? "dark" : "light";
  }
}

// Returns the next Date at which the auto resolution would flip.
// Used by the provider to schedule a re-evaluation without polling.
export function nextAutoFlip(now: Date = new Date()): Date {
  const next = new Date(now);
  next.setMinutes(0, 0, 0);
  const h = now.getHours();
  if (h < 6)         next.setHours(6);
  else if (h < 18)   next.setHours(18);
  else { next.setDate(next.getDate() + 1); next.setHours(6); }
  return next;
}
