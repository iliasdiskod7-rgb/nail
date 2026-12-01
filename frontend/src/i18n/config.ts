export const locales = ["el", "en"] as const;
export type Locale = (typeof locales)[number];

/** Greek is served without a prefix (`/`), English under `/en`. */
export const defaultLocale: Locale = "el";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Public URL for a path in a locale, e.g. ("en", "/services") -> "/en/services". */
export function localizedPath(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path;
  return locale === defaultLocale ? clean || "/" : `/${locale}${clean}`;
}
