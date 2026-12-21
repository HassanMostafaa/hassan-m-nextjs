import { HeroSection } from "@/src/components/hero-section/HeroSection";
import { HomeFeatures } from "../components/home-features/HomeFeatures";
import { HomeRouteTeasers } from "@/src/components/home-route-teasers/HomeRouteTeasers";
import portrait from "@/src/assets/brand/Corporate-Portrait.png";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection
        showLocation
        greeting="Hi, this is Hassan Mohamed"
        title="Senior Frontend & Headless CMS Engineer"
        subtitle="Building scalable Next.js systems, headless CMS architectures, and content-driven platforms from Dubai."
        portrait={portrait}
        portraitAlt="Hassan Mohamed, Senior Frontend and Headless CMS Engineer"
        button={{ text: "MORE ABOUT ME", href: "/about" }}
      />

      <HomeFeatures />
      <HomeRouteTeasers />
    </main>
  );
}
