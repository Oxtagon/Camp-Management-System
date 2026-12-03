"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DashboardChartTooltip } from "@/components/watermelon/capitalio-dashboard/components/capitalio/shared";
import type {
  AttendancePoint,
  MemberStatusPoint,
  MoneyPoint,
} from "@/lib/data/dashboard";
import { formatNumber, formatRupiahCompact } from "@/lib/format";

const boxingColor = "var(--fcc-boxing)";
const muayThaiColor = "var(--fcc-muaythai)";
const incomeColor = "var(--fcc-income)";
const expenseColor = "var(--fcc-expense)";

const statusColors: Record<MemberStatusPoint["tone"], string> = {
  active: "var(--fcc-active)",
  ending: "var(--fcc-ending)",
  inactive: "var(--fcc-inactive)",
};

const axisTick = {
  fill: "var(--muted-foreground)",
  fontSize: "0.75rem",
} as const;

function formatRupiahAxis(value: number) {
  if (value >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toLocaleString("id-ID", {
      maximumFractionDigits: 1,
    })} M`;
  }

  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toLocaleString("id-ID", {
      maximumFractionDigits: 0,
    })} jt`;
  }

  return formatNumber(value);
}

// Capitalio-style chart for Net Worth (used for Uang Keluar)
function createLineChartData(points: readonly { label: string; value: number }[], baseline: number) {
  return points.map((point, index) => ({
    name: point.label,
    x: index * 48,
    value: baseline - point.value,
  }));
}

export function KpiLineChart({
  data,
  color,
  baseline = 58,
}: {
  data: readonly { label: string; value: number }[];
  color: string;
  baseline?: number;
}) {
  const chartData = createLineChartData(data, baseline);
  const xDomain = [chartData[0]?.x ?? 0, chartData[chartData.length - 1]?.x ?? 0];

  return (
    <div
      className="h-16 w-full"
      role="img"
      style={{ color }}
      aria-label="Trend grafik"
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id={`kpi-line-fill`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.32" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <XAxis dataKey="x" type="number" hide domain={xDomain} />
          <YAxis hide domain={[0, baseline]} />
          <RechartsTooltip
            cursor={false}
            content={
              <DashboardChartTooltip
                colors={{ value: color }}
                names={{ value: "Trend" }}
              />
            }
          />
          <Area
            dataKey="value"
            dot={false}
            fill="url(#kpi-line-fill)"
            isAnimationActive
            stroke="currentColor"
            strokeWidth={2}
            type="monotone"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

// Capitalio-style chart for Risk Score (used for Absensi)
export function KpiAreaChart({
  data,
  color,
  baseline = 48,
}: {
  data: readonly { label: string; value: number }[];
  color: string;
  baseline?: number;
}) {
  const chartData = createLineChartData(data, baseline);
  const xDomain = [chartData[0]?.x ?? 0, chartData[chartData.length - 1]?.x ?? 0];

  return (
    <div
      className="h-12 w-full"
      role="img"
      style={{ color }}
      aria-label="History grafik"
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id={`kpi-area-fill`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.36" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <XAxis dataKey="x" type="number" hide domain={xDomain} />
          <YAxis hide domain={[0, baseline]} />
          <RechartsTooltip
            cursor={false}
            content={
              <DashboardChartTooltip
                colors={{ value: color }}
                names={{ value: "History" }}
              />
            }
          />
          <Area
            dataKey="value"
            dot={false}
            fill="url(#kpi-area-fill)"
            isAnimationActive
            stroke="currentColor"
            strokeWidth={2}
            type="monotone"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

// Capitalio-style chart for Portfolio Return (used for Member Aktif)
// Capitalio-style chart for Portfolio Return (used for Member Aktif)
interface BarShapeProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payload?: {
    isActive?: boolean;
  };
}

export function KpiBarsChart({
  data,
  color,
  maxValue = 32,
  targetProgress,
  targetGained,
  targetGoal,
}: {
  data: readonly { label: string; value: number }[];
  color: string;
  maxValue?: number;
  targetProgress?: number;
  targetGained?: string;
  targetGoal?: string;
}) {
  const chartData = data.map((bar, index) => ({
    name: bar.label,
    value: bar.value,
    isActive: index === data.length - 1,
  }));
  const axisLabels = data
    .filter((_, index) => index % 2 === 0)
    .map((bar) => bar.label);

  return (
    <div className="space-y-3">
      {targetProgress !== undefined && (
        <div className="space-y-2">
          <div
            className="h-2 overflow-hidden rounded-sm"
            style={{
              backgroundColor: "color-mix(in oklab, var(--foreground) 7%, transparent)",
            }}
          >
            <div
              className="dashboard-progress-fill h-full rounded-sm"
              style={{ backgroundColor: color, width: `${targetProgress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs leading-none">
            <span className="font-medium text-foreground">{targetGained}</span>
            <span className="text-muted-foreground">{targetGoal}</span>
          </div>
        </div>
      )}

      <div className="space-y-2">
        <div role="img" aria-label="Bars chart" className="h-8 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <XAxis dataKey="name" hide />
              <YAxis hide domain={[0, maxValue]} />
              <RechartsTooltip
                cursor={false}
                content={
                  <DashboardChartTooltip
                    colors={{ value: color }}
                    names={{ value: "Return" }}
                  />
                }
              />
              <Bar
                activeBar={(props: BarShapeProps) => (
                  <rect
                    x={props.x ?? 0}
                    y={props.y ?? 0}
                    width={props.width ?? 0}
                    height={props.height ?? 0}
                    rx="0.25rem"
                    fill={
                      props.payload?.isActive
                        ? color
                        : `color-mix(in oklab, ${color} 65%, transparent)`
                    }
                  />
                )}
                dataKey="value"
                fill={color}
                isAnimationActive
                shape={(props: BarShapeProps) => (
                  <rect
                    x={props.x ?? 0}
                    y={props.y ?? 0}
                    width={props.width ?? 0}
                    height={props.height ?? 0}
                    rx="0.25rem"
                    fill={
                      props.payload?.isActive
                        ? color
                        : `color-mix(in oklab, ${color} 35%, transparent)`
                    }
                  />
                )}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-3 text-xs leading-none text-muted-foreground">
          {axisLabels.map((label) => (
            <span key={label} className={label === axisLabels[1] ? "text-center" : label === axisLabels[2] ? "text-right" : ""}>
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Capitalio-style chart for Asset Classes (used for Uang Masuk)
export function KpiAllocationChart({
  data,
}: {
  data: readonly { label: string; value: number; color: string }[];
}) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const chartData = [
    Object.fromEntries(data.map((item) => [item.label, (item.value / total) * 100])),
  ];

  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <div role="img" aria-label="Allocation" className="h-5 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          >
            <XAxis type="number" hide domain={[0, 100]} />
            <YAxis type="category" hide />
            <defs>
              {data.map((allocation, index) => (
                <pattern
                  key={allocation.label}
                  id={`kpi-alloc-${index}-${allocation.label.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}-pattern`}
                  width="24"
                  height="24"
                  patternTransform="rotate(45)"
                  patternUnits="userSpaceOnUse"
                >
                  <rect width="24" height="24" fill={allocation.color} />
                  <rect
                    width="10"
                    height="24"
                    fill={`color-mix(in oklab, ${allocation.color} 89%, black)`}
                  />
                </pattern>
              ))}
            </defs>
            {data.map((allocation, index) => (
              <Bar
                key={allocation.label}
                dataKey={allocation.label}
                fill={`url(#kpi-alloc-${index}-${allocation.label.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}-pattern)`}
                isAnimationActive
                radius={
                  index === 0
                    ? [6, 0, 0, 6]
                    : [0, 6, 6, 0]
                }
                stackId="allocation"
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span
              className="size-3 shrink-0 rounded-xs"
              style={{ backgroundColor: item.color }}
            />
            <span className="min-w-0 flex-1 truncate text-xs text-foreground/80">
              {item.label}
            </span>
            <span className="text-xs font-semibold text-foreground">
              {formatRupiahCompact(item.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AttendanceBarChart({ data }: { data: AttendancePoint[] }) {
  return (
    <div
      className="h-64 w-full"
      role="img"
      aria-label="Grafik absensi Boxing dan Muay Thai"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          barCategoryGap="22%"
          barGap={2}
          margin={{ top: 8, right: 8, bottom: 0, left: -16 }}
        >
          <CartesianGrid
            vertical={false}
            stroke="var(--border)"
            strokeDasharray="3 5"
          />
          <XAxis
            axisLine={false}
            dataKey="label"
            dy={8}
            tick={axisTick}
            tickLine={false}
          />
          <YAxis
            axisLine={false}
            tick={axisTick}
            tickLine={false}
            width={42}
          />
          <RechartsTooltip
            cursor={{ fill: "var(--muted)", fillOpacity: 0.5 }}
            content={
              <DashboardChartTooltip
                colors={{
                  boxing: boxingColor,
                  muayThai: muayThaiColor,
                }}
                names={{
                  boxing: "Boxing",
                  muayThai: "Muay Thai",
                }}
                valueFormatter={(value) => formatNumber(Number(value))}
              />
            }
          />
          <Bar
            dataKey="boxing"
            fill={boxingColor}
            isAnimationActive
            maxBarSize={22}
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="muayThai"
            fill={muayThaiColor}
            isAnimationActive
            maxBarSize={22}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MoneyLineChart({ data }: { data: MoneyPoint[] }) {
  return (
    <div
      className="dashboard-dot-grid h-64 w-full overflow-hidden rounded-md"
      role="img"
      aria-label="Grafik uang masuk dan uang keluar"
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 16, right: 8, bottom: 0, left: 0 }}
        >
          <defs>
            <linearGradient
              id="fcc-income-fill"
              x1="0"
              x2="0"
              y1="0"
              y2="1"
            >
              <stop offset="0%" stopColor={incomeColor} stopOpacity="0.32" />
              <stop offset="100%" stopColor={incomeColor} stopOpacity="0" />
            </linearGradient>
          </defs>
          <XAxis
            axisLine={false}
            dataKey="label"
            dy={8}
            tick={axisTick}
            tickLine={false}
          />
          <YAxis
            axisLine={false}
            domain={[0, "auto"]}
            tick={axisTick}
            tickFormatter={formatRupiahAxis}
            tickLine={false}
            width={52}
          />
          <RechartsTooltip
            cursor={{
              stroke: "var(--border)",
              strokeDasharray: "3 5",
            }}
            content={
              <DashboardChartTooltip
                colors={{
                  income: incomeColor,
                  expense: expenseColor,
                }}
                names={{
                  income: "Uang masuk",
                  expense: "Uang keluar",
                }}
                valueFormatter={(value) => formatRupiahCompact(Number(value))}
              />
            }
          />
          <Area
            activeDot={{ r: 4, strokeWidth: 0, fill: incomeColor }}
            dataKey="income"
            dot={false}
            fill="url(#fcc-income-fill)"
            isAnimationActive
            stroke={incomeColor}
            strokeWidth={3}
            type="monotone"
          />
          <Area
            activeDot={{ r: 4, strokeWidth: 0, fill: expenseColor }}
            dataKey="expense"
            dot={false}
            fill="transparent"
            isAnimationActive
            stroke={expenseColor}
            strokeDasharray="8 8"
            strokeWidth={2}
            type="monotone"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MemberStatusDonut({
  segments,
}: {
  segments: MemberStatusPoint[];
}) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0);
  const chartData = segments.map((segment) => ({
    name: segment.label,
    value: segment.percent,
    fill: statusColors[segment.tone],
  }));

  return (
    <div className="relative mx-auto aspect-square w-full max-w-56">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            cornerRadius={4}
            data={chartData}
            dataKey="value"
            endAngle={-270}
            innerRadius="68%"
            isAnimationActive
            outerRadius="88%"
            paddingAngle={6}
            startAngle={90}
            stroke="none"
          >
            {chartData.map((segment) => (
              <Cell key={segment.name} fill={segment.fill} />
            ))}
          </Pie>
          <RechartsTooltip
            content={
              <DashboardChartTooltip
                valueFormatter={(value) => `${value}%`}
              />
            }
            cursor={false}
            wrapperStyle={{ zIndex: 20 }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-semibold leading-none">
          {formatNumber(total)}
        </span>
        <span className="mt-2 text-base text-muted-foreground">member</span>
      </div>
    </div>
  );
}
