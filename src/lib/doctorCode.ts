export function normalizeDoctorCode(value: string): string {
  return value.replace(/[^A-Za-z0-9]/g, "").toUpperCase().slice(0, 12);
}

export function isValidDoctorCode(value: string): boolean {
  const code = normalizeDoctorCode(value);
  return code.length >= 4 && code.length <= 12;
}

export function patientQueueUrl(doctorCode: string): string {
  const configured = import.meta.env.VITE_CUSTOMER_APP_URL?.trim();
  if (configured) {
    return `${configured.replace(/\/$/, "")}/d/${doctorCode.toUpperCase()}`;
  }
  const origin =
    typeof window !== "undefined"
      ? window.location.origin.replace(":8082", ":8080")
      : "";
  return `${origin}/d/${doctorCode.toUpperCase()}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
