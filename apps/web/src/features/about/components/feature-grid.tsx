import { Card, CardHeader, CardTitle, CardContent } from "@repo/ui";

const features = [
  {
    title: "Modular Architecture",
    description:
      "Each concern is isolated into its own package. UI components, utilities, and hooks live in separate workspaces, making them independently versioned and testable.",
  },
  {
    title: "Zero-Config Internal Packages",
    description:
      "Internal packages export raw TypeScript source. Vite handles transpilation on the fly, so there's no build step required for shared libraries during development.",
  },
  {
    title: "Data Routing",
    description:
      "React Router v7 data APIs let you colocate data loading with route components. Loaders run before rendering, eliminating loading waterfalls and simplifying data flow.",
  },
  {
    title: "Shared Design System",
    description:
      "A centralized Tailwind CSS configuration ensures consistent colors, typography, and spacing across all packages and applications in the monorepo.",
  },
  {
    title: "Cached Builds",
    description:
      "Turborepo caches build outputs and only rebuilds what changed. CI and local builds become dramatically faster as the codebase grows.",
  },
  {
    title: "Type Safety Everywhere",
    description:
      "Shared TypeScript configs enforce strict type checking across the entire monorepo, catching errors at compile time rather than runtime.",
  },
];

export function FeatureGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((feature) => (
        <Card key={feature.title}>
          <CardHeader>
            <CardTitle>{feature.title}</CardTitle>
          </CardHeader>
          <CardContent>{feature.description}</CardContent>
        </Card>
      ))}
    </div>
  );
}
