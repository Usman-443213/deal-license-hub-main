import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Advantage } from "@/components/Advantage";
import { VideoSection } from "@/components/VideoSection";
import { Process } from "@/components/Process";
import { Benefits } from "@/components/Benefits";
import { AuctionMap } from "@/components/AuctionMap";
import { Partners } from "@/components/Partners";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dealer Licensing Authority — Start Your Own Dealership" },
      {
        name: "description",
        content:
          "Get your dealer license in 30 days. Dealer Licensing Authority helps you establish a fully licensed auto dealership with wholesale auction access across the USA, Canada, Mexico, and Europe.",
      },
      { property: "og:title", content: "Dealer Licensing Authority — Start Your Own Dealership" },
      {
        property: "og:description",
        content:
          "Turnkey dealer licensing in 30 days. Full business formation, licensing, and auction access — handled for you.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-[var(--navy-deep)] text-white">
      <Navbar />
      <main>
        <Hero />
        <Advantage />
        <VideoSection />
        <Process />
        <Benefits />
        <AuctionMap />
        <Partners />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
