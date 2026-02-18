import { createBrowserRouter, type RouteObject } from "react-router";
import { RootLayout } from "./shared/layouts/root-layout";
import { dashboardRoutes } from "./features/dashboard";
import { analyticsRoutes } from "./features/analytics";
import { usersRoutes } from "./features/users";
import { productsRoutes } from "./features/products";
import { settingsRoutes } from "./features/settings";
import { aboutRoutes } from "./features/about";

const devOnlyRoutes: RouteObject[] = [];

if (import.meta.env.DEV) {
  const { uiShowcaseRoutes } = await import("./features/ui-showcase");
  devOnlyRoutes.push(...uiShowcaseRoutes);
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      ...dashboardRoutes,
      ...analyticsRoutes,
      ...usersRoutes,
      ...productsRoutes,
      ...settingsRoutes,
      ...aboutRoutes,
      ...devOnlyRoutes,
    ],
  },
]);
