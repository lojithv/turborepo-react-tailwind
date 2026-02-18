import { ButtonExamples } from "../components/button-examples";
import { CardExamples } from "../components/card-examples";
import { HooksExamples } from "../components/hooks-examples";
import { ColorPalette } from "../components/color-palette";

export function UIShowcasePage() {
  return (
    <div className="space-y-10">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-200">
          DEV ONLY
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
          UI Library
        </h1>
        <p className="mt-1 text-gray-500">
          Interactive showcase of every component from{" "}
          <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs font-semibold text-primary-700">@repo/ui</code>,{" "}
          <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs font-semibold text-primary-700">@repo/hooks</code>, and{" "}
          <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs font-semibold text-primary-700">@repo/utils</code>.
          This page is only available in development.
        </p>
      </div>

      <ColorPalette />
      <ButtonExamples />
      <CardExamples />
      <HooksExamples />
    </div>
  );
}
