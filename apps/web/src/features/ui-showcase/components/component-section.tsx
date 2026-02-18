interface ComponentSectionProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export function ComponentSection({ title, description, children }: ComponentSectionProps) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-6">{children}</div>
    </section>
  );
}
