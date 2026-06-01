"use client";

import { useThemeStore } from "../../store/themeStore";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", nav: 100 },
  { month: "Feb", nav: 110 },
  { month: "Mar", nav: 105 },
  { month: "Apr", nav: 120 },
  { month: "May", nav: 130 },
];

export default function NavChart() {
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
        NAV Performance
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
          <LineChart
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

            <Line
              type="monotone"
              dataKey="nav"
              stroke="#2563EB"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}