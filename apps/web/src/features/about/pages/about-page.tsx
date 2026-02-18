import { FeatureGrid } from "../components/feature-grid";

export function AboutPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          About This Project
        </h1>
        <p className="max-w-2xl text-lg text-gray-600">
          This is a production-ready monorepo template demonstrating how to
          build a scalable React application without a meta-framework. It
          uses <strong className="text-gray-900">React Router</strong> for
          routing, <strong className="text-gray-900">Vite</strong> for
          bundling, and <strong className="text-gray-900">Turborepo</strong>{" "}
          for orchestration.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900">Key Features</h2>
        <FeatureGrid />
      </section>
    </div>
  );
}
