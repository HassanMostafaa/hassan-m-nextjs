import { HeroSection } from "@/src/components/hero-section/HeroSection";
import { HomeFeatures } from "../components/home-features/HomeFeatures";
import { HomeRouteTeasers } from "@/src/components/home-route-teasers/HomeRouteTeasers";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection
        showLocation
        title="Senior Frontend & Headless CMS Engineer"
        subtitle="Building scalable Next.js systems, headless CMS architectures, and content-driven platforms from Dubai."
        button={{ text: "MORE ABOUT ME", href: "/about" }}
      />

      <HomeFeatures />
      <HomeRouteTeasers />
    </main>
  );
}
