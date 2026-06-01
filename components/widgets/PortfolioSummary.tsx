"use client";

import { useThemeStore } from "../../store/themeStore";
import { useEffect, useState } from "react";

export default function PortfolioSummary() {
  const { darkMode } = useThemeStore();

  const [aum, setAum] = useState(45.0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAum(
        Number(
          (45 + Math.random() * 2).toFixed(2)
        )
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`border rounded-lg p-4 shadow ${
        darkMode
          ? "bg-gray-800 text-white border-gray-700"
          : "bg-white text-black"
      }`}
    >
      <h2 className="text-xl font-bold mb-4">
        Portfolio Summary
      </h2>

      <div className="space-y-2">
        <p>
          <strong>AUM:</strong> ${aum} Billion
        </p>

        <p>
          <strong>Daily Return:</strong> +1.2%
        </p>

        <p>
          <strong>Monthly Return:</strong> +4.7%
        </p>
      </div>
    </div>
  );
}