import { useLoaderData } from "react-router";
import { Button } from "@repo/ui";
import { useToggle } from "@repo/hooks";
import { PackageCard } from "../components/package-card";
import { ArchitecturePanel } from "../components/architecture-panel";
import { QuickStartCard } from "../components/quick-start-card";
import type { DashboardData } from "../routes";

export function DashboardPage() {
  const { greeting, packages } = useLoaderData<DashboardData>();
  const [isExpanded, toggleExpanded] = useToggle(false);

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          {greeting}
        </h1>
        <p className="max-w-2xl text-lg text-gray-600">
          A modular monorepo powered by{" "}
          <strong className="text-gray-900">Turborepo</strong>,{" "}
          <strong className="text-gray-900">React</strong>,{" "}
          <strong className="text-gray-900">React Router</strong>, and{" "}
          <strong className="text-gray-900">Tailwind CSS</strong>. No Next.js
          &mdash; pure client-side SPA with data routing.
        </p>
        <div className="flex gap-3">
          <Button onClick={toggleExpanded}>
            {isExpanded ? "Collapse Details" : "Show Details"}
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              window.open("https://turbo.build/repo/docs", "_blank")
            }
          >
            Documentation
          </Button>
        </div>
      </section>

      {isExpanded && <ArchitecturePanel />}

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900">Packages</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <PackageCard
              key={pkg.name}
              name={pkg.name}
              description={pkg.description}
            />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900">Quick Start</h2>
        <QuickStartCard />
      </section>
    </div>
  );
}
