import type { Locale } from "@/i18n/config";

/** Text in both languages. Greek is required; English falls back to Greek. */
export type L = { el: string; en?: string };
export const t = (text: L, lang: Locale) => (lang === "en" && text.en) || text.el;

/**
 * PLACEHOLDER salon details: replace with the real ones.
 * From step 2 on these come from the API (admin-editable).
 */
export const salon = {
  name: "Λιλά Nails",
  nameLatin: "Lila Nails",
  phone: "+30 2310 000 000",
  phoneDisplay: "2310 000 000",
  email: "hello@lilanails.gr",
  instagram: "https://www.instagram.com/lilanails",
  instagramHandle: "@lilanails",
  address: { el: "Τσιμισκή 00, Θεσσαλονίκη 546 23", en: "00 Tsimiski St, Thessaloniki 546 23" } satisfies L,
  mapUrl: "https://maps.google.com/?q=Tsimiski+Thessaloniki",
  hours: [
    { days: { el: "Τρίτη – Παρασκευή", en: "Tuesday – Friday" }, time: "10:00 – 21:00" },
    { days: { el: "Σάββατο", en: "Saturday" }, time: "09:00 – 17:00" },
    { days: { el: "Κυριακή & Δευτέρα", en: "Sunday & Monday" }, time: null },
  ] satisfies { days: L; time: string | null }[],
};
