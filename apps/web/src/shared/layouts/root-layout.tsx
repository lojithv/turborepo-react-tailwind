import { Outlet } from "react-router";
import { NavItem, NavSection } from "../components/nav-item";
import {
  HomeIcon,
  UsersIcon,
  CubeIcon,
  ChartBarIcon,
  CogIcon,
  InfoIcon,
  SwatchIcon,
} from "../components/icons";

export function RootLayout() {
  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-r border-gray-200 bg-white">
        <div className="flex h-16 items-center gap-2 border-b border-gray-200 px-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-sm font-bold text-white">
            T
          </div>
          <span className="text-lg font-semibold tracking-tight text-gray-900">
            Turborepo
          </span>
        </div>

        <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-5">
          <NavSection label="Overview">
            <NavItem to="/" icon={<HomeIcon />}>Dashboard</NavItem>
            <NavItem to="/analytics" icon={<ChartBarIcon />}>Analytics</NavItem>
          </NavSection>

          <NavSection label="Management">
            <NavItem to="/users" icon={<UsersIcon />}>Users</NavItem>
            <NavItem to="/products" icon={<CubeIcon />}>Products</NavItem>
          </NavSection>

          <NavSection label="System">
            <NavItem to="/settings" icon={<CogIcon />}>Settings</NavItem>
            <NavItem to="/about" icon={<InfoIcon />}>About</NavItem>
          </NavSection>

          {import.meta.env.DEV && (
            <NavSection label="Developer">
              <NavItem to="/ui" icon={<SwatchIcon />}>UI Library</NavItem>
            </NavSection>
          )}
        </nav>

        <div className="border-t border-gray-200 px-5 py-4">
          <p className="text-xs text-gray-400">Turborepo Monorepo v0.1.0</p>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <main className="flex-1 overflow-y-auto px-8 py-8">
          <div className="mx-auto max-w-5xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
