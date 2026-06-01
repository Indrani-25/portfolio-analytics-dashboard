"use client";

import { useThemeStore } from "../../store/themeStore";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Technology", value: 35 },
  { name: "Finance", value: 25 },
  { name: "Healthcare", value: 20 },
  { name: "Energy", value: 10 },
  { name: "Others", value: 10 },
];

const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
];

export default function SectorAllocation() {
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
        Sector Allocation
      </h2>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                backgroundColor: darkMode
                  ? "#1F2937"
                  : "#FFFFFF",
                border: "1px solid #6B7280",
                color: darkMode
                  ? "#FFFFFF"
                  : "#000000",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {data.map((sector, index) => (
          <div
            key={sector.name}
            className="flex items-center gap-2"
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{
                backgroundColor:
                  COLORS[index % COLORS.length],
              }}
            />

            <span className="text-sm">
              {sector.name} ({sector.value}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}