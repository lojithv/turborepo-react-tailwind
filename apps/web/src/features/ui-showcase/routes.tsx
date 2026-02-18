import type { RouteObject } from "react-router";
import { UIShowcasePage } from "./pages/ui-showcase-page";

export const uiShowcaseRoutes: RouteObject[] = [
  {
    path: "ui",
    element: <UIShowcasePage />,
  },
];
