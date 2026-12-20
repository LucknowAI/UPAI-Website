import { organisation } from "@/content/organisation";

// Shared by the contact form (client) and /api/contact (server).
// The label becomes part of the email subject, so the team can filter by topic.
export const CONTACT_CATEGORIES = {
  general: "General",
  partnership: "Sponsorship or partnership",
  volunteer: "Volunteer or mentor",
  research: "Research collaboration",
  media: "Media or press",
} as const;

export type ContactCategory = keyof typeof CONTACT_CATEGORIES;

/** Own keys only: `"toString" in CONTACT_CATEGORIES` is true, so `in` would let it through. */
export function isContactCategory(value: unknown): value is ContactCategory {
  return typeof value === "string" && Object.hasOwn(CONTACT_CATEGORIES, value);
}

export const CONTACT_LIMITS = { name: 100, email: 254, minMessage: 10, message: 5000 } as const;

export const CONTACT_EMAIL = organisation.email;
