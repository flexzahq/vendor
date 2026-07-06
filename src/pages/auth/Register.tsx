import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { FlexzaLogo } from "@/components/FlexzaLogo";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { authErrorMessage, registerClinic } from "@/lib/auth";
import { saveOnboardingContext } from "@/lib/profile";

export default function Register() {
  const navigate = useNavigate();
  const [clinicName, setClinicName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const rawMobile = mobile.replace(/\D/g, "").slice(-10);
    if (rawMobile.length !== 10) {
      toast.error("Enter a valid 10-digit mobile number");
      return;
    }
    setBusy(true);
    try {
      const result = await registerClinic({
        clinicName,
        ownerName,
        ownerMobile: rawMobile,
        doctorName: doctorName || ownerName,
        email,
        address,
      });
      saveOnboardingContext({
        clinicId: result.clinicId,
        mobile: rawMobile,
        clinicName: result.clinicName,
        doctorCode: result.doctorCode,
      });
      sessionStorage.setItem(
        "flexza_pending_registration",
        JSON.stringify({
          mobile: rawMobile,
          clinicName: result.clinicName,
          doctorCode: result.doctorCode,
          clinicId: result.clinicId,
        }),
      );
      toast.success("Account created — complete your clinic profile");
      navigate("/onboarding");
    } catch (err) {
      toast.error(authErrorMessage(err instanceof Error ? err.message : ""));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-svh items-center justify-center bg-background px-6 py-12">
      <div className="w-full max-w-md animate-fade-up">
        <div className="mb-8 text-center lg:text-left">
          <FlexzaLogo size="lg" className="justify-center lg:justify-start" />
        </div>
        <div className="web-card p-8">
          <h1 className="text-2xl font-bold tracking-tight">Create account</h1>
          <p className="mt-2 text-muted-foreground">
            Register your clinic on Flexza (free to start)
          </p>

          <form onSubmit={(e) => void handleSubmit(e)} className="mt-6 space-y-4">
            <Input
              placeholder="Clinic name *"
              value={clinicName}
              onChange={(e) => setClinicName(e.target.value)}
              className="input-web"
              disabled={busy}
            />
            <Input
              placeholder="Your name (owner) *"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              className="input-web"
              disabled={busy}
            />
            <Input
              placeholder="Doctor name (if different)"
              value={doctorName}
              onChange={(e) => setDoctorName(e.target.value)}
              className="input-web"
              disabled={busy}
            />
            <Input
              type="tel"
              placeholder="Mobile number *"
              value={mobile}
              onChange={(e) =>
                setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
              }
              className="input-web"
              disabled={busy}
            />
            <Input
              type="email"
              placeholder="Email (optional)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-web"
              disabled={busy}
            />
            <Input
              placeholder="Clinic address (optional)"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="input-web"
              disabled={busy}
            />
            <Button type="submit" size="lg" className="mt-2 w-full" disabled={busy}>
              {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : "Create account"}
            </Button>
          </form>

          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>Have an account?</span>
            <Link to="/login">
              <Button variant="black" size="sm" className="rounded-full px-5">
                Login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
