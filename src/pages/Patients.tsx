import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Loader2, Phone, Search } from "lucide-react";
import { VendorPageHeader } from "@/components/layout/VendorPageHeader";
import { PageHero } from "@/components/layout/PageHero";
import { useStaffAuth } from "@/contexts/StaffAuthContext";
import { initialsFromName, listDoctorPatients } from "@/lib/staff";
import { cn } from "@/lib/utils";

export default function Patients() {
  const { session } = useStaffAuth();
  const doctorCode = session?.doctorCode ?? "";
  const [search, setSearch] = useState("");

  const { data: patients = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["doctor-patients", doctorCode],
    queryFn: () => listDoctorPatients(doctorCode),
    enabled: Boolean(doctorCode),
  });

  const filtered = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.mobile.includes(search),
  );

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div>
      <VendorPageHeader />
      <div className="page-container">
        <PageHero
          title="Patients"
          subtitle={`${patients.length} patients with visit history`}
        />

        {isError ? (
          <p className="text-destructive">
            Could not load patients.{" "}
            <button type="button" className="underline" onClick={() => void refetch()}>
              Retry
            </button>
          </p>
        ) : null}

        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search by name or phone…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-web w-full pl-10"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((patient, i) => (
            <Link
              key={patient.patientId}
              to={`/patients/${patient.patientId}`}
              className={cn("web-card-interactive flex items-center gap-3 p-4 animate-fade-up")}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                {initialsFromName(patient.name, patient.mobile)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold">{patient.name}</p>
                <p className="text-sm text-muted-foreground">{patient.mobile}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {patient.visitCount} visit{patient.visitCount === 1 ? "" : "s"}
                </p>
              </div>
              <a
                href={`tel:${patient.mobile}`}
                onClick={(e) => e.stopPropagation()}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary"
              >
                <Phone className="h-4 w-4" />
              </a>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && !isLoading ? (
          <p className="py-12 text-center text-muted-foreground">No patients found.</p>
        ) : null}
      </div>
    </div>
  );
}
