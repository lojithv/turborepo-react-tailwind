import { Card } from "@repo/ui";

export interface Activity {
  id: number;
  action: string;
  subject: string;
  time: string;
}

interface ActivityFeedProps {
  activities: Activity[];
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <Card>
      <h3 className="mb-4 text-lg font-semibold text-gray-900">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3 border-b border-gray-100 pb-3 last:border-0 last:pb-0">
            <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary-500" />
            <div className="min-w-0 flex-1">
              <p className="text-sm text-gray-900">
                <span className="font-medium">{activity.action}</span>{" "}
                {activity.subject}
              </p>
              <p className="mt-0.5 text-xs text-gray-400">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
