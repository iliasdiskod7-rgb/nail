import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { salon, t } from "@/content/site";
import { ClockIcon, InstagramIcon, PhoneIcon, PinIcon } from "../icons";

export function Visit({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section id="visit" aria-labelledby="visit-title" className="scroll-mt-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 md:grid-cols-[1.2fr_1fr] md:py-28 lg:px-10">
        <div>
          <h2 id="visit-title" data-reveal="rise" className="font-display text-5xl tracking-[-0.025em] sm:text-6xl lg:text-7xl">
            {dict.visit.title}
          </h2>
          <p className="mt-6 max-w-md text-lg text-ink-soft">{dict.visit.lead}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={`tel:${salon.phone.replaceAll(" ", "")}`} className="btn btn-primary btn-lg">
              <PhoneIcon className="size-5" />
              {salon.phoneDisplay}
            </a>
            <a href={salon.instagram} className="btn btn-ghost btn-lg">
              <InstagramIcon className="size-5" />
              {dict.visit.message}
            </a>
          </div>
        </div>

        <dl data-reveal="pop" className="grid gap-8 self-end rounded-2xl bg-blush p-7 sm:p-9">
          <div>
            <dt className="flex items-center gap-2 font-semibold">
              <ClockIcon className="size-5 text-accent" />
              {dict.visit.hours}
            </dt>
            <dd className="mt-3">
              <table className="w-full text-left">
                <tbody>
                  {salon.hours.map((h) => (
                    <tr key={h.days.el} className="border-b border-ink/10 last:border-0">
                      <th scope="row" className="py-2 pr-4 font-normal text-ink-soft">
                        {t(h.days, lang)}
                      </th>
                      <td className="py-2 text-right font-semibold tabular-nums">{h.time ?? dict.visit.closed}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-2 font-semibold">
              <PinIcon className="size-5 text-accent" />
              {dict.visit.address}
            </dt>
            <dd className="mt-3 text-ink-soft">
              {t(salon.address, lang)}
              <br />
              <a href={salon.mapUrl} className="link mt-2 inline-block font-semibold text-accent">
                {dict.visit.directions}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
