import { create } from "zustand";

interface ThemeState {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  darkMode: false,

  setDarkMode: (value) =>
    set({
      darkMode: value,
    }),

  toggleTheme: () =>
    set((state) => ({
      darkMode: !state.darkMode,
    })),
}));