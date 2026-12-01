import type { StaticImageData } from "next/image";
import type { L } from "./site";

import pinkSoft from "../../public/images/pink-soft.jpg";
import pinkFocus from "../../public/images/pink-focus.jpg";
import glitterPolish from "../../public/images/glitter-polish.jpg";
import salon1 from "../../public/images/salon-1.jpg";
import salon2 from "../../public/images/salon-2.jpg";
import goldAlmond from "../../public/images/gold-almond.jpg";
import frenchFlower from "../../public/images/french-flower.jpg";
import pinkWhite from "../../public/images/pink-white.jpg";
import pinkTextile from "../../public/images/pink-textile.jpg";
import mauveGlitter from "../../public/images/mauve-glitter.jpg";
import pedicure from "../../public/images/pedicure.jpg";
import jeweled from "../../public/images/jeweled.jpg";
import ornatePlant from "../../public/images/ornate-plant.jpg";
import rings from "../../public/images/rings.jpg";
import pink2 from "../../public/images/pink-2.jpg";
import whiteMani from "../../public/images/white-mani.jpg";

/*
 * DEMO CONTENT for the home page. Prices, offers and reviews are illustrative placeholders.
 * Photos: Unsplash (Unsplash License, free for commercial use). Replace with the salon's own work.
 * From step 2 on, services/reviews/offers come from the API and are managed in the admin.
 */

export type Photo = { src: StaticImageData; alt: L };

export const images = {
  pinkSoft, pinkFocus, glitterPolish, salon1, salon2, goldAlmond, frenchFlower, pinkWhite,
  pinkTextile, mauveGlitter, pedicure, jeweled, ornatePlant, rings, pink2, whiteMani,
};

export const hero = {
  main: { src: pinkTextile, alt: { el: "Χέρι με απαλό ροζ manicure σε σχήμα αμυγδάλου", en: "Hand with soft pink almond manicure" } },
  detail: { src: goldAlmond, alt: { el: "Χρυσά νύχια αμυγδάλου", en: "Gold almond nails" } },
} satisfies Record<string, Photo>;

/** Polish-swatch colour per category, shown beside each group in the price menu. */
export type ServiceGroup = {
  slug: string;
  name: L;
  swatch: string;
  items: { name: L; note?: L; minutes: number; price: number; from?: boolean }[];
};

export const featuredServices: ServiceGroup[] = [
  {
    slug: "manicure",
    name: { el: "Manicure", en: "Manicure" },
    swatch: "#F3C6CF",
    items: [
      { name: { el: "Κλασικό manicure", en: "Classic manicure" }, minutes: 30, price: 15 },
      { name: { el: "Manicure με ημιμόνιμο", en: "Gel polish manicure" }, note: { el: "Αντοχή έως 3 εβδομάδες", en: "Lasts up to 3 weeks" }, minutes: 45, price: 22 },
    ],
  },
  {
    slug: "gel",
    name: { el: "Gel & επέκταση", en: "Gel & extensions" },
    swatch: "#E9B8A4",
    items: [
      { name: { el: "Τοποθέτηση gel", en: "Gel overlay" }, minutes: 75, price: 35 },
      { name: { el: "Επέκταση με tips ή φόρμα", en: "Tip or form extensions" }, minutes: 105, price: 45, from: true },
    ],
  },
  {
    slug: "pedicure",
    name: { el: "Pedicure", en: "Pedicure" },
    swatch: "#B23C6B",
    items: [
      { name: { el: "Pedicure με ημιμόνιμο", en: "Gel polish pedicure" }, minutes: 50, price: 28 },
      { name: { el: "Spa pedicure", en: "Spa pedicure" }, note: { el: "Απολέπιση, μάσκα, μασάζ", en: "Scrub, mask, massage" }, minutes: 70, price: 38 },
    ],
  },
  {
    slug: "nail-art",
    name: { el: "Nail art", en: "Nail art" },
    swatch: "#C9A45C",
    items: [
      { name: { el: "Σχέδιο ανά νύχι", en: "Design per nail" }, note: { el: "Γαλλικό, chrome, στρας, ζωγραφική", en: "French, chrome, gems, hand-painted" }, minutes: 10, price: 3, from: true },
    ],
  },
];

export const gallery: Photo[] = [
  { src: ornatePlant, alt: { el: "Ροζ νύχια με χρυσές λεπτομέρειες ανάμεσα σε ευκάλυπτο", en: "Pink nails with gold details among eucalyptus" } },
  { src: frenchFlower, alt: { el: "Γαλλικό manicure κρατώντας μαργαρίτα", en: "French manicure holding a daisy" } },
  { src: jeweled, alt: { el: "Μακριά νύχια stiletto με chrome και στρας", en: "Long stiletto nails with chrome and gems" } },
  { src: pinkWhite, alt: { el: "Ροζ φλόγες σε nude βάση", en: "Pink flame art on a nude base" } },
  { src: mauveGlitter, alt: { el: "Μωβ, λευκό και ασημί glitter", en: "Mauve, white and silver glitter" } },
  { src: rings, alt: { el: "Ροζ γαλλικό σε μακριά τετράγωνα νύχια", en: "Pink French tips on long square nails" } },
];

export const studio = {
  image: { src: salon2, alt: { el: "Τεχνίτρια περιποιείται τα νύχια πελάτισσας", en: "Technician working on a client's nails" } },
  detail: { src: whiteMani, alt: { el: "Nude manicure με λεπτό χρυσό δαχτυλίδι", en: "Nude manicure with a thin gold ring" } },
} satisfies Record<string, Photo>;

export const offer = {
  title: { el: "Γιορτινό nail art", en: "Holiday nail art" },
  body: {
    el: "Όλο τον Δεκέμβριο, σχέδιο σε δύο νύχια δώρο με κάθε manicure ημιμόνιμο.",
    en: "All December, design on two nails free with every gel polish manicure.",
  },
  until: { el: "έως 31 Δεκεμβρίου", en: "until 31 December" },
  image: { src: glitterPolish, alt: { el: "Βάψιμο ροζ νυχιών με glitter βερνίκι", en: "Painting pink nails with glitter polish" } },
};

export const reviews: { quote: L; name: string; service: L }[] = [
  {
    quote: { el: "Το ημιμόνιμο κράτησε τρεις εβδομάδες χωρίς ούτε ένα σκασιματάκι. Και η Ελένη έχει χέρι χρυσό στα σχέδια.", en: "The gel polish lasted three weeks without a single chip. And Eleni has a golden hand for designs." },
    name: "Μαρία Κ.",
    service: { el: "Manicure με ημιμόνιμο", en: "Gel polish manicure" },
  },
  {
    quote: { el: "Πεντακάθαρος χώρος, αποστειρωμένα εργαλεία και πάντα στην ώρα τους. Επιτέλους βρήκα το μέρος μου.", en: "Spotless space, sterilised tools, always on time. I've finally found my place." },
    name: "Δήμητρα Π.",
    service: { el: "Spa pedicure", en: "Spa pedicure" },
  },
  {
    quote: { el: "Τους έδειξα μια φωτογραφία από το Instagram και το έκαναν ακόμα πιο όμορφο.", en: "I showed them a photo from Instagram and they made it even prettier." },
    name: "Νεφέλη Α.",
    service: { el: "Gel & nail art", en: "Gel & nail art" },
  },
];

export const ratingSummary = { score: 4.9, count: 180 }; // placeholder until the real Google rating is linked
