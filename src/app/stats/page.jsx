
"use client";

import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const COLORS = ["#244f43", "#7540e8", "#35a879"];

export default function StatsPage() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const loadEntries = () => {
      const saved = JSON.parse(
        localStorage.getItem("timelineEntries") || "[]"
      );
      setEntries(saved);
    };

    loadEntries();

    window.addEventListener("timelineUpdated", loadEntries);
    window.addEventListener("storage", loadEntries);

    return () => {
      window.removeEventListener("timelineUpdated", loadEntries);
      window.removeEventListener("storage", loadEntries);
    };
  }, []);

  const data = [
    {
      name: "Text",
      value: entries.filter((item) => item.type === "Text").length,
    },
    {
      name: "Call",
      value: entries.filter((item) => item.type === "Call").length,
    },
    {
      name: "Video",
      value: entries.filter((item) => item.type === "Video").length,
    },
  ];

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="min-h-screen bg-white flex flex-col">

 
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12">

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Friendship Analytics
        </h1>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">

          <p className="text-sm text-gray-700 mb-2">
            By Interaction Type
          </p>

          <div className="h-[280px] w-full relative">

            {total > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.filter((item) => item.value > 0)}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="48%"
                    innerRadius={48}
                    outerRadius={78}
                    paddingAngle={4}
                    stroke="none"
                  >
                    {data
                      .filter((item) => item.value > 0)
                      .map((item) => (
                        <Cell
                          key={item.name}
                          fill={
                            COLORS[
                              data.findIndex(
                                (entry) => entry.name === item.name
                              )
                            ]
                          }
                        />
                      ))}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-sm text-gray-400">
                No interactions yet
              </div>
            )}
          </div>

          <div className="flex justify-center items-center gap-5 text-xs text-gray-600 mt-2">
            {data.map((item, index) => (
              <div key={item.name} className="flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: COLORS[index] }}
                />
                {item.name}
                <span className="text-gray-400">({item.value})</span>
              </div>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}
