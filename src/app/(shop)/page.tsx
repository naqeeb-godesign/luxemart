import { CategoryShowcase } from "@/components/storefront/home/category-showcase";
import { JewelleryCollection, PerfumeCollection } from "@/components/storefront/home/collections";
import { Hero } from "@/components/storefront/home/hero";
import { Newsletter } from "@/components/storefront/home/newsletter";
import { ProductSection } from "@/components/storefront/home/product-section";
import { PromoBanner, StoryPair } from "@/components/storefront/home/promo-banner";
import { Testimonials } from "@/components/storefront/home/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryShowcase />
      <JewelleryCollection />
      <ProductSection title="Most loved" text="The pieces that leave our shelves fastest, and rarely come back." sort="bestselling" />
      <PerfumeCollection />
      <ProductSection title="Just arrived" sort="newest" limit={4} />
      <StoryPair />
      <PromoBanner />
      <Testimonials />
      <Newsletter />
    </>
  );
}
