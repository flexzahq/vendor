import { useStaffAuth } from "@/contexts/StaffAuthContext";

type Props = {
  className?: string;
};

export function ClinicBrand({ className }: Props) {
  const { session } = useStaffAuth();
  return (
    <div className={className}>
      <p className="font-bold leading-tight">{session?.clinicName ?? "Clinic"}</p>
      {session?.clinicName ? (
        <p className="text-xs text-muted-foreground">{session.doctorName}</p>
      ) : null}
    </div>
  );
}
