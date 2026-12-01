import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import { localizedPath, type Locale } from "@/i18n/config";
import { salon } from "@/content/site";
import { InstagramIcon } from "./icons";

export function Wordmark({ lang }: { lang: Locale }) {
  return (
    <Link href={localizedPath(lang)} className="wordmark">
      <span className="font-display-italic">{lang === "el" ? "Λιλά" : "Lila"}</span>{" "}
      <span className="wordmark-nails">nails</span>
    </Link>
  );
}

export function SiteHeader({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const links = [
    { href: "#services", label: dict.nav.services },
    { href: "#gallery", label: dict.nav.gallery },
    { href: "#studio", label: dict.nav.studio },
    { href: "#visit", label: dict.nav.contact },
  ];

  return (
    <header className="site-header">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
        <Wordmark lang={lang} />

        <nav aria-label={dict.nav.main} className="hidden md:block">
          <ul className="flex items-center gap-8 text-[0.95rem] font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <a className="nav-link" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            href={dict.nav.languageHref}
            hrefLang={lang === "el" ? "en" : "el"}
            className="nav-link text-sm font-semibold"
          >
            {lang === "el" ? "EN" : "ΕΛ"}
            <span className="sr-only"> ({dict.nav.language})</span>
          </Link>
          <a href={salon.instagram} className="icon-button" aria-label={`Instagram ${salon.instagramHandle}`}>
            <InstagramIcon className="size-5" />
          </a>
          <a href="#visit" className="btn btn-primary hidden sm:inline-flex">
            {dict.nav.book}
          </a>
        </div>
      </div>
    </header>
  );
}
