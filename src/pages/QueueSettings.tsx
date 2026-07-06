import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ArrowLeft, Clock, Loader2, Sparkles, Ticket } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  fetchDoctorQueueSettings,
  updateDoctorQueueSettings,
} from "@/lib/queueSettings";
import { useSettingsEmbedded } from "@/hooks/use-settings-embedded";

export default function QueueSettings() {
  const navigate = useNavigate();
  const embedded = useSettingsEmbedded();
  const { data, isLoading } = useQuery({
    queryKey: ["doctor-queue-settings"],
    queryFn: fetchDoctorQueueSettings,
  });

  const [minutes, setMinutes] = useState("10");
  const [maxTokens, setMaxTokens] = useState("3");

  useEffect(() => {
    if (!data) return;
    setMinutes(String(data.minutesPerPatient));
    setMaxTokens(String(data.maxTokensPerDay));
  }, [data]);

  const isDirty = useMemo(() => {
    if (!data) return false;
    return (
      Number(minutes) !== data.minutesPerPatient ||
      Number(maxTokens) !== data.maxTokensPerDay
    );
  }, [data, minutes, maxTokens]);

  const saveMutation = useMutation({
    mutationFn: () =>
      updateDoctorQueueSettings(Number(minutes), Number(maxTokens)),
    onSuccess: () => toast.success("Queue settings saved — patient app updated"),
    onError: () => toast.error("Could not save settings"),
  });

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className={embedded ? "pb-4" : "min-h-svh bg-[#F9F9F9] pb-8"}>
      {!embedded && (
      <header className="px-4 py-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary"
          aria-label="Go back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      </header>
      )}

      <main className={embedded ? "space-y-6" : "page-container max-w-lg space-y-6"}>
        {!embedded && (
        <div>
          <h1 className="text-2xl font-bold">Queue settings</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Patient app માં wait time અને daily limit અહીંથી બદલાશે
          </p>
        </div>
        )}

        <div className="rounded-2xl border-2 border-amber-400 bg-gradient-to-br from-amber-50 to-orange-50 p-5 shadow-md ring-2 ring-amber-200/60">
          <div className="mb-4 flex items-start gap-3">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white shadow">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <p className="font-bold text-amber-950">Patient app rules</p>
              <p className="text-xs text-amber-900/75">
                Save કરતાં જ customer panel પર effect દેખાશે
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2 rounded-xl bg-white/80 p-3 border border-amber-200">
              <label className="flex items-center gap-2 text-sm font-semibold text-amber-950" htmlFor="minutes">
                <Clock className="h-4 w-4 text-amber-600" />
                Minutes per patient check
              </label>
              <Input
                id="minutes"
                type="number"
                min={1}
                max={120}
                className="border-amber-300 bg-white font-semibold text-lg"
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
              />
            </div>

            <div className="space-y-2 rounded-xl bg-white/80 p-3 border border-violet-200">
              <label className="flex items-center gap-2 text-sm font-semibold text-violet-950" htmlFor="maxTokens">
                <Ticket className="h-4 w-4 text-violet-600" />
                Max tokens per patient per day
              </label>
              <Input
                id="maxTokens"
                type="number"
                min={1}
                max={20}
                className="border-violet-300 bg-white font-semibold text-lg"
                value={maxTokens}
                onChange={(e) => setMaxTokens(e.target.value)}
              />
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-amber-900 px-4 py-3 text-sm text-amber-50">
            <p className="font-semibold">Live preview</p>
            <p className="mt-1 text-amber-100/90">
              Est. wait ≈ queue × {minutes || "10"} min · max {maxTokens || "3"} tokens/day
            </p>
          </div>

          {isDirty ? (
            <p className="mt-3 text-center text-xs font-semibold text-amber-800 animate-pulse">
              ● Unsaved changes — patient app updates after Save
            </p>
          ) : null}

          <Button
            className="mt-4 w-full h-12 text-base font-semibold"
            disabled={saveMutation.isPending || !isDirty}
            onClick={() => saveMutation.mutate()}
          >
            {saveMutation.isPending ? "Saving…" : "Save & update patient app"}
          </Button>
        </div>
      </main>
    </div>
  );
}
