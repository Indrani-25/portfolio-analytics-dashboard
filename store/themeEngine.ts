import { create } from "zustand";

interface ThemeEngineState {
  currentTheme: string;

  setTheme: (theme: string) => void;
}

export const useThemeEngine =
  create<ThemeEngineState>((set) => ({
    currentTheme: "dark",

    setTheme: (theme) =>
      set({
        currentTheme: theme,
      }),
  }));