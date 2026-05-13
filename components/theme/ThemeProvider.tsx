"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_MODE,
  THEME_STORAGE_KEY,
  resolveTheme,
  nextAutoFlip,
  type ResolvedTheme,
  type ThemeMode,
} from "@/lib/theme";

interface ThemeCtx {
  mode: ThemeMode;
  resolved: ResolvedTheme;
  setMode: (m: ThemeMode) => void;
}

const Ctx = createContext<ThemeCtx | null>(null);

function applyClass(theme: ResolvedTheme) {
  const html = document.documentElement;
  html.classList.toggle("dark", theme === "dark");
  html.style.colorScheme = theme;
}

function readStoredMode(): ThemeMode {
  if (typeof window === "undefined") return DEFAULT_MODE;
  const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (raw === "light" || raw === "dark" || raw === "system" || raw === "auto") return raw;
  return DEFAULT_MODE;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(DEFAULT_MODE);
  const [resolved, setResolved] = useState<ResolvedTheme>("light");

  // Hydrate from localStorage once on mount.
  useEffect(() => {
    setModeState(readStoredMode());
  }, []);

  // Recompute resolved theme whenever mode changes — and set up listeners.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const compute = () => resolveTheme(mode, new Date(), mq.matches);

    const tick = () => {
      const next = compute();
      setResolved(next);
      applyClass(next);
    };
    tick();

    let flipTimer: number | undefined;
    if (mode === "auto") {
      const ms = nextAutoFlip().getTime() - Date.now();
      flipTimer = window.setTimeout(tick, ms + 1000);
    }

    const onSys = () => { if (mode === "system") tick(); };
    mq.addEventListener("change", onSys);

    return () => {
      mq.removeEventListener("change", onSys);
      if (flipTimer) window.clearTimeout(flipTimer);
    };
  }, [mode]);

  const setMode = useCallback((m: ThemeMode) => {
    setModeState(m);
    try { window.localStorage.setItem(THEME_STORAGE_KEY, m); } catch { /* private mode */ }
  }, []);

  const value = useMemo(() => ({ mode, resolved, setMode }), [mode, resolved, setMode]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useTheme(): ThemeCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error("useTheme must be used within ThemeProvider");
  return v;
}
