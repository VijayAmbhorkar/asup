/**
 * Normalizes a phone string to at most 10 numeric digits.
 */
export function normalizePhoneDigits(value) {
  return String(value || '').replace(/\D/g, '').slice(0, 10);
}

/**
 * Validates a 10-digit mobile number (+91 numbers must start with 6-9).
 * Returns normalized 10 digits when valid, or null when invalid.
 */
export function validateMobileNumber(dialCode, rawPhone) {
  const digits = normalizePhoneDigits(rawPhone);
  if (digits.length !== 10) return null;
  if (dialCode === '+91' && !/^[6-9]\d{9}$/.test(digits)) return null;
  return digits;
}
