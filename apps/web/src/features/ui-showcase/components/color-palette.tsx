import { ComponentSection } from "./component-section";

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

const swatchClass: Record<number, string> = {
  50: "bg-primary-50",
  100: "bg-primary-100",
  200: "bg-primary-200",
  300: "bg-primary-300",
  400: "bg-primary-400",
  500: "bg-primary-500",
  600: "bg-primary-600",
  700: "bg-primary-700",
  800: "bg-primary-800",
  900: "bg-primary-900",
  950: "bg-primary-950",
};

export function ColorPalette() {
  return (
    <ComponentSection
      title="Color Palette"
      description="Primary color scale defined in @repo/tailwind-config. Override the CSS custom properties to rebrand."
    >
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">Primary</p>
        <div className="flex gap-1.5">
          {shades.map((shade) => (
            <div key={shade} className="flex flex-1 flex-col items-center gap-1.5">
              <div className={`${swatchClass[shade]} h-12 w-full rounded-lg`} />
              <span className="text-xs text-gray-500">{shade}</span>
            </div>
          ))}
        </div>
      </div>
    </ComponentSection>
  );
}
