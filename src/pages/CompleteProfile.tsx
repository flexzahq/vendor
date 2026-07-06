import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { FlexzaLogo } from "@/components/FlexzaLogo";
import { ClinicProfileForm } from "@/components/ClinicProfileForm";
import { useStaffAuth } from "@/contexts/StaffAuthContext";
import {
  fetchVendorProfile,
  profileFromClinicProfile,
  updateVendorProfile,
  type ClinicProfileInput,
} from "@/lib/profile";
import { loadStaffSession, saveStaffSession } from "@/lib/auth";

export default function CompleteProfile() {
  const navigate = useNavigate();
  const { session, setSession } = useStaffAuth();
  const token = session?.token ?? loadStaffSession()?.token ?? "";
  const [initial, setInitial] = useState<ClinicProfileInput | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const profile = await fetchVendorProfile(token);
        if (!cancelled) {
          if (profile.profileComplete) {
            navigate("/clinic", { replace: true });
            return;
          }
          setInitial(profileFromClinicProfile(profile));
        }
      } catch {
        if (!cancelled) navigate("/login", { replace: true });
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token, navigate]);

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
      toast.success(
        updated.profileComplete ? "Profile complete!" : "Saved — add remaining details.",
      );
      if (updated.profileComplete) {
        navigate("/clinic", { replace: true });
      }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not save profile");
    } finally {
      setBusy(false);
    }
  };

  if (!token) return null;

  return (
    <div className="min-h-svh bg-background px-6 py-10">
      <div className="mx-auto max-w-lg">
        <FlexzaLogo size="lg" className="mb-6" />
        <h1 className="text-2xl font-bold">Finish your clinic profile</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Required before using the dashboard. This information appears to patients on Flexza.
        </p>

        {loading || !initial ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="web-card mt-8 p-6">
            <ClinicProfileForm
              initial={initial}
              clinicName={session?.clinicName ?? "Clinic"}
              doctorCode={session?.doctorCode}
              busy={busy}
              submitLabel="Save & open dashboard"
              onSubmit={handleSave}
            />
          </div>
        )}
      </div>
    </div>
  );
}
