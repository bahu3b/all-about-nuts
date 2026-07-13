import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import { TrustTicker } from "@/components/home/TrustTicker";
import { CategorySection } from "@/components/home/CategorySection";
import { ProvenanceBanner } from "@/components/home/ProvenanceBanner";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { TrustIcons } from "@/components/home/TrustIcons";
import { BrandStory } from "@/components/home/BrandStory";
import { StoreLocator } from "@/components/home/StoreLocator";
import { Footer } from "@/components/home/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-foreground selection:bg-primary/20">
      <Header />
      <main className="flex-grow">
        <Hero />
        <TrustTicker />
        <CategorySection />
        <ProvenanceBanner />
        <FeaturedProducts />
        <TrustIcons />
        <BrandStory />
        <StoreLocator />
      </main>
      <Footer />
    </div>
  );
}