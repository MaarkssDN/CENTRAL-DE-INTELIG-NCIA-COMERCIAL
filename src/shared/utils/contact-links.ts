export function validContactEmails(emails?: Array<string | null | undefined> | null): string[] {
  if (!emails) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of emails) {
    const email = (raw || '').trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) continue;
    if (seen.has(email)) continue;
    seen.add(email);
    result.push(email);
  }
  return result;
}

export function validContactPhones(phones?: Array<string | null | undefined> | null): string[] {
  if (!phones) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of phones) {
    const cleaned = (raw || '').trim();
    const digits = cleaned.replace(/\D/g, '');
    if (digits.length < 8) continue;
    if (seen.has(digits)) continue;
    seen.add(digits);
    result.push(cleaned);
  }
  return result;
}

export function getTelephoneLink(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '');
  return `tel:${digits}`;
}

export function getWhatsAppLink(phone: string, text?: string): string {
  let digits = phone.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = digits.slice(1);
  if (digits.length === 10 || digits.length === 11) {
    digits = `55${digits}`;
  }
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
