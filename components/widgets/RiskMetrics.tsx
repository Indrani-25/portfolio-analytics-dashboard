"use client";

import { useThemeStore } from "../../store/themeStore";

export default function RiskMetrics() {
  const { darkMode } = useThemeStore();

  const metrics = [
    {
      label: "VaR (95%)",
      value: "$2.3M",
      color: "text-red-500",
    },
    {
      label: "Beta",
      value: "1.12",
      color: "text-blue-500",
    },
    {
      label: "Sharpe Ratio",
      value: "1.85",
      color: "text-green-500",
    },
    {
      label: "Volatility",
      value: "14.2%",
      color: "text-yellow-500",
    },
  ];

  return (
    <div
      className={`border rounded-lg p-4 shadow ${
        darkMode
          ? "bg-gray-800 text-white border-gray-700"
          : "bg-white text-black"
      }`}
    >
      <h2 className="text-xl font-bold mb-4">
        Risk Metrics
      </h2>

      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className={`rounded-lg p-3 border ${
              darkMode
                ? "bg-gray-700 border-gray-600"
                : "bg-gray-50 border-gray-200"
            }`}
          >
            <p className="text-sm opacity-75">
              {metric.label}
            </p>

            <p
              className={`text-2xl font-bold mt-1 ${metric.color}`}
            >
              {metric.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}