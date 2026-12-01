import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { hasLocale } from "@/i18n/config";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileBookBar } from "@/components/mobile-book-bar";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import { Hero } from "@/components/home/hero";
import { ServicesMenu } from "@/components/home/services-menu";
import { GalleryPreview } from "@/components/home/gallery-preview";
import { Offer, Studio } from "@/components/home/studio";
import { Reviews } from "@/components/home/reviews";
import { Visit } from "@/components/home/visit";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <SiteHeader lang={lang} dict={dict} />
      <main id="main">
        <Hero lang={lang} dict={dict} />
        <ServicesMenu lang={lang} dict={dict} />
        <GalleryPreview lang={lang} dict={dict} />
        <Studio lang={lang} dict={dict} />
        <Offer lang={lang} dict={dict} />
        <Reviews lang={lang} dict={dict} />
        <Visit lang={lang} dict={dict} />
      </main>
      <SiteFooter lang={lang} dict={dict} />
      <MobileBookBar dict={dict} />
      <RevealOnScroll />
    </>
  );
}
