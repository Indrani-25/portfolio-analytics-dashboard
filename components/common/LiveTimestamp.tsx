"use client";

import { useEffect, useState } from "react";

export default function LiveTimestamp() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Date().toLocaleTimeString()
      );
    };

    updateTime();

    const interval = setInterval(
      updateTime,
      1000
    );

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-sm">
      Last Updated: {time}
    </div>
  );
}