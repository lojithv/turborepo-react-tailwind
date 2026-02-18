import { NavLink } from "react-router";
import { cn } from "@repo/utils";

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

export function NavItem({ to, icon, children }: NavItemProps) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
          isActive
            ? "bg-primary-50 text-primary-700"
            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
        )
      }
    >
      <span className="h-5 w-5 shrink-0">{icon}</span>
      {children}
    </NavLink>
  );
}

interface NavSectionProps {
  label: string;
  children: React.ReactNode;
}

export function NavSection({ label, children }: NavSectionProps) {
  return (
    <div className="space-y-1">
      <p className="px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
        {label}
      </p>
      {children}
    </div>
  );
}
