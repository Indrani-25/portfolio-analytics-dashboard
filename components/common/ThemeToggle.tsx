"use client";

import { useThemeStore } from "../../store/themeStore";

export default function ThemeToggle() {
  const { darkMode, toggleTheme } =
    useThemeStore();

  const handleClick = () => {
    const newTheme = !darkMode;

    localStorage.setItem(
      "darkMode",
      String(newTheme)
    );

    toggleTheme();
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Toggle Theme"
      className="
        px-4
        py-2
        rounded-lg
        bg-blue-500
        hover:bg-blue-600
        text-white
        font-medium
        shadow-md
        transition-all
        duration-200
        hover:scale-105
      "
    >
      {darkMode
        ? "☀️ Light Mode"
        : "🌙 Dark Mode"}
    </button>
  );
}