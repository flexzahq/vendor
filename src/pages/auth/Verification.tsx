import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { FlexzaLogo } from "@/components/FlexzaLogo";
import { Button } from "@/components/ui/button";
import { getRegistrationStatus } from "@/lib/auth";
import { fetchOnboardingProfile } from "@/lib/profile";

type PendingInfo = {
  mobile: string;
  clinicName: string;
  doctorCode: string;
  clinicId?: string;
};

export default function Verification() {
  const [pending, setPending] = useState<PendingInfo | null>(null);
  const [status, setStatus] = useState<string>("pending");
  const [profileComplete, setProfileComplete] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const raw = sessionStorage.getItem("flexza_pending_registration");
        const info = raw ? (JSON.parse(raw) as PendingInfo) : null;
        if (!info?.mobile) {
          if (!cancelled) setLoading(false);
          return;
        }
        if (!cancelled) setPending(info);

        const result = await getRegistrationStatus(info.mobile);
        if (!cancelled && result.found) {
          const clinicId = String(result.clinic_id ?? info.clinicId ?? "");
          setStatus(String(result.clinic_status ?? "pending"));
          setPending({
            mobile: info.mobile,
            clinicName: String(result.clinic_name ?? info.clinicName),
            doctorCode: String(result.doctor_code ?? info.doctorCode),
            clinicId: clinicId || info.clinicId,
          });
          if (clinicId) {
            try {
              const profile = await fetchOnboardingProfile(clinicId, info.mobile);
              if (!cancelled) setProfileComplete(profile.profileComplete);
            } catch {
              /* ignore */
            }
          }
        }
      } catch {
        /* keep pending UI */
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const isActive = status === "active";

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-mint px-6">
      <FlexzaLogo size="lg" className="mb-8" />
      <h1 className="text-center text-2xl font-bold md:text-3xl">
        {isActive ? "You're approved!" : "You're almost ready!"}
      </h1>
      <p className="mt-4 max-w-md text-center text-muted-foreground">
        {isActive
          ? "Your clinic is active. Login with your mobile OTP to open the dashboard."
          : "Your clinic is pending Flexza approval. Complete your profile and wait for activation."}
      </p>

      {pending ? (
        <div className="mt-6 w-full max-w-sm rounded-2xl border border-border/80 bg-white p-5 text-sm shadow-soft">
          <p>
            <span className="text-muted-foreground">Clinic:</span>{" "}
            <strong>{pending.clinicName}</strong>
          </p>
          <p className="mt-2">
            <span className="text-muted-foreground">Doctor code:</span>{" "}
            <strong className="font-mono tracking-widest">{pending.doctorCode}</strong>
          </p>
          <p className="mt-2">
            <span className="text-muted-foreground">Approval:</span>{" "}
            <strong className="capitalize">{status}</strong>
          </p>
          <p className="mt-2">
            <span className="text-muted-foreground">Profile:</span>{" "}
            <strong>{profileComplete ? "Complete" : "Incomplete"}</strong>
          </p>
        </div>
      ) : null}

      <div className="mt-8 flex w-full max-w-xs flex-col gap-3">
        {!profileComplete && pending?.clinicId ? (
          <Link to="/onboarding">
            <Button size="lg" className="w-full">
              Complete clinic profile
            </Button>
          </Link>
        ) : null}
        {isActive ? (
          <Link to="/login">
            <Button size="lg" variant={profileComplete ? "default" : "outline"} className="w-full">
              Go to login
            </Button>
          </Link>
        ) : (
          <Link to="/help">
            <Button size="lg" variant="outline" className="w-full">
              Contact us
            </Button>
          </Link>
        )}
        <Link to="/login" className="text-center text-sm font-medium text-primary">
          Back to login
        </Link>
      </div>
    </div>
  );
}
