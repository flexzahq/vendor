import { NavLink, Outlet } from "react-router-dom";
import {
  Clock,
  Headphones,
  Settings2,
  Store,
} from "lucide-react";
import { cn } from "@/lib/utils";

const SECTIONS = [
  {
    to: "/settings/queue",
    label: "Queue rules",
    description: "Wait time & daily token limit",
    icon: Clock,
    highlight: true,
  },
  {
    to: "/settings/clinic",
    label: "Clinic profile",
    description: "Name, hours & about",
    icon: Store,
  },
  {
    to: "/settings/help",
    label: "Support",
    description: "Contact Flexza team",
    icon: Headphones,
  },
] as const;

export function SettingsLayout() {
  return (
    <div className="page-container py-6 md:py-8">
      <div className="mb-6 md:mb-8">
        <div className="flex items-center gap-2 text-primary">
          <Settings2 className="h-5 w-5" />
          <span className="text-sm font-semibold uppercase tracking-wide">Settings</span>
        </div>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">Clinic settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Section wise options — pick a category from the menu
        </p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <nav className="lg:w-64 lg:shrink-0">
          <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
            {SECTIONS.map(({ to, label, description, icon: Icon, ...rest }) => {
              const highlight = "highlight" in rest && rest.highlight;
              return (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cn(
                    "flex min-w-[200px] shrink-0 items-start gap-3 rounded-2xl border px-4 py-3 transition-all lg:min-w-0",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-soft"
                      : "border-border/60 bg-white hover:border-primary/30 hover:bg-accent",
                    highlight &&
                      !isActive &&
                      "border-amber-300 bg-amber-50/80 ring-1 ring-amber-200",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={cn(
                        "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                        isActive
                          ? "bg-primary-foreground/15"
                          : highlight
                            ? "bg-amber-500 text-white"
                            : "bg-primary/10 text-primary",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 text-left">
                      <span className="block text-sm font-semibold">{label}</span>
                      <span
                        className={cn(
                          "block text-xs",
                          isActive ? "text-primary-foreground/80" : "text-muted-foreground",
                        )}
                      >
                        {description}
                      </span>
                    </span>
                  </>
                )}
              </NavLink>
            );
            })}
          </div>
        </nav>

        <div className="min-w-0 flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
