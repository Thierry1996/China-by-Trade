"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

const DATA = [
  { name: "Ocean", value: 62, color: "#00d4ff" },
  { name: "Air", value: 18, color: "#8b5cf6" },
  { name: "Rail", value: 12, color: "#22d3ee" },
  { name: "Courier", value: 8, color: "#a78bfa" },
];

export function ShipmentsBreakdown() {
  return (
    <div>
      <div className="h-48 -mx-2">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={DATA}
              cx="50%"
              cy="50%"
              innerRadius={48}
              outerRadius={78}
              paddingAngle={3}
              dataKey="value"
              strokeWidth={0}
            >
              {DATA.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="mt-4 space-y-2">
        {DATA.map((d) => (
          <li key={d.name} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2">
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: d.color }}
              />
              {d.name}
            </span>
            <span className="text-muted-foreground">{d.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
