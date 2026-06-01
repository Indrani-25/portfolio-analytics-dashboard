"use client";

import { useThemeStore } from "../../store/themeStore";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", drawdown: 0 },
  { month: "Feb", drawdown: -2 },
  { month: "Mar", drawdown: -5 },
  { month: "Apr", drawdown: -3 },
  { month: "May", drawdown: -1 },
  { month: "Jun", drawdown: 0 },
];

export default function DrawdownChart() {
  const { darkMode } = useThemeStore();

  return (
    <div
      className={`h-full border rounded-lg p-4 shadow ${
        darkMode
          ? "bg-gray-800 text-white border-gray-700"
          : "bg-white text-black"
      }`}
    >
      <h2 className="text-xl font-bold mb-4">
        Drawdown Analysis
      </h2>

      <div
        style={{
          width: "100%",
          height: 300,
          minWidth: 300,
          minHeight: 250,
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 20,
              left: 0,
              bottom: 10,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={darkMode ? "#4B5563" : "#E5E7EB"}
            />

            <XAxis
              dataKey="month"
              stroke={darkMode ? "#FFFFFF" : "#000000"}
            />

            <YAxis
              stroke={darkMode ? "#FFFFFF" : "#000000"}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: darkMode
                  ? "#1F2937"
                  : "#FFFFFF",
                border: "1px solid #6B7280",
                borderRadius: "8px",
                color: darkMode
                  ? "#FFFFFF"
                  : "#000000",
              }}
            />

            <Area
              type="monotone"
              dataKey="drawdown"
              stroke="#EF4444"
              strokeWidth={2}
              fill="#FCA5A5"
              fillOpacity={0.7}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}