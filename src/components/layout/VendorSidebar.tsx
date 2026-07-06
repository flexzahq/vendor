import { Link, useLocation } from "react-router-dom";
import { FlexzaLogo } from "@/components/FlexzaLogo";
import { cn } from "@/lib/utils";
import { useStaffAuth } from "@/contexts/StaffAuthContext";
import { initialsFromName } from "@/lib/staff";
import { useProfileMenu } from "@/contexts/ProfileMenuContext";

const NAV = [
  { to: "/clinic", label: "Dashboard" },
  { to: "/token", label: "Queue" },
  { to: "/patients", label: "Patients" },
  { to: "/notifications", label: "Notifications" },
  { to: "/settings", label: "Settings", matchPrefix: true },
];

export function VendorSidebar() {
  const { pathname } = useLocation();
  const { session } = useStaffAuth();
  const { openProfile } = useProfileMenu();

  const initials = session
    ? initialsFromName(session.staffName, session.staffMobile)
    : "FX";

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border/60 bg-white md:flex">
      <div className="border-b border-border/60 p-6">
        <FlexzaLogo size="sm" />
        <p className="mt-3 truncate text-sm font-semibold">{session?.clinicName}</p>
        <p className="truncate text-xs text-muted-foreground">{session?.doctorName}</p>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {NAV.map(({ to, label, matchPrefix }) => {
          const active = matchPrefix
            ? pathname.startsWith(to)
            : pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                "block rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                active
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={openProfile}
        className="m-4 flex items-center gap-3 rounded-xl border border-border/60 p-3 text-left transition-colors hover:bg-accent"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{session?.staffName}</p>
          <p className="truncate text-xs text-muted-foreground">View profile</p>
        </div>
      </button>
    </aside>
  );
}
