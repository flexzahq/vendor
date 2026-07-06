import { useQuery } from "@tanstack/react-query";
import { Loader2, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { VendorPageHeader } from "@/components/layout/VendorPageHeader";
import { PageHero } from "@/components/layout/PageHero";
import { QuickActions } from "@/components/QuickActions";
import { StatCard } from "@/components/ui/StatCard";
import { DoctorQrCard } from "@/components/DoctorQrCard";
import { useStaffAuth } from "@/contexts/StaffAuthContext";
import { useQueueRealtime } from "@/hooks/use-queue-realtime";
import {
  fetchStaffQueue,
  formatTokenTime,
  initialsFromName,
  listDoctorPatients,
} from "@/lib/staff";
import { Button } from "@/components/ui/button";

export default function Clinic() {
  const { session } = useStaffAuth();
  const doctorCode = session?.doctorCode ?? "";

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["staff-queue", doctorCode],
    queryFn: () => fetchStaffQueue(doctorCode),
    enabled: Boolean(doctorCode),
    refetchInterval: 60_000,
  });

  const { data: patients = [] } = useQuery({
    queryKey: ["doctor-patients", doctorCode],
    queryFn: () => listDoctorPatients(doctorCode),
    enabled: Boolean(doctorCode),
  });

  useQueueRealtime({
    doctorId: data?.doctorId,
    enabled: Boolean(data?.doctorId),
    onChange: () => void refetch(),
  });

  const firstName =
    session?.staffName?.replace(/^Dr\.\s*/i, "").split(" ")[0] ?? "Doctor";

  const recent = [
    ...(data?.serving ? [data.serving] : []),
    ...(data?.waiting ?? []).slice(0, 4),
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="page-container py-16 text-center">
        <p className="text-destructive">Could not load dashboard.</p>
        <Button className="mt-4" onClick={() => void refetch()}>
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div>
      <VendorPageHeader />
      <div className="page-container">
        <PageHero
          title={`Good day, ${firstName}`}
          subtitle={`${data.clinicName} · ${data.totalToday} tokens today`}
        />

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <StatCard icon={Users} label="In queue now" value={String(data.waitingCount)} />
          <StatCard
            icon={Users}
            label="Total today"
            value={String(data.totalToday)}
          />
          <StatCard
            icon={Users}
            label="Patients seen"
            value={String(patients.length)}
          />
        </div>

        <div className="mb-8">
          <DoctorQrCard doctorCode={data.doctorCode} doctorName={data.doctorName} />
        </div>

        <QuickActions />

        <section className="web-card mt-8 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">Recent in queue</h2>
            <Link to="/token" className="text-sm font-semibold text-primary">
              Open queue
            </Link>
          </div>
          {recent.length === 0 ? (
            <p className="text-sm text-muted-foreground">No patients in queue right now.</p>
          ) : (
            <ul className="space-y-3">
              {recent.map((row) => (
                <li
                  key={row.id}
                  className="flex items-center justify-between rounded-xl bg-accent/40 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                      {initialsFromName(row.patient_name, row.patient_mobile)}
                    </div>
                    <div>
                      <p className="font-semibold">{row.patient_name || "Patient"}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatTokenTime(row.booked_at)}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-primary">#{row.number}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
