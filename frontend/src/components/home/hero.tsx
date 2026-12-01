import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { hero, ratingSummary } from "@/content/home";
import { t } from "@/content/site";
import { ArrowIcon, GlintIcon, StarIcon } from "../icons";

/**
 * The page's one authored moment: the photo is "painted on" bottom-up like a coat of polish,
 * a gold hairline traces the nail-shaped frame, and a glint catches the light once.
 * Everything starts partly visible, so content is never hidden if animation is off.
 */
export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-x-clip">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-6 pb-16 sm:px-6 md:grid-cols-[1.05fr_1fr] md:gap-12 md:pt-12 md:pb-24 lg:px-10">
        <div className="hero-copy order-2 md:order-1">
          <h1 id="hero-title" className="font-display text-[2.75rem] leading-[1.02] tracking-[-0.025em] text-ink text-balance sm:text-6xl lg:text-[5.25rem]">
            <span className="hero-line block">{dict.hero.titleA}</span>
            <span className="hero-line hero-line-2 block font-display-italic text-accent">{dict.hero.titleB}</span>
          </h1>
          <p className="hero-lead mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-soft text-pretty">{dict.hero.lead}</p>

          <div className="hero-actions mt-8 flex flex-wrap items-center gap-3">
            <a href="#visit" className="btn btn-primary btn-lg">
              {dict.nav.bookLong}
            </a>
            <a href="#services" className="btn btn-ghost btn-lg group">
              {dict.hero.prices}
              <ArrowIcon className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          <p className="hero-rating mt-10 flex items-center gap-3 text-sm text-ink-soft">
            <span className="flex text-gold-deep" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <StarIcon key={i} className="size-4" />
              ))}
            </span>
            <span>
              <strong className="font-semibold text-ink">{ratingSummary.score.toLocaleString(lang === "el" ? "el-GR" : "en-IE", { minimumFractionDigits: 1 })}</strong>{" "}
              {dict.hero.rating.replace("{count}", String(ratingSummary.count))}
            </span>
          </p>
        </div>

        <div className="relative order-1 mx-auto w-full max-w-[26rem] md:order-2 md:max-w-[30rem]">
          {/* Gold frame, offset behind the photo; draws itself on load. */}
          <svg className="hero-frame" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true">
            <path d="M1 124 V50 A49 49 0 0 1 99 50 V124 Z" pathLength={1} vectorEffect="non-scaling-stroke" />
          </svg>

          <div className="hero-photo arch relative aspect-[4/5] overflow-hidden bg-blush">
            <Image
              src={hero.main.src}
              alt={t(hero.main.alt, lang)}
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 768px) 30rem, 92vw"
              className="object-cover"
            />
          </div>

          <div className="hero-detail absolute -bottom-6 -left-3 size-28 overflow-hidden rounded-full border-4 border-bg shadow-[0_12px_30px_-10px_rgb(58_36_48/0.45)] sm:-left-8 sm:size-36">
            <Image src={hero.detail.src} alt={t(hero.detail.alt, lang)} fill sizes="9rem" className="object-cover" />
          </div>

          <GlintIcon className="hero-glint absolute top-[14%] right-[6%] size-9 text-white drop-shadow-[0_0_6px_rgb(255_255_255/0.8)]" />
        </div>
      </div>
    </section>
  );
}
