"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Line,
  LineChart,
} from "recharts";
import {
  channelSeries,
  revenueSeries,
  trafficSources,
  type TrafficSlice,
} from "@/lib/data";

const axisStyle = { fontSize: 11, fill: "var(--color-faint)" };

function ChartTooltip({
  active,
  payload,
  label,
  prefix = "",
  suffix = "",
}: {
  active?: boolean;
  payload?: Array<{ name?: string; value?: number; color?: string }>;
  label?: string;
  prefix?: string;
  suffix?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-line bg-elevated/95 px-3 py-2 text-xs shadow-xl backdrop-blur">
      {label && <p className="mb-1 font-medium text-foreground">{label}</p>}
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2 text-muted">
          <span
            className="size-2 rounded-full"
            style={{ background: p.color }}
          />
          <span className="capitalize">{p.name}</span>
          <span className="ml-auto font-medium text-foreground">
            {prefix}
            {p.value?.toLocaleString("pt-BR")}
            {suffix}
          </span>
        </div>
      ))}
    </div>
  );
}

export function RevenueChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={revenueSeries} margin={{ left: -18, right: 6, top: 8 }}>
        <defs>
          <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={0.45} />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="month" tickLine={false} axisLine={false} tick={axisStyle} dy={8} />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={axisStyle}
          tickFormatter={(v) => `${v / 1000}k`}
        />
        <Tooltip content={<ChartTooltip prefix="R$ " />} cursor={{ stroke: "var(--color-line)" }} />
        <Area
          type="monotone"
          dataKey="meta"
          stroke="var(--color-faint)"
          strokeDasharray="4 4"
          strokeWidth={1.5}
          fill="transparent"
          name="meta"
        />
        <Area
          type="monotone"
          dataKey="receita"
          stroke="var(--color-accent)"
          strokeWidth={2.5}
          fill="url(#gRev)"
          name="receita"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function ChannelChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={channelSeries} margin={{ left: -18, right: 6, top: 8 }} barGap={2}>
        <XAxis dataKey="day" tickLine={false} axisLine={false} tick={axisStyle} dy={8} />
        <YAxis tickLine={false} axisLine={false} tick={axisStyle} />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
        <Bar dataKey="organico" fill="var(--color-accent)" radius={[4, 4, 0, 0]} name="orgânico" />
        <Bar dataKey="pago" fill="var(--color-cyan)" radius={[4, 4, 0, 0]} name="pago" />
        <Bar dataKey="social" fill="var(--color-pink)" radius={[4, 4, 0, 0]} name="social" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function TrafficDonut() {
  return (
    <div className="flex items-center gap-4">
      <ResponsiveContainer width="50%" height={180}>
        <PieChart>
          <Pie
            data={trafficSources}
            dataKey="value"
            nameKey="name"
            innerRadius={52}
            outerRadius={78}
            paddingAngle={3}
            stroke="none"
          >
            {trafficSources.map((s: TrafficSlice) => (
              <Cell key={s.name} fill={s.color} />
            ))}
          </Pie>
          <Tooltip content={<ChartTooltip suffix="%" />} />
        </PieChart>
      </ResponsiveContainer>
      <ul className="flex-1 space-y-2.5">
        {trafficSources.map((s) => (
          <li key={s.name} className="flex items-center gap-2.5 text-sm">
            <span className="size-2.5 rounded-full" style={{ background: s.color }} />
            <span className="text-muted">{s.name}</span>
            <span className="ml-auto font-medium tabular-nums">{s.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Sparkline({ data, color }: { data: number[]; color: string }) {
  const series = data.map((v, i) => ({ i, v }));
  return (
    <ResponsiveContainer width="100%" height={40}>
      <LineChart data={series} margin={{ top: 4, bottom: 4, left: 0, right: 0 }}>
        <Line
          type="monotone"
          dataKey="v"
          stroke={color}
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
