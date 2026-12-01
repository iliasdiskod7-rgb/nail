import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { offer, studio } from "@/content/home";
import { t } from "@/content/site";
import { CheckIcon, GlintIcon } from "../icons";

export function Studio({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section id="studio" aria-labelledby="studio-title" className="scroll-mt-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 md:grid-cols-2 md:gap-16 md:pb-28 lg:px-10">
        <div className="relative">
          <div data-reveal="photo" className="photo relative aspect-[4/5] overflow-hidden rounded-2xl bg-blush md:aspect-[5/6]">
            <Image
              src={studio.image.src}
              alt={t(studio.image.alt, lang)}
              fill
              placeholder="blur"
              sizes="(min-width: 768px) 45vw, 92vw"
              className="object-cover"
            />
          </div>
          <div data-reveal="pop" style={{ "--i": 3 } as React.CSSProperties} className="arch absolute -right-2 -bottom-8 hidden aspect-[3/4] w-40 overflow-hidden border-4 border-bg shadow-[0_16px_40px_-16px_rgb(58_36_48/0.5)] sm:block md:-right-10 lg:w-48">
            <Image src={studio.detail.src} alt={t(studio.detail.alt, lang)} fill sizes="12rem" className="object-cover" />
          </div>
        </div>

        <div>
          <h2 id="studio-title" data-reveal="rise" className="font-display text-4xl tracking-[-0.02em] text-balance sm:text-5xl">
            {dict.studio.title}
          </h2>
          <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-ink-soft">{dict.studio.body}</p>
          <ul className="mt-8 space-y-4">
            {dict.studio.points.map((point, i) => (
              <li key={point} data-reveal="slide" style={{ "--i": i } as React.CSSProperties} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-blush text-accent">
                  <CheckIcon className="size-4" />
                </span>
                <span className="font-medium">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Offer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="offer-title" className="px-4 pb-20 sm:px-6 md:pb-28 lg:px-10">
      <div data-reveal="pop" className="offer lift mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-gold/60 bg-white/60 sm:grid-cols-[0.9fr_1.1fr]">
        <div className="photo relative aspect-[16/10] overflow-hidden sm:aspect-auto">
          <Image src={offer.image.src} alt={t(offer.image.alt, lang)} fill placeholder="blur" sizes="(min-width: 640px) 40vw, 92vw" className="object-cover" />
        </div>
        <div className="relative p-7 sm:p-10">
          <GlintIcon className="absolute top-6 right-6 size-7 text-gold" />
          <p className="text-sm font-semibold text-accent">
            {dict.offer.label} · {t(offer.until, lang)}
          </p>
          <h2 id="offer-title" className="mt-3 font-display text-3xl tracking-[-0.02em] sm:text-4xl">
            {t(offer.title, lang)}
          </h2>
          <p className="mt-4 text-ink-soft">{t(offer.body, lang)}</p>
          <a href="#visit" className="btn btn-primary mt-7">
            {dict.nav.bookLong}
          </a>
        </div>
      </div>
    </section>
  );
}
