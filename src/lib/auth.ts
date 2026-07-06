import { supabase } from "@/lib/supabase";

const SESSION_KEY = "flexza_staff_session";

export type StaffSession = {
  token: string;
  expiresAt: string;
  staffName: string;
  staffMobile: string;
  clinicId: string;
  clinicName: string;
  clinicStatus: string;
  doctorId: string;
  doctorCode: string;
  doctorName: string;
  profileComplete: boolean;
};

export function loadStaffSession(): StaffSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StaffSession;
    if (!parsed.token || !parsed.doctorCode) return null;
    if (parsed.expiresAt && new Date(parsed.expiresAt) < new Date()) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveStaffSession(session: StaffSession): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearStaffSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

function mapAuthError(raw: string): string {
  if (raw.includes("staff_not_found")) return "staff_not_found";
  if (raw.includes("clinic_pending_approval")) return "clinic_pending_approval";
  if (raw.includes("clinic_disabled")) return "clinic_disabled";
  if (raw.includes("mobile_already_registered")) return "mobile_already_registered";
  if (raw.includes("otp_cooldown")) return "otp_cooldown";
  if (raw.includes("otp_rate_limited")) return "otp_rate_limited";
  if (raw.includes("otp_invalid")) return "otp_invalid";
  if (raw.includes("otp_not_found_or_expired")) return "otp_not_found_or_expired";
  if (raw.includes("staff_unauthorized")) return "staff_unauthorized";
  if (raw.includes("clinic_plan_expired")) return "clinic_plan_expired";
  if (raw.includes("doctor_access_expired")) return "doctor_access_expired";
  if (raw.includes("invalid_clinic_name")) return "invalid_clinic_name";
  if (raw.includes("invalid_owner_name")) return "invalid_owner_name";
  return "request_failed";
}

export async function registerClinic(params: {
  clinicName: string;
  ownerName: string;
  ownerMobile: string;
  doctorName?: string;
  email?: string;
  address?: string;
}): Promise<{
  clinicId: string;
  clinicName: string;
  clinicStatus: string;
  doctorCode: string;
  doctorName: string;
}> {
  const mobile = params.ownerMobile.replace(/\D/g, "").slice(-10);
  const { data, error } = await supabase.rpc("vendor_register_clinic", {
    p_clinic_name: params.clinicName.trim(),
    p_owner_name: params.ownerName.trim(),
    p_owner_mobile: mobile,
    p_doctor_name: params.doctorName?.trim() || params.ownerName.trim(),
    p_email: params.email?.trim() || null,
    p_address: params.address?.trim() || null,
  });
  if (error) throw new Error(mapAuthError(error.message));

  const row = data as Record<string, unknown>;
  return {
    clinicId: String(row.clinic_id ?? ""),
    clinicName: String(row.clinic_name ?? ""),
    clinicStatus: String(row.clinic_status ?? "pending"),
    doctorCode: String(row.doctor_code ?? ""),
    doctorName: String(row.doctor_name ?? ""),
  };
}

export async function getRegistrationStatus(mobile: string) {
  const { data, error } = await supabase.rpc("vendor_registration_status", {
    p_mobile: mobile.replace(/\D/g, "").slice(-10),
  });
  if (error) throw new Error(mapAuthError(error.message));
  return data as Record<string, unknown>;
}

export async function requestStaffOtp(mobile: string): Promise<{ devOtp?: string }> {
  const { data, error } = await supabase.rpc("request_staff_otp", {
    p_mobile: mobile.replace(/\D/g, "").slice(-10),
  });
  if (error) throw new Error(mapAuthError(error.message));
  const row = data as { dev_otp?: string };
  return { devOtp: row.dev_otp };
}

export async function verifyStaffLogin(
  mobile: string,
  otpCode: string,
): Promise<StaffSession> {
  const { data, error } = await supabase.rpc("verify_staff_login", {
    p_mobile: mobile.replace(/\D/g, "").slice(-10),
    p_otp_code: otpCode.trim(),
  });
  if (error) throw new Error(mapAuthError(error.message));

  const row = data as Record<string, unknown>;
  const session: StaffSession = {
    token: String(row.token ?? ""),
    expiresAt: String(row.expires_at ?? ""),
    staffName: String(row.staff_name ?? ""),
    staffMobile: String(row.staff_mobile ?? ""),
    clinicId: String(row.clinic_id ?? ""),
    clinicName: String(row.clinic_name ?? ""),
    clinicStatus: String(row.clinic_status ?? ""),
    doctorId: String(row.doctor_id ?? ""),
    doctorCode: String(row.doctor_code ?? ""),
    doctorName: String(row.doctor_name ?? ""),
    profileComplete: Boolean(row.profile_complete),
  };
  saveStaffSession(session);
  return session;
}

export async function refreshStaffSession(token: string): Promise<StaffSession> {
  const { data, error } = await supabase.rpc("staff_get_session", {
    p_session_token: token,
  });
  if (error) throw new Error(mapAuthError(error.message));

  const row = data as Record<string, unknown>;
  const existing = loadStaffSession();
  const session: StaffSession = {
    token: existing?.token ?? token,
    expiresAt: existing?.expiresAt ?? "",
    staffName: String(row.staff_name ?? ""),
    staffMobile: String(row.staff_mobile ?? ""),
    clinicId: String(row.clinic_id ?? ""),
    clinicName: String(row.clinic_name ?? ""),
    clinicStatus: String(row.clinic_status ?? ""),
    doctorId: String(row.doctor_id ?? ""),
    doctorCode: String(row.doctor_code ?? ""),
    doctorName: String(row.doctor_name ?? ""),
    profileComplete: Boolean(row.profile_complete),
  };
  saveStaffSession(session);
  return session;
}

export async function logoutStaff(): Promise<void> {
  const session = loadStaffSession();
  if (session?.token) {
    await supabase.rpc("staff_logout", { p_session_token: session.token });
  }
  clearStaffSession();
}

export function authErrorMessage(code: string): string {
  switch (code) {
    case "staff_not_found":
      return "Mobile number not registered. Create a clinic account first.";
    case "clinic_pending_approval":
      return "Your clinic is pending approval. We will notify you once active.";
    case "clinic_disabled":
      return "This clinic has been disabled. Contact Flexza support.";
    case "clinic_plan_expired":
      return "Your clinic plan has expired. Contact Flexza to renew or upgrade.";
    case "doctor_access_expired":
      return "Your doctor access has expired. Contact Flexza to renew.";
    case "mobile_already_registered":
      return "This mobile is already registered with a clinic.";
    case "otp_cooldown":
      return "Please wait before requesting another OTP.";
    case "otp_rate_limited":
      return "Too many OTP requests. Try again later.";
    case "otp_invalid":
      return "Invalid OTP. Please try again.";
    case "otp_not_found_or_expired":
      return "OTP expired. Request a new one.";
    case "invalid_clinic_name":
      return "Please enter a valid clinic name.";
    case "invalid_owner_name":
      return "Please enter your name.";
    default:
      return "Something went wrong. Please try again.";
  }
}
