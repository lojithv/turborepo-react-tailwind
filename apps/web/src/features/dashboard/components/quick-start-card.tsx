import { Card } from "@repo/ui";

const snippet = `# Install dependencies
pnpm install

# Start development
pnpm dev

# Build all packages
pnpm build

# Type-check everything
pnpm type-check`;

export function QuickStartCard() {
  return (
    <Card className="bg-gray-900 text-gray-100">
      <pre className="overflow-x-auto text-sm leading-relaxed">
        <code>{snippet}</code>
      </pre>
    </Card>
  );
}
