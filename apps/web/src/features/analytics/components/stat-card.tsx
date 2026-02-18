import { Card } from "@repo/ui";
import { cn } from "@repo/utils";

interface StatCardProps {
  label: string;
  value: string;
  change: number;
}

export function StatCard({ label, value, change }: StatCardProps) {
  const isPositive = change >= 0;

  return (
    <Card>
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
      <p
        className={cn(
          "mt-2 flex items-center gap-1 text-sm font-medium",
          isPositive ? "text-green-600" : "text-red-600",
        )}
      >
        <span>{isPositive ? "\u2191" : "\u2193"}</span>
        {Math.abs(change)}% from last month
      </p>
    </Card>
  );
}
