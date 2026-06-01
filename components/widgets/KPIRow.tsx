"use client";

import { useThemeStore } from "../../store/themeStore";

const kpis = [
  {
    title: "AUM",
    value: "$45.2B",
  },
  {
    title: "YTD Return",
    value: "12.8%",
  },
  {
    title: "Sharpe Ratio",
    value: "1.85",
  },
  {
    title: "Alpha",
    value: "2.3%",
  },
];

export default function KPIRow() {
  const { darkMode } = useThemeStore();

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {kpis.map((kpi) => (
        <div
          key={kpi.title}
          className={`rounded-lg border p-4 shadow ${
            darkMode
              ? "bg-gray-800 text-white border-gray-700"
              : "bg-white text-black"
          }`}
        >
          <p className="text-sm text-gray-500">
            {kpi.title}
          </p>

          <h2 className="text-2xl font-bold mt-2">
            {kpi.value}
          </h2>
        </div>
      ))}
    </div>
  );
}