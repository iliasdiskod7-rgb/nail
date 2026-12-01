import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { gallery } from "@/content/home";
import { salon, t } from "@/content/site";
import { GlintIcon, InstagramIcon } from "../icons";

/** Three columns that drift at different speeds while scrolling (CSS scroll-driven, no JS). */
export function GalleryPreview({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const columns = [gallery.slice(0, 2), gallery.slice(2, 4), gallery.slice(4, 6)];

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="scroll-mt-20 overflow-x-clip">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="gallery-title" data-reveal="rise" className="font-display text-4xl tracking-[-0.02em] sm:text-5xl">
              {dict.gallery.title}
            </h2>
            <p className="mt-4 max-w-md text-ink-soft">{dict.gallery.lead}</p>
          </div>
          <a href={salon.instagram} className="btn btn-ghost self-start md:self-auto">
            <InstagramIcon className="size-5" />
            {dict.gallery.follow} {salon.instagramHandle}
          </a>
        </div>

        <div className="gallery mt-12 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
          {columns.map((col, c) => (
            <div key={c} className={`gallery-col gallery-col-${c} flex flex-col gap-3 sm:gap-5 ${c === 2 ? "hidden md:flex" : ""}`}>
              {col.map((photo, i) => (
                <figure
                  key={photo.alt.el}
                  data-reveal="photo"
                  style={{ "--i": c + i * 3 } as React.CSSProperties}
                  className={`photo relative overflow-hidden bg-blush ${(c + i) % 2 === 0 ? "arch aspect-[3/4]" : "rounded-2xl aspect-[4/5]"}`}
                >
                  <Image
                    src={photo.src}
                    alt={t(photo.alt, lang)}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 768px) 30vw, 46vw"
                    className="gallery-img object-cover"
                  />
                  <figcaption className="photo-caption" aria-hidden="true">
                    <GlintIcon className="size-4" />
                    {t(photo.alt, lang)}
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
