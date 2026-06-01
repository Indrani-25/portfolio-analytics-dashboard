"use client";

import { useState } from "react";
import { useThemeStore } from "../../store/themeStore";

interface WidgetControlPanelProps {
  widgets: {
    id: string;
    enabled: boolean;
  }[];

  onToggle: (id: string) => void;
  onReset: () => void;
}

export default function WidgetControlPanel({
  widgets,
  onToggle,
  onReset,
}: WidgetControlPanelProps) {
  const { darkMode } = useThemeStore();

  const [isOpen, setIsOpen] = useState(false);

  const widgetLabels: Record<string, string> = {
    portfolioSummary: "Portfolio Summary",
    navChart: "NAV Performance",
    sectorAllocation: "Sector Allocation",
    topHoldings: "Top Holdings",
    riskMetrics: "Risk Metrics",
    drawdownChart: "Drawdown Analysis",
    correlationMatrix: "Correlation Heatmap",
    marketAlerts: "Market Alerts",
    performanceAttribution:
      "Performance Attribution",
    varGauge: "Value at Risk Gauge",
  };

  const enabledCount = widgets.filter(
    (widget) => widget.enabled
  ).length;

  return (
    <div
      className={`border rounded-xl p-4 mb-6 shadow-lg transition-all duration-300 ${
        darkMode
          ? "bg-gray-800 text-white border-gray-700"
          : "bg-white text-black"
      }`}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <h2 className="text-lg font-bold">
            Dashboard Controls
          </h2>

          <span className="text-sm opacity-70">
            ({enabledCount}/{widgets.length} Active)
          </span>

          <span className="font-bold">
            {isOpen ? "▲" : "▼"}
          </span>
        </div>

        <button
          onClick={onReset}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
        >
          Reset Dashboard
        </button>
      </div>

      {/* Controls */}
      {isOpen && (
        <div className="mt-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {widgets.map((widget) => (
              <label
                key={widget.id}
                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer border transition-all ${
                  darkMode
                    ? "border-gray-700 hover:bg-gray-700"
                    : "border-gray-200 hover:bg-gray-100"
                }`}
              >
                <input
                  type="checkbox"
                  checked={widget.enabled}
                  onChange={() =>
                    onToggle(widget.id)
                  }
                  className="w-4 h-4"
                />

                <span className="text-sm font-medium">
                  {widgetLabels[widget.id] ||
                    widget.id}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}