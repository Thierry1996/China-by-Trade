"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const DATA = [
  { month: "Jul", orders: 4, spend: 28 },
  { month: "Aug", orders: 6, spend: 41 },
  { month: "Sep", orders: 5, spend: 39 },
  { month: "Oct", orders: 9, spend: 62 },
  { month: "Nov", orders: 8, spend: 58 },
  { month: "Dec", orders: 12, spend: 88 },
  { month: "Jan", orders: 11, spend: 79 },
  { month: "Feb", orders: 14, spend: 96 },
  { month: "Mar", orders: 13, spend: 91 },
  { month: "Apr", orders: 16, spend: 108 },
  { month: "May", orders: 18, spend: 122 },
  { month: "Jun", orders: 14, spend: 102 },
];

export function OrdersChart() {
  return (
    <div className="h-72 -mx-2">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={DATA} margin={{ top: 0, right: 8, bottom: 0, left: -16 }}>
          <defs>
            <linearGradient id="orderGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#00d4ff" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
            tickLine={false}
            axisLine={{ stroke: "rgba(255,255,255,0.08)" }}
          />
          <YAxis
            tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              background: "rgba(10,15,25,0.95)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 12,
              fontSize: 12,
            }}
            labelStyle={{ color: "rgba(255,255,255,0.9)" }}
          />
          <Area
            type="monotone"
            dataKey="spend"
            stroke="#8b5cf6"
            strokeWidth={2}
            fill="url(#spendGrad)"
            name="Spend ($K)"
          />
          <Area
            type="monotone"
            dataKey="orders"
            stroke="#00d4ff"
            strokeWidth={2}
            fill="url(#orderGrad)"
            name="Orders"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
