import { BookingBanner } from "@/components/home/BookingBanner";
import { Faq } from "@/components/home/Faq";
import { Gallery } from "@/components/home/Gallery";
import { HomeHero } from "@/components/home/HomeHero";
import { MenuTeaser } from "@/components/home/MenuTeaser";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Gallery />
      <MenuTeaser />
      <Faq />
      <BookingBanner />
    </>
  );
}
