import { useLoaderData } from "react-router";
import { Button } from "@repo/ui";
import { UserTable } from "../components/user-table";
import { UserStats } from "../components/user-stats";
import type { UsersData } from "../routes";

export function UsersPage() {
  const { users } = useLoaderData<UsersData>();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Users</h1>
          <p className="mt-1 text-gray-500">Manage team members and their permissions.</p>
        </div>
        <Button>Add User</Button>
      </div>

      <UserStats users={users} />
      <UserTable users={users} />
    </div>
  );
}
