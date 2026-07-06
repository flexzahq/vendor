import { Link, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Headphones,
  LogOut,
  Settings2,
  Store,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStaffAuth } from "@/contexts/StaffAuthContext";
import { logoutStaff } from "@/lib/auth";
import { initialsFromName } from "@/lib/staff";

interface ProfileDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const menuItems = [
  {
    to: "/settings/clinic",
    icon: Store,
    title: "Clinic profile",
    subtitle: "Clinic name, hours & about",
  },
  {
    to: "/settings",
    icon: Settings2,
    title: "All settings",
    subtitle: "Queue rules & more",
  },
  {
    to: "/settings/help",
    icon: Headphones,
    title: "Get help",
    subtitle: "Contact Flexza support",
  },
];

export function ProfileDrawer({ open, onOpenChange }: ProfileDrawerProps) {
  const { session, setSession } = useStaffAuth();
  const navigate = useNavigate();

  const initials = session
    ? initialsFromName(session.staffName, session.staffMobile)
    : "FX";

  const handleLogout = async () => {
    await logoutStaff();
    setSession(null);
    onOpenChange(false);
    navigate("/login");
  };

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/40 backdrop-blur-md transition-all duration-500 ease-smooth",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => onOpenChange(false)}
        aria-hidden={!open}
      />
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-background shadow-2xl transition-transform duration-500 ease-smooth md:max-w-md",
          open ? "translate-x-0" : "translate-x-full",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Profile menu"
      >
        <div className="relative bg-gradient-to-b from-mint to-background px-6 pb-12 pt-6">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 shadow-sm"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="flex flex-col items-center pt-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground shadow-glow ring-4 ring-white">
              {initials}
            </div>
            <h2 className="mt-4 text-lg font-bold">{session?.staffName ?? "Staff"}</h2>
            <p className="text-sm text-muted-foreground">{session?.staffMobile}</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          <div className="space-y-2">
            {menuItems.map(({ to, icon: Icon, title, subtitle }, i) => (
              <Link
                key={to}
                to={to}
                onClick={() => onOpenChange(false)}
                className="web-card-interactive flex items-center gap-4 p-4 animate-fade-up"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-muted-foreground">{subtitle}</p>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" />
              </Link>
            ))}
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="flex w-full items-center gap-4 rounded-2xl p-4 transition-colors hover:bg-destructive/5"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-destructive/10">
                <LogOut className="h-5 w-5 text-destructive" />
              </div>
              <p className="font-semibold text-destructive">Logout</p>
            </button>
          </div>
        </div>

        <p className="pb-6 text-center text-sm text-muted-foreground">Flexza Vendor 0.1</p>
      </div>
    </>
  );
}
