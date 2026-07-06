import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Clock, Loader2, Shield, Users } from "lucide-react";
import { FlexzaLogo } from "@/components/FlexzaLogo";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  authErrorMessage,
  requestStaffOtp,
  verifyStaffLogin,
} from "@/lib/auth";
import { useStaffAuth } from "@/contexts/StaffAuthContext";
import { openTodaySession } from "@/lib/staff";

const features = [
  { icon: Users, text: "Manage patient queue in real time" },
  { icon: Clock, text: "Estimated wait & token analytics" },
  { icon: Shield, text: "Secure clinic staff portal" },
];

export default function Login() {
  const navigate = useNavigate();
  const { setSession } = useStaffAuth();
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [devOtp, setDevOtp] = useState<string | null>(null);
  const [step, setStep] = useState<"mobile" | "otp">("mobile");
  const [busy, setBusy] = useState(false);

  const rawMobile = mobile.replace(/\D/g, "").slice(-10);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rawMobile.length !== 10) {
      toast.error("Enter a valid 10-digit mobile number");
      return;
    }
    setBusy(true);
    try {
      const result = await requestStaffOtp(rawMobile);
      setDevOtp(result.devOtp ?? null);
      setStep("otp");
      toast.success("OTP sent to your mobile");
    } catch (err) {
      toast.error(authErrorMessage(err instanceof Error ? err.message : ""));
    } finally {
      setBusy(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.trim().length < 4) {
      toast.error("Enter the OTP");
      return;
    }
    setBusy(true);
    try {
      const session = await verifyStaffLogin(rawMobile, otp);
      setSession(session);
      await openTodaySession(session.doctorId);
      navigate(session.profileComplete ? "/clinic" : "/complete-profile");
    } catch (err) {
      toast.error(authErrorMessage(err instanceof Error ? err.message : ""));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-svh">
      <div className="relative hidden flex-1 flex-col justify-between overflow-hidden bg-primary p-12 text-primary-foreground lg:flex">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]" />
        <FlexzaLogo variant="horizontal-white" size="lg" className="relative z-10" />
        <div className="relative z-10 max-w-md animate-fade-up">
          <h1 className="text-4xl font-bold leading-tight tracking-tight">
            Run your clinic queue from the browser
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/85">
            Flexza helps doctors and staff manage tokens, patients, and
            notifications — without the chaos of a physical waiting line.
          </p>
          <ul className="mt-10 space-y-4">
            {features.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-medium">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative z-10 text-sm text-primary-foreground/70">
          © Flexza Clinic Portal
        </p>
      </div>

      <div className="flex flex-1 flex-col justify-center bg-background px-6 py-10 sm:px-12 lg:max-w-xl lg:px-16">
        <div className="mx-auto w-full max-w-md animate-fade-up">
          <div className="mb-8 lg:hidden">
            <FlexzaLogo size="lg" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight">
            {step === "mobile" ? "Login" : "Verify OTP"}
          </h2>
          <p className="mt-2 text-muted-foreground">
            {step === "mobile"
              ? "Sign in with your registered mobile number"
              : `Enter OTP sent to ${rawMobile}`}
          </p>

          {step === "mobile" ? (
            <form onSubmit={(e) => void handleSendOtp(e)} className="mt-8 space-y-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium">Mobile</label>
                <Input
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={mobile}
                  onChange={(e) =>
                    setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  className="input-web h-12"
                  disabled={busy}
                />
              </div>
              <Button type="submit" size="lg" className="w-full" disabled={busy}>
                {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : "Send OTP"}
              </Button>
            </form>
          ) : (
            <form onSubmit={(e) => void handleVerify(e)} className="mt-8 space-y-5">
              {devOtp ? (
                <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">
                  Dev OTP: <strong>{devOtp}</strong>
                </p>
              ) : null}
              <div>
                <label className="mb-1.5 block text-sm font-medium">OTP</label>
                <Input
                  type="text"
                  inputMode="numeric"
                  placeholder="4-digit OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))
                  }
                  className="input-web h-12 tracking-[0.4em]"
                  disabled={busy}
                />
              </div>
              <Button type="submit" size="lg" className="w-full" disabled={busy}>
                {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : "Login now"}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => {
                  setStep("mobile");
                  setOtp("");
                  setDevOtp(null);
                }}
                disabled={busy}
              >
                Back
              </Button>
            </form>
          )}

          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>No account?</span>
            <Link to="/register">
              <Button variant="black" size="sm" className="rounded-full px-5">
                Register
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
