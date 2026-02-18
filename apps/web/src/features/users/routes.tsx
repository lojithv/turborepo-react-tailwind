import type { RouteObject } from "react-router";
import { UsersPage } from "./pages/users-page";
import type { User } from "./components/user-table";

export interface UsersData {
  users: User[];
}

function usersLoader(): UsersData {
  return {
    users: [
      { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Admin", status: "active" },
      { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Editor", status: "active" },
      { id: 3, name: "Carol Williams", email: "carol@example.com", role: "Viewer", status: "inactive" },
      { id: 4, name: "David Brown", email: "david@example.com", role: "Editor", status: "active" },
      { id: 5, name: "Eve Davis", email: "eve@example.com", role: "Admin", status: "active" },
      { id: 6, name: "Frank Miller", email: "frank@example.com", role: "Viewer", status: "inactive" },
    ],
  };
}

export const usersRoutes: RouteObject[] = [
  {
    path: "users",
    element: <UsersPage />,
    loader: usersLoader,
  },
];
