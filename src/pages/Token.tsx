import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Clock, Hash, Loader2, Pencil, Search, Users, Inbox } from "lucide-react";
import { toast } from "sonner";
import { VendorPageHeader } from "@/components/layout/VendorPageHeader";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/ui/StatCard";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { QueueTabBar, type QueueTabKey } from "@/components/ui/QueueTabBar";
import { ReorderableQueueList } from "@/components/queue/ReorderableQueueList";
import { Button } from "@/components/ui/button";
import { useStaffAuth } from "@/contexts/StaffAuthContext";
import { useQueueRealtime } from "@/hooks/use-queue-realtime";
import {
  completeToken,
  fetchStaffQueue,
  formatTokenTime,
  initialsFromName,
  listDoctorPatients,
  reorderWaitingTokens,
  setSessionStatus,
  skipToken,
  type StaffTokenRow,
} from "@/lib/staff";
import type { QueueToken } from "@/types";

function toQueueToken(row: StaffTokenRow, doctorName: string): QueueToken {
  return {
    id: row.id,
    number: row.number,
    patientName: row.patient_name || "Patient",
    patientPhone: row.patient_mobile,
    patientInitials: initialsFromName(row.patient_name, row.patient_mobile),
    status: row.status as QueueToken["status"],
    dateLabel: formatTokenTime(row.booked_at),
    doctorName,
  };
}

function EmptyQueue({ tab }: { tab: QueueTabKey }) {
  const messages: Record<QueueTabKey, { title: string; desc: string }> = {
    current: {
      title: "No patients in queue",
      desc: "Waiting patients will appear here.",
    },
    skipped: { title: "No skipped tokens", desc: "Skipped patients appear here." },
    completed: {
      title: "No completed tokens today",
      desc: "Completed visits show in this list.",
    },
  };
  const { title, desc } = messages[tab];
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary">
        <Inbox className="h-7 w-7 text-muted-foreground" />
      </div>
      <p className="font-semibold">{title}</p>
      <p className="mt-1 max-w-xs text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}

export default function Token() {
  const { session } = useStaffAuth();
  const doctorCode = session?.doctorCode ?? "";
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<QueueTabKey>("current");
  const [search, setSearch] = useState("");

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["staff-queue", doctorCode],
    queryFn: () => fetchStaffQueue(doctorCode),
    enabled: Boolean(doctorCode),
    refetchInterval: 60_000,
  });

  const { data: patients = [] } = useQuery({
    queryKey: ["doctor-patients", doctorCode],
    queryFn: () => listDoctorPatients(doctorCode),
    enabled: Boolean(doctorCode),
  });

  const invalidate = () => {
    void queryClient.invalidateQueries({ queryKey: ["staff-queue", doctorCode] });
  };

  useQueueRealtime({
    doctorId: data?.doctorId,
    enabled: Boolean(data?.doctorId),
    onChange: invalidate,
  });

  const completeMutation = useMutation({
    mutationFn: async () => {
      if (!data?.sessionId) throw new Error("no_session");
      await completeToken(data.sessionId);
    },
    onSuccess: () => {
      toast.success("Token marked complete");
      invalidate();
    },
    onError: () => toast.error("Could not complete token"),
  });

  const skipMutation = useMutation({
    mutationFn: async () => {
      if (!data?.sessionId) throw new Error("no_session");
      await skipToken(data.sessionId);
    },
    onSuccess: () => {
      toast.success("Token skipped");
      invalidate();
    },
    onError: () => toast.error("Could not skip token"),
  });

  const pauseMutation = useMutation({
    mutationFn: async (allowBooking: boolean) => {
      if (!data?.sessionId) throw new Error("no_session");
      await setSessionStatus(data.sessionId, allowBooking ? "open" : "paused");
    },
    onSuccess: (_, allowBooking) => {
      toast.success(allowBooking ? "Booking opened" : "Booking paused");
      invalidate();
    },
    onError: () => toast.error("Could not update booking status"),
  });

  const reorderMutation = useMutation({
    mutationFn: async ({
      sessionId,
      orderedIds,
    }: {
      sessionId: string;
      orderedIds: string[];
    }) => {
      await reorderWaitingTokens(sessionId, orderedIds);
    },
    onSuccess: () => {
      toast.success("Queue order updated");
      invalidate();
    },
    onError: (err: Error) => {
      const msg = err.message?.toLowerCase() ?? "";
      if (msg.includes("reorder_waiting_tokens") || msg.includes("pgrst202")) {
        toast.error("Reorder not set up yet — run latest Supabase migration");
        return;
      }
      if (msg.includes("invalid_reorder")) {
        toast.error("Refresh the queue and try again");
        return;
      }
      toast.error(err.message || "Could not reorder queue");
    },
  });

  const canBook = data?.sessionStatus === "open";
  const canReorderQueue =
    activeTab === "current" && !search.trim() && (data?.waiting.length ?? 0) > 1;
  const busy =
    completeMutation.isPending ||
    skipMutation.isPending ||
    pauseMutation.isPending ||
    reorderMutation.isPending;

  const serving = data?.serving
    ? toQueueToken(data.serving, data.doctorName)
    : null;
  const waiting = (data?.waiting ?? []).map((r) => toQueueToken(r, data?.doctorName ?? ""));
  const skipped = (data?.skipped ?? []).map((r) => toQueueToken(r, data?.doctorName ?? ""));
  const completed = (data?.completed ?? []).map((r) => toQueueToken(r, data?.doctorName ?? ""));

  const lists: Record<QueueTabKey, QueueToken[]> = {
    current: waiting,
    skipped,
    completed,
  };

  const counts: Record<QueueTabKey, number> = {
    current: waiting.length,
    skipped: skipped.length,
    completed: completed.length,
  };

  const displayList = useMemo(() => {
    const base = lists[activeTab];
    if (!search.trim()) return base;
    const q = search.toLowerCase();
    return base.filter(
      (t) =>
        t.patientName.toLowerCase().includes(q) ||
        t.patientPhone?.includes(q) ||
        String(t.number).includes(q),
    );
  }, [activeTab, search, lists]);

  const patientIdForServing = serving?.patientPhone
    ? patients.find((p) => p.mobile === serving.patientPhone)?.patientId
    : undefined;

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="page-container py-16 text-center">
        <p className="text-destructive">Could not load queue.</p>
        <Button className="mt-4" onClick={() => void refetch()}>
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div>
      <VendorPageHeader />
      <div className="page-container">
        <PageHero title="Queue" subtitle={`${data.clinicName} · Dr. ${data.doctorName}`} />

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <StatCard icon={Users} label="In queue" value={String(data.waitingCount)} />
          <StatCard icon={Clock} label="Serving" value={serving ? `#${serving.number}` : "—"} />
          <StatCard icon={Hash} label="Booked today" value={String(data.totalToday)} />
        </div>

        <div className="grid gap-6 xl:grid-cols-5">
          <div className="space-y-4 xl:col-span-2">
            <div className="web-card ticket-scallop p-6 shadow-glow">
              {serving ? (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Now serving</p>
                      <p className="mt-1 text-5xl font-bold tracking-tight text-primary">
                        #{serving.number}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{serving.patientName}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{serving.dateLabel}</p>
                    </div>
                  </div>
                  <div className="mt-6 grid gap-2 sm:grid-cols-3">
                    <Button
                      variant="black"
                      className="rounded-xl"
                      disabled={busy}
                      onClick={() => skipMutation.mutate()}
                    >
                      Skip
                    </Button>
                    {patientIdForServing ? (
                      <Button variant="black" className="rounded-xl" asChild>
                        <Link to={`/patients/${patientIdForServing}`}>Profile</Link>
                      </Button>
                    ) : (
                      <Button variant="black" className="rounded-xl" disabled>
                        Profile
                      </Button>
                    )}
                    <Button
                      className="rounded-xl"
                      disabled={busy}
                      onClick={() => completeMutation.mutate()}
                    >
                      Mark Complete
                    </Button>
                  </div>
                </>
              ) : (
                <div className="py-8 text-center text-muted-foreground">
                  <p className="text-lg font-semibold">No active token</p>
                  <p className="mt-1 text-sm">Queue is clear for now</p>
                </div>
              )}
            </div>

            <div className="web-card p-5">
              <p className="mb-3 font-semibold">Can book new token?</p>
              <SegmentedControl
                options={[
                  { value: "yes" as const, label: "Yes" },
                  { value: "no" as const, label: "No" },
                ]}
                value={canBook ? "yes" : "no"}
                onChange={(v) => pauseMutation.mutate(v === "yes")}
              />
            </div>
          </div>

          <div className="space-y-4 xl:col-span-3">
            <QueueTabBar active={activeTab} onChange={setActiveTab} counts={counts} />
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder={`Search ${activeTab} queue…`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-web w-full pl-10"
              />
            </div>
            <div className="web-card overflow-hidden">
              {displayList.length === 0 ? (
                <EmptyQueue tab={activeTab} />
              ) : (
                <ReorderableQueueList
                  items={displayList}
                  activeTab={activeTab}
                  canReorder={canReorderQueue && !busy}
                  onReorder={(next) => {
                    if (!data.sessionId) {
                      toast.error("No active session today");
                      return;
                    }
                    reorderMutation.mutate({
                      sessionId: data.sessionId,
                      orderedIds: next.map((t) => t.id),
                    });
                  }}
                  highlightId={serving?.id ?? null}
                  renderActions={(item) => {
                    const pid = patients.find((p) => p.mobile === item.patientPhone)?.patientId;
                    if (!pid) return null;
                    return (
                      <Link
                        to={`/patients/${pid}`}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-background"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Link>
                    );
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
