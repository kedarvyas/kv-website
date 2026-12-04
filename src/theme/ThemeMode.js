import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorMode } from '@chakra-ui/react';

// Three looks, cycled from the header: light (crimson), dark (violet), minimal (sage on paper).
export const palettes = {
  light: {
    bg: '#ffffff',
    surface: '#ffffff',
    subtle: '#f6f6f7',
    border: 'rgba(24, 24, 27, 0.09)',
    text: '#18181b',
    muted: '#52525b',
    faint: '#71717a',
    accent: '#dc143c',
    accentRgb: '220, 20, 60',
    accentSoft: 'rgba(220, 20, 60, 0.08)',
    onAccent: '#ffffff',
    headerBg: 'rgba(255, 255, 255, 0.72)',
    networkLine: '24, 24, 27',
  },
  dark: {
    bg: '#0e0e11',
    surface: '#16161a',
    subtle: '#1c1c21',
    border: 'rgba(255, 255, 255, 0.08)',
    text: '#f4f4f5',
    muted: '#a1a1aa',
    faint: '#8b8b94',
    accent: '#bb86fc',
    accentRgb: '187, 134, 252',
    accentSoft: 'rgba(187, 134, 252, 0.12)',
    onAccent: '#0e0e11',
    headerBg: 'rgba(14, 14, 17, 0.72)',
    networkLine: '255, 255, 255',
  },
  minimal: {
    bg: '#f5f1ea',
    surface: '#fbf8f3',
    subtle: '#efe9df',
    border: 'rgba(45, 45, 45, 0.1)',
    text: '#2d2d2d',
    muted: '#5e584f',
    faint: '#6f685d',
    accent: '#5f7d5b',
    accentRgb: '95, 125, 91',
    accentSoft: 'rgba(95, 125, 91, 0.12)',
    onAccent: '#ffffff',
    headerBg: 'rgba(245, 241, 234, 0.75)',
    networkLine: '45, 45, 45',
  },
};

const MODES = ['light', 'dark', 'minimal'];
const STORAGE_KEY = 'kv-theme-mode';

const ThemeModeContext = createContext({ themeMode: 'light', cycleTheme: () => {} });

const readStoredMode = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return MODES.includes(stored) ? stored : 'light';
  } catch {
    return 'light';
  }
};

export const ThemeModeProvider = ({ children }) => {
  const [themeMode, setThemeMode] = useState(readStoredMode);
  const { colorMode, setColorMode } = useColorMode();

  // Keep Chakra's light/dark in step with the three-way theme, including after a reload.
  useEffect(() => {
    const wanted = themeMode === 'dark' ? 'dark' : 'light';
    if (colorMode !== wanted) setColorMode(wanted);
    // Match the page canvas too (also covers overscroll), same as the pre-paint script in index.html.
    document.documentElement.style.background = palettes[themeMode].bg;
    try {
      window.localStorage.setItem(STORAGE_KEY, themeMode);
    } catch {
      /* private mode: the theme just won't persist */
    }
  }, [themeMode, colorMode, setColorMode]);

  const cycleTheme = () => {
    // Switch every color in a single frame: without this, elements with hover transitions fade to the
    // new theme while everything else snaps, which reads as a flash.
    const root = document.documentElement;
    root.classList.add('kv-theme-switching');
    setThemeMode((mode) => MODES[(MODES.indexOf(mode) + 1) % MODES.length]);
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('kv-theme-switching')));
  };

  return (
    <ThemeModeContext.Provider value={{ themeMode, cycleTheme }}>
      {children}
    </ThemeModeContext.Provider>
  );
};

export const useThemeMode = () => useContext(ThemeModeContext);

export const usePalette = () => {
  const { themeMode } = useThemeMode();
  return palettes[themeMode] || palettes.light;
};

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
