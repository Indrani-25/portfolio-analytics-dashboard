"use client";

import { useThemeStore } from "../../store/themeStore";

export default function VaRGauge() {
  const { darkMode } = useThemeStore();

  const varValue = 2.3;
  const maxVar = 5;

  const percentage =
    (varValue / maxVar) * 100;

  return (
    <div
      className={`border rounded-lg p-4 shadow ${
        darkMode
          ? "bg-gray-800 text-white border-gray-700"
          : "bg-white text-black"
      }`}
    >
      <h2 className="text-xl font-bold mb-4">
        Value at Risk (95%)
      </h2>

      <div className="w-full bg-gray-300 rounded-full h-6">
        <div
          className="bg-red-500 h-6 rounded-full"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>

      <p className="mt-4 text-lg font-semibold">
        ${varValue}M
      </p>
    </div>
  );
}