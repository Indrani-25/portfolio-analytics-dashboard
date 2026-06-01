"use client";

import { useThemeStore } from "../../store/themeStore";

export default function TopHoldings() {
  const { darkMode } = useThemeStore();

  const holdings = [
    { stock: "Apple", weight: "15%" },
    { stock: "Microsoft", weight: "12%" },
    { stock: "NVIDIA", weight: "10%" },
    { stock: "Amazon", weight: "8%" },
    { stock: "Google", weight: "7%" },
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
        Top Holdings
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr
              className={
                darkMode
                  ? "bg-gray-700"
                  : "bg-gray-100"
              }
            >
              <th className="text-left p-3">
                Stock
              </th>

              <th className="text-right p-3">
                Weight
              </th>
            </tr>
          </thead>

          <tbody>
            {holdings.map((holding, index) => (
              <tr
                key={index}
                className={`border-b ${
                  darkMode
                    ? "border-gray-700 hover:bg-gray-700"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
              >
                <td className="p-3 font-medium">
                  {holding.stock}
                </td>

                <td className="p-3 text-right font-semibold text-blue-500">
                  {holding.weight}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-sm opacity-75">
        Total Top Holdings Weight: 52%
      </div>
    </div>
  );
}