"use client";

import { useThemeStore } from "../../store/themeStore";

const data = [
  ["", "AAPL", "MSFT", "NVDA", "AMZN"],
  ["AAPL", 1.0, 0.82, 0.75, 0.68],
  ["MSFT", 0.82, 1.0, 0.79, 0.71],
  ["NVDA", 0.75, 0.79, 1.0, 0.66],
  ["AMZN", 0.68, 0.71, 0.66, 1.0],
];

function getColor(value: number) {
  if (value >= 0.8) return "bg-green-500";
  if (value >= 0.6) return "bg-green-300";
  if (value >= 0.4) return "bg-yellow-300";
  return "bg-red-300";
}

export default function CorrelationMatrix() {
  const { darkMode } = useThemeStore();

  return (
    <div
      className={`border rounded-lg p-4 shadow ${
        darkMode
          ? "bg-gray-800 text-white border-gray-700"
          : "bg-white text-black"
      }`}
    >
      <h2 className="text-xl font-bold mb-4">
        Correlation Heatmap
      </h2>

      <table className="w-full text-center border-collapse">
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, colIndex) => {
                if (
                  rowIndex === 0 ||
                  colIndex === 0
                ) {
                  return (
                    <td
                      key={colIndex}
                      className="border p-2 font-bold"
                    >
                      {cell}
                    </td>
                  );
                }

                return (
                  <td
                    key={colIndex}
                    className={`border p-3 font-semibold text-black ${getColor(
                      Number(cell)
                    )}`}
                  >
                    {cell}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4 flex gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500" />
          High
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-300" />
          Medium
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-300" />
          Low
        </div>
      </div>
    </div>
  );
}