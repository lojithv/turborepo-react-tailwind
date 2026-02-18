import { useToggle } from "@repo/hooks";
import { Button } from "@repo/ui";
import { cn } from "@repo/utils";
import { ComponentSection } from "./component-section";

export function HooksExamples() {
  const [toggled, toggle] = useToggle(false);
  const [expanded, toggleExpanded] = useToggle(false);

  return (
    <ComponentSection
      title="Hooks &amp; Utilities"
      description="Shared hooks from @repo/hooks and utility functions from @repo/utils."
    >
      <div className="space-y-6">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            useToggle (@repo/hooks)
          </p>
          <div className="flex items-center gap-4">
            <Button variant={toggled ? "primary" : "secondary"} onClick={toggle}>
              {toggled ? "ON" : "OFF"}
            </Button>
            <code className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-700">
              useToggle({String(toggled)}) &rarr; [{String(toggled)}, toggle]
            </code>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            cn() (@repo/utils)
          </p>
          <div className="space-y-3">
            <p className="text-sm text-gray-600">
              Merges class names with <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs">clsx</code> + <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs">tailwind-merge</code> to
              resolve Tailwind conflicts:
            </p>
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={toggleExpanded}>
                Toggle color
              </Button>
              <div
                className={cn(
                  "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  expanded ? "bg-primary-100 text-primary-800" : "bg-gray-100 text-gray-800",
                )}
              >
                cn("bg-gray-100", {expanded && "bg-primary-100"}) resolves to{" "}
                <strong>{expanded ? "bg-primary-100" : "bg-gray-100"}</strong>
              </div>
            </div>
            <pre className="rounded-lg bg-gray-900 p-4 text-xs text-gray-300 overflow-x-auto">
              <code>{`import { cn } from "@repo/utils";

cn("px-4 py-2 bg-gray-100", isActive && "bg-primary-100")
// tailwind-merge deduplicates: "px-4 py-2 bg-primary-100"`}</code>
            </pre>
          </div>
        </div>
      </div>
    </ComponentSection>
  );
}
