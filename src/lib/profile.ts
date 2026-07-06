import { supabase } from "@/lib/supabase";

export type ClinicProfile = {
  clinicId: string;
  clinicName: string;
  clinicSlug: string;
  clinicStatus: string;
  clinicSubtitle: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  about: string | null;
  morningStart: string | null;
  morningEnd: string | null;
  eveningStart: string | null;
  eveningEnd: string | null;
  profileComplete: boolean;
  doctorId: string;
  doctorCode: string;
  doctorName: string;
  staffName: string;
  staffMobile: string;
};

export type ClinicProfileInput = {
  subtitle?: string;
  phone: string;
  email?: string;
  address: string;
  about: string;
  morningStart?: string;
  morningEnd?: string;
  eveningStart?: string;
  eveningEnd?: string;
  doctorName: string;
};

function mapProfile(row: Record<string, unknown>): ClinicProfile {
  return {
    clinicId: String(row.clinic_id ?? ""),
    clinicName: String(row.clinic_name ?? ""),
    clinicSlug: String(row.clinic_slug ?? ""),
    clinicStatus: String(row.clinic_status ?? ""),
    clinicSubtitle: (row.clinic_subtitle as string | null) ?? null,
    phone: (row.phone as string | null) ?? null,
    email: (row.email as string | null) ?? null,
    address: (row.address as string | null) ?? null,
    about: (row.about as string | null) ?? null,
    morningStart: row.morning_start ? String(row.morning_start) : null,
    morningEnd: row.morning_end ? String(row.morning_end) : null,
    eveningStart: row.evening_start ? String(row.evening_start) : null,
    eveningEnd: row.evening_end ? String(row.evening_end) : null,
    profileComplete: Boolean(row.profile_complete),
    doctorId: String(row.doctor_id ?? ""),
    doctorCode: String(row.doctor_code ?? ""),
    doctorName: String(row.doctor_name ?? ""),
    staffName: String(row.staff_name ?? ""),
    staffMobile: String(row.staff_mobile ?? ""),
  };
}

export function timeInputValue(value: string | null | undefined): string {
  if (!value) return "";
  const s = String(value);
  return s.length >= 5 ? s.slice(0, 5) : s;
}

export function validateProfileInput(input: ClinicProfileInput): string | null {
  const phone = input.phone.replace(/\D/g, "").slice(-10);
  if (phone.length !== 10) return "Enter a valid 10-digit clinic phone number.";
  if (input.address.trim().length < 5) return "Enter clinic address (at least 5 characters).";
  if (input.about.trim().length < 20) return "About clinic — at least 20 characters.";
  if (input.doctorName.trim().length < 2) return "Enter doctor display name.";
  const hasMorning = Boolean(input.morningStart?.trim() && input.morningEnd?.trim());
  const hasEvening = Boolean(input.eveningStart?.trim() && input.eveningEnd?.trim());
  if (!hasMorning && !hasEvening) {
    return "Add morning or evening timings (start and end).";
  }
  return null;
}

export async function fetchVendorProfile(sessionToken: string): Promise<ClinicProfile> {
  const { data, error } = await supabase.rpc("vendor_get_profile", {
    p_session_token: sessionToken,
  });
  if (error) throw error;
  return mapProfile(data as Record<string, unknown>);
}

export async function updateVendorProfile(
  sessionToken: string,
  input: ClinicProfileInput,
): Promise<ClinicProfile> {
  const err = validateProfileInput(input);
  if (err) throw new Error(err);

  const { data, error } = await supabase.rpc("vendor_update_clinic_profile", {
    p_session_token: sessionToken,
    p_subtitle: input.subtitle?.trim() || null,
    p_phone: input.phone.replace(/\D/g, "").slice(-10),
    p_email: input.email?.trim() || null,
    p_address: input.address.trim(),
    p_about: input.about.trim(),
    p_morning_start: input.morningStart?.trim() || null,
    p_morning_end: input.morningEnd?.trim() || null,
    p_evening_start: input.eveningStart?.trim() || null,
    p_evening_end: input.eveningEnd?.trim() || null,
    p_doctor_name: input.doctorName.trim(),
  });
  if (error) throw error;
  return mapProfile(data as Record<string, unknown>);
}

export async function updateStaffName(
  sessionToken: string,
  staffName: string,
): Promise<ClinicProfile> {
  const { data, error } = await supabase.rpc("vendor_update_staff_profile", {
    p_session_token: sessionToken,
    p_staff_name: staffName.trim(),
  });
  if (error) throw error;
  return mapProfile(data as Record<string, unknown>);
}

export async function fetchOnboardingProfile(
  clinicId: string,
  mobile: string,
): Promise<ClinicProfile> {
  const { data, error } = await supabase.rpc("vendor_onboarding_get_profile", {
    p_clinic_id: clinicId,
    p_mobile: mobile.replace(/\D/g, "").slice(-10),
  });
  if (error) throw error;
  return mapProfile(data as Record<string, unknown>);
}

export async function updateOnboardingProfile(
  clinicId: string,
  mobile: string,
  input: ClinicProfileInput,
): Promise<ClinicProfile> {
  const err = validateProfileInput(input);
  if (err) throw new Error(err);

  const { data, error } = await supabase.rpc("vendor_onboarding_update_profile", {
    p_clinic_id: clinicId,
    p_mobile: mobile.replace(/\D/g, "").slice(-10),
    p_subtitle: input.subtitle?.trim() || null,
    p_phone: input.phone.replace(/\D/g, "").slice(-10),
    p_email: input.email?.trim() || null,
    p_address: input.address.trim(),
    p_about: input.about.trim(),
    p_morning_start: input.morningStart?.trim() || null,
    p_morning_end: input.morningEnd?.trim() || null,
    p_evening_start: input.eveningStart?.trim() || null,
    p_evening_end: input.eveningEnd?.trim() || null,
    p_doctor_name: input.doctorName.trim(),
  });
  if (error) throw error;
  return mapProfile(data as Record<string, unknown>);
}

export function profileFromClinicProfile(p: ClinicProfile): ClinicProfileInput {
  return {
    subtitle: p.clinicSubtitle ?? "",
    phone: p.phone ?? p.staffMobile,
    email: p.email ?? "",
    address: p.address ?? "",
    about: p.about ?? "",
    morningStart: timeInputValue(p.morningStart),
    morningEnd: timeInputValue(p.morningEnd),
    eveningStart: timeInputValue(p.eveningStart),
    eveningEnd: timeInputValue(p.eveningEnd),
    doctorName: p.doctorName,
  };
}

export const ONBOARDING_STORAGE_KEY = "flexza_vendor_onboarding";

export type OnboardingContext = {
  clinicId: string;
  mobile: string;
  clinicName: string;
  doctorCode: string;
};

export function loadOnboardingContext(): OnboardingContext | null {
  try {
    const raw = sessionStorage.getItem(ONBOARDING_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as OnboardingContext;
    if (!parsed.clinicId || !parsed.mobile) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveOnboardingContext(ctx: OnboardingContext): void {
  sessionStorage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify(ctx));
}
