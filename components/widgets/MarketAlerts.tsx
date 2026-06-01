"use client";

import { useThemeStore } from "../../store/themeStore";

export default function MarketAlerts() {
  const { darkMode } = useThemeStore();

  const alerts = [
    {
      message: "AAPL up 3.2% today",
      type: "positive",
    },
    {
      message: "Portfolio VaR exceeded threshold",
      type: "warning",
    },
    {
      message: "NVDA reached new high",
      type: "positive",
    },
    {
      message: "Monthly return above benchmark",
      type: "positive",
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
        Market Alerts
      </h2>

      <ul className="space-y-3">
        {alerts.map((alert, index) => (
          <li
            key={index}
            className={`flex items-center justify-between border-b pb-3 ${
              darkMode
                ? "border-gray-700"
                : "border-gray-200"
            }`}
          >
            <span>{alert.message}</span>

            <span
              className={`text-sm font-semibold ${
                alert.type === "positive"
                  ? "text-green-500"
                  : "text-yellow-500"
              }`}
            >
              {alert.type === "positive"
                ? "▲ Alert"
                : "⚠ Warning"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}