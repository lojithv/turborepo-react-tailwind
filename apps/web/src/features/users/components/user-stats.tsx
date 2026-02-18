import { Card } from "@repo/ui";
import type { User } from "./user-table";

interface UserStatsProps {
  users: User[];
}

export function UserStats({ users }: UserStatsProps) {
  const total = users.length;
  const active = users.filter((u) => u.status === "active").length;
  const roles = new Set(users.map((u) => u.role)).size;

  const stats = [
    { label: "Total Users", value: total },
    { label: "Active", value: active },
    { label: "Inactive", value: total - active },
    { label: "Roles", value: roles },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="flex flex-col items-center py-5">
          <span className="text-3xl font-bold text-gray-900">{stat.value}</span>
          <span className="mt-1 text-sm text-gray-500">{stat.label}</span>
        </Card>
      ))}
    </div>
  );
}
