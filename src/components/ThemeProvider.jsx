"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import {
  applyTheme,
  readThemeFromClient,
  setStoredTheme,
  subscribeTheme,
} from "@/lib/themeSync";

const ThemeContext = createContext({
  theme: "dark",
  setTheme: () => {},
  toggleTheme: () => {},
});

const getServerSnapshot = () => "dark";

export function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    readThemeFromClient,
    getServerSnapshot
  );

  // Sync CSS vars, root attrs, and optional light override sheet on mount & change
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const setTheme = useCallback((nextTheme) => {
    setStoredTheme(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    const current = readThemeFromClient();
    setStoredTheme(current === "dark" ? "light" : "dark");
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
