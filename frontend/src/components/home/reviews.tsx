import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { ratingSummary, reviews } from "@/content/home";
import { t } from "@/content/site";
import { StarIcon } from "../icons";
import { CountUp } from "../count-up";

/** The one dark region of the page: deep plum with gold, so the quotes read like a quiet evening. */
export function Reviews({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="reviews-title" className="bg-ink text-bg">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 id="reviews-title" data-reveal="rise" className="font-display text-4xl tracking-[-0.02em] text-balance sm:text-5xl">
            {dict.reviews.title}
          </h2>
          <p className="flex items-center gap-3 text-bg/80">
            <CountUp value={ratingSummary.score} decimals={1} locale={lang === "el" ? "el-GR" : "en-IE"} className="font-display text-4xl text-gold" />
            <span className="text-sm">
              <span className="flex text-gold" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <StarIcon key={i} className="size-4" />
                ))}
              </span>
              {dict.reviews.google}
            </span>
          </p>
        </div>

        <ul className="review-track mt-12">
          {reviews.map((r, i) => (
            <li key={r.name} className="review" data-reveal="slide" style={{ "--i": i } as React.CSSProperties}>
              <figure className="flex h-full flex-col">
                <span aria-hidden="true" className="font-display text-6xl leading-none text-gold">
                  “
                </span>
                <blockquote className="mt-2 flex-1 font-display-italic text-xl leading-snug text-pretty sm:text-2xl">
                  {t(r.quote, lang)}
                </blockquote>
                <figcaption className="mt-8 border-t border-bg/15 pt-4 text-sm">
                  <span className="font-semibold text-bg">{r.name}</span>
                  <span className="text-bg/70"> · {t(r.service, lang)}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
