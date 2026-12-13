/** Bangla digits → Latin, spaces/dashes removed. "০১৭১১-..." → "01711..." */
export function normalizePhone(value: string) {
  return value.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d))).replace(/[\s-]/g, "")
}

/** Bangladeshi mobile: 01 + operator digit 3–9 + 8 digits. */
export const isValidPhone = (value: string) => /^01[3-9]\d{8}$/.test(normalizePhone(value))
