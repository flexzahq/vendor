import { cn } from "@/lib/utils";
import { useStaffAuth } from "@/contexts/StaffAuthContext";
import { initialsFromName } from "@/lib/staff";

type Props = {
  onClick?: () => void;
  className?: string;
};

export function AvatarButton({ onClick, className }: Props) {
  const { session } = useStaffAuth();
  const initials = session
    ? initialsFromName(session.staffName, session.staffMobile)
    : "FX";

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground",
        className,
      )}
    >
      {initials}
    </button>
  );
}
