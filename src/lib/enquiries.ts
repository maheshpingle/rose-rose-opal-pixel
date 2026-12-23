const KEY = "poweraid-enquiries";

export type Enquiry = {
  id: string;
  createdAt: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  product: string;
  beltWidth: string;
  material: string;
  message: string;
};

function canStore() {
  return typeof window !== "undefined" && "localStorage" in window;
}

export function listEnquiries(): Enquiry[] {
  if (!canStore()) return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Enquiry[]) : [];
  } catch {
    return [];
  }
}

export function saveEnquiry(input: Omit<Enquiry, "id" | "createdAt">): Enquiry {
  const enquiry: Enquiry = {
    ...input,
    id: `PA-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
  };
  const next = [enquiry, ...listEnquiries()].slice(0, 40);
  if (canStore()) {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  }
  return enquiry;
}
