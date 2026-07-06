import { supabase } from "@/lib/supabase";
import { loadStaffSession } from "@/lib/auth";

export type DoctorQueueSettings = {
  minutesPerPatient: number;
  maxTokensPerDay: number;
  defaultMinutesPerPatient: number;
  defaultMaxTokensPerDay: number;
};

export async function fetchDoctorQueueSettings(): Promise<DoctorQueueSettings> {
  const session = loadStaffSession();
  if (!session?.token) throw new Error("staff_unauthorized");

  const { data, error } = await supabase.rpc("vendor_get_doctor_settings", {
    p_session_token: session.token,
  });
  if (error) throw error;

  const row = data as {
    minutes_per_patient?: number;
    max_tokens_per_day?: number;
    default_minutes_per_patient?: number;
    default_max_tokens_per_day?: number;
  };

  return {
    minutesPerPatient: row.minutes_per_patient ?? 10,
    maxTokensPerDay: row.max_tokens_per_day ?? 3,
    defaultMinutesPerPatient: row.default_minutes_per_patient ?? 10,
    defaultMaxTokensPerDay: row.default_max_tokens_per_day ?? 3,
  };
}

export async function updateDoctorQueueSettings(
  minutesPerPatient: number,
  maxTokensPerDay: number,
): Promise<void> {
  const session = loadStaffSession();
  if (!session?.token) throw new Error("staff_unauthorized");

  const { error } = await supabase.rpc("vendor_update_doctor_settings", {
    p_session_token: session.token,
    p_minutes_per_patient: minutesPerPatient,
    p_max_tokens_per_day: maxTokensPerDay,
  });
  if (error) throw error;
}
