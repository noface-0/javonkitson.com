import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';

export type Theme = 'light' | 'ink';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  setTheme: () => {},
});

interface ThemeProviderProps {
  children: ReactNode;
}

const STORAGE_KEY = 'jk-theme';
const VALID: Theme[] = ['light', 'ink'];

// Storage can be blocked (private modes, strict cookie settings) and then
// throws on access. The theme still works for the visit; it just isn't kept.
function readStored(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStored(value: Theme) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // not persisted; nothing else to do
  }
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>('light');
  const [autoTheme, setAutoTheme] = useState<boolean>(true);
  // False until the first effect has read the visitor's theme. Until then the
  // data-theme set by the inline script in _document.tsx is left alone, so
  // the page never paints in the wrong theme.
  const [ready, setReady] = useState<boolean>(false);

  // Initial: stored choice → OS preference → light
  useEffect(() => {
    const stored = readStored();
    if (stored && VALID.includes(stored as Theme)) {
      setThemeState(stored as Theme);
      setAutoTheme(false);
    } else if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      setThemeState('ink');
    }
    setReady(true);
  }, []);

  // Follow OS while on auto
  useEffect(() => {
    if (!autoTheme || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => setThemeState(mq.matches ? 'ink' : 'light');
    mq.addEventListener?.('change', apply);
    return () => mq.removeEventListener?.('change', apply);
  }, [autoTheme]);

  // Mirror to body[data-theme], and to <html> so the browser knows which
  // color scheme the page is drawing (see color-scheme in globals.css)
  useEffect(() => {
    if (!ready) return;
    document.body.dataset.theme = theme;
    document.documentElement.dataset.theme = theme;
  }, [theme, ready]);

  const setTheme = useCallback((next: Theme) => {
    setAutoTheme(false);
    setThemeState(next);
    writeStored(next);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
