import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useStaffAuth } from "@/contexts/StaffAuthContext";
import { loadStaffSession, saveStaffSession } from "@/lib/auth";
import {
  fetchVendorProfile,
  profileFromClinicProfile,
  updateVendorProfile,
  type ClinicProfileInput,
} from "@/lib/profile";
import { ClinicProfileForm } from "@/components/ClinicProfileForm";
import { Button } from "@/components/ui/button";
import { useSettingsEmbedded } from "@/hooks/use-settings-embedded";

export default function BusinessProfile() {
  const navigate = useNavigate();
  const embedded = useSettingsEmbedded();
  const { session, setSession } = useStaffAuth();
  const queryClient = useQueryClient();
  const token = session?.token ?? loadStaffSession()?.token ?? "";
  const [busy, setBusy] = useState(false);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["vendor-profile", token],
    queryFn: () => fetchVendorProfile(token),
    enabled: Boolean(token),
  });

  const handleSave = async (input: ClinicProfileInput) => {
    if (!token) return;
    setBusy(true);
    try {
      const updated = await updateVendorProfile(token, input);
      const current = loadStaffSession();
      if (current) {
        const next = {
          ...current,
          doctorName: updated.doctorName,
          clinicName: updated.clinicName,
          profileComplete: updated.profileComplete,
        };
        saveStaffSession(next);
        setSession(next);
      }
      await queryClient.invalidateQueries({ queryKey: ["vendor-profile", token] });
      await queryClient.invalidateQueries({ queryKey: ["clinic-profile"] });
      toast.success(updated.profileComplete ? "Profile saved & complete" : "Profile saved");
      if (!embedded) navigate(-1);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not save");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={embedded ? "pb-4" : "min-h-svh bg-background pb-12"}>
      {!embedded && (
      <header className="sticky top-0 z-20 border-b border-border/60 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-4 md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white shadow-sm"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold">Business Profile</h1>
              <p className="text-xs text-muted-foreground">
                {data?.profileComplete ? "Complete" : "Incomplete"} — shown to patients
              </p>
            </div>
          </div>
        </div>
      </header>
      )}

      <div className={embedded ? "" : "page-container max-w-3xl"}>
        {isLoading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : isError || !data ? (
          <div className="py-16 text-center">
            <p className="text-destructive">Could not load profile.</p>
            <Button className="mt-4" onClick={() => void refetch()}>
              Retry
            </Button>
          </div>
        ) : (
          <div className={embedded ? "" : "web-card mt-6 p-6"}>
            <ClinicProfileForm
              initial={profileFromClinicProfile(data)}
              clinicName={data.clinicName}
              doctorCode={data.doctorCode}
              busy={busy}
              submitLabel="Save changes"
              onSubmit={handleSave}
            />
          </div>
        )}
      </div>
    </div>
  );
}
