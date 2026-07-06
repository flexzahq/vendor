import { useEffect } from "react";
import { supabase } from "@/lib/supabase";

type Options = {
  doctorId?: string;
  enabled?: boolean;
  onChange: () => void;
};

export function useQueueRealtime({ doctorId, enabled = true, onChange }: Options) {
  useEffect(() => {
    if (!enabled || !doctorId) return;

    const channel = supabase
      .channel(`vendor-queue-${doctorId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "tokens",
          filter: `doctor_id=eq.${doctorId}`,
        },
        () => onChange(),
      )
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "queue_sessions",
          filter: `doctor_id=eq.${doctorId}`,
        },
        () => onChange(),
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [doctorId, enabled, onChange]);
}
