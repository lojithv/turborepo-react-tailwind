const items = [
  {
    label: "Vite",
    text: "Lightning-fast dev server and optimized production builds",
  },
  {
    label: "React Router v7",
    text: "Data routing with loaders, actions, and nested layouts",
  },
  {
    label: "Tailwind CSS v4",
    text: "Utility-first styling with a shared design system",
  },
  {
    label: "pnpm workspaces",
    text: "Efficient dependency management across packages",
  },
  {
    label: "Turborepo",
    text: "Incremental builds and cached task orchestration",
  },
];

export function ArchitecturePanel() {
  return (
    <section className="space-y-3 rounded-xl border border-primary-200 bg-primary-50 p-6">
      <h2 className="font-semibold text-primary-900">Architecture</h2>
      <ul className="space-y-1.5 text-sm text-primary-800">
        {items.map((item) => (
          <li key={item.label}>
            <strong>{item.label}</strong> &mdash; {item.text}
          </li>
        ))}
      </ul>
    </section>
  );
}
