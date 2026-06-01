"use client";

import { useThemeStore } from "../../store/themeStore";

const attributionData = [
  {
    sector: "Technology",
    allocation: 1.2,
    selection: 0.8,
  },
  {
    sector: "Finance",
    allocation: 0.5,
    selection: 0.3,
  },
  {
    sector: "Healthcare",
    allocation: -0.2,
    selection: 0.4,
  },
  {
    sector: "Energy",
    allocation: -0.5,
    selection: -0.1,
  },
];

export default function PerformanceAttribution() {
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
        Brinson Performance Attribution
      </h2>

      <table className="w-full">
        <thead>
          <tr>
            <th className="text-left py-2">
              Sector
            </th>
            <th className="text-left py-2">
              Allocation Effect
            </th>
            <th className="text-left py-2">
              Selection Effect
            </th>
          </tr>
        </thead>

        <tbody>
          {attributionData.map((item) => (
            <tr key={item.sector}>
              <td className="py-2">
                {item.sector}
              </td>

              <td
                className={
                  item.allocation >= 0
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                {item.allocation}%
              </td>

              <td
                className={
                  item.selection >= 0
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                {item.selection}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}