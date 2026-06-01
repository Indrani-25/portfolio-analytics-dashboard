"use client";

import { useThemeStore } from "../../store/themeStore";

const stocks = [
  { symbol: "AAPL", change: "+3.2%" },
  { symbol: "MSFT", change: "+1.4%" },
  { symbol: "NVDA", change: "-0.7%" },
  { symbol: "AMZN", change: "+2.1%" },
  { symbol: "GOOGL", change: "+1.8%" },
  { symbol: "META", change: "-0.4%" },
];

export default function MarketTicker() {
  const { darkMode } = useThemeStore();

  return (
    <div
      className={`overflow-hidden rounded-lg border py-3 px-4 mb-6 ${
        darkMode
          ? "bg-gray-800 border-gray-700"
          : "bg-white border-gray-200"
      }`}
    >
      <div className="animate-marquee whitespace-nowrap">
        {stocks.map((stock) => (
          <span
            key={stock.symbol}
            className="mx-6 font-medium"
          >
            {stock.symbol}
            {" "}
            <span
              className={
                stock.change.startsWith("+")
                  ? "text-green-500"
                  : "text-red-500"
              }
            >
              {stock.change}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}