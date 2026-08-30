export type Inquiry = {
  name: string;
  email: string;
  phone: string;
  intent: "buy" | "sell" | "both" | "showing";
  message: string;
  listing?: string;
  at: string;
};

const KEY = "rawson-inquiries";

export function listInquiries(): Inquiry[] {
  if (typeof localStorage === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Inquiry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveInquiry(inquiry: Omit<Inquiry, "at">) {
  const next: Inquiry = { ...inquiry, at: new Date().toISOString() };
  const all = [next, ...listInquiries()].slice(0, 40);
  localStorage.setItem(KEY, JSON.stringify(all));
  return next;
}
