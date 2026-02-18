import { Card } from "@repo/ui";

export interface MonthlyData {
  month: string;
  value: number;
}

interface BarChartProps {
  data: MonthlyData[];
  title: string;
}

export function BarChart({ data, title }: BarChartProps) {
  const max = Math.max(...data.map((d) => d.value));

  return (
    <Card>
      <h3 className="mb-4 text-lg font-semibold text-gray-900">{title}</h3>
      <div className="flex items-end gap-2" style={{ height: 180 }}>
        {data.map((d) => (
          <div key={d.month} className="flex flex-1 flex-col items-center gap-1">
            <span className="text-xs font-medium text-gray-600">{d.value}</span>
            <div
              className="w-full rounded-t-md bg-primary-500 transition-all"
              style={{ height: `${(d.value / max) * 140}px` }}
            />
            <span className="text-xs text-gray-400">{d.month}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
