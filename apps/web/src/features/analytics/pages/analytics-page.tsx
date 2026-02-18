import { useLoaderData } from "react-router";
import { StatCard } from "../components/stat-card";
import { ActivityFeed } from "../components/activity-feed";
import { BarChart } from "../components/bar-chart";
import type { AnalyticsData } from "../routes";

export function AnalyticsPage() {
  const { stats, activities, monthlyRevenue } = useLoaderData<AnalyticsData>();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Analytics</h1>
        <p className="mt-1 text-gray-500">Key metrics and recent activity across your workspace.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <BarChart data={monthlyRevenue} title="Monthly Revenue" />
        </div>
        <div className="lg:col-span-2">
          <ActivityFeed activities={activities} />
        </div>
      </div>
    </div>
  );
}
