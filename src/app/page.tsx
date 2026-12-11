import type { Metadata } from "next";
import { HomeHeroActions } from "@/components/HomeHeroActions";
import { HomePanditCta } from "@/components/HomePanditCta";
import { PopularPoojas } from "@/components/PopularPoojas";
import { FeaturedPandits } from "@/components/FeaturedPandits";

export const metadata: Metadata = {
  title: "Book Poojas & Trusted Pandits",
  description:
    "Choose a Hindu pooja, find an experienced pandit, and book a ceremony at your home or temple.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Book Poojas & Trusted Pandits",
    description:
      "Choose a Hindu pooja, find an experienced pandit, and book a ceremony at your home or temple.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[88vh] hero-plane text-mist">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="animate-glow absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-marigold/30 blur-3xl" />
          <div className="animate-glow absolute right-10 bottom-20 h-48 w-48 rounded-full bg-cinnabar/25 blur-3xl" />
        </div>
        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-4 pb-20 pt-28 sm:px-6 sm:pb-24">
          <p className="animate-rise font-display text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            Pooja Vidhi
          </p>
          <h1 className="animate-rise-delay mt-5 max-w-xl font-display text-2xl font-semibold leading-snug sm:text-3xl">
            Sacred rituals, trusted pandits — booked with ease.
          </h1>
          <p className="animate-rise-delay-2 mt-4 max-w-md text-base leading-relaxed text-mist/80">
            Choose a pooja, pick a verified pandit near you, and schedule at
            your home or temple.
          </p>
          <HomeHeroActions />
        </div>
      </section>

      <PopularPoojas />
      <FeaturedPandits />
      <HomePanditCta />
    </>
  );
}
