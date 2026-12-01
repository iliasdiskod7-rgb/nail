import type { Dictionary } from "@/i18n/dictionaries";
import { salon } from "@/content/site";
import { PhoneIcon } from "./icons";

/** Thumb-reach actions on phones: call + book. Hidden from sm up, where the header carries them. */
export function MobileBookBar({ dict }: { dict: Dictionary }) {
  return (
    <div className="mobile-book-bar sm:hidden">
      <a href={`tel:${salon.phone.replaceAll(" ", "")}`} className="btn btn-ghost flex-1">
        <PhoneIcon className="size-5" />
        {dict.nav.call}
      </a>
      <a href="#visit" className="btn btn-primary flex-[1.6]">
        {dict.nav.bookLong}
      </a>
    </div>
  );
}
