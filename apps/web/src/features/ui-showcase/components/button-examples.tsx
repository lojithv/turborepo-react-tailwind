import { Button } from "@repo/ui";
import { ComponentSection } from "./component-section";

export function ButtonExamples() {
  return (
    <ComponentSection
      title="Button"
      description="Primary, secondary, and ghost variants in three sizes. Supports disabled state."
    >
      <div className="space-y-6">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">Variants</p>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">Sizes</p>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">Disabled</p>
          <div className="flex flex-wrap items-center gap-3">
            <Button disabled variant="primary">Primary</Button>
            <Button disabled variant="secondary">Secondary</Button>
            <Button disabled variant="ghost">Ghost</Button>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">All Combinations</p>
          <div className="grid grid-cols-3 gap-3">
            {(["primary", "secondary", "ghost"] as const).map((variant) =>
              (["sm", "md", "lg"] as const).map((size) => (
                <Button key={`${variant}-${size}`} variant={variant} size={size}>
                  {variant} / {size}
                </Button>
              )),
            )}
          </div>
        </div>
      </div>
    </ComponentSection>
  );
}
