import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Loader2, Phone } from "lucide-react";
import { useStaffAuth } from "@/contexts/StaffAuthContext";
import {
  formatTokenTime,
  getPatientVisitHistory,
  initialsFromName,
} from "@/lib/staff";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function PatientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { session } = useStaffAuth();
  const doctorCode = session?.doctorCode ?? "";

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["patient-history", doctorCode, id],
    queryFn: () => getPatientVisitHistory(doctorCode, id!),
    enabled: Boolean(doctorCode && id),
  });

  if (isLoading) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="page-container max-w-3xl py-16 text-center">
        <p className="text-destructive">Could not load patient history.</p>
        <Button className="mt-4" onClick={() => void refetch()}>
          Retry
        </Button>
      </div>
    );
  }

  const initials = initialsFromName(data.patientName, data.patientMobile);

  return (
    <div className="min-h-svh bg-background">
      <div className="page-container max-w-3xl">
        <header className="mb-6 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/80 bg-white shadow-sm"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        </header>

        <div className="web-card flex flex-col items-center p-8 animate-fade-up">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/15 text-3xl font-bold text-primary ring-4 ring-white shadow-soft">
            {initials}
          </div>
          <h1 className="mt-5 text-2xl font-bold">{data.patientName}</h1>
          <p className="text-muted-foreground">{data.patientMobile}</p>
          <div className="mt-8">
            <Button size="icon" className="h-12 w-12 rounded-full" asChild>
              <a href={`tel:${data.patientMobile}`}>
                <Phone className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>

        <h2 className="mb-4 mt-8 text-lg font-bold">
          Visit history ({data.visits.length})
        </h2>
        <div className="space-y-3">
          {data.visits.length === 0 ? (
            <p className="text-sm text-muted-foreground">No visits recorded yet.</p>
          ) : (
            data.visits.map((visit, i) => (
              <article
                key={visit.tokenId}
                className={cn("web-card-interactive p-5 animate-fade-up")}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="flex items-start justify-between">
                  <p className="font-bold">{visit.doctorName}</p>
                  <span className="rounded-lg bg-primary/10 px-2.5 py-1 text-sm font-bold text-primary">
                    #{visit.number}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground capitalize">
                  {visit.status} · {formatTokenTime(visit.bookedAt)}
                </p>
                {visit.sessionDate ? (
                  <p className="mt-1 text-xs text-muted-foreground">
                    Session: {visit.sessionDate}
                  </p>
                ) : null}
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
