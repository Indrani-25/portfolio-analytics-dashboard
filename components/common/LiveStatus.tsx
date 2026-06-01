"use client";

import LiveTimestamp from "./LiveTimestamp";

export default function LiveStatus() {
  return (
    <div className="flex flex-col items-start">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />

        <span className="font-medium">
          Live Data
        </span>
      </div>

      <LiveTimestamp />
    </div>
  );
}