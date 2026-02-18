import { Card, CardHeader, CardTitle, CardContent } from "@repo/ui";

interface PackageCardProps {
  name: string;
  description: string;
}

export function PackageCard({ name, description }: PackageCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm font-semibold text-primary-700">
            {name}
          </code>
        </CardTitle>
      </CardHeader>
      <CardContent>{description}</CardContent>
    </Card>
  );
}
