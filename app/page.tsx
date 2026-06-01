"use client";

import { useEffect, useState } from "react";

import LiveStatus from "../components/common/LiveStatus";
import ThemeSelector from "../components/common/ThemeSelector";
import MarketTicker from "../components/common/MarketTicker";

import WidgetRenderer from "../components/layout/WidgetRenderer";
import WidgetControlPanel from "../components/layout/WidgetControlPanel";
import DashboardGrid from "../components/layout/DashboardGrid";

import KPIRow from "../components/widgets/KPIRow";

import { useThemeStore } from "../store/themeStore";
import { useThemeEngine } from "../store/themeEngine";

import { dashboardConfig } from "../config/dashboardConfig";
import { themes } from "../config/themes";
import ExportButtons from "../components/common/ExportButtons";

export default function Home() {
  const { darkMode, setDarkMode } = useThemeStore();
  const { currentTheme } = useThemeEngine();

  const theme =
    themes[currentTheme as keyof typeof themes] ??
    themes.dark;

  const [widgets, setWidgets] =
    useState(dashboardConfig);

  // Load saved theme
  useEffect(() => {
    const savedTheme =
      localStorage.getItem("darkMode");

    if (savedTheme !== null) {
      setDarkMode(savedTheme === "true");
    }
  }, [setDarkMode]);

  // Load saved widgets
  useEffect(() => {
    const savedWidgets =
      localStorage.getItem("dashboardWidgets");

    if (savedWidgets) {
      setWidgets(JSON.parse(savedWidgets));
    }
  }, []);

  // Save widgets
  useEffect(() => {
    localStorage.setItem(
      "dashboardWidgets",
      JSON.stringify(widgets)
    );
  }, [widgets]);

  const toggleWidget = (id: string) => {
    setWidgets((prev) =>
      prev.map((widget) =>
        widget.id === id
          ? {
              ...widget,
              enabled: !widget.enabled,
            }
          : widget
      )
    );
  };

  const resetDashboard = () => {
    localStorage.removeItem(
      "dashboardWidgets"
    );

    setWidgets(dashboardConfig);
  };

  const visibleWidgets = widgets
    .filter((widget) => widget.enabled)
    .map((widget) => widget.id);

  return (
    <main
      id="dashboard-root"
      className={`min-h-screen ...`}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-bold">
            Portfolio Analytics Dashboard
          </h1>

          <p
            className={`mt-2 ${
              darkMode
                ? "text-gray-400"
                : "text-gray-600"
            }`}
          >
            Meridian Capital • Portfolio Analytics Platform
          </p>
        </div>

        <div className="flex items-center gap-4 flex-wrap">
          <LiveStatus />
          <ThemeSelector />
          <ExportButtons />
        </div>
      </div>

      {/* Market Ticker */}
      <MarketTicker />

      {/* KPI Cards */}
      <KPIRow />

      {/* Dashboard Controls */}
      <WidgetControlPanel
        widgets={widgets}
        onToggle={toggleWidget}
        onReset={resetDashboard}
      />

      {/* Dashboard Widgets */}
      <DashboardGrid>
        {visibleWidgets.map((widget) => (
          <WidgetRenderer
            key={widget}
            widgetName={widget as any}
          />
        ))}
      </DashboardGrid>

      {/* Footer */}
      <footer
        className={`mt-10 pt-6 border-t text-center text-sm ${
          darkMode
            ? "border-gray-700 text-gray-400"
            : "border-gray-300 text-gray-600"
        }`}
      >
        Portfolio Analytics Dashboard v1.0 • Built with
        Next.js, TypeScript, Tailwind CSS & Recharts
      </footer>
    </main>
  );
}