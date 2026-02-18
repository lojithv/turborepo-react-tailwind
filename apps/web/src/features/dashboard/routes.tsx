import type { RouteObject } from "react-router";
import { DashboardPage } from "./pages/dashboard-page";

export interface DashboardData {
  greeting: string;
  packages: { name: string; description: string }[];
}

function dashboardLoader(): DashboardData {
  return {
    greeting: "Welcome to your Turborepo monorepo",
    packages: [
      {
        name: "@repo/ui",
        description:
          "Shared UI component library with Button, Card, and more. Built with Tailwind CSS and composable via className props.",
      },
      {
        name: "@repo/utils",
        description:
          "Shared utility functions including cn() for merging Tailwind classes with clsx and tailwind-merge.",
      },
      {
        name: "@repo/hooks",
        description:
          "Shared React hooks like useToggle. Encapsulate reusable stateful logic across your apps.",
      },
    ],
  };
}

export const dashboardRoutes: RouteObject[] = [
  {
    index: true,
    element: <DashboardPage />,
    loader: dashboardLoader,
  },
];
