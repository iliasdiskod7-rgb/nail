import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import { localizedPath, type Locale } from "@/i18n/config";
import { featuredServices } from "@/content/home";
import { t } from "@/content/site";
import { ArrowIcon } from "../icons";

const price = (value: number, lang: Locale) =>
  new Intl.NumberFormat(lang === "el" ? "el-GR" : "en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);

/** A salon price menu, not a card grid: polish swatch, name, dotted leader, price. */
export function ServicesMenu({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 bg-blush">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-10">
        <div className="grid gap-6 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <div className="md:sticky md:top-28 md:self-start">
            <h2 id="services-title" data-reveal="rise" className="font-display text-4xl tracking-[-0.02em] sm:text-5xl">
              {dict.services.title}
            </h2>
            <p className="mt-4 max-w-sm text-ink-soft">{dict.services.lead}</p>
            <Link href={localizedPath(lang, "/services")} className="btn btn-ghost mt-8 hidden md:inline-flex group">
              {dict.services.all}
              <ArrowIcon className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="space-y-12">
            {featuredServices.map((group) => (
              <div key={group.slug} className="menu-group" data-reveal="rise">
                <h3 className="flex items-center gap-3 font-display text-2xl">
                  <span className="swatch" style={{ "--swatch": group.swatch } as React.CSSProperties} aria-hidden="true" />
                  {t(group.name, lang)}
                </h3>
                <ul className="mt-4">
                  {group.items.map((item) => (
                    <li key={item.name.el} className="menu-row">
                      <div className="min-w-0">
                        <p className="font-semibold text-ink">{t(item.name, lang)}</p>
                        <p className="mt-0.5 text-sm text-ink-soft">
                          <span className="tabular-nums">
                            {item.minutes} {dict.services.minutes}
                          </span>
                          {item.note && <> · {t(item.note, lang)}</>}
                        </p>
                      </div>
                      <span className="menu-leader" aria-hidden="true" />
                      <p className="shrink-0 text-right font-semibold tabular-nums text-ink">
                        {item.from && <span className="text-sm font-normal text-ink-soft">{dict.services.from} </span>}
                        {price(item.price, lang)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <Link href={localizedPath(lang, "/services")} className="btn btn-ghost w-full md:hidden">
              {dict.services.all}
              <ArrowIcon className="size-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
