"use client";

import { useEffect } from "react";
import { useThemeEngine } from "../../store/themeEngine";

export default function ThemeSelector() {
  const { currentTheme, setTheme } =
    useThemeEngine();

  useEffect(() => {
    const savedTheme =
      localStorage.getItem("dashboardTheme");

    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, [setTheme]);

  const handleThemeChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const theme = e.target.value;

    setTheme(theme);

    localStorage.setItem(
      "dashboardTheme",
      theme
    );
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium">
        Theme
      </span>

      <select
        value={currentTheme}
        onChange={handleThemeChange}
        aria-label="Select Dashboard Theme"
        className="
          px-4
          py-2
          rounded-lg
          border
          border-gray-600
          bg-gray-800
          text-white
          shadow-md
          cursor-pointer
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
          transition-all
          duration-200
          hover:border-blue-400
        "
      >
        <option value="light">
          ☀️ Light
        </option>

        <option value="dark">
          🌙 Dark
        </option>

        <option value="blue">
          🔵 Corporate Blue
        </option>

        <option value="green">
          🟢 Emerald Green
        </option>
      </select>
    </div>
  );
}