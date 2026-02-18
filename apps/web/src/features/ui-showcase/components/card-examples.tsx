import { Card, CardHeader, CardTitle, CardContent } from "@repo/ui";
import { ComponentSection } from "./component-section";

export function CardExamples() {
  return (
    <ComponentSection
      title="Card"
      description="Composable Card with CardHeader, CardTitle, and CardContent sub-components. Accepts className overrides."
    >
      <div className="space-y-6">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">Basic Card</p>
          <div className="max-w-sm">
            <Card>
              <CardHeader>
                <CardTitle>Card Title</CardTitle>
              </CardHeader>
              <CardContent>
                This is the card content area. It supports any React children and
                can be styled with Tailwind classes via the className prop.
              </CardContent>
            </Card>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">Card Grid</p>
          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-3xl font-bold text-gray-900">1,234</span>
                <p className="mt-1 text-xs text-green-600">+12.5% from last week</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                  <span className="font-medium text-gray-900">All systems operational</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <p>3 deploys today</p>
                <p className="mt-1 text-xs text-gray-400">Last: 12 minutes ago</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">Custom Styling via className</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="border-primary-200 bg-primary-50">
              <CardHeader>
                <CardTitle className="text-primary-900">Branded Card</CardTitle>
              </CardHeader>
              <CardContent className="text-primary-700">
                Using primary color overrides through className props.
              </CardContent>
            </Card>
            <Card className="bg-gray-900 text-gray-100">
              <CardHeader>
                <CardTitle className="text-gray-100">Dark Card</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-400">
                Inverted color scheme using Tailwind utilities.
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </ComponentSection>
  );
}
