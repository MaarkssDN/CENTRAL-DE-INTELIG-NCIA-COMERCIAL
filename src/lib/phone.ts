export function toE164BR(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let digits = raw.replace(/\D/g, '');
  if (!digits) return null;

  // Discard leading trunk prefix 0 (e.g. 011 98765-4321 -> 11987654321)
  if (digits.startsWith('0') && (digits.length === 11 || digits.length === 12)) {
    digits = digits.slice(1);
  }

  // Already has country code 55 (12 or 13 digits: 55 + DDD(2) + 8|9 digits)
  if (digits.startsWith('55') && (digits.length === 12 || digits.length === 13)) {
    return `+${digits}`;
  }

  // National DDD(2) + 8 or 9 digits (10 or 11 digits)
  if (digits.length === 10 || digits.length === 11) {
    return `+55${digits}`;
  }

  return null;
}
