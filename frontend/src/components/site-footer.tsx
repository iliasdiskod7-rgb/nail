import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import { localizedPath, type Locale } from "@/i18n/config";
import { salon, t } from "@/content/site";
import { Wordmark } from "./site-header";

export function SiteFooter({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <footer className="border-t border-gold/40 pb-28 sm:pb-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 pt-10 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-10">
        <div>
          <Wordmark lang={lang} />
          <p className="mt-3 text-sm text-ink-soft">{t(salon.address, lang)}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
          <li>
            <Link className="link" href={localizedPath(lang, "/privacy")}>{dict.footer.privacy}</Link>
          </li>
          <li>
            <Link className="link" href={localizedPath(lang, "/cookies")}>{dict.footer.cookies}</Link>
          </li>
          <li>{dict.footer.photos}</li>
          <li>© {salon.nameLatin}</li>
        </ul>
      </div>
    </footer>
  );
}
