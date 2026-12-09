export interface TimeSlotOption {
  label: string;
  /** Minutes from 00:00 of the selected calendar day (10:00 AM = 600, 12:00 AM = 1440). */
  minutes: number;
}

/** Generate half-hour cafe time slots from 10:00 AM through 12:00 AM (midnight). */
export const STORE_TIME_SLOTS: TimeSlotOption[] = (() => {
  const slots: TimeSlotOption[] = [];
  for (let mins = 10 * 60; mins <= 24 * 60; mins += 30) {
    if (mins === 24 * 60) {
      slots.push({ label: "12:00 AM", minutes: mins });
      continue;
    }
    const h24 = Math.floor(mins / 60);
    const m = mins % 60;
    const period = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    const label = `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${period}`;
    slots.push({ label, minutes: mins });
  }
  return slots;
})();

/** Return current IST calendar date (YYYY-MM-DD) and minutes since midnight. */
export function getIstNow(): { todayIso: string; minutesNow: number } {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = fmt.formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "00";
  const todayIso = `${get("year")}-${get("month")}-${get("day")}`;
  const rawHour = Number(get("hour"));
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(get("minute"));
  return { todayIso, minutesNow: hour * 60 + minute };
}

/** True when a YYYY-MM-DD string is strictly before today's IST date. */
export function isPastIstDate(isoDate: string, todayIso: string): boolean {
  if (!isoDate || !todayIso) return false;
  return isoDate < todayIso;
}

/** True when a store slot has already passed on today's IST date (15 min buffer). */
export function isSlotUnavailable(
  slotMinutes: number,
  selectedIsoDate: string,
  todayIso: string,
  minutesNow: number
): boolean {
  if (!selectedIsoDate || !todayIso || selectedIsoDate !== todayIso) {
    return false;
  }
  return slotMinutes <= minutesNow + 15;
}

/** Format YYYY-MM-DD cleanly for preview chips and WhatsApp text. */
export function formatIsoDateShort(isoDate: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const [y, m, d] = isoDate.split("-");
  const months = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC",
  ];
  const monthIdx = Number(m) - 1;
  return `${d} ${months[monthIdx] ?? m} ${y}`;
}

export interface PhoneCheckResult {
  valid: boolean;
  digits: string;
  formatted: string;
  error: string;
}

/** Validate Indian 10-digit mobile / WhatsApp number (accepting optional +91 or 0 prefix). */
export function validateIndianPhone(raw: string): PhoneCheckResult {
  const cleaned = raw.replace(/[\s\-().+]/g, "");
  let digits = cleaned.replace(/\D/g, "");

  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }

  if (!digits) {
    return {
      valid: false,
      digits: "",
      formatted: "",
      error: "Please enter a 10-digit WhatsApp number.",
    };
  }

  if (/[^\d\s\-()+.]/.test(raw)) {
    return {
      valid: false,
      digits,
      formatted: "",
      error: "Phone number can only contain digits.",
    };
  }

  if (digits.length !== 10) {
    return {
      valid: false,
      digits,
      formatted: "",
      error: `Enter 10 digits (${digits.length}/10 entered).`,
    };
  }

  if (!/^[6-9]\d{9}$/.test(digits) || /^(\d)\1{9}$/.test(digits)) {
    return {
      valid: false,
      digits,
      formatted: "",
      error: "Enter a valid 10-digit Indian mobile number starting with 6 to 9.",
    };
  }

  return {
    valid: true,
    digits,
    formatted: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`,
    error: "",
  };
}
