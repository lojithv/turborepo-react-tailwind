import type { RouteObject } from "react-router";
import { AnalyticsPage } from "./pages/analytics-page";
import type { Activity } from "./components/activity-feed";
import type { MonthlyData } from "./components/bar-chart";

export interface AnalyticsData {
  stats: { label: string; value: string; change: number }[];
  activities: Activity[];
  monthlyRevenue: MonthlyData[];
}

function analyticsLoader(): AnalyticsData {
  return {
    stats: [
      { label: "Total Revenue", value: "$48,250", change: 12.5 },
      { label: "Active Users", value: "2,340", change: 8.1 },
      { label: "Conversion Rate", value: "3.2%", change: -1.4 },
      { label: "Avg. Session", value: "4m 32s", change: 5.7 },
    ],
    activities: [
      { id: 1, action: "Deployed", subject: "v2.4.1 to production", time: "2 minutes ago" },
      { id: 2, action: "Created", subject: "new feature branch feat/sidebar", time: "18 minutes ago" },
      { id: 3, action: "Merged", subject: "PR #142 into main", time: "1 hour ago" },
      { id: 4, action: "Updated", subject: "dependencies in @repo/ui", time: "3 hours ago" },
      { id: 5, action: "Fixed", subject: "build cache invalidation issue", time: "5 hours ago" },
    ],
    monthlyRevenue: [
      { month: "Jul", value: 4200 },
      { month: "Aug", value: 5800 },
      { month: "Sep", value: 5100 },
      { month: "Oct", value: 6400 },
      { month: "Nov", value: 7200 },
      { month: "Dec", value: 6800 },
      { month: "Jan", value: 8100 },
      { month: "Feb", value: 9500 },
    ],
  };
}

export const analyticsRoutes: RouteObject[] = [
  {
    path: "analytics",
    element: <AnalyticsPage />,
    loader: analyticsLoader,
  },
];
