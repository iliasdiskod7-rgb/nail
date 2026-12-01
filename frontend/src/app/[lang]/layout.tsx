import type { Metadata, Viewport } from "next";
import { Manrope, Noto_Serif_Display } from "next/font/google";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { hasLocale, locales } from "@/i18n/config";
import "../globals.css";

// Both families include Greek glyphs; next/font self-hosts them (no request to Google, no cookies).
const display = Noto_Serif_Display({
  subsets: ["greek", "latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

// Italic is a separate, non-preloaded face: it is used for accents only, and keeping it
// out of the preload list lets the hero photo (the LCP element) download sooner.
const displayItalic = Noto_Serif_Display({
  subsets: ["greek", "latin"],
  weight: "400",
  style: "italic",
  variable: "--font-display-italic",
  display: "swap",
  preload: false,
});

const body = Manrope({
  subsets: ["greek", "latin"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFF7F8",
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} className={`${display.variable} ${displayItalic.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          {dict.nav.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
