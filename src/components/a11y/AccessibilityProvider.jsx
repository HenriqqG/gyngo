import { createContext, useContext, useEffect, useState } from "react";

const A11yContext = createContext(null);
const STORAGE_KEY = "gyngo-a11y";

export function useA11y() {
  return useContext(A11yContext);
}

export function AccessibilityProvider({ children }) {
  const [highContrast, setHighContrast] = useState(false);
  const [fontScale, setFontScale] = useState(100);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Lê a preferência salva só no navegador, depois da montagem (evita divergência na hidratação).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const prefs = JSON.parse(raw);
        if (typeof prefs.highContrast === "boolean") setHighContrast(prefs.highContrast);
        if (typeof prefs.fontScale === "number") setFontScale(prefs.fontScale);
        if (typeof prefs.reduceMotion === "boolean") setReduceMotion(prefs.reduceMotion);
      }
    } catch {
      /* preferências indisponíveis */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("contrast", highContrast);
    root.classList.toggle("reduce-motion", reduceMotion);
    root.style.fontSize = `${fontScale}%`;
    if (loaded) {
      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ highContrast, fontScale, reduceMotion })
        );
      } catch {
        /* armazenamento bloqueado */
      }
    }
  }, [highContrast, fontScale, reduceMotion, loaded]);

  const increaseFont = () => setFontScale((v) => Math.min(130, v + 10));
  const decreaseFont = () => setFontScale((v) => Math.max(90, v - 10));
  const resetPreferences = () => {
    setHighContrast(false);
    setFontScale(100);
    setReduceMotion(false);
  };

  return (
    <A11yContext.Provider
      value={{
        highContrast,
        setHighContrast,
        fontScale,
        increaseFont,
        decreaseFont,
        reduceMotion,
        setReduceMotion,
        resetPreferences,
      }}
    >
      {children}
    </A11yContext.Provider>
  );
}