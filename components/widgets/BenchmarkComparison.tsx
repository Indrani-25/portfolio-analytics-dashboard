"use client";

import { useThemeStore } from "../../store/themeStore";

const benchmarkData = [
  {
    metric: "YTD Return",
    portfolio: "12.8%",
    benchmark: "10.5%",
  },
  {
    metric: "Volatility",
    portfolio: "14.2%",
    benchmark: "15.8%",
  },
  {
    metric: "Sharpe Ratio",
    portfolio: "1.85",
    benchmark: "1.45",
  },
  {
    metric: "Beta",
    portfolio: "1.12",
    benchmark: "1.00",
  },
];

export default function BenchmarkComparison() {
  const { darkMode } = useThemeStore();

  return (
    <div
      className={`border rounded-xl p-4 shadow-lg ${
        darkMode
          ? "bg-gray-800 text-white border-gray-700"
          : "bg-white text-black"
      }`}
    >
      <h2 className="text-xl font-bold mb-4">
        Benchmark Comparison
      </h2>

      <table className="w-full">
        <thead>
          <tr>
            <th className="text-left py-2">
              Metric
            </th>

            <th className="text-center py-2">
              Portfolio
            </th>

            <th className="text-center py-2">
              Benchmark
            </th>
          </tr>
        </thead>

        <tbody>
          {benchmarkData.map((row) => (
            <tr
              key={row.metric}
              className="border-t border-gray-300"
            >
              <td className="py-3">
                {row.metric}
              </td>

              <td className="text-center font-semibold text-green-500">
                {row.portfolio}
              </td>

              <td className="text-center">
                {row.benchmark}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}