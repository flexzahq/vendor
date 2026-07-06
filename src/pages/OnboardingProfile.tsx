import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { FlexzaLogo } from "@/components/FlexzaLogo";
import { ClinicProfileForm } from "@/components/ClinicProfileForm";
import { loadOnboardingContext, saveOnboardingContext } from "@/lib/profile";
import {
  fetchOnboardingProfile,
  profileFromClinicProfile,
  updateOnboardingProfile,
  type ClinicProfileInput,
} from "@/lib/profile";

export default function OnboardingProfile() {
  const navigate = useNavigate();
  const [ctx] = useState(() => loadOnboardingContext());
  const [initial, setInitial] = useState<ClinicProfileInput | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!ctx) {
      navigate("/register", { replace: true });
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const profile = await fetchOnboardingProfile(ctx.clinicId, ctx.mobile);
        if (!cancelled) {
          setInitial(profileFromClinicProfile(profile));
        }
      } catch {
        if (!cancelled) {
          setInitial({
            doctorName: "",
            phone: ctx.mobile,
            address: "",
            about: "",
            subtitle: "",
            email: "",
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [ctx, navigate]);

  if (!ctx) return null;

  const handleSave = async (input: ClinicProfileInput) => {
    setBusy(true);
    try {
      const updated = await updateOnboardingProfile(ctx.clinicId, ctx.mobile, input);
      saveOnboardingContext({
        ...ctx,
        clinicName: updated.clinicName,
        doctorCode: updated.doctorCode,
      });
      toast.success(
        updated.profileComplete
          ? "Profile complete! Waiting for Flexza approval."
          : "Saved — fill remaining fields to complete profile.",
      );
      navigate("/verification");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not save profile");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-svh bg-background px-6 py-10">
      <div className="mx-auto max-w-lg">
        <FlexzaLogo size="lg" className="mb-6" />
        <h1 className="text-2xl font-bold">Complete your clinic profile</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Patients will see this on the Flexza app. Fill all required fields before approval.
        </p>

        {loading || !initial ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="web-card mt-8 p-6">
            <ClinicProfileForm
              initial={initial}
              clinicName={ctx.clinicName}
              doctorCode={ctx.doctorCode}
              busy={busy}
              submitLabel="Save & continue"
              onSubmit={handleSave}
            />
          </div>
        )}
      </div>
    </div>
  );
}
