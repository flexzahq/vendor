import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/FormField";
import type { ClinicProfileInput } from "@/lib/profile";

type Props = {
  initial: ClinicProfileInput;
  clinicName: string;
  doctorCode?: string;
  busy?: boolean;
  submitLabel?: string;
  onSubmit: (input: ClinicProfileInput) => Promise<void>;
};

export function ClinicProfileForm({
  initial,
  clinicName,
  doctorCode,
  busy,
  submitLabel = "Save profile",
  onSubmit,
}: Props) {
  const [form, setForm] = useState<ClinicProfileInput>(initial);
  const [tab, setTab] = useState<"details" | "timing">("details");

  const update = <K extends keyof ClinicProfileInput>(key: K, value: ClinicProfileInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(form);
  };

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-6">
      <div className="rounded-xl bg-primary/5 px-4 py-3 text-sm">
        <p className="font-semibold">{clinicName}</p>
        {doctorCode ? (
          <p className="mt-1 font-mono text-xs tracking-widest text-muted-foreground">
            Doctor code: {doctorCode}
          </p>
        ) : null}
      </div>

      <div className="flex gap-2 rounded-xl bg-secondary/60 p-1">
        {(["details", "timing"] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`flex-1 rounded-lg py-2 text-sm font-semibold capitalize transition-colors ${
              tab === key
                ? "bg-white text-foreground shadow-sm"
                : "text-muted-foreground"
            }`}
          >
            {key}
          </button>
        ))}
      </div>

      {tab === "details" ? (
        <div className="space-y-4">
          <FormField label="Doctor display name *">
            <Input
              value={form.doctorName}
              onChange={(e) => update("doctorName", e.target.value)}
              placeholder="Dr. Nikul Agrawat"
              className="input-web"
              disabled={busy}
            />
          </FormField>
          <FormField label="Clinic subtitle">
            <Input
              value={form.subtitle ?? ""}
              onChange={(e) => update("subtitle", e.target.value)}
              placeholder="General physician · Ahmedabad"
              className="input-web"
              disabled={busy}
            />
          </FormField>
          <FormField label="Clinic phone *">
            <Input
              type="tel"
              value={form.phone}
              onChange={(e) =>
                update("phone", e.target.value.replace(/\D/g, "").slice(0, 10))
              }
              placeholder="10-digit number patients can call"
              className="input-web"
              disabled={busy}
            />
          </FormField>
          <FormField label="Email">
            <Input
              type="email"
              value={form.email ?? ""}
              onChange={(e) => update("email", e.target.value)}
              placeholder="clinic@email.com"
              className="input-web"
              disabled={busy}
            />
          </FormField>
          <FormField label="Address *">
            <Input
              value={form.address}
              onChange={(e) => update("address", e.target.value)}
              placeholder="Full clinic address"
              className="input-web"
              disabled={busy}
            />
          </FormField>
          <FormField label="About clinic *">
            <textarea
              value={form.about}
              onChange={(e) => update("about", e.target.value)}
              placeholder="Describe your clinic, services, and what patients should know (min 20 characters)"
              className="input-web min-h-[120px] w-full resize-y"
              disabled={busy}
            />
          </FormField>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="web-card space-y-3 p-4">
            <p className="font-semibold">Morning session</p>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Start">
                <Input
                  type="time"
                  value={form.morningStart ?? ""}
                  onChange={(e) => update("morningStart", e.target.value)}
                  className="input-web"
                  disabled={busy}
                />
              </FormField>
              <FormField label="End">
                <Input
                  type="time"
                  value={form.morningEnd ?? ""}
                  onChange={(e) => update("morningEnd", e.target.value)}
                  className="input-web"
                  disabled={busy}
                />
              </FormField>
            </div>
          </div>
          <div className="web-card space-y-3 p-4">
            <p className="font-semibold">Evening session</p>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Start">
                <Input
                  type="time"
                  value={form.eveningStart ?? ""}
                  onChange={(e) => update("eveningStart", e.target.value)}
                  className="input-web"
                  disabled={busy}
                />
              </FormField>
              <FormField label="End">
                <Input
                  type="time"
                  value={form.eveningEnd ?? ""}
                  onChange={(e) => update("eveningEnd", e.target.value)}
                  className="input-web"
                  disabled={busy}
                />
              </FormField>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Add at least one complete session (morning or evening). Patients see these on the
            Flexza app Timing page.
          </p>
        </div>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={busy}>
        {submitLabel}
      </Button>
    </form>
  );
}
